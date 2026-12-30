'use client';

import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { clearSpotlightHistory } from '@/lib/spotlight-storage';

interface User {
  id?: string;
  email: string;
  name?: string;
  avatarUrl?: string | null;
  emailVerified?: true;
  isStudent?: boolean;
  /** 只决定要不要显示后台入口；权限本身由服务端每次请求判定 */
  isAdmin?: boolean;
  /** 只控制电视入口展示，电视页面和接口独立校验权限。 */
  canAccessTv?: boolean;
}

interface PendingEmailVerification {
  email: string;
  resendTicket: string;
  /** undefined 表示登录只检测到未验证，尚未触发新邮件。 */
  emailSent?: boolean;
}

interface AuthActionResult {
  error: string | null;
  verification?: PendingEmailVerification;
  /** 密码已验证但需要 MFA 动态码/恢复码，ticket 5 分钟有效 */
  mfa?: { ticket: string };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthActionResult>;
  verifyMfa: (mfaTicket: string, code: string, rememberDevice?: boolean) => Promise<AuthActionResult>;
  register: (email: string, password: string, name?: string, captcha?: { token: string }, checkout?: string) => Promise<AuthActionResult>;
  resendVerification: (resendTicket: string, checkout?: string) => Promise<string | null>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const identityVersion = useRef(0);
  const identityWrites = useRef(0);
  const t = useTranslations('AuthProvider');
  const locale = useLocale();

  // 纯数据获取：不调用 setState，避免 useEffect 里调用含 setState 的函数触发规则
  const fetchUser = useCallback(async (): Promise<User | null> => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      return data.user ?? null;
    } catch {
      return null;
    }
  }, []);

  // 挂载时拉一次当前用户：setState 都在 .then() 异步回调里
  useEffect(() => {
    let cancelled = false;
    const version = ++identityVersion.current;
    fetchUser().then((u) => {
      if (cancelled) return;
      if (version === identityVersion.current) setUser(u);
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [fetchUser]);

  // 对外暴露的 refresh：事件处理器可以调用，setState 在 await 之后（异步）
  const refresh = useCallback(async () => {
    // 查询不能抢占登录/登出；否则登出完成后仍可能显示旧账号。
    if (identityWrites.current > 0) return;
    const version = ++identityVersion.current;
    const u = await fetchUser();
    if (version !== identityVersion.current) return;
    setUser(u);
    setLoading(false);
  }, [fetchUser]);

  const login = async (email: string, password: string): Promise<AuthActionResult> => {
    const version = ++identityVersion.current;
    identityWrites.current += 1;
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, locale }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'EMAIL_UNVERIFIED' && typeof data.resendTicket === 'string') {
          return {
            error: null,
            verification: {
              email: email.trim().toLowerCase(),
              resendTicket: data.resendTicket,
            },
          };
        }
        return { error: data.error || t('loginFailed') };
      }
      // 密码验证通过但启用了 MFA：不设 user，交给表单切到验证码步骤
      if (data.mfaRequired && typeof data.mfaTicket === 'string') {
        return { error: null, mfa: { ticket: data.mfaTicket } };
      }
      if (version === identityVersion.current) { setUser(data.user); setLoading(false); }
      return { error: null };
    } finally { identityWrites.current -= 1; }
  };

  const verifyMfa = async (
    mfaTicket: string,
    code: string,
    rememberDevice = false,
  ): Promise<AuthActionResult> => {
    const version = ++identityVersion.current;
    identityWrites.current += 1;
    try {
      const res = await fetch('/api/auth/mfa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // mfaTicket 为空串时由服务端从 httpOnly cookie 取票（微信扫码重定向链路）
        body: JSON.stringify({ mfaTicket, code, locale, rememberDevice }),
      });
      const data = await res.json();
      if (!res.ok) return { error: data.error || t('loginFailed') };
      if (version === identityVersion.current) { setUser(data.user); setLoading(false); }
      return { error: null };
    } finally { identityWrites.current -= 1; }
  };

  const register = async (email: string, password: string, name?: string, captcha?: { token: string }, checkout?: string): Promise<AuthActionResult> => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password,
        name,
        locale,
        checkout,
        ...(captcha && { captchaToken: captcha.token }),
      }),
    });
    const data = await res.json();
    if (!res.ok) return { error: data.error || t('registerFailed') };
    if (data.verificationRequired && typeof data.resendTicket === 'string') {
      return {
        error: null,
        verification: {
          email: email.trim().toLowerCase(),
          resendTicket: data.resendTicket,
          emailSent: data.emailSent === true,
        },
      };
    }
    return { error: t('registerFailed') };
  };

  const resendVerification = async (resendTicket: string, checkout?: string): Promise<string | null> => {
    const res = await fetch('/api/auth/resend-verification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resendTicket, checkout }),
    });
    const data = await res.json();
    return res.ok ? null : data.error || t('registerFailed');
  };

  const logout = async () => {
    const version = ++identityVersion.current;
    identityWrites.current += 1;
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Logout failed');
      // 共享设备上，搜索历史可能包含 TV 片名；登出即清理。
      clearSpotlightHistory();
      if (version === identityVersion.current) { setUser(null); setLoading(false); }
    } finally { identityWrites.current -= 1; }
  };

  return (
    <AuthContext value={{ user, loading, login, verifyMfa, register, resendVerification, logout, refresh }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
