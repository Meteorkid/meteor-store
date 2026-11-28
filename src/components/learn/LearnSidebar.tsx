'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { learnSecondaryActive, type LearnPrimaryKey, type LearnSecondaryKey } from '@/lib/learn-nav';

type Props = {
  primary: LearnPrimaryKey | null;
  secondary: readonly { key: LearnSecondaryKey; href: string }[];
  year?: string | null;
};

/** 平板与桌面端的左侧下一级导航；只有存在下一级栏目时才会被挂载。 */
export default function LearnSidebar({ primary, secondary, year }: Props) {
  const pathname = usePathname();
  const t = useTranslations('PathfinderHub.navigation');
  if (!primary || secondary.length === 0) return null;
  const hrefFor = (href: string, key: LearnSecondaryKey) =>
    year && (key === 'masters' || key === 'phd')
      ? `${href}?year=${encodeURIComponent(year)}`
      : href;

  return (
    <aside className="hidden pt-10 md:block">
      <nav aria-label={t('secondaryAria')} className="sticky top-28 border-l border-white/10 pl-4">
        <p className="t-footnote font-semibold text-white/70">{t(primary)}</p>
        <ul className="mt-3 space-y-0.5">
          {secondary.map(item => {
            const active = learnSecondaryActive(pathname, item.key);
            return (
              <li key={item.key}>
                <Link
                  href={hrefFor(item.href, item.key)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-10 items-center gap-2 rounded-lg px-2.5 text-sm transition-colors ${
                    active
                      ? 'bg-white/[0.06] font-semibold text-white'
                      : 'text-white/55 hover:bg-white/[0.03] hover:text-white/80'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${active ? 'bg-violet-300 shadow-[0_0_8px_var(--site-accent)]' : 'bg-transparent'}`}
                  />
                  {t(item.key)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
