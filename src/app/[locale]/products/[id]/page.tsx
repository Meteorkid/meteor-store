import ProductLogo from '@/components/ProductLogo';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { and, eq, or } from 'drizzle-orm';
import TransitionLink from '@/components/TransitionLink';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductGallery from '@/components/ProductGallery';
import styles from '@/components/ProductShowcase.module.css';
import { productCardInfo } from '@/data/product-card';
import { getProductGuide } from '@/data/product-guides';
import ProductVisual from '@/components/ProductVisual';
import InstallCommand from '@/components/InstallCommand';
import DownloadSection from '@/components/DownloadSection';
import ProductDemoEmbed from '@/components/ProductDemoEmbed';
import PassOwnedBadge from '@/components/PassOwnedBadge';
import ProductPricingCards from '@/components/ProductPricingCards';
import { CreemOfferCard, CreemTerms } from '@/components/CreemPricing';
import ProductPriceLabel from '@/components/ProductPriceLabel';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { canDeliverCreem } from '@/lib/pricing/availability';
import { lifetimeOwnership } from '@/lib/pricing/ownership';
import { bundleComparison, productPrice, usdOfferView } from '@/lib/pricing/display';
import ProductCommunityPreview from '@/components/product-community/ProductCommunityPreview';
import PermissionNote from '@/components/PermissionNote';
import { getBrowserExperience } from '@/data/app-manifest';
import { products, localizeProduct } from '@/data/products';
import {
  countIntegrationsByStatus,
  formatIntegrationCopy,
  integrationSectionCopy,
  integrationStatusLabels,
  xislandIntegrations,
  type Integration,
} from '@/data/xisland-integrations';
import { getProductWithCurrentDownloads } from '@/lib/product-updates/catalog';
import { isChangelogProduct } from '@/data/product-changelog';
import { ANNUAL_DISCOUNT, CONTACT_EMAIL, SHOW_PRICING, SITE_URL } from '@/lib/constants';
import { buildOpenGraphMetadata, safeJsonLd } from '@/lib/seo';
import { buildBreadcrumbSchema, buildProductSchema } from '@/lib/structured-data';
import { routing, type Locale } from '@/i18n/routing';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import { hasLimitedFreeLicense } from '@/lib/software-licenses/offers';
import { storefrontPrices } from '@/lib/pricing/store';
import { isFreeProduct, priceProduct } from '@/lib/pricing/model';
import { isSoftwareProductId } from '@/lib/software-licenses/types';
import { freeLicenseBannerTitle } from '@/data/free-license-offer';
import { getSession } from '@/lib/auth';
import { db } from '@/lib/db';
import { orders } from '@/lib/db/schema';

export const dynamic = 'force-dynamic';

interface ProductPageProps {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ annual?: string; currency?: string }>;
}

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    products.map((product) => ({ locale, id: product.id }))
  );
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { locale, id } = await params;
  const raw = await getProductWithCurrentDownloads(id);
  const t = await getTranslations({ locale, namespace: 'ProductDetailPage' });
  if (!raw) return { title: t('notFound') };
  const product = localizeProduct(raw, locale as Locale);
  // 根布局会用 `%s | Meteor Store` 统一补品牌名，这里重复写会产生两个后缀。
  const title = `${product.name} - ${product.tagline}`;
  return {
    title,
    description: product.description,
    // 产品级关键词在这里下发，而不是塞进根布局那组通用词——通用词描述的是整站，
    // 具体到某一款工具时它们全部不命中。空数组必须整个省略：Next 会把空数组
    // 渲染成 `<meta name="keywords" content="">`，那是一份明示的「本页无关键词」。
    ...(product.keywords.length > 0 ? { keywords: product.keywords } : {}),
    ...buildOpenGraphMetadata({
      title,
      description: product.description,
      path: `/${locale}/products/${product.id}`,
      locale,
      image: product.media?.cover,
      imageAlt: product.name,
      imageWidth: 1280,
      imageHeight: 800,
    }),
  };
}

export default async function ProductPage({ params, searchParams }: ProductPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'ProductDetailPage' });
  // 面包屑的文字必须与页面上真实可见的导航一致，所以直接复用 Header 的译名，
  // 而不是在产品页再写一套「产品/首页」——两处一旦不同步，结构化数据就在说谎
  const tNav = await getTranslations({ locale, namespace: 'Header' });
  const student = await getTranslations({ locale, namespace: 'StudentPage' });
  const { annual, currency } = await searchParams;
  const raw = await getProductWithCurrentDownloads(id);
  if (!raw) notFound();

  const needsQuote = raw.pricing.some(tier => tier.price > 0);
  const prices = SHOW_PRICING && needsQuote ? await storefrontPrices() : null;
  const international = locale === 'en' && needsQuote ? CREEM_PRODUCTS.find(item => item.productId === id) : undefined;
  const useUsd = !!international && currency !== 'CNY';
  const label = productPrice(raw, prices, useUsd ? 'en' : 'zh');
  const cnySelected = !!international && !useUsd;
  const owned = prices && needsQuote ? await lifetimeOwnership() : [];
  const usd = useUsd && prices ? usdOfferView(id, prices, canDeliverCreem(), owned) : undefined;
  const showPricing = SHOW_PRICING && (!needsQuote || label.kind !== 'unavailable');
  const product = priceProduct(localizeProduct(raw, locale as Locale), prices?.cny ?? {});
  const isAnnual = annual === 'true';
  const guide = getProductGuide(id, locale as Locale);
  const experience = getBrowserExperience(product);
  const experienceLabel = product.category === 'game'
    ? t('playGame')
    : t(experience?.requiresLogin && !(await getSession()) ? 'loginToExperience' : 'onlineExperience');
  const primaryDownload = product.downloads?.find((download) => download.icon !== 'github');
  const launchLink = experience && (
    <Link href={experience.href} prefetch={false} target="_blank" rel="noopener noreferrer" className={styles.primary}>
      {experienceLabel} <span aria-hidden="true">↗</span>
    </Link>
  );
  const downloadLink = primaryDownload && (
    <a href="#download" className={styles.primary}>
      {(product.downloads?.length ?? 0) > 1 ? t('chooseDownload') : primaryDownload.label}
    </a>
  );
  const startTitle = experience ? 'startOnline' : primaryDownload ? 'startDownload' : 'startSource';
  const startNote = experience ? 'openNote' : primaryDownload ? 'checkBuild' : 'sourceNote';
  const softwareTrial = isSoftwareLicensingEnabled() && isSoftwareProductId(id);
  const freeLicenseOffer = !!prices && hasLimitedFreeLicense(product, isFreeProduct(id, prices.siteFree, prices.freeIds));
  // 领过码就把下载区的引导换成「去账户页查看」，不再劝人重复领取一次。
  const licenseClaimed = usd?.owned || (softwareTrial && await hasClaimedLicense(id));
  const bundle = prices && !licenseClaimed && label.kind === 'paid' && (!useUsd || usd?.href)
    ? bundleComparison(id, prices, useUsd, owned) : null;
  const studentSubject = encodeURIComponent(`${student('emailSubject')} · ${product.name}`);
  const studentLink = 'inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2';
  const studentActions = (
    <>
      <Link href="/student" className={`${studentLink} font-semibold text-[color:var(--site-accent)]`}>
        <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
          <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
        </svg>
        {student('title')} <span className="hidden min-[360px]:inline" aria-hidden="true">→</span>
      </Link>
      <a href={`mailto:${CONTACT_EMAIL}?subject=${studentSubject}`} className={`${studentLink} text-white/85`}>
        <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <rect x="2.5" y="5" width="19" height="14" rx="3" />
          <path d="m3 7 9 6 9-6" />
        </svg>
        {student('emailMe')}
      </a>
    </>
  );

  // 产品实体 + 面包屑。价格是否下发跟着 SHOW_PRICING 走，见 structured-data.ts 的说明。
  const productSchema = buildProductSchema({
    product: freeLicenseOffer ? { ...product, pricing: product.pricing.map(plan => ({ ...plan, price: 0 })) } : product,
    locale: locale as Locale,
    showPricing: showPricing && (!usd || usd.status === 'free' || !!usd.href),
    usdMinor: usd?.amount,
    // 集成路线写进 featureList：页面上可见，措辞与页面一致（含验证状态）。
    // 其他产品没有这个概念，只给 XIsland 传。
    featureList:
      product.id === 'xisland'
        ? xislandIntegrations.map(
            (item) =>
              `${item.name} — ${item.route[locale as Locale]}（${integrationStatusLabels[item.status][locale as Locale]}）`,
          )
        : undefined,
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: tNav('home'), url: `${SITE_URL}/${locale}` },
    { name: tNav('products'), url: `${SITE_URL}/${locale}/products` },
    { name: product.name, url: `${SITE_URL}/${locale}/products/${product.id}` },
  ]);

  return (
    <div className="study-product-detail-page min-h-screen bg-black text-white">
      {/* 结构化数据：JSON-LD 是数据块不是可执行脚本，不受 CSP script-src 约束，
          与 blog/[slug] 的做法一致，无需 nonce */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd([productSchema, breadcrumbSchema]) }}
      />
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-8">
        <div className="study-product-hero-shell">
        <div className="study-product-hero-bar flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <TransitionLink href={`/${locale}/products`} className="inline-flex min-h-8 items-center gap-1.5 t-footnote text-gray-400 transition-colors hover:text-white">
            <span aria-hidden>←</span> {t('backToProducts')}
          </TransitionLink>
          <div className="flex flex-wrap items-center gap-1.5">
            {product.platforms.map((platform) => (
              <span key={platform} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-gray-300">
                {platform}
              </span>
            ))}
          </div>
        </div>

        <section className={styles.hero}>
          <div className={styles.intro}>
            <div className="flex items-center gap-3 sm:gap-4">
              <ProductLogo src={product.logo} size={52} />
              <h1 className="min-w-0 font-bold text-white" style={{ viewTransitionName: `product-title-${product.id}` }}>{product.name}</h1>
            </div>
            <p className={styles.tagline}>{product.tagline}</p>
          </div>
          <div className={styles.summary}>
            <p className={styles.description}>{product.description}</p>
            <div className={styles.actions}>
              {launchLink}
              {downloadLink}
              {/* 开发者主要从 GitHub 找工具，产品页不给入口等于关掉唯一免费的发现渠道。 */}
              {(licenseClaimed || freeLicenseOffer) && (
                <a
                  href={licenseClaimed ? '/account#software-licenses' : '#pricing'}
                  className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  {licenseClaimed ? t('licenseClaimOwnedCta') : t('claimLicenseCta')}
                </a>
              )}
              {showPricing && needsQuote && !licenseClaimed && label.kind === 'paid' && (
                <a href="#pricing" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--site-border)] bg-[var(--site-choice)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                  <ProductPriceLabel price={label} />
                  <span className="text-white/75">{useUsd ? 'USD · Lifetime' : t('periodLifetime')} ↓</span>
                </a>
              )}
            </div>
            {softwareTrial && primaryDownload && !primaryDownload.gated && !freeLicenseOffer && !licenseClaimed && (
              <p className="mt-3 text-sm font-medium text-white/80">{t('desktopTrial')}</p>
            )}
            <aside aria-label={student('title')} className="mt-4 max-w-xl rounded-2xl border border-[var(--site-border)] bg-[var(--site-choice)] px-3 pb-3 min-[360px]:px-4">
              <div className="flex flex-wrap items-center justify-between gap-x-2">{studentActions}</div>
              <p className="text-sm leading-6 text-pretty text-white/80">{student('productHint')}</p>
            </aside>
            {(product.sourcePreview || product.github || product.demo) && (
              <div className={styles.actions}>
                {product.sourcePreview && (
                  <a
                    href={product.sourcePreview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4"
                  >
                    {product.sourcePreview.label}
                  </a>
                )}
                {product.github && (
                  <a
                    href={product.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={!primaryDownload && !experience ? styles.primary : 'gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10'}
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33s1.7.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z" /></svg>
                    {t('viewOnGitHub')}
                  </a>
                )}
                {product.demo && (
                  <a href={product.demo} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                    {t('liveDemo')}
                  </a>
                )}
              </div>
            )}
            {primaryDownload && freeLicenseOffer && !licenseClaimed && (
              <p className="mt-3 text-sm leading-6 text-white/75">{t('trialClaimHint')}</p>
            )}
            {product.macBundleName && primaryDownload && (
              <Link href="/docs/macos-cannot-open-app" className="mt-2 inline-flex min-h-11 items-center text-sm text-white/75 underline underline-offset-4">
                {t('macInstallTitle')} →
              </Link>
            )}
          </div>
          <div className={styles.heroVisual}>
            <ProductVisual product={productCardInfo(product)} priority controls className="shadow-[0_35px_100px_rgb(var(--site-glass-shadow)/0.28)]" transitionName={`product-visual-${product.id}`} />
          </div>
        </section>
        </div>

        <ProductGallery
          key={product.id}
          product={{ name: product.name, media: product.media }}
          chapters={guide.chapters}
          note={guide.note}
        />
        {product.demo && <ProductDemoEmbed product={product} />}

        <section className={styles.guide} id="how-to" aria-labelledby="guide-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className="t-eyebrow">{t('firstSteps')}</p>
              <h2 className="t-title-2" id="guide-title">{guide.goal}</h2>
            </div>
            {product.id === 'omnicrawl' ? (
              <a href="/products/omnicrawl/garden.html" download="garden.html">
                {locale === 'en' ? 'Download garden.html' : '下载示例 garden.html'} <span aria-hidden="true">↓</span>
              </a>
            ) : guide.article ? (
              <Link href={`/docs/${guide.article}`}>
                {t('moreInstructions')}
                <span aria-hidden="true">→</span>
              </Link>
            ) : product.github && !experience && (
              <a href={`${product.github}#readme`} target="_blank" rel="noopener noreferrer">
                {t('readSetup')} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          <ol>
            {guide.steps.map(([title, instruction], index) => (
              <li key={title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="t-title-3">{title}</h3>
                <p>{instruction}</p>
              </li>
            ))}
          </ol>
          <details>
            <summary>{t('trouble')}</summary>
            <p>{guide.tip}</p>
          </details>
          {product.id === 'ex-memory' && (
            <div className="mt-5 text-sm leading-relaxed text-white/75">
              <p>{t('exMemorySetup')}</p>
              <p className="mt-3">{t('exMemoryPrivacy')}</p>
              <Link href="/privacy#ex-memory" className="inline-flex min-h-11 items-center text-[var(--site-accent)] underline underline-offset-4">
                {t('privacyPolicy')}
              </Link>
            </div>
          )}
          {product.id === 'skeleton-anatomy' && (
            <p className={styles.credit}>
              {t('modelCredit')}{' '}
              <a href="https://sketchfab.com/3d-models/ct-derived-human-skeleton-7235c83248574ce986dd9e8b35159afa" target="_blank" rel="noopener noreferrer">{t('assetAttribution')}</a>
              {' · '}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
            </p>
          )}
          {product.category === 'game' && (
            <p className={styles.credit}>
              <a href={`/game-assets/${product.id}/LICENSE.txt`} target="_blank" rel="noopener noreferrer">{t('gameCredit')} · MIT © make.fun</a>
            </p>
          )}
        </section>

        <InstallCommand product={product} />

        <DownloadSection product={product} licenseClaimed={licenseClaimed} siteFreeEnabled={freeLicenseOffer}
          pricingHref={cnySelected ? `/products/${id}?currency=CNY#pricing` : undefined} />

        {/* 更新日志入口。放在下载区之后而不是导航里：它是「装完之后」才会看的页面，
            放在这里既不抢首屏，也让爬虫有一条从产品页直达的路径。 */}
        {isChangelogProduct(product.id) && (
          <p className="mb-20 -mt-12">
            <Link
              href={`/products/${product.id}/changelog`}
              className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white"
            >
              {locale === 'en' ? 'Full changelog' : '查看完整更新日志'}
              <span aria-hidden>→</span>
            </Link>
          </p>
        )}

        {/* 辅助功能授权说明。紧跟下载/更新日志，因为它是「装好之后第一次点
            『继续下一步』」才会撞上的问题；是否渲染由组件按 productId 判断，
            单测钉住其他产品页不会出现这段。 */}
        <PermissionNote productId={product.id} locale={locale as Locale} />


        {/* 集成路线只在 XIsland 上展示：它是这款产品的核心差异，其他产品没有这个概念。
            措辞严格跟着 README 的验证状态走，不做「已全面支持」的笼统声明 —— 见
            src/data/xisland-integrations.ts 顶部说明。
            文案取自 integrationSectionCopy（与数据同文件，避免数字漂移）。 */}
        {product.id === 'xisland' && (() => {
          const loc = locale as Locale;
          const counts = countIntegrationsByStatus();
          const total = xislandIntegrations.length;
          const vars = { total, verified: counts.verified, partial: counts['contract-partial'] };
          // 前 12 条常驻可见（覆盖主流代理），其余收进折叠区。
          // 用原生 <details> 而不是客户端 state：无 JS 也能展开，且不增加客户端包体。
          const primary = xislandIntegrations.slice(0, 12);
          const rest = xislandIntegrations.slice(12);
          return (
            <section className="study-window-panel mb-20">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
                {integrationSectionCopy.eyebrow[loc]}
              </p>
              <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">
                {integrationSectionCopy.title[loc]}
              </h2>
              <p className="mb-5 max-w-3xl leading-relaxed text-gray-400">
                {formatIntegrationCopy(integrationSectionCopy.intro[loc], vars)}
              </p>

              {/* 机制说明：给「hook 怎么接起来」这类查询一个可引用的句子。
                  没有这段，页面上就只有表格里「原生 settings hooks」六个字。 */}
              <p className="mb-7 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-sm leading-relaxed text-gray-400">
                {integrationSectionCopy.mechanism[loc]}
              </p>

              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {primary.map((item) => (
                  <IntegrationCard key={item.name} item={item} locale={loc} />
                ))}
              </ul>

              <details className="group mt-3">
                <summary className="cursor-pointer list-none rounded-2xl border border-white/10 bg-white/[0.035] px-6 py-4 text-center text-sm font-semibold text-violet-200 transition-colors hover:border-white/20 hover:bg-white/[0.06] [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">
                    {formatIntegrationCopy(integrationSectionCopy.toggle[loc], vars)}
                  </span>
                  <span className="hidden group-open:inline">
                    {integrationSectionCopy.collapse[loc]}
                  </span>
                </summary>
                <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((item) => (
                    <IntegrationCard key={item.name} item={item} locale={loc} />
                  ))}
                </ul>
              </details>

              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-gray-500">
                {integrationSectionCopy.note[loc]}
              </p>
            </section>
          );
        })()}

        <section className="study-window-panel mb-16">
          <h2 className="t-title-2 mb-6">{t('features')}</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {product.features.map(feature => (
              <li key={feature} className="flex items-start gap-3 border-t border-[var(--site-border)] py-4 leading-relaxed text-white/80">
                <svg className="mt-1 size-5 shrink-0 text-[var(--site-accent)]" aria-hidden="true" viewBox="0 0 20 20" fill="none">
                  <path d="m4 10 4 4 8-9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        {SHOW_PRICING && !showPricing && <p id="pricing" role="status">{locale === 'en' ? 'Prices are temporarily unavailable. Please refresh the page.' : '暂时无法获取价格，请刷新页面重试。'}</p>}
        {showPricing && product.pricing.length > 0 && (
          <>
          <PassOwnedBadge />
          <section id="pricing" className="study-window-panel mb-16 scroll-mt-20">
            <h2 className="mb-6 text-center text-2xl font-bold text-white">{t('pricing')}</h2>
            {freeLicenseOffer && <div className="mx-auto mb-6 max-w-2xl rounded-2xl border border-violet-400/20 bg-violet-500/5 p-5 text-center">
              <p className="text-white">{prices?.siteFree ? freeLicenseBannerTitle[locale as Locale] : locale === 'en' ? 'Claim a free lifetime activation code for this app.' : '本产品限时免费，可领取永久激活码。'}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{locale === 'en' ? 'One clear path: 1) Download and try every feature for 7 days — no login needed. 2) Sign in and claim the free lifetime code below; it is emailed to your registered address and shown in your account. 3) Enter the code in the app to keep using it after the trial. Up to 3 devices per product, with device unlinking.' : '一条清晰路径：① 下载后完整体验 7 天，无需登录；② 登录后在下方「免费领取」档领取永久激活码，激活码会发到注册邮箱，也可在账户页查看；③ 把激活码填入软件，试用结束后继续永久使用。每款最多激活 3 台设备，支持解绑换机。'}</p>
              <Link href={locale === 'en' ? '/pricing?currency=CNY#compare' : '/pricing#compare'} className="mt-3 inline-flex min-h-11 items-center text-violet-300 underline underline-offset-4">{locale === 'en' ? 'Compare a single license with Meteor Pass' : '比较单品授权与 Meteor Pass'}</Link>
            </div>}
            {product.status === 'coming_soon' ? (
              <div className="glass-card mx-auto max-w-2xl rounded-3xl px-8 py-12 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">{t(product.experienceUrl ? 'trialAvailable' : 'comingSoon')}</p>
                <p className="text-lg text-gray-300">
                  {t(product.id === 'ex-memory' ? 'exMemoryTrialAvailableDesc' : product.experienceUrl ? 'trialAvailableDesc' : 'comingSoonDesc', { name: product.name })}
                </p>
              </div>
            ) : (
              <>
            <div className="mx-auto mb-6 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center text-sm leading-relaxed text-white/75">
              {locale === 'en'
                ? '7-day trial and activation: try the software for 7 days, then enter the activation code directly in the app. There is no separate redemption code. You can also view codes and unlink devices in your account.'
                : '7 天试用与激活：先完整试用 7 天，之后把激活码直接填入软件即可；不另设兑换码。也可以在账户页查看激活码、解绑设备。'}
              {(product.license === 'mit' || product.license === 'apache-2.0') && (
                <p className="mt-2">{locale === 'en'
                  ? 'Open-source note: the source remains available under its open-source license. Any paid option covers the official build, licensing, setup help, updates, and support — it does not lock the source code.'
                  : '开源说明：源码仍按其开源许可证提供；如有付费项，收费的是官方构建、授权、安装配置、更新与售后，不锁源码。'}</p>
              )}
            </div>
            {/* 从登录页直接回到 #pricing 时也能在付款前看到入口。 */}
            {!freeLicenseOffer && product.pricing.some(plan => plan.price > 0) && (
              <div className="mb-4 flex flex-col items-center justify-center gap-x-5 text-sm text-white/85 sm:flex-row">
                <span>{student('beforePurchase')}</span>
                <div className="flex flex-wrap items-center justify-center gap-x-4">{studentActions}</div>
              </div>
            )}
            {international && usd && usd.status !== 'free' ? (
              <div className="mx-auto max-w-sm">
                <CreemOfferCard id={international.productId} offer={usd} features={product.pricing.find(plan => plan.id === 'lifetime')?.features} />
                <div className="mt-4"><CreemTerms /></div>
              </div>
            ) : (
              <ProductPricingCards
                plans={product.pricing.map((plan) => ({
                  id: plan.id,
                  name: plan.name,
                  price: freeLicenseOffer ? 0 : isAnnual && plan.period === '月' ? Math.round(plan.price * ANNUAL_DISCOUNT * 100) / 100 : plan.price,
                  basePrice: plan.price,
                  originalPrice: freeLicenseOffer ? (useUsd ? undefined : plan.price) : plan.originalPrice,
                  period: isAnnual && plan.period === '月'
                    ? t('periodMonthlyAnnual')
                    : plan.period === '月'
                      ? t('periodMonthly')
                      : plan.period === '年'
                        ? t('periodYearly')
                        : t('periodLifetime'),
                  features: plan.features,
                  isPopular: false,
                }))}
                productId={product.id}
                productName={product.name}
                isAnnual={isAnnual && product.pricing.some((p) => p.period === '月')}
                // 桌面软件（XIsland / XNook）领取的是永久激活码，去账户页的激活码面板取；
                // 其余可直接下载的产品仍然只把用户带到下载区，不逼他先登录。
                claimDoneHref={isSoftwareProductId(product.id) ? '/account#software-licenses' : undefined}
                downloadAnchor={
                  !freeLicenseOffer && product.downloads?.some((d) => !d.gated)
                    ? '#download'
                    : undefined
                }
              />
            )}
            {international && !freeLicenseOffer && (
              <div className="mt-4 text-center">
                <Link href={`/products/${id}${useUsd ? '?currency=CNY' : ''}#pricing`}
                  className="inline-flex min-h-11 items-center text-sm text-[color:var(--site-accent)] underline underline-offset-4">
                  {useUsd ? 'View price in CNY' : 'View price in USD'}
                </Link>
              </div>
            )}

            {bundle && (
              <div className="mt-6 text-center">
                <Link href={useUsd ? '/pricing#bundle' : cnySelected ? '/pricing?currency=CNY#bundle-lifetime' : '/pricing#bundle-lifetime'}
                  className="inline-flex min-h-11 items-center rounded-2xl border border-[var(--site-border)] px-4 py-3 text-sm font-medium text-[color:var(--site-accent)] hover:underline">
                  {t('bundleComparison', bundle)} →
                </Link>
              </div>
            )}
            {/* 单品与全站会员是同一套商业模式的两条路径，这里给出通往 Pass 的入口。
                用 next-intl 的 Link 而不是 TransitionLink：后者是原生 next/link，
                不补语言前缀，而路由是 localePrefix:'always'，英文用户会被弹回中文首页 */}
            <p className="mt-8 text-center text-sm text-white/60">
              {t('passPrompt')}
              <Link
                href={cnySelected ? '/pricing?currency=CNY#pass' : '/pricing#pass'}
                className="ml-2 text-violet-300 transition-colors hover:text-violet-200"
              >
                {t('passCta')}
              </Link>
            </p>
              </>
            )}
          </section>
          </>
        )}

        <ProductCommunityPreview
          productId={product.id}
          productName={product.name}
          githubUrl={product.github}
          locale={locale as Locale}
        />

        <section className="study-window-panel study-cta-window mb-8 rounded-3xl border border-[var(--site-border)] bg-[var(--site-choice)] px-5 py-10 text-center sm:py-14">
          <h2 className="t-title-2 mb-4">
            {t(startTitle, { name: product.name })}
          </h2>
          <p className="mx-auto mb-7 max-w-xl leading-7 text-white/75">
            {t(product.id === 'ex-memory' ? 'exMemoryStartDesc' : startNote)}
          </p>
          <div className={`${styles.actions} justify-center`}>
            {launchLink ?? downloadLink ?? (product.github && (
              <a href={`${product.github}#readme`} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                {t('readSetup')} <span aria-hidden="true">↗</span>
              </a>
            ))}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="min-h-11 break-all rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              {t('contactMe')} · {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

/**
 * 单条集成路线的卡片。
 *
 * 状态用**文字 + 颜色**双重表达，不只靠颜色 —— 色盲用户与灰度打印下
 * 仍能区分「真机验证通过」和「契约测试通过」。这是本站的无障碍约定。
 */
function IntegrationCard({ item, locale }: { item: Integration; locale: Locale }) {
  const statusStyle =
    item.status === 'contract'
      ? 'border-white/15 bg-white/[0.04] text-gray-400'
      : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200';
  return (
    <li className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-semibold text-white">{item.name}</span>
        <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] leading-tight ${statusStyle}`}>
          {integrationStatusLabels[item.status][locale]}
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-gray-500">{item.route[locale]}</p>
    </li>
  );
}

/**
 * 当前账号是否已领过这款桌面软件的永久授权。
 *
 * 只用于下载区那句引导的措辞，不是访问控制——真正的门控在 `/api/download`
 * 与软件客户端的激活流程里。所以查询失败按「未领取」降级：多显示一次领取入口
 * 只是文案不精确，而抛错会让整张产品页 500，代价不对等。
 *
 * 判定口径与 `/api/claim` 写入的形状一致：一条 paid 订单（免费档也是 ¥0 + paid），
 * userId 或邮箱任一命中即算——游客态下单、后补账号的历史订单也能认出来。
 */
async function hasClaimedLicense(productId: string): Promise<boolean> {
  try {
    const session = await getSession();
    if (!session) return false;
    const [claimed] = await db
      .select({ id: orders.id })
      .from(orders)
      .where(
        and(
          eq(orders.productId, productId),
          eq(orders.status, 'paid'),
          or(eq(orders.userId, session.userId), eq(orders.email, session.email)),
        ),
      )
      .limit(1);
    return Boolean(claimed);
  } catch (error) {
    console.error('读取软件授权状态失败，下载区按未领取展示:', { productId, error });
    return false;
  }
}
