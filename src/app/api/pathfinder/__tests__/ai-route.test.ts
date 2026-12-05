import { beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const { fetchAiChatMock } = vi.hoisted(() => ({
  fetchAiChatMock: vi.fn(),
}));

vi.mock('@/lib/ai/chat', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/ai/chat')>();
  return { ...actual, fetchAiChat: fetchAiChatMock };
});

vi.mock('@/lib/rate-limit', () => ({
  rateLimit: vi.fn().mockResolvedValue({ limited: false, remaining: 5, resetAt: Date.now() }),
  getClientIp: vi.fn().mockReturnValue('127.0.0.1'),
}));

import { AiRequestError } from '@/lib/ai/chat';

function makeRequest(body: unknown): NextRequest {
  return new NextRequest('https://example.com/api/pathfinder/plan/ai', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

const ai = { provider: 'deepseek', model: 'deepseek-chat', apiKey: 'sk-test-12345678' };
const requestBody = {
  ai,
  goal: '两周内补完 SQL 并做一个小项目',
  durationWeeks: 1,
  weeklyHours: 5,
  level: 'beginner',
  startDate: '2026-12-05',
  locale: 'zh',
};

function aiResponse(content: string): Response {
  return new Response(JSON.stringify({ choices: [{ message: { content } }] }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
}

describe('AI 学习计划接口', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('把模型输出归一化后返回，任务不引用假目录条目', async () => {
    fetchAiChatMock.mockResolvedValue(aiResponse(JSON.stringify({
      weeks: [{
        title: '补基础',
        tasks: [
          { action: '复习 JOIN', minutes: 40, date: '2026-12-05' },
          { action: '做 10 道 SQL 题', minutes: 60, date: '2026-12-06' },
        ],
      }],
    })));

    const { POST } = await import('../plan/ai/route');
    const response = await POST(makeRequest(requestBody));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.kind).toBe('plan');
    expect(data.source).toBe('ai');
    expect(data.plan.weeks).toHaveLength(1);
    expect(data.plan.weeks[0].tasks[0].itemId).toBe('custom');
    expect(data.plan.weeks[0].tasks[0].scheduledDate).toBe('2026-12-05');
    expect(response.headers.get('cache-control')).toBe('no-store');
  });

  it('把专业方向透传给模型提示词', async () => {
    fetchAiChatMock.mockResolvedValue(aiResponse(JSON.stringify({
      weeks: [{ tasks: [{ action: '读一个民法案例', minutes: 40, date: '2026-12-05' }] }],
    })));

    const { POST } = await import('../plan/ai/route');
    const response = await POST(makeRequest({ ...requestBody, major: '法学' }));

    expect(response.status).toBe(200);
    const body = fetchAiChatMock.mock.calls[0][1] as { messages?: Array<{ content?: string }> };
    expect(body.messages?.some((message) => message.content?.includes('法学'))).toBe(true);
  });

  it('危机词在本地拦截，不调用模型', async () => {
    const { POST } = await import('../plan/ai/route');
    const response = await POST(makeRequest({ ...requestBody, goal: '我最近想自杀' }));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.kind).toBe('safety');
    expect(fetchAiChatMock).not.toHaveBeenCalled();
  });

  it('缺少模型配置时拒绝，不使用站点 Key 兜底', async () => {
    const { POST } = await import('../plan/ai/route');
    const response = await POST(makeRequest({ ...requestBody, ai: undefined }));

    expect(response.status).toBe(400);
    expect((await response.json()).error.code).toBe('INVALID_REQUEST');
    expect(fetchAiChatMock).not.toHaveBeenCalled();
  });

  it('拒绝不存在的日历日期，避免日期范围计算崩溃', async () => {
    const { POST } = await import('../plan/ai/route');
    const response = await POST(makeRequest({ ...requestBody, startDate: '2026-02-31' }));

    expect(response.status).toBe(400);
    expect((await response.json()).error.code).toBe('INVALID_REQUEST');
    expect(fetchAiChatMock).not.toHaveBeenCalled();
  });

  it('模型连续返回不可解析内容时返回 502，最多重试一次', async () => {
    fetchAiChatMock.mockResolvedValue(aiResponse('我先介绍一下学习计划……'));

    const { POST } = await import('../plan/ai/route');
    const response = await POST(makeRequest(requestBody));

    expect(response.status).toBe(502);
    expect((await response.json()).error.code).toBe('INVALID_AI_OUTPUT');
    expect(fetchAiChatMock).toHaveBeenCalledTimes(2);
  });

  it('上游鉴权失败映射为 401，并把 Key 错误说清楚', async () => {
    fetchAiChatMock.mockRejectedValue(new AiRequestError('auth'));

    const { POST } = await import('../plan/ai/route');
    const response = await POST(makeRequest(requestBody));

    expect(response.status).toBe(401);
    const data = await response.json();
    expect(data.error.code).toBe('AUTH');
    expect(data.error.message).toContain('API Key');
  });
});
