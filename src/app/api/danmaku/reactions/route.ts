import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  addDanmakuReaction,
  getDanmakuReactionCounts,
  getWeeklyHotDanmaku,
  isDanmakuReactionType,
  isKnownDanmakuId,
  parseDanmakuIds,
} from '@/lib/danmaku-reactions';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const NO_STORE = { 'Cache-Control': 'no-store' };

const reactionSchema = z.object({
  id: z.string().min(1).max(24),
  reaction: z.string().min(1).max(12),
});

/** 卡片打开时读三类计数；列表页额外带本周热榜。 */
export async function GET(request: NextRequest) {
  const ids = parseDanmakuIds(request.nextUrl.searchParams.get('ids'));
  const locale = request.nextUrl.searchParams.get('lang') === 'en' ? 'en' : 'zh';
  const wantsTop = request.nextUrl.searchParams.get('top') === '1';

  const [counts, top] = await Promise.all([
    getDanmakuReactionCounts(ids),
    wantsTop ? getWeeklyHotDanmaku(locale, 5) : Promise.resolve([]),
  ]);

  return NextResponse.json({ counts, top }, { headers: NO_STORE });
}

/** 轻反应只做自增，不写数据库；同一 IP 每分钟最多 30 次。 */
export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = await rateLimit(`danmaku-reaction:${ip}`, 30, 60_000, { fallback: 'memory' });
  if (limit.limited) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers: NO_STORE });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad_json' }, { status: 400, headers: NO_STORE });
  }

  const parsed = reactionSchema.safeParse(body);
  if (!parsed.success || !isKnownDanmakuId(parsed.data.id) || !isDanmakuReactionType(parsed.data.reaction)) {
    return NextResponse.json({ error: 'bad_request' }, { status: 400, headers: NO_STORE });
  }

  const perLine = await rateLimit(`danmaku-reaction:${ip}:${parsed.data.id}`, 8, 60_000, { fallback: 'memory' });
  if (perLine.limited) {
    return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers: NO_STORE });
  }

  try {
    const counts = await addDanmakuReaction(parsed.data.id, parsed.data.reaction);
    return NextResponse.json({ ok: true, counts }, { headers: NO_STORE });
  } catch (error) {
    console.error('[danmaku-reactions] write failed:', error);
    return NextResponse.json({ error: 'unavailable' }, { status: 503, headers: NO_STORE });
  }
}
