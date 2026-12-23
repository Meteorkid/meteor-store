import { getProductTrack } from '@/data/product-tracks';
import { appIds } from '@/data/app-manifest';
import { normalizeDailyReturn } from './daily/navigation';

const ALLOWED_LOGIN_RETURNS = new Set([
  '/daily',
  '/masters',
  '/phd',
  '/apps',
  '/apps/ex-memory',
  '/apps/tollow/trial',
  ...appIds.map(id => `/apps/${id}`),
  '/account',
  '/pricing',
  '/pricing#bundle',
  '/pricing?currency=CNY',
  '/pricing?currency=CNY#bundle',
  '/student',
  '/orders',
  '/tv',
  '/redeem',
  '/blog/submit',
  '/blog/my-posts',
  '/blog/favorites',
  '/pathfinder/saved',
  '/pathfinder/opportunities',
  '/pathfinder/topics',
  '/pathfinder/organizations',
  '/study',
  '/study/courses',
  '/study/algorithms',
  '/study/ielts',
  '/study/ielts/listening/records',
  '/study/vocabulary',
]);

export function normalizeLoginReturn(value: string | null | undefined): string {
  if (typeof value !== 'string' || !value) return '/';
  if (ALLOWED_LOGIN_RETURNS.has(value)) return value;
  // 手机授权电视扫码登录：只允许 6 位数字码，避免把任意查询参数带回登录页。
  const tvPairMatch = /^\/tv-pair\?code=\d{6}$/.exec(value);
  if (tvPairMatch?.[0] === value) return value;
  const admissionsYear = /^\/(?:masters|phd)\?year=(\d{4})(?:&scope=(?:all|mine))?$/.exec(value);
  if (admissionsYear?.[0] === value && Number(admissionsYear[1]) >= 2020 && Number(admissionsYear[1]) <= 2100) return value;
  // 没有显式年份时，第三级作用域仍可回到默认入学年的同一页。
  if (/^\/(?:masters|phd)\?scope=(?:all|mine)$/.test(value)) return value;
  const daily = normalizeDailyReturn(value);
  if (daily) return daily;

  // 读者在文章详情页点赞/收藏/举报时需要登录；把文章路径带回登录页，
  // 登录后能回到原文章，而不是掉到首页。
  const postMatch = /^\/blog\/p\/[A-Za-z0-9_-]{1,64}$/.exec(value);
  if (postMatch?.[0] === value) return value;

  const ieltsMatch = /^\/study\/ielts\/[a-z0-9-]{3,60}$/.exec(value);
  if (ieltsMatch?.[0] === value) return value;

  // 投稿编辑只接受文章 ID 和入口标记；实际编辑权限仍由页面及 API 校验。
  const submitMatch = /^\/blog\/submit\?id=[A-Za-z0-9_-]{1,64}(?:&admin=1)?$/.exec(value);
  if (submitMatch?.[0] === value) return value;

  const itemMatch = /^\/pathfinder\/items\/[A-Za-z0-9_-]{1,160}$/.exec(value);
  if (itemMatch?.[0] === value) return value;
  const directoryMatch = /^\/pathfinder\/(?:topics|organizations)\/([^/?#]{1,300})$/.exec(value);
  if (directoryMatch) {
    try {
      const slug = decodeURIComponent(directoryMatch[1]);
      if (slug && slug !== '.' && slug !== '..' && !/[/\\?#%\u0000-\u001f\u007f]/.test(slug)
          && encodeURIComponent(slug) === directoryMatch[1]) return value;
    } catch { /* 无效转义不进入登录回跳。 */ }
  }

  // 英文站显式选择人民币支付后，登录回跳必须保留币种。仅允许已配置两种币价的单品。
  if (value === '/products/xnook?currency=CNY#pricing' || value === '/products/xisland?currency=CNY#pricing') return value;

  // 只接受已登记产品的详情页和两个获取入口，不放行任意 URL 或查询参数。
  const productMatch = /^\/products\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:#(?:download|pricing))?$/.exec(value);
  return productMatch?.[0] === value && getProductTrack(productMatch[1]) ? value : '/';
}

export function buildLoginHref(returnTo: string): string {
  const next = normalizeLoginReturn(returnTo);
  return next === '/' ? '/login' : `/login?next=${encodeURIComponent(next)}`;
}

/** 保留当前语言前缀；回跳目标仍由 normalizeLoginReturn 白名单校验。 */
export function buildLocalizedLoginHref(pathname: string, locale: string): string {
  const prefix = `/${locale}`;
  const returnTo = pathname.startsWith(prefix) ? pathname.slice(prefix.length) || '/' : pathname;
  return `${prefix}${buildLoginHref(returnTo)}`;
}
