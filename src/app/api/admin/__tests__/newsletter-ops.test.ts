import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  isAdminSession: vi.fn(),
  rateLimit: vi.fn(),
  isNewsletterConfigured: vi.fn(),
  getNewsletterOverview: vi.fn(),
  lookupNewsletterContact: vi.fn(),
}));

vi.mock('@/lib/auth', () => ({ getSession: mocks.getSession }));
vi.mock('@/lib/admin', () => ({ isAdminSession: mocks.isAdminSession }));
vi.mock('@/lib/rate-limit', () => ({ rateLimit: mocks.rateLimit, getClientIp: () => '127.0.0.1' }));
vi.mock('@/lib/newsletter', () => ({
  isNewsletterConfigured: mocks.isNewsletterConfigured,
  getNewsletterOverview: mocks.getNewsletterOverview,
  lookupNewsletterContact: mocks.lookupNewsletterContact,
}));

import { GET } from '../newsletter/route';

beforeEach(() => {
  vi.clearAllMocks();
  mocks.getSession.mockResolvedValue({ userId: 'admin-1', email: 'admin@example.test', emailVerified: true });
  mocks.isAdminSession.mockReturnValue(true);
  mocks.rateLimit.mockResolvedValue({ limited: false });
  mocks.isNewsletterConfigured.mockReturnValue(true);
});

describe('GET /api/admin/newsletter', () => {
  it('非管理员返回 404 + no-store 且不调用 Resend', async () => {
    mocks.isAdminSession.mockReturnValue(false);
    const res = await GET(new NextRequest('https://www.imagentx.top/api/admin/newsletter'));
    expect(res.status).toBe(404);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(mocks.getNewsletterOverview).not.toHaveBeenCalled();
  });

  it('限流触发返回 429', async () => {
    mocks.rateLimit.mockResolvedValue({ limited: true });
    const res = await GET(new NextRequest('https://www.imagentx.top/api/admin/newsletter'));
    expect(res.status).toBe(429);
    expect(res.headers.get('cache-control')).toBe('no-store');
  });

  it('概览接口仅返回聚合统计并禁缓存', async () => {
    mocks.getNewsletterOverview.mockResolvedValue({
      configured: true, total: 12, subscribed: 10, unsubscribed: 2, hasMore: false, error: null,
    });
    const res = await GET(new NextRequest('https://www.imagentx.top/api/admin/newsletter'));
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toBe('no-store');
    expect(await res.json()).toEqual({
      configured: true, total: 12, subscribed: 10, unsubscribed: 2, hasMore: false, error: null,
    });
  });

  it('单邮箱查询校验格式并处理未配置状态', async () => {
    const badRes = await GET(new NextRequest('https://www.imagentx.top/api/admin/newsletter?email=bad'));
    expect(badRes.status).toBe(400);
    expect(mocks.lookupNewsletterContact).not.toHaveBeenCalled();

    mocks.isNewsletterConfigured.mockReturnValue(false);
    const offRes = await GET(new NextRequest('https://www.imagentx.top/api/admin/newsletter?email=a@b.com'));
    expect(offRes.status).toBe(200);
    expect(await offRes.json()).toEqual({ configured: false, lookup: null });

    mocks.isNewsletterConfigured.mockReturnValue(true);
    mocks.lookupNewsletterContact.mockResolvedValue({
      exists: true, unsubscribed: false, createdAt: '2026-12-20T00:00:00.000Z',
    });
    const okRes = await GET(new NextRequest('https://www.imagentx.top/api/admin/newsletter?email=A@B.COM'));
    expect(okRes.status).toBe(200);
    expect(mocks.lookupNewsletterContact).toHaveBeenCalledWith('a@b.com');
    expect(await okRes.json()).toEqual({
      configured: true,
      lookup: { exists: true, unsubscribed: false, createdAt: '2026-12-20T00:00:00.000Z' },
    });
  });
});
