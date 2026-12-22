import { randomBytes, randomUUID } from 'node:crypto';
import { NextRequest } from 'next/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST as staff } from '@/app/api/admin/creem-refunds/route';
import { POST as buyer } from '@/app/api/refund/creem/route';

const state = vi.hoisted(() => ({ admin: false, limited: false, create: vi.fn(), respond: vi.fn(), audit: vi.fn() }));
vi.mock('@/lib/auth', () => ({ getSession: async () => state.admin ? { userId: 'admin', email: 'admin@example.invalid', emailVerified: true } : null }));
vi.mock('@/lib/admin-audit', () => ({ logAdminAction: state.audit }));
vi.mock('@/lib/rate-limit', () => ({ getClientIp: () => '127.0.0.1', rateLimit: async () => ({ limited: state.limited }) }));
vi.mock('../service', async original => ({
  ...await original<typeof import('../service')>(), manageMistakeRefund: state.create, answerMistakeRefund: state.respond,
}));

const orderId = randomUUID();
const quoteId = randomUUID();
const token = randomBytes(32).toString('hex');
function request(data: unknown, origin = 'https://www.imagentx.top') {
  return new NextRequest('https://www.imagentx.top/api/refund/creem', {
    method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  });
}
const offer = { action: 'offer', requestedAt: new Date().toISOString(), reason: 'mistake', orderId, paid: '4.99', currency: 'USD', fee: '0.59',
  billReference: 'txn_fixture', eligibleOverseas: true, verifiedFee: true, voluntaryOnly: true };

describe('Creem 误购办理入口', () => {
  beforeEach(() => {
    state.admin = false;
    state.limited = false;
    vi.clearAllMocks();
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.invalid');
  });
  afterEach(() => vi.unstubAllEnvs());
  it('管理员权限、同源与限流缺一不可', async () => {
    expect((await staff(request(offer))).status).toBe(404);
    state.admin = true;
    expect((await staff(request(offer, 'https://other.invalid'))).status).toBe(403);
    state.limited = true;
    expect((await staff(request(offer))).status).toBe(429);
    expect((await buyer(request({ token, action: 'review' }))).status).toBe(429);
    expect(state.create).not.toHaveBeenCalled();
  });
  it('只有经过核实的误购可以发送明细，不接受后台代替买家同意或指定收件人', async () => {
    state.admin = true;
    for (const data of [{ ...offer, verifiedFee: false }, { ...offer, email: 'other@example.invalid' },
      { ...offer, reason: 'duplicate' }, { action: 'approve', quoteId, token }, { ...offer, refundMinor: 100 }]) {
      expect((await staff(request(data))).status).toBe(400);
    }
    expect(state.create).not.toHaveBeenCalled();
    state.create.mockResolvedValueOnce({ status: 'pending', quoteId });
    const response = await staff(request(offer));
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toContain('no-store');
    expect(state.audit).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
      action: 'order.creem-mistake.offer', targetId: orderId, detail: { status: 'pending', quoteId },
    }));
  });
  it('不接受缺少确认的决定，明细不能通过跨站请求操作，内部错误不回显', async () => {
    expect((await buyer(request({ action: 'review', token }, 'https://other.invalid'))).status).toBe(403);
    expect((await buyer(request({ action: 'approve', token, quoteId, confirmed: false }))).status).toBe(400);
    expect(state.respond).not.toHaveBeenCalled();
    state.respond.mockRejectedValueOnce(new Error('sensitive fixture'));
    const response = await buyer(request({ action: 'review', token }));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: 'unavailable' });
    expect(response.headers.get('cache-control')).toContain('no-store');
  });
});
