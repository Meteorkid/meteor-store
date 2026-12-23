import { describe, expect, it } from 'vitest';
import { products } from '@/data/products';
import { priceKey } from '../model';
import { productPrice, usdOfferView } from '../display';

const product = products.find(p => p.id === 'xnook')!;
const price = {
  siteFree: false, freeIds: [] as string[], unavailable: [] as string[],
  cny: { [priceKey('CNY', 'xnook', 'lifetime')]: { price: 10.1, originalPrice: 12 } },
  usd: { xnook: { amount: 555, original: 650, url: 'https://example.invalid/internal' } },
};
describe('商城各入口共用的实时价格', () => {
  it('英文采用独立美元报价和折扣，中文采用人民币，不向客户端发送原始收银台地址', () => {
    const en = productPrice(product, price, 'en');
    expect(en).toEqual({ label: '$5.55', original: '$6.50', kind: 'paid' });
    expect(productPrice(product, price, 'zh')).toEqual({ label: '¥10.1', original: '¥12', kind: 'paid' });
    const view = usdOfferView('xnook', price, true);
    expect(view).toMatchObject({ href: '/api/payment/creem?product=xnook&amount=555', amount: 555, original: 650 });
    expect(JSON.stringify([en, view])).not.toContain('example.invalid');
  });
  it('等待同步、关闭渠道或无法交付都不产生购买链接，不能回退到另一币种', () => {
    const pending = { ...price, usd: { xnook: { ...price.usd.xnook, pending: true } } };
    expect(productPrice(product, pending, 'en')).toEqual({ kind: 'updating', label: 'Updating…' });
    expect(usdOfferView('xnook', pending, true)?.href).toBeUndefined();
    expect(usdOfferView('xnook', price, false)?.href).toBeUndefined();
    expect(usdOfferView('xnook', { ...price, usd: { xnook: { amount: 555 } } }, true)?.href).toBeUndefined();
    expect(productPrice(product, { ...price, usd: {} }, 'en').kind).toBe('unavailable');
    for (const locale of ['en', 'zh'] as const) {
      expect(productPrice(product, null, locale).kind).toBe('unavailable');
      expect(productPrice(product, { ...price, unavailable: ['xnook'] }, locale).kind).toBe('unavailable');
    }
  });
  it('限免优先于收费，不误伤其他产品和实验室的免费状态', () => {
    for (const changes of [{ freeIds: ['xnook'] }, { siteFree: true }]) {
      const book = { ...price, ...changes };
      expect(productPrice(product, book, 'zh').kind).toBe('claim');
      expect(productPrice(product, book, 'en').kind).toBe('claim');
      expect(usdOfferView('xnook', book, true)).toMatchObject({ status: 'free' });
      expect(usdOfferView('xnook', book, true)?.href).toBeUndefined();
    }
    expect(productPrice(product, { ...price, freeIds: ['xisland'] }, 'en').label).toBe('$5.55');
    expect(productPrice(products.find(p => p.id === 'tollow')!, null, 'en').kind).toBe('free');
  });
});
