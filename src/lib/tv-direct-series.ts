import { directMovieOrigins } from '@/data/tv-direct-movies';
import { directSeriesDefinitions, type DirectSeriesDefinition } from '@/data/tv-direct-series';
import { parseDirectPlayback, readDirectSources, type DirectPlayFilm } from './tv-direct-movies';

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

type SeriesMode = 'full' | 'summary';
const summaries = new WeakMap<Record<string, unknown>, DirectSeries[]>();

export function parseDirectSeriesSources(
  value: unknown,
  definitions: readonly DirectSeriesDefinition[],
  origins: readonly string[],
  mode: SeriesMode = 'full',
): DirectSeries[] {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return [];
  const sources = value as Record<string, unknown>;
  return definitions.flatMap(({ episodes, ...series }) => {
    const usableEpisodes: DirectSeriesEpisode[] = [];
    const episodeNumbers: number[] | undefined = mode === 'summary' ? [] : undefined;
    const ordered = episodes.filter(item => Number.isSafeInteger(item.number) && item.number > 0)
      .sort((a, b) => a.number - b.number);
    let previous = 0;
    for (const { number, sourceOrigin } of ordered) {
      if (number === previous) continue;
      previous = number;
      const id = `${series.id}-ep-${number}`;
      const numberOnly = mode === 'summary' && usableEpisodes.length > 0;
      const playback = parseDirectPlayback(sources, id, sourceOrigin, origins, numberOnly);
      if (!playback) continue;
      episodeNumbers?.push(number);
      if (numberOnly) continue;
      usableEpisodes.push({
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
      });
    }
    if (!usableEpisodes.length) return [];
    return [{ ...series, episodes: usableEpisodes, ...(episodeNumbers ? { episodeNumbers } : {}) }];
  });
}

// 保留旧调用方的全量结果。只有摘要可复用，换源时随源文件快照一起失效。
export function loadDirectSeries(mode: SeriesMode = 'full'): DirectSeries[] {
  const sources = readDirectSources();
  if (!sources) return [];
  const cached = mode === 'summary' && summaries.get(sources);
  if (cached) return cached;
  const result = parseDirectSeriesSources(sources, directSeriesDefinitions, directMovieOrigins, mode);
  if (mode === 'summary') summaries.set(sources, result);
  return result;
}

export function loadDirectSeriesById(id: string): DirectSeries | undefined {
  const definition = directSeriesDefinitions.find(series => series.id === id);
  if (!definition) return undefined;
  return parseDirectSeriesSources(readDirectSources(), [definition], directMovieOrigins)[0];
}
