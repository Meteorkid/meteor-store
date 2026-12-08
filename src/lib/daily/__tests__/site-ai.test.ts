import { describe, expect, it } from 'vitest';

import { dailyEnglishSiteAiConfig } from '../site-ai';

function env(values: Record<string, string>): NodeJS.ProcessEnv {
  return values as unknown as NodeJS.ProcessEnv;
}

describe('每日英语站点模型配置', () => {
  it('优先使用 DAILY_ENGLISH_API_KEY', () => {
    const config = dailyEnglishSiteAiConfig(env({
      DAILY_ENGLISH_API_KEY: 'daily-english-key',
      DEEPSEEK_API_KEY: 'site-fallback-key',
    }));

    expect(config).toEqual({
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      apiKey: 'daily-english-key',
    });
  });

  it('没有专用 Key 时回退 DEEPSEEK_API_KEY', () => {
    const config = dailyEnglishSiteAiConfig(env({
      DEEPSEEK_API_KEY: 'site-fallback-key',
    }));

    expect(config?.apiKey).toBe('site-fallback-key');
  });

  it('允许用 DAILY_ENGLISH_MODEL 覆盖模型名', () => {
    const config = dailyEnglishSiteAiConfig(env({
      DAILY_ENGLISH_API_KEY: 'daily-english-key',
      DAILY_ENGLISH_MODEL: 'deepseek-chat',
    }));

    expect(config?.model).toBe('deepseek-chat');
  });

  it('没有任何 Key 时返回 null，让 cron 继续跳过英语而不是报错', () => {
    expect(dailyEnglishSiteAiConfig(env({}))).toBeNull();
  });
});
