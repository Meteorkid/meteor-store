import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { directMovieOrigins } from '@/data/tv-direct-movies';

export const dynamic = 'force-dynamic';

const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' };

export async function GET(request: Request) {
  if (!canAccessTv(await getSession())) return new Response(null, { status: 403, headers });
  const id = new URL(request.url).searchParams.get('id') ?? '';
  if (!/^[a-z0-9-]{1,100}$/.test(id)) return new Response(null, { status: 404, headers });
  try {
    const clips = JSON.parse(await readFile(join(process.cwd(), '.tv-clips.json'), 'utf8'));
    const segments = Object.hasOwn(clips, id) ? clips[id] : null;
    if (!Array.isArray(segments) || !segments.length || segments.length > 2000) {
      return new Response(null, { status: 404, headers });
    }
    const lines: string[] = [];
    let longest = 1;
    for (const { seconds, url } of segments) {
      if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0 || seconds > 60
        || typeof url !== 'string' || /[\s\\]/.test(url)) throw new Error('Invalid segment');
      const target = new URL(url);
      if (target.protocol !== 'https:' || target.username || target.password
        || !directMovieOrigins.includes(target.origin)) throw new Error('Invalid segment origin');
      longest = Math.max(longest, Math.ceil(seconds));
      lines.push(`#EXTINF:${seconds},`, target.href);
    }
    return new Response([
      '#EXTM3U', '#EXT-X-VERSION:3', `#EXT-X-TARGETDURATION:${longest}`,
      '#EXT-X-PLAYLIST-TYPE:VOD', ...lines, '#EXT-X-ENDLIST', '',
    ].join('\n'), { headers: { ...headers, 'Content-Type': 'application/vnd.apple.mpegurl' } });
  } catch {
    return new Response(null, { status: 404, headers });
  }
}
