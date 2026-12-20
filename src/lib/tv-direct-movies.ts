import { directMovieOrigins, directMovies, type DirectMovie } from '@/data/tv-direct-movies';
import { getDirectSourceStore } from './tv-direct-source-store';
import {
  isManagedOrigin, isManagedPoster, isManagedRecord, isManagedWorkId, readManagedHeader,
} from './tv-managed-catalogue';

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

type SourceMap = Record<string, unknown>;

export function parseDirectMovieSources(
  value: unknown,
  movies: readonly DirectMovie[],
  origins: readonly string[],
): DirectPlayFilm[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];

  const sources = value as Record<string, unknown>;
  return movies.flatMap(({ sourceOrigin, ...movie }) => {
    const playback = parseDirectPlayback(sources, movie.id, sourceOrigin, origins);
    return playback ? [{ ...movie, previewType: 'hls', direct: true, ...playback }] : [];
  });
}

export function parseDirectPlayback(
  sources: SourceMap,
  id: string,
  sourceOrigin: string,
  origins: readonly string[],
  primaryOnly = false,
): Pick<DirectPlayFilm, 'previewUrl' | 'sources'> | null {
  if (!Object.hasOwn(sources, id)) return null;
  return parseDirectPlaybackValue(sources[id], id, sourceOrigin, origins, primaryOnly);
}

export function parseDirectPlaybackValue(
  raw: unknown,
  id: string,
  sourceOrigin: string,
  origins: readonly string[],
  primaryOnly = false,
): Pick<DirectPlayFilm, 'previewUrl' | 'sources'> | null {
  if (typeof raw === 'string') {
    const previewUrl = validatedSource(raw, origins, sourceOrigin);
    return previewUrl ? { previewUrl } : null;
  }
  if (!Array.isArray(raw) || !raw.length) return null;
  // 主线须匹配目录声明的来源。仅判断集号是否存在时，无需展开备用线路。
  const primary = parseLine(raw[0], origins, sourceOrigin, id);
  if (!primary) return null;
  if (primaryOnly || raw.length === 1) return { previewUrl: primary.url };
  const lines = [primary];
  const seen = new Set([primary.url]);
  for (let index = 1; index < raw.length; index++) {
    const line = parseLine(raw[index], origins, undefined, id);
    if (!line || seen.has(line.url)) continue;
    seen.add(line.url);
    lines.push(line);
  }
  return { previewUrl: primary.url, ...(lines.length > 1 ? { sources: lines } : {}) };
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

const definitions = new Map(directMovies.map(movie => [movie.id, movie]));
let summaryCache: { version: string; movies: DirectPlayFilm[] } | undefined;

function managedMovie(id: string, raw: unknown): DirectMovie | undefined {
  if (!isManagedWorkId(id) || !isManagedRecord(raw) || !isManagedOrigin(raw.sourceOrigin)) return undefined;
  const header = readManagedHeader(raw, id);
  if (!header || !isManagedPoster(header.posterUrl)) return undefined;
  return { ...header, sourceOrigin: raw.sourceOrigin };
}

export function loadDirectMovies(): DirectPlayFilm[] {
  const store = getDirectSourceStore();
  if (!store) return [];
  const version = store.version;
  if (summaryCache?.version === version) return summaryCache.movies;
  const catalogue = [...directMovies];
  for (const [id, value] of store.managedCatalogue?.('movie') ?? []) {
    if (definitions.has(id)) continue;
    const movie = managedMovie(id, value);
    if (movie) catalogue.push(movie);
  }
  const movies = catalogue.flatMap(({ sourceOrigin, ...movie }) => {
    const primary = store.primaries(movie.id).get(movie.id);
    const playback = parseDirectPlaybackValue(primary, movie.id, sourceOrigin, directMovieOrigins);
    return playback ? [{ ...movie, previewType: 'hls' as const, direct: true as const, ...playback }] : [];
  });
  summaryCache = { version, movies };
  return movies;
}

export function loadDirectMovieById(id: string): DirectPlayFilm | undefined {
  const compiled = definitions.get(id);
  if (!compiled && !isManagedWorkId(id)) return undefined;
  const store = getDirectSourceStore();
  if (!store) return undefined;
  const definition = compiled ?? managedMovie(id, store.getManagedWork?.('movie', id));
  if (!definition) return undefined;
  const { sourceOrigin, ...movie } = definition;
  const playback = parseDirectPlaybackValue(store.get(id), id, sourceOrigin, directMovieOrigins);
  return playback ? { ...movie, previewType: 'hls', direct: true, ...playback } : undefined;
}
