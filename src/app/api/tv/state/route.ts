import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { canAccessTv } from '@/lib/tv-access';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { getTvWatchState, saveTvWatchState } from '@/lib/tv/watch-store';
import { TV_WATCH_ENTRY_LIMIT, type TvWatchData } from '@/lib/tv/watch-state';

const MAX_BODY_BYTES = 128 * 1024;
const KEY_PATTERN = /^[a-z0-9][a-z0-9-]{0,79}$/;

const privateJson = (data: unknown, init?: { status?: number }) => NextResponse.json(data, {
  status: init?.status ?? 200,
  headers: { 'Cache-Control': 'private, no-store' },
});

const timestamp = z.number().finite().nonnegative();

const HistoryEntrySchema = z.object({
  lastWatchedAt: timestamp,
  finished: z.boolean(),
});

const ProgressEntrySchema = z.object({
  current: timestamp,
  duration: timestamp,
  updatedAt: timestamp,
});

const StateSchema = z.object({
  history: z.record(z.string().regex(KEY_PATTERN), HistoryEntrySchema)
    .refine(value => Object.keys(value).length <= TV_WATCH_ENTRY_LIMIT),
  progress: z.record(z.string().regex(KEY_PATTERN), ProgressEntrySchema)
    .refine(value => Object.keys(value).length <= TV_WATCH_ENTRY_LIMIT),
  historyClearedAt: timestamp,
  historyRemoved: z.record(z.string().regex(KEY_PATTERN), timestamp)
    .refine(value => Object.keys(value).length <= TV_WATCH_ENTRY_LIMIT),
}).strict();

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return privateJson({ error: '请先登录' }, { status: 401 });
  if (!canAccessTv(session)) return privateJson({ error: '该账号没有电视权限' }, { status: 403 });

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`tv-state-get:${session.userId}:${ip}`, 120, 60_000, {
    fallback: 'memory',
  });
  if (limited) return privateJson({ error: '同步太频繁，稍后再试' }, { status: 429 });

  try {
    return privateJson(await getTvWatchState(session.userId));
  } catch (error) {
    console.error('tv watch state read failed:', error instanceof Error ? error.message : 'unknown');
    return privateJson({ error: '同步暂不可用' }, { status: 503 });
  }
}

export async function PUT(req: NextRequest) {
  const session = await getSession();
  if (!session) return privateJson({ error: '请先登录' }, { status: 401 });
  if (!canAccessTv(session)) return privateJson({ error: '该账号没有电视权限' }, { status: 403 });

  const forbidden = assertMatchingOrigin(req);
  if (forbidden) return forbidden;

  const length = Number(req.headers.get('content-length') ?? '0');
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
    return privateJson({ error: '同步数据过大' }, { status: 413 });
  }

  const raw = await req.text().catch(() => '');
  if (raw.length > MAX_BODY_BYTES) {
    return privateJson({ error: '同步数据过大' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return privateJson({ error: '同步数据格式不正确' }, { status: 400 });
  }

  const parsed = StateSchema.safeParse(body);
  if (!parsed.success) {
    return privateJson({ error: parsed.error.issues[0]?.message ?? '同步数据格式不正确' }, { status: 400 });
  }

  const { limited } = await rateLimit(`tv-state-put:${session.userId}`, 60, 60_000, {
    fallback: 'memory',
  });
  if (limited) return privateJson({ error: '同步太频繁，稍后再试' }, { status: 429 });

  try {
    const saved = await saveTvWatchState(session.userId, parsed.data as TvWatchData);
    return privateJson(saved);
  } catch (error) {
    console.error('tv watch state write failed:', error instanceof Error ? error.message : 'unknown');
    return privateJson({ error: '同步暂不可用' }, { status: 503 });
  }
}
