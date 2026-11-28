import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { learnSecondaryFor } from '@/lib/learn-nav';

const state = vi.hoisted(() => ({ pathname: '/pathfinder/opportunities' }));
vi.mock('next-intl', () => ({ useTranslations: () => (key: string) => key }));
vi.mock('@/i18n/navigation', () => ({
  usePathname: () => state.pathname,
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode } & Record<string, unknown>) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

import LearnSidebar from '../LearnSidebar';

function render(pathname: string, primary: 'discover' | 'workbench' | 'applications', year?: string) {
  state.pathname = pathname;
  return renderToStaticMarkup(<LearnSidebar primary={primary} secondary={learnSecondaryFor(primary)} year={year} />);
}

describe('左侧下一级栏目', () => {
  it('发现页竖栏包含概览、机会库、学习方向、主题与机构、本周', () => {
    const html = render('/pathfinder/opportunities', 'discover');
    for (const href of ['/pathfinder', '/pathfinder/opportunities', '/pathfinder/directions/ai', '/pathfinder/topics', '/pathfinder/weekly']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain('aria-label="secondaryAria"');
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });

  it('申请日历竖栏把硕士/博士竖排，并保留所选入学年', () => {
    const html = render('/masters', 'applications', '2028');
    expect(html).toContain('href="/masters?year=2028"');
    expect(html).toContain('href="/phd?year=2028"');
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });

  it('工作台竖栏包含学习计划、课程、算法、雅思听力、雅思写作、生词本', () => {
    const html = render('/pathfinder/plan', 'workbench');
    for (const href of ['/study', '/pathfinder/plan', '/study/courses', '/study/algorithms', '/study/ielts/listening', '/study/ielts', '/study/vocabulary']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect((html.match(/aria-current="page"/g) ?? [])).toHaveLength(1);
  });
});
