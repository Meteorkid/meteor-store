import {
  WORD_LOOKUP_CONFIG_STORAGE_KEY, WordLookupAiConfigSchema, type WordLookupAiConfig,
} from './word-lookup-config';

/** 把 localStorage 里的原始字符串解析成配置；坏数据一律当作未配置。 */
export function parseWordLookupConfig(raw: string | null): WordLookupAiConfig | null {
  if (!raw) return null;
  try {
    const parsed = WordLookupAiConfigSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

/** API Key 只存本浏览器；不写数据库，也不进服务端缓存键。 */
export function readWordLookupConfig(): WordLookupAiConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    return parseWordLookupConfig(window.localStorage.getItem(WORD_LOOKUP_CONFIG_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveWordLookupConfig(config: WordLookupAiConfig): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(WORD_LOOKUP_CONFIG_STORAGE_KEY, JSON.stringify(config));
}

export function clearWordLookupConfig(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(WORD_LOOKUP_CONFIG_STORAGE_KEY);
}
