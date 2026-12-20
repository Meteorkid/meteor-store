import { directMovieOrigins } from '@/data/tv-direct-movies';
import { directSeriesDefinitions, type DirectSeriesDefinition } from '@/data/tv-direct-series';
import { parseDirectPlayback, parseDirectPlaybackValue, type DirectPlayFilm } from './tv-direct-movies';
import { getDirectSourceStore } from './tv-direct-source-store';
import {
  isManagedOrigin, isManagedPoster, isManagedRecord, isManagedWorkId, readManagedHeader,
} from './tv-managed-catalogue';

export type DirectSeriesEpisode = DirectPlayFilm & {
  seriesId: string;
  episode: string;
  episodeNumber: number;
};

export type DirectSeries = Omit<DirectSeriesDefinition, 'episodes'> & {
  episodes: DirectSeriesEpisode[];
  /** 目录摘要只展开首个有效分集，真实集号可不连续。 */
  episodeNumbers?: number[];
};

type SeriesHeader = Omit<DirectSeriesDefinition, 'episodes'>;
type SeriesMode = 'full' | 'summary';
type PlaybackLookup = (id: string, origin: string) => ReturnType<typeof parseDirectPlayback>;

const definitions = new Map(directSeriesDefinitions.map(series => [series.id, series]));
let cachedSummary: { version: string; result: DirectSeries[] } | undefined;

function withManagedEpisodes(id: string, raw: unknown): DirectSeriesDefinition | undefined {
  const compiled = definitions.get(id);
  if (!isManagedRecord(raw) || !Array.isArray(raw.episodes)) return compiled;
  const header = readManagedHeader(raw, id);
  if (!header) return compiled;
  if (compiled) {
    if (header.title.zh !== compiled.title.zh || header.title.en !== compiled.title.en ||
        header.year !== compiled.year || header.posterUrl !== compiled.posterUrl) return compiled;
  } else if (!isManagedWorkId(id) || !isManagedPoster(header.posterUrl)) {
    return undefined;
  }
  const episodes = [...(compiled?.episodes ?? [])];
  const numbers = new Set(episodes.map(episode => episode.number));
  for (const row of raw.episodes) {
    if (!isManagedRecord(row) || typeof row.number !== 'number' || !Number.isSafeInteger(row.number) ||
        row.number <= 0 || numbers.has(row.number) || !isManagedOrigin(row.sourceOrigin)) continue;
    episodes.push({ number: row.number, sourceOrigin: row.sourceOrigin });
    numbers.add(row.number);
  }
  return episodes.length ? { ...(compiled ?? header), episodes } : undefined;
}

function episodeResult(
  series: SeriesHeader,
  id: string,
  number: number,
  playback: NonNullable<ReturnType<PlaybackLookup>>,
): DirectSeriesEpisode {
  return {
    ...series,
    id,
    seriesId: series.id,
    episode: String(number),
    episodeNumber: number,
    title: {
      zh: `${series.title.zh} · 第 ${number} 集`,
      en: `${series.title.en} · Episode ${number}`,
    },
    genres: series.genres ? [...series.genres] : undefined,
    tags: series.tags ? [...series.tags] : undefined,
    previewType: 'hls',
    direct: true,
    ...playback,
  };
}

function readSeries(
  { episodes, ...series }: DirectSeriesDefinition,
  lookup: PlaybackLookup,
  mode: SeriesMode,
): DirectSeries | undefined {
  const usableEpisodes: DirectSeriesEpisode[] = [];
  const episodeNumbers: number[] = [];
  const ordered = episodes.filter(item => Number.isSafeInteger(item.number) && item.number > 0)
    .sort((a, b) => a.number - b.number);
  let previous = 0;
  for (const { number, sourceOrigin } of ordered) {
    if (number === previous) continue;
    previous = number;
    const id = `${series.id}-ep-${number}`;
    const playback = lookup(id, sourceOrigin);
    if (!playback) continue;
    if (mode === 'summary') {
      episodeNumbers.push(number);
      if (usableEpisodes.length) continue;
    }
    usableEpisodes.push(episodeResult(series, id, number, playback));
  }
  if (!usableEpisodes.length) return undefined;
  return { ...series, episodes: usableEpisodes, ...(mode === 'summary' ? { episodeNumbers } : {}) };
}

export function parseDirectSeriesSources(
  value: unknown,
  catalogue: readonly DirectSeriesDefinition[],
  origins: readonly string[],
  mode: SeriesMode = 'full',
): DirectSeries[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];
  const sources = value as Record<string, unknown>;
  return catalogue.flatMap(definition => {
    const result = readSeries(definition, (id, origin) =>
      parseDirectPlayback(sources, id, origin, origins, mode === 'summary'), mode);
    return result ? [result] : [];
  });
}

function summarizeSeries(
  definition: DirectSeriesDefinition,
  store: NonNullable<ReturnType<typeof getDirectSourceStore>>,
  mode: 'summary' = 'summary',
): DirectSeries | undefined {
  // 按作品读取主线路索引。首屏只保留真实集号和首集的主线路。
  const primaries = store.primaries(definition.id);
  return readSeries(definition, (id, origin) =>
    parseDirectPlaybackValue(primaries.get(id), id, origin, directMovieOrigins, true), mode);
}

export function loadDirectSeries(mode: 'summary' = 'summary'): DirectSeries[] {
  const store = getDirectSourceStore();
  if (!store) {
    cachedSummary = undefined;
    return [];
  }
  const version = store.version;
  if (cachedSummary?.version === version) return cachedSummary.result;
  const catalogue = new Map(definitions);
  for (const [id, raw] of store.managedCatalogue?.('series') ?? []) {
    const definition = withManagedEpisodes(id, raw);
    if (definition) catalogue.set(id, definition);
  }
  const result = [...catalogue.values()].flatMap(definition => {
    const summary = summarizeSeries(definition, store, mode);
    return summary ? [summary] : [];
  });
  cachedSummary = { version, result };
  return result;
}

export function loadDirectSeriesById(id: string, mode: SeriesMode = 'full'): DirectSeries | undefined {
  if (!definitions.has(id) && !isManagedWorkId(id)) return undefined;
  const store = getDirectSourceStore();
  if (!store) return undefined;
  const definition = withManagedEpisodes(id, store.getManagedWork?.('series', id));
  if (!definition) return undefined;
  if (mode === 'summary') return summarizeSeries(definition, store);
  // 旧客户端可读取单部剧的详细选集，查询仍限制在该剧的已知集号。
  return readSeries(definition, (key, origin) =>
    parseDirectPlaybackValue(store.get(key), key, origin, directMovieOrigins), mode);
}

export function loadDirectEpisode(id: string, number: number): DirectSeriesEpisode | undefined {
  const compiled = definitions.get(id);
  if ((!compiled && !isManagedWorkId(id)) || !Number.isSafeInteger(number) || number <= 0) return undefined;
  const store = getDirectSourceStore();
  if (!store) return undefined;
  const definition = compiled?.episodes.some(episode => episode.number === number)
    ? compiled
    : withManagedEpisodes(id, store.getManagedWork?.('series', id));
  if (!definition) return undefined;
  const { episodes, ...series } = definition;
  const wanted = episodes.find(episode => episode.number === number);
  if (!wanted) return undefined;
  const key = `${id}-ep-${number}`;
  const playback = parseDirectPlaybackValue(store.get(key), key, wanted.sourceOrigin, directMovieOrigins);
  return playback ? episodeResult(series, key, number, playback) : undefined;
}
