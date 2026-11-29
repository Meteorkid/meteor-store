import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import PassOwnedBadge from '@/components/PassOwnedBadge';
import CelestialField from '@/components/CelestialField';
import { SectionMasthead, SectionTabs } from '@/components/section/SectionPage';
import { products, localizeProduct } from '@/data/products';
import { flagshipProductIds, selectLabProducts, selectProductLine } from '@/data/product-tracks';
import { FOUR_SYMBOLS } from '@/data/celestial';
import type { Locale } from '@/i18n/routing';
import { buildOpenGraphMetadata } from '@/lib/seo';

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
export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ProductsPage' });

  const all = products.map((product) => localizeProduct(product, locale as Locale));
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
          <SectionMasthead
            className="relative z-10"
            accent={lineAccent.rgb}
            eyebrow={t('eyebrow')}
            title={t('title')}
            description={t('description')}
            actions={(
              <>
                <a href="#core" className="inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-semibold text-black transition-colors hover:bg-white/85">
                  {t('browseLine')}
                </a>
                <a href="#lab" className="inline-flex min-h-11 items-center rounded-xl border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]">
                  {t('browseLab')}
                </a>
              </>
            )}
            aside={(
              <div className="glass-card rounded-2xl p-5">
                <p className="t-eyebrow text-white/60">{t('productMix')}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <strong className="block t-title-3 tabular-nums text-white">{line.length}</strong>
                    <span className="t-footnote text-white/50">{t('navLine')}</span>
                  </div>
                  <div>
                    <strong className="block t-title-3 tabular-nums text-white">{lab.length}</strong>
                    <span className="t-footnote text-white/50">{t('navLab')}</span>
                  </div>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 t-footnote text-pretty text-white/55">
                  {t('inventoryNote', { total: all.length, free: funnel.length })}
                </p>
              </div>
            )}
          />

          <SectionTabs
            className="relative z-10 bg-black/20 backdrop-blur-sm"
            ariaLabel={t('sectionNav')}
            accent={lineAccent.rgb}
            items={[
              { href: '#core', label: t('navLine'), active: true, count: line.length },
              { href: '#free', label: t('groupFree'), count: funnel.length },
              { href: '#lab', label: t('navLab'), count: lab.length },
            ]}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-6">
          <PassOwnedBadge />
        </div>

        {/* ── 主线工具 ── */}
        <section id="core" className="relative scroll-mt-24 pb-12 pt-10 md:pb-16 md:pt-14">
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
            <div className="mb-12 grid grid-cols-1 gap-7 md:grid-cols-2">
              {flagship.map((product) => (
                <ProductCard key={product.id} product={product} priority locale={locale as Locale} />
              ))}
            </div>

            <section id="free" className="scroll-mt-24">
              <GroupLabel text={t('groupFree')} rgb={lineAccent.rgb} note={t('groupFreeNote')} />
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {funnel.map((product) => (
                  <ProductCard key={product.id} product={product} locale={locale as Locale} />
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
        <section id="lab" className="relative scroll-mt-24 overflow-hidden py-14 md:py-20">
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
                <ProductCard key={product.id} product={product} locale={locale as Locale} />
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
    <div className="mb-10 max-w-3xl">
      <p className="t-eyebrow mb-4 flex items-center gap-2.5 uppercase" style={{ color: `rgb(${rgb} / 0.95)` }}>
        <span aria-hidden="true" className="h-px w-6" style={{ background: `rgb(${rgb} / 0.7)` }} />
        {label}
      </p>
      <h2 className="t-title-1 mb-3 text-balance text-white">{title}</h2>
      <div aria-hidden="true" className="mb-4 h-px w-16" style={{ background: `rgb(${rgb} / 0.45)` }} />
      <p className="t-body max-w-2xl text-pretty text-white/60">{note}</p>
    </div>
  );
}

/** 组标题：一颗小星 + 标签，比 h3 更轻，用来分「核心 / 免费」两组 */
function GroupLabel({ text, rgb, note }: { text: string; rgb: string; note?: string }) {
  return (
    <div className="mb-5">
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
