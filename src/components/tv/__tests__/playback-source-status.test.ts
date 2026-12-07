import { afterEach, describe, expect, it, vi } from 'vitest';
import { playbackSourceLabel, probePlaybackSource } from '../playback-source-status';

const url = 'https://media.example.org/stream.m3u8';

afterEach(() => vi.unstubAllGlobals());

describe('playback source status', () => {
  it('shows availability only for a line that has actually played', () => {
    expect(playbackSourceLabel('线路1', 'reachable', 'zh')).toBe('线路1（可连接）');
    expect(playbackSourceLabel('线路1', 'playing', 'zh')).toBe('线路1（可用）');
    expect(playbackSourceLabel('Line 2', 'unavailable', 'en')).toBe('Line 2 (Unavailable)');
  });

  it('accepts a manifest and rejects an HTML response even when the status is 200', async () => {
    const fetch = vi.fn()
      .mockResolvedValueOnce(new Response('#EXTM3U\n#EXT-X-VERSION:3\n'))
      .mockResolvedValueOnce(new Response('<html>Unavailable</html>'));
    vi.stubGlobal('fetch', fetch);
    const signal = new AbortController().signal;
    await expect(probePlaybackSource(url, 'hls', signal)).resolves.toBe('reachable');
    await expect(probePlaybackSource(url, 'hls', signal)).resolves.toBe('unavailable');
    expect(fetch).toHaveBeenCalledWith(url, expect.objectContaining({ credentials: 'omit' }));
  });

  it('cancels a request when leaving the episode', async () => {
    const controller = new AbortController();
    vi.stubGlobal('fetch', vi.fn((_url, options: RequestInit) =>
      new Promise((_resolve, reject) => {
        options.signal?.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
      })));
    const result = probePlaybackSource(url, 'hls', controller.signal);
    controller.abort();
    await expect(result).resolves.toBe('unavailable');
  });
});
