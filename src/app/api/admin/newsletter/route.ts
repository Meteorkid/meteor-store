import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminSession } from '@/lib/admin';
import { getSession } from '@/lib/auth';
import {
  getNewsletterOverview,
  isNewsletterConfigured,
  lookupNewsletterContact,
} from '@/lib/newsletter';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const EmailSchema = z.string().trim().toLowerCase().email().max(254);

function privateJson(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) {
    return privateJson({ error: 'Not found' }, { status: 404 });
  }

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-newsletter:${session.userId}:${ip}`, 20, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return privateJson({ error: '请求过于频繁' }, { status: 429 });
  }

  const emailParam = req.nextUrl.searchParams.get('email');
  if (emailParam !== null) {
    const parsed = EmailSchema.safeParse(emailParam);
    if (!parsed.success) {
      return privateJson({ error: '邮箱格式无效' }, { status: 400 });
    }
    if (!isNewsletterConfigured()) {
      return privateJson({ configured: false, lookup: null });
    }
    try {
      const lookup = await lookupNewsletterContact(parsed.data);
      return privateJson({ configured: true, lookup });
    } catch {
      return privateJson({ error: '订阅服务暂不可用' }, { status: 502 });
    }
  }

  return privateJson(await getNewsletterOverview());
}
