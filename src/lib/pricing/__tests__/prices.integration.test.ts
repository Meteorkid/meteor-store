import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { slotByKey } from '../catalog';
import { priceKey, type PriceTerms } from '../model';

const actor = { adminId: 'test-admin', adminEmail: 'admin@example.invalid', ip: '127.0.0.1' };
const cnyKey = priceKey('CNY', 'xnook', 'lifetime');
const usdKey = priceKey('USD', 'xnook', 'lifetime');
const productId = slotByKey.get(usdKey)!.creemProductId!;
const usd = { regular: 650, enabled: true, link: `https://www.creem.io/payment/${productId}` };
const oldOrder = {
  kind: 'checkout.completed' as const, externalOrderId: 'ord_x', creemProductId: productId,
  email: 'buyer@example.invalid', currency: 'USD', amountMinor: 499, paidAmountMinor: 499,
};
const remote = (price: number) => Response.json({
  id: productId, status: 'active', mode: 'prod', currency: 'USD', billing_type: 'onetime', price,
});

describe.skipIf(process.env.SOFTWARE_LICENSE_INTEGRATION !== '1')('独立 PostgreSQL 中的价格发布与 Creem 模拟', () => {
  const root = () => mkdtempSync(join(tmpdir(), 'meteor-pricing-'));
  let dir: string;
  let pool: Pool;
  let started = false;
  let store: typeof import('../store');
  let admin: typeof import('../admin');
  let checkout: typeof import('../checkout');
  const http = vi.fn<typeof fetch>();
  const save = (key: string, terms: PriceTerms, revision = 'initial') =>
    admin.updatePrice({ action: 'save', key, terms, revision }, actor);

  beforeAll(async () => {
    dir = root();
    const data = join(dir, 'pg');
    const host = join(dir, 's');
    mkdirSync(host);
    execFileSync('initdb', ['-D', data, '-U', 'price_test', '-A', 'trust', '--no-locale', '-E', 'UTF8'], { stdio: 'pipe' });
    execFileSync('pg_ctl', ['-D', data, '-l', join(dir, 'db.log'), '-o', `-F -h '' -k ${host}`, '-w', 'start'], { stdio: 'pipe' });
    started = true;
    pool = new Pool({ host, user: 'price_test', database: 'postgres' });
    for (const file of ['0032_add_admin_audit_logs_and_totp.sql', '0065_commerce_pricing_free_toggle.sql']) {
      await pool.query(readFileSync(join(process.cwd(), 'drizzle', file), 'utf8').split('--> statement-breakpoint')[0]);
    }
    vi.doMock('@/lib/db', () => ({ db: drizzle(pool) }));
    store = await import('../store');
    admin = await import('../admin');
    checkout = await import('../checkout');
  }, 30000);
  beforeEach(async () => {
    await pool.query('TRUNCATE site_settings, admin_audit_logs');
    vi.stubEnv('CREEM_API_KEY', 'test-fixture');
    vi.stubEnv('CREEM_PAYMENT_LINK_XNOOK', undefined);
    vi.stubGlobal('fetch', http.mockReset());
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.useRealTimers(); });
  afterAll(async () => {
    vi.doUnmock('@/lib/db');
    await pool?.end();
    if (started) execFileSync('pg_ctl', ['-D', join(dir, 'pg'), '-m', 'fast', '-w', 'stop'], { stdio: 'pipe' });
    if (dir) rmSync(dir, { recursive: true, force: true });
  });

  it('并发提交只能成功一次，审计不可写时价格一起回滚', async () => {
    const results = await Promise.allSettled([save(cnyKey, { regular: 1289 }), save(cnyKey, { regular: 1290 })]);
    expect(results.filter(r => r.status === 'fulfilled')).toHaveLength(1);
    expect(results.find(r => r.status === 'rejected')).toMatchObject({ reason: { code: 'conflict' } });
    const data = await store.loadDashboard();
    expect(data.history).toHaveLength(1);
    expect(data.history[0]).toMatchObject({ before: { regular: 990 }, by: actor.adminEmail, key: cnyKey });
    const { revision, terms } = data.entries.find(e => e.key === cnyKey)!;
    await pool.query('ALTER TABLE admin_audit_logs ADD CONSTRAINT reject_price CHECK (false) NOT VALID');
    try {
      await expect(save(cnyKey, { regular: 599 }, revision)).rejects.toThrow();
      expect(await store.readPriceEntry(slotByKey.get(cnyKey)!)).toEqual({ revision, terms });
    } finally {
      await pool.query('ALTER TABLE admin_audit_logs DROP CONSTRAINT reject_price');
    }
    expect(http).not.toHaveBeenCalled();
  });
  it('独立改价，回读取证后发布，历史价只用于此前的订单', async () => {
    const at = new Date(Date.now() - 1000).toISOString();
    await save(cnyKey, { regular: 2399, sale: 1234 });
    http.mockResolvedValueOnce(remote(499)).mockResolvedValueOnce(remote(650)).mockResolvedValueOnce(remote(650));
    await save(usdKey, usd);
    const data = await store.storefrontPrices();
    expect(data?.cny[cnyKey]).toEqual({ price: 12.34, originalPrice: 23.99 });
    expect(data?.usd.xnook).toMatchObject({ amount: 650, url: usd.link });
    expect(http.mock.calls.map(([url, init]) => [url, init?.method])).toEqual(
      ['GET', 'PATCH', 'GET'].map(method => [`https://api.creem.io/v1/products/${productId}`, method]));
    expect(JSON.parse(String(http.mock.calls[1][1]?.body))).toEqual({ price: 650 });
    expect(JSON.stringify(await store.loadDashboard())).not.toContain('test-fixture');
    expect(await checkout.matchesCreemPrice('xnook', { ...oldOrder, orderedAt: at })).toBe(true);
    expect(await checkout.matchesCreemPrice('xnook', oldOrder)).toBe(false);
    expect(await checkout.matchesCreemPrice('xnook', { ...oldOrder, orderedAt: new Date(Date.now() + 1000).toISOString() })).toBe(false);
  });
  it('回读失败保留待同步记录，重试不重复 PATCH，不影响其他商品', async () => {
    http.mockResolvedValueOnce(remote(499)).mockResolvedValueOnce(remote(650)).mockRejectedValueOnce(new Error('network'));
    await expect(save(usdKey, usd)).rejects.toMatchObject({ code: 'syncFailed' });
    const data = await store.storefrontPrices();
    expect(data?.usd.xnook.url).toBeUndefined();
    expect(data?.usd.xisland.amount).toBe(599);
    expect(await checkout.matchesCreemPrice('xnook', { ...oldOrder, amountMinor: 650 })).toBe('pending');
    expect(await checkout.matchesCreemPrice('xnook', oldOrder)).toBe(true);
    const { revision, pending } = await store.readPriceEntry(slotByKey.get(usdKey)!);
    const between = new Date(Date.parse(pending!.startedAt) + 25_000).toISOString();
    const retry = () => admin.updatePrice({ action: 'retry', key: usdKey, revision }, actor);
    await expect(retry()).rejects.toMatchObject({ code: 'syncPending' });
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(Date.now() + 60000);
    http.mockResolvedValueOnce(remote(650));
    const confirmed = await retry();
    if (!('terms' in confirmed)) throw new Error('publish expected');
    expect(http.mock.calls.filter(([, opts]) => opts?.method === 'PATCH')).toHaveLength(1);
    expect((await store.storefrontPrices())?.usd.xnook).toMatchObject({ amount: 650, url: usd.link, pending: false });
    vi.setSystemTime(Date.now() + 1000);
    http.mockResolvedValueOnce(remote(650)).mockResolvedValueOnce(remote(700)).mockResolvedValueOnce(remote(700));
    await save(usdKey, { ...usd, regular: 700 }, confirmed.revision);
    const late = { ...oldOrder, orderedAt: between, amountMinor: 650, paidAmountMinor: 650 };
    expect(await checkout.matchesCreemPrice('xnook', late)).toBe(true);
    expect(await checkout.matchesCreemPrice('xnook', { ...late, amountMinor: 651 })).toBe(false);
    expect(await checkout.matchesCreemPrice('xnook', { ...late, orderedAt: new Date(Date.now() + 100).toISOString() })).toBe(false);
  });
  it('只为当前商品创建优惠，核对优惠 ID 和截止时间，过期不再附加优惠码', async () => {
    const until = new Date(Date.now() + 60000).toISOString();
    http.mockResolvedValueOnce(remote(499)).mockImplementationOnce(async (url, opts) => {
      expect(url).toBe('https://api.creem.io/v1/discounts');
      const payload = JSON.parse(String(opts?.body));
      expect(payload).toMatchObject({ type: 'fixed', applies_to_products: [productId], currency: 'USD', amount: 100, expiry_date: until });
      return Response.json({ ...payload, status: 'active', mode: 'prod', id: 'dis_price' });
    });
    const result = await save(usdKey, { ...usd, regular: 499, sale: 399, until });
    if (!('terms' in result)) throw new Error('publish expected');
    const book = await store.readPrices();
    expect(store.resolvePrices(book).usd.xnook.url).toBe(usd.link + '?discount_code=' + result.terms.discount!.code);
    expect(store.resolvePrices(book, Date.parse(until)).usd.xnook.url).toBe(usd.link);
    expect(await checkout.matchesCreemPrice('xnook', { ...oldOrder, discountId: 'dis_price', discountMinor: 100, paidAmountMinor: 399 })).toBe(true);
    http.mockResolvedValueOnce(remote(499)).mockResolvedValueOnce(new Response(null, { status: 204 }));
    await save(usdKey, { ...usd, regular: 499 }, result.revision);
    expect(http.mock.calls.at(-1)?.[0]).toBe('https://api.creem.io/v1/discounts/dis_price/delete');
  });
  it('停旧券前中断时复核原券，恢复后仍能接受已分享链接的折扣订单', async () => {
    let coupon: Record<string, unknown> = {};
    http.mockResolvedValueOnce(remote(499)).mockImplementationOnce(async (_url, opts) => {
      coupon = { ...JSON.parse(String(opts?.body)), id: 'dis_approved', status: 'active', mode: 'prod' };
      return Response.json(coupon);
    });
    const result = await save(usdKey, { ...usd, regular: 499, sale: 399 });
    if (!('terms' in result)) throw new Error('publish expected');
    http.mockRejectedValueOnce(new Error('timeout before removing coupon'));
    await expect(save(usdKey, usd, result.revision)).rejects.toMatchObject({ code: 'syncFailed' });
    const { revision } = await store.readPriceEntry(slotByKey.get(usdKey)!);
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(Date.now() + 60000);
    for (let i = 0; i < 3; i++) http.mockResolvedValueOnce(remote(499)).mockResolvedValueOnce(Response.json(coupon));
    const action = { action: 'recover' as const, key: usdKey, revision };
    expect(await admin.updatePrice(action, actor)).toEqual({ observed: 499, discountId: 'dis_approved', sale: 399 });
    await expect(admin.updatePrice({ ...action, observed: 499 }, actor)).rejects.toMatchObject({ code: 'remoteDrift' });
    await admin.updatePrice({ ...action, observed: 499, discountId: 'dis_approved' }, actor);
    expect(http.mock.calls.at(-1)?.[0]).toBe('https://api.creem.io/v1/discounts?discount_id=dis_approved');
    expect((await store.storefrontPrices())?.usd.xnook).toMatchObject({ amount: 399, url: undefined, pending: false });
    expect(await checkout.matchesCreemPrice('xnook', { ...oldOrder, discountId: 'dis_approved', discountMinor: 100, paidAmountMinor: 399 })).toBe(true);
  });
  it('建券后断线按本次操作码找回已生效优惠，禁止接纳不匹配的券', async () => {
    http.mockResolvedValueOnce(remote(499)).mockRejectedValueOnce(new Error('timeout after issuing coupon'));
    await expect(save(usdKey, { ...usd, regular: 499, sale: 399 })).rejects.toMatchObject({ code: 'syncFailed' });
    const { revision } = await store.readPriceEntry(slotByKey.get(usdKey)!);
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(Date.now() + 60000);
    const action = { action: 'recover' as const, key: usdKey, revision };
    const expected = JSON.parse(String(http.mock.calls[1][1]?.body));
    const coupon = { ...expected, id: 'dis_interrupted', status: 'active', mode: 'prod' };
    http.mockResolvedValueOnce(remote(499)).mockResolvedValueOnce(Response.json({ ...coupon, amount: 99 }));
    await expect(admin.updatePrice(action, actor)).rejects.toMatchObject({ code: 'invalidCoupon' });
    http.mockResolvedValueOnce(remote(499)).mockResolvedValueOnce(Response.json(coupon));
    await admin.updatePrice({ ...action, observed: 499, discountId: 'dis_interrupted' }, actor);
    expect(http.mock.calls.at(-1)?.[0]).toBe(`https://api.creem.io/v1/discounts?discount_code=${expected.code}`);
    expect((await store.storefrontPrices())?.usd.xnook).toMatchObject({ amount: 399, url: undefined });
  });
  it('远端漂移后可以两次只读核对现价，期间再次变动则拒绝，采用现价后仍关闭付款链接', async () => {
    http.mockResolvedValueOnce(remote(725));
    await expect(save(usdKey, usd)).rejects.toMatchObject({ code: 'remoteDrift' });
    const { revision } = await store.readPriceEntry(slotByKey.get(usdKey)!);
    const recover = (observed?: number) => admin.updatePrice({ action: 'recover', key: usdKey, revision, observed }, actor);
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(Date.now() + 60000);
    http.mockResolvedValueOnce(remote(725)).mockResolvedValueOnce(remote(726)).mockResolvedValueOnce(remote(725));
    expect(await recover()).toEqual({ observed: 725 });
    await expect(recover(725)).rejects.toMatchObject({ code: 'remoteDrift' });
    await recover(725);
    expect((await store.storefrontPrices())?.usd.xnook).toMatchObject({ amount: 725, url: undefined, pending: false });
    expect(http.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(true);
  });
  it('关闭授权时不能新增限免，已有活动不再下发领取入口', async () => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    const published = await save(cnyKey, { regular: 990, free: true });
    if (!('revision' in published)) throw new Error('publish expected');
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'false');
    expect((await store.storefrontPrices())?.unavailable).toEqual(['xnook']);
    await expect(save(cnyKey, { regular: 690, free: true }, published.revision)).rejects.toMatchObject({ code: 'licensingDisabled' });
    await save(cnyKey, { regular: 690 }, published.revision);
    expect((await store.storefrontPrices())?.unavailable).toEqual([]);
  });
  it('缺失配置不能发布美元新价，仍可暂停单个入口', async () => {
    vi.stubEnv('CREEM_API_KEY', '');
    await expect(save(usdKey, usd)).rejects.toMatchObject({ code: 'missingKey' });
    expect((await store.loadDashboard()).history).toHaveLength(0);
    await save(usdKey, { ...usd, regular: 499, enabled: false });
    expect((await store.storefrontPrices())?.usd.xnook.url).toBeUndefined();
    expect(http).not.toHaveBeenCalled();
  });
  it.each([{ currency: 'CNY' }, { id: 'prod_unknown' }, { mode: 'test' }, { billing_type: 'recurring' }, { pay_what_you_want: true }])(
    '远端商品有误禁止改动 %j', async override => {
      http.mockResolvedValueOnce(Response.json({ ...await remote(499).json(), ...override }));
      await expect(save(usdKey, usd)).rejects.toMatchObject({ code: 'wrongProduct' });
      expect(http).toHaveBeenCalledTimes(1);
      expect((await store.storefrontPrices())?.usd.xnook.url).toBeUndefined();
    });
});
