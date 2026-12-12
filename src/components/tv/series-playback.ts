import type { DirectSeries, DirectSeriesEpisode } from '@/lib/tv-direct-series';
import type { TvWatchData } from '@/lib/tv/watch-state';

export type WatchedEpisode = Pick<DirectSeries, 'posterUrl' | 'title' | 'year' | 'genres' | 'tags'> & {
  id: string;
  seriesId: string;
  previewType: 'episode-reference';
};

type SeriesProgress = { lastId: string; resumeId: string; updatedAt: number };

export function isStarted(value: TvWatchData['progress'][string] | undefined): boolean {
  return Boolean(value && value.current > 8 && value.current < value.duration - 8);
}

export function episodeCount(series: DirectSeries): number {
  return series.episodeNumbers?.length ?? series.episodes.length;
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
    const numbers = series.episodeNumbers ?? series.episodes.map(episode => episode.episodeNumber);
    const index = numbers.indexOf(number);
    if (index < 0) continue;
    byEpisode.set(id, {
      id,
      seriesId: series.id,
      previewType: 'episode-reference',
      title: {
        zh: `${series.title.zh} · 第 ${number} 集`,
        en: `${series.title.en} · Episode ${number}`,
      },
      posterUrl: series.posterUrl,
      year: series.year,
      genres: series.genres,
      tags: series.tags,
    });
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

/** 整剧入口允许从首个有效集开始；历史卡片或续播指定的集失效时不能误播另一集。 */
export function resolveEpisode(
  series: DirectSeries | null | undefined,
  seriesId: string,
  episodeId?: string,
): DirectSeriesEpisode | undefined {
  if (!series || series.id !== seriesId || !Array.isArray(series.episodes)) return;
  const episode = episodeId ? series.episodes.find(item => item.id === episodeId) : series.episodes[0];
  if (!episode?.previewUrl || episode.seriesId !== seriesId || episode.id !== `${seriesId}-ep-${episode.episodeNumber}`) return;
  return episode;
}
