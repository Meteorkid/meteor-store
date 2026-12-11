import rawDictionary from '../../data/dictionary/ecdict-20k.json';
import { normalizeLookupWord, type WordMeaning } from './word-lookup';

/**
 * 无 Key 时的内置基础词典。
 *
 * 数据来自 ECDICT（中文释义/词形，MIT）与 ipa-dict（英美音标，MIT），
 * 生成脚本见 scripts/build-basic-dictionary.py。文件只允许被服务端导入：
 * 20,000 条压缩后的 JSON 约 3.2 MB，绝不能进客户端 bundle。
 *
 * 这里返回的是“常用义”，不是当前句子的语境义；调用方用 source='dictionary'
 * 与 AI 结果区分，界面也要明确标注。
 */
type DictionaryRow = [
  word: string,
  phoneticUk: string,
  phoneticUs: string,
  meaningZh: string,
  meaningZh2: string,
  partOfSpeech: string,
  definitionEn: string,
  forms: string[],
  lemma: string,
];

const rows = (rawDictionary as unknown as { entries: DictionaryRow[] }).entries;

let index: Map<string, WordMeaning> | undefined;

function withSlashes(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/^\/.*\/$/.test(trimmed) || /^\[.*\]$/.test(trimmed)) return trimmed;
  return `/${trimmed.replace(/^\/|\/$/g, '')}/`;
}

function toEntry(row: DictionaryRow, word: string): WordMeaning {
  const [, phoneticUk, phoneticUs, meaningZh, meaningZh2, partOfSpeech, definitionEn, , lemma] = row;
  return {
    word,
    lemma: lemma || row[0],
    partOfSpeech: partOfSpeech || 'word',
    ...(phoneticUk ? { phoneticUk: withSlashes(phoneticUk) } : {}),
    ...(phoneticUs ? { phoneticUs: withSlashes(phoneticUs) } : {}),
    meaningZh,
    ...(meaningZh2 ? { meaningZh2 } : {}),
    ...(definitionEn ? { definitionEn } : {}),
    usageZh: '',
  };
}

function buildIndex(): Map<string, WordMeaning> {
  const byWord = new Map<string, WordMeaning>();
  for (const row of rows) {
    const word = normalizeLookupWord(row[0]);
    if (!word || byWord.has(word)) continue;
    byWord.set(word, toEntry(row, word));
  }
  // 词形变化只在没有独立主词条时补位：began 走 begin，read 仍走自己的词条。
  for (const row of rows) {
    const base = byWord.get(normalizeLookupWord(row[0]));
    if (!base) continue;
    for (const form of row[7]) {
      const normalized = normalizeLookupWord(form);
      if (!normalized || byWord.has(normalized)) continue;
      byWord.set(normalized, { ...base, word: normalized });
    }
  }
  return byWord;
}

export function lookupBasicDictionary(word: string): WordMeaning | null {
  const normalized = normalizeLookupWord(word);
  if (!normalized) return null;
  index ??= buildIndex();
  return index.get(normalized) ?? null;
}

export function basicDictionarySenses(word: string): string[] {
  const entry = lookupBasicDictionary(word);
  if (!entry) return [];
  return [entry.meaningZh, entry.meaningZh2].filter((sense): sense is string => Boolean(sense));
}

export function basicDictionarySize(): number {
  return rows.length;
}
