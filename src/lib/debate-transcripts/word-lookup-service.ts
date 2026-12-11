import { issueVocabularyReceipt } from '@/lib/ielts/vocabulary-receipt';
import { lookupBasicDictionary } from '@/lib/ielts/basic-dictionary';
import {
  normalizeLookupWord, sentenceContainsWord, type WordLookupResult,
} from '@/lib/ielts/word-lookup';
import { WordLookupError, requestMeaningCached, shouldFallbackToBasicDictionary } from '@/lib/ielts/word-lookup-service';
import { loadDebateAlignment } from '@/data/debate-alignments';
import { getDebateTranscript } from './catalog';
import type { DebateTranscript } from './types';
import { DebateWordLookupRequestSchema } from './word-lookup';
import { alignedContextForWord, dictionarySupportsContext, wordOccurrence } from './word-context';

const WORD_PATTERN = /\p{Script=Latin}+(?:['’‐‑-]\p{Script=Latin}+)*/gu;
const MAX_CONTEXT = 600;

/**
 * 从整段译文中截出包含目标词的英文句，供模型判断语境义。
 *
 * 辩论段落比雅思单句长得多，不能整段塞进收藏快照；先按句末标点找一个
 * 完整句，找不到或过长时，再取目标词左右各 220 字的窗口，保证词仍在句中。
 */
export function sentenceContainingWord(text: string, word: string, occurrence = 0): string | null {
  const normalized = normalizeLookupWord(word);
  let start = -1;
  let end = -1;
  let seen = 0;
  for (const match of text.matchAll(WORD_PATTERN)) {
    if (normalizeLookupWord(match[0]) !== normalized) continue;
    if (seen < occurrence) {
      seen += 1;
      continue;
    }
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

  const alignment = await loadDebateAlignment(entry.slug);
  const paragraph = alignment?.p[request.segmentIndex] ?? null;
  if (paragraph && request.wordIndex != null
    && normalizeLookupWord(paragraph.e[request.wordIndex] ?? '') !== normalizeLookupWord(request.word)) {
    throw new WordLookupError('invalid');
  }
  const occurrence = wordOccurrence(paragraph, request.word, request.wordIndex);
  const sentence = sentenceContainingWord(segment.en, request.word, occurrence);
  if (!sentence) throw new WordLookupError('invalid');
  const aligned = alignedContextForWord(paragraph, request.word, request.wordIndex);
  const context = aligned && dictionarySupportsContext(request.word, aligned.text) ? aligned : null;

  let result: WordLookupResult;
  try {
    result = await requestMeaningCached(
      JSON.stringify(['debate', request.word, sentence]), request.word, sentence, request.ai,
    );
  } catch (error) {
    const basic = shouldFallbackToBasicDictionary(error) ? lookupBasicDictionary(request.word) : null;
    if (!basic) throw error;
    // 无 Key 时把逐词对齐里的当前句语境义一起返回；没有可靠链接就不加这一行。
    result = { entry: context ? { ...basic, contextZh: context.text } : basic, source: 'dictionary' };
  }
  // 收藏快照协议目前没有语境义字段；先剥掉，避免 strict 校验把整张凭据作废。
  const snapshotEntry = { ...result.entry };
  delete snapshotEntry.contextZh;
  const signed = issueVocabularyReceipt({
    ...snapshotEntry, source: result.source,
    sentence,
    sentenceZh: segment.zh,
    titleZh: entry.title.zh,
    titleEn: entry.title.en,
    debateSlug: entry.slug,
    segmentIndex: request.segmentIndex,
  });
  return signed ? { ...result, ...signed } : result;
}
