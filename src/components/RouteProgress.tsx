'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useReducedMotion } from '@/lib/motion';

/** 点击后多久还没完成跳转才显示进度条：快跳转不闪一下。 */
const SHOW_DELAY_MS = 200;
/** 兜底隐藏：跳转失败或被拦截时不让进度条永久挂在顶部。 */
const SAFETY_TIMEOUT_MS = 12_000;

/**
 * 站内跳转的顶部进度条，替代根级全屏骨架屏。
 *
 * 只监听站内链接点击：延迟 SHOW_DELAY_MS 后仍未到达目标才显示，
 * 路径变化（或地址已到达目标）时立即清除。纯装饰反馈，
 * pointer-events: none，不拦截任何交互。
 */
export default function RouteProgress() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const targetRef = useRef<string | null>(null);

  // 路径变化即视为跳转完成：渲染期调整状态（React 推荐写法），
  // 不等 effect，避免新页面先闪一帧旧进度条。
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setVisible(false);
    setProgress(0);
  }

  // 路径变化时取消尚未触发的延迟显示与兜底计时。
  useEffect(() => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (safetyTimer.current) clearTimeout(safetyTimer.current);
    showTimer.current = null;
    safetyTimer.current = null;
    targetRef.current = null;
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // 只处理普通左键点击；新标签页/修饰键点击不产生本站内跳转。
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as HTMLElement | null)?.closest?.('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.hasAttribute('download')) return;
      if (anchor.target && anchor.target !== '_self') return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
      // 同页锚点跳转不算路由变化，不显示进度条。
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      targetRef.current = url.pathname + url.search;
      if (showTimer.current) clearTimeout(showTimer.current);
      if (safetyTimer.current) clearTimeout(safetyTimer.current);
      showTimer.current = setTimeout(() => {
        // reduced-motion 下不做推进动画，只给一条静态进度条作为反馈。
        setProgress(reducedMotion ? 0.6 : 0.12);
        setVisible(true);
        safetyTimer.current = setTimeout(() => {
          setVisible(false);
          setProgress(0);
          targetRef.current = null;
        }, SAFETY_TIMEOUT_MS);
      }, SHOW_DELAY_MS);
    };

    // 冒泡阶段监听：页面自己的点击处理若 preventDefault（如打开弹窗），
    // 到这里时 defaultPrevented 已为 true，不会误报跳转。
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [reducedMotion]);

  // 显示期间：地址到达目标（同路径只改 search 时 pathname 不变）即清除；
  // 否则缓慢推进到 90% 封顶，真实完成由路径变化清掉。
  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      const target = targetRef.current;
      if (target && window.location.pathname + window.location.search === target) {
        setVisible(false);
        setProgress(0);
        targetRef.current = null;
        return;
      }
      if (!reducedMotion) {
        setProgress((current) => current + (0.9 - current) * 0.12);
      }
    }, 250);
    return () => clearInterval(timer);
  }, [visible, reducedMotion]);

  // 卸载时清掉所有计时器，避免在已卸载组件上 setState。
  useEffect(() => () => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (safetyTimer.current) clearTimeout(safetyTimer.current);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      data-route-progress=""
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        // 高于 Header（z-index: 50），低于 toast（9999）。
        zIndex: 100,
        pointerEvents: 'none',
        transformOrigin: '0 50%',
        transform: `scaleX(${progress})`,
        background: 'var(--site-accent, #c4b5fd)',
        boxShadow: '0 0 8px var(--site-accent, #c4b5fd)',
        transition: reducedMotion ? 'none' : 'transform 0.25s ease-out',
      }}
    />
  );
}
