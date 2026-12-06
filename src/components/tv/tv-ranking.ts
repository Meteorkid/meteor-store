import { tvFilmPosterUrl, type TvFilm } from '@/data/tv-films';
import type { DirectPlayFilm } from '@/lib/tv-direct-movies';
import type { DirectSeries } from '@/lib/tv-direct-series';
import type {
  RankingKind,
  RankingPeriod,
  TvRankingData,
  TvRankingExternalItem,
} from '@/data/tv-rankings';
import { tvClassics, type TvClassicItem } from '@/data/tv-classics';

export type { RankingPeriod } from '@/data/tv-rankings';
export type RankingFilm = TvFilm | DirectPlayFilm | DirectSeries;

export type RankingEntry = {
  /** 豆瓣条目 id 或片库 id，列表 key 和遥控器定位都用它。 */
  id: string;
  rank: number;
  title: { zh: string; en: string };
  year: number | null;
  poster: string;
  score: number | null;
  scoreCount: number;
  meta: string;
  summary: string;
  /** 经典榜的入选理由；普通周榜/月榜/总榜没有这个字段。 */
  reason?: string;
  /** 豆瓣条目地址；只作为来源数据保留，页面不再用它打开外部网站。 */
  url: string;
  kind: RankingKind;
  /** 片库中能直接播放的条目；null 表示片库未收录，卡片只展示评分。 */
  film: RankingFilm | null;
};

/** 总排行最多展示 250 条；周榜、月榜、经典榜由数据长度自然更短。 */
export const TV_RANKING_LIMIT = 250;

function normalizeTitle(value: string): string {
  return value
    .toLowerCase()
    .replace(/[（(][^)）]*[)）]/g, '')
    .replace(/第[一二三四五六七八九十百零\d]+季$/g, '')
    .replace(/[\s·・:：\-—–_,，.。!?！？'’"“”]/g, '')
    .trim();
}

function titleKeys(title: { zh: string; en: string }, originalTitle?: string): string[] {
  return [...new Set([title.zh, title.en, originalTitle ?? ''].map(normalizeTitle).filter(Boolean))];
}

function filmYear(film: RankingFilm): number | null {
  return typeof film.year === 'number' && Number.isFinite(film.year) ? film.year : null;
}

function filmKind(film: RankingFilm): RankingKind {
  return 'episodes' in film ? 'series' : 'movie';
}

function normalizeKind(kind: string): RankingKind {
  if (kind === 'series' || kind === '剧集' || kind === '电视剧') return 'series';
  if (kind === 'variety' || kind === '综艺') return 'variety';
  return 'movie';
}

function matchFilm(item: TvRankingExternalItem, films: readonly RankingFilm[]): RankingFilm | null {
  const keys = new Set([
    normalizeTitle(item.title),
    normalizeTitle(item.originalTitle),
  ].filter(Boolean));
  if (keys.size === 0) return null;

  const candidates = films.filter(film => {
    const filmKeys = titleKeys(film.title, 'originalTitle' in film ? film.originalTitle : undefined);
    if (!filmKeys.some(key => keys.has(key))) return false;
    const year = filmYear(film);
    // 同名翻拍很多：有年份就要求相差不超过一年；年份缺失时只接受唯一同名结果。
    return item.year == null || year == null || Math.abs(item.year - year) <= 1;
  });
  if (candidates.length === 1) return candidates[0];
  if (candidates.length > 1 && item.year != null) {
    return candidates.find(film => filmYear(film) === item.year) ?? null;
  }
  return null;
}

function externalEntry(
  item: TvRankingExternalItem,
  index: number,
  films: readonly RankingFilm[],
): RankingEntry {
  const film = matchFilm(item, films);
  return {
    id: item.id,
    rank: index + 1,
    title: film
      ? film.title
      : { zh: item.title, en: item.originalTitle || item.title },
    year: item.year ?? (film ? filmYear(film) : null),
    poster: item.poster,
    score: item.score,
    scoreCount: item.scoreCount,
    meta: item.meta,
    summary: item.summary,
    url: item.url,
    kind: film ? filmKind(film) : normalizeKind(item.kind),
    film,
  };
}

function classicEntry(
  item: TvClassicItem,
  index: number,
  films: readonly RankingFilm[],
): RankingEntry {
  const film = item.libraryId
    ? films.find(candidate => candidate.id === item.libraryId) ?? null
    : matchFilm(item, films);
  return {
    id: item.id,
    rank: index + 1,
    title: film ? film.title : { zh: item.title, en: item.originalTitle || item.title },
    year: item.year ?? (film ? filmYear(film) : null),
    poster: item.poster,
    score: item.score,
    scoreCount: item.scoreCount,
    meta: item.meta,
    summary: item.summary,
    reason: item.summary,
    url: item.url,
    kind: film ? filmKind(film) : normalizeKind(item.kind),
    film,
  };
}

/**
 * 排行榜只使用豆瓣榜单快照，不再统计本机观看记录。
 * 周榜来自豆瓣一周口碑电影榜，月榜来自豆瓣实时热门，总榜来自豆瓣 Top250，
 * 经典榜使用独立策展的 50 部影史经典；片库能匹配到的显示可播放，其余静态展示。
 */
export function buildTvRanking(
  data: TvRankingData,
  films: readonly RankingFilm[],
  period: RankingPeriod,
): RankingEntry[] {
  if (period === 'classics') {
    return tvClassics
      .map((item, index) => classicEntry(item, index, films))
      .slice(0, TV_RANKING_LIMIT)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));
  }

  return data[period]
    .map((item, index) => externalEntry(item, index, films))
    .slice(0, TV_RANKING_LIMIT)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}
