import { NextRequest, NextResponse } from 'next/server';
import { compare, hash } from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { SESSION_COOKIE_NAME, TV_SESSION_MAX_AGE, signSession } from '@/lib/auth';
import { canAccessTv } from '@/lib/tv-access';
import { rateLimit, getClientIp } from '@/lib/rate-limit';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getSiteUrl } from '@/lib/constants';

/**
 * 电视端的登录入口：原生 `<form method="post">`，不经过任何前端 JS。
 *
 * 为什么不用 `/api/auth/login`：那个接口吃 JSON，靠 React 的 fetch 提交。
 * 电视的 WebView 内核老旧，页面脚本随时可能整段跑不起来；登录是唯一
 * 必须成功的一步，所以做成「浏览器原生表单提交 → 303 回影院页」。
 * 顺带把会话 cookie 直接写在跳转响应上，不依赖 `cookies()` 的上下文。
 *
 * 错误统一用 `?e=` 数字回跳，页面只做文案映射，不在 URL 里回显邮箱。
 */

let dummyHash: Promise<string> | null = null;
function getDummyHash(): Promise<string> {
  dummyHash ??= hash(`${Date.now()}-${Math.random()}`, 12);
  return dummyHash;
}

type Locale = 'zh' | 'en';

function redirectBack(locale: Locale, code: string, next?: 'tv') {
  const url = new URL(`${getSiteUrl()}/${locale}/tv-lite`);
  url.searchParams.set('e', code);
  if (next === 'tv') url.searchParams.set('next', 'tv');
  return NextResponse.redirect(url, 303);
}

export async function POST(req: NextRequest) {
  const forbidden = assertMatchingOrigin(req);
  if (forbidden) return forbidden;

  const form = await req.formData().catch(() => null);
  const email = String(form?.get('email') ?? '').trim().toLowerCase();
  const password = String(form?.get('password') ?? '');
  const locale: Locale = form?.get('locale') === 'en' ? 'en' : 'zh';
  const next = form?.get('next') === 'tv' ? 'tv' : undefined;

  if (!email || !password) return redirectBack(locale, '1', next);

  const ip = getClientIp(req);
  const byIp = await rateLimit(`tv-login:ip:${ip}`, 10, 60_000, { failClosed: true, fallback: 'memory' });
  if (byIp.limited) return redirectBack(locale, '4', next);

  const byEmail = await rateLimit(`tv-login:email:${email}`, 10, 900_000, {
    failClosed: true,
    fallback: 'memory',
  });
  if (byEmail.limited) return redirectBack(locale, '4', next);

  const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const user = rows[0];

  // 邮箱不存在时也跑一次 compare，避免用响应快慢枚举账号。
  const passwordMatches = await compare(password, user?.passwordHash ?? (await getDummyHash()));
  if (!user || !passwordMatches) return redirectBack(locale, '1', next);

  if (user.disabledAt) return redirectBack(locale, '6', next);
  if (!user.emailVerified) return redirectBack(locale, '3', next);
  if (user.totpEnabled) return redirectBack(locale, '5', next);
  if (!canAccessTv({ ...user, hasTvMembership: Boolean(user.tvMembershipGrantedAt) })) return redirectBack(locale, '2', next);

  const token = await signSession(
    {
      userId: user.id,
      email: user.email,
      name: user.name ?? undefined,
      tokenVersion: user.tokenVersion,
      emailVerified: true,
    },
    TV_SESSION_MAX_AGE,
  );

  const res = NextResponse.redirect(new URL(`${getSiteUrl()}/${locale}/${next === 'tv' ? 'tv?tv=1' : 'tv-lite'}`), 303);
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: TV_SESSION_MAX_AGE,
    path: '/',
  });
  return res;
}
