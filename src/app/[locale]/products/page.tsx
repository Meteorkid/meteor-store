import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import ProductsSubnav from '@/components/products/ProductsSubnav';
import PassOwnedBadge from '@/components/PassOwnedBadge';
import CelestialField from '@/components/CelestialField';
import { localizeProduct } from '@/data/products';
import { getProductsWithCurrentDownloads } from '@/lib/product-updates/catalog';
import { flagshipProductIds, openProjectIds, selectLabProducts, selectProductLine } from '@/data/product-tracks';
import { FOUR_SYMBOLS } from '@/data/celestial';
import type { Locale } from '@/i18n/routing';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { storefrontPrices } from '@/lib/pricing/store';
import { productPrice } from '@/lib/pricing/display';
import { SHOW_PRICING } from '@/lib/constants';

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  const title = isEn
    ? 'Products - AI Desktop Tools, Free Utilities & Lab Projects'
    : '作品总览 - AI 桌面工具、免费效率软件与实验室项目';
  const description = isEn
    ? 'Explore all Meteor Store desktop AI tools, free utilities, and lab projects including XIsland, XNook, SelectWrite, and DuoCast with downloads and community remixes.'
    : '浏览 Meteor Store 全部原创工具与开源项目，涵盖 AI 编程灵动岛 XIsland、macOS 工具中心 XNook、划词翻译 SelectWrite、DuoCast 等，支持下载与社区二创交流。';
  return {
    title,
    description,
    ...buildOpenGraphMetadata({ title, description, path: `/${locale}/products`, locale }),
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

  const [products, prices] = await Promise.all([
    getProductsWithCurrentDownloads(),
    SHOW_PRICING ? storefrontPrices() : null,
  ]);
  const all = products.map(product => localizeProduct(product, locale as Locale));
  const labels = Object.fromEntries(products.map(product => [product.id, productPrice(product, prices, locale as Locale)]));
  const line = selectProductLine(all);
  const lab = selectLabProducts(all);
  const flagship = line.slice(0, flagshipProductIds.length);
  const funnel = line.slice(flagshipProductIds.length);

  const openIds = new Set<string>(openProjectIds);
  const labTools = lab.filter(product => !openIds.has(product.id));
  const open = lab.filter(product => openIds.has(product.id));
  const card = (product: (typeof all)[number]) => (
    <div key={product.id} id={product.id} className="scroll-mt-28">
      <ProductCard product={product} locale={locale as Locale} price={labels[product.id]} />
    </div>
  );

  const lineAccent = FOUR_SYMBOLS.azureDragon;
  const labAccent = FOUR_SYMBOLS.blackTortoise;

  return (
    <div className="study-products-page min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <div className="study-products-header-wrap relative overflow-hidden">
          <CelestialField seed="products-atlas" rgb={lineAccent.rgb} count={128} className="products-atlas-field" />
          {/* 顶部光晕贯穿信息条与栏目条，避免两段独立背景在滚动时重新起图。 */}
          <div
            aria-hidden="true"
            className="products-atlas-glow pointer-events-none absolute left-1/2 top-0 h-[480px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full blur-3xl"
            style={{ background: `radial-gradient(circle, rgb(${lineAccent.rgb} / 0.10) 0%, transparent 70%)` }}
          />
          <header className="relative z-10">
            <div className="mx-auto w-full max-w-7xl px-4 pb-1 pt-8 md:pt-10">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h1 className="t-title-2 text-white">{t('title')}</h1>
                  <p className="t-footnote max-w-xl text-white/55">{t('description')}</p>
                </div>
                <nav aria-label={t('productMix')} className="flex flex-wrap items-center gap-x-4 text-sm text-white/75">
                  <a className="inline-flex min-h-11 items-center gap-1.5 hover:text-white" href="#core">{t('navLine')} <span className="tabular-nums">{line.length}</span></a>
                  <a className="inline-flex min-h-11 items-center gap-1.5 hover:text-white" href="#lab">{t('navLab')} <span className="tabular-nums">{lab.length}</span></a>
                  <a className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[var(--site-accent)]" href="#open-projects">
                    {t('newProjects', { count: open.length })} <span aria-hidden="true">↓</span>
                  </a>
                </nav>
              </div>
            </div>
          </header>

          <ProductsSubnav
            ariaLabel={t('sectionNav')}
            items={[
              ...line.map((product) => ({ id: product.id, name: product.name, group: 'line' })),
              ...labTools.map((product) => ({ id: product.id, name: product.name, group: 'lab' })),
              ...open.map((product) => ({ id: product.id, name: product.name, group: 'open' })),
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
                  <ProductCard product={product} priority locale={locale as Locale} price={labels[product.id]} />
                </div>
              ))}
            </div>

            <section id="free" className="scroll-mt-24">
              <GroupLabel text={t('groupFree')} rgb={lineAccent.rgb} note={t('groupFreeNote')} />
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {funnel.map(card)}
              </div>
            </section>
          </div>
        </section>

        {/* ── 主线与实验室之间的分隔 ── */}
        <div aria-hidden="true" className="products-atlas-divider relative mx-auto my-2 h-px w-full max-w-4xl">
          <div
            className="products-atlas-divider-line h-px w-full"
            style={{
              background: `linear-gradient(90deg, transparent, rgb(${lineAccent.rgb} / 0.22) 30%, rgb(${labAccent.rgb} / 0.22) 70%, transparent)`,
            }}
          />
          <span
            className="products-atlas-divider-dot absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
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
              {labTools.map(card)}
            </div>
            <div id="open-projects" className="mt-12 scroll-mt-28 border-t border-white/10 pt-8">
              <h3 className="t-title-2">{t('openProjectsTitle')}</h3>
              <p className="mb-7 mt-3 text-[15px] leading-relaxed text-white/75">{t('openProjectsNote')}</p>
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2">{open.map(card)}</div>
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
      <p className="products-section-eyebrow t-eyebrow mb-2.5 flex items-center gap-2.5 uppercase" style={{ color: `rgb(${rgb} / 0.95)` }}>
        <span aria-hidden="true" className="products-section-eyebrow-line h-px w-6" style={{ background: `rgb(${rgb} / 0.7)` }} />
        {label}
      </p>
      <h2 className="t-title-2 mb-2.5 text-balance text-white">{title}</h2>
      <div aria-hidden="true" className="products-section-rule mb-3 h-px w-12" style={{ background: `rgb(${rgb} / 0.45)` }} />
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
          className="products-group-dot h-1.5 w-1.5 rounded-full"
          style={{ background: `rgb(${rgb} / 0.9)`, boxShadow: `0 0 10px rgb(${rgb} / 0.6)` }}
        />
        {text}
      </h3>
      {note && <p className="t-footnote mt-1.5 pl-4 text-white/60">{note}</p>}
    </div>
  );
}
