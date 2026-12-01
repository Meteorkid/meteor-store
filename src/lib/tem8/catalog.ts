import { tem8Papers } from '@/data/tem8';
import type { Tem8Paper } from './types';

/** 试卷目录：只有随代码上线的卷子，没有数据库依赖。 */
export function listTem8Papers(): Tem8Paper[] {
  return tem8Papers;
}

export function getTem8Paper(slug: string): Tem8Paper | null {
  return tem8Papers.find(paper => paper.slug === slug) ?? null;
}

export { countTem8Words, tem8PaperStats } from './stats';
