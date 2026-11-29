import { cache } from 'react';
import { isAdminSession } from './admin';
import { getSession } from './auth';

/**
 * Meteor TV 的私用访问名单。
 *
 * 管理员天然可以进；`TV_EMAILS` 用来放专门给电视用的普通账号。
 * 不把电视账号塞进 `ADMIN_EMAILS`：电视端只需要看电影，不应该拿到后台权限。
 * 两个变量都为空时，仍然只有管理员能访问。
 */
export function getTvEmails(): string[] {
  return (process.env.TV_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isTvEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  return getTvEmails().includes(email.trim().toLowerCase());
}

export function canAccessTv(
  session: { email?: string | null; emailVerified?: boolean } | null | undefined,
): boolean {
  if (isAdminSession(session)) return true;
  return session?.emailVerified === true && isTvEmail(session.email);
}

/** 同一请求里 generateMetadata 与页面正文共用一次会话读取。 */
export const getTvPageSession = cache(getSession);
