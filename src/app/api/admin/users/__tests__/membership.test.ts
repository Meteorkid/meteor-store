import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  session: vi.fn(), admin: vi.fn(), reserved: vi.fn(), hash: vi.fn(), rateLimit: vi.fn(), audit: vi.fn(),
  insert: vi.fn(), values: vi.fn(), onConflictDoNothing: vi.fn(), insertReturning: vi.fn(),
  update: vi.fn(), set: vi.fn(), where: vi.fn(), updateReturning: vi.fn(), getUserEmail: vi.fn(), pass: vi.fn(),
}));

vi.mock('@/lib/auth', () => ({ getSession: mocks.session }));
vi.mock('@/lib/admin', () => ({ isAdminSession: mocks.admin, isAdminEmail: mocks.reserved }));
vi.mock('@/lib/admin-audit', () => ({ logAdminAction: mocks.audit }));
vi.mock('@/lib/admin-users', () => ({ getUserEmailById: mocks.getUserEmail }));
vi.mock('@/lib/admin-pass-gifts', () => ({ grantAdminPass: mocks.pass }));
vi.mock('@/lib/rate-limit', () => ({ getClientIp: () => '127.0.0.1', rateLimit: mocks.rateLimit }));
vi.mock('@/lib/db', () => ({ db: { insert: mocks.insert, update: mocks.update } }));
vi.mock('bcryptjs', () => ({ hash: mocks.hash }));

import { POST } from '../route';

const actor = { userId: 'admin', email: 'admin@example.test', emailVerified: true };
const recipient = { id: 'recipient', email: 'friend@example.test' };
const create = { action: 'create-user', email: ' Friend@Example.Test ', name: ' 好友 ', password: 'Test-password-123' };
const gift = { action: 'grant-membership', userId: recipient.id, requestId: 'bd90cc2f-4eb6-4efb-9650-935b734c349a' };

function send(body: unknown, headers: Record<string, string> = {}) {
  return POST(new NextRequest('https://www.imagentx.top/api/admin/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Admin-User': actor.userId, ...headers },
    body: JSON.stringify(body),
  }));
}

beforeEach(() => {
  vi.resetAllMocks();
  mocks.session.mockResolvedValue(actor);
  mocks.admin.mockReturnValue(true);
  mocks.reserved.mockReturnValue(false);
  mocks.hash.mockResolvedValue('bcrypt-hash');
  mocks.rateLimit.mockResolvedValue({ limited: false });
  mocks.insert.mockReturnValue({ values: mocks.values });
  mocks.values.mockReturnValue({ onConflictDoNothing: mocks.onConflictDoNothing });
  mocks.onConflictDoNothing.mockReturnValue({ returning: mocks.insertReturning });
  mocks.insertReturning.mockResolvedValue([recipient]);
  mocks.update.mockReturnValue({ set: mocks.set });
  mocks.set.mockReturnValue({ where: mocks.where });
  mocks.where.mockReturnValue({ returning: mocks.updateReturning });
  mocks.updateReturning.mockResolvedValue([{ email: recipient.email }]);
  mocks.getUserEmail.mockResolvedValue(recipient.email);
  mocks.pass.mockResolvedValue({ status: 'created', email: recipient.email });
});

describe('后台建账号与赠送会员', () => {
  it('拒绝普通账号、跨站请求和已切换身份的标签页', async () => {
    mocks.admin.mockReturnValueOnce(false);
    const forbidden = await send(create);
    expect(forbidden.status).toBe(404);
    expect(forbidden.headers.get('cache-control')).toBe('no-store');
    expect((await send(create, { Origin: 'https://other.example.test' })).status).toBe(403);
    expect((await send(create, { 'X-Admin-User': 'previous-admin' })).status).toBe(409);
    expect(mocks.insert).not.toHaveBeenCalled();
    expect(mocks.pass).not.toHaveBeenCalled();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it('限制写入频率', async () => {
    mocks.rateLimit.mockResolvedValueOnce({ limited: true });
    expect((await send(create)).status).toBe(429);
    expect(mocks.hash).not.toHaveBeenCalled();
  });

  it('创建待验证的普通账号，响应与审计都不暴露密码', async () => {
    const response = await send(create);
    expect(response.status).toBe(201);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toEqual({ success: true, userId: recipient.id, email: recipient.email });
    expect(mocks.hash).toHaveBeenCalledWith(create.password, 12);
    expect(mocks.values).toHaveBeenCalledWith(expect.objectContaining({
      email: recipient.email, name: '好友', emailVerified: false, passwordHash: 'bcrypt-hash',
    }));
    expect(mocks.audit).toHaveBeenCalledWith(actor, {
      action: 'user.create', targetType: 'user', targetId: recipient.id, detail: { email: recipient.email }, ip: '127.0.0.1',
    });
  });

  it('拒绝覆盖已有邮箱、注册保留管理员邮箱及截断超长 UTF-8 密码', async () => {
    mocks.insertReturning.mockResolvedValueOnce([]);
    expect((await send(create)).status).toBe(409);
    mocks.reserved.mockReturnValueOnce(true);
    expect((await send(create)).status).toBe(403);
    expect((await send({ ...create, password: '密'.repeat(25) })).status).toBe(400);
    expect(mocks.hash).toHaveBeenCalledOnce();
    expect(mocks.audit).not.toHaveBeenCalled();
  });

  it.each(['monthly', 'annual', 'lifetime'])('转交 Pass %s 档位，重复请求不重复审计', async (planId) => {
    const response = await send({ ...gift, planId });
    expect(await response.json()).toEqual({ success: true, alreadyGranted: false });
    expect(mocks.pass).toHaveBeenCalledWith({ userId: recipient.id, planId, requestId: gift.requestId });
    mocks.pass.mockResolvedValueOnce({ status: 'existing', email: recipient.email });
    expect(await (await send({ ...gift, planId })).json()).toEqual({ success: true, alreadyGranted: true });
    expect(mocks.audit).toHaveBeenCalledOnce();
    expect(mocks.update).not.toHaveBeenCalled();
  });

  it('TV 授权只更新 TV 会员字段，重复开通与账号缺失分别返回', async () => {
    expect(await (await send({ ...gift, planId: 'tv' })).json()).toEqual({ success: true, alreadyGranted: false });
    expect(mocks.set).toHaveBeenCalledWith({ tvMembershipGrantedAt: expect.any(String) });
    mocks.updateReturning.mockResolvedValue([]);
    expect(await (await send({ ...gift, planId: 'tv' })).json()).toEqual({ success: true, alreadyGranted: true });
    mocks.getUserEmail.mockResolvedValueOnce(null);
    expect((await send({ ...gift, planId: 'tv' })).status).toBe(404);
    expect(mocks.pass).not.toHaveBeenCalled();
    expect(mocks.audit).toHaveBeenCalledOnce();
  });
});
