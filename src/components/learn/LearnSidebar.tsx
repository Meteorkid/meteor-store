'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { learnChildActive, learnChildrenFor, learnScopesFor, learnSecondaryActive, type LearnPrimaryKey, type LearnScope, type LearnSecondaryKey } from '@/lib/learn-nav';

type Props = {
  primary: LearnPrimaryKey | null;
  secondary: readonly { key: LearnSecondaryKey; href: string }[];
  year?: string | null;
  scope?: LearnScope;
};

/** 平板与桌面端的左侧下一级导航；只有存在下一级栏目时才会被挂载。 */
export default function LearnSidebar({ primary, secondary, year, scope = 'all' }: Props) {
  const pathname = usePathname();
  const t = useTranslations('PathfinderHub.navigation');
  if (!primary || secondary.length === 0) return null;
  const hrefFor = (href: string, key: LearnSecondaryKey) =>
    year && (key === 'masters' || key === 'phd')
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
    <aside className="hidden pt-6 md:block">
      <div className="sticky top-24">
        <nav aria-label={t('secondaryAria')} className="glass-card rounded-2xl p-2.5">
        <p className="flex items-center gap-2 px-2 pb-2 pt-1 t-eyebrow text-white/45">
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-violet-300 shadow-[0_0_8px_var(--site-accent)]" />
          {t(primary)}
        </p>
        <ul className="mt-3 space-y-0.5">
          {secondary.map(item => {
            const active = learnSecondaryActive(pathname, item.key);
            const scopes = learnScopesFor(item.key);
            const children = learnChildrenFor(item.key);
            return (
              <li key={item.key}>
                <Link
                  href={hrefFor(item.href, item.key)}
                  aria-current={active && scopes.length === 0 ? 'page' : undefined}
                  className={`flex min-h-9 items-center gap-2 rounded-lg px-2.5 text-[13px] transition-colors ${
                    active
                      ? 'bg-violet-500/10 font-semibold text-white shadow-[inset_2px_0_0_rgb(167_139_250/0.72)]'
                      : 'text-white/55 hover:bg-white/[0.04] hover:text-white/80'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${active ? 'bg-violet-300 shadow-[0_0_8px_var(--site-accent)]' : 'bg-transparent'}`}
                  />
                  {t(item.key)}
                </Link>
                {children.length > 0 && (
                  <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-white/10 pl-2">
                    {children.map(child => {
                      const childActive = learnChildActive(pathname, child.href);
                      return (
                        <li key={child.key}>
                          <Link
                            href={child.href}
                            aria-current={childActive ? 'page' : undefined}
                            className={`flex min-h-8 items-center rounded-md px-2 text-xs transition-colors ${
                              childActive
                                ? 'bg-white/[0.06] font-semibold text-violet-100'
                                : 'text-white/45 hover:bg-white/[0.03] hover:text-white/75'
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
                  <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-white/10 pl-2">
                    {scopes.map(nextScope => {
                      const childActive = active && scope === nextScope;
                      return (
                        <li key={nextScope}>
                          <Link
                            href={scopeHref(item.href, nextScope)}
                            aria-current={childActive ? 'page' : undefined}
                            className={`flex min-h-8 items-center rounded-md px-2 text-xs transition-colors ${
                              childActive
                                ? 'bg-white/[0.06] font-semibold text-violet-100'
                                : 'text-white/45 hover:bg-white/[0.03] hover:text-white/75'
                            }`}
                          >
                            {t(nextScope === 'all' ? 'allProjects' : 'myApplications')}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
        </nav>
      </div>
    </aside>
  );
}
