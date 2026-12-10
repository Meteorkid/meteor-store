import { isFullscreenExperiencePath } from './fullscreen-experience';

const LOCALES = new Set(['zh', 'en']);
const HIDDEN_PREFIXES = new Set([
  'admin',
  'account',
  'login',
  'register',
  'verify-email',
  'reset-password',
  'forgot-password',
  'orders',
  'success',
  'redeem',
  'student',
  'feedback',
  'apps',
  'checkout',
]);

/**
 * 弹幕场只出现在「内容舞台」上：首页、产品、博客、文档、日刊等。
 * 后台、账号、结算、登录和全屏应用页一律安静——那些页面需要的是操作，不是氛围。
 */
export function isDanmakuStagePath(pathname: string): boolean {
  if (isFullscreenExperiencePath(pathname)) return false;
  const segments = pathname.split('/').filter(Boolean);
  if (segments[0] && LOCALES.has(segments[0])) segments.shift();
  if (segments.length === 0) return true;
  if (HIDDEN_PREFIXES.has(segments[0])) return false;
  // 博客的写作、管理、收藏与长文详情页需要安静；列表、分区、标签仍是舞台。
  if (segments[0] === 'blog' && ['submit', 'my-posts', 'favorites', 'p'].includes(segments[1] ?? '')) return false;
  return true;
}
