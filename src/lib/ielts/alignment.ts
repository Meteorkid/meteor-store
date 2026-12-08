import { readFile } from 'node:fs/promises';
import path from 'node:path';

/** 离线生成的逐词对齐：z/e 是带标点的完整 token 序列，zl/el 是双向词索引。 */
export interface IeltsAlignmentSide {
  z: string[];
  zc: number[];
  e: string[];
  ec: number[];
  zl: number[][];
  el: number[][];
}

export interface IeltsAlignmentSegment {
  low?: IeltsAlignmentSide;
  high?: IeltsAlignmentSide;
}

export interface IeltsAlignment {
  v: number;
  segments: IeltsAlignmentSegment[];
}

/** 只为仓库里的精选 100 篇提供；后台新生成的 pair 没有文件时返回 null，页面回退纯文本。 */
export async function loadIeltsAlignment(slug: string): Promise<IeltsAlignment | null> {
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) return null;
  try {
    const file = path.join(process.cwd(), 'src', 'data', 'ielts', 'alignments', `${slug}.json`);
    return JSON.parse(await readFile(file, 'utf8')) as IeltsAlignment;
  } catch {
    return null;
  }
}
