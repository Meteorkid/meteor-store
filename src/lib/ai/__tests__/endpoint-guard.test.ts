import { describe, expect, it } from 'vitest';
import { checkCustomEndpoint } from '../endpoint-guard';
import type { WordLookupAiConfig } from '@/lib/ielts/word-lookup-config';

const base = {
  provider: 'custom' as const,
  model: 'my-model',
  apiKey: 'sk-user-owned-key',
};

function config(baseUrl: string): WordLookupAiConfig {
  return { ...base, baseUrl };
}

describe('自定义接口地址守卫', () => {
  it('固定服务商直接放行，不做 DNS 解析', async () => {
    await expect(checkCustomEndpoint({
      provider: 'deepseek', model: 'deepseek-chat', apiKey: 'sk-user-owned-key',
    })).resolves.toEqual({ ok: true, url: '' });
  });

  it('公网 IP 可用，并返回规范化后的地址', async () => {
    await expect(checkCustomEndpoint(config('https://93.184.216.34/v1/')))
      .resolves.toEqual({ ok: true, url: 'https://93.184.216.34/v1' });
  });

  it.each([
    'https://127.0.0.1/v1',
    'https://10.0.0.1/v1',
    'https://169.254.169.254/latest',
    'http://93.184.216.34/v1',
    'https://localhost/v1',
  ])('拒绝本机、内网或非 HTTPS 地址：%s', async (baseUrl) => {
    const checked = await checkCustomEndpoint(config(baseUrl));
    expect(checked.ok).toBe(false);
    if (!checked.ok) expect(checked.code).toBe('provider_error');
  });
});
