import {
  WordLookupAiConfigSchema,
  type WordLookupAiConfig,
} from '@/lib/ielts/word-lookup-config';

/**
 * Pathfinder 每小时同步时的中文翻译配置。
 *
 * 这是继每日英语之后的第二个站点 Key 例外：同步任务没有浏览器，拿不到用户
 * 的 BYOK 配置；不配置时只是不翻译、保留英文原文，不影响抓取。
 *
 * 近两周生产库每天新增约 1–11 条，翻译按 10 条一批，通常每天 1–2 次请求，
 * 用量小且基本稳定。优先读 PATHFINDER_TRANSLATE_API_KEY，未设置时复用
 * DEEPSEEK_API_KEY；模型默认沿用旧版的 deepseek-v4-flash。
 */
const DEFAULT_MODEL = 'deepseek-v4-flash';

export function pathfinderTranslationSiteAiConfig(
  env: NodeJS.ProcessEnv = process.env,
): WordLookupAiConfig | null {
  const apiKey = env.PATHFINDER_TRANSLATE_API_KEY?.trim() || env.DEEPSEEK_API_KEY?.trim();
  if (!apiKey) return null;

  const model = env.PATHFINDER_TRANSLATE_MODEL?.trim() || DEFAULT_MODEL;
  const parsed = WordLookupAiConfigSchema.safeParse({
    provider: 'deepseek',
    model,
    apiKey,
  });
  return parsed.success ? parsed.data : null;
}
