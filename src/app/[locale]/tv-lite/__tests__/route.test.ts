import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSession } from '@/lib/auth';
import { approveTvPairing, clearTvPairings } from '@/lib/tv/pairing';
import { GET } from '../route';

vi.mock('@/lib/auth', () => ({
  getSession: vi.fn(),
  validateSession: vi.fn(async session => session),
  signSession: vi.fn(async () => 'test-token'),
  SESSION_COOKIE_NAME: 'test-tv-session',
  TV_SESSION_MAX_AGE: 900,
}));
vi.mock('@/lib/tv-access', () => ({
  canAccessTv: (s: { hasTvMembership?: boolean }) => s.hasTvMembership === true,
}));
vi.mock('@/lib/tv-preview', () => ({ loadPreviewSource: () => undefined, previewMp4Origins: [] }));
vi.mock('@/lib/constants', () => ({ getSiteUrl: () => 'https://tv.example.test' }));

const member = { userId: 'U1', email: 'tv@example.test', emailVerified: true as const, hasTvMembership: true };
const page = (query: string) => GET(new Request('https://tv.example.test/zh/tv-lite' + query), {
  params: Promise.resolve({ locale: 'zh' }),
});

async function poll(url: URL) {
  const result = await GET(new Request(url, { headers: { 'X-Meteor-TV-Pairing': 'poll' } }), {
    params: Promise.resolve({ locale: 'zh' }),
  });
  expect(result.headers.get('cache-control')).toContain('no-store');
  expect(result.headers.has('set-cookie')).toBe(false);
  return result.headers.get('x-meteor-tv-pairing');
}

afterEach(() => {
  clearTvPairings();
  vi.resetAllMocks();
});

describe('电视壳登录回跳', () => {
  it('保留扫码回跳目标，授权完成后携带会话进入完整影院', async () => {
    vi.mocked(getSession).mockResolvedValue(null);
    const giveCode = await page('?next=tv');
    const location = new URL(giveCode.headers.get('location')!);
    const code = location.searchParams.get('pair');
    expect(location.searchParams.get('next')).toBe('tv');
    expect(code).toMatch(/^\d{6}$/);
    const login = await page(location.search);
    expect(login.status).toBe(200);
    expect(await login.text()).toContain('name="next" value="tv"');
    expect(await poll(location)).toBe('waiting');
    expect(approveTvPairing(code!, member)).toBe(true);
    expect(await poll(location)).toBe('approved');
    const signed = await page(location.search);
    expect(signed.status).toBe(303);
    expect(signed.headers.get('location')).toBe('https://tv.example.test/zh/tv?tv=1');
    expect(signed.headers.get('set-cookie')).toContain('test-tv-session=test-token');
    expect(await poll(location)).toBe('expired');
  });

  it('不把其他回跳地址带到扫码页', async () => {
    vi.mocked(getSession).mockResolvedValue(null);
    const response = await page('?next=https%3A%2F%2Fother.example.test');
    const target = new URL(response.headers.get('location')!);
    expect(target.origin).toBe('https://tv.example.test');
    expect(target.searchParams.has('next')).toBe(false);
  });

  it('已登录设备可保留兼容版，未授权的会话不能进入影院', async () => {
    vi.mocked(getSession).mockResolvedValue(member);
    expect((await page('')).status).toBe(200);
    expect((await page('?next=tv')).headers.get('location')).toBe('https://tv.example.test/zh/tv?tv=1');
    vi.mocked(getSession).mockResolvedValue({ ...member, hasTvMembership: false });
    expect((await page('?next=tv')).status).toBe(403);
  });
});
