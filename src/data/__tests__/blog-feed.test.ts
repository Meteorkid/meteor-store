import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const getPublishedUserPosts = vi.fn();

vi.mock('@/lib/posts', () => ({
  getPublishedUserPosts: () => getPublishedUserPosts(),
}));

// 文件文章固定成两篇，测试只关心合并行为
vi.mock('../blog', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../blog')>();
  const mockPosts = [
    {
      slug: 'file-new',
      title: '文件文章（新）',
      excerpt: '摘要',
      content: '正文',
      date: '2026-05-01',
      section: 'debate',
      sections: ['debate'],
      readingTime: 2,
      tags: ['法律', 'AI'],
      draft: false,
    },
    {
      slug: 'file-old',
      title: '文件文章（旧）',
      excerpt: '摘要',
      content: '正文',
      date: '2026-01-01',
      section: 'tech',
      sections: ['tech'],
      readingTime: 3,
      tags: ['AI'],
      draft: false,
    },
  ];
  return {
    ...actual,
    blogPosts: mockPosts,
    getBlogPosts: () => mockPosts,
  };
});

const { getFeedPosts, getFeedTags, getSectionCounts, getFeedPostsByTag, findFeedTag } = await import(
  '../blog-feed'
);

function userPost(over: Partial<Record<string, unknown>> = {}) {
  return {
    id: 'AbC123',
    authorId: 'U1',
    authorName: '张三',
    title: '一篇投稿',
    excerpt: '摘要',
    content: '正文内容',
    sectionId: 'debate',
    sections: ['debate'],
    status: 'published',
    reviewNote: null,
    tags: ['法律'],
    publishedAt: '2026-03-15T08:00:00.000Z',
    createdAt: '2026-03-01T08:00:00.000Z',
    updatedAt: '2026-03-15T08:00:00.000Z',
    ...over,
  };
}

beforeEach(() => {
  getPublishedUserPosts.mockReset();
  getPublishedUserPosts.mockResolvedValue([]);
});

describe('getFeedPosts', () => {
  it('把投稿混进文件文章，整体按日期倒序', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost()]);
    const posts = await getFeedPosts('zh');
    expect(posts.map((p) => p.slug)).toEqual(['file-new', 'AbC123', 'file-old']);
  });

  it('两种来源的地址规则不同', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost()]);
    const posts = await getFeedPosts('zh');
    expect(posts.find((p) => p.slug === 'AbC123')!.href).toBe('/blog/p/AbC123');
    expect(posts.find((p) => p.slug === 'file-new')!.href).toBe('/blog/file-new');
  });

  it('投稿带作者名，站主的文章没有', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost()]);
    const posts = await getFeedPosts('zh');
    expect(posts.find((p) => p.slug === 'AbC123')!.author).toBe('张三');
    expect(posts.find((p) => p.slug === 'file-new')!.author).toBeNull();
  });

  it('publishedAt 的时间戳被截成日期，排序才不会被时分秒干扰', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost()]);
    const posts = await getFeedPosts('zh');
    expect(posts.find((p) => p.slug === 'AbC123')!.date).toBe('2026-03-15');
  });

  it('数据库读失败时降级为只有文件文章，而不是整个博客 500', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    getPublishedUserPosts.mockRejectedValue(new Error('connection refused'));

    const posts = await getFeedPosts('zh');
    expect(posts.map((p) => p.slug)).toEqual(['file-new', 'file-old']);
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('构建期数据库读失败直接失败，不生成空 feed/sitemap', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const previousPhase = process.env.NEXT_PHASE;
    process.env.NEXT_PHASE = 'phase-production-build';
    getPublishedUserPosts.mockRejectedValue(new Error('connection refused'));

    try {
      await expect(getFeedPosts('zh')).rejects.toThrow('构建期无法读取博客投稿');
    } finally {
      if (previousPhase === undefined) delete process.env.NEXT_PHASE;
      else process.env.NEXT_PHASE = previousPhase;
      spy.mockRestore();
    }
  });

  it('CI 显式 ALLOW_EMPTY_BLOG_FEED_BUILD 时构建期允许降级', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const previousPhase = process.env.NEXT_PHASE;
    const previousAllow = process.env.ALLOW_EMPTY_BLOG_FEED_BUILD;
    process.env.NEXT_PHASE = 'phase-production-build';
    process.env.ALLOW_EMPTY_BLOG_FEED_BUILD = '1';
    getPublishedUserPosts.mockRejectedValue(new Error('connection refused'));

    try {
      const posts = await getFeedPosts('zh');
      expect(posts.map((p) => p.slug)).toEqual(['file-new', 'file-old']);
    } finally {
      if (previousPhase === undefined) delete process.env.NEXT_PHASE;
      else process.env.NEXT_PHASE = previousPhase;
      if (previousAllow === undefined) delete process.env.ALLOW_EMPTY_BLOG_FEED_BUILD;
      else process.env.ALLOW_EMPTY_BLOG_FEED_BUILD = previousAllow;
      spy.mockRestore();
    }
  });
});

describe('getFeedTags', () => {
  it('两条来源的标签计数相加', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost()]);
    const tags = await getFeedTags('zh');
    // 法律：文件 1 + 投稿 1；AI：文件 2。同数时按中文排序，汉字在拉丁字母前
    expect(tags.map((t) => [t.label, t.count])).toEqual([
      ['法律', 2],
      ['AI', 2],
    ]);
  });

  it('按数量降序，同数按中文排序', async () => {
    getPublishedUserPosts.mockResolvedValue([
      userPost({ id: 'p1', tags: ['法律'] }),
      userPost({ id: 'p2', tags: ['法律'] }),
    ]);
    const tags = await getFeedTags('zh');
    expect(tags[0]).toMatchObject({ label: '法律', count: 3 });
  });

  it('大小写不同视为同一个标签', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost({ tags: ['ai'] })]);
    const tags = await getFeedTags('zh');
    expect(tags.filter((t) => t.key === 'ai')).toHaveLength(1);
    expect(tags.find((t) => t.key === 'ai')!.count).toBe(3);
  });

  it('数据库挂掉时标签仍然可用', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    getPublishedUserPosts.mockRejectedValue(new Error('down'));
    const tags = await getFeedTags('zh');
    // 只剩文件文章：AI 出现 2 次、法律 1 次
    expect(tags.map((t) => [t.label, t.count])).toEqual([
      ['AI', 2],
      ['法律', 1],
    ]);
    spy.mockRestore();
  });
});

describe('getSectionCounts', () => {
  it('投稿计入所属分区', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost()]);
    expect(await getSectionCounts('zh')).toMatchObject({ debate: 2, tech: 1 });
  });

  it('跨区文章计入它所属的每个分区', async () => {
    getPublishedUserPosts.mockResolvedValue([
      userPost({ sectionId: 'tech', sections: ['tech', 'debate'] }),
    ]);
    expect(await getSectionCounts('zh')).toMatchObject({ debate: 2, tech: 2 });
  });
});

describe('getFeedPostsByTag / findFeedTag', () => {
  it('按标签取文章，跨来源', async () => {
    getPublishedUserPosts.mockResolvedValue([userPost()]);
    const posts = await getFeedPostsByTag('zh', '法律');
    expect(posts.map((p) => p.slug).sort()).toEqual(['AbC123', 'file-new']);
  });

  it('标签匹配忽略大小写与首尾空格', async () => {
    expect(await findFeedTag('zh', '  ai  ')).toMatchObject({ label: 'AI' });
    expect(await findFeedTag('zh', '不存在的标签')).toBeUndefined();
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});
