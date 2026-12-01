import { getSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { isPreviewHlsUpstream, loadPreviewSource, parsePreviewPlaylist } from '@/lib/tv-preview';

export const dynamic = 'force-dynamic';

const responseHeaders = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };
let cached: (ReturnType<typeof parsePreviewPlaylist> & { url: string; until: number }) | undefined;

async function fetchUpstream(url: URL, range?: string) {
  for (let i = 0; i < 3; i++) {
    if (!isPreviewHlsUpstream(url)) throw new Error('Invalid upstream');
    const response = await fetch(url, {
      redirect: 'manual',
      cache: 'no-store',
      headers: range ? { Range: range } : undefined,
      signal: AbortSignal.timeout(15000),
    });
    if (![301, 302, 303, 307, 308].includes(response.status)) return { response, url };
    const location = response.headers.get('Location');
    await response.body?.cancel();
    if (!location) break;
    url = new URL(location, url);
  }
  throw new Error('Invalid upstream redirect');
}

async function readPlaylist(response: Response) {
  const reader = response.body?.getReader();
  if (!reader) throw new Error('Missing response body');
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > 300_000) {
      await reader.cancel();
      throw new Error('Playlist too large');
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function GET(request: Request) {
  if (!canAccessTv(await getSession())) return new Response(null, { status: 403, headers: responseHeaders });
  const params = new URL(request.url).searchParams;
  const id = params.get('id') ?? '';
  const source = loadPreviewSource(id);
  if (!source) return new Response(null, { status: 404, headers: responseHeaders });
  if (id !== 'endgame') {
    return new Response(null, { status: 307, headers: { ...responseHeaders, Location: source.href } });
  }
  try {
    if (!cached || cached.url !== source.href || cached.until <= Date.now()) {
      const { response, url } = await fetchUpstream(source);
      if (!response.ok) return new Response(null, { status: 502, headers: responseHeaders });
      cached = { ...parsePreviewPlaylist(await readPlaylist(response), url), url: source.href, until: Date.now() + 60_000 };
    }
    const index = params.get('segment');
    if (index === null) return new Response(cached.playlist, {
      headers: { ...responseHeaders, 'Content-Type': 'application/vnd.apple.mpegurl' },
    });
    const segment = /^[0-9]{1,4}$/.test(index) ? cached.segments[Number(index)] : undefined;
    if (!segment) return new Response(null, { status: 404, headers: responseHeaders });
    const range = request.headers.get('Range');
    const { response } = await fetchUpstream(segment, range && /^bytes=\d+-\d*$/.test(range) ? range : undefined);
    if (!response.ok || !response.body) return new Response(null, { status: 502, headers: responseHeaders });
    const headers = new Headers({ ...responseHeaders, 'Content-Type': 'video/mp2t' });
    for (const key of ['Content-Range', 'Accept-Ranges']) {
      const value = response.headers.get(key);
      if (value) headers.set(key, value);
    }
    return new Response(response.body, { status: response.status, headers });
  } catch {
    return new Response(null, { status: 502, headers: responseHeaders });
  }
}
