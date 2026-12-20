import seriesData from './tv-direct-series.json';

type Label = { zh: string; en: string };

export type DirectSeriesDefinition = {
  id: string;
  title: Label;
  posterUrl: string;
  year?: number | null;
  genres?: readonly Label[];
  tags?: readonly Label[];
  episodes: readonly { number: number; sourceOrigin: string }[];
};

// 目录数据独立存放，避免 TypeScript 为数万个分集推导巨型联合类型。
export const directSeriesDefinitions = seriesData as unknown as readonly DirectSeriesDefinition[];
