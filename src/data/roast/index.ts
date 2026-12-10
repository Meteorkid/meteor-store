import type { RoastArea, RoastLine } from './types';
import { roastLines01 } from './lines-01';
import { roastLines02 } from './lines-02';
import { roastLines03 } from './lines-03';
import { roastLines04 } from './lines-04';
import { roastLines05 } from './lines-05';
import { roastLines06 } from './lines-06';
import { roastLines07 } from './lines-07';
import { roastLines08 } from './lines-08';
import { roastLines09 } from './lines-09';
import { roastLines10 } from './lines-10';
import { roastLinesEn01 } from './lines-en-01';
import { roastLinesEn02 } from './lines-en-02';
import { roastLinesEn03 } from './lines-en-03';
import { roastLinesEn04 } from './lines-en-04';
import { roastLinesEn05 } from './lines-en-05';
import { roastLinesEn06 } from './lines-en-06';
import { roastLinesEn07 } from './lines-en-07';
import { roastLinesEn08 } from './lines-en-08';
import { roastLinesEn09 } from './lines-en-09';
import { roastLinesEn10 } from './lines-en-10';

export * from './types';

/**
 * 1000 条锐评弹幕，按批次顺序拼接。
 *
 * 顺序有意义：前几批是用户第一眼会看到的导航与首屏，越往后越细。
 * 抽样时按「批次权重」抽，保证新访客先看到容易共鸣的，而不是一上来就吐槽法务条款。
 */
export const roastLines: RoastLine[] = [
  ...roastLines01,
  ...roastLines02,
  ...roastLines03,
  ...roastLines04,
  ...roastLines05,
  ...roastLines06,
  ...roastLines07,
  ...roastLines08,
  ...roastLines09,
  ...roastLines10,
];

/** 按区域建索引，回复卡里显示「同类吐槽」时用 */
export const roastLinesByArea: Record<RoastArea, RoastLine[]> = roastLines.reduce(
  (acc, line) => {
    (acc[line.area] ??= []).push(line);
    return acc;
  },
  {} as Record<RoastArea, RoastLine[]>,
);

/**
 * 英文 1000 条，独立撰写，不是中文版的翻译。
 *
 * 编号 e001–e1000，区域分布与中文一致，但每条都对着英文站的真实文案重写：
 * “Learn & explore” 的断句、“¥9/mo” 的货币问题、“White Tiger · Manual” 的三段式眉标，
 * 这些毛病在中文站根本不存在。机器翻译会把这些全磨平。
 */
export const roastLinesEn: RoastLine[] = [
  ...roastLinesEn01,
  ...roastLinesEn02,
  ...roastLinesEn03,
  ...roastLinesEn04,
  ...roastLinesEn05,
  ...roastLinesEn06,
  ...roastLinesEn07,
  ...roastLinesEn08,
  ...roastLinesEn09,
  ...roastLinesEn10,
];

export const roastLinesByAreaEn: Record<RoastArea, RoastLine[]> = roastLinesEn.reduce(
  (acc, line) => {
    (acc[line.area] ??= []).push(line);
    return acc;
  },
  {} as Record<RoastArea, RoastLine[]>,
);

/** 按语言取对应牌堆；未知语言回落到中文（目前只有 zh/en 两套） */
export function getRoastLines(locale: string): RoastLine[] {
  return locale === 'en' ? roastLinesEn : roastLines;
}

/** 首页与营销页优先展示的区域，越靠前越容易被抽到 */
export const ROAST_PRIORITY_AREAS: RoastArea[] = [
  'nav',
  'hero',
  'home',
  'pricing',
  'product',
  'global',
  'blog',
  'study',
  'daily',
  'account',
  'docs',
  'legal',
  'tv',
];
