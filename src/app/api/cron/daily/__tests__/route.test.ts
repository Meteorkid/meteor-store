import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  generate: vi.fn(),
  freeze: vi.fn(),
  siteAi: vi.fn(),
  rateLimit: vi.fn(),
  revalidatePath: vi.fn(),
  revalidateTag: vi.fn(),
}));

vi.mock('@/lib/daily/service', () => ({
  generateDailyEditions: mocks.generate,
  freezeDailyReminder: mocks.freeze,
}));
vi.mock('@/lib/daily/site-ai', () => ({
  dailyEnglishSiteAiConfig: mocks.siteAi,
}));
vi.mock('@/lib/daily/types', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/daily/types')>();
  return { ...actual, dailyDate: () => '2026-12-08' };
});
vi.mock('@/lib/rate-limit', () => ({
  getClientIp: () => '127.0.0.1',
  rateLimit: mocks.rateLimit,
}));
vi.mock('next/cache', () => ({
  revalidatePath: mocks.revalidatePath,
  revalidateTag: mocks.revalidateTag,
}));
vi.mock('@/lib/search-cache', () => ({ SPOTLIGHT_CONTENT_CACHE_TAG: 'spotlight' }));

import { NextRequest } from 'next/server';
import { POST } from '../route';

const secret = 'x'.repeat(32);

function request() {
  return new NextRequest('http://localhost:3000/api/cron/daily?action=generate', {
    method: 'POST',
    headers: { authorization: `Bearer ${secret}` },
  });
}

const editions = [
  { channel: 'english', status: 'published' },
  { channel: 'papers', status: 'published' },
  { channel: 'ai', status: 'published' },
  { channel: 'events', status: 'published' },
  { channel: 'open-source', status: 'published' },
  { channel: 'competitions', status: 'published' },
  { channel: 'internships', status: 'published' },
];

describe('每日内容 cron', () => {
  beforeEach(() => {
    vi.stubEnv('PATHFINDER_CRON_SECRET', secret);
    mocks.generate.mockReset();
    mocks.generate.mockResolvedValue(editions);
    mocks.siteAi.mockReset();
    mocks.siteAi.mockReturnValue({
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      apiKey: 'site-key',
    });
    mocks.rateLimit.mockResolvedValue({ limited: false });
  });

  it('有站点 Key 时把配置传给生成器，英语不再被跳过', async () => {
    const response = await POST(request());

    expect(response.status).toBe(200);
    expect(mocks.generate).toHaveBeenCalledWith(
      '2026-12-08',
      undefined,
      expect.objectContaining({ provider: 'deepseek', apiKey: 'site-key' }),
      [],
    );
  });

  it('没有站点 Key 时继续跳过英语', async () => {
    mocks.siteAi.mockReturnValue(null);

    const response = await POST(request());

    expect(response.status).toBe(200);
    expect(mocks.generate).toHaveBeenCalledWith('2026-12-08', undefined, undefined, ['english']);
  });

  it('配置了站点 Key 时英语失败会让 cron 返回 503', async () => {
    mocks.generate.mockResolvedValue(
      editions.map(edition => edition.channel === 'english' ? { ...edition, status: 'failed' } : edition),
    );

    const response = await POST(request());

    expect(response.status).toBe(503);
  });
});
