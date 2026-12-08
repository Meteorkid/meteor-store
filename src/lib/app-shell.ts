/**
 * 手机外壳（Android APK）模式。
 *
 * 站点是 Next.js 服务端渲染 + Cookie 登录，没法静态导出给原生包，所以 APK 用
 * Capacitor 承载线上页面，登录态、学习进度、词汇复习全部走站点原有接口。
 * 网页端只多认一个开关：`?shell=app` 或原生 WebView 的 Capacitor 环境。
 *
 * 这个文件必须保持纯函数 + 浏览器安全（壳的引导脚本要在首帧前内联执行），
 * 不要 import 任何 Node 模块。
 */

export const APP_SHELL_QUERY_KEY = 'shell';
export const APP_SHELL_STORAGE_KEY = 'meteor:app-shell';
export const APP_SHELL_ATTR = 'data-app-shell';

/** 首帧前执行的引导：把壳模式写进 <html>，避免先渲染桌面版再跳一下。 */
export function buildAppShellBootstrapScript(): string {
  return `(function(){try{
var p=new URLSearchParams(location.search);
var native=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
if(p.get('${APP_SHELL_QUERY_KEY}')==='app'){localStorage.setItem('${APP_SHELL_STORAGE_KEY}','1')}
var on=native||localStorage.getItem('${APP_SHELL_STORAGE_KEY}')==='1';
if(on)document.documentElement.setAttribute('${APP_SHELL_ATTR}','on');
}catch(e){}})();`;
}

/** 去掉语言前缀：/zh/study → /study，/en → /。 */
export function stripLocale(pathname: string): string {
  const match = /^\/(zh|en)(?=\/|$)/.exec(pathname);
  if (!match) return pathname || '/';
  const rest = pathname.slice(match[0].length);
  return rest === '' ? '/' : rest;
}

export interface AppTab {
  key: 'study' | 'ielts' | 'discover' | 'apply' | 'me';
  href: string;
  zh: string;
  en: string;
}

/** 底部五栏。雅思单独成栏：它是这个 App 最高频的入口。 */
export const APP_TABS: readonly AppTab[] = [
  { key: 'study', href: '/study', zh: '学习', en: 'Study' },
  { key: 'ielts', href: '/study/ielts', zh: '雅思', en: 'IELTS' },
  { key: 'discover', href: '/pathfinder', zh: '发现', en: 'Explore' },
  { key: 'apply', href: '/masters', zh: '申请', en: 'Apply' },
  { key: 'me', href: '/account', zh: '我的', en: 'Me' },
];

/** 当前路径命中哪个底栏。顺序即优先级，先命中先返回。 */
export function appTabForPath(input: string): AppTab['key'] | null {
  const path = stripLocale(input.split('?')[0].split('#')[0] || '/');
  if (path === '/study/ielts' || path.startsWith('/study/ielts/')) return 'ielts';
  if (path === '/study' || path.startsWith('/study/')) return 'study';
  if (path === '/pathfinder' || path.startsWith('/pathfinder/')) return 'discover';
  if (path === '/masters' || path.startsWith('/masters/') || path === '/phd' || path.startsWith('/phd/')) return 'apply';
  if (path === '/account' || path.startsWith('/account/')) return 'me';
  if (path === '/profile' || path.startsWith('/profile/')) return 'me';
  if (path === '/login' || path.startsWith('/login/')) return 'me';
  return null;
}

/**
 * 允许留在壳内的路径。其余（博客、商店、产品页、后台）一律交给系统浏览器，
 * 免得用户在一个学习 App 里点进电商流程。
 */
const ALLOWED_PREFIXES = [
  '/study', '/pathfinder', '/masters', '/phd', '/daily', '/competitions',
  '/account', '/profile', '/login', '/forgot-password', '/reset-password', '/verify-email',
];

export function isAppAllowedPath(input: string): boolean {
  const path = stripLocale(input.split('?')[0].split('#')[0] || '/');
  if (path === '/') return false;
  return ALLOWED_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
