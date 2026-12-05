import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { directMovieOrigins, directMovies, type DirectMovie } from '@/data/tv-direct-movies';

export type DirectMovieSource = {
  label: { zh: string; en: string };
  url: string;
};

export type DirectPlayFilm = Omit<DirectMovie, 'sourceOrigin'> & {
  previewType: 'hls';
  previewUrl: string;
  direct: true;
  sources?: DirectMovieSource[];
};

const sourcesFile = join(process.cwd(), '.tv-direct-movies.json');

export function parseDirectMovieSources(
  value: unknown,
  movies: readonly DirectMovie[],
  origins: readonly string[],
): DirectPlayFilm[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];

  const sources = value as Record<string, unknown>;
  return movies.flatMap(({ sourceOrigin, ...movie }) => {
    if (!Object.hasOwn(sources, movie.id)) return [];
    const raw = sources[movie.id];
    if (typeof raw === 'string') {
      const previewUrl = validatedSource(raw, origins, sourceOrigin);
      return previewUrl ? [{ ...movie, previewType: 'hls', previewUrl, direct: true }] : [];
    }

    if (!Array.isArray(raw) || raw.length === 0) return [];
    const lines: DirectMovieSource[] = [];
    const seen = new Set<string>();
    for (const [index, value] of raw.entries()) {
      const line = parseLine(value, origins, index === 0 ? sourceOrigin : undefined, movie.id);
      // 主线路仍须与原片源配置一致，备用线路只能来自播放器的已验证来源。
      if (index === 0 && !line) return [];
      if (!line || seen.has(line.url)) continue;
      seen.add(line.url);
      lines.push(line);
    }
    return [{
      ...movie, previewType: 'hls', previewUrl: lines[0].url, direct: true,
      ...(lines.length > 1 ? { sources: lines } : {}),
    }];
  });
}

function validatedSource(value: unknown, origins: readonly string[], expectedOrigin?: string): string | null {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    if (
      url.protocol !== 'https:' || url.username || url.password
      || (expectedOrigin !== undefined && url.origin !== expectedOrigin) || !origins.includes(url.origin)
    ) return null;
    return url.href;
  } catch {
    return null;
  }
}

function parseLine(value: unknown, origins: readonly string[], expectedOrigin: string | undefined, id: string): DirectMovieSource | null {
  if (!value || typeof value !== 'object' || !('url' in value) || !('label' in value)) return null;
  const { label } = value;
  if (!label || typeof label !== 'object' || !('zh' in label) || !('en' in label)) return null;
  if (typeof label.zh !== 'string' || typeof label.en !== 'string') return null;
  const zh = label.zh.trim();
  const en = label.en.trim();
  const clip = `/api/tv/clip?id=${id}`;
  const url = expectedOrigin === undefined && value.url === clip ? clip : validatedSource(value.url, origins, expectedOrigin);
  return zh && en && url ? { label: { zh, en }, url } : null;
}

// 片源配置只供通过影院鉴权的服务端页面读取。
export function loadDirectMovies(): DirectPlayFilm[] {
  try {
    return parseDirectMovieSources(JSON.parse(readFileSync(sourcesFile, 'utf8')), directMovies, directMovieOrigins);
  } catch {
    return [];
  }
}
