import type { AnchorHTMLAttributes } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import zh from '../../../messages/zh.json';
import en from '../../../messages/en.json';

const state = vi.hoisted(() => ({
  locale: 'zh' as 'zh' | 'en',
  pathname: '/products',
  user: null as null | { id: string; name: string; email: string; isAdmin: boolean; canAccessTv?: boolean },
  theme: 'study' as 'study' | 'nebula' | 'orbit',
}));

vi.mock('next-intl', () => ({
  useLocale: () => state.locale,
  useTranslations: () => (key: string) => (state.locale === 'en' ? en : zh).Header[key as keyof typeof zh.Header],
}));
vi.mock('@/i18n/navigation', () => ({
  usePathname: () => state.pathname,
  Link: ({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...props} />,
}));
vi.mock('@/components/AuthProvider', () => ({
  useAuth: () => ({ user: state.user, logout: vi.fn() }),
}));
vi.mock('@/components/UserMenu', () => ({ default: () => <button>UserMenuFixture</button> }));
vi.mock('@/components/NotificationBell', () => ({ default: () => <button>BellFixture</button> }));
vi.mock('@/components/LanguageSwitcher', () => ({ default: () => <button>LangFixture</button> }));
vi.mock('@/components/theme/ThemeToggle', () => ({ default: () => <button>ThemeToggleFixture</button> }));
vi.mock('@/components/theme/ThemeSwitcher', () => ({ default: () => <div data-theme-switcher="true" /> }));
vi.mock('@/components/LoginCta', () => ({ default: ({ label }: { label: string }) => <span data-login-cta="true">{label}</span> }));
vi.mock('@/components/theme/ThemeProvider', () => ({
  useOptionalSiteTheme: () => ({ theme: state.theme, saving: false, saveError: null, setTheme: vi.fn() }),
}));

import Header from '../Header';
import StudyAppShell from '../study-theme/StudyAppShell';
import { buildStudyBreadcrumbs, getActiveStudyGroupId, getStudyPrimaryGroups } from '../study-theme/study-nav-utils';

beforeEach(() => {
  state.locale = 'zh';
  state.pathname = '/products';
  state.user = null;
  state.theme = 'study';
});

describe('Study 主题全站唯一左侧竖向导航栏（Round 26）', () => {
  it('study 主题下 Header 分流到 StudyAppShell，全部导航与工具收拢至左侧竖栏，桌面无顶栏', () => {
    const html = renderToStaticMarkup(<Header />);
    expect(html).toContain('data-study-shell="true"');
    expect(html).toContain('data-study-sidebar-el="true"');
    expect(html).toContain('data-study-crumb-bar="true"');
    expect(html).toContain('data-study-mobilebar="true"');
    expect(html).not.toContain('data-study-topbar="true"');
    expect(html).toContain('aria-label="工作台侧边导航"');
    expect(html).toContain('aria-label="当前位置"');
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/products"');
    expect(html).toContain('href="/music"');
    expect(html).toContain('href="/docs"');
    expect(html).toContain('BellFixture');
    expect(html).toContain('LangFixture');
    expect(html).toContain('ThemeToggleFixture');
    expect(html).toContain('UserMenuFixture');
    expect(html).not.toContain('跳转到学习工作台');
  });

  it('首页模式隐藏内页被动面包屑条，并渲染编辑桌面按钮', () => {
    state.pathname = '/';
    const html = renderToStaticMarkup(<StudyAppShell isHome onCustomize={() => {}} />);
    expect(html).not.toContain('data-study-crumb-bar="true"');
    expect(html).toContain('aria-label="编辑桌面与自定义设置"');
  });

  it('其他主题下 Header 保持原有顶部横向导航，不受 study 壳层影响', () => {
    state.theme = 'orbit';
    const html = renderToStaticMarkup(<Header />);
    expect(html).not.toContain('data-study-shell');
    expect(html).not.toContain('data-study-sidebar-el');
    expect(html).toContain('id="header-overview-products"');
    expect(html).toContain('id="header-trigger-products"');
  });

  it('管理员看到管理入口，普通用户与游客看不到', () => {
    const guest = renderToStaticMarkup(<StudyAppShell />);
    expect(guest).not.toContain('href="/admin"');

    state.user = { id: 'u1', name: 'Member', email: 'm@example.com', isAdmin: false };
    expect(renderToStaticMarkup(<StudyAppShell />)).not.toContain('href="/admin"');

    state.user = { id: 'a1', name: 'Admin', email: 'a@example.com', isAdmin: true, canAccessTv: true };
    const admin = renderToStaticMarkup(<StudyAppShell />);
    expect(admin).toContain('href="/admin"');
    expect(admin).toContain('href="/zh/tv"');
  });

  it('英文模式完全本地化且展开当前路由所在分组', () => {
    state.locale = 'en';
    state.pathname = '/study/debate';
    const html = renderToStaticMarkup(<StudyAppShell />);
    expect(html).toContain('Site navigation sidebar');
    expect(html).toContain('Desktop Home');
    expect(html).toContain('Breadcrumb');
    expect(html).toContain('Bilingual debate transcripts');
    expect(html).not.toContain('桌面工作台');
  });

  it('面包屑与分组激活推导复用既有导航数据源，产品子页中文标注准确', () => {
    const groups = getStudyPrimaryGroups(true);
    expect(groups.map(group => group.id)).toEqual(['products', 'daily', 'learn', 'content', 'help']);
    expect(getActiveStudyGroupId('/', groups)).toBe('home');
    expect(getActiveStudyGroupId('/music/ep01-moonlight', groups)).toBe('music');
    expect(getActiveStudyGroupId('/products/xisland', groups)).toBe('products');
    expect(getActiveStudyGroupId('/masters', groups)).toBe('learn');
    expect(getActiveStudyGroupId('/admin/review', groups)).toBe('admin');

    expect(buildStudyBreadcrumbs('/products/xisland', 'zh', true).map(c => c.label)).toEqual(['桌面', '产品', 'XIsland']);
    expect(buildStudyBreadcrumbs('/products/xisland/changelog', 'zh', true).map(c => c.label)).toEqual(['桌面', '产品', 'XIsland', '更新日志']);
    expect(buildStudyBreadcrumbs('/products/xisland/community', 'en', true).map(c => c.label)).toEqual(['Desktop', 'Products', 'XIsland', 'Community']);
    expect(buildStudyBreadcrumbs('/music/ep01-moonlight', 'en', true).map(c => c.label)).toEqual(['Desktop', 'Music', 'ep01-moonlight']);
    expect(buildStudyBreadcrumbs('/masters', 'zh', true).map(c => c.label)).toEqual(['桌面', '学习与机会', '硕士申请日历']);
    expect(buildStudyBreadcrumbs('/pricing', 'zh', true).map(c => c.label)).toEqual(['桌面', '产品', 'Meteor Pass 与定价']);
    expect(buildStudyBreadcrumbs('/admin/review', 'zh', true).map(c => c.label)).toEqual(['桌面', '管理后台', '投稿审核']);
    expect(buildStudyBreadcrumbs('/blog/p/qa-post-1', 'zh', true).map(c => c.label)).toEqual(['桌面', '博客', '文章']);
    expect(buildStudyBreadcrumbs('/blog/p/qa-post-1', 'en', true).map(c => c.label)).toEqual(['Desktop', 'Blog', 'Article']);
  });
});
