import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  isAdminSession: vi.fn(),
  assertMatchingOrigin: vi.fn(),
  rateLimit: vi.fn(),
  logAdminAction: vi.fn(),
  revalidatePublishedPaths: vi.fn(),
  adminSetPostStatus: vi.fn(),
  adminMovePostSection: vi.fn(),
  adminDeletePost: vi.fn(),
  getUserEmailById: vi.fn(),
  revokeTvMembership: vi.fn(),
  revokeGiftPass: vi.fn(),
  revokeUserToken: vi.fn(),
  getUserResetContext: vi.fn(),
  isEmailDeliveryConfigured: vi.fn(),
  createPasswordResetToken: vi.fn(),
  sendPasswordReset: vi.fn(),
  setUserDisabled: vi.fn(),
  isAdminEmail: vi.fn<(email: string) => boolean>(() => false),
}));

vi.mock('@/lib/auth', () => ({ getSession: mocks.getSession }));
vi.mock('@/lib/admin', () => ({ isAdminSession: mocks.isAdminSession, isAdminEmail: (email: string) => mocks.isAdminEmail(email) }));
vi.mock('@/lib/csrf', () => ({ assertMatchingOrigin: mocks.assertMatchingOrigin }));
vi.mock('@/lib/rate-limit', () => ({ rateLimit: mocks.rateLimit, getClientIp: () => '127.0.0.1' }));
vi.mock('@/lib/admin-audit', () => ({ logAdminAction: mocks.logAdminAction }));
vi.mock('@/lib/revalidate', () => ({ revalidatePublishedPaths: mocks.revalidatePublishedPaths }));
vi.mock('@/lib/posts', () => ({
  adminSetPostStatus: mocks.adminSetPostStatus,
  adminMovePostSection: mocks.adminMovePostSection,
  adminDeletePost: mocks.adminDeletePost,
}));
vi.mock('@/lib/admin-stats', () => ({ getAllPosts: async () => [] }));
vi.mock('@/lib/admin-users', () => ({
  getAdminRoster: vi.fn(),
  getAdminUserDetail: vi.fn(),
  getUserEmailById: mocks.getUserEmailById,
  getUserResetContext: mocks.getUserResetContext,
  listAdminUsers: vi.fn(),
  resetUserMfa: vi.fn(),
  revokeGiftPass: mocks.revokeGiftPass,
  revokeTvMembership: mocks.revokeTvMembership,
  revokeUserSessions: vi.fn(),
  revokeUserToken: mocks.revokeUserToken,
  setUserDisabled: mocks.setUserDisabled,
  setUserEmailVerified: vi.fn(),
}));
vi.mock('@/lib/admin-pass-gifts', () => ({ grantAdminPass: vi.fn() }));
vi.mock('@/lib/email', () => ({
  isEmailDeliveryConfigured: mocks.isEmailDeliveryConfigured,
  sendPasswordReset: mocks.sendPasswordReset,
}));
vi.mock('@/lib/password-reset', () => ({
  createPasswordResetToken: mocks.createPasswordResetToken,
}));

import { PATCH as patchPosts, DELETE as deletePosts } from '../posts/route';
import { PATCH as patchUsers } from '../users/route';

const adminSession = { userId: 'admin-1', email: 'admin@example.test', emailVerified: true };

beforeEach(() => {
  vi.clearAllMocks();
  mocks.getSession.mockResolvedValue(adminSession);
  mocks.isAdminSession.mockReturnValue(true);
  mocks.assertMatchingOrigin.mockReturnValue(null);
  mocks.rateLimit.mockResolvedValue({ limited: false });
});

describe('后台文章直操接口', () => {
  it('非管理员返回 404 且不写库', async () => {
    mocks.isAdminSession.mockReturnValue(false);
    const req = new NextRequest('https://www.imagentx.top/api/admin/posts', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-status', postId: 'p1', status: 'draft' }),
    });
    const res = await patchPosts(req);
    expect(res.status).toBe(404);
    expect(mocks.adminSetPostStatus).not.toHaveBeenCalled();
  });

  it('驳回文章必须填写理由', async () => {
    const req = new NextRequest('https://www.imagentx.top/api/admin/posts', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-status', postId: 'p1', status: 'rejected', note: '   ' }),
    });
    const res = await patchPosts(req);
    expect(res.status).toBe(400);
    expect(mocks.adminSetPostStatus).not.toHaveBeenCalled();
  });

  it('下架已发布文章触发缓存失效和审计日志', async () => {
    mocks.adminSetPostStatus.mockResolvedValue({ ok: true, previousStatus: 'published', wasPublished: true });
    const req = new NextRequest('https://www.imagentx.top/api/admin/posts', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-status', postId: 'p1', status: 'draft' }),
    });
    const res = await patchPosts(req);
    expect(res.status).toBe(200);
    expect(mocks.revalidatePublishedPaths).toHaveBeenCalledOnce();
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'post.set-status.draft',
      targetType: 'post',
      targetId: 'p1',
    }));
  });

  it('删除文章在已发布时刷新缓存并记录审计', async () => {
    mocks.adminDeletePost.mockResolvedValue({ ok: true, wasPublished: true, title: '测试文章' });
    const req = new NextRequest('https://www.imagentx.top/api/admin/posts?id=p1', { method: 'DELETE' });
    const res = await deletePosts(req);
    expect(res.status).toBe(200);
    expect(mocks.revalidatePublishedPaths).toHaveBeenCalledOnce();
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'post.delete',
      targetId: 'p1',
    }));
  });

  it('切换不存在的分区被拒绝', async () => {
    const req = new NextRequest('https://www.imagentx.top/api/admin/posts', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-section', postId: 'p1', sectionId: 'not-a-section' }),
    });
    const res = await patchPosts(req);
    expect(res.status).toBe(400);
    expect(mocks.adminMovePostSection).not.toHaveBeenCalled();
  });
});

describe('后台账号权限闭环接口', () => {
  beforeEach(() => {
    mocks.getUserEmailById.mockResolvedValue('user@example.test');
    mocks.isAdminEmail.mockReturnValue(false);
  });

  it('撤销 TV 会员写审计日志', async () => {
    mocks.revokeTvMembership.mockResolvedValue(true);
    const req = new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'revoke-tv-membership', userId: 'u1' }),
    });
    const res = await patchUsers(req);
    expect(res.status).toBe(200);
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'user.revoke-tv-membership',
      targetId: 'u1',
    }));
  });

  it('撤销管理员赠送 Pass 写订单审计日志', async () => {
    mocks.revokeGiftPass.mockResolvedValue(true);
    const req = new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'revoke-gift-pass', userId: 'u1', orderId: 'gift-1' }),
    });
    const res = await patchUsers(req);
    expect(res.status).toBe(200);
    expect(mocks.revokeGiftPass).toHaveBeenCalledWith('u1', 'gift-1');
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'user.revoke-gift-pass',
      targetType: 'order',
      targetId: 'gift-1',
    }));
  });

  it('吊销 PAT 记录令牌前缀而不落明文', async () => {
    mocks.revokeUserToken.mockResolvedValue('ms_pat_ab');
    const req = new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'revoke-token', userId: 'u1', tokenId: 't1' }),
    });
    const res = await patchUsers(req);
    expect(res.status).toBe(200);
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'user.revoke-token',
      detail: { email: 'user@example.test', tokenId: 't1', tokenPrefix: 'ms_pat_ab' },
    }));
  });

  it('发送重置密码邮件仅对已验证邮箱生效', async () => {
    mocks.isEmailDeliveryConfigured.mockReturnValue(true);
    mocks.getUserResetContext.mockResolvedValue({
      id: 'u1', email: 'user@example.test', emailVerified: false, tokenVersion: 1,
    });
    const req = new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'send-password-reset', userId: 'u1', locale: 'zh' }),
    });
    const res = await patchUsers(req);
    expect(res.status).toBe(409);
    expect(mocks.sendPasswordReset).not.toHaveBeenCalled();

    mocks.getUserResetContext.mockResolvedValue({
      id: 'u1', email: 'user@example.test', emailVerified: true, tokenVersion: 2,
    });
    mocks.createPasswordResetToken.mockResolvedValue('tok-1');
    const okRes = await patchUsers(new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'send-password-reset', userId: 'u1', locale: 'zh' }),
    }));
    expect(okRes.status).toBe(200);
    expect(mocks.sendPasswordReset).toHaveBeenCalledWith({
      email: 'user@example.test',
      token: 'tok-1',
      locale: 'zh',
    });
  });

  it('封禁账号拒绝自己与管理员，并拒绝对已封禁账号发重置邮件', async () => {
    mocks.isEmailDeliveryConfigured.mockReturnValue(true);
    mocks.getUserResetContext.mockResolvedValue({
      id: 'u1', email: 'user@example.test', emailVerified: true, disabledAt: '2026-12-23T00:00:00.000Z', tokenVersion: 2,
    });
    const resetRes = await patchUsers(new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'send-password-reset', userId: 'u1', locale: 'zh' }),
    }));
    expect(resetRes.status).toBe(409);
    expect(mocks.sendPasswordReset).not.toHaveBeenCalled();

    const selfRes = await patchUsers(new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-disabled', userId: 'admin-1', disabled: true }),
    }));
    expect(selfRes.status).toBe(400);
    expect(mocks.setUserDisabled).not.toHaveBeenCalled();

    mocks.isAdminEmail.mockReturnValue(true);
    const adminRes = await patchUsers(new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-disabled', userId: 'admin-2', disabled: true }),
    }));
    expect(adminRes.status).toBe(400);
    expect(mocks.setUserDisabled).not.toHaveBeenCalled();

    mocks.isAdminEmail.mockReturnValue(false);
    mocks.isAdminSession.mockReturnValue(false);
    const forbiddenRes = await patchUsers(new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-disabled', userId: 'u1', disabled: true }),
    }));
    expect(forbiddenRes.status).toBe(404);
    expect(forbiddenRes.headers.get('cache-control')).toBe('no-store');
    expect(mocks.setUserDisabled).not.toHaveBeenCalled();
  });

  it('封禁与解封普通账号写审计日志并返回最新 tokenVersion', async () => {
    mocks.setUserDisabled.mockResolvedValueOnce({
      changed: true,
      disabledAt: '2026-12-23T13:00:00.000Z',
      tokenVersion: 4,
    });
    const disableRes = await patchUsers(new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-disabled', userId: 'u1', disabled: true }),
    }));
    expect(disableRes.status).toBe(200);
    expect(await disableRes.json()).toEqual({
      success: true,
      disabledAt: '2026-12-23T13:00:00.000Z',
      tokenVersion: 4,
    });
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'user.disable',
      targetType: 'user',
      targetId: 'u1',
      detail: expect.objectContaining({ sessionsRevoked: true, tokenVersion: 4 }),
    }));

    mocks.setUserDisabled.mockResolvedValueOnce({
      changed: true,
      disabledAt: null,
      tokenVersion: 4,
    });
    const enableRes = await patchUsers(new NextRequest('https://www.imagentx.top/api/admin/users', {
      method: 'PATCH',
      body: JSON.stringify({ action: 'set-disabled', userId: 'u1', disabled: false }),
    }));
    expect(enableRes.status).toBe(200);
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'user.enable',
      targetType: 'user',
      targetId: 'u1',
    }));
  });
});
