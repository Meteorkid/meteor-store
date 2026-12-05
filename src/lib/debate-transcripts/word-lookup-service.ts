import { issueVocabularyReceipt } from '@/lib/ielts/vocabulary-receipt';
import { lookupBasicDictionary } from '@/lib/ielts/basic-dictionary';
import {
  normalizeLookupWord, sentenceContainsWord, type WordLookupResult,
} from '@/lib/ielts/word-lookup';
import { WordLookupError, requestMeaningCached, shouldFallbackToBasicDictionary } from '@/lib/ielts/word-lookup-service';
import { getDebateTranscript } from './catalog';
import type { DebateTranscript } from './types';
import { DebateWordLookupRequestSchema } from './word-lookup';

const WORD_PATTERN = /\p{Script=Latin}+(?:['’‐‑-]\p{Script=Latin}+)*/gu;
const MAX_CONTEXT = 600;

/**
 * 从整段译文中截出包含目标词的英文句，供模型判断语境义。
 *
 * 辩论段落比雅思单句长得多，不能整段塞进收藏快照；先按句末标点找一个
 * 完整句，找不到或过长时，再取目标词左右各 220 字的窗口，保证词仍在句中。
 */
export function sentenceContainingWord(text: string, word: string): string | null {
  const normalized = normalizeLookupWord(word);
  let start = -1;
  let end = -1;
  for (const match of text.matchAll(WORD_PATTERN)) {
    if (normalizeLookupWord(match[0]) !== normalized) continue;
    start = match.index!;
    end = start + match[0].length;
    break;
  }
  if (start < 0) return null;

  let left = 0;
  for (let index = start - 1; index >= 0; index -= 1) {
    if (/[.!?]/.test(text[index]) && (index === text.length - 1 || /\s/.test(text[index + 1]))) {
      left = index + 1;
      break;
    }
  }
  let right = text.length;
  for (let index = end; index < text.length; index += 1) {
    if (/[.!?]/.test(text[index]) && (index === text.length - 1 || /[\s"'”’)]/.test(text[index + 1]))) {
      right = index + 1;
      break;
    }
  }

  const sentence = text.slice(left, right).trim();
  if (sentence.length <= MAX_CONTEXT && sentenceContainsWord(sentence, normalized)) return sentence;

  const snippetStart = Math.max(0, start - 220);
  const snippetEnd = Math.min(text.length, end + 220);
  const snippet = text.slice(snippetStart, snippetEnd).trim();
  if (snippet.length <= MAX_CONTEXT && sentenceContainsWord(snippet, normalized)) return snippet;
  return null;
}

/** 只解释公开辩论文稿当前段里的完整英文词；释义可带回跳本段的收藏凭据。 */
export async function lookupDebateWord(input: unknown): Promise<WordLookupResult> {
  const parsed = DebateWordLookupRequestSchema.safeParse(input);
  if (!parsed.success) throw new WordLookupError('invalid');
  const request = parsed.data;

  const entry: DebateTranscript | null = getDebateTranscript(request.slug);
  if (!entry) throw new WordLookupError('not_found');
  const segment = entry.segments[request.segmentIndex];
  if (!segment || !sentenceContainsWord(segment.en, request.word)) throw new WordLookupError('invalid');
  const sentence = sentenceContainingWord(segment.en, request.word);
  if (!sentence) throw new WordLookupError('invalid');

  let result: WordLookupResult;
  try {
    result = await requestMeaningCached(
      JSON.stringify(['debate', request.word, sentence]), request.word, sentence, request.ai,
    );
  } catch (error) {
    const basic = shouldFallbackToBasicDictionary(error) ? lookupBasicDictionary(request.word) : null;
    if (!basic) throw error;
    result = { entry: basic, source: 'dictionary' };
  }
  const signed = issueVocabularyReceipt({
    ...result.entry, source: result.source,
    sentence,
    sentenceZh: segment.zh,
    titleZh: entry.title.zh,
    titleEn: entry.title.en,
    debateSlug: entry.slug,
    segmentIndex: request.segmentIndex,
  });
  return signed ? { ...result, ...signed } : result;
}
