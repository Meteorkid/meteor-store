import { CREEM_PRODUCTS } from '@/lib/creem';
import { SHOW_PRICING } from '@/lib/constants';
import { canDeliverCreem } from '@/lib/pricing/availability';
import { lifetimeOwnership } from '@/lib/pricing/ownership';
import { usdOfferView } from '@/lib/pricing/display';
import { storefrontPrices } from '@/lib/pricing/store';

/** 打开确认页和提交到收银台前都重查报价，不接受请求传来的跳转地址。 */
export async function currentCreemOffer(id: string | null, amount: string | null) {
  const product = CREEM_PRODUCTS.find(p => p.productId === id);
  if (!SHOW_PRICING || !product) return null;
  const prices = await storefrontPrices();
  if (!prices) return null;
  const quote = usdOfferView(product.productId, prices, canDeliverCreem(), await lifetimeOwnership());
  const url = prices.usd[product.productId]?.url;
  if (!quote.href || !url || String(quote.amount) !== amount) return null;
  return { product, amount: quote.amount, url };
}
