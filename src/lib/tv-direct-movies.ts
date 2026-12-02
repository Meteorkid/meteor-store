import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { directMovieOrigins, directMovies, type DirectMovie } from '@/data/tv-direct-movies';

export type DirectPlayFilm = Omit<DirectMovie, 'sourceOrigin'> & {
  previewType: 'hls';
  previewUrl: string;
  direct: true;
};

const sourcesFile = join(process.cwd(), '.tv-direct-movies.json');

export function parseDirectMovieSources(
  value: unknown,
  movies: readonly DirectMovie[],
  origins: readonly string[],
): DirectPlayFilm[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];

  const sources = value as Record<string, unknown>;
  return movies.flatMap(({ id, title, posterUrl, sourceOrigin }) => {
    if (!Object.hasOwn(sources, id)) return [];
    const raw = sources[id];
    if (typeof raw !== 'string') return [];
    try {
      const url = new URL(raw);
      if (
        url.protocol !== 'https:' || url.username || url.password
        || url.origin !== sourceOrigin || !origins.includes(url.origin)
      ) return [];
      return [{ id, title, posterUrl, previewType: 'hls', previewUrl: url.href, direct: true }];
    } catch {
      return [];
    }
  });
}

// 片源配置只供通过影院鉴权的服务端页面读取。
export function loadDirectMovies(): DirectPlayFilm[] {
  try {
    return parseDirectMovieSources(JSON.parse(readFileSync(sourcesFile, 'utf8')), directMovies, directMovieOrigins);
  } catch {
    return [];
  }
}
