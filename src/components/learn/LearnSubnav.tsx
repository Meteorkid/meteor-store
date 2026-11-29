'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LEARN_PRIMARY, learnChildActive, learnChildrenFor, learnPrimaryForPath, learnScopesFor, learnSecondaryActive, learnSecondaryFor, type LearnScope } from '@/lib/learn-nav';

/**
 * 学习与机会的一级栏目条。
 *
 * 一级只保留四个真正不同的目的地：发现、学习工作台、申请日历、我的收藏。
 * 机会库 / 学习方向 / 主题与机构 / 本周属于「发现」，课程 / 算法 / 雅思 / 生词本 /
 * 学习计划属于「学习工作台」。这些下一级在平板与桌面端放到左侧竖栏，不再横向叠第二行；
 * 更窄的屏幕用当前栏目的竖向折叠菜单，避免三层栏条压在一起。
 */
export default function LearnSubnav({ year, scope = 'all' }: { year?: string | null; scope?: LearnScope }) {
  const pathname = usePathname();
  const t = useTranslations('PathfinderHub.navigation');
  const primary = learnPrimaryForPath(pathname);
  const secondary = learnSecondaryFor(primary);
  const activeSecondary = secondary.find(item => learnSecondaryActive(pathname, item.key));
  const activeChild = activeSecondary
    ? learnChildrenFor(activeSecondary.key).find(child => learnChildActive(pathname, child.href))
    : undefined;
  const hrefFor = (href: string, key: string) =>
    year && (key === 'applications' || key === 'masters' || key === 'phd')
      ? `${href}?year=${encodeURIComponent(year)}`
      : href;
  const scopeHref = (href: string, nextScope: LearnScope) => {
    const params = new URLSearchParams();
    if (year) params.set('year', year);
    if (nextScope === 'mine') params.set('scope', 'mine');
    const query = params.toString();
    return query ? `${href}?${query}` : href;
  };

  return (
    <nav aria-label={t('ariaLabel')} data-study-subnav className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-5 md:pt-6">
      <div className="glass relative inline-flex max-w-full flex-col rounded-2xl p-1.5">
        <div className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LEARN_PRIMARY.map(item => {
            const active = primary === item.key;
            return (
              <Link
                key={item.key}
                href={hrefFor(item.href, item.key)}
                aria-current={active ? 'true' : undefined}
                className={`inline-flex min-h-10 shrink-0 items-center rounded-xl px-3.5 text-sm transition-colors duration-200 sm:px-4 ${
                  active
                    ? 'bg-white/[0.12] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                    : 'text-white/55 hover:bg-white/[0.05] hover:text-white/85'
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </div>

        {primary && secondary.length > 0 && (
          <details className="group mt-1 border-t border-white/[0.07] md:hidden">
            <summary className="flex min-h-10 w-full cursor-pointer list-none items-center gap-2 rounded-xl px-2.5 t-footnote text-white/55 [&::-webkit-details-marker]:hidden">
              <span className="t-eyebrow text-white/40">{t(primary)}</span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="min-w-0 truncate font-semibold text-white">
                {t((activeSecondary ?? secondary[0]).key)}
                {activeChild ? ` · ${t(activeChild.key)}` : ''}
                {primary === 'applications' && scope === 'mine' ? ` · ${t('myApplications')}` : ''}
              </span>
              <svg aria-hidden="true" viewBox="0 0 20 20" className="ml-auto h-4 w-4 shrink-0 text-white/45 transition-transform duration-200 group-open:rotate-180">
                <path d="M5.5 8 10 12.5 14.5 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </summary>
            <div role="group" aria-label={t('secondaryAria')} className="grid grid-cols-1 gap-1 px-1.5 pb-1.5 pt-0.5">
              {secondary.map(item => {
                const active = learnSecondaryActive(pathname, item.key);
                const scopes = learnScopesFor(item.key);
                const children = learnChildrenFor(item.key);
                return (
                  <div key={item.key}>
                    <Link
                      href={hrefFor(item.href, item.key)}
                      aria-current={active && scopes.length === 0 ? 'page' : undefined}
                      className={`flex min-h-10 items-center rounded-lg px-3 text-sm transition-colors ${
                        active ? 'bg-white/10 font-semibold text-white' : 'text-white/55 hover:bg-white/[0.05] hover:text-white/80'
                      }`}
                    >
                      {t(item.key)}
                    </Link>
                    {children.length > 0 && (
                      <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                        {children.map(child => {
                          const childActive = learnChildActive(pathname, child.href);
                          return (
                            <li key={child.key}>
                              <Link
                                href={child.href}
                                aria-current={childActive ? 'page' : undefined}
                                className={`flex min-h-9 items-center rounded-lg px-3 text-xs transition-colors ${
                                  childActive ? 'bg-white/[0.06] font-semibold text-violet-100' : 'text-white/45 hover:bg-white/[0.04] hover:text-white/75'
                                }`}
                              >
                                {t(child.key)}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                    {scopes.length > 0 && (
                      <ul className="ml-4 mt-0.5 space-y-0.5 border-l border-white/10 pl-3">
                        {scopes.map(nextScope => {
                          const childActive = active && scope === nextScope;
                          return (
                            <li key={nextScope}>
                              <Link
                                href={scopeHref(item.href, nextScope)}
                                aria-current={childActive ? 'page' : undefined}
                                className={`flex min-h-9 items-center rounded-lg px-3 text-xs transition-colors ${
                                  childActive ? 'bg-white/[0.06] font-semibold text-violet-100' : 'text-white/45 hover:bg-white/[0.04] hover:text-white/75'
                                }`}
                              >
                                {t(nextScope === 'all' ? 'allProjects' : 'myApplications')}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </details>
        )}
      </div>
    </nav>
  );
}
