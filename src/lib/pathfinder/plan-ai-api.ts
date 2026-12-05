import { NextRequest, NextResponse } from 'next/server';

import { aiChatBody, aiErrorMessage, AiRequestError, fetchAiChat } from '@/lib/ai/chat';
import { assertMatchingOrigin } from '@/lib/csrf';
import { dailyDate } from '@/lib/daily/types';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import {
  AI_PLAN_MAX_REQUEST_BYTES,
  AI_PLAN_TIMEOUT_MS,
  AiPlanRequestSchema,
  buildAiPlanMessages,
  extractAiPlanJson,
  aiPlanMaxTokens,
  normalizeAiPlan,
  type AiPlanInput,
} from './ai-plan';
import { buildSafetyResponse, looksLikeCrisis, type PathfinderPlanResponse } from './schema';

/**
 * AI 学习计划接口。
 *
 * 模型由用户自带（BYOK），服务端不使用任何站点 Key；请求里的配置只用于
 * 这一次调用，不写日志、不落库。模型输出经 `normalizeAiPlan` 夹取后才返回，
 * 前端仍然要先预览再显式导入。
 */

const MAX_BODY_BYTES = AI_PLAN_MAX_REQUEST_BYTES;

function json(body: unknown, status = 200, retryAfter?: number) {
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...(retryAfter ? { 'Retry-After': String(retryAfter) } : {}),
    },
  });
}

async function readLimitedJson(request: Request): Promise<
  | { ok: true; value: unknown }
  | { ok: false; reason: 'invalid' | 'too_large' }
> {
  const declaredLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return { ok: false, reason: 'too_large' };
  }
  if (!request.body) return { ok: false, reason: 'invalid' };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, reason: 'too_large' };
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return { ok: true, value: JSON.parse(new TextDecoder().decode(bytes)) as unknown };
  } catch {
    return { ok: false, reason: 'invalid' };
  }
}

function extractLocale(body: unknown): 'zh' | 'en' {
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    const value = (body as Record<string, unknown>).locale;
    return value === 'en' ? 'en' : 'zh';
  }
  return 'zh';
}

function extractGoal(body: unknown): string | null {
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    const value = (body as Record<string, unknown>).goal;
    return typeof value === 'string' ? value : null;
  }
  return null;
}

async function readModelText(
  ai: Parameters<typeof fetchAiChat>[0],
  messages: ReturnType<typeof buildAiPlanMessages>,
  signal: AbortSignal,
  maxTokens: number,
): Promise<string> {
  const response = await fetchAiChat(ai, aiChatBody(ai, messages, {
    maxTokens,
    temperature: 0.4,
    json: true,
    disableThinking: true,
  }), { signal });
  const payload = await response.json().catch(() => null) as unknown;
  if (!payload || typeof payload !== 'object') return '';
  const choices = (payload as { choices?: unknown }).choices;
  if (!Array.isArray(choices) || choices.length === 0) return '';
  const message = (choices[0] as { message?: unknown })?.message;
  if (!message || typeof message !== 'object') return '';
  const content = (message as { content?: unknown }).content;
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content.map((part) => (
      part && typeof part === 'object' && typeof (part as { text?: unknown }).text === 'string'
        ? (part as { text: string }).text
        : ''
    )).join('');
  }
  return '';
}

export async function handleAiPlanPost(request: NextRequest): Promise<NextResponse> {
  const forbidden = assertMatchingOrigin(request);
  if (forbidden) return forbidden;

  const limit = await rateLimit(`pathfinder-plan-ai:${getClientIp(request)}`, 5, 60_000, {
    fallback: 'memory',
    failClosed: true,
  });
  if (limit.limited) {
    const retryAfter = Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000));
    return json({
      error: {
        code: 'RATE_LIMITED',
        message: 'AI 计划生成太频繁，请稍后再试',
      },
    }, 429, retryAfter);
  }

  const body = await readLimitedJson(request);
  if (!body.ok) {
    return json({
      error: {
        code: body.reason === 'too_large' ? 'PAYLOAD_TOO_LARGE' : 'INVALID_JSON',
        message: body.reason === 'too_large' ? '请求内容过大' : '请求格式不正确',
      },
    }, body.reason === 'too_large' ? 413 : 400);
  }

  const locale = extractLocale(body.value);
  const goal = extractGoal(body.value);
  if (goal && looksLikeCrisis(goal)) {
    return json(buildSafetyResponse(locale));
  }

  const parsed = AiPlanRequestSchema.safeParse(body.value);
  if (!parsed.success) {
    return json({
      error: {
        code: 'INVALID_REQUEST',
        message: locale === 'zh'
          ? parsed.error.issues[0]?.message ?? '请求参数不正确'
          : 'The AI plan request is incomplete or invalid.',
      },
    }, 400);
  }

  const input: AiPlanInput = {
    goal: parsed.data.goal,
    major: parsed.data.major,
    durationWeeks: parsed.data.durationWeeks,
    weeklyHours: parsed.data.weeklyHours,
    level: parsed.data.level,
    startDate: parsed.data.startDate ?? dailyDate(),
    locale: parsed.data.locale,
  };

  const signal = AbortSignal.timeout(AI_PLAN_TIMEOUT_MS);
  try {
    const messages = buildAiPlanMessages(input);
    const maxTokens = aiPlanMaxTokens(input.durationWeeks);
    let content = await readModelText(parsed.data.ai, messages, signal, maxTokens);
    let draft = content ? extractAiPlanJson(content) : null;

    // 有些模型会先寒暄再给 JSON，或第一次输出被截断；再给它一次机会。
    if (!draft) {
      content = await readModelText(parsed.data.ai, [
        ...messages,
        { role: 'assistant', content: content.slice(0, 4_000) },
        {
          role: 'user',
          content: input.locale === 'zh'
            ? '上面的回复无法解析为 JSON。请只输出合法 JSON 对象，结构必须包含 weeks 数组。'
            : 'The previous reply was not valid JSON. Return one valid JSON object containing a weeks array. Only JSON.',
        },
      ], signal, maxTokens);
      draft = content ? extractAiPlanJson(content) : null;
    }

    if (!draft) {
      return json({
        error: {
          code: 'INVALID_AI_OUTPUT',
          message: input.locale === 'zh'
            ? '模型没有返回可解析的计划，请重试或换一个模型。'
            : 'The model did not return a parseable plan. Try again or switch models.',
        },
      }, 502);
    }

    const normalized = normalizeAiPlan(draft, input);
    if (!normalized.ok) {
      return json({
        error: { code: 'INVALID_AI_PLAN', message: normalized.message },
      }, 502);
    }

    const response: PathfinderPlanResponse = {
      kind: 'plan',
      source: 'ai',
      plan: normalized.plan,
    };
    return json(response);
  } catch (error) {
    if (error instanceof AiRequestError) {
      const status = error.code === 'auth' ? 401
        : error.code === 'rate_limited' ? 429
          : error.code === 'timeout' ? 504
            : error.code === 'unavailable' ? 503
              : 400;
      return json({
        error: { code: error.code.toUpperCase(), message: aiErrorMessage(error) },
      }, status);
    }
    console.error('[pathfinder] AI 计划生成失败', error instanceof Error ? error.message : error);
    return json({
      error: {
        code: 'AI_PLAN_FAILED',
        message: locale === 'zh' ? 'AI 计划暂时生成失败，请稍后再试。' : 'AI plan generation failed. Please try again later.',
      },
    }, 500);
  }
}
