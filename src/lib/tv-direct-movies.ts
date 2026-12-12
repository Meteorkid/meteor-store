import { readFileSync, statSync } from 'node:fs';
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
type SourceMap = Record<string, unknown>;
let cachedSources: { version: string; sources: SourceMap } | undefined;

// 同一份私有配置同时供电影、剧集与选集使用。发布会用原子替换更新文件，
// 因此每次读取都核对文件身份和纳秒时间，不靠固定的过期时间保留旧线路。
export function readDirectSources(): SourceMap | null {
  try {
    const stat = statSync(sourcesFile, { bigint: true });
    const version = [stat.dev, stat.ino, stat.size, stat.mtimeNs, stat.ctimeNs].join(':');
    if (cachedSources?.version === version) return cachedSources.sources;
    cachedSources = undefined;
    const sources: unknown = JSON.parse(readFileSync(sourcesFile, 'utf8'));
    if (!sources || typeof sources !== 'object' || Array.isArray(sources)) return null;
    cachedSources = { version, sources: sources as SourceMap };
    return cachedSources.sources;
  } catch {
    cachedSources = undefined;
    return null;
  }
}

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
  const raw = sources[id];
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

// 片源配置只供通过影院鉴权的服务端页面读取。
export function loadDirectMovies(): DirectPlayFilm[] {
  return parseDirectMovieSources(readDirectSources(), directMovies, directMovieOrigins);
}
