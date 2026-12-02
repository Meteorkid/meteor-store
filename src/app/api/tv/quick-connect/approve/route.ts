import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { getSiteUrl } from '@/lib/constants';
import { canAccessTv } from '@/lib/tv-access';
import { approveTvPairing } from '@/lib/tv/pairing';

function redirect(locale: 'zh' | 'en', code: string, params: Record<string, string> = {}) {
  const url = new URL(`${getSiteUrl()}/${locale}/tv-pair`);
  url.searchParams.set('code', code);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  return NextResponse.redirect(url, 303);
}

/** 手机端确认一台电视的扫码登录请求。 */
export async function POST(req: NextRequest) {
  const forbidden = assertMatchingOrigin(req);
  if (forbidden) return forbidden;

  const form = await req.formData().catch(() => null);
  const locale: 'zh' | 'en' = form?.get('locale') === 'en' ? 'en' : 'zh';
  const code = String(form?.get('code') ?? '').trim();

  if (!/^\d{6}$/.test(code)) return redirect(locale, code, { e: '1' });

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: '请先登录' }, { status: 401 });
  }
  if (!canAccessTv(session)) return redirect(locale, code, { e: '2' });

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`tv-pair-approve:${session.userId}:${ip}`, 12, 60_000, {
    fallback: 'memory',
  });
  if (limited) return redirect(locale, code, { e: '3' });

  const approved = approveTvPairing(code, session);
  return redirect(locale, code, approved ? { ok: '1' } : { e: '1' });
}
