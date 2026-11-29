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
  it('一级只有发现、学习工作台、申请日历、我的收藏', () => {
    const html = render('/masters');
    for (const href of ['/pathfinder', '/study', '/masters', '/pathfinder/saved']) {
      expect(html).toContain(`href="${href}"`);
    }
    for (const removed of ['/study/ielts/listening', '/pathfinder/directions/ai', '/pathfinder/plan']) {
      expect(html).not.toContain(`href="${removed}"`);
    }
  });

  it('发现页把机会库、学习方向、主题与机构、本周收进折叠的下一级', () => {
    const html = render('/pathfinder/opportunities');
    expect(html).toContain('href="/pathfinder/opportunities"');
    expect(html).toContain('href="/pathfinder/directions/ai"');
    expect(html).toContain('href="/pathfinder/topics"');
    expect(html).toContain('href="/pathfinder/weekly"');
    expect(html).toContain('aria-label="secondaryAria"');
    expect((html.match(/aria-current="true"/g) ?? [])).toHaveLength(1);
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
    expect(html).not.toContain('href="/study/courses"');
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
