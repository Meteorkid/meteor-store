import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  session: vi.fn(), limit: vi.fn(), save: vi.fn(), read: vi.fn(),
}));
vi.mock('@/lib/auth', () => ({ getSession: mocks.session }));
vi.mock('@/lib/rate-limit', () => ({ rateLimit: mocks.limit, getClientIp: () => '127.0.0.1' }));
vi.mock('@/lib/admin', () => ({ isAdminSession: (session: { admin?: boolean }) => !!session.admin }));
vi.mock('@/lib/pricing/store', () => ({ loadDashboard: mocks.read }));
vi.mock('@/lib/pricing/admin', async original => ({
  ...await original<typeof import('@/lib/pricing/admin')>(), updatePrice: mocks.save,
}));
import { GET, PATCH } from '../route';
import { PriceError } from '@/lib/pricing/catalog';

const command = { action: 'save', key: 'price:CNY:xnook:lifetime', revision: 'initial', terms: { regular: 1099 } };
function request(data: unknown = command, origin = 'https://www.imagentx.top') {
  return new NextRequest('https://www.imagentx.top/api/admin/pricing', {
    method: 'PATCH', headers: origin ? { origin } : {}, body: JSON.stringify(data),
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  mocks.session.mockResolvedValue({ userId: 'admin', email: 'test@example.invalid', admin: true });
  mocks.limit.mockResolvedValue({ limited: false });
  mocks.read.mockResolvedValue({ entries: [] });
  mocks.save.mockResolvedValue({ revision: crypto.randomUUID(), terms: command.terms });
});

describe('价格管理接口隔离', () => {
  it.each([null, { admin: false }])('未授权用户不能查看或改价 %o', async user => {
    mocks.session.mockResolvedValue(user);
    for (const response of [await GET(), await PATCH(request())]) {
      expect(response.status).toBe(404);
      expect(response.headers.get('cache-control')).toContain('no-store');
    }
    expect(mocks.read).not.toHaveBeenCalled();
    expect(mocks.save).not.toHaveBeenCalled();
  });
  it('拒绝缺失来源、跨域和限流中的请求', async () => {
    for (const origin of ['', 'https://other.invalid']) expect((await PATCH(request(command, origin))).status).toBe(403);
    mocks.limit.mockResolvedValue({ limited: true });
    expect((await PATCH(request())).status).toBe(429);
    expect(mocks.save).not.toHaveBeenCalled();
  });
  it('禁止从请求提供操作人或远端凭据', async () => {
    for (const extra of [{ adminId: 'another' }, { apiKey: 'not-allowed' }, { terms: { regular: -10 } }]) {
      expect((await PATCH(request({ ...command, ...extra }))).status).toBe(400);
    }
    expect(mocks.save).not.toHaveBeenCalled();
  });
  it('仅由服务端会话提供审计身份，写入后不缓存', async () => {
    const res = await PATCH(request());
    expect(res.status).toBe(200);
    expect(res.headers.get('cache-control')).toContain('no-store');
    expect(mocks.save).toHaveBeenCalledWith(command, { adminEmail: 'test@example.invalid', adminId: 'admin', ip: '127.0.0.1' });
    expect((await GET()).status).toBe(200);
  });
  it('反映并发冲突，未知错误不回显凭据或远端响应', async () => {
    mocks.save.mockRejectedValueOnce(new PriceError('conflict', 409)).mockRejectedValueOnce(new Error('private data'));
    expect((await PATCH(request())).status).toBe(409);
    const response = await PATCH(request());
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain('private data');
  });
});
