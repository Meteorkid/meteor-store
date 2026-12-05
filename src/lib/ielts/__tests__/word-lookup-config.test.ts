import { describe, expect, it } from 'vitest';
import {
  WORD_LOOKUP_PROVIDERS, WordLookupAiConfigSchema, wordLookupBaseUrl, wordLookupDefaultModel,
} from '../word-lookup-config';

describe('查词模型配置', () => {
  it('内置服务商的 base URL 仍由服务端映射，客户端不能自带 URL', () => {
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

  it('自定义服务商接受公网 HTTPS 地址，并自动去掉重复的 chat/completions', () => {
    const config = {
      provider: 'custom', model: 'my-model', apiKey: 'sk-12345678',
      baseUrl: 'https://api.example.com/v1/',
    };
    expect(WordLookupAiConfigSchema.safeParse(config).success).toBe(true);
    expect(wordLookupBaseUrl('custom', config.baseUrl)).toBe('https://api.example.com/v1');
    expect(wordLookupBaseUrl('custom', 'https://api.example.com/v1/chat/completions'))
      .toBe('https://api.example.com/v1');
    expect(wordLookupDefaultModel('custom')).toBe('');
  });

  it.each([
    ['缺少地址', { provider: 'custom', model: 'm', apiKey: 'sk-12345678' }],
    ['http', { provider: 'custom', model: 'm', apiKey: 'sk-12345678', baseUrl: 'http://api.example.com/v1' }],
    ['localhost', { provider: 'custom', model: 'm', apiKey: 'sk-12345678', baseUrl: 'https://localhost/v1' }],
    ['回环 IP', { provider: 'custom', model: 'm', apiKey: 'sk-12345678', baseUrl: 'https://127.0.0.1/v1' }],
    ['内网 IP', { provider: 'custom', model: 'm', apiKey: 'sk-12345678', baseUrl: 'https://10.0.0.4/v1' }],
    ['云元数据', { provider: 'custom', model: 'm', apiKey: 'sk-12345678', baseUrl: 'https://169.254.169.254/latest' }],
    ['query', { provider: 'custom', model: 'm', apiKey: 'sk-12345678', baseUrl: 'https://api.example.com/v1?x=1' }],
    ['账号密码', { provider: 'custom', model: 'm', apiKey: 'sk-12345678', baseUrl: 'https://u:p@api.example.com/v1' }],
  ])('拒绝不安全的自定义地址：%s', (_label, config) => {
    expect(WordLookupAiConfigSchema.safeParse(config).success).toBe(false);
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
