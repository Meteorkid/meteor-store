import { describe, expect, it } from 'vitest';

import { pathfinderTranslationSiteAiConfig } from '../site-ai';

function env(values: Record<string, string>): NodeJS.ProcessEnv {
  return values as unknown as NodeJS.ProcessEnv;
}

describe('Pathfinder 翻译站点模型配置', () => {
  it('优先使用 PATHFINDER_TRANSLATE_API_KEY', () => {
    const config = pathfinderTranslationSiteAiConfig(env({
      PATHFINDER_TRANSLATE_API_KEY: 'translate-key',
      DEEPSEEK_API_KEY: 'fallback-key',
    }));

    expect(config).toEqual({
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      apiKey: 'translate-key',
    });
  });

  it('没有专用 Key 时回退 DEEPSEEK_API_KEY', () => {
    const config = pathfinderTranslationSiteAiConfig(env({
      DEEPSEEK_API_KEY: 'fallback-key',
    }));

    expect(config?.apiKey).toBe('fallback-key');
  });

  it('允许覆盖模型名', () => {
    const config = pathfinderTranslationSiteAiConfig(env({
      PATHFINDER_TRANSLATE_API_KEY: 'translate-key',
      PATHFINDER_TRANSLATE_MODEL: 'deepseek-chat',
    }));

    expect(config?.model).toBe('deepseek-chat');
  });

  it('没有 Key 时返回 null，同步流程保留英文原文', () => {
    expect(pathfinderTranslationSiteAiConfig(env({}))).toBeNull();
  });
});
