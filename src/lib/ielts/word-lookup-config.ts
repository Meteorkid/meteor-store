import { z } from 'zod';

/**
 * 查词模型由用户自带 API Key（BYOK）。
 *
 * 只开放已知的 OpenAI 兼容服务商，base URL 固定在服务端映射表里，
 * 不接受客户端传任意 URL——否则这个公开接口会变成 SSRF 入口。
 * 模型名可以自由填写，方便服务商下线旧模型后用户自行切换。
 */
export const WORD_LOOKUP_PROVIDERS = {
  deepseek: { baseUrl: 'https://api.deepseek.com', defaultModel: 'deepseek-flash' },
  openai: { baseUrl: 'https://api.openai.com/v1', defaultModel: 'gpt-4.1-mini' },
  moonshot: { baseUrl: 'https://api.moonshot.cn/v1', defaultModel: 'moonshot-v1-8k' },
  zhipu: { baseUrl: 'https://open.bigmodel.cn/api/paas/v4', defaultModel: 'glm-4-flash' },
  siliconflow: { baseUrl: 'https://api.siliconflow.cn/v1', defaultModel: 'Qwen/Qwen2.5-7B-Instruct' },
  openrouter: { baseUrl: 'https://openrouter.ai/api/v1', defaultModel: 'openai/gpt-4.1-mini' },
} as const;

export const WordLookupProviderSchema = z.enum([
  'deepseek', 'openai', 'moonshot', 'zhipu', 'siliconflow', 'openrouter',
]);
export type WordLookupProvider = z.infer<typeof WordLookupProviderSchema>;

export const WordLookupAiConfigSchema = z.object({
  provider: WordLookupProviderSchema,
  model: z.string().trim().min(1).max(120).regex(/^[A-Za-z0-9._:/@+-]+$/),
  apiKey: z.string().trim().min(8).max(300).regex(/^\S+$/),
}).strict();
export type WordLookupAiConfig = z.infer<typeof WordLookupAiConfigSchema>;

export const WORD_LOOKUP_CONFIG_STORAGE_KEY = 'meteor.word-lookup.ai.v1';

export function wordLookupBaseUrl(provider: WordLookupProvider): string {
  return WORD_LOOKUP_PROVIDERS[provider].baseUrl;
}

export function wordLookupDefaultModel(provider: WordLookupProvider): string {
  return WORD_LOOKUP_PROVIDERS[provider].defaultModel;
}
