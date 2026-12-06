import raw from './tv-classics.json';
import type { TvRankingExternalItem } from './tv-rankings';

export type TvClassicItem = TvRankingExternalItem & {
  /** 策展用的稳定键，方便脚本和测试定位条目。 */
  key: string;
  /** 片库里能直接播放的条目；没有就只展示评分。 */
  libraryId?: string;
};

/** 50 部影史经典，按策展顺序排列；不参与每日 Top250 抓取覆盖。 */
export const tvClassics = raw as TvClassicItem[];

/** 经典片单固定，评分是本快照的豆瓣值。 */
export const tvClassicsUpdated = {
  zh: '2026-12 评分快照',
  en: 'Dec 2026 ratings snapshot',
} as const;
