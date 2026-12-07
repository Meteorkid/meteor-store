import { NextRequest, NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import {
  MAX_SEARCH_QUERY_LENGTH,
  blogPostsToEntries,
  getIndex,
  searchIndexEntries,
  type BlogPostSearchData,
} from '@/lib/search-index';
import { getSearchContentEntries } from '@/lib/search-content';
import { SPOTLIGHT_FEED_POSTS_CACHE_TAG } from '@/lib/search-cache';
import { getFeedPosts } from '@/data/blog-feed';
import type { Locale } from '@/i18n/routing';

const cachedFeedPosts = unstable_cache(
  async (locale: Locale) => getFeedPosts(locale),
  ['spotlight-feed-posts-v1'],
  { revalidate: 60, tags: [SPOTLIGHT_FEED_POSTS_CACHE_TAG] },
);

const DEFAULT_LIMIT = 60;
const MAX_LIMIT = 120;

/**
 * 全站聚焦搜索 API：基础索引之外，还合并博客投稿、最近 30 天日刊、
 * 硕士目录、国家级竞赛、机会库、辩论稿、雅思写作/听力与专八整卷。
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
    return NextResponse.json({ results: [], hasFuzzy: false });
  }

  if (query.length > MAX_SEARCH_QUERY_LENGTH) {
    return NextResponse.json({ error: 'Search query is too long' }, { status: 400 });
  }
  const { limited } = await rateLimit(`spotlight:ip:${getClientIp(req)}`, 60, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: 'Too many search requests' }, { status: 429 });
  }

  const [feedPosts, contentEntries] = await Promise.all([
    cachedFeedPosts(locale),
    getSearchContentEntries(locale).catch(error => {
      // 动态内容源读失败时，至少保住产品/页面/帮助/博客的搜索。
      console.error('[spotlight] 扩展索引读取失败，本次降级', error);
      return [];
    }),
  ]);

  const blogPosts: BlogPostSearchData[] = feedPosts.map((post) => ({
    title: post.title,
    excerpt: post.excerpt,
    href: post.href,
    tags: post.tags,
  }));

  const { results, hasFuzzy } = searchIndexEntries(
    query,
    [...getIndex(locale), ...contentEntries, ...blogPostsToEntries(blogPosts)],
    limit,
  );

  return NextResponse.json({ results, hasFuzzy });
}
