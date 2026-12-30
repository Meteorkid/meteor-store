import { MAC_DESKTOP_BUNDLE_ID, MAC_DESKTOP_BUNDLE_PRODUCT_IDS } from '@/data/mac-desktop-bundle';
import { openProjectIds } from '@/data/product-tracks';
import type { Product } from '@/data/products';
import type { Locale } from '@/i18n/routing';
import { freeLicenseClaimLabel } from '@/data/free-license-offer';
import { isFreeProduct, priceKey, type CnyPrices, type UsdPrice } from './model';

type Offers = {
  usd: Record<string, UsdPrice>;
  siteFree: boolean;
  freeIds: readonly string[];
  unavailable: readonly string[];
};

export type UsdOfferView = {
  status: 'paid' | 'free' | 'updating' | 'unavailable';
  amount: number;
  original?: number;
  href?: string;
  owned?: boolean;
  verificationFailed?: boolean;
};

export function usdLabel(minor: number) {
  return `$${(minor / 100).toFixed(2)}`;
}

/** 公开展示只使用站内核价路径，Creem 原始链接和折扣码留在服务端。 */
export function usdOfferView(id: string, prices: Offers, ready: boolean, owned: string[] | null = []): UsdOfferView {
  const quote = prices.usd[id];
  if (!quote || prices.unavailable.includes(id)) return { status: 'unavailable', amount: 0 };
  if (isFreeProduct(id, prices.siteFree, prices.freeIds)) return { status: 'free', amount: 0 };
  if (quote.pending) return { status: 'updating', amount: 0 };
  const alreadyOwned = owned?.includes(id);
  return {
    status: 'paid', amount: quote.amount, original: quote.original,
    owned: alreadyOwned, verificationFailed: owned === null,
    href: ready && quote.url && alreadyOwned === false ? `/api/payment/creem?product=${id}&amount=${quote.amount}` : undefined,
  };
}

export type ProductPrice = {
  kind: 'paid' | 'free' | 'claim' | 'updating' | 'unavailable' | 'upcoming';
  label: string;
  original?: string;
};

/** 首页、行星轨道、目录和详情共用同一报价快照。免费项目不依赖支付服务可用性。 */
export function productPrice(
  product: Pick<Product, 'id' | 'status' | 'pricing'>,
  prices: (Offers & { cny: CnyPrices }) | null,
  locale: Locale,
): ProductPrice {
  const en = locale === 'en';
  if (product.status === 'coming_soon') return { kind: 'upcoming', label: en ? 'Coming soon' : '即将上架' };
  if (openProjectIds.some(id => id === product.id) || product.pricing.some(plan => plan.price === 0)) return { kind: 'free', label: en ? 'Free' : '免费' };
  const unavailable: ProductPrice = { kind: 'unavailable', label: en ? 'Unavailable' : '暂不可用' };
  if (!prices || prices.unavailable.includes(product.id)) return unavailable;
  if (en) {
    const offer = usdOfferView(product.id, prices, false);
    if (offer.status === 'free') return { kind: 'claim', label: freeLicenseClaimLabel.en };
    if (offer.status === 'updating') return { kind: 'updating', label: 'Updating…' };
    if (offer.status !== 'paid') return unavailable;
    return { kind: 'paid', label: usdLabel(offer.amount), original: offer.original ? usdLabel(offer.original) : undefined };
  }
  const price = prices.cny[priceKey('CNY', product.id, 'lifetime')];
  if (!price) return unavailable;
  if (isFreeProduct(product.id, prices.siteFree, prices.freeIds)) {
    return { kind: 'claim', label: freeLicenseClaimLabel.zh, original: `¥${price.price}` };
  }
  return { kind: 'paid', label: `¥${price.price}`, original: price.originalPrice ? `¥${price.originalPrice}` : undefined };
}

/** 只在同币种、未持有且套装确实优惠时展示差额。差额用于比较，不代表购买后的补差升级。 */
export function bundleComparison(id: string, prices: Offers & { cny: CnyPrices }, usd: boolean, owned: string[] | null) {
  const singleIndex = MAC_DESKTOP_BUNDLE_PRODUCT_IDS.findIndex(item => item === id);
  if (singleIndex < 0 || !owned) return null;
  const ids = [...MAC_DESKTOP_BUNDLE_PRODUCT_IDS, MAC_DESKTOP_BUNDLE_ID];
  if (ids.some(item => owned.includes(item) || prices.unavailable.includes(item)
    || isFreeProduct(item, prices.siteFree, prices.freeIds))) return null;

  const amounts = ids.map(item => {
    if (!usd) return Math.round((prices.cny[priceKey('CNY', item, 'lifetime')]?.price ?? 0) * 100);
    const offer = usdOfferView(item, prices, true);
    return offer.href ? offer.amount : 0;
  });
  if (!amounts.every(value => Number.isSafeInteger(value) && value > 0)) return null;
  const [first, second, total] = amounts;
  const difference = total - amounts[singleIndex];
  if (difference <= 0 || total >= first + second) return null;
  const format = (minor: number) => usd ? usdLabel(minor) : `¥${minor / 100}`;
  return { total: format(total), difference: format(difference) };
}
