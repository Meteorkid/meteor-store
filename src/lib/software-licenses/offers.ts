import { products, type Product } from '@/data/products';
import { FREE_LICENSE_OFFER } from '@/data/free-license-offer';
import type { Locale } from '@/i18n/routing';
import { isSiteFreeLicenseEnabled } from '@/lib/free-license';
import { isSoftwareLicensingEnabled } from './config';

type OfferProduct = Pick<Product, 'id' | 'status'>;

/** 同步判断只用于已由服务端确认限免开启的展示层；领取接口必须再查数据库。 */
export function hasLimitedFreeLicense(product: OfferProduct, siteFreeEnabled = false): boolean {
  return siteFreeEnabled && isSoftwareLicensingEnabled() && product.status !== 'coming_soon'
    && FREE_LICENSE_OFFER.productIds.some(id => id === product.id);
}

export async function currentFreeLicenseOffers(locale: Locale) {
  const enabled = await isSiteFreeLicenseEnabled();
  return products.filter(product => hasLimitedFreeLicense(product, enabled))
    .map(product => ({ id: product.id, name: product.name[locale] }));
}
