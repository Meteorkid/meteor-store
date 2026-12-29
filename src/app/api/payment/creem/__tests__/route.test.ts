import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { PRICE_SLOTS, readEntry } from '@/lib/pricing/catalog';
import { resolvePrices } from '@/lib/pricing/store';
import { randomUUID } from 'node:crypto';
import { DISCLOSURE_VERSION, verifyDisclosure } from '@/lib/creem-refunds/terms';
import { GET, POST } from '../route';

const mock = vi.hoisted(() => ({ fetch: vi.fn(), ready: vi.fn(), owned: vi.fn() }));
vi.mock('@/lib/pricing/ownership', () => ({ lifetimeOwnership: mock.owned }));
vi.mock('@/lib/constants', async original => ({ ...await original<typeof import('@/lib/constants')>(), SHOW_PRICING: true }));
vi.mock('@/lib/pricing/store', async original => ({ ...await original<typeof import('@/lib/pricing/store')>(), storefrontPrices: mock.fetch }));
vi.mock('@/lib/pricing/availability', () => ({ canDeliverCreem: mock.ready }));
vi.mock('@/lib/rate-limit', () => ({ getClientIp: () => '127.0.0.1', rateLimit: async () => ({ limited: false }) }));

const request = (product: string, amount: number) => new NextRequest(
  `https://www.imagentx.top/api/payment/creem?product=${product}&amount=${amount}&url=https://other.invalid`);
const book = () => resolvePrices({ siteFree: false, entries: PRICE_SLOTS.map(slot => ({ ...slot, ...readEntry(slot, undefined) })) });

beforeEach(() => {
  for (const product of CREEM_PRODUCTS) vi.stubEnv(`CREEM_PAYMENT_LINK_${product.productId.replaceAll('-', '_').toUpperCase()}`, undefined);
  vi.stubEnv('JWT_SECRET', randomUUID());
  mock.ready.mockReturnValue(true);
  mock.owned.mockResolvedValue([]);
  mock.fetch.mockResolvedValue(book());
});
afterEach(() => vi.unstubAllEnvs());

function proceed(product: typeof CREEM_PRODUCTS[number], patch: Record<string, string> = {}, origin = 'https://www.imagentx.top') {
  const body = new URLSearchParams({ product: product.productId, amount: String(product.amountMinor),
    email: 'Buyer@example.invalid', policy: DISCLOSURE_VERSION, ...patch });
  return POST(new NextRequest('https://www.imagentx.top/api/payment/creem', { method: 'POST', body, headers: { origin } }));
}

it.each(CREEM_PRODUCTS)('先确认告知再跳转到已核对的 $productId 付款链接', async product => {
  const result = await GET(request(product.productId, product.amountMinor));
  expect(result.status).toBe(303);
  expect(new URL(result.headers.get('location')!).pathname).toBe('/en/creem-checkout');
  const redirect = await proceed(product, { url: 'https://other.invalid' });
  expect(redirect.status).toBe(303);
  const link = new URL(redirect.headers.get('location')!);
  expect(link.origin + link.pathname).toBe(`https://www.creem.io/payment/${product.creemProductId}`);
  expect(link.toString()).not.toContain('Buyer');
  expect(verifyDisclosure(link.searchParams.get('metadata[meteor_refund]'), {
    product: product.creemProductId, email: 'buyer@example.invalid', amount: product.amountMinor,
  }, Date.now())).toMatchObject({ version: DISCLOSURE_VERSION });
  expect(result.headers.get('cache-control')).toContain('no-store');
});

it('配置 CREEM_API_KEY 时创建预填邮箱的动态 Checkout 会话并传递折扣与告知凭证', async () => {
  vi.stubEnv('CREEM_API_KEY', 'creem_test_key');
  const product = CREEM_PRODUCTS[1];
  const prices = book();
  prices.usd[product.productId].url = `https://www.creem.io/payment/${product.creemProductId}?discount_code=MSSALE123`;
  mock.fetch.mockResolvedValueOnce(prices);
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(
    JSON.stringify({ checkout_url: 'https://www.creem.io/checkout/chk_prefill_123' }),
    { status: 200, headers: { 'content-type': 'application/json' } },
  ));
  try {
    const res = await proceed(product);
    expect(res.status).toBe(303);
    expect(res.headers.get('location')).toBe('https://www.creem.io/checkout/chk_prefill_123');
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('https://api.creem.io/v1/checkouts');
    const payload = JSON.parse(String(init?.body));
    expect(payload).toMatchObject({
      product_id: product.creemProductId,
      customer: { email: 'buyer@example.invalid' },
      discount_code: 'MSSALE123',
    });
    expect(verifyDisclosure(payload.metadata.meteor_refund, {
      product: product.creemProductId, email: 'buyer@example.invalid', amount: product.amountMinor,
    }, Date.now())).toMatchObject({ version: DISCLOSURE_VERSION });
  } finally {
    fetchSpy.mockRestore();
  }
});

it('Checkout API 返回异常域名或失败时安全回退到静态付款链接', async () => {
  vi.stubEnv('CREEM_API_KEY', 'creem_test_key');
  const product = CREEM_PRODUCTS[0];
  const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(
    JSON.stringify({ checkout_url: 'https://evil.invalid/checkout/123' }),
    { status: 200, headers: { 'content-type': 'application/json' } },
  ));
  try {
    const res = await proceed(product);
    expect(res.status).toBe(303);
    const link = new URL(res.headers.get('location')!);
    expect(link.origin + link.pathname).toBe(`https://www.creem.io/payment/${product.creemProductId}`);
    expect(verifyDisclosure(link.searchParams.get('metadata[meteor_refund]'), {
      product: product.creemProductId, email: 'buyer@example.invalid', amount: product.amountMinor,
    }, Date.now())).toMatchObject({ version: DISCLOSURE_VERSION });
  } finally {
    fetchSpy.mockRestore();
  }
});
it('拦截未勾选、无效邮箱、旧价格、跨站请求及关闭的购买入口', async () => {
  const product = CREEM_PRODUCTS[0];
  expect((await proceed(product, { policy: '' })).status).toBe(400);
  expect((await proceed(product, { email: 'unknown' })).status).toBe(400);
  expect((await proceed(product, {}, 'https://other.invalid')).status).toBe(403);
  const old = await proceed(product, { amount: '1' });
  expect(new URL(old.headers.get('location')!).pathname).toBe('/en/pricing');
  mock.ready.mockReturnValueOnce(false);
  expect(new URL((await proceed(product)).headers.get('location')!).pathname).toBe('/en/pricing');
});

it.each(['xnook', null])('已拥有或无法确认授权时，点击和提交均不进入收银台 %s', async owner => {
  mock.owned.mockResolvedValue(owner == null ? null : [owner]);
  for (const result of [await GET(request('xnook', 499)), await proceed(CREEM_PRODUCTS[0])]) {
    expect(new URL(result.headers.get('location')!).pathname).toBe('/en/pricing');
  }
});

describe('旧页面点击时重新查价', () => {
  it.each(['price', 'siteFree', 'freeIds', 'delivery', 'pending', 'paused', 'offline'])('%s 不跳转至收银台', async reason => {
    const prices = book();
    if (reason === 'price') prices.usd.xnook.amount = 419;
    if (reason === 'siteFree') prices.siteFree = true;
    if (reason === 'freeIds') prices.freeIds.push('xnook');
    if (reason === 'delivery') mock.ready.mockReturnValue(false);
    if (reason === 'pending') prices.usd.xnook.pending = true;
    if (reason === 'paused') prices.usd.xnook.url = undefined;
    mock.fetch.mockResolvedValueOnce(reason === 'offline' ? null : prices);
    const res = await GET(request('xnook', 499));
    expect(res.status).toBe(303);
    expect(new URL(res.headers.get('location')!).pathname).toBe('/en/pricing');
  });
  it('拒绝未知产品', async () => {
    expect((await GET(request('not-a-product', 499))).status).toBe(404);
  });
});
