import {
  ROAST_PRIORITY_AREAS,
  getRoastLines,
  type RoastArea,
  type RoastLine,
} from '@/data/roast';
import { getSeasonalRoastLines } from '@/data/roast/seasonal';

/**
 * 锐评弹幕的展示规则与抽样逻辑。
 *
 * 弹幕只在「浏览型」页面出现：首页、产品、定价、博客列表、帮助、日刊、申请日历。
 * 以下页面一律不出现，理由各不相同：
 * - `/study`、`/tv`、`/blog/p/`、`/docs/` 的阅读场景：正在专注，弹幕是干扰；
 * - `/apps`、`/account`、`/orders`、`/admin`：私密或操作型页面，吐槽会显得冒犯；
 * - `/feedback`：本身就在收集意见，再叠一层是重复；
 * - `/login`、`/redeem` 等流程页：任何浮层都可能挡住关键按钮。
 *
 * 白名单而不是黑名单：新增页面默认安静，需要时再显式加进来。
 */
const ROAST_EXACT_PATHS = new Set([
  '/',
  '/products',
  '/pricing',
  '/blog',
  '/blog/tags',
  '/docs',
  '/daily',
  '/competitions',
  '/masters',
  '/phd',
  '/pathfinder',
  '/story',
  '/open-source',
  '/support',
  '/contact',
]);

const ROAST_PREFIX_PATHS = [
  '/products/',
  '/blog/section/',
  '/docs/',
  '/pathfinder/',
];

const ROAST_BLOCKED_PATHS = [
  '/blog/p/',
  '/blog/submit',
  '/blog/my-posts',
  '/blog/favorites',
  '/study',
  '/apps',
  '/account',
  '/admin',
  '/orders',
  '/login',
  '/register',
  '/feedback',
  '/tv',
  '/redeem',
  '/verify-email',
  '/reset-password',
  '/forgot-password',
  '/student',
  '/success',
];

/** 去掉 `/zh`、`/en` 前缀，兼容拿到完整 pathname 的调用方 */
export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(zh|en)(?=\/|$)/, '');
  return stripped || '/';
}

export function shouldShowRoast(pathname: string): boolean {
  const path = stripLocalePrefix(pathname);
  if (ROAST_BLOCKED_PATHS.some(prefix => path === prefix || path.startsWith(`${prefix}/`))) {
    return false;
  }
  if (ROAST_EXACT_PATHS.has(path)) return true;
  return ROAST_PREFIX_PATHS.some(prefix => path.startsWith(prefix));
}

/**
 * 洗牌后的完整牌堆。优先区（导航、首屏、首页、定价、产品、全站）各放两份，
 * 让第一次访问的人先看到容易共鸣的吐槽，而不是一上来就吐槽法务条款。
 *
 * 传入 `area` 时只抽当前页面的区域，并用全站/导航文案补足批次：
 * 页面越具体，吐槽越贴近当前内容；小区域（帮助 26 条、法务 14 条）也不会空场。
 * 首页把 `home` 和 `hero` 合并，因为首屏与首页正文本来就是同一屏。
 *
 * 中英文各有 1000 条，区域分布一致，所以优先级表是共用的。
 * 传入 `random` 是为了测试可复现；生产用 Math.random。
 *
 * 季节包默认不混入，避免 `roast.test.ts` 的「恰好 1000 条」口径被日历影响；
 * API 层显式传 `{ seasonal: true }` 才加入当前月份的几句话。
 */
export function buildRoastDeck(
  locale = 'zh',
  random: () => number = Math.random,
  area?: RoastArea,
  options: { seasonal?: boolean } = {},
): RoastLine[] {
  const source = getRoastLines(locale);
  const seasonal = options.seasonal ? getSeasonalRoastLines(locale === 'en' ? 'en' : 'zh') : [];
  const pool: RoastLine[] = [];

  if (area) {
    const inArea = (line: RoastLine) => (
      area === 'home' ? line.area === 'home' || line.area === 'hero' : line.area === area
    );
    const context = source.filter(inArea);
    const filler = source.filter(line => line.area === 'global' || line.area === 'nav');
    // 当前区域放多份，洗牌后更靠前；去重时仍只保留一条。
    for (const line of context) {
      pool.push(line, line, line);
    }
    for (const line of filler) pool.push(line);
    for (const line of seasonal) pool.push(line, line, line);
  } else {
    for (const line of source) {
      const priority = ROAST_PRIORITY_AREAS.indexOf(line.area);
      const copies = priority >= 0 && priority < 6 ? 2 : 1;
      for (let i = 0; i < copies; i += 1) pool.push(line);
    }
    for (const line of seasonal) pool.push(line, line, line);
  }

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const seen = new Set<string>();
  return pool.filter((line) => {
    if (seen.has(line.id)) return false;
    seen.add(line.id);
    return true;
  });
}

/** 服务端每轮发给客户端的条数：够飘一小时，又不会把 1000 条全塞进网络 */
export const ROAST_SERVER_BATCH_SIZE = 160;
