import type { TvFilm } from '@/data/tv-films';
import type { DirectPlayFilm } from '@/lib/tv-direct-movies';
import type { DirectSeries } from '@/lib/tv-direct-series';

export type RankingPeriod = 'week' | 'month' | 'classics' | 'all';
export type RankingFilm = TvFilm | DirectPlayFilm | DirectSeries;

export type RankingEntry = {
  film: RankingFilm;
  rank: number;
  /** 本机观看次数；剧集按集累计。 */
  watchCount: number;
  lastWatchedAt: number;
};

type WatchEntry = { lastWatchedAt: number; finished: boolean };
type WatchHistory = Readonly<Record<string, WatchEntry>>;

const DAY = 24 * 60 * 60 * 1000;
export const TV_RANKING_LIMIT = 20;

function isSeries(film: RankingFilm): film is DirectSeries {
  return 'episodes' in film;
}

function isClassic(film: RankingFilm): film is TvFilm {
  return 'collection' in film;
}

function filmYear(film: RankingFilm): number {
  return typeof film.year === 'number' && Number.isFinite(film.year) ? film.year : 0;
}

function watchStats(film: RankingFilm, history: WatchHistory, cutoff: number) {
  if (isSeries(film)) {
    let watchCount = 0;
    let lastWatchedAt = 0;
    for (const episode of film.episodes) {
      const entry = history[episode.id];
      if (!entry || entry.lastWatchedAt < cutoff) continue;
      watchCount += 1;
      lastWatchedAt = Math.max(lastWatchedAt, entry.lastWatchedAt);
    }
    return { watchCount, lastWatchedAt };
  }

  const entry = history[film.id];
  if (!entry || entry.lastWatchedAt < cutoff) return { watchCount: 0, lastWatchedAt: 0 };
  return { watchCount: 1, lastWatchedAt: entry.lastWatchedAt };
}

function classicOrder(film: TvFilm): number {
  return film.featuredOrder ?? Number.MAX_SAFE_INTEGER;
}

function editorialOrder(film: RankingFilm): number {
  if (isSeries(film)) {
    return 10_000 + Math.min(film.episodes.length, 60) * 10 + filmYear(film);
  }
  if (isClassic(film)) {
    return 20_000 + 100 - Math.min(classicOrder(film), 99);
  }
  return 30_000 + filmYear(film);
}

function byEditorial(a: RankingFilm, b: RankingFilm): number {
  return editorialOrder(b) - editorialOrder(a)
    || filmYear(b) - filmYear(a)
    || a.title.zh.localeCompare(b.title.zh, 'zh');
}

/**
 * 排行榜是“本机观看优先”的编辑榜，不是全站播放统计。
 * 周/月榜只把对应时间窗内的观看提到前面；没有记录时用三类片源轮流补位，
 * 避免前二十名被某一类内容占满。经典榜只收公版电影。
 */
export function buildTvRanking(
  films: readonly RankingFilm[],
  history: WatchHistory,
  period: RankingPeriod,
  now: number,
): RankingEntry[] {
  if (period === 'classics') {
    return films.filter(isClassic)
      .sort((a, b) => classicOrder(a) - classicOrder(b) || filmYear(a) - filmYear(b))
      .slice(0, TV_RANKING_LIMIT)
      .map((film, index) => ({ film, rank: index + 1, watchCount: 0, lastWatchedAt: 0 }));
  }

  const safeNow = Number.isFinite(now) ? now : 0;
  const cutoff = period === 'week'
    ? safeNow - 7 * DAY
    : period === 'month'
      ? safeNow - 30 * DAY
      : 0;

  const watched: RankingEntry[] = [];
  const seriesPool: RankingFilm[] = [];
  const classicPool: RankingFilm[] = [];
  const filmPool: RankingFilm[] = [];
  const seen = new Set<string>();

  for (const film of films) {
    if (seen.has(film.id)) continue;
    seen.add(film.id);
    const stats = watchStats(film, history, cutoff);
    if (stats.watchCount > 0) {
      watched.push({ film, rank: 0, ...stats });
    } else if (isSeries(film)) {
      seriesPool.push(film);
    } else if (isClassic(film)) {
      classicPool.push(film);
    } else {
      filmPool.push(film);
    }
  }

  watched.sort((a, b) => b.watchCount - a.watchCount
    || b.lastWatchedAt - a.lastWatchedAt
    || byEditorial(a.film, b.film));
  seriesPool.sort(byEditorial);
  classicPool.sort(byEditorial);
  filmPool.sort(byEditorial);

  const selected = watched.slice(0, TV_RANKING_LIMIT);
  const pools = [seriesPool, classicPool, filmPool];
  let poolIndex = 0;
  while (selected.length < TV_RANKING_LIMIT && pools.some(pool => pool.length > 0)) {
    const pool = pools[poolIndex % pools.length];
    const film = pool.shift();
    if (film) selected.push({ film, rank: 0, watchCount: 0, lastWatchedAt: 0 });
    poolIndex += 1;
  }

  return selected.map((entry, index) => ({ ...entry, rank: index + 1 }));
}
