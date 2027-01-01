import type { AnchorHTMLAttributes } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import type { SiteTheme } from '@/lib/appearance';

const state = vi.hoisted(() => ({ locale: 'zh', theme: 'study' as SiteTheme, reduced: false }));
vi.mock('next-intl', () => ({ useLocale: () => state.locale }));
vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={`/${state.locale}${href}`} {...props} />,
}));
vi.mock('../study-theme/StudyAppShell', () => ({
  default: ({ isHome, onCustomize }: { isHome?: boolean; onCustomize?: () => void }) => (
    <aside
      data-study-shell="true"
      data-study-sidebar-el="true"
      data-study-home-shell={isHome ? 'true' : undefined}
      aria-label="工作台侧边导航"
    >
      {onCustomize && (
        <button type="button" aria-label="编辑桌面与自定义设置" onClick={onCustomize} />
      )}
      <a href={`/${state.locale}/login`}>登录</a>
      <a href={`/${state.locale}/register`}>注册</a>
      <a href={`/${state.locale}/account`}>账户</a>
      <a href={`/${state.locale}/orders`}>订单</a>
      <a href={`/${state.locale}/tv`}>TV</a>
      <button type="button" aria-label="切换到深色模式" />
      <div data-theme-switcher="true" />
    </aside>
  ),
}));
vi.mock('@/lib/motion', () => ({ useReducedMotion: () => state.reduced }));
vi.mock('../theme/ThemeProvider', () => ({ useOptionalSiteTheme: () => ({ theme: state.theme }) }));
vi.mock('@/components/AuthProvider', () => ({ useAuth: () => ({ user: null, loading: false }) }));
vi.mock('../theme/ThemeSwitcher', () => ({ default: () => <div data-theme-switcher="true" /> }));

import StudyThemeHomeGate from '../home/StudyThemeHomeGate';
import StudyWorkbenchHome from '../study-theme/StudyWorkbenchHome';
import { CORE_ENTRIES, getCoreCardVariant, getQuickActions } from '../study-theme/workbench-data';
import {
  DEFAULT_CORE_IDS,
  DEFAULT_STUDY_PREFS,
  dropVisibleItem,
  moveItem,
  moveVisibleItem,
  resolveColorScheme,
  sanitizeStudyPrefs,
  toggleListMember,
} from '../study-theme/desktop-prefs';

const PROPS = {
  productCount: 19,
  webAppCount: 8,
  freeCount: 7,
  helpCount: 31,
  showPricing: true,
  todayLabel: '12月28日周一',
  todayIso: '2026-12-28',
};

describe('学习工作台主题', () => {
  it('三栏工作台：共享左侧竖栏、日历与概览卡、核心入口、快捷入口和全站分区', () => {
    state.locale = 'zh';
    const html = renderToStaticMarkup(<StudyWorkbenchHome {...PROPS} />);
    expect(html).toContain('data-study-home="true"');
    expect(html).toContain('data-study-hero="true"');
    expect(html).toContain('data-study-home-shell="true"');
    expect(html).toContain('aria-label="工作台侧边导航"');
    expect(html).toContain('aria-label="打开工作台搜索"');
    expect(html).toContain('aria-label="入口模式"');
    expect(html).toContain('aria-label="切换到创作者入口"');
    expect(html).toContain('aria-label="工作台核心入口"');
    expect(html.match(/data-core-entry="/g)).toHaveLength(16);
    expect(html.match(/data-dock-entry="/g)).toHaveLength(8);
    expect(html).toContain('data-core-layout="bento"');
    expect(html.match(/data-quick-action="/g)).toHaveLength(6);
    expect(html).toContain('data-theme-switcher="true"');
    expect(html).toContain('打开我的学习工作台');
    expect(html).toContain('href="/zh/study"');
    expect(html).toContain('data-entry-mode="learner"');
    expect(html.match(/data-group-id=/g)).toHaveLength(6);
    expect(html).toContain('id="workbench-directory"');

    // 日历卡：以服务端传入的上海日期为准，标出“今天”与当月标题
    expect(html).toContain('data-calendar="true"');
    expect(html).toContain('2026年12月');
    expect(html).toMatch(/data-today="true"[^>]*>28</);
    expect(html.match(/aria-current="date"/g)).toHaveLength(1);
    expect(html.match(/data-outside="true"/g)).toHaveLength(4);

    // 四枚服务端真实统计
    expect(html).toContain('aria-label="款免费: 7"');
    expect(html).toContain('aria-label="件工具: 19"');
    expect(html).toContain('aria-label="款在线应用: 8"');
    expect(html).toContain('aria-label="篇指南: 31"');

    for (const href of [
      '/zh/study', '/zh/study/courses', '/zh/pathfinder', '/zh/competitions', '/zh/masters',
      '/zh/daily', '/zh/products', '/zh/pricing', '/zh/blog', '/zh/blog/submit', '/zh/docs', '/zh/feedback',
      '/zh/login', '/zh/register', '/zh/account', '/zh/orders', '/zh/blog/favorites',
      '/zh/student', '/zh/apps', '/zh/tv', '/zh/newsletter',
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html.match(/href="\/zh\//g)?.length).toBeGreaterThan(50);
  });

  it('关闭定价时首页不出现定价入口，英文站完全本地化', () => {
    state.locale = 'en';
    const hidden = renderToStaticMarkup(<StudyWorkbenchHome {...PROPS} showPricing={false} />);
    expect(hidden).not.toContain('href="/en/pricing"');
    expect(hidden).toContain('Core entries');
    expect(hidden).toContain('Quick access');
    expect(hidden).toContain('December 2026');
    expect(hidden).toContain('href="/en/study/algorithms"');
    const shown = renderToStaticMarkup(<StudyWorkbenchHome {...PROPS} />);
    expect(shown).toContain('href="/en/pricing"');
    state.locale = 'zh';
  });

  it('快捷入口按模式切换：16 个真实核心入口、唯一 ID、专属层级与 6 条快捷操作', () => {
    expect(CORE_ENTRIES).toHaveLength(16);
    expect(new Set(CORE_ENTRIES.map(item => item.id)).size).toBe(16);
    expect(new Set(CORE_ENTRIES.map(item => item.href)).size).toBe(16);
    expect(DEFAULT_CORE_IDS).toHaveLength(16);
    for (const href of [
      '/study', '/daily', '/study/algorithms', '/study/ielts/listening',
      '/products', '/masters', '/blog', '/docs',
      '/study/courses', '/study/ielts', '/study/tem8', '/study/debate',
      '/study/vocabulary', '/pathfinder', '/competitions', '/phd',
    ]) {
      expect(CORE_ENTRIES.some(item => item.href === href)).toBe(true);
    }
    expect(getCoreCardVariant('study')).toBe('hero');
    expect(getCoreCardVariant('daily')).toBe('hero');
    expect(getCoreCardVariant('algorithms')).toBe('standard');
    expect(getCoreCardVariant('phd')).toBe('compact');

    const learner = getQuickActions('learner', true);
    const creator = getQuickActions('creator', true);
    const creatorNoPricing = getQuickActions('creator', false);
    expect(learner.map(item => item.id)).toEqual(['courses', 'competitions', 'student', 'apps', 'favorites', 'feedback']);
    expect(creator.map(item => item.id)).toEqual(['submit', 'my-posts', 'open-source', 'products', 'pricing', 'feedback']);
    expect(creatorNoPricing.map(item => item.id)).toEqual(['submit', 'my-posts', 'open-source', 'products', 'student', 'feedback']);
  });

  it('主题分流：学习工作台渲染整页工作台，其它主题保持默认首页内容', () => {
    state.theme = 'study';
    const study = renderToStaticMarkup(
      <StudyThemeHomeGate {...PROPS}><p data-default-only="true">default</p></StudyThemeHomeGate>,
    );
    expect(study).toContain('data-study-home="true"');
    expect(study).not.toContain('data-default-only="true"');

    state.theme = 'orbit';
    const orbit = renderToStaticMarkup(
      <StudyThemeHomeGate {...PROPS}><p data-default-only="true">default</p></StudyThemeHomeGate>,
    );
    expect(orbit).not.toContain('data-study-home="true"');
    expect(orbit).toContain('data-default-only="true"');
  });

  it('桌面自定义偏好校验、重排、显隐与深浅模式解析', () => {
    expect(DEFAULT_STUDY_PREFS.colorScheme).toBe('light');
    expect(DEFAULT_STUDY_PREFS.coreLayout).toBe('bento');
    expect(DEFAULT_STUDY_PREFS.widgetOrder).toEqual(['calendar', 'stats', 'index']);

    // 旧版 localStorage 只有 8 项 coreOrder：保留原顺序并在末尾补齐新增 8 项
    const migrated = sanitizeStudyPrefs({
      coreOrder: ['daily', 'study', 'algorithms', 'listening', 'products', 'masters', 'blog', 'docs'],
      coreLayout: 'list',
    });
    expect(migrated.coreOrder).toHaveLength(16);
    expect(migrated.coreOrder.slice(0, 8)).toEqual(['daily', 'study', 'algorithms', 'listening', 'products', 'masters', 'blog', 'docs']);
    expect(migrated.coreOrder).toEqual(expect.arrayContaining(['courses', 'ielts', 'tem8', 'debate', 'vocabulary', 'pathfinder', 'competitions', 'phd']));
    expect(migrated.coreLayout).toBe('list');
    expect(sanitizeStudyPrefs({ coreLayout: 'grid' }).coreLayout).toBe('grid');
    expect(sanitizeStudyPrefs({ coreLayout: 'unknown' }).coreLayout).toBe('bento');

    const sanitized = sanitizeStudyPrefs({
      colorScheme: 'invalid',
      wallpaper: 'aurora',
      accent: 'purple',
      widgetOrder: ['index', 'index', 'unknown'],
      hiddenCore: [...DEFAULT_STUDY_PREFS.coreOrder],
    });
    expect(sanitized.colorScheme).toBe('light');
    expect(sanitized.wallpaper).toBe('aurora');
    expect(sanitized.accent).toBe('purple');
    expect(sanitized.widgetOrder).toEqual(['index', 'calendar', 'stats']);
    // 至少保留 1 个核心应用可见
    expect(sanitized.hiddenCore.length).toBe(DEFAULT_STUDY_PREFS.coreOrder.length - 1);

    expect(moveItem(['calendar', 'stats', 'index'], 2, 0)).toEqual(['index', 'calendar', 'stats']);
    // 隐藏项夹在中间时，可见项上移/下移/拖拽跳过隐藏项，不与隐藏项无效换位
    expect(moveVisibleItem(['calendar', 'stats', 'index'], ['stats'], 'index', -1)).toEqual(['index', 'stats', 'calendar']);
    expect(moveVisibleItem(['calendar', 'stats', 'index'], ['stats'], 'calendar', 1)).toEqual(['index', 'stats', 'calendar']);
    expect(moveVisibleItem(['calendar', 'stats', 'index'], ['stats'], 'calendar', -1)).toEqual(['calendar', 'stats', 'index']);
    expect(dropVisibleItem(['a', 'b', 'c', 'd'], ['b'], 'd', 'a')).toEqual(['d', 'b', 'a', 'c']);
    expect(toggleListMember(['stats'], 'calendar')).toEqual(['stats', 'calendar']);
    expect(toggleListMember(['stats', 'calendar'], 'stats')).toEqual(['calendar']);

    expect(resolveColorScheme('light', true)).toBe('light');
    expect(resolveColorScheme('dark', false)).toBe('dark');
    expect(resolveColorScheme('system', true)).toBe('dark');
    expect(resolveColorScheme('system', false)).toBe('light');

    state.locale = 'zh';
    const html = renderToStaticMarkup(<StudyWorkbenchHome {...PROPS} />);
    expect(html).toContain('data-study-scheme="light"');
    expect(html).toContain('aria-label="编辑桌面与自定义设置"');
    expect(html).toContain('aria-label="切换到深色模式"');
  });
});