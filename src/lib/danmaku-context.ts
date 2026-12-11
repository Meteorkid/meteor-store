import type { RoastArea } from '@/data/roast/types';

/**
 * 当前页面属于哪一类「弹幕场」。
 *
 * 弹幕文案本身已经按 `RoastArea` 分好类，这里只负责把路由映射到区域。
 * 映射必须和 `isDanmakuStagePath` 的可见性保持一致：被隐藏的页面不会被渲染，
 * 所以 `account` / `global` 这些区域只是兜底，不会把弹幕带回登录、后台等页面。
 */
const LOCALE_PREFIX = /^\/(?:zh|en)(?=\/|$)/;

const STUDY_PREFIXES = ['/masters', '/phd', '/pathfinder', '/competitions', '/study'];
const LEGAL_PATHS = new Set(['/privacy', '/terms', '/eula', '/refund']);
const ACCOUNT_PREFIXES = ['/account', '/orders', '/student'];

function stripLocale(pathname: string): string {
  const stripped = pathname.replace(LOCALE_PREFIX, '');
  return stripped || '/';
}

function matchesPrefix(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}

/**
 * 页面 → 锐评区域。
 *
 * 首页同时有 hero 和 home 两批文案，`buildRoastDeck` 会把它们合并；
 * 这里返回 `home` 作为入口，避免首页只看到一半的首屏吐槽。
 */
export function getDanmakuArea(pathname: string): RoastArea {
  const path = stripLocale(pathname);

  if (path === '/') return 'home';
  if (matchesPrefix(path, '/products') || matchesPrefix(path, '/apps')) return 'product';
  if (matchesPrefix(path, '/pricing') || matchesPrefix(path, '/checkout')) return 'pricing';
  if (matchesPrefix(path, '/blog')) return 'blog';
  if (matchesPrefix(path, '/docs') || matchesPrefix(path, '/feedback')) return 'docs';
  if (matchesPrefix(path, '/daily')) return 'daily';
  if (matchesPrefix(path, '/tv')) return 'tv';
  if (LEGAL_PATHS.has(path)) return 'legal';
  if (ACCOUNT_PREFIXES.some(prefix => matchesPrefix(path, prefix))) return 'account';
  if (STUDY_PREFIXES.some(prefix => matchesPrefix(path, prefix))) return 'study';

  return 'global';
}
