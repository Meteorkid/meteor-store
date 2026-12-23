import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { productLineIds } from '@/data/product-tracks';
import type { storefrontPrices } from '@/lib/pricing/store';
import { currentFreeLicenseOffers } from '@/lib/software-licenses/offers';
import CreemPricing from './CreemPricing';
import PricingSection from './PricingSection';

type Props = {
  prices: Awaited<ReturnType<typeof storefrontPrices>>;
  locale: Locale;
  home?: boolean;
  currency?: string;
  owned: string[] | null | undefined;
};

/** 英文站默认使用美元买断；人民币套餐需明确切换，避免混用价格与支付渠道。 */
export default function StorefrontPricing({ prices, locale, home = false, currency, owned }: Props) {
  if (!prices) return <p id="pricing" role="status" className="py-12 text-center">
    {locale === 'en' ? 'Prices are temporarily unavailable. Please refresh the page.' : '暂时无法获取价格，请刷新页面重试。'}
  </p>;

  if (locale === 'en' && currency !== 'CNY') {
    return <div id="pricing" className={home ? 'mx-auto max-w-7xl scroll-mt-20 px-4 py-16' : 'scroll-mt-20'}>
      <CreemPricing owned={owned} prices={prices.usd} freeLicensing={prices.siteFree} freeIds={prices.freeIds} unavailable={prices.unavailable} />
    </div>;
  }

  const { freeLicenseOffers, bundleFree } = currentFreeLicenseOffers(locale, prices);
  return <>
    {locale === 'en' && <div className="mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-3">
      <h2 className="t-title-2">Plans in CNY</h2>
      <Link href="/pricing#international" className="inline-flex min-h-11 items-center text-sm text-[color:var(--site-accent)] underline underline-offset-4">View USD prices →</Link>
    </div>}
    <PricingSection prices={prices.cny} unavailable={prices.unavailable} bundleFree={bundleFree}
      productCount={productLineIds.length} freeLicenseOffers={freeLicenseOffers} cosmic={!home} showHeader={home} />
  </>;
}
