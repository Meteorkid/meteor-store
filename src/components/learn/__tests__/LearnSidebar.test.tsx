import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { learnSecondaryFor, type LearnPrimaryKey } from '@/lib/learn-nav';

const state = vi.hoisted(() => ({ pathname: '/pathfinder/opportunities' }));
vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }));
vi.mock('@/i18n/navigation', () => ({
  usePathname: () => state.pathname,
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode } & Record<string, unknown>) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

import LearnSidebar from '../LearnSidebar';

function render(pathname: string, primary: LearnPrimaryKey, year?: string, scope: 'all' | 'mine' = 'all') {
  state.pathname = pathname;
  return renderToStaticMarkup(<LearnSidebar primary={primary} secondary={learnSecondaryFor(primary)} year={year} scope={scope} />);
}

describe('左侧下一级栏目', () => {
  it('发现页竖栏只放概览与本周', () => {
    const html = render('/pathfinder', 'discover');
    for (const href of ['/pathfinder', '/pathfinder/weekly']) expect(html).toContain(`href="${href}"`);
    expect(html).not.toContain('href="/pathfinder/opportunities"');
    expect(html).toContain('aria-label="secondaryAria"');
    expect(html).toContain('data-learn-sidebar');
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });

  it('机会库竖栏放全部机会与主题机构，机会库父项不重复高亮', () => {
    const html = render('/pathfinder/opportunities', 'opportunities');
    for (const href of ['/pathfinder/opportunities', '/pathfinder/topics']) expect(html).toContain(`href="${href}"`);
    expect(html).toContain('allOpportunities');
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });

  it('学习方向把四条路线竖排，不再嵌套第三级', () => {
    const html = render('/pathfinder/directions/frontend', 'directions');
    for (const href of [
      '/pathfinder/directions/ai',
      '/pathfinder/directions/frontend',
      '/pathfinder/directions/backend',
      '/pathfinder/directions/data',
    ]) expect(html).toContain(`href="${href}"`);
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });

  it('申请日历竖栏把硕士/博士竖排，并在各自下面再竖排全部项目/我的申请', () => {
    const html = render('/masters', 'applications', '2028');
    for (const href of [
      '/masters?year=2028',
      '/masters?year=2028&amp;scope=mine',
      '/phd?year=2028',
      '/phd?year=2028&amp;scope=mine',
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
    expect(html).toContain('allProjects');
    expect(html).toContain('myApplications');
  });

  it('我的申请作用域高亮第三级，不再有页面内的横向项目范围 Tab', () => {
    const html = render('/masters', 'applications', '2028', 'mine');
    expect(html).toContain('href="/masters?year=2028&amp;scope=mine"');
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
    expect(html).not.toContain('项目范围');
  });

  it('工作台竖栏包含学习计划、课程、算法、雅思听力、雅思写作、生词本', () => {
    const html = render('/pathfinder/plan', 'workbench');
    for (const href of ['/study', '/pathfinder/plan', '/study/courses', '/study/algorithms', '/study/ielts/listening', '/study/ielts', '/study/vocabulary']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });

  it('我的收藏没有下一级，竖栏不渲染', () => {
    const html = render('/pathfinder/saved', 'saved');
    expect(html).toBe('');
  });
});
