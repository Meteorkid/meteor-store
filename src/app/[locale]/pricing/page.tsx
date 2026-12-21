import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PricingSection from '@/components/PricingSection';
import CreemPricing from '@/components/CreemPricing';
import { SectionMasthead } from '@/components/section/SectionPage';
import { productLineIds } from '@/data/product-tracks';
import { SHOW_PRICING } from '@/lib/constants';
import { storefrontPrices } from '@/lib/pricing/store';
import { currentFreeLicenseOffers } from '@/lib/software-licenses/offers';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'PricingPage' });
  const title = t('title');
  const description = t('description', { count: productLineIds.length });
  return {
    title,
    description,
    ...buildOpenGraphMetadata({ title, description, path: `/${locale}/pricing`, locale }),
  };
}

/**
 * Meteor Pass 的独立定价页。
 *
 * 人民币方案复用首页的 PricingSection。英文页另有 Creem 美元单次付款区，
 * 价格与回调共用白名单。关闭定价时整页 404。
 */
export const dynamic = 'force-dynamic';

export default async function PricingPage({
  params, searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ updated?: string }>;
}) {
  if (!SHOW_PRICING) notFound();

  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'PricingPage' });

  const updated = (await searchParams)?.updated === '1';
  const prices = await storefrontPrices();
  const { freeLicenseOffers, bundleFree } = currentFreeLicenseOffers(locale === 'en' ? 'en' : 'zh', prices);
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main id="main-content">
        <SectionMasthead
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description', { count: productLineIds.length })}
        />

        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:py-10">
          {!prices && <p role="status" className="py-12 text-center">{locale === 'en' ? 'Prices are temporarily unavailable. Please refresh the page.' : '暂时无法获取价格，请刷新页面重试。'}</p>}
          {prices && locale === 'en' && (
            <>
              {updated && <p role="status" className="mx-auto mb-4 max-w-6xl rounded-xl bg-white/10 p-4 text-sm text-white">
                The price or payment options have changed. Review the current offer before continuing.
              </p>}
              <CreemPricing prices={prices.usd} freeLicensing={prices.siteFree} freeIds={prices.freeIds} unavailable={prices.unavailable} />
              <h2 className="t-title-2 mb-6 border-t border-white/10 pt-9 text-center">Plans in CNY</h2>
            </>
          )}
          {prices && <PricingSection
            prices={prices.cny}
            unavailable={prices.unavailable}
            bundleFree={bundleFree}
            productCount={productLineIds.length}
            freeLicenseOffers={freeLicenseOffers}
            cosmic
            showHeader={false}
          />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
