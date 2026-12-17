import { cache } from 'react';
import { isAdminSession } from './admin';
import { getSession } from './auth';

/** 专用电视账号必须唯一。管理员独立校验，会员资格不授予影院权限。 */
export function getTvEmails(): string[] {
  return (process.env.TV_EMAILS ?? '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isTvEmail(email: string | undefined | null): boolean {
  if (!email) return false;
  const emails = getTvEmails();
  return emails.length === 1 && emails[0] === email.trim().toLowerCase();
}

export function canAccessTv(
  session: { email?: string | null; emailVerified?: boolean; hasTvMembership?: boolean } | null | undefined,
): boolean {
  return isAdminSession(session) || (session?.emailVerified === true && isTvEmail(session.email));
}

/** 同一请求里 generateMetadata 与页面正文共用一次会话读取。 */
export const getTvPageSession = cache(() => getSession());
