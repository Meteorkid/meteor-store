import { z } from 'zod';
import { ClassicStageSchema, type ClassicStage } from '@/lib/debate-classics/types';

/**
 * 辩论双语文稿的内容协议。
 *
 * 一条记录 = 一场完整结辩：中文原声逐段转写 + 英文逐段对照。
 * 不存 Markdown，也不做摘要；segment 是阅读与对齐的最小单位。
 *
 * 为什么是「段」而不是「句」：现场发言没有标点，硬切成句会让中英文
 * 在换行处错位。按说话人自然停顿分段，两边各自成段，读起来才是并排的。
 */

const LocalizedTextSchema = z.object({
  zh: z.string().trim().min(1).max(400),
  en: z.string().trim().min(1).max(600),
}).strict();

export const DebateSegmentSchema = z.object({
  /** 该段起始时间码，mm:ss；只标段首，不假装精确到每一句 */
  time: z.string().trim().regex(/^(\d{2}:\d{2}|--:--)$/),
  zh: z.string().trim().min(1).max(3000),
  en: z.string().trim().min(1).max(5000),
}).strict();
export type DebateSegment = z.infer<typeof DebateSegmentSchema>;

export const DebateNoteSchema = z.object({
  term: LocalizedTextSchema,
  body: z.string().trim().min(1).max(1200),
  bodyEn: z.string().trim().min(1).max(1600),
}).strict();
export type DebateNote = z.infer<typeof DebateNoteSchema>;

export const DebateKeyPhraseSchema = z.object({
  zh: z.string().trim().min(1).max(80),
  en: z.string().trim().min(1).max(160),
  note: z.string().trim().min(1).max(500),
  noteEn: z.string().trim().min(1).max(700),
}).strict();
export type DebateKeyPhrase = z.infer<typeof DebateKeyPhraseSchema>;
export const DebateQuoteSchema = z.object({
  zh: z.string().trim().min(1).max(300),
  en: z.string().trim().min(1).max(600),
  noteZh: z.string().trim().min(1).max(800),
  noteEn: z.string().trim().min(1).max(1000),
}).strict();
export type DebateQuote = z.infer<typeof DebateQuoteSchema>;


export const DebateTranscriptSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]{3,80}$/),
  year: z.number().int().min(2000).max(2100),
  /** 已知的比赛/发布日；不知道就留空，不编日期 */
  date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  title: LocalizedTextSchema,
  topic: LocalizedTextSchema,
  event: LocalizedTextSchema,
  side: LocalizedTextSchema,
  team: LocalizedTextSchema.optional(),
  speaker: LocalizedTextSchema,
  duration: z.string().trim().regex(/^\d{1,2}:\d{2}$/),
  /** 综艺或名场面只收了其中一段，页面上要明确标注“节选” */
  excerpt: z.boolean().optional(),
  /** 主题模拟：借用公开辩题做学习整理，不是现场实录；页面必须标“主题模拟”而不是“节选” */
  study: z.boolean().optional(),
  /** full 表示这场按正反方完整回合展开；旧数据不带这个字段，按节选处理 */
  format: z.enum(['excerpt', 'full', 'study']).optional(),
  /** 完整全场的双方站位；只有 format=full 时写入 */
  affirmative: LocalizedTextSchema.optional(),
  negative: LocalizedTextSchema.optional(),
  /** 例如“新国辩 4v4 · 完整全场”“《奇葩说》完整节目流程” */
  formatLabel: LocalizedTextSchema.optional(),
  /** 这份全场稿的依据与改动边界，不能把整理稿冒充逐字听写 */
  sourceNote: LocalizedTextSchema.optional(),
  /** 完整全场的七个阶段；旧的单篇发言没有这个字段 */
  stages: z.array(ClassicStageSchema).length(7).optional(),
  videoUrl: z.string().trim().url(),
  videoLabel: z.string().trim().min(1).max(80),
  summary: z.string().trim().min(1).max(500),
  summaryEn: z.string().trim().min(1).max(700),
  tags: z.array(z.string().trim().min(1).max(20)).min(1).max(6),
  segments: z.array(DebateSegmentSchema).min(4).max(40),
  notes: z.array(DebateNoteSchema).min(2).max(8),
  keyPhrases: z.array(DebateKeyPhraseSchema).min(3).max(8),
  takeaways: z.array(z.string().trim().min(1).max(200)).min(2).max(4),
  takeawaysEn: z.array(z.string().trim().min(1).max(300)).min(2).max(4),
}).strict().superRefine((entry, ctx) => {
  if (entry.format === 'full') {
    if (!entry.stages) {
      ctx.addIssue({ code: 'custom', path: ['stages'], message: '完整全场缺少 stages' });
    }
    if (!entry.affirmative) {
      ctx.addIssue({ code: 'custom', path: ['affirmative'], message: '完整全场缺少正方站位' });
    }
    if (!entry.negative) {
      ctx.addIssue({ code: 'custom', path: ['negative'], message: '完整全场缺少反方站位' });
    }
    if (!entry.formatLabel) {
      ctx.addIssue({ code: 'custom', path: ['formatLabel'], message: '完整全场缺少赛制标签' });
    }
    if (!entry.sourceNote) {
      ctx.addIssue({ code: 'custom', path: ['sourceNote'], message: '完整全场缺少来源说明' });
    }
  }
  if (entry.study) {
    if (entry.format === 'full') {
      ctx.addIssue({ code: 'custom', path: ['study'], message: '主题整理不能标为完整全场' });
    }
    if (!entry.excerpt) {
      ctx.addIssue({ code: 'custom', path: ['excerpt'], message: '主题整理必须同时标为节选' });
    }
    if (entry.format === 'study' && !entry.sourceNote) {
      ctx.addIssue({ code: 'custom', path: ['sourceNote'], message: '主题整理缺少来源说明' });
    }
  }
  if (entry.format === 'study' && !entry.study) {
    ctx.addIssue({ code: 'custom', path: ['study'], message: 'study 格式必须标记 study' });
  }
  if (entry.stages && entry.format !== 'full' && entry.format !== 'study') {
    ctx.addIssue({ code: 'custom', path: ['format'], message: '带 stages 的条目必须标为 full 或 study' });
  }
});
export type DebateTranscript = z.infer<typeof DebateTranscriptSchema>;
export type DebateFullStage = ClassicStage;

/** 按年份升序，同年有确切日期的排在无日期之前，再按 slug 稳定排序。 */
export function compareDebateTranscripts(a: DebateTranscript, b: DebateTranscript): number {
  if (a.year !== b.year) return a.year - b.year;
  const aDate = a.date ?? '';
  const bDate = b.date ?? '';
  if (aDate !== bDate) {
    if (!aDate) return 1;
    if (!bDate) return -1;
    return aDate < bDate ? -1 : 1;
  }
  return a.slug.localeCompare(b.slug);
}

export function debateTitle(entry: DebateTranscript, locale: 'zh' | 'en'): string {
  return entry.title[locale];
}

export function debateSummary(entry: DebateTranscript, locale: 'zh' | 'en'): string {
  return locale === 'en' ? entry.summaryEn : entry.summary;
}

/** 用中文赛事名判断栏目系列，避免英文页因本地化后的赛事名不同而漏筛。 */
export function debateSeries(entry: DebateTranscript): 'xin' | 'qipa' | null {
  if (entry.event.zh.includes('新国辩') || entry.event.zh.includes('国际华语辩论邀请赛')) return 'xin';
  if (entry.event.zh.includes('奇葩说')) return 'qipa';
  return null;
}
