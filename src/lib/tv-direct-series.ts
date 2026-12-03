import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { directMovieOrigins, type DirectMovie } from '@/data/tv-direct-movies';
import { directSeriesDefinitions, type DirectSeriesDefinition } from '@/data/tv-direct-series';
import { parseDirectMovieSources, type DirectPlayFilm } from './tv-direct-movies';

export type DirectSeriesEpisode = DirectPlayFilm & {
  seriesId: string;
  episode: string;
  episodeNumber: number;
};

export type DirectSeries = Omit<DirectSeriesDefinition, 'episodes'> & {
  episodes: DirectSeriesEpisode[];
};

const sourcesFile = join(process.cwd(), '.tv-direct-movies.json');

export function parseDirectSeriesSources(
  value: unknown,
  definitions: readonly DirectSeriesDefinition[],
  origins: readonly string[],
): DirectSeries[] {
  return definitions.flatMap(({ episodes, ...series }) => {
    const numbered = new Map<string, number>();
    const catalog: DirectMovie[] = [];
    const ordered = episodes.filter(item => Number.isSafeInteger(item.number) && item.number > 0)
      .sort((a, b) => a.number - b.number);
    for (const { number, sourceOrigin } of ordered) {
      const id = `${series.id}-ep-${number}`;
      if (numbered.has(id)) continue;
      numbered.set(id, number);
      catalog.push({
        ...series,
        id,
        title: {
          zh: `${series.title.zh} · 第 ${number} 集`,
          en: `${series.title.en} · Episode ${number}`,
        },
        genres: series.genres ? [...series.genres] : undefined,
        tags: series.tags ? [...series.tags] : undefined,
        sourceOrigin,
      });
    }
    const usableEpisodes = parseDirectMovieSources(value, catalog, origins).map(episode => {
      const episodeNumber = numbered.get(episode.id)!;
      return { ...episode, seriesId: series.id, episode: String(episodeNumber), episodeNumber };
    });
    return usableEpisodes.length ? [{ ...series, episodes: usableEpisodes }] : [];
  });
}

// 剧集与电影共用私有片源配置，仍只在服务端授权后读取。
export function loadDirectSeries(): DirectSeries[] {
  try {
    return parseDirectSeriesSources(JSON.parse(readFileSync(sourcesFile, 'utf8')), directSeriesDefinitions, directMovieOrigins);
  } catch {
    return [];
  }
}
