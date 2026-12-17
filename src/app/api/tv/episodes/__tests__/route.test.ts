import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSession } from '@/lib/auth';
import { loadDirectMovies } from '@/lib/tv-direct-movies';
import { loadDirectSeries } from '@/lib/tv-direct-series';
import { GET } from '../route';

const files = vi.hoisted(() => ({ readFileSync: vi.fn(), statSync: vi.fn() }));
vi.mock('node:fs', async importOriginal => ({
  ...await importOriginal<typeof import('node:fs')>(),
  ...files,
}));
vi.mock('@/lib/auth', () => ({ getSession: vi.fn() }));
vi.mock('@/data/tv-direct-movies', () => ({
  directMovieOrigins: ['https://media.example.test'],
  directMovies: [{ id: 'film', sourceOrigin: 'https://media.example.test' }],
}));
vi.mock('@/data/tv-direct-series', () => ({
  directSeriesDefinitions: ['alpha', 'beta'].map(id => ({
    id, title: { zh: id, en: id }, posterUrl: '/tv/test.jpg',
    episodes: [2, 4, 8].map(number => ({ number, sourceOrigin: 'https://media.example.test' })),
  })),
}));

const user = { userId: 'one', email: 'member@example.test', emailVerified: true as const, hasTvMembership: true };
const request = (id: string) => new NextRequest('http://localhost/api/tv/episodes?id=' + id);

afterEach(() => {
  vi.resetAllMocks();
  vi.unstubAllEnvs();
});

describe('电视选集接口', () => {
  it('访客和没有电视权限的账号均无法读取线路', async () => {
    vi.stubEnv('ADMIN_EMAILS', '');
    vi.stubEnv('TV_EMAILS', '');
    vi.mocked(getSession).mockResolvedValueOnce(null).mockResolvedValueOnce({ ...user, hasTvMembership: false });
    expect((await GET(request('alpha'))).status).toBe(404);
    expect((await GET(request('alpha'))).status).toBe(404);
    expect(files.statSync).not.toHaveBeenCalled();
  });

  it('历史电视会员和普通用户均不能读取分集目录', async () => {
    vi.stubEnv('TV_EMAILS', 'designated@example.test');
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.test');
    for (const email of ['other@example.test', user.email]) {
      vi.mocked(getSession).mockResolvedValue({ ...user, email });
      expect((await GET(request('alpha'))).status).toBe(404);
    }
    expect(files.statSync).not.toHaveBeenCalled();
  });

  it('已验证的管理员无须会员资格即可访问分集，取消管理员后立即失效', async () => {
    vi.stubEnv('TV_EMAILS', 'designated@example.test');
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.test');
    vi.mocked(getSession).mockResolvedValue({ ...user, email: 'admin@example.test', hasTvMembership: false });
    files.statSync.mockReturnValue({ dev: 1, ino: 98, mtimeNs: 22, ctimeNs: 22, size: 150 });
    files.readFileSync.mockReturnValue(JSON.stringify({ 'alpha-ep-2': 'https://media.example.test/second' }));
    expect((await GET(request('alpha'))).status).toBe(200);
    vi.stubEnv('ADMIN_EMAILS', '');
    expect((await GET(request('alpha'))).status).toBe(404);
  });

  it('无效或不存在的剧集 ID 不会触发片源读取', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    expect((await GET(request(''))).status).toBe(400);
    expect((await GET(request('missing'))).status).toBe(404);
    expect(files.statSync).not.toHaveBeenCalled();
  });

  it('电影、首屏和选集共用当前快照，原子替换或读取失败后不串用旧版', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    const version = { dev: 1, ino: 1, mtimeNs: 10, ctimeNs: 10, size: 200 };
    files.statSync.mockReturnValue(version);
    const raw = {
      film: 'https://media.example.test/film',
      'alpha-ep-2': 'https://media.example.test/second',
      'alpha-ep-4': 'https://invalid.example.test/fourth',
      'alpha-ep-8': 'https://media.example.test/eighth',
      'beta-ep-2': 'https://media.example.test/other',
    };
    files.readFileSync.mockReturnValue(JSON.stringify(raw));
    expect(loadDirectMovies()).toHaveLength(1);
    expect(loadDirectSeries('summary').map(series => series.episodeNumbers)).toEqual([[2, 8], [2]]);
    const response = await GET(request('alpha'));
    expect(response.headers.get('Cache-Control')).toBe('private, no-store');
    const body = await response.json();
    expect(body.series.episodes.map((episode: { id: string }) => episode.id)).toEqual(['alpha-ep-2', 'alpha-ep-8']);
    expect(JSON.stringify(body)).not.toContain('/other');
    expect(files.readFileSync).toHaveBeenCalledTimes(1);

    files.statSync.mockReturnValue({ ...version, ino: 2 });
    files.readFileSync.mockReturnValue(JSON.stringify({ 'alpha-ep-4': 'https://media.example.test/fourth' }));
    expect(loadDirectSeries('summary')[0].episodeNumbers).toEqual([4]);
    expect((await GET(request('beta'))).status).toBe(404);
    expect(files.readFileSync).toHaveBeenCalledTimes(2);

    files.statSync.mockReturnValue({ ...version, ino: 3 });
    files.readFileSync.mockReturnValue('{');
    expect((await GET(request('alpha'))).status).toBe(404);
    expect(loadDirectSeries('summary')).toEqual([]);
  });
});
