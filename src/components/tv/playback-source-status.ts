export type PlaybackSourceStatus = 'checking' | 'reachable' | 'playing' | 'unavailable';

const labels = {
  zh: { checking: '检测中', reachable: '可连接', playing: '可用', unavailable: '暂不可用' },
  en: { checking: 'Checking', reachable: 'Reachable', playing: 'Available', unavailable: 'Unavailable' },
} satisfies Record<'zh' | 'en', Record<PlaybackSourceStatus, string>>;

export function playbackSourceLabel(label: string, status: PlaybackSourceStatus, locale: 'zh' | 'en') {
  return locale === 'zh' ? `${label}（${labels.zh[status]}）` : `${label} (${labels.en[status]})`;
}

export async function probePlaybackSource(
  url: string,
  type: 'hls' | 'mp4',
  signal: AbortSignal,
): Promise<'reachable' | 'unavailable'> {
  const controller = new AbortController();
  if (signal.aborted) return 'unavailable';
  const abort = () => controller.abort();
  signal.addEventListener('abort', abort, { once: true });
  const timeout = setTimeout(abort, 6000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      credentials: 'omit',
      cache: 'no-store',
      headers: type === 'mp4' ? { Range: 'bytes=0-2047' } : undefined,
    });
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      return 'unavailable';
    }
    const reader = response.body.getReader();
    try {
      if (type === 'mp4') {
        return response.status === 206 || response.headers.get('content-type')?.startsWith('video/')
          ? 'reachable' : 'unavailable';
      }
      const decoder = new TextDecoder();
      let prefix = '';
      while (prefix.trimStart().length < 8 && prefix.length < 1024) {
        const { value, done } = await reader.read();
        if (done) break;
        prefix += decoder.decode(value.subarray(0, 1024 - prefix.length), { stream: true });
      }
      return /^#EXTM3U(?:\s|$)/.test(prefix.trimStart()) ? 'reachable' : 'unavailable';
    } finally {
      void reader.cancel().catch(() => undefined);
    }
  } catch {
    return 'unavailable';
  } finally {
    clearTimeout(timeout);
    signal.removeEventListener('abort', abort);
  }
}
