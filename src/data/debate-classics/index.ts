import type { ClassicDebate } from '@/lib/debate-classics/types';
import { humanNatureClassic } from './human-nature';
import { moneySourceClassic } from './money-source';
import { beautyObjectiveClassic } from './beauty-objective';
import { warmthMoralityClassic } from './warmth-morality';

/**
 * 经典辩题完整全场的唯一数据源。
 *
 * 四场按年份排序：1993 人性本善/本恶、1993 温饱与道德、1999 美是客观/主观、
 * 2001 钱是万恶之源。每场都是 7 个 stage 的完整赛制示范，不是赛事逐字稿。
 */
export const classicDebates: ClassicDebate[] = [
  humanNatureClassic,
  warmthMoralityClassic,
  beautyObjectiveClassic,
  moneySourceClassic,
];
