import { z } from 'zod';
import { LookupWordSchema } from '@/lib/ielts/word-lookup';
import { WordLookupAiConfigSchema } from '@/lib/ielts/word-lookup-config';

/** 辩论文稿的查词请求：定位到某一篇的某一段，词必须是该段英文里的完整单词。 */
export const DebateWordLookupRequestSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]{3,80}$/),
  segmentIndex: z.number().int().min(0).max(39),
  word: LookupWordSchema,
  ai: WordLookupAiConfigSchema.optional(),
}).strict();
export type DebateWordLookupRequest = z.infer<typeof DebateWordLookupRequestSchema>;
