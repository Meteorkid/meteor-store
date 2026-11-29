import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({ pathname: '/pathfinder/opportunities' }));
vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }));
vi.mock('@/i18n/navigation', () => ({
  usePathname: () => state.pathname,
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode } & Record<string, unknown>) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

import LearnSubnav from '../LearnSubnav';

function render(pathname: string, scope: 'all' | 'mine' = 'all') {
  state.pathname = pathname;
  return renderToStaticMarkup(<LearnSubnav scope={scope} />);
}

describe('学习与机会一级栏目条', () => {
  it('一级至少有发现、机会库、学习方向、学习工作台、申请日历、我的收藏', () => {
    const html = render('/masters');
    for (const href of [
      '/pathfinder',
      '/pathfinder/opportunities',
      '/pathfinder/directions/ai',
      '/study',
      '/masters',
      '/pathfinder/saved',
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect((html.match(/aria-current="true"/g) ?? [])).toHaveLength(1);
  });

  it('机会库只把全部机会与主题机构收进折叠的下一级', () => {
    const html = render('/pathfinder/opportunities');
    expect(html).toContain('href="/pathfinder/opportunities"');
    expect(html).toContain('href="/pathfinder/topics"');
    expect(html).toContain('allOpportunities');
    expect(html).not.toContain('href="/pathfinder/weekly"');
    expect(html).toContain('aria-label="secondaryAria"');
    expect((html.match(/aria-current="true"/g) ?? [])).toHaveLength(1);
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
    expect(html).not.toContain('href="/study/courses"');
  });

  it('发现只放概览与本周', () => {
    const html = render('/pathfinder');
    expect(html).toContain('href="/pathfinder"');
    expect(html).toContain('href="/pathfinder/weekly"');
    expect(html).not.toContain('href="/pathfinder/topics"');
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });

  it('学习方向把四条路线平铺在折叠菜单里，不再有第三级父项', () => {
    const html = render('/pathfinder/directions/frontend');
    for (const href of [
      '/pathfinder/directions/ai',
      '/pathfinder/directions/frontend',
      '/pathfinder/directions/backend',
      '/pathfinder/directions/data',
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect((html.match(/aria-current="true"/g) ?? [])).toHaveLength(1);
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
    expect(html).toContain('aria-label="secondaryAria"');
  });

  it('雅思听力收在学习工作台下，不再占一级', () => {
    const html = render('/study/ielts/listening');
    expect((html.match(/aria-current="true"/g) ?? [])).toHaveLength(1);
    expect(html).toContain('href="/study/ielts/listening"');
    expect(html).toContain('href="/study/ielts"');
    expect(html).toContain('aria-label="secondaryAria"');
  });

  it('申请日历把硕士/博士以及各自的项目范围收进竖向折叠菜单', () => {
    const html = render('/masters');
    for (const href of ['/masters', '/phd', '/masters?scope=mine', '/phd?scope=mine']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain('aria-label="secondaryAria"');
    expect((html.match(/aria-current="true"/g) ?? [])).toHaveLength(1);
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
    expect(html).toContain('allProjects');
    expect(html).toContain('myApplications');
  });

  it('我的申请时摘要显示第三级，菜单内只高亮我的申请', () => {
    const html = render('/masters', 'mine');
    expect(html).toContain('myApplications');
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
    expect(html).toContain('href="/masters?scope=mine"');
  });
});
