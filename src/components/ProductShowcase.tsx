import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import AdvancedProductCard from './AdvancedProductCard';
import type { ProductPrice } from '@/lib/pricing/display';
import { localizeProduct, type Product } from '@/data/products';
import { productCardInfo } from '@/data/product-card';
import { latestSnapshotRelease } from '@/data/product-changelog';
import { labProductIds } from '@/data/product-tracks';
import type { Locale } from '@/i18n/routing';

/**
 * 首页产品区 —— 按站主 2026-12 的意见重组：
 * 核心产品 XNook / XIsland / SelectWrite / DuoCast，
 * 加上好玩的 Skeleton Anatomy / Chakra Visualizer / Floatlight。
 * 其余产品在 /products 完整列出，首页不再按工具线叙事堆叠。
 * SelectWrite 沿用 selection-translator 的稳定产品 id，避免订单、权益与下载入口失效。
 */
const CORE_PRODUCT_IDS = ['xnook', 'xisland', 'selection-translator', 'duocast'] as const;
const FUN_PRODUCT_IDS = ['skeleton-anatomy', 'chakra-visualizer', 'webgl-fluid-sim'] as const;

export default async function ProductShowcase({ prices, products, locale }: {
  prices: Record<string, ProductPrice>;
  products: Product[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale, namespace: 'ProductShowcase' });
  const byId = new Map(products.map(product => [product.id, product]));
  const pick = (ids: readonly string[]) =>
    ids.flatMap((id) => {
      const product = byId.get(id);
      if (!product) return [];
      const latest = latestSnapshotRelease(id);
      const releaseDate = latest && product.downloads?.some(file => file.version === latest.tag.replace(/^v/, ''))
        ? latest.published : undefined;
      return [{ ...productCardInfo(localizeProduct(product, locale)), releaseDate }];
    });
  const cards = (ids: readonly string[]) => pick(ids).map(product => (
    <AdvancedProductCard key={product.id} product={product} price={prices[product.id]} releaseDate={product.releaseDate} />
  ));

  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="t-eyebrow mb-3 uppercase text-violet-300">{t('lineEyebrow')}</p>
          <h2 className="t-title-1 mb-4 text-foreground">{t('lineTitle')}</h2>
          <p className="t-body text-white/60">{t('lineSubtitle')}</p>
        </div>

        {/* 核心产品 */}
        <h3 className="t-title-4 mb-5 text-white/70">{t('groupCore')}</h3>
        <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards(CORE_PRODUCT_IDS)}
        </div>

        {/* 好玩的：浏览器打开就能玩 */}
        <h3 className="t-title-4 mb-2 text-white/70">{t('groupFree')}</h3>
        <p className="t-footnote mb-5 text-white/50">{t('groupFreeNote')}</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards(FUN_PRODUCT_IDS)}
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-secondary px-6 py-3 text-secondary-foreground transition-colors hover:bg-secondary/80"
          >
            {t('viewAll')}
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="/products#lab"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-white/70 transition-colors hover:border-white/20 hover:text-white"
          >
            {t('viewLab', { count: labProductIds.length })}
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
