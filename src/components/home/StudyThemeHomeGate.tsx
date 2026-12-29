'use client';

import type { ReactNode } from 'react';
import { DEFAULT_SITE_THEME } from '@/lib/appearance';
import { useOptionalSiteTheme } from '../theme/ThemeProvider';
import StudyWorkbenchHome from '../study-theme/StudyWorkbenchHome';

interface StudyThemeHomeGateProps {
  productCount: number;
  webAppCount: number;
  freeCount: number;
  helpCount: number;
  showPricing: boolean;
  todayLabel?: string;
  todayIso?: string;
  children: ReactNode;
}

/** 学习工作台主题：首页整页换成亮色工作台；其它主题原样渲染默认首页。 */
export default function StudyThemeHomeGate({ children, ...workbench }: StudyThemeHomeGateProps) {
  const theme = useOptionalSiteTheme()?.theme ?? DEFAULT_SITE_THEME;
  if (theme === 'study') return <StudyWorkbenchHome {...workbench} />;
  return <>{children}</>;
}