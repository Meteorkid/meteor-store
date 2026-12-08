'use client';

import { useSearchParams } from 'next/navigation';
import { usePathname } from '@/i18n/navigation';
import { learnPrimaryForPath, learnSecondaryFor, normalizeLearnScope } from '@/lib/learn-nav';
import LearnSubnav from './LearnSubnav';
import LearnSidebar from './LearnSidebar';

/**
 * 一级栏条 + 宽屏左侧下一级栏。没有下一级栏目（我的收藏）时直接渲染页面内容，
 * 不留下空侧栏。窄屏由 LearnSubnav 自带的竖向折叠菜单接管子栏目。
 */
export default function LearnShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const year = params.get('year');
  const scope = normalizeLearnScope(params.get('scope'));
  const primary = learnPrimaryForPath(pathname);
  const secondary = learnSecondaryFor(primary);

  if (!primary || secondary.length === 0) {
    return (
      <>
        <LearnSubnav year={year} scope={scope} />
        {children}
      </>
    );
  }

  return (
    <>
      <LearnSubnav year={year} scope={scope} />
      <div className="sm:mx-auto sm:w-full sm:max-w-7xl sm:px-4">
        <div data-learn-shell-grid className="sm:grid sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-3 lg:grid-cols-[168px_minmax(0,1fr)] lg:gap-4 xl:grid-cols-[184px_minmax(0,1fr)]">
          <LearnSidebar primary={primary} secondary={secondary} year={year} scope={scope} />
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </>
  );
}
