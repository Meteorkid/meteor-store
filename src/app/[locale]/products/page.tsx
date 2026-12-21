import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductsSubnav from '@/components/products/ProductsSubnav';
import PassOwnedBadge from '@/components/PassOwnedBadge';
import CelestialField from '@/components/CelestialField';
import { products, localizeProduct } from '@/data/products';
import { flagshipProductIds, selectLabProducts, selectProductLine } from '@/data/product-tracks';
import { FOUR_SYMBOLS } from '@/data/celestial';
import type { Locale } from '@/i18n/routing';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { storefrontPrices } from '@/lib/pricing/store';
import { priceProduct, isFreeProduct } from '@/lib/pricing/model';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ProductsPage' });
  return {
    title: t('title'),
    description: t('description'),
    ...buildOpenGraphMetadata({ title: t('title'), description: t('description'), path: `/${locale}/products`, locale }),
  };
}

/**
 * 产品页只做货架：主线工具、免费入口和实验室项目。
 *
 * 星图、二十八宿与设计语言已经搬到 /story/design；
 * 这里保留产品卡与必要的分类入口，让访客第一眼看到东西本身。
 */
export const dynamic = 'force-dynamic';

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ProductsPage' });

  const prices = await storefrontPrices();
  const all = products.map(product => priceProduct(localizeProduct(product, locale as Locale), prices?.cny ?? {}));
  const isFree = (id: string) => !!prices && isFreeProduct(id, prices.siteFree, prices.freeIds);
  const line = selectProductLine(all);
  const lab = selectLabProducts(all);
  const flagship = line.slice(0, flagshipProductIds.length);
  const funnel = line.slice(flagshipProductIds.length);

  const lineAccent = FOUR_SYMBOLS.azureDragon;
  const labAccent = FOUR_SYMBOLS.blackTortoise;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <div className="relative overflow-hidden">
          <CelestialField seed="products-atlas" rgb={lineAccent.rgb} count={128} className="products-atlas-field" />
          {/* 顶部光晕贯穿信息条与栏目条，避免两段独立背景在滚动时重新起图。 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
            style={{ background: `radial-gradient(circle, rgb(${lineAccent.rgb} / 0.10) 0%, transparent 70%)` }}
          />
          <header className="relative z-10">
            <div className="mx-auto w-full max-w-7xl px-4 pb-1 pt-8 md:pt-10">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h1 className="t-title-2 text-white">{t('title')}</h1>
                  <p className="t-footnote max-w-xl text-white/55">{t('description')}</p>
                </div>
                <p className="t-footnote shrink-0 text-pretty text-white/40">
                  <span className="mr-1.5 text-white/55">{t('productMix')}</span>
                  {t('inventoryLine', { total: all.length, line: line.length, free: funnel.length, lab: lab.length })}
                </p>
              </div>
            </div>
          </header>

          <ProductsSubnav
            ariaLabel={t('sectionNav')}
            items={[
              ...line.map((product) => ({ id: product.id, name: product.name, group: 'line' })),
              ...lab.map((product) => ({ id: product.id, name: product.name, group: 'lab' })),
            ]}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-6">
          <PassOwnedBadge />
        </div>

        {/* ── 主线工具 ── */}
        <section id="core" className="relative scroll-mt-24 pb-10 pt-8 md:pb-12 md:pt-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, rgb(${lineAccent.rgb} / 0.28), transparent)` }}
          />
          <div className="mx-auto w-full max-w-7xl px-4">
            <SectionHeading
              label={`${t('navLine')} · ${line.length} ${locale === 'en' ? 'items' : '件'}`}
              rgb={lineAccent.rgb}
              title={t('lineTitle')}
              note={t('lineNote')}
            />

            <GroupLabel text={t('groupCore')} rgb={lineAccent.rgb} />
            <div className="mb-10 grid grid-cols-1 gap-7 md:grid-cols-2">
              {flagship.map((product) => (
                <div key={product.id} id={product.id} className="scroll-mt-28">
                  <ProductCard product={product} priority locale={locale as Locale} siteFreeEnabled={isFree(product.id)} pricesAvailable={!!prices && !prices.unavailable.includes(product.id)} />
                </div>
              ))}
            </div>

            <section id="free" className="scroll-mt-24">
              <GroupLabel text={t('groupFree')} rgb={lineAccent.rgb} note={t('groupFreeNote')} />
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {funnel.map((product) => (
                  <div key={product.id} id={product.id} className="scroll-mt-28">
                    <ProductCard product={product} locale={locale as Locale} siteFreeEnabled={isFree(product.id)} pricesAvailable={!!prices && !prices.unavailable.includes(product.id)} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>

        {/* ── 主线与实验室之间的分隔 ── */}
        <div aria-hidden="true" className="relative mx-auto my-2 h-px w-full max-w-4xl">
          <div
            className="h-px w-full"
            style={{
              background: `linear-gradient(90deg, transparent, rgb(${lineAccent.rgb} / 0.22) 30%, rgb(${labAccent.rgb} / 0.22) 70%, transparent)`,
            }}
          />
          <span
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: `rgb(${labAccent.rgb} / 0.7)`, boxShadow: `0 0 12px rgb(${labAccent.rgb} / 0.5)` }}
          />
        </div>

        {/* ── 实验室 ── */}
        <section id="lab" className="relative scroll-mt-24 overflow-hidden py-10 md:py-14">
          <CelestialField seed="lab-black-tortoise" rgb={labAccent.rgb} className="products-atlas-field" />
          <div className="mx-auto w-full max-w-7xl px-4">
            <SectionHeading
              label={`${t('navLab')} · ${lab.length} ${locale === 'en' ? 'items' : '件'}`}
              rgb={labAccent.rgb}
              title={t('labTitle')}
              note={t('labNote')}
            />
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {lab.map((product) => (
                <div key={product.id} id={product.id} className="scroll-mt-28">
                  <ProductCard product={product} locale={locale as Locale} siteFreeEnabled={isFree(product.id)} pricesAvailable={!!prices && !prices.unavailable.includes(product.id)} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

/** 分区标题：眉标写产品分组，正标题下压一条同色细线 */
function SectionHeading({ label, rgb, title, note }: { label: string; rgb: string; title: string; note: string }) {
  return (
    <div className="mb-7 max-w-3xl">
      <p className="t-eyebrow mb-2.5 flex items-center gap-2.5 uppercase" style={{ color: `rgb(${rgb} / 0.95)` }}>
        <span aria-hidden="true" className="h-px w-6" style={{ background: `rgb(${rgb} / 0.7)` }} />
        {label}
      </p>
      <h2 className="t-title-2 mb-2.5 text-balance text-white">{title}</h2>
      <div aria-hidden="true" className="mb-3 h-px w-12" style={{ background: `rgb(${rgb} / 0.45)` }} />
      <p className="max-w-2xl text-pretty text-sm leading-relaxed text-white/55">{note}</p>
    </div>
  );
}

/** 组标题：一颗小星 + 标签，比 h3 更轻，用来分「核心 / 免费」两组 */
function GroupLabel({ text, rgb, note }: { text: string; rgb: string; note?: string }) {
  return (
    <div className="mb-4">
      <h3 className="t-title-4 flex items-center gap-2.5 text-white/85">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: `rgb(${rgb} / 0.9)`, boxShadow: `0 0 10px rgb(${rgb} / 0.6)` }}
        />
        {text}
      </h3>
      {note && <p className="t-footnote mt-1.5 pl-4 text-white/60">{note}</p>}
    </div>
  );
}
