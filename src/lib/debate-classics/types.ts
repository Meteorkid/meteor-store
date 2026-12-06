import { z } from 'zod';

/**
 * 经典辩题「完整全场」的内容协议。
 *
 * 和 `debate-transcripts` 里的单篇发言不同：一条记录是一场完整比赛，
 * 按立论、质询、自由辩论、结辩拆成 stage；每个 stage 里再按发言回合拆 turn。
 * 这样既能保留对话的攻防节奏，也能让中英文在同一回合内对齐。
 */

const LocalizedTextSchema = z.object({
  zh: z.string().trim().min(1).max(400),
  en: z.string().trim().min(1).max(600),
}).strict();

export const ClassicTurnSchema = z.object({
  side: z.enum(['aff', 'neg', 'host']),
  zh: z.string().trim().min(1).max(4000),
  en: z.string().trim().min(1).max(6000),
}).strict();
export type ClassicTurn = z.infer<typeof ClassicTurnSchema>;

export const ClassicStageSchema = z.object({
  id: z.string().trim().regex(/^[a-z0-9-]{2,40}$/),
  kind: z.enum(['opening', 'cross', 'free', 'closing']),
  label: LocalizedTextSchema,
  title: LocalizedTextSchema,
  duration: z.string().trim().regex(/^\d{1,2}:\d{2}$/),
  turns: z.array(ClassicTurnSchema).min(1).max(40),
}).strict();
export type ClassicStage = z.infer<typeof ClassicStageSchema>;

export const ClassicClashSchema = z.object({
  title: LocalizedTextSchema,
  zh: z.string().trim().min(1).max(600),
  en: z.string().trim().min(1).max(900),
}).strict();
export type ClassicClash = z.infer<typeof ClassicClashSchema>;

export const ClassicDebateSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]{3,80}$/),
  year: z.number().int().min(1990).max(2100),
  origin: LocalizedTextSchema,
  motion: LocalizedTextSchema,
  affirmative: LocalizedTextSchema,
  negative: LocalizedTextSchema,
  title: LocalizedTextSchema,
  summary: z.string().trim().min(1).max(600),
  summaryEn: z.string().trim().min(1).max(900),
  tags: z.array(z.string().trim().min(1).max(20)).min(2).max(6),
  stages: z.array(ClassicStageSchema).length(7),
  clashes: z.array(ClassicClashSchema).length(3),
  judgeNoteZh: z.string().trim().min(1).max(600),
  judgeNoteEn: z.string().trim().min(1).max(900),
  sourceNote: LocalizedTextSchema,
  sourceUrl: z.string().trim().url(),
}).strict();
export type ClassicDebate = z.infer<typeof ClassicDebateSchema>;

/** 按年份升序；同年按 slug 稳定排序。 */
export function compareClassicDebates(a: ClassicDebate, b: ClassicDebate): number {
  if (a.year !== b.year) return a.year - b.year;
  return a.slug.localeCompare(b.slug);
}

/** 粗略阅读时长：中文 400 字/分钟，至少 1 分钟。 */
export function classicReadingMinutes(entry: ClassicDebate): number {
  const chars = entry.stages.reduce(
    (total, stage) => total + stage.turns.reduce((sum, turn) => sum + turn.zh.length, 0),
    0,
  );
  return Math.max(1, Math.round(chars / 400));
}
