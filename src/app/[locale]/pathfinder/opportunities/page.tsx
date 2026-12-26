import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import CatalogItemCard from '@/components/pathfinder/CatalogItemCard';
import CatalogToolbar, { CatalogPagination } from '@/components/pathfinder/CatalogToolbar';
import PathfinderFilters from '@/components/pathfinder/PathfinderFilters';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getSession } from '@/lib/auth';
import { listCatalogItems } from '@/lib/pathfinder/catalog';
import { listPathfinderSaves } from '@/lib/pathfinder/saves';
import {
  filterCatalogItems,
  paginateCatalog,
  parseCatalogFilters,
  diversifyByOrganization,
  sortCatalogItems,
} from '@/lib/pathfinder/catalog-view';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Opportunity Catalog - Open Source, Internships & AI'
      : '机会库 - 开源项目、竞赛、实习与 AI 动态',
    description: isEn
      ? 'Filter traceable open-source projects, competitions, internships, research programs, and AI updates by topic, organization, and deadline with RSS support.'
      : '按方向、机构与截止时间筛选可追溯的开源项目、学科竞赛、科研与实习机会及 AI 动态，支持收藏与同步到个人学习计划，并提供 RSS 订阅。',
    // 供阅读器自动发现；机器可读的完整契约在 /api/v1/pathfinder/openapi.json
    alternates: {
      types: { 'application/rss+xml': `/${locale}/pathfinder/feed.xml` },
    },
  };
}

export default async function PathfinderOpportunitiesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'PathfinderHub.opportunities' });
  const rawParams = await searchParams;
  const filters = parseCatalogFilters(rawParams);
  const catalog = await listCatalogItems();
  // 排序之后再按机构轮转：不删条目，只是不让单一来源连着占满前两屏
  // （实测 OpenAI 40 条 + Google DeepMind 31 条占了全部条目的四成）
  const items = diversifyByOrganization(
    sortCatalogItems(filterCatalogItems(catalog, filters), filters.sort),
    locale === 'en' ? 'en' : 'zh',
  );
  const page = paginateCatalog(items, filters.page);
  // 收藏状态一次查完再分发给卡片，避免每张卡片各打一个请求
  const session = await getSession();
  const savedIds = new Set(session
    ? (await listPathfinderSaves(session.userId)).map((save) => save.itemId)
    : []);
  const hasDeadlines = catalog.some((item) => item.deadlineAt !== null || item.deadlineDate !== null);

  return (
    <main className="container mx-auto px-4 py-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <header data-catalog-header className="mb-6 max-w-4xl border-b border-white/10 pb-5">
          <p className="t-eyebrow text-violet-300">{t('eyebrow')}</p>
          <h1 className="mt-2 t-title-2 text-white">{t('title')}</h1>
          <p className="mt-2 max-w-3xl t-body text-white/60">{t('description')}</p>
        </header>

        <div data-catalog-body className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
          <div className="lg:order-2">
            <PathfinderFilters hasDeadlines={hasDeadlines} />
          </div>
          <section className="min-w-0 lg:order-1" aria-live="polite">
            <div data-catalog-result className="mb-3 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="t-eyebrow text-white/60">{t('resultEyebrow')}</p>
                <h2 className="mt-2 t-title-3 text-white">{t('resultCount', { count: items.length })}</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <p data-catalog-traceable className="t-footnote text-white/60">{t('traceable')}</p>
                <a
                  href="/api/v1/pathfinder/openapi.json"
                  className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-semibold text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white"
                >
                  API
                </a>
              </div>
            </div>

            <CatalogToolbar
              locale={locale}
              searchParams={rawParams}
              sort={filters.sort}
              compact={filters.compact}
              page={page}
            />

            {page.items.length > 0 ? (
              <div>
                {page.items.map((item) => (
                  <CatalogItemCard
                    key={item.id}
                    item={item}
                    locale={locale as Locale}
                    compact={filters.compact}
                    saveState={{ ownerId: session?.userId ?? null, saved: savedIds.has(item.id) }}
                  />
                ))}
                <CatalogPagination locale={locale} searchParams={rawParams} page={page} />
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-white/10 px-5 py-12 text-center">
                <h3 className="t-title-3 text-white">{t('emptyTitle')}</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/60">{t('emptyDescription')}</p>
                <Link href="/pathfinder/opportunities" className="mt-5 inline-flex rounded-xl border border-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/[0.05]">
                  {t('clearFilters')}
                </Link>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
