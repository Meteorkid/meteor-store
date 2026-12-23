import { NextRequest, NextResponse } from 'next/server';
import { hash } from 'bcryptjs';
import { and, eq, isNull } from 'drizzle-orm';
import { z } from 'zod';
import { isAdminEmail, isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { grantAdminPass } from '@/lib/admin-pass-gifts';
import {
  getAdminRoster,
  getAdminUserDetail,
  getUserEmailById,
  getUserResetContext,
  listAdminUsers,
  resetUserMfa,
  revokeGiftPass,
  revokeTvMembership,
  revokeUserSessions,
  revokeUserToken,
  setUserDisabled,
  setUserEmailVerified,
  type AdminUserFilter,
} from '@/lib/admin-users';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { db } from '@/lib/db';
import { users } from '@/lib/db/schema';
import { isEmailDeliveryConfigured, sendPasswordReset } from '@/lib/email';
import { createPasswordResetToken } from '@/lib/password-reset';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const FILTERS = ['all', 'pass', 'pass-expired', 'tv', 'admin', 'unverified', 'disabled', 'mfa', 'wechat'] as const;

const ActionSchema = z.discriminatedUnion('action', [
  z.object({ action: z.literal('revoke-sessions'), userId: z.string().min(1).max(100) }),
  z.object({ action: z.literal('reset-mfa'), userId: z.string().min(1).max(100) }),
  z.object({ action: z.literal('revoke-tv-membership'), userId: z.string().min(1).max(100) }),
  z.object({
    action: z.literal('revoke-gift-pass'),
    userId: z.string().min(1).max(100),
    orderId: z.string().min(1).max(120),
  }),
  z.object({
    action: z.literal('revoke-token'),
    userId: z.string().min(1).max(100),
    tokenId: z.string().min(1).max(120),
  }),
  z.object({
    action: z.literal('send-password-reset'),
    userId: z.string().min(1).max(100),
    locale: z.enum(['zh', 'en']).default('zh'),
  }),
  z.object({
    action: z.literal('set-disabled'),
    userId: z.string().min(1).max(100),
    disabled: z.boolean(),
  }),
  z.object({
    action: z.literal('set-email-verified'),
    userId: z.string().min(1).max(100),
    verified: z.boolean(),
  }),
]);

const CreateOrGiftSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('create-user'),
    email: z.string().trim().toLowerCase().email().max(254),
    name: z.string().trim().max(30).optional(),
    password: z.string().min(8).max(72).refine(password => Buffer.byteLength(password, 'utf8') <= 72),
  }),
  z.object({
    action: z.literal('grant-membership'),
    userId: z.string().min(1).max(100),
    planId: z.enum(['monthly', 'annual', 'lifetime', 'tv']),
    requestId: z.string().uuid(),
  }),
]);

/**
 * 这个接口返回全站账号的邮箱、消费额和授权码明文，一条都不该被缓存。
 * 线上是 nginx 反代，反代层对 /api/* 做统一缓存策略是常见操作——
 * 不显式声明就等着某天被缓存下来。
 */
function privateJson(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

/**
 * 非管理员一律 404：403 等于告诉对方「这里有个后台」。
 * 这条也要 no-store——反代把它缓存下来的话，真正的管理员随后拿到的也是这个 404。
 */
function forbidden() {
  return privateJson({ error: 'Not found' }, { status: 404 });
}

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const params = req.nextUrl.searchParams;

  if (params.get('roster') === '1') {
    return privateJson({ roster: await getAdminRoster() });
  }

  const userId = params.get('userId');
  if (userId) {
    const detail = await getAdminUserDetail(userId);
    if (!detail) return privateJson({ error: '账号不存在' }, { status: 404 });
    return privateJson({ detail });
  }

  const filterParam = params.get('filter');
  const filter = (FILTERS as readonly string[]).includes(filterParam ?? '')
    ? (filterParam as AdminUserFilter)
    : 'all';

  const page = await listAdminUsers({
    query: params.get('q') ?? undefined,
    filter,
    page: Number(params.get('page')) || 1,
    pageSize: Number(params.get('pageSize')) || undefined,
  });
  return privateJson(page);
}

export async function POST(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();
  if (req.headers.get('X-Admin-User') !== session.userId) {
    return privateJson({ error: '账号已变化，请刷新后重试', code: 'session_changed' }, { status: 409 });
  }

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-users-write:${session.userId}:${ip}`, 15, 60_000, { fallback: 'memory' });
  if (limited) return privateJson({ error: '请求过于频繁' }, { status: 429 });

  const parsed = CreateOrGiftSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return privateJson({ error: '参数无效' }, { status: 400 });
  const input = parsed.data;

  if (input.action === 'create-user') {
    if (isAdminEmail(input.email)) {
      return privateJson({ error: '此邮箱为管理员保留邮箱，请使用其他邮箱' }, { status: 403 });
    }
    const [created] = await db.insert(users).values({
      id: `U${crypto.randomUUID()}`,
      email: input.email,
      name: input.name || null,
      passwordHash: await hash(input.password, 12),
      emailVerified: false,
      createdAt: new Date().toISOString(),
    }).onConflictDoNothing({ target: users.email }).returning({ id: users.id, email: users.email });
    if (!created) return privateJson({ error: '该邮箱已注册' }, { status: 409 });
    await logAdminAction(session, {
      action: 'user.create', targetType: 'user', targetId: created.id, detail: { email: created.email }, ip,
    });
    return privateJson({ success: true, userId: created.id, email: created.email }, { status: 201 });
  }

  const { userId, planId, requestId } = input;
  if (planId === 'tv') {
    // 条件更新使并发和重复赠送只保留首次开通时间。
    const [granted] = await db.update(users)
      .set({ tvMembershipGrantedAt: new Date().toISOString() })
      .where(and(eq(users.id, userId), isNull(users.tvMembershipGrantedAt)))
      .returning({ email: users.email });
    if (!granted) {
      if (!await getUserEmailById(userId)) return privateJson({ error: '账号不存在' }, { status: 404 });
      return privateJson({ success: true, alreadyGranted: true });
    }
    await logAdminAction(session, {
      action: 'user.grant-membership', targetType: 'user', targetId: userId,
      detail: { email: granted.email, planId, requestId }, ip,
    });
    return privateJson({ success: true, alreadyGranted: false });
  }

  const grant = await grantAdminPass({ userId, planId, requestId });
  if (grant.status === 'not_found') return privateJson({ error: '账号不存在' }, { status: 404 });
  if (grant.status === 'conflict') return privateJson({ error: '赠送请求与原记录不一致，请刷新后重试' }, { status: 409 });
  if (grant.status === 'created') {
    await logAdminAction(session, {
      action: 'user.grant-membership', targetType: 'user', targetId: userId,
      detail: { email: grant.email, planId, requestId }, ip,
    });
  }
  return privateJson({ success: true, alreadyGranted: grant.status === 'existing' });
}

export async function PATCH(req: NextRequest) {
  // CSRF 纵深防御：解除他人两步验证的敏感度不低于 /api/admin/mfa，那边有这道，这里也要有
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-users:ip:${ip}`, 30, 60_000, { fallback: 'memory' });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const parsed = ActionSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: '参数无效' }, { status: 400 });
  }
  const { action, userId } = parsed.data;

  const targetEmail = await getUserEmailById(userId);
  if (!targetEmail) {
    return NextResponse.json({ error: '账号不存在' }, { status: 404 });
  }
  const targetIsSelf = userId === session.userId;

  if (action === 'revoke-sessions') {
    /*
     * 不允许对自己执行。自己要下线走正常登出即可，而从这里点下去的后果是：
     * session 当场失效 → 页面刷新拿到 forbidden() 的 404 → 弹一句「Not found」，
     * 管理员完全不知道是自己把自己踢了。
     */
    if (targetIsSelf) {
      return NextResponse.json(
        { error: '不能在这里下线自己，请直接退出登录' },
        { status: 400 },
      );
    }
    const tokenVersion = await revokeUserSessions(userId);
    if (tokenVersion === null) {
      return NextResponse.json({ error: '账号不存在' }, { status: 404 });
    }
    await logAdminAction(session, {
      action: 'user.revoke-sessions',
      targetType: 'user',
      targetId: userId,
      detail: { email: targetEmail, tokenVersion },
      ip,
    });
    return NextResponse.json({ success: true, tokenVersion });
  }

  if (action === 'reset-mfa') {
    /*
     * 不允许在这里解除自己的两步验证。
     * /admin/mfa 的关闭流程要求出示一个有效 TOTP 码或恢复码；这条接口只认管理员身份，
     * 放开等于给「拿到一个活着的管理员会话」的人开一条免验证关闭 MFA 的近路。
     * 帮别人解锁是运维需要，解自己的没有这个需要。
     */
    if (targetIsSelf) {
      return NextResponse.json(
        { error: '不能在这里解除自己的两步验证，请到「登录保护」页用验证码关闭' },
        { status: 400 },
      );
    }
    const reset = await resetUserMfa(userId);
    if (!reset) {
      return NextResponse.json({ error: '该账号没有开启两步验证' }, { status: 409 });
    }
    await logAdminAction(session, {
      action: 'user.reset-mfa',
      targetType: 'user',
      targetId: userId,
      // 这个动作同时递增了 token_version，留痕里要写明，否则事后看不出会话为何全断
      detail: { email: targetEmail, sessionsRevoked: true },
      ip,
    });
    return NextResponse.json({ success: true });
  }

  if (action === 'revoke-tv-membership') {
    const revoked = await revokeTvMembership(userId);
    if (!revoked) {
      return NextResponse.json({ error: '该账号当前没有已授予的 TV 会员' }, { status: 409 });
    }
    await logAdminAction(session, {
      action: 'user.revoke-tv-membership',
      targetType: 'user',
      targetId: userId,
      detail: { email: targetEmail },
      ip,
    });
    return NextResponse.json({ success: true });
  }

  if (action === 'revoke-gift-pass') {
    const revoked = await revokeGiftPass(userId, parsed.data.orderId);
    if (!revoked) {
      return NextResponse.json({ error: '未找到有效的管理员赠送 Pass 订单' }, { status: 409 });
    }
    await logAdminAction(session, {
      action: 'user.revoke-gift-pass',
      targetType: 'order',
      targetId: parsed.data.orderId,
      detail: { email: targetEmail, userId },
      ip,
    });
    return NextResponse.json({ success: true });
  }

  if (action === 'revoke-token') {
    const prefix = await revokeUserToken(userId, parsed.data.tokenId);
    if (!prefix) {
      return NextResponse.json({ error: '令牌不存在或已吊销' }, { status: 409 });
    }
    await logAdminAction(session, {
      action: 'user.revoke-token',
      targetType: 'user',
      targetId: userId,
      detail: { email: targetEmail, tokenId: parsed.data.tokenId, tokenPrefix: prefix },
      ip,
    });
    return NextResponse.json({ success: true });
  }

  if (action === 'send-password-reset') {
    if (!isEmailDeliveryConfigured()) {
      return NextResponse.json({ error: '邮件服务尚未配置，无法发送重置链接' }, { status: 503 });
    }
    const resetContext = await getUserResetContext(userId);
    if (resetContext?.disabledAt) {
      return NextResponse.json({ error: '该账号已被封禁，请先解除封禁后再发送重置邮件' }, { status: 409 });
    }
    if (!resetContext?.emailVerified) {
      return NextResponse.json({ error: '该账号邮箱尚未验证，无法发送重置密码邮件' }, { status: 409 });
    }
    const token = await createPasswordResetToken({
      userId: resetContext.id,
      email: resetContext.email,
      tokenVersion: resetContext.tokenVersion,
    });
    await sendPasswordReset({
      email: resetContext.email,
      token,
      locale: parsed.data.locale,
    });
    await logAdminAction(session, {
      action: 'user.send-password-reset',
      targetType: 'user',
      targetId: userId,
      detail: { email: targetEmail },
      ip,
    });
    return NextResponse.json({ success: true });
  }

  if (action === 'set-disabled') {
    const { disabled } = parsed.data;
    if (disabled && (targetIsSelf || isAdminEmail(targetEmail))) {
      return NextResponse.json(
        { error: '不能封禁自己或管理员账号' },
        { status: 400 },
      );
    }
    const result = await setUserDisabled(userId, disabled);
    if (!result.changed) {
      return NextResponse.json({ error: '状态未变化' }, { status: 409 });
    }
    await logAdminAction(session, {
      action: disabled ? 'user.disable' : 'user.enable',
      targetType: 'user',
      targetId: userId,
      detail: disabled
        ? { email: targetEmail, disabledAt: result.disabledAt, tokenVersion: result.tokenVersion, sessionsRevoked: true }
        : { email: targetEmail },
      ip,
    });
    return NextResponse.json({
      success: true,
      disabledAt: result.disabledAt,
      tokenVersion: result.tokenVersion,
    });
  }

  const { verified } = parsed.data;
  /*
   * 取消验证会直接剥夺后台权限（isAdminSession 要求 emailVerified），
   * 对管理员执行等于把人锁在门外，而恢复只能改库。
   */
  if (!verified && isAdminEmail(targetEmail)) {
    return NextResponse.json(
      { error: '不能取消管理员账号的邮箱验证，那会让对方进不了后台' },
      { status: 400 },
    );
  }
  const changed = await setUserEmailVerified(userId, verified);
  if (!changed) {
    return NextResponse.json({ error: '状态未变化' }, { status: 409 });
  }
  await logAdminAction(session, {
    action: 'user.set-email-verified',
    targetType: 'user',
    targetId: userId,
    detail: { email: targetEmail, verified },
    ip,
  });
  return NextResponse.json({ success: true });
}
