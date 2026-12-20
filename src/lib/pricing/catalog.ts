import { z } from 'zod';
import { passPlans, PASS_PRODUCT_ID } from '@/data/pass';
import { macDesktopBundlePlans, MAC_DESKTOP_BUNDLE_ID } from '@/data/mac-desktop-bundle';
import { PAID_SOFTWARE_PRODUCT_IDS } from '@/lib/software-licenses/types';
import { findProduct } from '@/lib/products';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { activeAmount, canClaim, matchesLink, priceKey, type PriceEntry, type PriceSlot, type PriceTerms, type UsdPrice } from './model';

const cnySlot = (productId: string, plan: { id: string; price: number }): PriceSlot => ({
  key: priceKey('CNY', productId, plan.id), currency: 'CNY',
  productId, planId: plan.id, defaultAmount: Math.round(plan.price * 100),
});

export const PRICE_SLOTS: PriceSlot[] = [
  ...PAID_SOFTWARE_PRODUCT_IDS.map(id => cnySlot(id, findProduct(id)!.pricing.find(plan => plan.id === 'lifetime')!)),
  ...macDesktopBundlePlans.map(plan => cnySlot(MAC_DESKTOP_BUNDLE_ID, plan)),
  ...passPlans.map(plan => cnySlot(PASS_PRODUCT_ID, plan)),
  ...CREEM_PRODUCTS.map((offer): PriceSlot => ({
    key: priceKey('USD', offer.productId, 'lifetime'), currency: 'USD',
    productId: offer.productId, planId: 'lifetime', defaultAmount: offer.amountMinor,
    creemProductId: offer.creemProductId,
  })),
];

export const slotByKey = new Map(PRICE_SLOTS.map(slot => [slot.key, slot]));

export class PriceError extends Error {
  constructor(public code: string, public status = 400) { super(code); }
}

const minor = z.number().int().min(1).max(99_999_999);
export const termsSchema = z.object({
  regular: minor,
  sale: minor.optional(),
  until: z.string().datetime().optional(),
  free: z.boolean().optional(),
  link: z.string().max(180).optional(),
  enabled: z.boolean().optional(),
}).strict();

const storedTerms = termsSchema.extend({
  discount: z.object({ id: z.string().regex(/^dis_[a-zA-Z0-9_-]+$/), code: z.string().regex(/^MS[A-Z0-9]+$/) }).strict().optional(),
});
const storedEntry = z.object({
  revision: z.string().uuid(),
  terms: z.unknown(),
  pending: z.object({ terms: termsSchema, startedAt: z.string().datetime(), lastAttempt: z.string().datetime(), operationId: z.string().uuid() }).strict().optional(),
}).strict();

export function validateTerms(slot: PriceSlot, terms: PriceTerms, now?: number) {
  if (terms.sale !== undefined && terms.sale >= terms.regular) throw new PriceError('invalidDiscount');
  if (terms.until && (!terms.sale || (now != null && Date.parse(terms.until) <= now))) throw new PriceError('invalidEnd');
  if (slot.currency === 'USD') {
    if (terms.free !== undefined || !slot.creemProductId || !terms.link || !matchesLink(terms.link, slot.creemProductId)
        || typeof terms.enabled !== 'boolean') throw new PriceError('invalidLink');
    if (terms.regular < 100 || (terms.sale != null && terms.sale < 100)) throw new PriceError('usdMinimum');
  } else if (terms.link !== undefined || terms.enabled !== undefined || terms.discount || (terms.free !== undefined && !canClaim(slot))) {
    throw new PriceError('invalidTerms');
  }
  if (terms.free && terms.sale) throw new PriceError('invalidDiscount');
}

// 显式置空/串商品的环境配置始终拥有停用权，管理端不能绕过。
export function allowedLink(slot: PriceSlot): string | undefined {
  if (!slot.creemProductId) return;
  const envKey = `CREEM_PAYMENT_LINK_${slot.productId.replaceAll('-', '_').toUpperCase()}`;
  const value = (process.env[envKey] ?? `https://www.creem.io/payment/${slot.creemProductId}`).trim();
  return matchesLink(value, slot.creemProductId) ? value : undefined;
}

export function readPublishedTerms(slot: PriceSlot, value: unknown) {
  const terms = storedTerms.parse(value);
  validateTerms(slot, terms);
  if (slot.currency === 'USD' && !!terms.sale !== !!terms.discount) throw new PriceError('invalidTerms');
  return terms;
}

export function readEntry(slot: PriceSlot, value: unknown): PriceEntry {
  if (value === undefined) return {
    revision: 'initial',
    terms: {
      regular: slot.defaultAmount,
      ...(slot.creemProductId ? {
        link: allowedLink(slot) ?? `https://www.creem.io/payment/${slot.creemProductId}`, enabled: true,
      } : {}),
    },
  };
  const entry = storedEntry.parse(value);
  const terms = readPublishedTerms(slot, entry.terms);
  if (entry.pending) {
    if (slot.currency !== 'USD') throw new PriceError('invalidTerms');
    validateTerms(slot, entry.pending.terms);
  }
  return { ...entry, terms };
}

export function usdOffer(slot: PriceSlot, entry: PriceEntry, now: number): UsdPrice {
  const { terms, pending } = entry;
  const amount = activeAmount(terms, now);
  const discounted = amount !== terms.regular;
  const url = !pending && terms.enabled && allowedLink(slot) && terms.link
    ? terms.link + (discounted ? `?discount_code=${terms.discount!.code}` : '')
    : undefined;
  return { amount, original: discounted ? terms.regular : undefined, url, pending: !!pending };
}
