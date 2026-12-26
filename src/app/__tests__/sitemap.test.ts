import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
const blog = vi.hoisted(() => ({
  posts: { zh: [] as { href: string; date: string }[], en: [] as { href: string; date: string }[] },
  tags: { zh: [] as { key: string; href: string }[], en: [] as { key: string; href: string }[] },
}));
vi.mock('@/data/blog-feed', () => ({
  getFeedPosts: async (locale: 'zh' | 'en') => blog.posts[locale],
  getFeedTags: async (locale: 'zh' | 'en') => blog.tags[locale],
}));
const catalog = vi.hoisted(() => ({
  items: [] as { id: string; learningEligible: boolean; verifiedAt: string }[],
  lastOptions: undefined as { learningEligible?: boolean } | undefined,
}));
vi.mock('@/lib/pathfinder/catalog', () => ({
  // sitemap 必须以 { learningEligible: true } 调用；把收到的选项记下来供断言。
  listCatalogItems: async (options: { learningEligible?: boolean } = {}) => {
    catalog.lastOptions = options;
    return catalog.items.filter((item) => options.learningEligible === undefined
      || item.learningEligible === options.learningEligible);
  },
}));
const community = vi.hoisted(() => ({
  entries: [] as { id: string; productId: string; lastModified: string }[],
}));
vi.mock('@/lib/product-community', () => ({
  listPublishedCommunitySitemapEntries: vi.fn(async () => community.entries),
}));
import { helpArticles, isHelpArticleVisible, LEGACY_INVITATION_HELP_SLUG } from '@/data/help-articles';
import { SITE_URL } from '@/lib/constants';
import { listPublishedCommunitySitemapEntries } from '@/lib/product-community';
import sitemap, { getHelpSitemapEntries } from '../sitemap';

beforeEach(() => {
  blog.posts = { zh: [], en: [] };
  blog.tags = { zh: [], en: [] };
  catalog.items = [];
  catalog.lastOptions = undefined;
  community.entries = [];
});

describe('getHelpSitemapEntries', () => {
  it('为每篇公开帮助文章生成中英文地址，历史邀请帮助不收录', () => {
    const entries = getHelpSitemapEntries();
    const visible = helpArticles.filter((article) => isHelpArticleVisible(article, true));

    expect(entries).toHaveLength(visible.length * 2);
    expect(new Set(entries.map(entry => entry.url)).size).toBe(entries.length);
    expect(entries.some((entry) => entry.url.includes(LEGACY_INVITATION_HELP_SLUG))).toBe(false);

    for (const article of visible) {
      const zh = entries.find(entry => entry.url.endsWith(`/zh/docs/${article.slug}`));
      const en = entries.find(entry => entry.url.endsWith(`/en/docs/${article.slug}`));

      expect(zh?.lastModified).toBe(article.updatedAt);
      expect(en?.lastModified).toBe(article.updatedAt);
      expect(zh?.alternates?.languages).toEqual({
        zh: `${SITE_URL}/zh/docs/${article.slug}`,
        en: `${SITE_URL}/en/docs/${article.slug}`,
      });
      expect(en?.alternates?.languages).toEqual(zh?.alternates?.languages);
    }
  });
});


it('公开发现入口双语进入sitemap，私有应用和账号不加入', async () => {
  const entries = await sitemap();
  for (const path of ['/open-source', '/student', '/blog/api-guide', '/masters', '/phd', '/competitions']) {
    for (const locale of ['zh', 'en']) {
      const entry = entries.find(item => item.url === `${SITE_URL}/${locale}${path}`);
      expect(entry).toBeDefined();
      expect(entry?.alternates?.languages).toEqual({ zh: `${SITE_URL}/zh${path}`, en: `${SITE_URL}/en${path}` });
    }
  }
  expect(entries.some(item => new URL(item.url).pathname.endsWith('/playground'))).toBe(false);
  expect(entries.some(item => /\/(?:apps|account|admin)(?:\/|$)/.test(new URL(item.url).pathname))).toBe(false);
});

it('pathfinder 详情页只收录 learningEligible 条目，且过滤发生在查询层', async () => {
  catalog.items = [
    { id: 'pf_eligible', learningEligible: true, verifiedAt: '2026-11-01' },
    { id: 'pf_reference', learningEligible: false, verifiedAt: '2026-11-02' },
  ];
  const entries = await sitemap();

  // 过滤必须下推到 listCatalogItems，而不是取出全量再在内存里筛——
  // 后者仍会把 567 条低质条目读出来，只是不写进 XML。
  expect(catalog.lastOptions).toEqual({ learningEligible: true });

  for (const locale of ['zh', 'en']) {
    const eligible = entries.find(item => item.url === `${SITE_URL}/${locale}/pathfinder/items/pf_eligible`);
    expect(eligible).toBeDefined();
    expect(eligible?.priority).toBe(0.6);
    expect(eligible?.alternates?.languages).toEqual({
      zh: `${SITE_URL}/zh/pathfinder/items/pf_eligible`,
      en: `${SITE_URL}/en/pathfinder/items/pf_eligible`,
    });
    expect(entries.some(item => item.url === `${SITE_URL}/${locale}/pathfinder/items/pf_reference`)).toBe(false);
  }
});

it('文章和标签分别来自当前语言集合，缺少的语言版本不能复制出来', async () => {
  blog.posts.zh = [{ href: '/blog/p/chinese-post', date: '2026-10-22' }];
  blog.posts.en = Array.from({ length: 7 }, (_, index) => ({ href: `/blog/p/english-${index}`, date: '2026-10-23' }));
  blog.tags.zh = [{ key: '中文独有', href: '/blog/tag/中文独有' }, { key: 'shared', href: '/blog/tag/SHARED' }];
  blog.tags.en = [{ key: 'english-only', href: '/blog/tag/english-only' }, { key: 'shared', href: '/blog/tag/Shared' }];
  const entries = await sitemap();
  expect(entries.filter(entry => /\/en\/blog\/p\//.test(entry.url))).toHaveLength(7);
  expect(entries.some(entry => entry.url === `${SITE_URL}/en/blog/p/chinese-post`)).toBe(false);
  expect(entries.find(entry => entry.url === `${SITE_URL}/zh/blog/p/chinese-post`)?.alternates?.languages)
    .toEqual({ zh: `${SITE_URL}/zh/blog/p/chinese-post` });
  expect(entries.some(entry => entry.url === `${SITE_URL}/en/blog/tag/中文独有`)).toBe(false);
  expect(entries.find(entry => entry.url === `${SITE_URL}/en/blog/tag/english-only`)?.alternates?.languages)
    .toEqual({ en: `${SITE_URL}/en/blog/tag/english-only` });
  for (const locale of ['zh', 'en']) {
    const label = locale === 'zh' ? 'SHARED' : 'Shared';
    expect(entries.find(entry => entry.url === `${SITE_URL}/${locale}/blog/tag/${label}`)?.alternates?.languages)
      .toEqual({ zh: `${SITE_URL}/zh/blog/tag/SHARED`, en: `${SITE_URL}/en/blog/tag/Shared` });
  }
});

it('收录全部产品社区入口与已审核公开的社区帖子', async () => {
  community.entries = [
    { id: 'cpost1', productId: 'xisland', lastModified: '2026-12-26T10:00:00.000Z' },
  ];
  const entries = await sitemap();
  for (const locale of ['zh', 'en']) {
    expect(entries.some(item => item.url === `${SITE_URL}/${locale}/products/xisland/community`)).toBe(true);
    expect(entries.some(item => item.url === `${SITE_URL}/${locale}/products/xisland/community/cpost1`)).toBe(true);
  }
});

describe('产品社区站点地图的无数据库构建', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.mocked(listPublishedCommunitySitemapEntries).mockReset();
  });

  it('只有显式的无库 CI 构建可跳过动态帖子，产品社区首页仍收录', async () => {
    vi.stubEnv('CI', 'true');
    vi.stubEnv('NEXT_PHASE', 'phase-production-build');
    vi.stubEnv('ALLOW_EMPTY_BLOG_FEED_BUILD', '1');
    vi.mocked(listPublishedCommunitySitemapEntries).mockClear();
    const entries = await sitemap();
    expect(listPublishedCommunitySitemapEntries).not.toHaveBeenCalled();
    expect(entries.some(entry => entry.url === `${SITE_URL}/zh/products/lantern-vale/community`)).toBe(true);
  });

  it.each([
    ['true', 'phase-production-build', undefined],
    ['true', 'phase-production-server', '1'],
    [undefined, 'phase-production-build', '1'],
  ])('其他场景仍读库，失败向上传递（CI=%s，阶段=%s，允许空内容=%s）', async (ci, phase, allowEmpty) => {
    vi.stubEnv('CI', ci);
    vi.stubEnv('NEXT_PHASE', phase);
    vi.stubEnv('ALLOW_EMPTY_BLOG_FEED_BUILD', allowEmpty);
    vi.mocked(listPublishedCommunitySitemapEntries).mockRejectedValueOnce(new Error('community unavailable'));
    await expect(sitemap()).rejects.toThrow('community unavailable');
  });
});
