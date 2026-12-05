import raw from './tv-rankings.json';

export type RankingPeriod = 'week' | 'month' | 'classics' | 'all';
export type RankingKind = 'movie' | 'series' | 'variety';

export type TvRankingSource = {
  name: { zh: string; en: string };
  url: string;
  updatedAt: string;
  updatedLabel: { zh: string; en: string };
};

export type TvRankingExternalItem = {
  id: string;
  title: string;
  originalTitle: string;
  year: number | null;
  poster: string;
  score: number | null;
  scoreCount: number;
  meta: string;
  summary: string;
  url: string;
  /** JSON 里保留豆瓣的原始类型，构建排行榜时再规范成 movie / series / variety。 */
  kind: string;
};

export type TvRankingClassicItem = {
  libraryId: string;
  score: number;
  scoreCount: number;
  url: string;
};

export type TvRankingData = {
  generatedAt: string;
  sources: Record<RankingPeriod, TvRankingSource>;
  week: TvRankingExternalItem[];
  month: TvRankingExternalItem[];
  classics: TvRankingClassicItem[];
  all: TvRankingExternalItem[];
};

/**
 * 豆瓣榜单快照，由 scripts/fetch-tv-rankings.mjs 生成。
 * 页面只读这份数据，不在浏览器里请求豆瓣，避免 CSP、跨域和限流问题。
 */
export const tvRankings: TvRankingData = raw;
