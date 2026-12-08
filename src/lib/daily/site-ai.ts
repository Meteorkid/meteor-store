import {
  WordLookupAiConfigSchema,
  type WordLookupAiConfig,
} from '@/lib/ielts/word-lookup-config';

/**
 * 每日英语定时任务使用的站点模型配置。
 *
 * 这是全站 BYOK 的**唯一例外**：每日英语是站点自己的栏目，cron 没有浏览器，
 * 拿不到用户保存在 localStorage 里的 Key；没有服务端 Key 时它只能停更。
 * 其他 AI 功能（查词、Pathfinder、后台雅思）仍然只接受请求级用户配置。
 *
 * 优先读 DAILY_ENGLISH_API_KEY；没有时回退到原来的 DEEPSEEK_API_KEY，
 * 方便沿用已配置的生产 Key。模型默认仍是旧版使用的 deepseek-v4-flash。
 */
const DEFAULT_MODEL = 'deepseek-v4-flash';

export function dailyEnglishSiteAiConfig(
  env: NodeJS.ProcessEnv = process.env,
): WordLookupAiConfig | null {
  const apiKey = env.DAILY_ENGLISH_API_KEY?.trim() || env.DEEPSEEK_API_KEY?.trim();
  if (!apiKey) return null;

  const model = env.DAILY_ENGLISH_MODEL?.trim() || DEFAULT_MODEL;
  const parsed = WordLookupAiConfigSchema.safeParse({
    provider: 'deepseek',
    model,
    apiKey,
  });
  return parsed.success ? parsed.data : null;
}
