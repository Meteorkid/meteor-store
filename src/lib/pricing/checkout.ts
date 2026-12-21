import type { CreemEvent } from '@/lib/creem';
import { priceKey, type PriceTerms } from './model';
import { slotByKey } from './catalog';
import { readPriceEntry, termsAt } from './store';

type Checkout = Extract<CreemEvent, { kind: 'checkout.completed' }>;

export function acceptsPrice(terms: PriceTerms, event: Checkout, now: number) {
  if (terms.regular !== event.amountMinor) return false;
  // 未使用优惠的原价订单仍可能来自已分享的正式链接。
  if (!event.discountMinor) return true;
  return !!terms.sale && !!terms.discount && terms.discount.id === event.discountId &&
    terms.regular - terms.sale === event.discountMinor && (!terms.until || now < Date.parse(terms.until));
}

export async function matchesCreemPrice(productId: string, event: Checkout) {
  const slot = slotByKey.get(priceKey('USD', productId, 'lifetime'));
  if (!slot) return false;
  const entry = await readPriceEntry(slot);
  const now = Date.now();
  const at = event.orderedAt ? Date.parse(event.orderedAt) : now;
  if (at > now + 60_000) return false;
  if (acceptsPrice(entry.terms, event, at)) return true;
  if (event.orderedAt && entry.revision !== 'initial') {
    const historical = await termsAt(slot, event.orderedAt);
    if (historical.some(terms => acceptsPrice(terms, event, at))) return true;
  }
  // 改价已发到 Creem、回读尚未成功前不发新价订单，要求平台稍后重投。
  return entry.pending ? 'pending' as const : false;
}
