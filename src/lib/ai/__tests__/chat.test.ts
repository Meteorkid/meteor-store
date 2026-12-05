import { afterEach, describe, expect, it, vi } from 'vitest';
import { AiRequestError, aiChatBody, fetchAiChat } from '../chat';

const ai = {
  provider: 'deepseek' as const,
  model: 'deepseek-chat',
  apiKey: 'sk-user-owned-key',
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe('全站 AI 请求层只使用用户配置', () => {
  it('URL、鉴权头和模型都来自请求配置，不读站点环境变量', async () => {
    vi.stubEnv('DEEPSEEK_API_KEY', 'site-owner-key-must-not-be-used');
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);

    await fetchAiChat(
      ai,
      aiChatBody(ai, [{ role: 'user', content: 'hello' }], { maxTokens: 320 }),
      { timeoutMs: 1_000 },
    );

    const [url, request] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.deepseek.com/chat/completions');
    expect(request.headers.Authorization).toBe('Bearer sk-user-owned-key');
    expect(JSON.parse(request.body)).toMatchObject({
      model: 'deepseek-chat',
      max_tokens: 320,
      thinking: { type: 'disabled' },
    });
  });

  it('自定义 OpenAI 兼容接口使用用户地址，并禁止重定向', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const custom = {
      provider: 'custom' as const, model: 'my-model', apiKey: 'sk-custom-user',
      baseUrl: 'https://93.184.216.34/v1',
    };

    await fetchAiChat(custom, { model: custom.model }, { timeoutMs: 1_000 });

    const [url, request] = fetchMock.mock.calls[0];
    expect(url).toBe('https://93.184.216.34/v1/chat/completions');
    expect(request.redirect).toBe('error');
    expect(request.headers.Authorization).toBe('Bearer sk-custom-user');
  });

  it('401/403 归为 Key 无效，429 归为限流', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 401 })));
    await expect(fetchAiChat(ai, { model: ai.model }, { timeoutMs: 1_000 }))
      .rejects.toMatchObject({ code: 'auth' } satisfies Partial<AiRequestError>);

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 429 })));
    await expect(fetchAiChat(ai, { model: ai.model }, { timeoutMs: 1_000 }))
      .rejects.toMatchObject({ code: 'rate_limited' } satisfies Partial<AiRequestError>);
  });

  it('服务商不认识 response_format 时去掉它重试一次', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response('', { status: 400 }))
      .mockResolvedValueOnce(new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const openai = { provider: 'openai' as const, model: 'gpt-4.1-mini', apiKey: 'sk-openai-user' };

    await fetchAiChat(
      openai,
      aiChatBody(openai, [{ role: 'user', content: 'hello' }], { maxTokens: 100 }),
      { timeoutMs: 1_000 },
    );

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toHaveProperty('response_format');
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).not.toHaveProperty('response_format');
  });
});
