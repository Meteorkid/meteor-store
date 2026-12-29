'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import EasterEggs from '@/components/EasterEggs';
import RouteProgress from '@/components/RouteProgress';
import FilmGrain from '@/components/FilmGrain';
import HeroCanvas from '@/components/HeroCanvas';
import MeteorShower from '@/components/MeteorShower';
import SpotlightSearch from '@/components/SpotlightSearch';
import HelpPanel from '@/components/help/HelpPanel';
import LearningFocusMode from '@/components/LearningFocusMode';

// 弹幕场只在选中主题后加载，首屏和测试都不必为它拉整个客户端运行时。
const DanmakuTheater = dynamic(() => import('@/components/danmaku-theme/DanmakuTheater'), { ssr: false });
import { useOptionalSiteTheme } from '@/components/theme/ThemeProvider';
import { isFullscreenExperiencePath } from '@/lib/fullscreen-experience';
import { isHomepagePath } from '@/lib/homepage-path';

/** 商城视觉层与浮层；全屏体验页只保留传入的应用内容。 */
export default function ExperienceAwareChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const fullscreenExperience = isFullscreenExperiencePath(pathname);
  const helpExperience = /^\/(?:zh|en)?\/docs(?:\/|$)/.test(pathname);
  const homepage = isHomepagePath(pathname);
  const theme = useOptionalSiteTheme()?.theme;
  const orbitHomepage = theme === 'orbit' && homepage;
  const killlineHomepage = theme === 'killline' && homepage;
  const danmakuHomepage = theme === 'danmaku' && homepage;
  const isStudyTheme = theme === 'study';
  const [focusMode, setFocusMode] = useState(false);

  useEffect(() => {
    function onFocusMode(event: Event) {
      const next = (event as CustomEvent<{ on?: boolean }>).detail?.on;
      setFocusMode(next ?? document.documentElement.dataset.focusMode === 'on');
    }
    window.addEventListener('meteor:focus-mode-change', onFocusMode);
    // LearningFocusMode 的 effect 会紧接着广播一次；先同步读取属性覆盖
    // 首屏脚本已经设置好的状态，避免粒子先挂载一帧。
    onFocusMode(new Event('sync'));
    return () => window.removeEventListener('meteor:focus-mode-change', onFocusMode);
  }, []);

  return (
    <>
      {/* 跳转进度条挂在持久布局上，跨路由不卸载；全屏体验页点击站内链接时同样需要反馈。 */}
      <RouteProgress />
      {!fullscreenExperience && (
        <>
          <EasterEggs />
          <SpotlightSearch />
          {!focusMode && !isStudyTheme && <FilmGrain />}
          {!helpExperience && !orbitHomepage && !killlineHomepage && !danmakuHomepage && !isStudyTheme && !focusMode && <MeteorShower />}
          {/* 首页首屏由各主题自带视觉；首页首屏以下的粒子由 HomeBelowHeroParticles 接管。study 全站禁用旧粒子。 */}
          {!helpExperience && !homepage && !isStudyTheme && !focusMode && <HeroCanvas />}
        </>
      )}
      {children}
      {!fullscreenExperience && theme === 'danmaku' && <DanmakuTheater />}
      {!fullscreenExperience && <LearningFocusMode />}
      {!fullscreenExperience && <HelpPanel />}
    </>
  );
}
