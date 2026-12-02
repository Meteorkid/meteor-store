'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

/**
 * 全局初始化组件：
 * 1. 滚动动画 — IntersectionObserver 驱动
 * 2. 路由切换加载进度条（DOM 直接操作，无 React state）
 */
export default function ScrollAnimateInit() {
  const timeoutsRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const observedRef = useRef<WeakSet<Element>>(new WeakSet());
  const barRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // 路由变化时显示进度条（DOM 直接操作，避免 effect 内 setState）
  useEffect(() => {
    let bar = barRef.current;
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'fixed top-0 left-0 right-0 z-[100] h-[2px]';
      bar.innerHTML =
        '<div class="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-violet-500 animate-loading-bar"></div>';
      document.body.appendChild(bar);
      barRef.current = bar;
    }
    bar.style.display = '';
    const t = setTimeout(() => {
      if (bar) bar.style.display = 'none';
    }, 400);
    return () => clearTimeout(t);
  }, [pathname, searchParams]);

  // 滚动动画
  useEffect(() => {
    const timeouts = timeoutsRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          observer.unobserve(el);

          const delayStr = (el as HTMLElement).style.animationDelay;
          const delayMs = delayStr ? parseFloat(delayStr) * 1000 : 0;

          if (delayMs > 0) {
            const id = setTimeout(() => {
              el.classList.add('visible');
              timeouts.delete(id);
            }, delayMs);
            timeouts.add(id);
          } else {
            el.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const observeElement = (el: Element) => {
      if (observedRef.current.has(el)) return;
      observedRef.current.add(el);
      observer.observe(el);
    };

    // 限定查询范围到主内容区域
    const root = document.getElementById('__next') || document.body;
    const scan = () => root.querySelectorAll('.scroll-animate').forEach(observeElement);
    scan();
    // 流式渲染时页面主体可能晚于布局里的本组件挂载；补两次扫描，
    // 避免首屏内容因为没被 observer 接管而一直停在 opacity:0。
    const raf = requestAnimationFrame(scan);
    const rescan = setTimeout(scan, 600);
    // 兜底：即使 IntersectionObserver 因容器/时序问题没有回调，
    // 也要让已经在视口内的内容显示出来。
    const fallback = setTimeout(() => {
      document.querySelectorAll('.scroll-animate:not(.visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) el.classList.add('visible');
      });
    }, 1200);

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.classList.contains('scroll-animate')) {
            observeElement(node);
          }
          node.querySelectorAll?.('.scroll-animate').forEach(observeElement);
        }
      }
    });

    mutationObserver.observe(root, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rescan);
      clearTimeout(fallback);
      observer.disconnect();
      mutationObserver.disconnect();
      timeouts.forEach((id) => clearTimeout(id));
      timeouts.clear();
      // 清理进度条 DOM
      barRef.current?.remove();
      barRef.current = null;
    };
  }, []);

  return null;
}
