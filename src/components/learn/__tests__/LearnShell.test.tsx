import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(''),
}));
vi.mock('@/i18n/navigation', () => ({
  usePathname: () => '/study/ielts',
}));
vi.mock('../LearnSubnav', () => ({
  default: () => <nav data-test-subnav />,
}));
vi.mock('../LearnSidebar', () => ({
  default: () => <aside data-test-sidebar />,
}));

import LearnShell from '../LearnShell';

describe('学习区外壳', () => {
  it('渲染专注模式 CSS 需要的网格与侧栏标记', () => {
    const html = renderToStaticMarkup(
      <LearnShell>
        <p>content</p>
      </LearnShell>,
    );

    expect(html).toContain('data-learn-shell-grid');
    expect(html).toContain('data-test-sidebar');
  });
});
