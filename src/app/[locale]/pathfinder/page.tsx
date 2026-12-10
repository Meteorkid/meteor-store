import type { Metadata } from 'next';
import { buildOpenGraphMetadata } from '@/lib/seo';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import CatalogItemCard from '@/components/pathfinder/CatalogItemCard';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { listCatalogItems } from '@/lib/pathfinder/catalog';
import { buildSamplePlan } from '@/lib/pathfinder/sample-plan';
import {
  catalogStats,
  latestDigestItem,
  localizedText,
  selectPathfinderHomeFeed,
} from '@/lib/pathfinder/catalog-view';

const DIRECTION_KEYS = ['ai', 'frontend', 'backend', 'data'] as const;

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'PathfinderHub.discover' });
  const title = t('metaTitle');
  const description = t('metaDescription');
  return {
    title,
    description,
    ...buildOpenGraphMetadata({ title, description, path: `/${locale}/pathfinder`, locale }),
    robots: { index: true, follow: true },
  };
}

export default async function PathfinderPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale as Locale;
  const t = await getTranslations({ locale, namespace: 'PathfinderHub.discover' });
  const catalog = await listCatalogItems();
  const stats = catalogStats(catalog);
  const homeFeed = selectPathfinderHomeFeed(catalog);
  const digest = latestDigestItem(catalog);
  /*
   * 首屏的示例路径用真实目录实时生成（buildPath 是纯函数，实测 0.2ms）。
   * 目录里凑不出可行路径时返回 null，整块不渲染——宁可不展示，
   * 也不要在目录空了之后还摆着一条其实生成不出来的路径。
   */
  const samplePlan = buildSamplePlan(catalog, locale === 'en' ? 'en' : 'zh', new Date());

  return (
    <main className="container mx-auto px-4 py-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        <header className="grid grid-cols-1 gap-6 border-b border-white/10 pb-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
          <div>
            <p className="t-eyebrow text-violet-300">{t('eyebrow')}</p>
            <h1 className="mt-2 max-w-4xl t-title-2 text-white">{t('title')}</h1>
            <p className="mt-2 max-w-2xl t-body text-white/60">{t('description')}</p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3" data-discover-actions>
              <Link href="/pathfinder/opportunities" className="col-span-2 rounded-xl bg-violet-600 px-4 py-3 text-center text-sm font-semibold whitespace-nowrap text-white hover:bg-violet-500 sm:col-auto">
                {t('browse')}
              </Link>
              <Link href="/pathfinder/plan" className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center text-sm font-semibold whitespace-nowrap text-white hover:bg-white/[0.08] sm:px-4">
                {t('buildPlan')}
              </Link>
              <Link href="/competitions" className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-center text-sm font-semibold whitespace-nowrap text-white hover:bg-white/[0.08] sm:px-4">
                {locale === 'en' ? 'Competition planner' : '国家学科竞赛表'}
              </Link>
            </div>
          </div>
          <form action={`/${locale}/pathfinder/opportunities`} className="glass rounded-2xl p-3" data-discover-search>
            <label htmlFor="pathfinder-discover-search" className="sr-only">{t('searchLabel')}</label>
            <div className="flex gap-2">
              <input id="pathfinder-discover-search" name="q" type="search" maxLength={100} placeholder={t('searchPlaceholder')} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none placeholder:text-white/60 focus:border-violet-400/60" />
              <button className="rounded-xl bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/15" type="submit">{t('search')}</button>
            </div>
            <p className="mt-2 px-1 t-footnote text-white/60">{t('searchHint')}</p>
          </form>
        </header>

        {samplePlan && (
          /*
            渲染每周任务的 action 而不是 objective：objective 是
            「围绕「X」完成本周{阶段}产出」这样的模板，六周几乎一模一样；
            action 才是真正有层次的那一层（阅读 → 最小可复现练习 →
            只改一个变量做对比 → 提交最小贡献 → 整理成果 → 复盘）。
          */
          <section className="border-b border-white/10 py-7 sm:py-9">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="t-eyebrow text-violet-300">{t('samplePlanEyebrow')}</p>
                <h2 className="mt-2 t-title-2 text-white">
                  {t('samplePlanTitle', { weeks: samplePlan.weeks.length })}
                </h2>
                <p className="mt-3 max-w-2xl t-footnote text-white/60">{t('samplePlanNote')}</p>
              </div>
              <Link href="/pathfinder/plan" className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500">
                {t('samplePlanCta')}
              </Link>
            </div>
            <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {samplePlan.weeks.map((week) => (
                <li key={week.week} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="t-footnote font-semibold text-violet-200">{week.title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {week.tasks[0]?.action ?? week.objective}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section aria-label={t('statsAria')} className="grid grid-cols-2 border-b border-white/10 sm:grid-cols-4">
          {([
            ['free', stats.free],
            ['actionable', stats.actionable],
            ['dated', stats.dated],
            ['directions', stats.directions],
          ] as const).map(([key, value], index) => (
            <div key={key} className={`py-5 ${index % 2 ? 'pl-5' : ''} ${index > 0 ? 'sm:border-l sm:border-white/10 sm:pl-6' : ''}`}>
              <strong className="block t-title-3 tabular-nums text-white">{value}</strong>
              <span className="mt-1 block t-footnote text-white/60">{t(`stats.${key}`)}</span>
            </div>
          ))}
        </section>

        <section className="py-7 sm:py-9">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="t-eyebrow text-violet-300">{t('directionsEyebrow')}</p>
              <h2 className="mt-2 t-title-2 text-white">{t('directionsTitle')}</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTION_KEYS.map((direction, index) => (
              <Link key={direction} href={`/pathfinder/directions/${direction}`} className="glass-card group rounded-2xl p-5">
                <span aria-hidden="true" className="font-mono text-xs text-white/35">0{index + 1}</span>
                <h3 className="mt-5 t-title-3 text-white transition-colors group-hover:text-violet-200">{t(`directions.${direction}.title`)}</h3>
                <p className="mt-2 text-sm leading-6 text-white/60">{t(`directions.${direction}.description`)}</p>
                <span className="mt-5 inline-flex text-xs font-semibold text-violet-200">{t('viewDirection')} →</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            {homeFeed.deadlined.length > 0 && (
              <section>
                <SectionHeader
                  eyebrow={t('deadlinedEyebrow')}
                  title={t('deadlinedTitle', { count: homeFeed.deadlined.length })}
                  href="/pathfinder/opportunities"
                  linkLabel={t('viewAll')}
                />
                <p className="mb-3 t-footnote text-white/60">{t('deadlinedNote')}</p>
                {homeFeed.deadlined.length > 0 && (
                  <p className="mb-4 t-footnote text-white/45">
                    {locale === 'en'
                      ? 'This section shows the nearest entries selected for the homepage; the catalogue holds more.'
                      : '这里展示首页精选的最近条目，完整机会仍在机会库中。'}
                  </p>
                )}
                <div>
                  {homeFeed.deadlined.map((item, index) => (
                    <CatalogItemCard key={item.id} item={item} locale={typedLocale} featured={index === 0} />
                  ))}
                </div>
              </section>
            )}

            {homeFeed.openSource.length > 0 && (
              <section className="mt-8 sm:mt-10">
                <SectionHeader eyebrow={t('openSourceEyebrow')} title={t('openSourceTitle')} href="/pathfinder/opportunities?type=open-source" linkLabel={t('viewAll')} />
                <div>{homeFeed.openSource.map((item) => <CatalogItemCard key={item.id} item={item} locale={typedLocale} />)}</div>
              </section>
            )}

            {homeFeed.updates.length > 0 && (
              <section className="mt-8 sm:mt-10">
                <SectionHeader eyebrow={t('updatesEyebrow')} title={t('updatesTitle')} />
                <p className="mb-2 max-w-2xl text-sm leading-6 text-white/60">{t('updatesDescription')}</p>
                <div>{homeFeed.updates.map((item) => <CatalogItemCard key={item.id} item={item} locale={typedLocale} />)}</div>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            <section className="rounded-2xl border border-white/10 p-5">
              <p className="t-eyebrow text-violet-300">{locale === 'en' ? 'YOUR DAILY READING' : '每天，学一点新东西'}</p>
              <h2 className="mt-2 t-title-3 text-white">{locale === 'en' ? 'Daily Fresh' : '每日一新'}</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">{locale === 'en' ? 'English, papers, AI updates and events. Choose the topics you care about.' : '英语、论文、AI 大事与发布会，自由选择你关注的栏目。'}</p>
              <Link href="/daily" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-violet-200">{locale === 'en' ? 'Choose your daily reading' : '查看每日一新'} →</Link>
            </section>
            {digest && (
              /*
                 资讯摘要单独放侧栏，不进 AI 动态主区。它答不上机会库那三个问题
                 （截止 / 资格 / 费用），定位是环境信息——脚注里写明「不计入学习路径」，
                 与本页「不追逐无行动价值的热点」那句文案才不矛盾。
               */
              <section className="glass rounded-2xl p-5">
                <p className="t-eyebrow text-violet-300">{t('digestEyebrow')}</p>
                <h2 className="mt-2 t-title-4 text-white">{t('digestTitle')}</h2>
                <p className="mt-3 line-clamp-4 text-sm leading-6 text-white/60">
                  {localizedText(digest.summary, locale)}
                </p>
                <p className="mt-3 t-footnote text-white/60">
                  {t('digestNote', { source: localizedText(digest.source.name, locale) })}
                </p>
                <Link href={`/pathfinder/items/${digest.id}`} className="mt-4 inline-flex text-xs font-semibold text-violet-200 hover:text-violet-100">
                  {t('digestLink')} →
                </Link>
              </section>
            )}

            <section className="rounded-2xl border border-violet-400/20 bg-violet-500/[0.08] p-5">
              <p className="t-eyebrow text-violet-300">{t('planEyebrow')}</p>
              <h2 className="mt-2 t-title-3 text-white">{t('planTitle')}</h2>
              <p className="mt-3 text-sm leading-6 text-white/60">{t('planDescription')}</p>
              <Link href="/pathfinder/plan" className="mt-5 inline-flex rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-500">
                {t('buildPlan')}
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

function SectionHeader({ eyebrow, title, href, linkLabel }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between gap-4">
      <div>
        <p className="t-eyebrow text-violet-300">{eyebrow}</p>
        <h2 className="mt-2 t-title-2 text-white">{title}</h2>
      </div>
      {href && linkLabel && <Link href={href} className="shrink-0 text-xs font-semibold text-white/60 hover:text-white/80">{linkLabel} →</Link>}
    </div>
  );
}
