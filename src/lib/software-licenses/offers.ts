import { products, type Product } from '@/data/products';
import { FREE_LICENSE_OFFER } from '@/data/free-license-offer';
import type { Locale } from '@/i18n/routing';
import { isFreeProduct } from '@/lib/pricing/model';
import { MAC_DESKTOP_BUNDLE_ID } from '@/data/mac-desktop-bundle';
import { isSoftwareLicensingEnabled } from './config';

type OfferProduct = Pick<Product, 'id' | 'status'>;

/** 同步判断只用于已由服务端确认限免开启的展示层；领取接口必须再查数据库。 */
export function hasLimitedFreeLicense(product: OfferProduct, siteFreeEnabled = false): boolean {
  return siteFreeEnabled && isSoftwareLicensingEnabled() && product.status !== 'coming_soon'
    && FREE_LICENSE_OFFER.productIds.some(id => id === product.id);
}

export function currentFreeLicenseOffers(locale: Locale, prices: { siteFree: boolean; freeIds: string[] } | null) {
  const free = (id: string) => !!prices && isFreeProduct(id, prices.siteFree, prices.freeIds);
  return {
    freeLicenseOffers: products.filter(product => hasLimitedFreeLicense(product, free(product.id)))
      .map(product => ({ id: product.id, name: product.name[locale] })),
    bundleFree: isSoftwareLicensingEnabled() && free(MAC_DESKTOP_BUNDLE_ID),
  };
}
