import { NextRequest, NextResponse } from 'next/server';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { answerMistakeRefund, buyerAction, RefundReviewError } from '@/lib/creem-refunds/service';

const headers = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer' };

export async function POST(request: NextRequest) {
  const forbidden = assertMatchingOrigin(request);
  if (forbidden) return forbidden;
  const { limited } = await rateLimit(`creem-refund-buyer:${getClientIp(request)}`, 30, 60_000, { fallback: 'memory' });
  if (limited) return NextResponse.json({ error: 'limited' }, { status: 429, headers });
  const parsed = buyerAction.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'invalid' }, { status: 400, headers });
  try {
    const result = await answerMistakeRefund(parsed.data);
    return NextResponse.json(result, { headers });
  } catch (error) {
    return NextResponse.json({ error: 'unavailable' }, { status: error instanceof RefundReviewError ? 409 : 503, headers });
  }
}
