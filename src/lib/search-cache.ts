/**
 * Spotlight 搜索缓存的 tag 常量。
 *
 * 单独放在这里，写入方（日刊、机会库）失效缓存时不必 import
 * `search-content.ts`，否则会把 `unstable_cache`、数据库 schema 和整份
 * 静态内容索引一起拖进 cron 路由与测试。
 */
export const SPOTLIGHT_CONTENT_CACHE_TAG = 'spotlight-content-index';
export const SPOTLIGHT_FEED_POSTS_CACHE_TAG = 'spotlight-feed-posts';
