'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { LEARN_PRIMARY, learnPrimaryForPath, learnScopesFor, learnSecondaryActive, learnSecondaryFor, type LearnScope, type LearnSecondaryKey } from '@/lib/learn-nav';

/**
 * 学习与机会的一级栏目条。
 *
 * 一级保留六个真正不同的使用场景：发现、机会库、学习方向、学习工作台、
 * 申请日历、我的收藏。二级放在平板与桌面左侧竖栏；更窄的屏幕用当前栏目的
 * 竖向折叠菜单，避免多层栏条压在一起。
 */
export default function LearnSubnav({ year, scope = 'all', hideMobileSecondary = false }: { year?: string | null; scope?: LearnScope; hideMobileSecondary?: boolean }) {
  const pathname = usePathname();
  const t = useTranslations('PathfinderHub.navigation');
  const primary = learnPrimaryForPath(pathname);
  const secondary = learnSecondaryFor(primary);
  const activeSecondary = secondary.find(item => learnSecondaryActive(pathname, item.key));
  const secondaryLabel = (key: LearnSecondaryKey) => t(key === 'opportunities' ? 'allOpportunities' : key);
  const navRef = useRef<HTMLElement>(null);
  const primaryRowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = primaryRowRef.current;
    const active = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !active) return;
    /*
      只把当前栏目「挪进视野」，不做居中。手机上这条只有 366px、六个栏目共 472px，
      居中会把当前项推到中间，左边的「发现」整条出界、「机会库」只剩半个字，
      一进页面就像渲染坏了。按最近的一侧对齐，当前项本来就可见时一动不动。
    */
    const edge = 16;
    const rowRect = row.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const fromLeft = activeRect.left - rowRect.left;
    if (fromLeft < edge) {
      row.scrollLeft += fromLeft - edge;
    } else if (activeRect.right > rowRect.right - edge) {
      row.scrollLeft += activeRect.right - (rowRect.right - edge);
    }
  }, [primary]);

  /**
   * 壳里滚动时让这条栏跟着让位：下滑收起、上滑回来（浏览器地址栏同款逻辑）。
   * 只是加一个属性，真正位移的规则在 globals.css 里、并且只对壳生效，
   * 所以普通浏览器访问完全不受影响。路由变化时重新开始，避免带着「已收起」进新页面。
   */
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    // 换页时先把「已收起」清掉：否则上一页留下的属性没人负责移除，新页面会一直是收起的
    nav.removeAttribute('data-scroll-hidden');
    let lastY = window.scrollY;
    let hidden = false;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < 8) return;
      lastY = y;
      const next = delta > 0 && y > 140;
      if (next === hidden) return;
      hidden = next;
      nav.toggleAttribute('data-scroll-hidden', hidden);
      // 页面里还有别的吸顶块（如申请页的地区标题），它们要贴在栏条下面；
      // 栏条收起时把偏移让出来，不然会在顶部留一条 84px 的空档。
      document.documentElement.style.setProperty('--app-subnav-offset', hidden ? '0px' : `${nav.offsetHeight + 8}px`);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };
    document.documentElement.style.setProperty('--app-subnav-offset', `${nav.offsetHeight + 8}px`);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.style.removeProperty('--app-subnav-offset');
    };
  }, [pathname]);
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
    <nav ref={navRef} aria-label={t('ariaLabel')} data-study-subnav className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-5 md:pt-6">
      <div className="glass relative flex w-full max-w-full flex-col rounded-2xl p-1.5 sm:w-fit">
        <div ref={primaryRowRef} data-subnav-scroll className="flex w-full min-w-0 items-center gap-1 overflow-x-auto [mask-image:linear-gradient(to_right,transparent_0,black_12px,black_calc(100%-12px),transparent_100%)] [scrollbar-width:none] sm:[mask-image:none] [&::-webkit-scrollbar]:hidden">
          {LEARN_PRIMARY.map(item => {
            const active = primary === item.key;
            return (
              <Link
                key={item.key}
                href={hrefFor(item.href, item.key)}
                aria-current={active ? 'true' : undefined}
                className={`inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl px-3 text-sm transition-colors duration-200 sm:justify-start sm:px-3 lg:px-4 ${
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

        {!hideMobileSecondary && primary && secondary.length > 0 && (
          <details className="group mt-1 border-t border-white/[0.07] sm:hidden">
            <summary className="flex min-h-10 w-full cursor-pointer list-none items-center gap-2 rounded-xl px-2.5 t-footnote text-white/55 [&::-webkit-details-marker]:hidden">
              <span className="t-eyebrow text-white/40">{t(primary)}</span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="min-w-0 truncate font-semibold text-white">
                {secondaryLabel((activeSecondary ?? secondary[0]).key)}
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
                return (
                  <div key={item.key}>
                    <Link
                      href={hrefFor(item.href, item.key)}
                      aria-current={active && scopes.length === 0 ? 'page' : undefined}
                      className={`flex min-h-10 items-center rounded-lg px-3 text-sm transition-colors ${
                        active ? 'bg-white/10 font-semibold text-white' : 'text-white/55 hover:bg-white/[0.05] hover:text-white/80'
                      }`}
                    >
                      {secondaryLabel(item.key)}
                    </Link>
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
