import { SignJWT, jwtVerify } from 'jose';
import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { db } from './db';
import { users } from './db/schema';

export const SESSION_COOKIE_NAME = 'ms_session';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
/** 电视是长期登录设备：浏览器对 Set-Cookie 的 max-age 上限约 400 天，取满。 */
export const TV_SESSION_MAX_AGE = 60 * 60 * 24 * 400;

const COOKIE_NAME = SESSION_COOKIE_NAME;
const MAX_AGE = SESSION_MAX_AGE;

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not set');
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  userId: string;
  email: string;
  name?: string;
  /** 只有邮箱已验证的账户才允许签发正式会话。 */
  emailVerified: true;
  /** 写入 JWT 的 token 版本号。改密等"踢掉其他会话"操作会递增它，
   *  getSession 比对 session 内的 tokenVersion 与数据库当前值，
   *  不一致则视为过期——所有旧设备上持有的 token 立即失效。 */
  tokenVersion?: number;
}

export type VerifiedSession = SessionPayload & {
  /** 读取会话时从数据库获取，只用于本次请求，不写入 JWT。 */
  hasTvMembership?: boolean;
};

type SessionOptions = { throwOnLookupError?: boolean };

type DecodedSessionPayload = Omit<SessionPayload, 'emailVerified'> & {
  /** 兼容邮箱验证上线前签发的旧会话。 */
  emailVerified?: true;
};

/**
 * 只签名，不落 cookie。
 *
 * 电视端是原生 `<form>` 提交，跳转响应必须由 Route Handler 直接写
 * `Set-Cookie`；`cookies()` 那套更适合 Server Action，这里留一个可复用的
 * 签名入口，避免电视登录为了拿 token 再走一遍别扭的 cookie 上下文。
 */
export async function signSession(payload: SessionPayload, maxAge: number = MAX_AGE): Promise<string> {
  if (payload.emailVerified !== true) {
    throw new Error('Cannot create a session for an unverified email');
  }

  return new SignJWT({
    userId: payload.userId,
    email: payload.email,
    name: payload.name,
    emailVerified: true,
    tokenVersion: payload.tokenVersion ?? 0,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${maxAge}s`)
    .sign(getSecret());
}

export async function createSession(payload: SessionPayload): Promise<string> {
  const token = await signSession(payload);

  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: MAX_AGE,
    path: '/',
  });

  return token;
}

/**
 * 读取会话。每次都校验数据库中的 tokenVersion 是否与会话内一致——
 * 这是"改密踢掉其他会话"的核心：旧 token 的 tokenVersion 落后于 DB，
 * 直接当作未登录处理。代价是每次 getSession 多一次主键查询，可接受。
 *
 * 数据库不可达时 fail closed，避免已撤销、已删号或已取消验证的会话恢复身份。
 */
export async function getSession(options?: SessionOptions): Promise<VerifiedSession | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (!token) return null;

  let payload: DecodedSessionPayload;
  try {
    const verified = await jwtVerify(token, getSecret());
    payload = verified.payload as unknown as DecodedSessionPayload;
  } catch {
    return null;
  }

  return validateSession(payload, options);
}

/** 电视扫码领用也需复核批准后可能变化的账号状态。 */
export async function validateSession(
  payload: DecodedSessionPayload, options?: SessionOptions,
): Promise<VerifiedSession | null> {
  // 校验 tokenVersion：与数据库当前值不一致则视为过期
  try {
    const [row] = await db
      .select({
        tokenVersion: users.tokenVersion,
        emailVerified: users.emailVerified,
        disabledAt: users.disabledAt,
        tvMembershipGrantedAt: users.tvMembershipGrantedAt,
      })
      .from(users)
      .where(eq(users.id, payload.userId))
      .limit(1);
    if (!row) return null;
    if (payload.tokenVersion !== row.tokenVersion) return null;
    if (!row.emailVerified) return null;
    if (row.disabledAt) return null;
    return { ...payload, emailVerified: true, hasTvMembership: Boolean(row.tvMembershipGrantedAt) };
  } catch {
    // 支持访客购买的入口必须区分身份查询故障和真正的访客。
    if (options?.throwOnLookupError) throw new Error('Session lookup failed');
    // 无法确认当前撤销状态时，JWT 中的旧快照不能恢复正式身份。
    return null;
  }
}

export async function destroySession() {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}
