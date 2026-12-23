import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  isAdminSession: vi.fn(),
  assertMatchingOrigin: vi.fn(),
  rateLimit: vi.fn(),
  logAdminAction: vi.fn(),
  queryAdminAuditLogs: vi.fn(),
  reopenFeedback: vi.fn(),
  resolveFeedback: vi.fn(),
  deleteFeedback: vi.fn(),
}));

vi.mock('@/lib/auth', () => ({ getSession: mocks.getSession }));
vi.mock('@/lib/admin', () => ({ isAdminSession: mocks.isAdminSession }));
vi.mock('@/lib/csrf', () => ({ assertMatchingOrigin: mocks.assertMatchingOrigin }));
vi.mock('@/lib/rate-limit', () => ({ rateLimit: mocks.rateLimit, getClientIp: () => '127.0.0.1' }));
vi.mock('@/lib/admin-audit', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/admin-audit')>()),
  logAdminAction: mocks.logAdminAction,
  queryAdminAuditLogs: mocks.queryAdminAuditLogs,
}));
vi.mock('@/lib/admin-feedback', () => ({
  listFeedback: async () => [],
  reopenFeedback: mocks.reopenFeedback,
  resolveFeedback: mocks.resolveFeedback,
  deleteFeedback: mocks.deleteFeedback,
}));

import { toAuditCsv } from '@/lib/admin-audit';
import { GET as getAuditLogs } from '../audit-logs/route';
import { PATCH as patchFeedback, DELETE as deleteFeedbackRoute } from '../feedback/route';

const adminSession = { userId: 'admin-1', email: 'admin@example.test', emailVerified: true };

beforeEach(() => {
  vi.clearAllMocks();
  mocks.getSession.mockResolvedValue(adminSession);
  mocks.isAdminSession.mockReturnValue(true);
  mocks.assertMatchingOrigin.mockReturnValue(null);
  mocks.rateLimit.mockResolvedValue({ limited: false });
});

describe('审计日志导出与鉴权', () => {
  it('CSV 导出对公式前缀加单引号转义并正确包裹引号', () => {
    const csv = toAuditCsv([
      {
        id: '1',
        adminId: 'a',
        adminEmail: 'admin@example.test',
        action: '=SUM(1,2)',
        targetType: 'post',
        targetId: '+cmd',
        detail: { note: 'a"b' },
        ip: '127.0.0.1',
        createdAt: '2026-12-23T00:00:00Z',
      },
    ]);
    expect(csv).toContain(`"'=SUM(1,2)"`);
    expect(csv).toContain(`"'+cmd"`);
    expect(csv).toContain(`"{""note"":""a\\""b""}"`);
  });

  it('非管理员访问审计日志接口返回 404 且 no-store', async () => {
    mocks.isAdminSession.mockReturnValue(false);
    const res = await getAuditLogs(new NextRequest('https://www.imagentx.top/api/admin/audit-logs?format=csv'));
    expect(res.status).toBe(404);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(mocks.queryAdminAuditLogs).not.toHaveBeenCalled();
  });

  it('管理员导出 CSV 返回正确响应头', async () => {
    mocks.queryAdminAuditLogs.mockResolvedValue({ logs: [], total: 0, page: 1, pageSize: 500 });
    const res = await getAuditLogs(new NextRequest('https://www.imagentx.top/api/admin/audit-logs?format=csv'));
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toContain('text/csv');
    expect(res.headers.get('Cache-Control')).toBe('no-store');
  });
});

describe('反馈重开与删除接口', () => {
  it('支持重新打开已处理反馈并记录审计日志', async () => {
    mocks.reopenFeedback.mockResolvedValue(true);
    const res = await patchFeedback(new NextRequest('https://www.imagentx.top/api/admin/feedback', {
      method: 'PATCH',
      body: JSON.stringify({ id: 'f1', status: 'pending' }),
    }));
    expect(res.status).toBe(200);
    expect(mocks.reopenFeedback).toHaveBeenCalledWith('f1');
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'feedback.reopen',
      targetId: 'f1',
    }));
  });

  it('删除反馈需管理员身份且记录审计日志', async () => {
    mocks.deleteFeedback.mockResolvedValue(true);
    const res = await deleteFeedbackRoute(new NextRequest('https://www.imagentx.top/api/admin/feedback?id=f1', {
      method: 'DELETE',
    }));
    expect(res.status).toBe(200);
    expect(mocks.deleteFeedback).toHaveBeenCalledWith('f1');
    expect(mocks.logAdminAction).toHaveBeenCalledWith(adminSession, expect.objectContaining({
      action: 'feedback.delete',
      targetId: 'f1',
    }));
  });
});
