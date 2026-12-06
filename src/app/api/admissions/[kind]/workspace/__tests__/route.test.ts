import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  session: vi.fn(), origin: vi.fn(), rateLimit: vi.fn(), workspace: vi.fn(),
  saveProfile: vi.fn(), addShortlist: vi.fn(), removeShortlist: vi.fn(), generatePlan: vi.fn(),
  saveTask: vi.fn(), deleteTask: vi.fn(), saveApplication: vi.fn(), deleteApplication: vi.fn(), contact: vi.fn(),
}));
vi.mock('@/lib/auth', () => ({ getSession: mocks.session }));
vi.mock('@/lib/csrf', () => ({ assertMatchingOrigin: mocks.origin }));
vi.mock('@/lib/rate-limit', () => ({ getClientIp: () => '127.0.0.1', rateLimit: mocks.rateLimit }));
vi.mock('@/lib/admissions/workspace-service', () => ({
  getAdmissionsWorkspace: mocks.workspace,
  saveAdmissionsProfile: mocks.saveProfile,
  addAdmissionsShortlist: mocks.addShortlist,
  removeAdmissionsShortlist: mocks.removeShortlist,
  generateAdmissionsPlanTasks: mocks.generatePlan,
  saveAdmissionsPlanTask: mocks.saveTask,
  deleteAdmissionsPlanTask: mocks.deleteTask,
  saveAdmissionsApplication: mocks.saveApplication,
  deleteAdmissionsApplication: mocks.deleteApplication,
  saveAdmissionsSupervisorContact: mocks.contact,
}));

import { GET, POST } from '../route';

const session = { userId: 'U1', email: 'user@example.com', emailVerified: true };
const empty = { profile: null, shortlist: [], tasks: [], applications: [], supervisorContacts: [] };

function request(method: 'GET' | 'POST', body?: unknown, headers: Record<string, string> = {}) {
  return new NextRequest('http://localhost:3000/api/admissions/masters/workspace', {
    method,
    headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:3000', ...headers },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}

const params = { params: Promise.resolve({ kind: 'masters' }) };

describe('申请工作区 API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.session.mockResolvedValue(session);
    mocks.origin.mockReturnValue(false);
    mocks.rateLimit.mockResolvedValue({ limited: false });
    mocks.workspace.mockResolvedValue(empty);
    mocks.addShortlist.mockResolvedValue(true);
    mocks.saveTask.mockResolvedValue(null);
    mocks.contact.mockResolvedValue(true);
  });

  it('未登录 GET 返回 401，且不读取工作区', async () => {
    mocks.session.mockResolvedValue(null);
    const response = await GET(request('GET'), params);
    expect(response.status).toBe(401);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect(mocks.workspace).not.toHaveBeenCalled();
  });

  it('GET 返回带 userId 的工作区并禁止缓存', async () => {
    mocks.workspace.mockResolvedValue({ ...empty, shortlist: [{ programmeKey: 'p_hong_kong_demo1', priority: null, note: '', createdAt: '2026-12-05T00:00:00.000Z', updatedAt: '2026-12-05T00:00:00.000Z' }] });
    const response = await GET(request('GET'), params);
    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    expect((await response.json()).userId).toBe('U1');
  });

  it('账号头不一致直接 409，避免切换账号写错人', async () => {
    const response = await POST(request('POST', { action: 'shortlist.add', programmeKey: 'p_hong_kong_demo1' }), params);
    expect(response.status).toBe(409);
    expect(mocks.addShortlist).not.toHaveBeenCalled();
  });

  it('跨站请求被拒绝', async () => {
    mocks.origin.mockReturnValue(true);
    const response = await POST(request('POST', { action: 'shortlist.add', programmeKey: 'p_hong_kong_demo1' }, { 'X-Admissions-User': 'U1' }), params);
    expect(response.status).toBe(403);
    expect(mocks.addShortlist).not.toHaveBeenCalled();
  });

  it('超限流返回 429', async () => {
    mocks.rateLimit.mockResolvedValue({ limited: true });
    const response = await POST(request('POST', { action: 'shortlist.add', programmeKey: 'p_hong_kong_demo1' }, { 'X-Admissions-User': 'U1' }), params);
    expect(response.status).toBe(429);
  });

  it('任务保存只接受显式字段，多传 createdAt/updatedAt 会 400', async () => {
    const task = {
      id: '9b2f4f0e-8cf4-4a67-9d0b-3a3f26fe8a91', programmeKey: 'p_hong_kong_demo1',
      taskKey: 'custom-1', title: '补充材料', dueOn: '2027-01-10', status: 'todo', taskKind: 'document',
    };
    mocks.saveTask.mockResolvedValue(task);
    const valid = await POST(request('POST', { action: 'plan.save', task }, { 'X-Admissions-User': 'U1' }), params);
    expect(valid.status).toBe(200);
    expect(mocks.saveTask).toHaveBeenCalledWith('masters', 'U1', task);

    const invalid = await POST(request('POST', { action: 'plan.save', task: { ...task, createdAt: '2026-12-05T00:00:00.000Z' } }, { 'X-Admissions-User': 'U1' }), params);
    expect(invalid.status).toBe(400);
  });

  it('最多 4 个对比不是服务端限制；选校数量上限由服务层判定并返回 400', async () => {
    mocks.addShortlist.mockResolvedValue(false);
    const response = await POST(request('POST', { action: 'shortlist.add', programmeKey: 'p_hong_kong_demo1' }, { 'X-Admissions-User': 'U1' }), params);
    expect(response.status).toBe(400);
  });
});
