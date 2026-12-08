import { NextRequest, NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import {
  MAX_SEARCH_QUERY_LENGTH,
  blogPostsToEntries,
  getIndex,
  mergeSearchEntries,
  parseSearchQuery,
  searchIndexEntries,
  tokenizeSearchQuery,
  type BlogPostSearchData,
  type SearchEntry,
} from '@/lib/search-index';
import { getSearchContentEntries } from '@/lib/search-content';
import { SPOTLIGHT_FEED_POSTS_CACHE_TAG } from '@/lib/search-cache';
import { getFeedPosts } from '@/data/blog-feed';
import { getPublishedPostContentMatchIds } from '@/lib/posts';
import { getSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { getTvSearchEntries } from '@/lib/tv/search-index';
import type { Locale } from '@/i18n/routing';

const cachedFeedPosts = unstable_cache(
  async (locale: Locale) => getFeedPosts(locale),
  ['spotlight-feed-posts-v1'],
  { revalidate: 60, tags: [SPOTLIGHT_FEED_POSTS_CACHE_TAG] },
);

/** TV 片库只包含静态片源元数据，随部署更新；按 15 分钟缓存即可。 */
const cachedTvEntries = unstable_cache(
  async (locale: Locale) => getTvSearchEntries(locale),
  ['spotlight-tv-index-v1'],
  { revalidate: 900, tags: ['spotlight-tv-index'] },
);

const DEFAULT_LIMIT = 60;
const MAX_LIMIT = 120;
const PRIVATE_HEADERS = { 'Cache-Control': 'private, no-store' } as const;

/** 搜索面板真正会渲染的字段；其余只用于服务端打分，不能跟着响应下发。 */
type PublicSearchEntry = Pick<SearchEntry, 'id' | 'title' | 'subtitle' | 'logo' | 'group' | 'href'>;

/** 正文和拼音/首字母等打分字段只参与服务端匹配，不随搜索结果下发。 */
function toPublicEntry(entry: SearchEntry): PublicSearchEntry {
  return {
    id: entry.id,
    title: entry.title,
    ...(entry.subtitle ? { subtitle: entry.subtitle } : {}),
    ...(entry.logo ? { logo: entry.logo } : {}),
    group: entry.group,
    href: entry.href,
  };
}

/**
 * 全站聚焦搜索 API：基础索引之外，还合并博客投稿、最近 30 天日刊、
 * 硕士目录、国家级竞赛、机会库、辩论稿、雅思写作/听力与专八整卷。
 *
 * TV 单片是私用片库，只有已经登录且通过 `canAccessTv` 的账号才会追加；
 * 普通访客和普通登录用户的响应里连字段都不会出现。TV 条目也不进公共
 * 内容缓存，避免把授权结果串给下一个人。
 *
 * GET /api/spotlight/search?q=关键词&locale=zh&limit=60
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q')?.trim() ?? '';
  const rawLocale = searchParams.get('locale') ?? 'zh';
  const locale: Locale = rawLocale === 'en' ? 'en' : 'zh';
  const rawLimit = Number.parseInt(searchParams.get('limit') ?? '', 10);
  const limit = Number.isFinite(rawLimit)
    ? Math.min(Math.max(rawLimit, 1), MAX_LIMIT)
    : DEFAULT_LIMIT;

  if (!query) {
    return NextResponse.json({ results: [], hasFuzzy: false }, { headers: PRIVATE_HEADERS });
  }

  if (query.length > MAX_SEARCH_QUERY_LENGTH) {
    return NextResponse.json({ error: 'Search query is too long' }, { status: 400, headers: PRIVATE_HEADERS });
  }
  const { limited } = await rateLimit(`spotlight:ip:${getClientIp(req)}`, 60, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: 'Too many search requests' }, { status: 429, headers: PRIVATE_HEADERS });
  }

  // 正文匹配只回 id，不把 Markdown 搬出数据库；查询词本身当作命中标记写进索引。
  // 分组过滤（如 `影视:` / `产品:`）不需要博客正文，跳过这条会扫 content 的 SQL。
  const parsedQuery = parseSearchQuery(query);
  const shouldSearchBody = !parsedQuery.groupFilter || parsedQuery.groupFilter === '博客';
  const bodyTerms = shouldSearchBody
    ? tokenizeSearchQuery(parsedQuery.query).filter(term => term.length >= 2).slice(0, 8)
    : [];
  const [feedPosts, contentEntries, bodyMatchIds, session] = await Promise.all([
    cachedFeedPosts(locale),
    getSearchContentEntries(locale).catch(error => {
      // 动态内容源读失败时，至少保住产品/页面/帮助/博客的搜索。
      console.error('[spotlight] 扩展索引读取失败，本次降级', error);
      return [];
    }),
    bodyTerms.length
      ? getPublishedPostContentMatchIds(locale, bodyTerms).catch(error => {
          // 正文匹配失败不能把整个搜索拖垮，标题/摘要仍可用。
          console.error('[spotlight] 博客正文匹配失败，本次降级', error);
          return [];
        })
      : Promise.resolve([]),
    getSession(),
  ]);

  const bodyMatchHrefs = new Set(bodyMatchIds.map(id => `/blog/p/${id}`));
  const blogPosts: BlogPostSearchData[] = feedPosts.map((post) => ({
    title: post.title,
    excerpt: post.excerpt,
    href: post.href,
    tags: post.tags,
    ...(bodyMatchHrefs.has(post.href) ? { bodyText: parsedQuery.query } : {}),
  }));

  // 帮助正文条目和基础索引同 id，merge 时后者覆盖前者，不会重复出现。
  const publicEntries = mergeSearchEntries(
    getIndex(locale),
    contentEntries,
    blogPostsToEntries(blogPosts),
  );

  const tvEntries = canAccessTv(session)
    ? await cachedTvEntries(locale).catch(error => {
        console.error('[spotlight] TV 索引读取失败，本次不含影视结果', error);
        return [];
      })
    : [];

  const { results, hasFuzzy } = searchIndexEntries(
    query,
    [...publicEntries, ...tvEntries],
    limit,
  );

  return NextResponse.json({ results: results.map(toPublicEntry), hasFuzzy }, { headers: PRIVATE_HEADERS });
}
