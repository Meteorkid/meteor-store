import { getHeaderNavigation, isHeaderLinkActive, type HeaderNavGroup } from '@/data/header-navigation';
import { EXTRA_GROUP } from './workbench-data';

export const STUDY_SIDEBAR_STORAGE_KEY = 'meteor:study-sidebar:collapsed:v1';
export const STUDY_SIDEBAR_ATTR = 'data-study-sidebar';

export interface StudyBreadcrumb {
  label: string;
  href?: string;
}

export function loadStudySidebarCollapsed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STUDY_SIDEBAR_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveStudySidebarCollapsed(collapsed: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (collapsed) window.localStorage.setItem(STUDY_SIDEBAR_STORAGE_KEY, '1');
    else window.localStorage.removeItem(STUDY_SIDEBAR_STORAGE_KEY);
  } catch {
    // 隐私模式或存储受限时静默降级
  }
}

export function applyStudySidebarAttribute(collapsed: boolean): void {
  if (typeof document === 'undefined') return;
  if (collapsed) document.documentElement.setAttribute(STUDY_SIDEBAR_ATTR, 'collapsed');
  else document.documentElement.removeAttribute(STUDY_SIDEBAR_ATTR);
}

/** 复用现有 header-navigation.ts 与工作台 EXTRA_GROUP，杜绝导航漂移。 */
export function getStudyPrimaryGroups(showPricing: boolean): HeaderNavGroup[] {
  return getHeaderNavigation(showPricing);
}

export function getStudyAccountGroup(): HeaderNavGroup {
  return EXTRA_GROUP;
}

export function isStudyGroupActive(group: HeaderNavGroup, pathname: string): boolean {
  if (!pathname) return false;
  if (pathname === group.overview.href || pathname.startsWith(`${group.overview.href}/`)) return true;
  return group.sections.some(section =>
    section.links.some(link => {
      if (isHeaderLinkActive(link.href, pathname)) return true;
      const cleanHref = link.href.split(/[?#]/)[0];
      if (cleanHref && cleanHref !== '/' && pathname.startsWith(`${cleanHref}/`)) return true;
      return false;
    }),
  );
}

export function getActiveStudyGroupId(pathname: string, groups: HeaderNavGroup[]): string | null {
  if (pathname === '/') return 'home';
  if (pathname === '/music' || pathname.startsWith('/music/')) return 'music';
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return 'admin';
  for (const group of groups) {
    if (isStudyGroupActive(group, pathname)) return group.id;
  }
  if (isStudyGroupActive(EXTRA_GROUP, pathname)) return EXTRA_GROUP.id;
  return null;
}

const SPECIAL_ROUTE_LABELS: Record<string, { zh: string; en: string }> = {
  '/pricing': { zh: 'Meteor Pass 与定价', en: 'Meteor Pass & Pricing' },
  '/music': { zh: '音乐专区', en: 'Music & Scores' },
  '/open-source': { zh: '开源作品', en: 'Open Source' },
  '/admin': { zh: '管理后台', en: 'Admin' },
  '/tv': { zh: 'Meteor TV', en: 'Meteor TV' },
  '/story/design': { zh: '设计系统', en: 'Design System' },
  '/privacy': { zh: '隐私政策', en: 'Privacy Policy' },
  '/terms': { zh: '服务条款', en: 'Terms of Service' },
  '/eula': { zh: '许可协议', en: 'EULA' },
  '/refund': { zh: '退款政策', en: 'Refund Policy' },
  '/forgot-password': { zh: '找回密码', en: 'Reset Password' },
  '/reset-password': { zh: '重置密码', en: 'Set New Password' },
  '/verify-email': { zh: '验证邮箱', en: 'Verify Email' },
  '/wechat-bind': { zh: '绑定微信', en: 'Link WeChat' },
  '/redeem': { zh: '兑换码', en: 'Redeem Code' },
  '/success': { zh: '订单完成', en: 'Order Complete' },
  '/profile': { zh: '公开主页', en: 'Profile' },
};

const ADMIN_SUB_LABELS: Record<string, { zh: string; en: string }> = {
  review: { zh: '投稿审核', en: 'Review queue' },
  posts: { zh: '文章管理', en: 'Posts' },
  comments: { zh: '评论审核', en: 'Comments' },
  reports: { zh: '举报处理', en: 'Reports' },
  topics: { zh: '选题建议', en: 'Topics' },
  users: { zh: '用户管理', en: 'Users' },
  commerce: { zh: '订单与授权', en: 'Commerce' },
  pricing: { zh: '定价配置', en: 'Pricing' },
  announcements: { zh: '站内公告', en: 'Announcements' },
  feedback: { zh: '用户反馈', en: 'Feedback' },
  monitoring: { zh: '站点监控', en: 'Monitoring' },
  mfa: { zh: '双重验证', en: 'MFA' },
  'invite-codes': { zh: '邀请码', en: 'Invite codes' },
  'product-updates': { zh: '产品更新', en: 'Product updates' },
  'audit-logs': { zh: '审计日志', en: 'Audit logs' },
  'blog-images': { zh: '图床管理', en: 'Blog images' },
  community: { zh: '产品社区', en: 'Community' },
  daily: { zh: '日刊管理', en: 'Daily' },
  ielts: { zh: '雅思内容', en: 'IELTS' },
  masters: { zh: '硕士数据', en: 'Masters' },
  phd: { zh: '博士数据', en: 'PhD' },
  pathfinder: { zh: 'Pathfinder', en: 'Pathfinder' },
  'wechat-draft': { zh: '公众号草稿', en: 'WeChat draft' },
  xiaohongshu: { zh: '小红书工作台', en: 'RedNote studio' },
};

const PRODUCT_SUB_LABELS: Record<string, { zh: string; en: string }> = {
  changelog: { zh: '更新日志', en: 'Changelog' },
  alternatives: { zh: '同类对比', en: 'Alternatives' },
  community: { zh: '社区', en: 'Community' },
};

function formatSlug(raw: string): string {
  try {
    const decoded = decodeURIComponent(raw);
    return decoded.length > 36 ? `${decoded.slice(0, 34)}…` : decoded;
  } catch {
    return raw;
  }
}

/** 从导航配置推导当前页面的窗口面包屑，避免另写一套硬编码路径标题表。 */
export function buildStudyBreadcrumbs(
  pathname: string,
  locale: 'zh' | 'en',
  showPricing: boolean,
): StudyBreadcrumb[] {
  const home: StudyBreadcrumb = { label: locale === 'en' ? 'Desktop' : '桌面', href: '/' };
  if (!pathname || pathname === '/') return [home];

  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/music' || normalized.startsWith('/music/')) {
    const crumbs: StudyBreadcrumb[] = [
      home,
      { label: locale === 'en' ? 'Music' : '音乐', href: '/music' },
    ];
    const rest = normalized.slice('/music'.length).replace(/^\//, '');
    if (rest) crumbs.push({ label: formatSlug(rest) });
    return crumbs;
  }

  if (normalized.startsWith('/blog/p/')) {
    return [
      home,
      { label: locale === 'en' ? 'Blog' : '博客', href: '/blog' },
      { label: locale === 'en' ? 'Article' : '文章' },
    ];
  }

  if (normalized.startsWith('/products/')) {
    const segments = normalized.slice('/products/'.length).split('/').filter(Boolean);
    const productGroups = getStudyPrimaryGroups(showPricing);
    let productName = segments[0] ? formatSlug(segments[0]) : '';
    if (segments[0]) {
      const targetHref = `/products/${segments[0]}`;
      for (const group of productGroups) {
        for (const section of group.sections) {
          const hit = section.links.find(link => link.href.split(/[?#]/)[0] === targetHref);
          if (hit) {
            productName = hit.label[locale];
            break;
          }
        }
      }
    }
    const crumbs: StudyBreadcrumb[] = [
      home,
      { label: locale === 'en' ? 'Products' : '产品', href: '/products' },
    ];
    if (segments[0]) {
      crumbs.push({
        label: productName,
        ...(segments.length > 1 ? { href: `/products/${segments[0]}` } : {}),
      });
    }
    if (segments[1]) {
      crumbs.push({ label: PRODUCT_SUB_LABELS[segments[1]]?.[locale] ?? formatSlug(segments[1]) });
    }
    return crumbs;
  }

  if (normalized === '/admin' || normalized.startsWith('/admin/')) {
    const crumbs: StudyBreadcrumb[] = [
      home,
      { label: locale === 'en' ? 'Admin' : '管理后台', href: '/admin' },
    ];
    const sub = normalized.slice('/admin'.length).replace(/^\//, '').split('/')[0];
    if (sub) {
      const subLabel = ADMIN_SUB_LABELS[sub]?.[locale] ?? formatSlug(sub);
      crumbs.push({ label: subLabel });
    }
    return crumbs;
  }

  const allGroups = [...getStudyPrimaryGroups(showPricing), EXTRA_GROUP];

  // 先查精确匹配（总览链接 / 子链接）
  for (const group of allGroups) {
    if (normalized === group.overview.href) {
      return [home, { label: group.label[locale] }];
    }
    for (const section of group.sections) {
      for (const link of section.links) {
        const cleanHref = link.href.split(/[?#]/)[0];
        if (cleanHref === normalized) {
          return [
            home,
            { label: group.label[locale], href: group.overview.href },
            { label: link.label[locale] },
          ];
        }
      }
    }
  }

  // 特殊路由
  if (SPECIAL_ROUTE_LABELS[normalized]) {
    return [home, { label: SPECIAL_ROUTE_LABELS[normalized][locale] }];
  }

  // 前缀匹配（如 /products/xisland、/docs/start-here、/blog/p/xxx、/study/ielts/xxx）
  let bestGroup: HeaderNavGroup | null = null;
  let bestLink: { href: string; label: string } | null = null;
  for (const group of allGroups) {
    for (const section of group.sections) {
      for (const link of section.links) {
        const cleanHref = link.href.split(/[?#]/)[0];
        if (!cleanHref || cleanHref === '/') continue;
        if (normalized.startsWith(`${cleanHref}/`)) {
          if (!bestLink || cleanHref.length > bestLink.href.length) {
            bestGroup = group;
            bestLink = { href: cleanHref, label: link.label[locale] };
          }
        }
      }
    }
  }

  if (bestGroup && bestLink) {
    const rest = normalized.slice(bestLink.href.length).replace(/^\//, '').split('/')[0];
    return [
      home,
      { label: bestGroup.label[locale], href: bestGroup.overview.href },
      { label: bestLink.label, href: bestLink.href },
      ...(rest ? [{ label: formatSlug(rest) }] : []),
    ];
  }

  for (const group of allGroups) {
    if (normalized.startsWith(`${group.overview.href}/`)) {
      const rest = normalized.slice(group.overview.href.length).replace(/^\//, '').split('/')[0];
      return [
        home,
        { label: group.label[locale], href: group.overview.href },
        ...(rest ? [{ label: formatSlug(rest) }] : []),
      ];
    }
  }

  const first = normalized.replace(/^\//, '').split('/')[0];
  return [home, { label: SPECIAL_ROUTE_LABELS[`/${first}`]?.[locale] ?? formatSlug(first) }];
}
