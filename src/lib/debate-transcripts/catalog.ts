import { debateTranscripts } from '@/data/debate-transcripts';
import {
  DebateTranscriptSchema,
  compareDebateTranscripts,
  type DebateTranscript,
} from './types';

/**
 * 辩论双语文稿库：纯静态内容，不读数据库。
 *
 * 这类内容和雅思写作对照不同：没有后台生成、没有「下架」需求，
 * 每一篇都跟着代码评审与测试上线。因此不需要像 `lib/ielts/catalog.ts`
 * 那样做文件与数据库的合并，少一层状态，也就少一类「线上和仓库不一致」。
 *
 * 读取时只校验一次；一篇写坏了只跳过那一篇并报错，不让整库空白。
 */

let cached: DebateTranscript[] | undefined;

export function validDebateTranscripts(): DebateTranscript[] {
  if (cached) return cached;
  const valid: DebateTranscript[] = [];
  for (const entry of debateTranscripts) {
    const parsed = DebateTranscriptSchema.safeParse(entry);
    if (parsed.success) valid.push(parsed.data);
    else console.error('辩论双语文稿内容不合法，已跳过', entry?.slug, parsed.error.issues[0]?.message);
  }
  cached = valid.sort(compareDebateTranscripts);
  return cached;
}

/** 列表按年份升序：2018 → 2019 → 2024 → 2025。 */
export function listDebateTranscripts(): DebateTranscript[] {
  return [...validDebateTranscripts()];
}

export function getDebateTranscript(slug: string): DebateTranscript | null {
  return validDebateTranscripts().find(entry => entry.slug === slug) ?? null;
}

/** 以 slug 为锚找上一篇/下一篇，顺序就是列表顺序。 */
export function debateNeighbors(slug: string): { previous: DebateTranscript | null; next: DebateTranscript | null } {
  const entries = validDebateTranscripts();
  const index = entries.findIndex(entry => entry.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: index > 0 ? entries[index - 1] : null,
    next: index < entries.length - 1 ? entries[index + 1] : null,
  };
}
