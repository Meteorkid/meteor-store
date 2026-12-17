import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSession } from '@/lib/auth';
import { emptyTvWatchData } from '@/lib/tv/watch-state';
import { getTvWatchState, saveTvWatchState } from '@/lib/tv/watch-store';
import { GET, PUT } from '../route';

vi.mock('@/lib/auth', () => ({ getSession: vi.fn() }));
vi.mock('@/lib/rate-limit', () => ({ getClientIp: () => '127.0.0.1', rateLimit: async () => ({ limited: false }) }));
vi.mock('@/lib/tv/watch-store', () => ({ getTvWatchState: vi.fn(), saveTvWatchState: vi.fn() }));

const user = { userId: 'U1', email: 'member@example.test', emailVerified: true as const };

function request(method: 'GET' | 'PUT') {
  return new NextRequest('http://localhost:3000/api/tv/state', {
    method,
    headers: { Origin: 'http://localhost:3000' },
    body: method === 'PUT' ? JSON.stringify(emptyTvWatchData()) : undefined,
  });
}

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
});

describe('TV 播放进度权限', () => {
  it('已登录但没有 TV 权限的账号不能读取或写入进度', async () => {
    vi.stubEnv('ADMIN_EMAILS', '');
    vi.stubEnv('TV_EMAILS', '');
    vi.mocked(getSession).mockResolvedValue({ ...user, hasTvMembership: false });

    expect((await GET(request('GET'))).status).toBe(403);
    expect((await PUT(request('PUT'))).status).toBe(403);
    expect(getTvWatchState).not.toHaveBeenCalled();
    expect(saveTvWatchState).not.toHaveBeenCalled();
  });

  it('指定电视账号可以读写自己的播放进度', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue({ ...user, hasTvMembership: false });
    const watchState = { ...emptyTvWatchData(), updatedAt: null };
    vi.mocked(getTvWatchState).mockResolvedValue(watchState);
    vi.mocked(saveTvWatchState).mockResolvedValue(watchState);

    expect((await GET(request('GET'))).status).toBe(200);
    expect((await PUT(request('PUT'))).status).toBe(200);
    expect(getTvWatchState).toHaveBeenCalledExactlyOnceWith(user.userId);
    expect(saveTvWatchState).toHaveBeenCalledExactlyOnceWith(user.userId, emptyTvWatchData());
  });
});
