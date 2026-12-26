import { describe, expect, it } from 'vitest';
import { products } from '../products';
import { passPlans } from '../pass';
import { macDesktopBundlePlans } from '../mac-desktop-bundle';
import { SOFTWARE_PRODUCT_IDS } from '@/lib/software-licenses/types';
import { TRIAL_SECONDS } from '@/lib/software-licenses/lease';
import { softwareProductName } from '@/lib/software-licenses/policy';

describe('2026-12-17 商业化定版', () => {
  it('单品、效率包与 Pass 价格正确且无虚假划线价', () => {
    expect(products.find(p => p.id === 'xisland')?.pricing[0].price).toBe(12.9);
    expect(products.find(p => p.id === 'xnook')?.pricing[0].price).toBe(9.9);
    expect(macDesktopBundlePlans.map(p => p.price)).toEqual([9.9, 16.9]);
    expect(passPlans.map(p => p.price)).toEqual([6.9, 23.9, 43]);
    expect(passPlans.every(p => p.originalPrice === undefined)).toBe(true);
  });
  it('统一授权底座保留原有 15 款软件且试用 7 天', () => {
    expect(SOFTWARE_PRODUCT_IDS).toHaveLength(15);
    expect(new Set(SOFTWARE_PRODUCT_IDS).size).toBe(15);
    expect(TRIAL_SECONDS).toBe(7 * 24 * 60 * 60);
    for (const id of SOFTWARE_PRODUCT_IDS) expect(softwareProductName(id)).toBeTruthy();
  });
});
