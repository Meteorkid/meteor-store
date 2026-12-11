'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import BackToTop from '@/components/BackToTop';
import { APP_SHELL_ATTR, APP_SHELL_QUERY_KEY, APP_SHELL_STORAGE_KEY, APP_TABS, appTabForPath, isAppAllowedPath, type AppTab } from '@/lib/app-shell';

const ICONS: Record<AppTab['key'], React.ReactNode> = {
  // 工作台用「四宫格」，不再和雅思的「书」撞脸：两个图标原先几乎一样，
  // 底栏又是全站最高频的控件，第一眼分不出来最伤导航。
  study: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.6" />
      <rect x="13" y="13" width="7" height="7" rx="1.6" />
    </>
  ),
  ielts: (
    <>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5v-12ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 0 1.5-1.5v-12Z" />
      <path d="M7 8h1.5M15.5 8H17M7 11h1.5M15.5 11H17" />
    </>
  ),
  discover: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15 9-2 4-4 2 2-4 4-2Z" />
    </>
  ),
  // 申请（硕博）用学士帽：原来画的是房子，和「我的」一样让人猜不出栏目含义。
  apply: (
    <>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Z" />
      <path d="M6.5 11.2V16c0 1.5 2.5 2.7 5.5 2.7s5.5-1.2 5.5-2.7v-4.8" />
    </>
  ),
  me: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19.5c.8-3.2 3.6-5 7-5s6.2 1.8 7 5" />
    </>
  ),
};

/**
 * 壳模式的底栏。以 <html data-app-shell> 为唯一状态源：
 * 引导脚本在首帧前写好属性，这里用 useSyncExternalStore 订阅它，
 * 既不做「effect 里同步 setState」，SSR 时也能稳定拿到 false。
 */
const subscribeShellState = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: [APP_SHELL_ATTR] });
  return () => observer.disconnect();
};
const readShellState = () => document.documentElement.getAttribute(APP_SHELL_ATTR) === 'on';
const serverShellState = () => false;

export default function AppShell() {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const pathname = usePathname();
  const enabled = useSyncExternalStore(subscribeShellState, readShellState, serverShellState);
  const activeTab = enabled ? appTabForPath(pathname) : null;

  useEffect(() => {
    if (enabled) return;
    // 引导脚本在内联执行被 CSP 拦下时的兜底；客户端跳转后也能把状态补回来。
    const native = Boolean((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.());
    const query = new URLSearchParams(window.location.search).get(APP_SHELL_QUERY_KEY);
    let stored = false;
    try { stored = window.localStorage.getItem(APP_SHELL_STORAGE_KEY) === '1'; } catch { /* 隐私模式拿不到存储，按非壳处理 */ }
    if (!native && !stored && query !== 'app') return;
    if (query === 'app') {
      try { window.localStorage.setItem(APP_SHELL_STORAGE_KEY, '1'); } catch { /* 同上 */ }
    }
    document.documentElement.setAttribute(APP_SHELL_ATTR, 'on');
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    // 离线缓存只在壳里启用：正常浏览器继续用站点原有那个「断网兜底」SW。
    // dev 下 Turbopack 自己有请求处理，多一层 SW 只会让「改了没生效」更难查。
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/app-sw.js', { scope: '/' }).catch(() => { /* 离线能力是可降级的 */ });
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const cap = (window as unknown as {
      Capacitor?: {
        isNativePlatform?: () => boolean;
        Plugins?: Record<string, { addListener?: (event: string, handler: (payload: { canGoBack?: boolean }) => void) => unknown; exitApp?: () => void; hide?: () => void; setBackgroundColor?: (value: { color: string }) => void; setStyle?: (value: { style: string }) => void }>;
      };
    }).Capacitor;
    if (!cap?.isNativePlatform?.()) return;

    cap.Plugins?.StatusBar?.setBackgroundColor?.({ color: '#000000' });
    cap.Plugins?.StatusBar?.setStyle?.({ style: 'DARK' });
    cap.Plugins?.SplashScreen?.hide?.();

    let removeBack: (() => void) | undefined;
    const back = cap.Plugins?.App;
    if (back?.addListener) {
      try {
        const handle = back.addListener('backButton', ({ canGoBack }) => {
          // 有弹层时返回键先关弹层（Material 3 / iOS 都是这个顺序），
          // 否则「看一眼详情按返回」会直接退出当前页面。
          if (document.querySelector('dialog[open], [data-app-sheet]')) {
            window.dispatchEvent(new CustomEvent('app:back'));
            return;
          }
          if (canGoBack) window.history.back();
          else back.exitApp?.();
        }) as unknown as { remove?: () => void } | Promise<{ remove?: () => void }>;
        Promise.resolve(handle).then((value) => { removeBack = value?.remove ? () => value.remove!() : undefined; });
      } catch { /* 老版本壳没有 App 插件，返回键交给系统 */ }
    }
    return () => { removeBack?.(); };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    // 学习 App 只装学习区：点进博客/商店/后台这类页面时交给系统浏览器，
    // 不在一个学习壳里塞完整的电商流程。
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute('href') ?? '';
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      let url: URL;
      try { url = new URL(href, window.location.href); } catch { return; }
      if (url.origin === window.location.origin && isAppAllowedPath(url.pathname)) return;
      event.preventDefault();
      const nativeReady = Boolean((window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.());
      window.open(url.href, nativeReady ? '_system' : '_blank', 'noopener');
    };
    document.addEventListener('click', onClick, true);
    return () => { document.removeEventListener('click', onClick, true); };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* 壳里的每一个页面共用一颗回顶钮。学习区的长页动辄五千到五万像素
       *（机会库 7.7k、每日一新 10.5k、硕博目录 53k），安卓上没有「点状态栏回顶」
       * 这个手势，长列表读到一半想换筛选只能一路往上滑。集中挂在这里而不是
       * 逐页加：新增页面不会漏，页面里也不用重复渲染。 */}
      {/* 只挂在学习区的路径上：首页自带一颗（非壳模式也在用），
       * 否则在壳里打开首页会看到两颗重叠的回顶钮。 */}
      {isAppAllowedPath(pathname) && <BackToTop shellOnly />}
      <nav
        data-app-tabbar
      aria-label={locale === 'zh' ? '应用主导航' : 'App navigation'}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/85 backdrop-blur-xl"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto flex max-w-lg items-stretch">
        {APP_TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <li key={tab.key} className="min-w-0 flex-1">
              <Link
                href={tab.href}
                aria-current={active ? 'page' : undefined}
                // 已经在当前栏时再点一次＝回到顶部，这是手机上最顺手的动作
                onClick={(event) => {
                  if (!active) return;
                  event.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 px-1 pb-1.5 pt-2 text-[11px] font-medium leading-none ${active ? 'text-white' : 'text-white/55'}`}
              >
                {/* Material 3 导航栏的选中态：图标后面一块胶囊，切换时淡入 */}
                <span className="relative flex h-7 w-12 items-center justify-center">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full transition-[background-color,transform] duration-300 motion-reduce:transition-none ${
                      active ? 'scale-100 bg-white/[0.09]' : 'scale-75 bg-transparent'
                    }`}
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={active ? 2 : 1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`relative h-[22px] w-[22px] ${active ? 'daily-accent-soft' : ''}`}
                  >
                    {ICONS[tab.key]}
                  </svg>
                </span>
                <span className={active ? 'daily-accent-soft' : undefined}>{tab[locale]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      </nav>
    </>
  );
}
