import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CelestialField from '@/components/CelestialField';
import ProductStarStory from '@/components/ProductStarStory';
import MansionChart from '@/components/section/MansionChart';
import { mansionChartCopy } from '@/components/section/mansion-chart-copy';
import { SectionMasthead } from '@/components/section/SectionPage';
import { products, localizeProduct } from '@/data/products';
import { selectLabProducts, selectProductLine } from '@/data/product-tracks';
import { FOUR_SYMBOLS } from '@/data/celestial';
import type { Locale } from '@/i18n/routing';
import { buildOpenGraphMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'StoryDesignPage' });
  return {
    title: t('title'),
    description: t('description'),
    ...buildOpenGraphMetadata({ title: t('title'), description: t('description'), path: `/${locale}/story/design`, locale }),
  };
}

/**
 * 产品页背后的设计故事。
 *
 * 产品页只留产品；星图、二十八宿与「为什么这样落位」放在这里，
 * 愿意多读一层的人可以继续，不愿意的人回到 /products 就能直接看东西。
 */
export default async function StoryDesignPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'StoryDesignPage' });

  const all = products.map((product) => localizeProduct(product, locale as Locale));
  const line = selectProductLine(all);
  const lab = selectLabProducts(all);
  const dragon = FOUR_SYMBOLS.azureDragon;

  return (
    <div className="story-design-scope min-h-screen bg-background text-foreground">
      <Header />

      <main className="relative overflow-hidden">
        <CelestialField seed="story-design-atlas" rgb={dragon.rgb} count={96} className="products-atlas-field" />
        <div
          aria-hidden="true"
          className="story-design-glow pointer-events-none absolute left-1/2 top-0 h-[520px] w-[860px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, rgb(${dragon.rgb} / 0.10) 0%, transparent 70%)` }}
        />
        <ProductStarStory rgb={dragon.rgb} />

        <div className="relative z-10">
          <SectionMasthead
            accent={dragon.rgb}
            eyebrow={t('eyebrow')}
            title={t('title')}
            description={t('description')}
            actions={(
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]"
              >
                {t('backToProducts')}
              </Link>
            )}
            aside={(
              <div className="glass-card rounded-2xl p-5">
                <p className="t-eyebrow text-white/60">{mansionChartCopy[locale as Locale].eyebrow}</p>
                <p className="mt-3 t-title-3 text-white">{mansionChartCopy[locale as Locale].total}</p>
                <p className="mt-3 border-t border-white/10 pt-3 t-footnote text-pretty text-white/55">
                  {t('asideNote', { line: line.length, lab: lab.length })}
                </p>
              </div>
            )}
          />

          <MansionChart
            locale={locale as Locale}
            lineCount={line.length}
            labCount={lab.length}
            copy={mansionChartCopy[locale as Locale]}
          />

          <section className="mx-auto w-full max-w-7xl px-4 pb-12 pt-2 md:pb-16">
            <div className="max-w-3xl">
              <p className="t-eyebrow text-white/60">{t('whyEyebrow')}</p>
              <h2 className="mt-3 t-title-2 text-balance text-white">{t('whyTitle')}</h2>
              <p className="mt-4 t-body text-pretty text-white/65">{t('whyBody')}</p>
              <p className="mt-4 t-body text-pretty text-white/65">{t('whyBody2')}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="glass-card rounded-2xl p-5">
                  <p className="t-title-4 text-white">{t('productRoleTitle')}</p>
                  <p className="mt-2 t-footnote text-white/60">{t('productRoleBody')}</p>
                </div>
                <div className="glass-card rounded-2xl p-5">
                  <p className="t-title-4 text-white">{t('storyRoleTitle')}</p>
                  <p className="mt-2 t-footnote text-white/60">{t('storyRoleBody')}</p>
                </div>
              </div>
              <p className="mt-8 t-footnote text-white/55">
                {t('docsNote')}{' '}
                <Link href="/docs/product-design-story" className="text-violet-200 underline underline-offset-4">
                  {t('docsLink')}
                </Link>
              </p>
            </div>
          </section>

          <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-0 md:pb-20">
            <Link href="/products" className="inline-flex min-h-11 items-center text-sm text-violet-200 underline underline-offset-4">
              {t('backToProducts')}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
