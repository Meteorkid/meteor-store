'use client';

import { usePathname } from '@/i18n/navigation';
import { learnPrimaryForPath, learnSecondaryFor } from '@/lib/learn-nav';
import LearnSubnav from './LearnSubnav';
import LearnSidebar from './LearnSidebar';

/**
 * 一级栏条 + 桌面左侧下一级栏。没有下一级栏目（申请日历、我的收藏）时直接渲染
 * 页面内容，不留下空侧栏。桌面以下由 LearnSubnav 自带的折叠菜单接管子栏目。
 */
export default function LearnShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const primary = learnPrimaryForPath(pathname);
  const secondary = learnSecondaryFor(primary);

  if (!primary || secondary.length === 0) {
    return (
      <>
        <LearnSubnav />
        {children}
      </>
    );
  }

  return (
    <>
      <LearnSubnav />
      <div className="xl:mx-auto xl:w-full xl:max-w-7xl xl:px-4">
        <div className="xl:grid xl:grid-cols-[184px_minmax(0,1fr)] xl:gap-4">
          <LearnSidebar primary={primary} secondary={secondary} />
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </>
  );
}
