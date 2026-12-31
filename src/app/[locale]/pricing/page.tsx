import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StorefrontPricing from '@/components/StorefrontPricing';
import { SectionMasthead } from '@/components/section/SectionPage';
import { productLineIds } from '@/data/product-tracks';
import { SHOW_PRICING } from '@/lib/constants';
import { lifetimeOwnership } from '@/lib/pricing/ownership';
import { storefrontPrices } from '@/lib/pricing/store';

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
  searchParams?: Promise<{ updated?: string; currency?: string }>;
}) {
  if (!SHOW_PRICING) notFound();

  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'PricingPage' });

  const query = await searchParams;
  const prices = await storefrontPrices();
  const owned = prices && locale === 'en' && query?.currency !== 'CNY' ? await lifetimeOwnership() : undefined;
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main id="main-content">
        <SectionMasthead
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={locale === 'en' && query?.currency === 'CNY'
            ? 'Compare one-time and fixed-term licenses in Chinese yuan. Select “View USD prices” for international checkout.'
            : t('description', { count: productLineIds.length })}
        />

        <div className="mx-auto w-full max-w-7xl px-4 py-8 md:py-10">
          {query?.updated === '1' && locale === 'en' && <p role="status" className="mx-auto mb-4 max-w-6xl rounded-xl bg-white/10 p-4 text-sm text-white">
            The price or payment options have changed. Review the current offer before continuing.
          </p>}
          <StorefrontPricing prices={prices} locale={locale === 'en' ? 'en' : 'zh'} currency={query?.currency} owned={owned} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
