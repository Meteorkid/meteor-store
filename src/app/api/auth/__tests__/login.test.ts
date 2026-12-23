import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { NextRequest } from 'next/server';

const state = vi.hoisted(() => ({
  passwordMatches: true,
  user: null as null | Record<string, unknown>,
  createdSessions: [] as Array<Record<string, unknown>>,
}));

vi.mock('bcryptjs', () => ({
  compare: async () => state.passwordMatches,
  hash: async () => 'dummy-hash',
}));

vi.mock('@/lib/db', () => ({
  db: {
    select: () => ({
      from: () => ({
        where: () => ({
          limit: async () => (state.user ? [state.user] : []),
        }),
      }),
    }),
  },
}));

vi.mock('@/lib/auth', () => ({
  createSession: async (payload: Record<string, unknown>) => {
    state.createdSessions.push(payload);
  },
}));

vi.mock('@/lib/rate-limit', () => ({
  rateLimit: async () => ({ limited: false }),
  getClientIp: () => '203.0.113.1',
}));

vi.mock('@/lib/email-verification', () => ({
  createEmailVerificationResendTicket: async () => 'resend-ticket',
}));

import { POST } from '../login/route';

function request(): NextRequest {
  return new Request('http://localhost/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'user@example.com',
      password: 'strong-password',
    }),
  }) as unknown as NextRequest;
}

afterEach(() => vi.unstubAllEnvs());

describe('POST /api/auth/login', () => {
  beforeEach(() => {
    state.passwordMatches = true;
    state.user = {
      id: 'U1',
      email: 'user@example.com',
      name: 'Meteor',
      passwordHash: 'stored-hash',
      tokenVersion: 0,
      emailVerified: false,
    };
    state.createdSessions.length = 0;
  });

  it('密码正确但邮箱未验证时拒绝登录并返回重发凭证', async () => {
    const response = await POST(request());
    const body = await response.json();

    expect(response.status).toBe(403);
    expect(body).toMatchObject({
      code: 'EMAIL_UNVERIFIED',
      resendTicket: 'resend-ticket',
    });
    expect(state.createdSessions).toHaveLength(0);
  });

  it('邮箱已验证且密码正确时签发正式会话', async () => {
    state.user = { ...state.user, emailVerified: true };

    const response = await POST(request());

    expect(response.status).toBe(200);
    expect(state.createdSessions[0]).toMatchObject({
      userId: 'U1',
      email: 'user@example.com',
      emailVerified: true,
    });
  });

  it.each([true, false])('登录响应立即包含正确的管理员入口标记：%s', async admin => {
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    vi.stubEnv('ADMIN_EMAILS', admin ? 'user@example.com' : 'other@example.com');
    state.user = { ...state.user, emailVerified: true };
    const response = await POST(request());
    const body = await response.json();
    expect(body.user).toMatchObject({ id: 'U1', emailVerified: true, isAdmin: admin, canAccessTv: admin });
    expect(body.user).not.toHaveProperty('passwordHash');
    expect(state.createdSessions[0]).not.toHaveProperty('isAdmin');
  });

  it.each([true, false])('密码登录按当前 TV 授权展示入口：%s', async hasTv => {
    vi.stubEnv('ADMIN_EMAILS', '');
    vi.stubEnv('TV_EMAILS', hasTv ? 'user@example.com' : 'other@example.com');
    state.user = { ...state.user, emailVerified: true, tvMembershipGrantedAt: hasTv ? null : '2026-12-05T00:00:00Z' };
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect((await response.json()).user.canAccessTv).toBe(hasTv);
    expect(state.createdSessions[0]).not.toHaveProperty('hasTvMembership');
    expect(state.createdSessions[0]).not.toHaveProperty('canAccessTv');
  });

  it('密码错误时不泄露账户是否尚未验证', async () => {
    state.passwordMatches = false;

    const response = await POST(request());
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body).toEqual({ error: '邮箱或密码错误' });
    expect(body).not.toHaveProperty('resendTicket');
  });

  it('已封禁账号在密码正确后拒绝登录且不发重发凭证，密码错误时不泄露封禁状态', async () => {
    state.user = { ...state.user, emailVerified: false, disabledAt: '2026-12-23T00:00:00.000Z' };
    const blocked = await POST(request());
    expect(blocked.status).toBe(403);
    const blockedBody = await blocked.json();
    expect(blockedBody).toMatchObject({ code: 'ACCOUNT_DISABLED' });
    expect(blockedBody).not.toHaveProperty('resendTicket');
    expect(state.createdSessions).toHaveLength(0);

    state.passwordMatches = false;
    const wrongPw = await POST(request());
    expect(wrongPw.status).toBe(401);
    expect(await wrongPw.json()).toEqual({ error: '邮箱或密码错误' });
  });
});
