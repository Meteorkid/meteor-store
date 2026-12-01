import { afterEach, describe, expect, it, vi } from 'vitest';
import { getSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { loadPreviewSource, parsePreviewPlaylist } from '@/lib/tv-preview';
import { GET } from '../route';

vi.mock('@/lib/auth', () => ({ getSession: vi.fn() }));
vi.mock('@/lib/tv-access', () => ({ canAccessTv: vi.fn() }));
vi.mock('@/lib/tv-preview', async (load) => ({
  ...(await load<typeof import('@/lib/tv-preview')>()),
  loadPreviewSource: vi.fn(),
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('TV preview', () => {
  const endpoint = 'https://example.test/api/tv/preview';
  const playlist = '#EXTM3U\n#EXT-X-TARGETDURATION:6\n#EXTINF:5.1,\nhttp://110.42.56.152:10117/sample.ts\n#EXT-X-ENDLIST\n';

  it('requires the TV access list before reading any source', async () => {
    vi.mocked(getSession).mockResolvedValue(null);
    vi.mocked(canAccessTv).mockReturnValue(false);
    const response = await GET(new Request(endpoint + '?id=iron-man'));
    expect(response.status).toBe(403);
    expect(loadPreviewSource).not.toHaveBeenCalled();
  });

  it('redirects eligible MP4 only after authorization and sets no-store', async () => {
    vi.mocked(canAccessTv).mockReturnValue(true);
    vi.mocked(loadPreviewSource).mockReturnValue(new URL('https://findermp.video.qq.com/example'));
    const response = await GET(new Request(endpoint + '?id=iron-man'));
    expect(response.status).toBe(307);
    expect(response.headers.get('Location')).toBe('https://findermp.video.qq.com/example');
    expect(response.headers.get('Cache-Control')).toContain('no-store');
  });

  it('rewrites the known HLS playlist and rejects other origins and directives', () => {
    const upstream = new URL('https://videocut-upload-sz.oss-cn-shenzhen.aliyuncs.com/index.m3u8');
    const parsed = parsePreviewPlaylist(playlist, upstream);
    expect(parsed.playlist).toContain('/api/tv/preview?id=endgame&segment=0');
    expect(parsed.playlist).not.toContain('110.42.56.152');
    expect(() => parsePreviewPlaylist(playlist.replace('110.42.56.152', '127.0.0.1'), upstream)).toThrow('Invalid playlist origin');
    expect(() => parsePreviewPlaylist(playlist.replace('#EXTINF', '#EXT-X-KEY:METHOD=AES-128\n#EXTINF'), upstream)).toThrow('Unsupported playlist directive');
  });

  it('rejects an upstream redirect outside the sample hosts', async () => {
    vi.mocked(canAccessTv).mockReturnValue(true);
    vi.mocked(loadPreviewSource).mockReturnValue(new URL('https://videocut-upload-sz.oss-cn-shenzhen.aliyuncs.com/redirect'));
    const fetcher = vi.fn().mockResolvedValue(new Response(null, { status: 302, headers: { Location: 'http://127.0.0.1/image' } }));
    vi.stubGlobal('fetch', fetcher);
    const response = await GET(new Request(endpoint + '?id=endgame'));
    expect(response.status).toBe(502);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });
});
