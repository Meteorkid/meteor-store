import type { DirectSeries, DirectSeriesEpisode } from '@/lib/tv-direct-series';
import type { DirectPlayFilm } from '@/lib/tv-direct-movies';
import type { TvWatchData } from '@/lib/tv/watch-state';

export type WatchedEpisode = Pick<DirectSeries, 'posterUrl' | 'title' | 'year' | 'genres' | 'tags'> & {
  id: string;
  seriesId: string;
  episode: string;
  episodeNumber: number;
  previewType: 'episode-reference';
};

type SeriesProgress = { lastId: string; resumeId: string; updatedAt: number };

export function isStarted(value: TvWatchData['progress'][string] | undefined): boolean {
  return Boolean(value && value.current > 8 && value.current < value.duration - 8);
}

export function episodeCount(series: DirectSeries): number {
  return series.episodeNumbers?.length ?? series.episodes.length;
}

export function getEpisodeNumbers(series: DirectSeries): readonly number[] {
  return series.episodeNumbers ?? series.episodes.map(episode => episode.episodeNumber);
}

export function episodeReference(series: DirectSeries, number: number): WatchedEpisode {
  return {
    id: `${series.id}-ep-${number}`,
    seriesId: series.id,
    episode: String(number),
    episodeNumber: number,
    previewType: 'episode-reference',
    title: {
      zh: `${series.title.zh} · 第 ${number} 集`,
      en: `${series.title.en} · Episode ${number}`,
    },
    posterUrl: series.posterUrl,
    year: series.year,
    genres: series.genres,
    tags: series.tags,
  };
}

/** 只展开有观看记录的集。展示条目没有可播放地址，播放前必须按精确 ID 取回分集。 */
export function indexWatchedEpisodes(
  catalog: ReadonlyMap<string, DirectSeries>,
  history: TvWatchData['history'],
  progress: TvWatchData['progress'],
) {
  const byEpisode = new Map<string, WatchedEpisode>();
  const bySeries = new Map<string, SeriesProgress>();
  for (const id of new Set([...Object.keys(history), ...Object.keys(progress)])) {
    const match = /^(.+)-ep-([1-9]\d*)$/.exec(id);
    if (!match) continue;
    const series = catalog.get(match[1]);
    const number = Number(match[2]);
    if (!series || !Number.isSafeInteger(number)) continue;
    const numbers = getEpisodeNumbers(series);
    const index = numbers.indexOf(number);
    if (index < 0) continue;
    byEpisode.set(id, episodeReference(series, number));
    const entry = history[id];
    const position = progress[id];
    if (!entry?.finished && !isStarted(position)) continue;
    const updatedAt = Math.max(entry?.lastWatchedAt ?? 0, position?.updatedAt ?? 0);
    if (updatedAt <= (bySeries.get(series.id)?.updatedAt ?? 0)) continue;
    const finished = entry?.finished && entry.lastWatchedAt >= (position?.updatedAt ?? 0);
    const next = finished ? numbers[index + 1] : undefined;
    bySeries.set(series.id, {
      lastId: id,
      resumeId: next === undefined ? id : `${series.id}-ep-${next}`,
      updatedAt,
    });
  }
  return { byEpisode, bySeries };
}

/** 只有整剧入口可以选择首集。历史记录、续播和选集指定的集已失效时提示重选。 */
export function selectedEpisodeNumber(series: DirectSeries, episodeId?: string): number | undefined {
  const numbers = getEpisodeNumbers(series);
  if (episodeId === undefined) return numbers[0];
  const prefix = `${series.id}-ep-`;
  if (!episodeId.startsWith(prefix)) return;
  const number = Number(episodeId.slice(prefix.length));
  if (Number.isSafeInteger(number) && episodeId === prefix + number && numbers.includes(number)) return number;
}

export async function fetchDirectPlayback(
  id: string,
  episodeNumber: number | undefined,
  signal: AbortSignal,
  request: typeof fetch = fetch,
): Promise<DirectSeriesEpisode | DirectPlayFilm> {
  const params = new URLSearchParams({ id });
  if (episodeNumber === undefined) params.set('movie', '1');
  else params.set('episode', String(episodeNumber));

  const response = await request(`/api/tv/episodes?${params}`, { cache: 'no-store', signal });
  if (!response.ok) throw new Error('Playback metadata unavailable');
  const data = await response.json() as { episode?: DirectSeriesEpisode; movie?: DirectPlayFilm } | null;
  if (episodeNumber === undefined) {
    const movie = data?.movie;
    if (movie?.id === id && movie.direct && movie.previewType === 'hls' && movie.previewUrl) return movie;
  } else {
    const episode = data?.episode;
    if (episode?.seriesId === id && episode.episodeNumber === episodeNumber && episode.id === `${id}-ep-${episodeNumber}`
      && episode.direct && episode.previewType === 'hls' && episode.previewUrl) return episode;
  }
  throw new Error('Unexpected playback metadata');
}
