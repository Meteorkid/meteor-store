import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSession } from '@/lib/auth';
import { loadDirectMovies } from '@/lib/tv-direct-movies';
import { loadDirectSeries } from '@/lib/tv-direct-series';
import { GET } from '../route';

const store = vi.hoisted(() => ({
  open: vi.fn(), get: vi.fn(), primaries: vi.fn(), managedCatalogue: vi.fn(), getManagedWork: vi.fn(),
}));
vi.mock('@/lib/tv-direct-source-store', () => ({ getDirectSourceStore: store.open }));
vi.mock('@/lib/auth', () => ({ getSession: vi.fn() }));
vi.mock('@/data/tv-direct-movies', () => ({
  directMovieOrigins: ['https://media.example.test', 'https://alt.example.test'],
  directMovies: [{
    id: 'film', title: { zh: '电影', en: 'Film' }, posterUrl: '/tv/movie.jpg',
    sourceOrigin: 'https://media.example.test',
  }],
}));
vi.mock('@/data/tv-direct-series', () => ({
  directSeriesDefinitions: ['alpha', 'beta'].map(id => ({
    id, title: { zh: id, en: id }, posterUrl: '/tv/test.jpg', year: 2025,
    episodes: [2, 4, 8].map(number => ({ number, sourceOrigin: 'https://media.example.test' })),
  })),
}));

const user = { userId: 'one', email: 'member@example.test', emailVerified: true as const, hasTvMembership: true };
const request = (id: string, extra = '') => new NextRequest('http://localhost/api/tv/episodes?id=' + id + extra);

function sourceSnapshot(
  version: string,
  rows: Record<string, string | { label: { zh: string; en: string }; url: string }[]>,
  managed: Partial<Record<'movie' | 'series', Record<string, unknown>>> = {},
) {
  store.open.mockReturnValue({
    version, get: store.get, primaries: store.primaries,
    managedCatalogue: store.managedCatalogue, getManagedWork: store.getManagedWork,
  });
  store.managedCatalogue.mockImplementation((kind: 'movie' | 'series') =>
    new Map(Object.entries(managed[kind] ?? {})));
  store.getManagedWork.mockImplementation((kind: 'movie' | 'series', id: string) => managed[kind]?.[id]);
  store.get.mockImplementation((id: string) => rows[id]);
  store.primaries.mockImplementation((id: string) => new Map(Object.entries(rows)
    .filter(([key]) => key === id || key.startsWith(id + '-ep-'))
    .map(([key, raw]) => [key, Array.isArray(raw) ? raw[0].url : raw])));
}

afterEach(() => {
  vi.resetAllMocks();
  vi.unstubAllEnvs();
});

describe('电视选集接口', () => {
  it('访客和没有电视权限的账号均无法读取线路', async () => {
    vi.stubEnv('ADMIN_EMAILS', '');
    vi.stubEnv('TV_EMAILS', '');
    vi.mocked(getSession).mockResolvedValueOnce(null).mockResolvedValueOnce({ ...user, hasTvMembership: false });
    expect((await GET(request('alpha', '&episode=2'))).status).toBe(404);
    expect((await GET(request('alpha'))).status).toBe(404);
    expect(store.open).not.toHaveBeenCalled();
  });

  it('历史电视会员和普通用户均不能读取分集目录', async () => {
    vi.stubEnv('TV_EMAILS', 'designated@example.test');
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.test');
    for (const email of ['other@example.test', user.email]) {
      vi.mocked(getSession).mockResolvedValue({ ...user, email });
      expect((await GET(request('alpha'))).status).toBe(404);
    }
    expect(store.open).not.toHaveBeenCalled();
  });

  it('已验证的管理员无须会员资格即可访问分集，取消管理员后立即失效', async () => {
    vi.stubEnv('TV_EMAILS', 'designated@example.test');
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.test');
    vi.mocked(getSession).mockResolvedValue({ ...user, email: 'admin@example.test', hasTvMembership: false });
    sourceSnapshot('admin', { 'alpha-ep-2': 'https://media.example.test/second' });
    expect((await GET(request('alpha', '&episode=2'))).status).toBe(200);
    vi.stubEnv('ADMIN_EMAILS', '');
    expect((await GET(request('alpha', '&episode=2'))).status).toBe(404);
  });

  it('无效或不存在的作品、集号及互斥查询不触发片源读取', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    sourceSnapshot('invalid', {});
    expect((await GET(request(''))).status).toBe(400);
    expect((await GET(request('missing'))).status).toBe(404);
    expect((await GET(request('alpha', '&episode=2.0'))).status).toBe(400);
    expect((await GET(request('alpha', '&episode=9007199254740992'))).status).toBe(400);
    expect((await GET(request('alpha', '&episode=2&movie=1'))).status).toBe(400);
    expect((await GET(request('alpha', '&episode=2&view=summary'))).status).toBe(400);
    expect((await GET(request('alpha', '&view=full'))).status).toBe(400);
    expect(store.open).not.toHaveBeenCalled();
    // 合法但未登记的剧集可以查询托管定义，仍不会读取任何媒体线路。
    expect((await GET(request('alpha', '&episode=1'))).status).toBe(404);
    expect(store.getManagedWork.mock.calls).toEqual([['series', 'alpha']]);
    expect(store.get).not.toHaveBeenCalled();
    expect(store.primaries).not.toHaveBeenCalled();
  });

  it('精确选集只读取一个分集，保留不同备用线路并过滤重复地址', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    sourceSnapshot('episode', {
      'alpha-ep-2': 'https://media.example.test/second',
      'alpha-ep-8': [
        { url: 'https://media.example.test/eighth', label: { zh: '主线', en: 'Main' } },
        { url: 'https://alt.example.test/eighth', label: { zh: '备用', en: 'Alternate' } },
        { url: 'https://alt.example.test/eighth', label: { zh: '重复', en: 'Duplicate' } },
      ],
    });
    const response = await GET(request('alpha', '&episode=8'));
    expect(response.headers.get('Cache-Control')).toBe('private, no-store');
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.episode).toMatchObject({
      id: 'alpha-ep-8', episodeNumber: 8, seriesId: 'alpha',
      sources: [
        { url: 'https://media.example.test/eighth' },
        { url: 'https://alt.example.test/eighth' },
      ],
    });
    expect(JSON.stringify(body)).not.toContain('/second');
    expect(store.get.mock.calls).toEqual([['alpha-ep-8']]);
    expect(store.primaries).not.toHaveBeenCalled();
  });

  it('电影只查询对应作品的线路键', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    sourceSnapshot('movie', { film: 'https://media.example.test/film' });
    const response = await GET(request('film', '&movie=1'));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ movie: { id: 'film', previewUrl: 'https://media.example.test/film' } });
    expect(store.get.mock.calls).toEqual([['film']]);
    expect(store.primaries).not.toHaveBeenCalled();
  });

  it('首屏和详情摘要只读取主线路，切换索引后更新真实集号', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    sourceSnapshot('v1', {
      'alpha-ep-2': [
        { url: 'https://media.example.test/second', label: { zh: '主线', en: 'Main' } },
        { url: 'https://alt.example.test/backup', label: { zh: '备用', en: 'Alternate' } },
      ],
      'alpha-ep-4': 'https://invalid.example.test/fourth',
      'alpha-ep-8': 'https://media.example.test/eighth',
      'beta-ep-2': 'https://media.example.test/other',
    });
    expect(loadDirectSeries('summary').map(series => series.episodeNumbers)).toEqual([[2, 8], [2]]);
    expect(loadDirectSeries('summary')[0].episodes[0].sources).toBeUndefined();
    expect(store.primaries.mock.calls).toEqual([['alpha'], ['beta']]);
    const response = await GET(request('alpha', '&view=summary'));
    expect(response.headers.get('Cache-Control')).toBe('private, no-store');
    const body = await response.json();
    expect(body.series.episodeNumbers).toEqual([2, 8]);
    expect(body.series.episodes.map((episode: { id: string }) => episode.id)).toEqual(['alpha-ep-2']);
    expect(JSON.stringify(body)).not.toMatch(/\/other|\/eighth|\/backup/);
    expect(store.get).not.toHaveBeenCalled();

    sourceSnapshot('v2', { 'alpha-ep-4': 'https://media.example.test/fourth' });
    expect(loadDirectSeries('summary')[0].episodeNumbers).toEqual([4]);
    expect((await GET(request('beta'))).status).toBe(404);

    store.open.mockReturnValue(null);
    expect((await GET(request('alpha'))).status).toBe(404);
    expect(loadDirectSeries('summary')).toEqual([]);
  });

  it('仍兼容读取单部剧的旧选集请求', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    sourceSnapshot('legacy', {
      'alpha-ep-4': 'https://media.example.test/fourth',
      'alpha-ep-8': 'https://media.example.test/eighth',
      'beta-ep-2': 'https://media.example.test/other',
    });
    const response = await GET(request('alpha'));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.series.episodes.map((episode: { episodeNumber: number }) => episode.episodeNumber)).toEqual([4, 8]);
    expect(store.get.mock.calls).toEqual([['alpha-ep-2'], ['alpha-ep-4'], ['alpha-ep-8']]);
  });

  it('仅同一作品年份和封面可补集，原有集号和主线路照旧', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    const rows = {
      'alpha-ep-2': 'https://media.example.test/second',
      'alpha-ep-6': 'https://alt.example.test/sixth',
      'beta-ep-6': 'https://alt.example.test/rejected-sixth',
    };
    const alpha = {
      id: 'alpha', title: { zh: 'alpha', en: 'alpha' }, year: 2025, posterUrl: '/tv/test.jpg',
      episodes: [
        { number: 2, sourceOrigin: 'https://alt.example.test' },
        { number: 6, sourceOrigin: 'https://alt.example.test' },
      ],
    };
    sourceSnapshot('managed-before', rows);
    expect(loadDirectSeries('summary')[0].episodeNumbers).toEqual([2]);
    sourceSnapshot('managed-after', rows, {
      series: {
        alpha,
        beta: {
          ...alpha, id: 'beta', title: { zh: 'beta', en: 'beta' }, year: 2024,
        },
      },
    });
    expect(loadDirectSeries('summary').map(series => series.episodeNumbers)).toEqual([[2, 6]]);
    const response = await GET(request('alpha', '&episode=6'));
    expect(await response.json()).toMatchObject({ episode: { id: 'alpha-ep-6', previewUrl: rows['alpha-ep-6'] } });
    const original = await GET(request('alpha', '&episode=2'));
    expect(await original.json()).toMatchObject({ episode: { id: 'alpha-ep-2', previewUrl: rows['alpha-ep-2'] } });
    expect((await GET(request('beta', '&episode=6'))).status).toBe(404);
  });

  it('直接查询托管的新剧和电影，拒绝站外封面和未知主线路来源', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    const posterUrl = `/tv/posters/automated/${'a'.repeat(64)}.webp`;
    const cinema = { title: { zh: '新片', en: 'New Film' }, year: 2025, posterUrl };
    const sourceOrigin = 'https://media.example.test';
    sourceSnapshot('managed-item', {
      'auto-movie': 'https://media.example.test/movie',
      'auto-series-ep-7': 'https://media.example.test/episode',
      'auto-unsafe': 'https://media.example.test/unsafe',
      'auto-unknown-origin': 'https://media.example.test/unknown-origin',
    }, {
      movie: {
        'auto-movie': { ...cinema, id: 'auto-movie', sourceOrigin },
        'auto-unsafe': { ...cinema, id: 'auto-unsafe', sourceOrigin, posterUrl: 'https://outside.example.test/poster' },
        'auto-unknown-origin': { ...cinema, id: 'auto-unknown-origin', sourceOrigin: 'https://unknown.example.test' },
      },
      series: {
        'auto-series': { ...cinema, id: 'auto-series', episodes: [{ number: 7, sourceOrigin }] },
      },
    });
    const film = await GET(request('auto-movie', '&movie=1'));
    expect(await film.json()).toMatchObject({ movie: { id: 'auto-movie', posterUrl } });
    const episode = await GET(request('auto-series', '&episode=7'));
    expect(await episode.json()).toMatchObject({ episode: { id: 'auto-series-ep-7', posterUrl } });
    expect((await GET(request('auto-unsafe', '&movie=1'))).status).toBe(404);
    expect((await GET(request('auto-unknown-origin', '&movie=1'))).status).toBe(404);
    expect(store.managedCatalogue).not.toHaveBeenCalled();
    expect(store.get.mock.calls).toEqual([['auto-movie'], ['auto-series-ep-7']]);
  });

  it('托管目录已登记的作品在首线事务提交前不会出现在片库或选集', async () => {
    vi.stubEnv('TV_EMAILS', user.email);
    vi.mocked(getSession).mockResolvedValue(user);
    const posterUrl = `/tv/posters/automated/${'b'.repeat(64)}.webp`;
    const metadata = { title: { zh: '片名', en: 'Title' }, year: 2025, posterUrl };
    const sourceOrigin = 'https://media.example.test';
    const managed = {
      movie: { 'auto-movie': { ...metadata, id: 'auto-movie', sourceOrigin } },
      series: { 'auto-series': { ...metadata, id: 'auto-series', episodes: [{ number: 2, sourceOrigin }] } },
    };
    sourceSnapshot('metadata-only', {}, managed);
    expect(loadDirectMovies()).toEqual([]);
    expect(loadDirectSeries()).toEqual([]);
    expect((await GET(request('auto-movie', '&movie=1'))).status).toBe(404);
    expect((await GET(request('auto-series', '&episode=2'))).status).toBe(404);

    sourceSnapshot('primary-committed', {
      'auto-movie': 'https://media.example.test/movie',
      'auto-series-ep-2': 'https://media.example.test/episode',
    }, managed);
    expect(loadDirectMovies().map(movie => movie.id)).toEqual(['auto-movie']);
    expect(loadDirectSeries().map(series => series.episodeNumbers)).toEqual([[2]]);
  });
});
