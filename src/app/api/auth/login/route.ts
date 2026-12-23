import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { compare, hash } from 'bcryptjs';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { createSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { canAccessTv } from '@/lib/tv-access';
import { createEmailVerificationResendTicket } from '@/lib/email-verification';
import {
  MFA_CHALLENGE_COOKIE,
  createMfaChallengeTicket,
  mfaChallengeCookieOptions,
} from '@/lib/admin-mfa';
import { TRUSTED_DEVICE_COOKIE, isTrustedDeviceToken } from '@/lib/trusted-device';
import { rateLimit, getClientIp } from '@/lib/rate-limit';
import { assertMatchingOrigin } from '@/lib/csrf';
import { eq } from 'drizzle-orm';

/**
 * 邮箱不存在时用来消耗等量时间的假哈希，避免用响应快慢区分账号是否已注册。
 * 惰性生成并缓存，内容是对随机串的哈希，永远匹配不上任何密码。
 */
let dummyHash: Promise<string> | null = null;
function getDummyHash(): Promise<string> {
  dummyHash ??= hash(randomUUID(), 12);
  return dummyHash;
}

export async function POST(req: NextRequest) {
  // CSRF 纵深防御：写接口必须来自本站 Origin
  const forbidden = assertMatchingOrigin(req);
  if (forbidden) return forbidden;

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = typeof body?.password === 'string' ? body.password : '';
  const locale = body?.locale === 'en' ? 'en' : 'zh';

  if (!email || !password) {
    return NextResponse.json({ error: '请输入邮箱和密码' }, { status: 400 });
  }

  // 双维度限流：
  //   按 IP —— 挡住来自单一来源的批量尝试
  //   按邮箱 —— 挡住换 IP 针对同一账号的爆破，这是只按 IP 限流拦不住的
  // 两者都 failClosed：Redis 异常时宁可拒绝登录，也不留出「先打挂 Redis 再撞库」的窗口。
  // 代价是 Redis 故障期间无人能登录，对本站规模属于可接受的取舍。
  const ip = getClientIp(req);
  const byIp = await rateLimit(`login:ip:${ip}`, 10, 60_000, { failClosed: true, fallback: 'memory' });
  // IP 耗尽后不再创建邮箱窗口，避免继续用任意邮箱填满内存降级限流器。
  if (byIp.limited) {
    return NextResponse.json({ error: '登录尝试过于频繁，请稍后再试' }, { status: 429 });
  }

  const byEmail = await rateLimit(`login:email:${email}`, 10, 900_000, { failClosed: true, fallback: 'memory' });
  if (byEmail.limited) {
    return NextResponse.json({ error: '登录尝试过于频繁，请稍后再试' }, { status: 429 });
  }

  const rows = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const user = rows[0];

  // 邮箱不存在时也跑一次 compare，让两种失败路径耗时接近，避免账号枚举
  const passwordMatches = await compare(password, user?.passwordHash ?? (await getDummyHash()));

  if (!user || !passwordMatches) {
    return NextResponse.json({ error: '邮箱或密码错误' }, { status: 401 });
  }

  // 密码校验通过后再拦截封禁账号，避免通过错误码枚举封禁状态，也不签发验证邮件重发凭证
  if (user.disabledAt) {
    return NextResponse.json(
      {
        error: locale === 'en' ? 'This account has been disabled' : '该账号已被封禁，请联系管理员',
        code: 'ACCOUNT_DISABLED',
      },
      { status: 403 },
    );
  }

  if (!user.emailVerified) {
    const resendTicket = await createEmailVerificationResendTicket({
      userId: user.id,
      email: user.email,
      locale,
    });
    return NextResponse.json(
      {
        error: '请先验证邮箱',
        code: 'EMAIL_UNVERIFIED',
        resendTicket,
      },
      { status: 403 },
    );
  }

  // MFA：已启用 TOTP 的账户在密码验证通过后不直接签发 session，
  // 而是返回 5 分钟有效的挑战 ticket，由 /api/auth/mfa 验证动态码后才能登录。
  //
  // 例外是「记住此设备」：30 天内在本浏览器过过一次动态码就免挑战。
  // 攻击者用的本来就是新设备/新浏览器，拿不到这枚 cookie，仍会被挡在动态码前。
  if (
    user.totpEnabled &&
    !(await isTrustedDeviceToken(
      req.cookies.get(TRUSTED_DEVICE_COOKIE)?.value,
      user.id,
      user.tokenVersion,
    ))
  ) {
    const mfaTicket = await createMfaChallengeTicket({
      userId: user.id,
      email: user.email,
      name: user.name ?? undefined,
      tokenVersion: user.tokenVersion,
    });
    // 同时写 cookie：微信扫码那条重定向链路没有 JSON 通道，只能从 cookie 取票
    const res = NextResponse.json({ mfaRequired: true, mfaTicket });
    res.cookies.set(MFA_CHALLENGE_COOKIE, mfaTicket, mfaChallengeCookieOptions());
    return res;
  }

  await createSession({
    userId: user.id,
    email: user.email,
    name: user.name ?? undefined,
    tokenVersion: user.tokenVersion,
    emailVerified: true,
  });

  return NextResponse.json({
    success: true,
    user: {
      id: user.id, email: user.email, name: user.name, emailVerified: true,
      isAdmin: isAdminSession(user),
      canAccessTv: canAccessTv({ ...user, hasTvMembership: Boolean(user.tvMembershipGrantedAt) }),
    },
  });
}
