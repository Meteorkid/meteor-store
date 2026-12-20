import { afterEach, describe, expect, it, vi } from 'vitest';
import { activeAmount, isFreeProduct, matchesLink, priceKey, toMinor } from '../model';
import { PRICE_SLOTS, readEntry, slotByKey, usdOffer, validateTerms } from '../catalog';
import { priceCommand } from '../admin';
import { resolvePrices, storefrontPrices } from '../store';
import { acceptsPrice } from '../checkout';
import { parseCreemEvent } from '@/lib/creem';

vi.mock('@/lib/db', () => ({ db: { select() { throw new Error('offline'); } } }));
const now = Date.parse('2026-12-20T01:00:00Z');
const until = new Date(now + 60_000).toISOString();
const xnook = slotByKey.get(priceKey('USD', 'xnook', 'lifetime'))!;
const cny = slotByKey.get(priceKey('CNY', 'xnook', 'lifetime'))!;
const terms = { regular: 599, sale: 399, until, discount: { id: 'dis_ok', code: 'MSAAA' } };
const defaults = () => PRICE_SLOTS.map(slot => ({ ...slot, ...readEntry(slot, undefined) }));

afterEach(() => vi.unstubAllEnvs());
describe('后台调价与公开报价', () => {
  it('只开放已有七个人民币档和四个美元商品，和现有默认金额完全一致', () => {
    const { cny, usd } = resolvePrices({ entries: defaults(), siteFree: false }, now);
    expect(Object.values(cny).map(p => p.price)).toEqual([12.9, 9.9, 9.9, 16.9, 6.9, 23.9, 43]);
    expect(Object.values(usd).map(p => p.amount)).toEqual([499, 599, 799, 999]);
    expect(slotByKey.size).toBe(11);
  });
  it('人民币、美元和同产品不同期限独立，优惠在截止时刻恢复', () => {
    const entries = defaults();
    const annual = priceKey('CNY', 'meteor-pass', 'annual');
    entries.find(e => e.key === annual)!.terms = { regular: 2901, sale: 1502, until };
    const snapshot = resolvePrices({ entries, siteFree: false }, now);
    expect(snapshot.cny[annual]).toEqual({ price: 15.02, originalPrice: 29.01 });
    expect(snapshot.usd['meteor-pass'].amount).toBe(999);
    expect(snapshot.cny[priceKey('CNY', 'meteor-pass', 'monthly')].price).toBe(6.9);
    expect(resolvePrices({ entries, siteFree: false }, now + 60000).cny[annual].price).toBe(29.01);
    expect(activeAmount({ regular: 900, sale: 800 }, now)).toBe(800);
  });
  it('单品限免不会放开其他单品、效率包或 Pass', () => {
    const entries = defaults();
    entries.find(e => e.key === cny.key)!.terms.free = true;
    const { freeIds } = resolvePrices({ entries, siteFree: false }, now);
    expect(freeIds).toEqual(['xnook']);
    expect(isFreeProduct('xnook', false, freeIds)).toBe(true);
    expect(isFreeProduct('xisland', false, freeIds)).toBe(false);
    expect(isFreeProduct('mac-desktop-bundle', false, freeIds)).toBe(false);
    expect(isFreeProduct('meteor-pass', true, freeIds)).toBe(false);
    expect(isFreeProduct('mac-desktop-bundle', true, freeIds)).toBe(true);
  });
  it.each(['-1', '0', '0.00', '+4', '1e3', '0.009', '12.', 'abc', '1,234', 'Infinity', '1234567'])('禁止非正数、溢出与非十进制报价 %s', input => {
    expect(toMinor(input)).toBeNull();
  });
  it('按分解析，两位小数不经过浮点换算', () => {
    expect(toMinor('0.29')).toBe(29);
    expect(toMinor('0.1')).toBe(10);
    expect(toMinor('124')).toBe(12400);
  });
  it('不接受跨币种字段、伪造优惠 ID 或不合理的限免/折扣', () => {
    const usd = readEntry(xnook, undefined).terms;
    expect(() => validateTerms(xnook, { ...usd, regular: 99 })).toThrow('usdMinimum');
    expect(() => validateTerms(xnook, { ...usd, free: true })).toThrow();
    expect(() => validateTerms(cny, { regular: 499, sale: 500 })).toThrow();
    expect(() => validateTerms(cny, { regular: 499, sale: 100, until }, now + 60_000)).toThrow();
    expect(() => validateTerms(cny, { regular: 499, sale: 100, free: true })).toThrow();
    expect(() => validateTerms(cny, { regular: 499, enabled: true })).toThrow();
    expect(() => validateTerms(slotByKey.get('price:CNY:meteor-pass:lifetime')!, { regular: 9, free: true })).toThrow();
    for (const patch of [{ regular: 1.2 }, { regular: 0 }, { regular: '123' }, { regular: 100, discount: terms.discount }]) {
      expect(priceCommand.safeParse({ action: 'save', key: cny.key, revision: 'initial', terms: patch }).success).toBe(false);
    }
  });
  it('只允许对应正式付款链接，附加参数、环境停用、未确认状态都不可购买', () => {
    vi.stubEnv('CREEM_PAYMENT_LINK_XNOOK', undefined);
    const entry = readEntry(xnook, undefined);
    const link = entry.terms.link!;
    expect(matchesLink(link, xnook.creemProductId!)).toBe(true);
    for (const bad of [link + '?units=2', link + '#', link + '@evil.org', link.replace('www.', 'test.'), link.replace('https:', 'http:'), link + 'a']) {
      expect(() => validateTerms(xnook, { ...entry.terms, link: bad })).toThrow('invalidLink');
    }
    const sale = { ...entry, terms: { ...entry.terms, ...terms } };
    expect(usdOffer(xnook, sale, now)).toMatchObject({ amount: 399, original: 599, url: link + '?discount_code=MSAAA' });
    expect(usdOffer(xnook, sale, now + 60_000)).toMatchObject({ amount: 599, url: link });
    expect(usdOffer(xnook, { ...entry, pending: { terms: entry.terms, operationId: 'op', startedAt: until, lastAttempt: until } }, now).url).toBeUndefined();
    vi.stubEnv('CREEM_PAYMENT_LINK_XNOOK', '');
    expect(usdOffer(xnook, entry, now).url).toBeUndefined();
  });
  it('数据库故障和非法持久化数据不会回退到默认价', async () => {
    expect(await storefrontPrices()).toBeNull();
    expect(() => readEntry(xnook, { terms: { regular: 100 } })).toThrow();
  });
});

describe('Creem 折扣回调', () => {
  const payload = (patch = {}) => ({
    eventType: 'checkout.completed', object: {
      status: 'completed', product: { id: xnook.creemProductId, price: 599, tax_mode: 'exclusive' },
      customer: { email: 'buyer@example.invalid' }, discount: { id: 'dis_ok' },
      order: { id: 'ord_1', status: 'paid', currency: 'USD', amount: 599, amount_due: 435,
        amount_paid: 435, tax_amount: 36, discount_amount: 200, discount: 'dis_ok', ...patch },
    },
  });
  it('以签名里的商品、原价、授权优惠和实付分别校验，不能复用其他活动', () => {
    const event = parseCreemEvent(payload());
    if (!event || event.kind !== 'checkout.completed') throw new Error('checkout expected');
    expect(event.paidAmountMinor).toBe(435);
    expect(acceptsPrice(terms, event, now)).toBe(true);
    expect(acceptsPrice(terms, event, now + 60_000)).toBe(false);
    expect(acceptsPrice({ regular: 599 }, event, now)).toBe(false);
    expect(acceptsPrice({ ...terms, sale: 398 }, event, now)).toBe(false);
    expect(acceptsPrice(terms, { ...event, discountId: 'dis_unknown' }, now)).toBe(false);
  });
  it.each([{ discount: 'dis_conflict' }, { discount_amount: -1 }, { discount_amount: 200.1 },
    { discount_amount: 600 }, { amount_paid: 436 }, { amount: 799 }, { tax_amount: 37 }])('拒绝矛盾或非法金额 %j', patch => {
    expect(parseCreemEvent(payload(patch))).toBeNull();
  });
});
