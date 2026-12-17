import { cache } from 'react';
import { getSession } from './auth';

/** 仅允许唯一的已验证电视账号。缺失或多账号配置一律拒绝。 */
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
  return session?.emailVerified === true && isTvEmail(session.email);
}

/** 同一请求里 generateMetadata 与页面正文共用一次会话读取。 */
export const getTvPageSession = cache(() => getSession());
