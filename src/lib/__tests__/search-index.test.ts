import { describe, it, expect } from 'vitest';
import { getHeaderNavigation } from '@/data/header-navigation';
import { appIds, getAppTrialHref } from '@/data/app-manifest';
import { SHOW_PRICING } from '@/lib/constants';
import { localizeHelpArticles } from '@/data/help-articles';
import {
  buildIndex,
  searchEntries,
  searchEntriesWithBlogPosts,
  blogPostsToEntries,
  tryQuickMath,
  levenshtein,
  getBreadcrumb,
  type BlogPostSearchData,
  type SearchEntry,
} from '../search-index';

describe('buildIndex', () => {
  const index = buildIndex('zh');

  it('包含全部产品条目', () => {
    const productEntries = index.filter(e => e.group === '产品');
    expect(productEntries.length).toBeGreaterThanOrEqual(9);
    expect(productEntries.some(e => e.title === 'OmniCrawl')).toBe(true);
  });

  it('产品关键词进索引：搜 hooks 能命中 XIsland', () => {
    // 「hooks」只出现在集成路线表里，名称/标语/特性列表都没有这个词。
    // 不把 product.keywords 并进索引，站内搜 hooks 就完全搜不到这款产品。
    const results = searchEntries('hooks', 'zh');
    expect(results.some(e => e.href === '/products/xisland')).toBe(true);
  });

  it('包含页面/帮助/彩蛋分组', () => {
    const groups = new Set(index.map(e => e.group));
    expect(groups.has('页面')).toBe(true);
    expect(groups.has('帮助')).toBe(true);
    expect(groups.has('彩蛋')).toBe(true);
  });

  it('将全部帮助文章索引到各自详情页', () => {
    const helpArticles = index.filter(e => e.id.startsWith('help-article-'));
    const visibleCount = localizeHelpArticles("zh").length;
    expect(helpArticles).toHaveLength(visibleCount);
    expect(helpArticles.every(e => e.group === '帮助')).toBe(true);
    expect(helpArticles.map(e => e.href)).toContain('/docs/macos-cannot-open-app');
  });

  it('帮助文章按当前语言建立索引', () => {
    const englishIndex = buildIndex('en');
    const english = englishIndex.find(e => e.id === 'help-article-macos-cannot-open-app');
    expect(english?.title).toMatch(/Mac|macOS/);
    expect(english?.href).toBe('/docs/macos-cannot-open-app');
    expect(englishIndex.find(e => e.id === 'page-docs')?.title).toBe('Help Center');
  });

  it.each(['zh', 'en'] as const)('%s Spotlight 不暴露历史邀请码帮助入口', (locale) => {
    const entries = buildIndex(locale);
    expect(entries.some((entry) => entry.href === '/docs/use-license-key')).toBe(true);
    expect(entries.some((entry) => entry.href === '/docs/redeem-invitation-code')).toBe(false);
  });

  it('锚点条目带 hash 路由', () => {
    const faqAnchor = index.find(e => e.id === 'anchor-faq');
    expect(faqAnchor?.href).toBe('/#faq');
  });
});

describe('searchEntries', () => {
  it('空查询返回空', () => {
    expect(searchEntries('', 'zh')).toEqual([]);
    expect(searchEntries('   ', 'zh')).toEqual([]);
  });

  it('英文产品名前缀命中且排最前', () => {
    const results = searchEntries('omni', 'zh');
    expect(results[0]?.title).toBe('OmniCrawl');
  });

  it('中文子串匹配可用', () => {
    const results = searchEntries('爬虫', 'zh');
    expect(results.some(r => r.title === 'OmniCrawl')).toBe(true);
  });

  it('FAQ 答案文本可被搜到', () => {
    const results = searchEntries('技术支持', 'zh');
    expect(results.some(r => r.group === '帮助')).toBe(true);
  });

  it('用户问题可直达对应帮助文章', () => {
    const results = searchEntries('无法打开', 'zh');
    expect(results.some(r => r.href === '/docs/macos-cannot-open-app')).toBe(true);
  });

  it('彩蛋命令可被发现', () => {
    const results = searchEntries('hug', 'zh');
    const egg = results.find(r => r.group === '彩蛋');
    expect(egg?.href).toBe('/#terminal');
  });

  it('多词项 AND 语义：全部命中才返回', () => {
    const both = searchEntries('爬虫 框架', 'zh');
    expect(both.some(r => r.title === 'OmniCrawl')).toBe(true);
    expect(searchEntries('爬虫 不存在的词xyz', 'zh')).toEqual([]);
  });

  it('大小写不敏感', () => {
    expect(searchEntries('OMNI', 'zh')[0]?.title).toBe('OmniCrawl');
  });

  it('结果数不超过 limit', () => {
    expect(searchEntries('工具', 'zh', 3).length).toBeLessThanOrEqual(3);
  });

  it('小幅拼写错误可被模糊匹配兜底', () => {
    const results = searchEntries('omnicral', 'zh');
    expect(results.some(r => r.title === 'OmniCrawl')).toBe(true);
  });

  it('中文长标题里的一个错字也能被模糊匹配兜底', () => {
    const results = searchEntries('硕土申请', 'zh');
    expect(results.some(r => r.title.includes('硕士申请'))).toBe(true);
  });
});

describe('blogPostsToEntries', () => {
  it('将博客文章转为搜索条目', () => {
    const posts: BlogPostSearchData[] = [
      {
        title: 'React Server Components 深入解析',
        excerpt: '了解 RSC 的工作原理与最佳实践',
        href: '/blog/react-server-components',
        tags: ['React', '前端'],
      },
      {
        title: '我的第一篇博客',
        excerpt: '关于 Meteor Store 的诞生',
        href: '/blog/p/abc123',
        tags: ['随笔'],
      },
    ];

    const entries = blogPostsToEntries(posts);
    expect(entries).toHaveLength(2);
    expect(entries[0].group).toBe('博客');
    expect(entries[0].title).toBe('React Server Components 深入解析');
    expect(entries[0].href).toBe('/blog/react-server-components');
    expect(entries[0].keywords).toContain('react');
    expect(entries[0].keywords).toContain('前端');
    expect(entries[0].keywords).toContain('博客');
    expect(entries[1].href).toBe('/blog/p/abc123');
  });

  it('空数组返回空', () => {
    expect(blogPostsToEntries([])).toEqual([]);
  });
});

describe('searchEntriesWithBlogPosts', () => {
  const blogPosts: BlogPostSearchData[] = [
    { title: 'React Server Components 深入解析', excerpt: '了解 RSC', href: '/blog/rsc', tags: ['React', '前端'] },
    { title: '我的第一篇博客', excerpt: '关于 Meteor Store', href: '/blog/p/abc', tags: ['随笔'] },
  ];

  it('空查询返回空', () => {
    expect(searchEntriesWithBlogPosts('', 'zh', blogPosts)).toEqual([]);
  });

  it('可按标题搜到博客文章', () => {
    const results = searchEntriesWithBlogPosts('React', 'zh', blogPosts);
    expect(results.some(r => r.title === 'React Server Components 深入解析')).toBe(true);
    expect(results.some(r => r.group === '博客')).toBe(true);
  });

  it('可按标签搜到博客文章', () => {
    const results = searchEntriesWithBlogPosts('前端', 'zh', blogPosts);
    expect(results.some(r => r.title === 'React Server Components 深入解析')).toBe(true);
  });

  it('可按摘要内容搜到', () => {
    const results = searchEntriesWithBlogPosts('Meteor Store', 'zh', blogPosts);
    expect(results.some(r => r.title === '我的第一篇博客')).toBe(true);
  });

  it('博客文章与基础索引同时生效', () => {
    const results = searchEntriesWithBlogPosts('omni', 'zh', blogPosts);
    expect(results.some(r => r.title === 'OmniCrawl')).toBe(true);
  });

  it('多词项 AND 语义同样适用', () => {
    expect(searchEntriesWithBlogPosts('React 不存在', 'zh', blogPosts)).toEqual([]);
  });
});

describe('tryQuickMath', () => {
  it('计算加法', () => {
    expect(tryQuickMath('2+3')?.result).toBe('5');
  });

  it('计算乘法', () => {
    expect(tryQuickMath('39 * 12')?.result).toBe('468');
  });

  it('计算除法（保留精度）', () => {
    expect(tryQuickMath('100/3')?.result).toBe('33.3333333333');
  });

  it('纯数字不算', () => {
    expect(tryQuickMath('123')).toBeNull();
  });

  it('纯文字不算', () => {
    expect(tryQuickMath('hello')).toBeNull();
  });

  it('不安全表达式不算', () => {
    expect(tryQuickMath('alert(1)')).toBeNull();
  });

  it('幂运算', () => {
    expect(tryQuickMath('2^10')?.result).toBe('1024');
  });

  it('必须有运算符', () => {
    expect(tryQuickMath('3.14')).toBeNull();
  });
});

describe('levenshtein', () => {
  it('相同字符串距离为 0', () => {
    expect(levenshtein('hello', 'hello')).toBe(0);
  });

  it('单字符替换距离为 1', () => {
    expect(levenshtein('omnicrawl', 'omnicral')).toBe(1);
  });

  it('空字符串距离等于另一字符串长度', () => {
    expect(levenshtein('', 'abc')).toBe(3);
    expect(levenshtein('abc', '')).toBe(3);
  });

  it('两个字符差异', () => {
    expect(levenshtein('kitten', 'sitten')).toBe(1);
    expect(levenshtein('kitten', 'sittin')).toBe(2);
  });
});

describe('getBreadcrumb', () => {
  it('产品条目返回产品面包屑', () => {
    const bc = getBreadcrumb({ group: '产品' } as unknown as SearchEntry);
    expect(bc?.label).toBe('全部产品');
    expect(bc?.href).toBe('/products');
  });

  it('帮助条目返回帮助中心面包屑', () => {
    const bc = getBreadcrumb({ group: '帮助' } as unknown as SearchEntry);
    expect(bc?.label).toBe('帮助中心');
    expect(bc?.href).toBe('/docs');
  });

  it('页面条目面包屑为空', () => {
    const bc = getBreadcrumb({ group: '页面' } as unknown as SearchEntry);
    expect(bc?.label).toBe('');
  });

  it('博客条目返回博客面包屑', () => {
    const bc = getBreadcrumb({ group: '博客' } as unknown as SearchEntry);
    expect(bc?.label).toBe('博客');
    expect(bc?.href).toBe('/blog');
  });
});


describe('公开功能页搜索与本地化', () => {
  it.each([
    ['zh', '每日一新', '/daily'], ['en', 'daily', '/daily'],
    ['zh', '硕士', '/masters'], ['en', 'masters', '/masters'],
    ['zh', '博士', '/phd'], ['en', 'phd', '/phd'],
    ['zh', '学科竞赛', '/competitions'], ['en', 'competition planner', '/competitions'],
    ['zh', '学习路径', '/pathfinder'], ['en', 'learning path', '/pathfinder/plan'],
    ['zh', '学习计划', '/pathfinder/plan'], ['en', 'opportunities', '/pathfinder/opportunities'],
  ] as const)('%s 搜索 %s 可直达 %s', (locale, query, href) => {
    expect(searchEntries(query, locale).map(entry => entry.href)).toContain(href);
  });

  it.each(['zh', 'en'] as const)('%s 日刊栏目沿用导航深链和说明', locale => {
    const daily = getHeaderNavigation(SHOW_PRICING).find(group => group.id === 'daily')!;
    const index = buildIndex(locale);
    for (const link of daily.sections.flatMap(section => section.links)) {
      expect(index.find(entry => entry.href === link.href)).toMatchObject({
        title: link.label[locale], subtitle: link.description?.[locale],
      });
    }
  });

  it.each(['zh', 'en'] as const)('%s 任务词优先打开工具，含博客结果时仍列出所有可运行的应用', locale => {
    const competingPost = { title: 'IELTS 雅思 打字 在线体验', excerpt: '', tags: [], href: '/blog/p/example' };
    const find = (query: string) => searchEntriesWithBlogPosts(query, locale, [competingPost]).map(entry => entry.href);
    expect(find('雅思')[0]).toBe('/study/ielts');
    expect(find('IELTS')[0]).toBe('/study/ielts');
    expect(find('打字')[0]).toBe('/apps/tollow/trial');
    const expected = [...appIds.map(getAppTrialHref), '/apps/ex-memory', '/play/lantern-vale', '/play/meteor-kart-gp'];
    expect(find('在线体验').slice(0, expected.length).sort()).toEqual(expected.sort());
    expect(find('在线体验')).not.toContain('/playground');
  });

  it('私人收藏、账号、后台及草稿页面不进入公共索引，apps 只暴露体验入口', () => {
    for (const locale of ['zh', 'en'] as const) {
      const hrefs = buildIndex(locale).map(entry => entry.href);
      expect(hrefs).not.toContain('/pathfinder/saved');
      expect(hrefs.some(href => /^\/(account|admin)(?:\/|$)/.test(href))).toBe(false);
      expect(hrefs.filter(href => /^\/apps(?:\/|$)/.test(href)).sort()).toEqual([...appIds.map(getAppTrialHref), '/apps/ex-memory'].sort());
      expect(hrefs).not.toContain('/blog/my-posts');
      expect(hrefs).not.toContain('/blog/favorites');
    }
  });

  it('常用中文别称直达页面', () => {
    expect(searchEntries('硕士日历', 'zh')[0]?.href).toBe('/masters');
    expect(searchEntries('竞赛规划表', 'zh')[0]?.href).toBe('/competitions');
    expect(searchEntries('店主信', 'zh')[0]?.href).toBe('/story');
  });

  it('短英文词不会命中 daily / 拼音首字母里的无关片段', () => {
    const titles = searchEntries('每日 AI', 'zh', 10).map(entry => entry.title);
    expect(titles).toContain('每日 AI 圈内大事');
    expect(titles).not.toContain('实习与应届机会');
  });

  it('英文页面标题、说明与面包屑不残留中文界面文案', () => {
    for (const entry of buildIndex('en').filter(entry => entry.group === '页面')) {
      expect(entry.title + (entry.subtitle ?? '')).not.toMatch(/[\u4e00-\u9fff]/);
    }
    expect(getBreadcrumb({ group: '帮助' } as SearchEntry, 'en')?.label).toBe('Help Center');
    expect(getBreadcrumb({ group: '产品' } as SearchEntry, 'en')?.label).toBe('All products');
  });
});
