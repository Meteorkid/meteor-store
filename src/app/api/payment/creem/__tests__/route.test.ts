import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { PRICE_SLOTS, readEntry } from '@/lib/pricing/catalog';
import { resolvePrices } from '@/lib/pricing/store';
import { GET } from '../route';

const mock = vi.hoisted(() => ({ fetch: vi.fn(), ready: vi.fn() }));
vi.mock('@/lib/constants', async original => ({ ...await original<typeof import('@/lib/constants')>(), SHOW_PRICING: true }));
vi.mock('@/lib/pricing/store', async original => ({ ...await original<typeof import('@/lib/pricing/store')>(), storefrontPrices: mock.fetch }));
vi.mock('@/lib/pricing/availability', () => ({ canDeliverCreem: mock.ready }));
vi.mock('@/lib/rate-limit', () => ({ getClientIp: () => '127.0.0.1', rateLimit: async () => ({ limited: false }) }));

const request = (product: string, amount: number) => new NextRequest(
  `https://www.imagentx.top/api/payment/creem?product=${product}&amount=${amount}&url=https://other.invalid`);
const book = () => resolvePrices({ siteFree: false, entries: PRICE_SLOTS.map(slot => ({ ...slot, ...readEntry(slot, undefined) })) });

beforeEach(() => {
  for (const product of CREEM_PRODUCTS) vi.stubEnv(`CREEM_PAYMENT_LINK_${product.productId.replaceAll('-', '_').toUpperCase()}`, undefined);
  mock.ready.mockReturnValue(true);
  mock.fetch.mockResolvedValue(book());
});
afterEach(() => vi.unstubAllEnvs());

it.each(CREEM_PRODUCTS)('正确报价只能跳转当前已核对的 $productId 付款链接', async product => {
  const result = await GET(request(product.productId, product.amountMinor));
  expect(result.status).toBe(303);
  expect(result.headers.get('location')).toBe(`https://www.creem.io/payment/${product.creemProductId}`);
  expect(result.headers.get('cache-control')).toContain('no-store');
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
