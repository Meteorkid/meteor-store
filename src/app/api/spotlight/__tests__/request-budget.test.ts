import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const mocks = vi.hoisted(() => ({ feed: vi.fn(), limit: vi.fn(), session: vi.fn(), bodyMatches: vi.fn() }));
vi.mock('@/data/blog-feed', () => ({ getFeedPosts: mocks.feed }));
vi.mock('@/lib/rate-limit', () => ({ getClientIp: () => '203.0.113.8', rateLimit: mocks.limit }));
vi.mock('@/lib/auth', () => ({ getSession: mocks.session }));
vi.mock('@/lib/posts', () => ({ getPublishedPostContentMatchIds: mocks.bodyMatches }));
vi.mock('next/cache', () => ({
  unstable_cache: (callback: (...args: unknown[]) => unknown) => callback,
}));
import { GET as search } from '../search/route';
import { GET as legacySearch } from '../sb3/search/route';

afterEach(() => vi.unstubAllEnvs());

beforeEach(() => {
  vi.clearAllMocks();
  mocks.feed.mockResolvedValue([]);
  mocks.limit.mockResolvedValue({ limited: false });
  mocks.session.mockResolvedValue(null);
  mocks.bodyMatches.mockResolvedValue([]);
});

describe.each([['search', search], ['sb3/search', legacySearch]] as const)('%s 查询预算', (_, handler) => {
  const request = (query: string) => new NextRequest(`https://example.test/api/spotlight/search?q=${encodeURIComponent(query)}&locale=en`);

  it('超长输入在读取博客或执行搜索前明确拒绝', async () => {
    const response = await handler(request('a'.repeat(161)));
    expect(response.status).toBe(400);
    expect(mocks.feed).not.toHaveBeenCalled();
  });

  it('两个入口共享IP预算，超额不读取博客', async () => {
    mocks.limit.mockResolvedValue({ limited: true });
    const response = await handler(request('xisland'));
    expect(response.status).toBe(429);
    expect(mocks.feed).not.toHaveBeenCalled();
    expect(mocks.limit).toHaveBeenCalledWith('spotlight:ip:203.0.113.8', 60, 60_000, { fallback: 'memory' });
  });

  it('普通查询仍保留英文结果结构', async () => {
    const response = await handler(request('xisland'));
    expect(response.status).toBe(200);
    const result = await response.json();
    expect(result.results.some((item: { href: string }) => item.href.includes('/products/xisland'))).toBe(true);
    expect(mocks.feed).toHaveBeenCalledWith('en');
  });
});

describe('search 正文与 TV 权限', () => {
  const request = (query: string) => new NextRequest(`https://example.test/api/spotlight/search?q=${encodeURIComponent(query)}&locale=zh`);

  it('博客正文命中，但响应里不携带正文', async () => {
    mocks.feed.mockResolvedValue([{
      title: '一篇测试文章', excerpt: '摘要里没有这个词', href: '/blog/p/abc', tags: ['测试'],
    }]);
    mocks.bodyMatches.mockResolvedValue(['abc']);

    const response = await search(request('unique-body-token'));
    const result = await response.json();
    expect(result.results.some((item: { href: string }) => item.href === '/blog/p/abc')).toBe(true);
    expect(result.results.every((item: Record<string, unknown>) => !('bodyText' in item))).toBe(true);
  });

  it('搜索结果只下发面板字段，不泄露服务端打分词', async () => {
    mocks.feed.mockResolvedValue([{
      title: '一篇测试文章', excerpt: '摘要', href: '/blog/p/abc', tags: ['测试'],
    }]);
    const response = await search(request('测试'));
    const result = await response.json();
    const allowed = new Set(['id', 'title', 'subtitle', 'logo', 'group', 'href']);

    for (const item of result.results) {
      expect(Object.keys(item).every(key => allowed.has(key))).toBe(true);
      expect(item).not.toHaveProperty('keywords');
      expect(item).not.toHaveProperty('initials');
      expect(item).not.toHaveProperty('fullPinyin');
      expect(item).not.toHaveProperty('subtitleInitials');
      expect(item).not.toHaveProperty('subtitleFullPinyin');
      expect(item).not.toHaveProperty('directQueries');
      expect(item).not.toHaveProperty('date');
    }
  });

  it('普通登录用户搜不到 TV 片库', async () => {
    mocks.session.mockResolvedValue({
      email: 'reader@example.com', emailVerified: true, hasTvMembership: false,
    });
    const response = await search(request('大都会'));
    const result = await response.json();
    expect(result.results.some((item: { group: string }) => item.group === '影视')).toBe(false);
  });

  it('未登录用户连 Meteor TV 页面入口也搜不到', async () => {
    mocks.session.mockResolvedValue(null);
    const response = await search(request('tv'));
    const result = await response.json();
    expect(result.results.some((item: { href: string }) => item.href === '/tv')).toBe(false);
  });

  it('电视专用账号能搜到页面入口和单片', async () => {
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    mocks.session.mockResolvedValue({
      email: 'tv@example.com', emailVerified: true, hasTvMembership: true,
    });
    const response = await search(request('tv'));
    const result = await response.json();
    expect(result.results.some((item: { href: string }) => item.href === '/tv')).toBe(true);
  });

  it('分组过滤不扫博客正文，避免无谓的全表查询', async () => {
    const response = await search(request('tv:大都会'));
    expect(response.status).toBe(200);
    expect(mocks.bodyMatches).not.toHaveBeenCalled();
  });

  it('电视专用账号能搜到单片，并带 TV 搜索直达链接', async () => {
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    mocks.session.mockResolvedValue({
      email: 'tv@example.com', emailVerified: true, hasTvMembership: true,
    });
    const response = await search(request('大都会'));
    const result = await response.json();
    const film = result.results.find((item: { group: string }) => item.group === '影视');
    expect(film?.title).toContain('大都会');
    expect(film?.href).toMatch(/^\/tv\?tab=search&film=[A-Za-z0-9_-]+$/);
    expect(film?.href).not.toContain('大都会');
  });
});
