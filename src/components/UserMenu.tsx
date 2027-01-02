'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import AdminPendingBadge, { AdminPendingCount } from './AdminPendingBadge';
import LoginCta from './LoginCta';
import { useLocale, useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { useAuth } from './AuthProvider';
import { usePassStatus } from './usePassStatus';
import PassStatusNotice from './PassStatusNotice';

export default function UserMenu({
  popoverPlacement = 'bottom',
  variant = 'icon',
  compact = false,
}: {
  popoverPlacement?: 'bottom' | 'right';
  variant?: 'icon' | 'card';
  compact?: boolean;
} = {}) {
  const t = useTranslations('Header');
  const locale = useLocale();
  const common = useTranslations('common');
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [logoutPending, setLogoutPending] = useState(false);
  const [logoutFailed, setLogoutFailed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pass = usePassStatus();
  const passStatus = pass.status;

  useEffect(() => {
    const handleClick = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const closeFromHeader = (event: Event) => {
      const except = (event as CustomEvent).detail;
      if (!(except instanceof Node) || !ref.current?.contains(except)) setOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !ref.current?.hasAttribute('data-header-popover-open')) return;
      event.preventDefault();
      setOpen(false);
      ref.current.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', handleClick);
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('header:close-popovers', closeFromHeader);
    return () => {
      document.removeEventListener('pointerdown', handleClick);
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('header:close-popovers', closeFromHeader);
    };
  }, []);

  if (loading) {
    return <div className="h-8 w-8 animate-pulse rounded-full bg-white/10" />;
  }

  if (!user) {
    return variant === 'card' && compact ? (
      <Link
        href="/login"
        aria-label={t('login')}
        title={t('login')}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-black/[0.04] text-sm font-semibold text-current transition-colors hover:bg-black/[0.08]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <path d="m10 17 5-5-5-5" />
          <path d="M15 12H3" />
        </svg>
      </Link>
    ) : (
      <LoginCta label={t('login')} fullWidth={variant === 'card'} />
    );
  }

  const initial = (user.name?.[0] || user.email[0]).toUpperCase();
  const isCard = variant === 'card' && !compact;
  const popupPos = popoverPlacement === 'right'
    ? 'fixed left-[260px] max-xl:left-[248px] bottom-[14px] top-auto right-auto z-[70]'
    : 'absolute right-0 top-full mt-2';

  return (
    <div ref={ref} className={`relative ${isCard ? 'w-full' : ''}`} data-header-popover-open={open ? '' : undefined}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={isCard
          ? 'relative flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-left transition-colors hover:bg-white/[0.08]'
          : 'relative flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-sm font-bold text-white transition-transform hover:scale-105 overflow-hidden'}
        data-study-user-card={isCard ? 'true' : undefined}
        aria-label={t('userMenuAria')}
        aria-expanded={open}
      >
        <span className={isCard
          ? 'relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-violet-600 text-xs font-bold text-white'
          : 'relative flex h-full w-full items-center justify-center'}>
          {passStatus?.hasPass && (
            <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 border border-black" />
            </span>
          )}
          {user.isAdmin && <AdminPendingBadge label={t('adminDashboard')} />}
          {user.avatarUrl ? (
            <Image
              src={user.avatarUrl}
              alt=""
              width={32}
              height={32}
              unoptimized
              className="h-full w-full object-cover"
            />
          ) : (
            initial
          )}
        </span>
        {isCard && (
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12.5px] font-semibold leading-tight">{user.name || t('defaultUserName')}</span>
            <span className="block truncate text-[10.5px] leading-tight opacity-65">{user.email}</span>
          </span>
        )}
      </button>

      {open && (
        <div
          data-study-user-menu-panel="true"
          data-popover-placement={popoverPlacement}
          className={`${popupPos} w-56 max-h-[calc(100dvh-32px)] overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[var(--site-modal-bg)] shadow-2xl backdrop-blur-xl`}
          data-transparency-surface="panel"
        >
          <div className="border-b border-white/[0.06] px-4 py-3">
            <p className="text-sm font-medium text-white flex items-center gap-2">
              {user.name || t('defaultUserName')}
              {passStatus?.hasPass && (
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-500/20 to-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-bold tracking-wider text-emerald-300">
                  PASS
                </span>
              )}
            </p>
            <p className="text-xs text-gray-500">{user.email}</p>
            <PassStatusNotice error={pass.error} onRetry={pass.retry} />
          </div>
          <div className="py-1">
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('account')}
            </Link>
            {user.canAccessTv && (
              <a href={`/${locale}/tv`} onClick={() => setOpen(false)}
                className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white">
                Meteor TV
              </a>
            )}
            <Link
              href="/blog/submit"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('writeArticle')}
            </Link>
            <Link
              href="/blog/my-posts"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('myPosts')}
            </Link>
            <Link
              href="/blog/favorites"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('myFavorites')}
            </Link>
            {/*
              管理员只给一条通往后台总入口的链接，不在这里罗列具体页面。
              这里原本是「待审核」「邀请码」两条深链接——那是后台只有两个页面时
              加的，此后后台长到 12 个页面，菜单一直没跟上，反而没有任何一条能
              到达总入口，桌面端只能手输网址。总入口页自带完整导航，
              以后新增后台页不需要再回来改这里。
            */}
            {user.isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-2 px-4 py-2 text-sm text-amber-300/80 transition-colors hover:bg-white/5 hover:text-amber-300"
              >
                <span>{t('adminDashboard')}</span>
                <AdminPendingCount />
              </Link>
            )}
            <Link
              href="/apps"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('myProducts')}
            </Link>
            <Link
              href="/orders"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('myOrders')}
            </Link>
            <Link
              href="/account#software-licenses"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('activationCodes')}
            </Link>
            <Link
              href="/student"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t('studentDiscount')}
            </Link>
          </div>
          <div className="border-t border-white/[0.06] py-1">
            <button
              type="button"
              disabled={logoutPending}
              onClick={async () => {
                if (logoutPending) return;
                setLogoutPending(true);
                setLogoutFailed(false);
                try {
                  await logout();
                  setOpen(false);
                  // 等注销Cookie生效后重取RSC，私有收藏与历史详情不能留在退出后的页面。
                  router.refresh();
                } catch {
                  setLogoutFailed(true);
                } finally { setLogoutPending(false); }
              }}
              className="block w-full px-4 py-2 text-left text-sm text-gray-400 transition-colors hover:bg-white/5 hover:text-red-400"
            >
              {t('logout')}
            </button>
            {logoutFailed && <p role="status" className="px-4 py-2 text-sm text-amber-200">{common('error')}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
