'use client';

import { useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { usePathname } from 'next/navigation';
import { useAdminPendingCounts } from './AdminPendingBadge';
import type { AdminBadgeCounts } from '@/lib/admin-stats';

/**
 * 后台侧边导航。
 *
 * 竖排而不是横排：后台已经有 13 个页面，横排要么换行成两三行把正文顶下去，
 * 要么横向滚动把后面几项藏起来——两种都让「这个后台有哪些能力」不可见。
 * 竖排一屏列全，还能按职能分组。
 *
 * **文件名和 href 的字面量写法别改**：`admin-entry.test.ts` 靠正则扫这个文件的源码
 * （`href: '…'`），保证每个 `/admin/*` 目录都在导航里、且导航不指向已删除的页面。
 * 把路径拼成变量或常量表，那条约束会静默失效。
 */

interface NavItem {
  href: string;
  label: string;
  /** 待办条数，>0 时显示徽标 */
  badge?: number;
}

export default function AdminNav({ counts }: { counts?: AdminBadgeCounts }) {
  const t = useTranslations('AdminNav');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  // 与头像角标共享 /api/admin/pending 请求，审核操作后调用 refreshAdminPending() 即同步更新
  const liveCounts = useAdminPendingCounts() ?? counts;

  const groups: { title: string; items: NavItem[] }[] = [
    {
      title: t('groupOverview'),
      items: [{ href: '/admin', label: t('dashboard') }],
    },
    {
      title: t('groupContent'),
      items: [
        { href: '/admin/review', label: t('review'), badge: liveCounts?.pendingPosts },
        { href: '/admin/community', label: t('community'), badge: liveCounts?.pendingCommunityPosts },
        { href: '/tv', label: 'Meteor TV' },
        { href: '/admin/posts', label: t('posts') },
        { href: '/admin/topics', label: locale === 'en' ? 'Topic proposals' : '话题提议' },
        { href: '/admin/blog-images', label: locale === 'en' ? 'Blog images' : '博客图片' },
        { href: '/admin/daily', label: locale === 'en' ? 'Daily Fresh' : '每日一新' },
        { href: '/admin/wechat-draft', label: locale === 'en' ? 'WeChat drafts' : '公众号草稿' },
        { href: '/admin/xiaohongshu', label: locale === 'en' ? 'RedNote studio' : '小红书工作台' },
        { href: '/admin/masters', label: locale === 'en' ? 'Masters applications' : '硕士申请日历' },
        { href: '/admin/phd', label: locale === 'en' ? 'PhD applications' : '博士申请日历' },
        { href: '/admin/ielts', label: locale === 'en' ? 'IELTS writing pairs' : '雅思写作对照' },
        { href: '/admin/comments', label: t('comments'), badge: liveCounts?.pendingComments },
        { href: '/admin/reports', label: t('reports'), badge: liveCounts?.pendingReports },
      ],
    },
    {
      title: t('groupPeople'),
      items: [
        { href: '/admin/users', label: t('users') },
        { href: '/admin/feedback', label: t('feedback'), badge: liveCounts?.pendingFeedback },
      ],
    },
    {
      title: t('groupCommerce'),
      items: [
        { href: '/admin/commerce', label: t('commerce') },
        { href: '/admin/pricing', label: t('pricing') },
        { href: '/admin/product-updates', label: locale === 'en' ? 'Product updates' : '产品更新' },
      ],
    },
    {
      title: t('groupSite'),
      items: [
        { href: '/admin/announcements', label: t('announcements') },
        { href: '/admin/monitoring', label: locale === 'en' ? 'Service monitoring' : '运行监控' },
        { href: '/admin/pathfinder', label: 'Pathfinder', badge: liveCounts?.pendingPathfinder },
      ],
    },
    {
      title: t('groupSecurity'),
      items: [
        { href: '/admin/audit-logs', label: t('auditLogs') },
        { href: '/admin/mfa', label: t('mfa') },
      ],
    },
  ];

  const isActive = (href: string) => {
    const target = `/${locale}${href}`;
    if (href === '/admin') {
      return pathname === target || pathname === `${target}/`;
    }
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  const activeLabel =
    groups.flatMap((g) => g.items).find((item) => isActive(item.href))?.label ?? t('dashboard');

  const totalBadge = (liveCounts?.pendingPosts ?? 0) + (liveCounts?.pendingCommunityPosts ?? 0)
    + (liveCounts?.pendingComments ?? 0)
    + (liveCounts?.pendingReports ?? 0) + (liveCounts?.pendingFeedback ?? 0)
    + (liveCounts?.pendingPathfinder ?? 0);

  const list = (
    <div className="space-y-6">
      {groups.map((group) => (
        <div key={group.title}>
          <p className="t-eyebrow px-3 text-white/65">{group.title}</p>
          <ul className="mt-2 space-y-0.5">
            {group.items.map((item) => {
              const active = isActive(item.href);
              // 进入电视页时重新加载文档，浏览器才能采用电视页的播放器策略。
              const ItemLink = item.href === '/tv' ? 'a' : Link;
              return (
                <li key={item.href}>
                  <ItemLink
                    href={item.href === '/tv' ? `/${locale}/tv` : item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-11 scroll-mt-4 items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      active
                        ? 'bg-white/10 font-medium text-white'
                        : 'text-white/60 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-medium tabular-nums text-violet-300">
                        {item.badge}
                      </span>
                    )}
                  </ItemLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <>
      {/* 移动端：折叠成一个当前页按钮，展开后仍是竖排列表 */}
      <div className="lg:hidden" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); menuButton.current?.focus(); } }}>
        <div className="flex items-center gap-2">
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="admin-mobile-navigation"
          className="glass-card flex min-h-11 min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-white"
        >
          <span className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 text-white/70">{t('openMenu')}</span>
            <span className="truncate font-medium">{activeLabel}</span>
            {totalBadge > 0 && (
              <span className="shrink-0 rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-medium tabular-nums text-violet-300">
                {totalBadge}
              </span>
            )}
          </span>
          <span aria-hidden className={`transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
        </button>
        <Link href="/admin" onClick={() => setOpen(false)} className="flex min-h-11 shrink-0 items-center rounded-lg border border-white/15 px-3 text-sm text-violet-200">{t('dashboard')}</Link>
        </div>
        {open && (
          <nav id="admin-mobile-navigation" aria-label={t('ariaLabel')} className="mt-3 max-h-[65dvh] overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[#0c0c12]/95 p-3 backdrop-blur-md">
            {list}
          </nav>
        )}
      </div>

      {/* 桌面端：常驻侧栏，独立滚动避免低屏高度裁掉下方分组 */}
      <nav
        aria-label={t('ariaLabel')}
        className="hidden w-56 shrink-0 lg:block xl:w-60"
      >
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain pr-2 pb-6 [scrollbar-color:rgb(255_255_255/18%)_transparent] [scrollbar-width:thin]">
          {list}
        </div>
      </nav>
    </>
  );
}
