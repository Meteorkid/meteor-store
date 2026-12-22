import { NextRequest, NextResponse } from 'next/server';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { manageMistakeRefund, RefundReviewError, staffAction } from '@/lib/creem-refunds/service';

const headers = { 'Cache-Control': 'private, no-store' };

export async function POST(request: NextRequest) {
  const forbidden = assertMatchingOrigin(request);
  if (forbidden) return forbidden;
  const ip = getClientIp(request);
  const { limited } = await rateLimit(`refund-admin:${ip}`, 20, 60_000, { fallback: 'memory' });
  if (limited) return NextResponse.json({ error: 'limited' }, { status: 429, headers });
  const session = await getSession();
  if (!session || !isAdminSession(session)) return NextResponse.json({ error: 'not-found' }, { status: 404, headers });
  const parsed = staffAction.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400, headers });
  const input = parsed.data;
  try {
    const result = await manageMistakeRefund(input, session.userId);
    await logAdminAction(session, {
      action: `order.creem-mistake.${input.action}`, targetType: 'order', targetId: input.orderId, ip,
      detail: { status: result.status, quoteId: result.quoteId },
    });
    return NextResponse.json(result, { headers });
  } catch (error) {
    if (error instanceof RefundReviewError) return NextResponse.json({ error: error.message }, { status: 409, headers });
    return NextResponse.json({ error: 'unavailable' }, { status: 503, headers });
  }
}
