import { describe, expect, it } from 'vitest';
import {
  WORD_LOOKUP_PROVIDERS, WordLookupAiConfigSchema, wordLookupBaseUrl, wordLookupDefaultModel,
} from '../word-lookup-config';

describe('查词模型配置', () => {
  it('只接受固定服务商，base URL 由服务端映射，客户端不能自带 URL', () => {
    expect(wordLookupBaseUrl('deepseek')).toBe('https://api.deepseek.com');
    expect(wordLookupBaseUrl('openai')).toBe('https://api.openai.com/v1');
    expect(wordLookupBaseUrl('moonshot')).toBe('https://api.moonshot.cn/v1');
    expect(wordLookupBaseUrl('zhipu')).toBe('https://open.bigmodel.cn/api/paas/v4');
    expect(wordLookupBaseUrl('siliconflow')).toBe('https://api.siliconflow.cn/v1');
    expect(wordLookupBaseUrl('openrouter')).toBe('https://openrouter.ai/api/v1');
    expect(WordLookupAiConfigSchema.safeParse({
      provider: 'deepseek', model: 'deepseek-flash', apiKey: 'sk-12345678',
      baseUrl: 'https://evil.example.com',
    }).success).toBe(false);
  });

  it('默认模型名可被用户改写，但不能为空或含空白', () => {
    for (const provider of Object.keys(WORD_LOOKUP_PROVIDERS) as (keyof typeof WORD_LOOKUP_PROVIDERS)[]) {
      expect(wordLookupDefaultModel(provider)).toBeTruthy();
      expect(WordLookupAiConfigSchema.safeParse({
        provider, model: wordLookupDefaultModel(provider), apiKey: 'sk-12345678',
      }).success).toBe(true);
    }
    expect(WordLookupAiConfigSchema.safeParse({
      provider: 'deepseek', model: 'two words', apiKey: 'sk-12345678',
    }).success).toBe(false);
    expect(WordLookupAiConfigSchema.safeParse({
      provider: 'deepseek', model: 'deepseek-flash', apiKey: 'short',
    }).success).toBe(false);
    expect(WordLookupAiConfigSchema.safeParse({
      provider: 'unknown', model: 'model', apiKey: 'sk-12345678',
    }).success).toBe(false);
  });
});
