import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  isAdminSession: vi.fn(),
  assertMatchingOrigin: vi.fn(),
  rateLimit: vi.fn(),
  logAdminAction: vi.fn(),
  deleteBlogImageObject: vi.fn(),
  notifyExpiringPasses: vi.fn(),
  dbSelectResult: [] as unknown[],
  dbUpdateResult: [] as unknown[],
  dbDeleteResult: [] as unknown[],
}));

function makeChain(result: () => unknown[]) {
  const obj: Record<string, unknown> = {};
  for (const method of ['from', 'where', 'leftJoin', 'orderBy', 'limit', 'set', 'returning']) {
    obj[method] = () => (method === 'returning' || method === 'limit' ? Promise.resolve(result()) : obj);
  }
  return obj;
}

vi.mock('@/lib/auth', () => ({ getSession: mocks.getSession }));
vi.mock('@/lib/admin', () => ({ isAdminSession: mocks.isAdminSession, getAdminEmails: () => [] }));
vi.mock('@/lib/csrf', () => ({ assertMatchingOrigin: mocks.assertMatchingOrigin }));
vi.mock('@/lib/rate-limit', () => ({ rateLimit: mocks.rateLimit, getClientIp: () => '127.0.0.1' }));
vi.mock('@/lib/admin-audit', () => ({ logAdminAction: mocks.logAdminAction }));
vi.mock('@/lib/blog-image-storage', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/blog-image-storage')>()),
  deleteBlogImageObject: mocks.deleteBlogImageObject,
}));
vi.mock('@/lib/r2-client', () => ({ readR2Config: () => null, getClient: vi.fn() }));
vi.mock('@/lib/pass-expiry', () => ({ notifyExpiringPasses: mocks.notifyExpiringPasses }));
vi.mock('@/lib/daily/service', () => ({ generateDailyEditions: vi.fn(), freezeDailyReminder: vi.fn() }));
vi.mock('@/lib/daily/site-ai', () => ({ dailyEnglishSiteAiConfig: () => null }));
vi.mock('@/lib/masters/automation', () => ({ syncMastersSources: vi.fn() }));
vi.mock('@/lib/masters/service', () => ({ syncMastersNotices: vi.fn() }));
vi.mock('@/lib/phd/automation', () => ({ syncPhdSources: vi.fn() }));
vi.mock('@/lib/phd/service', () => ({ syncPhdNotices: vi.fn() }));
vi.mock('@/lib/pathfinder/ingestion', () => ({ syncPathfinderSources: vi.fn() }));
vi.mock('@/lib/pathfinder/deadline-reminders', () => ({ notifyPathfinderDeadlines: vi.fn() }));
vi.mock('@/lib/admin-stats', () => ({ getAdminBadgeCounts: vi.fn() }));
vi.mock('@/lib/email', () => ({ sendAdminPendingDigest: vi.fn() }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn(), revalidateTag: vi.fn(), unstable_cache: (fn: unknown) => fn }));
vi.mock('@/lib/db', () => ({
  db: {
    select: () => makeChain(() => mocks.dbSelectResult),
    update: () => makeChain(() => mocks.dbUpdateResult),
    delete: () => makeChain(() => mocks.dbDeleteResult),
  },
}));

import { PATCH as patchTopics, DELETE as deleteTopics } from '../topics/route';
import { DELETE as deleteBlogImages } from '../blog-images/route';
import { POST as postCron } from '../monitoring/cron/route';

const adminSession = { userId: 'admin-1', email: 'admin@example.test', emailVerified: true };

beforeEach(() => {
  vi.clearAllMocks();
  mocks.getSession.mockResolvedValue(adminSession);
  mocks.isAdminSession.mockReturnValue(true);
  mocks.assertMatchingOrigin.mockReturnValue(null);
  mocks.rateLimit.mockResolvedValue({ limited: false });
  mocks.dbSelectResult = [];
  mocks.dbUpdateResult = [];
  mocks.dbDeleteResult = [];
});

describe('话题提议管理接口', () => {
  it('非管理员返回 404 且 no-store', async () => {
    mocks.isAdminSession.mockReturnValue(false);
    const res = await patchTopics(new NextRequest('https://www.imagentx.top/api/admin/topics', {
      method: 'PATCH',
      body: JSON.stringify({ id: 't1', status: 'accepted' }),
    }));
    expect(res.status).toBe(404);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
  });

  it('更新状态和删除均写入审计日志', async () => {
    mocks.dbUpdateResult = [{ id: 't1', title: '选题一' }];
    const okPatch = await patchTopics(new NextRequest('https://www.imagentx.top/api/admin/topics', {
      method: 'PATCH',
      body: JSON.stringify({ id: 't1', status: 'accepted' }),
    }));
    expect(okPatch.status).toBe(200);
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'topic-proposal.set-status.accepted',
      targetId: 't1',
    }));

    mocks.dbDeleteResult = [{ id: 't1', title: '选题一' }];
    const okDelete = await deleteTopics(new NextRequest('https://www.imagentx.top/api/admin/topics?id=t1', {
      method: 'DELETE',
    }));
    expect(okDelete.status).toBe(200);
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'topic-proposal.delete',
      targetId: 't1',
    }));
  });
});

describe('博客图片删除保护与路径校验', () => {
  it('拒绝 blog/ 前缀之外或包含 .. 的路径', async () => {
    const actual = await vi.importActual<typeof import('@/lib/blog-image-storage')>('@/lib/blog-image-storage');
    expect(await actual.deleteBlogImageObject('avatars/u1/a.png')).toBe('failed');
    expect(await actual.deleteBlogImageObject('blog/../secret')).toBe('failed');
  });

  it('被引用图片未传 force 时返回 409', async () => {
    mocks.dbSelectResult = [{
      id: 'img-1',
      objectKey: 'blog/u1/abc.webp',
      sizeBytes: 1024,
      referencedInPosts: true,
      referencedInXhs: false,
    }];
    const res = await deleteBlogImages(new NextRequest('https://www.imagentx.top/api/admin/blog-images?id=img-1', {
      method: 'DELETE',
    }));
    expect(res.status).toBe(409);
    expect(mocks.deleteBlogImageObject).not.toHaveBeenCalled();
  });

  it('未引用孤儿图同步删 R2 并记录审计', async () => {
    mocks.dbSelectResult = [{
      id: 'img-2',
      objectKey: 'blog/u1/def.webp',
      sizeBytes: 2048,
      referencedInPosts: false,
      referencedInXhs: false,
    }];
    mocks.deleteBlogImageObject.mockResolvedValue('deleted');
    const res = await deleteBlogImages(new NextRequest('https://www.imagentx.top/api/admin/blog-images?id=img-2', {
      method: 'DELETE',
    }));
    expect(res.status).toBe(200);
    expect(mocks.deleteBlogImageObject).toHaveBeenCalledWith('blog/u1/def.webp');
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'blog-image.delete',
      targetId: 'img-2',
    }));
  });
});

describe('监控定时任务手动补跑接口', () => {
  it('非管理员返回 404 且拒绝未知任务 ID', async () => {
    mocks.isAdminSession.mockReturnValue(false);
    const denied = await postCron(new NextRequest('https://www.imagentx.top/api/admin/monitoring/cron', {
      method: 'POST',
      body: JSON.stringify({ jobId: 'pass-expiry' }),
    }));
    expect(denied.status).toBe(404);

    mocks.isAdminSession.mockReturnValue(true);
    const bad = await postCron(new NextRequest('https://www.imagentx.top/api/admin/monitoring/cron', {
      method: 'POST',
      body: JSON.stringify({ jobId: 'pathfinder-digest' }),
    }));
    expect(bad.status).toBe(400);
  });

  it('白名单任务执行并记录审计摘要', async () => {
    mocks.notifyExpiringPasses.mockResolvedValue({ sent: 0, skipped: 0 });
    const res = await postCron(new NextRequest('https://www.imagentx.top/api/admin/monitoring/cron', {
      method: 'POST',
      body: JSON.stringify({ jobId: 'pass-expiry' }),
    }));
    expect(res.status).toBe(200);
    expect(mocks.notifyExpiringPasses).toHaveBeenCalledOnce();
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'monitoring.cron-run',
      targetId: 'pass-expiry',
    }));
  });
});
