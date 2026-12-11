import { z } from 'zod';
import { IeltsPairSlugSchema, type IeltsPairContent } from './types';
import { WordLookupAiConfigSchema } from './word-lookup-config';

const WORD_PATTERN = /^\p{Script=Latin}+(?:['’-]\p{Script=Latin}+)*$/u;
export function normalizeLookupWord(word: string): string {
  return word.trim().replace(/[’]/g, "'").replace(/[‐‑]/g, '-').toLowerCase();
}

/** 可查询的词：一个拉丁字母单词，连字符与撇号保持整体。写作库和听力库共用。 */
export const LookupWordSchema = z.string().trim().min(1).max(64).transform(normalizeLookupWord)
  .refine(word => WORD_PATTERN.test(word), 'Invalid English word');

export const WordLookupRequestSchema = z.object({
  slug: IeltsPairSlugSchema,
  segmentIndex: z.number().int().min(0).max(29),
  side: z.enum(['low', 'high']),
  /** 英文 token 在对应低分/高分对齐句中的下标；同一词多次出现时用它锁定位置。 */
  wordIndex: z.number().int().min(0).max(5000).optional(),
  word: LookupWordSchema,
  ai: WordLookupAiConfigSchema.optional(),
}).strict();
export type WordLookupRequest = z.infer<typeof WordLookupRequestSchema>;

/**
 * 音标、第二语境义和英文释义是后加的展示字段：旧教学词卡与旧版模型
 * 返回值可能没有它们，解析时按缺省处理；新模型应尽量返回完整四项。
 */
const optionalPhonetic = z.preprocess(
  value => (typeof value === 'string' && value.trim() ? value.trim() : undefined),
  z.string().min(2).max(80).optional().catch(undefined),
);
const optionalChinese = z.preprocess(
  value => (typeof value === 'string' && value.trim() ? value.trim() : undefined),
  z.string().min(1).max(400).regex(/[\p{Script=Han}]/u).optional().catch(undefined),
);
const optionalEnglish = z.preprocess(
  value => (typeof value === 'string' && value.trim() ? value.trim() : undefined),
  z.string().min(1).max(400).regex(/[\p{Script=Latin}]/u).optional().catch(undefined),
);

export const WordMeaningSchema = z.object({
  word: z.string().trim().min(1).max(64),
  lemma: z.string().trim().min(1).max(80),
  partOfSpeech: z.string().trim().min(1).max(80),
  phoneticUk: optionalPhonetic,
  phoneticUs: optionalPhonetic,
  meaningZh: z.string().trim().min(1).max(400).regex(/[\p{Script=Han}]/u),
  meaningZh2: optionalChinese,
  /**
   * 站内逐词对齐给出的当前句语境义。辩论文稿与雅思写作对照能稳定提供；
   * 基础词典命中时作为附加行展示，不覆盖常用义。
   */
  contextZh: optionalChinese,
  definitionEn: optionalEnglish,
  usageZh: z.string().trim().max(800).default(''),
}).strict();
export type WordMeaning = z.infer<typeof WordMeaningSchema>;
export const WordLookupResultSchema = z.object({
  entry: WordMeaningSchema,
  source: z.enum(['lesson', 'dictionary', 'ai']),
  saveToken: z.string().max(16 * 1024).optional(),
  sourceKey: z.string().regex(/^[a-f0-9]{64}$/).optional(),
}).strict();
export type WordLookupResult = z.infer<typeof WordLookupResultSchema>;

/** 同一分词规则用于可点击文本和服务端校验；数字不查询，连字符词与缩写保持整体。 */
export function lookupWordTokens(text: string): { text: string; word: boolean }[] {
  const result: { text: string; word: boolean }[] = [];
  const pattern = /\p{Script=Latin}+(?:['’‐‑-]\p{Script=Latin}+)*/gu;
  let previous = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index!;
    if (index > previous) result.push({ text: text.slice(previous, index), word: false });
    // 不从 2020s、UTF8 等数字标识里摘出伪单词。
    const touchesNumber = /\d/.test(text[index - 1] ?? '') || /\d/.test(text[index + match[0].length] ?? '');
    result.push({ text: match[0], word: !touchesNumber && match[0].length <= 64 });
    previous = index + match[0].length;
  }
  if (previous < text.length) result.push({ text: text.slice(previous), word: false });
  return result;
}

export function sentenceContainsWord(sentence: string, word: string): boolean {
  const normalized = normalizeLookupWord(word);
  return lookupWordTokens(sentence).some(token => token.word && normalizeLookupWord(token.text) === normalized);
}

/** 教学词卡只适用于被标注的升级句，不能把一个短语的译义冒充其中某个词。 */
export function findLessonWordMeaning(content: IeltsPairContent, input: WordLookupRequest): WordLookupResult | null {
  if (input.side !== 'high') return null;
  const word = normalizeLookupWord(input.word);
  const item = content.learning?.vocabulary.find(item => item.segmentIndex === input.segmentIndex && normalizeLookupWord(item.term) === word);
  if (!item) return null;
  return { source: 'lesson', entry: {
    word, lemma: item.term, partOfSpeech: item.partOfSpeech,
    meaningZh: item.meaning.zh, usageZh: item.usage.zh,
  } };
}
