import { describe, expect, it } from 'vitest';
import { bundleComparison } from '../display';
import { priceKey } from '../model';

const id = 'mac-desktop-bundle';
function offers() {
  const sku = (product: string) => priceKey('CNY', product, 'lifetime');
  const usd = (amount: number) => ({ amount, url: 'https://example.invalid/offer', pending: false });
  return {
    cny: { [sku('xisland')]: { price: 12.9 }, [sku('xnook')]: { price: 9.9 }, [sku(id)]: { price: 16.9 } },
    usd: { xisland: usd(599), xnook: usd(499), [id]: usd(799) },
    freeIds: [] as string[], unavailable: [] as string[], siteFree: false,
  };
}

describe('单品页效率包差额', () => {
  it('跟随实时人民币和美元报价，绝不交叉换算', () => {
    const prices = offers();
    expect(bundleComparison('xisland', prices, false, [])).toEqual({ total: '¥16.9', difference: '¥4' });
    expect(bundleComparison('xnook', prices, true, [])).toEqual({ total: '$7.99', difference: '$3.00' });
    prices.cny[priceKey('CNY', id, 'lifetime')].price = 17.99;
    expect(bundleComparison('xnook', prices, false, [])).toEqual({ total: '¥17.99', difference: '¥8.09' });
  });

  it('免费、未核实、已拥有、没有折扣或不可售的报价不诱导加购', () => {
    const prices = offers();
    expect(bundleComparison('xisland', prices, false, null)).toBeNull();
    expect(bundleComparison('xisland', prices, false, ['xnook'])).toBeNull();
    expect(bundleComparison('xisland', { ...prices, siteFree: true }, true, [])).toBeNull();
    expect(bundleComparison('xnook', { ...prices, freeIds: ['xisland'] }, false, [])).toBeNull();
    expect(bundleComparison('xnook', { ...prices, unavailable: [id] }, false, [])).toBeNull();
    prices.usd[id].pending = true;
    prices.cny[priceKey('CNY', id, 'lifetime')].price = 23;
    expect(bundleComparison('xnook', prices, true, [])).toBeNull();
    expect(bundleComparison('xnook', prices, false, [])).toBeNull();
  });
});
