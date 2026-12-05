import { checkCustomEndpoint } from '@/lib/ai/endpoint-guard';
import { getSiteUrl } from '@/lib/constants';
import { WORD_LOOKUP_CUSTOM_PROVIDER, wordLookupBaseUrl, type WordLookupAiConfig } from '@/lib/ielts/word-lookup-config';

/**
 * 全站 AI 生成的共用请求层。
 *
 * 这里只接受请求里带来的用户配置，**不读任何站点模型环境变量**。
 * 没有配置就抛 `config_required`，让调用方明确提示用户去设置，
 * 绝不能悄悄回退到站长的 Key——那正是这次改造要消灭的行为。
 *
 * 服务商白名单与 base URL 复用查词的固定映射，客户端不能传任意 URL，
 * 避免把后台接口变成 SSRF 入口。
 */

export type AiErrorCode =
  | 'config_required'
  | 'auth'
  | 'rate_limited'
  | 'provider_error'
  | 'unavailable'
  | 'timeout';

export class AiRequestError extends Error {
  readonly code: AiErrorCode;

  constructor(code: AiErrorCode, message: string = code) {
    super(message);
    this.name = 'AiRequestError';
    this.code = code;
  }
}

export function requireAiConfig(
  ai: WordLookupAiConfig | null | undefined,
): WordLookupAiConfig {
  if (!ai) throw new AiRequestError('config_required', '未配置用户模型');
  return ai;
}

export function aiChatUrl(ai: WordLookupAiConfig): string {
  return `${wordLookupBaseUrl(ai.provider, ai.baseUrl)}/chat/completions`;
}

export function aiChatHeaders(ai: WordLookupAiConfig): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${ai.apiKey}`,
    // OpenRouter 用这两个头做应用归因，不参与鉴权；其它服务商会忽略。
    ...(ai.provider === 'openrouter'
      ? { 'HTTP-Referer': getSiteUrl(), 'X-Title': 'Meteor Store' }
      : {}),
  };
}

export interface AiChatOptions {
  maxTokens: number;
  temperature?: number;
  /** 默认要求 JSON 对象；部分服务商不支持时会在 400 后自动去掉重试一次。 */
  json?: boolean;
  /** 只对 DeepSeek 生效：翻译/改写类任务不需要思考 token。 */
  disableThinking?: boolean;
}

export function aiChatBody(
  ai: WordLookupAiConfig,
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  options: AiChatOptions,
): Record<string, unknown> {
  return {
    model: ai.model,
    ...(ai.provider === 'openai'
      ? { max_completion_tokens: options.maxTokens }
      : { max_tokens: options.maxTokens }),
    ...(options.temperature !== undefined ? { temperature: options.temperature } : {}),
    ...(options.json === false ? {} : { response_format: { type: 'json_object' } }),
    ...(options.disableThinking !== false && ai.provider === 'deepseek'
      ? { thinking: { type: 'disabled' } }
      : {}),
    messages,
  };
}

export interface AiFetchOptions {
  timeoutMs?: number;
  /** 多次调用共用一个截止时间时传入；优先级高于 timeoutMs。 */
  signal?: AbortSignal;
}

/**
 * 发一次模型请求，并把供应商差异收口成稳定的错误码。
 *
 * 400 不一定是 Key 的问题：有的 OpenAI 兼容服务不认识 `response_format`。
 * 这种情况下去掉该字段重试一次；仍然 400 才按「模型名或接口不兼容」报错。
 */
export async function fetchAiChat(
  ai: WordLookupAiConfig,
  body: Record<string, unknown>,
  options: AiFetchOptions = {},
): Promise<Response> {
  const signal = options.signal
    ?? (options.timeoutMs ? AbortSignal.timeout(options.timeoutMs) : undefined);

  // 自定义接口先做 DNS 校验；内置服务商直接返回空 url，不做额外解析。
  const endpoint = await checkCustomEndpoint(ai);
  if (!endpoint.ok) throw new AiRequestError(endpoint.code, endpoint.message);
  const url = ai.provider === WORD_LOOKUP_CUSTOM_PROVIDER ? `${endpoint.url}/chat/completions` : aiChatUrl(ai);

  const send = (payload: Record<string, unknown>) => fetch(url, {
    method: 'POST',
    headers: aiChatHeaders(ai),
    cache: 'no-store',
    // 自定义接口不能靠 302 跳到内网；固定服务商也不需要重定向。
    redirect: 'error',
    ...(signal ? { signal } : {}),
    body: JSON.stringify(payload),
  });

  try {
    let response = await send(body);
    if (response.status === 400 && 'response_format' in body) {
      await response.body?.cancel().catch(() => undefined);
      const { response_format: _ignored, ...withoutJsonMode } = body;
      response = await send(withoutJsonMode);
    }
    if (response.ok) return response;

    await response.body?.cancel().catch(() => undefined);
    if (response.status === 401 || response.status === 403) {
      throw new AiRequestError('auth', 'API Key 无效或已过期');
    }
    if (response.status === 429) {
      throw new AiRequestError('rate_limited', '请求过于频繁');
    }
    if (response.status === 400 || response.status === 404 || response.status === 422) {
      throw new AiRequestError('provider_error', '模型名或接口不兼容');
    }
    throw new AiRequestError('unavailable', '模型服务暂时不可用');
  } catch (error) {
    if (error instanceof AiRequestError) throw error;
    if (signal?.aborted) throw new AiRequestError('timeout', '请求超时');
    if (error instanceof Error && error.name === 'TimeoutError') {
      throw new AiRequestError('timeout', '请求超时');
    }
    throw new AiRequestError('unavailable', '模型服务暂时不可用');
  }
}

/** 把错误码转成后台可直接展示的中文；未知错误保持原文。 */
export function aiErrorMessage(error: unknown): string {
  if (error instanceof AiRequestError) {
    return {
      config_required: '请先配置自己的模型和 API Key',
      auth: 'API Key 无效、已过期或余额不足',
      rate_limited: '请求过于频繁，请稍后重试',
      provider_error: '模型名、接口地址或接口不兼容，请检查模型设置',
      unavailable: '模型服务暂时不可用',
      timeout: '模型请求超时',
    }[error.code];
  }
  return error instanceof Error ? error.message : '生成失败';
}
