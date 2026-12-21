import { MAC_DESKTOP_BUNDLE_ID, MAC_DESKTOP_BUNDLE_PRODUCT_IDS } from '@/data/mac-desktop-bundle';
import type { LocalizedProduct } from '@/data/products';

export type Currency = 'CNY' | 'USD';
export type PriceSlot = {
  key: string;
  currency: Currency;
  productId: string;
  planId: string;
  defaultAmount: number;
  creemProductId?: string;
};

// 所有持久化金额均为分（美分）。产品限免是授权策略，禁止用零元订单替代。
export type PriceTerms = {
  regular: number;
  sale?: number;
  until?: string;
  free?: boolean;
  link?: string;
  enabled?: boolean;
  discount?: { id: string; code: string };
};

export type PriceEntry = {
  revision: string;
  terms: PriceTerms;
  pending?: { terms: PriceTerms; startedAt: string; lastAttempt: string; operationId: string };
};

export type AdminPrice = PriceSlot & PriceEntry & { linkAllowed: boolean };
export type PriceHistory = {
  id: string;
  key: string;
  at: string;
  by: string;
  before: PriceTerms;
  after: PriceTerms;
  action: string;
};
export type PriceDashboard = {
  asOf: number;
  entries: AdminPrice[];
  history: PriceHistory[];
  siteFree: boolean;
  canSync: boolean;
  canDeliver: boolean;
  licensing: boolean;
};

export type CnyPrices = Record<string, { price: number; originalPrice?: number }>;
export type UsdPrice = { amount: number; original?: number; url?: string; pending?: boolean };
export const priceKey = (currency: Currency, productId: string, planId: string) =>
  `price:${currency}:${productId}:${planId}`;

export function toMinor(input: string): number | null {
  const match = /^(\d{1,6})(?:\.(\d{1,2}))?$/.exec(input.trim());
  if (!match) return null;
  const value = Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
  return value > 0 ? value : null;
}

export function activeAmount(terms: PriceTerms, now: number): number {
  return terms.sale && (!terms.until || Date.parse(terms.until) > now) ? terms.sale : terms.regular;
}

export function priceProduct(product: LocalizedProduct, prices: CnyPrices): LocalizedProduct {
  const price = prices[priceKey('CNY', product.id, 'lifetime')];
  if (!price) return product;
  return {
    ...product,
    pricing: product.pricing.map(plan => plan.id === 'lifetime' ? { ...plan, ...price } : plan),
  };
}

const claimableProducts = new Set<string>([...MAC_DESKTOP_BUNDLE_PRODUCT_IDS, MAC_DESKTOP_BUNDLE_ID]);

export function canClaim(slot: Pick<PriceSlot, 'currency' | 'planId' | 'productId'>) {
  return slot.currency === 'CNY' && slot.planId === 'lifetime' && claimableProducts.has(slot.productId);
}

export function isFreeProduct(productId: string, siteFree: boolean, freeIds: readonly string[]) {
  return claimableProducts.has(productId) && (siteFree || freeIds.includes(productId));
}

export const priceLabels: Record<string, { zh: string; en: string }> = {
  xnook: { zh: 'XNook', en: 'XNook' },
  xisland: { zh: 'XIsland', en: 'XIsland' },
  'mac-desktop-bundle': { zh: 'Mac 桌面效率包', en: 'Mac Desktop Efficiency Bundle' },
  'meteor-pass': { zh: 'Meteor Pass', en: 'Meteor Pass' },
};

export function matchesLink(link: string, productId: string): boolean {
  return /^https:\/\/(?:www\.)?creem\.io\/payment\/(prod_[a-zA-Z0-9]+)\/?$/.exec(link)?.[1] === productId;
}
