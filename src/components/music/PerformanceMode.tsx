'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { musicScoreAssetUrl } from '@/lib/music-score-assets';

interface PerformanceModeProps {
  slug: string;
  title: string;
  subtitle?: string;
  totalPages: number;
  initialPage?: number;
  zh: boolean;
  assetBase?: string;
  onClose: () => void;
}

type WakeLockSentinelLike = {
  release: () => Promise<void>;
};

export default function PerformanceMode({
  slug,
  title,
  subtitle,
  totalPages,
  initialPage = 1,
  zh,
  assetBase,
  onClose,
}: PerformanceModeProps) {
  const safeTotal = Math.max(1, totalPages);
  const [page, setPage] = useState(() => Math.min(safeTotal, Math.max(1, initialPage)));
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);

  const goPrev = useCallback(() => {
    setPage((current) => Math.max(1, current - 1));
  }, []);

  const goNext = useCallback(() => {
    setPage((current) => Math.min(safeTotal, current + 1));
  }, [safeTotal]);

  const exitPerformance = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onClose();
  }, [onClose]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // 浏览器限制全屏时静默降级为视口铺满读谱
    }
  }, []);

  // 锁定背景滚动并聚焦关闭按钮
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // 监听全屏状态变化
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    onFullscreenChange();
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // 读谱期间申请屏幕常亮（Wake Lock），切回前台后自动重申
  useEffect(() => {
    let cancelled = false;

    const acquire = async () => {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
      };
      if (!nav.wakeLock?.request || document.visibilityState !== 'visible') return;
      try {
        const sentinel = await nav.wakeLock.request('screen');
        if (cancelled) {
          sentinel.release().catch(() => {});
          return;
        }
        wakeLockRef.current = sentinel;
        setWakeLockActive(true);
      } catch {
        if (!cancelled) setWakeLockActive(false);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        acquire();
      }
    };

    acquire();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      const sentinel = wakeLockRef.current;
      wakeLockRef.current = null;
      if (sentinel) sentinel.release().catch(() => {});
    };
  }, []);

  // 预加载相邻页（前 1 页 + 后 2 页），确保翻页零闪白
  useEffect(() => {
    const candidates = [page - 1, page + 1, page + 2].filter(
      (num) => num >= 1 && num <= safeTotal && num !== page,
    );
    for (const num of candidates) {
      const img = new window.Image();
      img.decoding = 'async';
      img.src = musicScoreAssetUrl(`${slug}-page${num}.png`, assetBase);
    }
  }, [slug, page, safeTotal, assetBase]);

  // 键盘翻页与退出快捷键
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        exitPerformance();
      } else if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') {
        event.preventDefault();
        goNext();
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        goPrev();
      } else if (event.key === 'Home') {
        event.preventDefault();
        setPage(1);
      } else if (event.key === 'End') {
        event.preventDefault();
        setPage(safeTotal);
      } else if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exitPerformance, goNext, goPrev, safeTotal, toggleFullscreen]);

  const handleTouchStart = (event: React.TouchEvent) => {
    if (event.touches.length !== 1) return;
    touchStartRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const progress = Math.round((page / safeTotal) * 100);
  const canFullscreen = typeof document !== 'undefined' && Boolean(document.fullscreenEnabled);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={zh ? `${title} 演奏模式` : `${title} performance mode`}
      className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col bg-[#08080a] text-white select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 顶部极简栏 */}
      <header className="relative z-20 flex h-12 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0d0d11]/95 px-3 backdrop-blur-md sm:h-14 sm:px-5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{title}</p>
          {subtitle && <p className="hidden truncate text-[11px] text-white/55 sm:block">{subtitle}</p>}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span
            aria-live="polite"
            className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-xs font-medium text-amber-200"
          >
            {page} / {safeTotal}
          </span>

          {wakeLockActive && (
            <span
              title={zh ? '读谱期间已开启屏幕常亮' : 'Screen wake lock active'}
              className="hidden items-center gap-1 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-1 text-[11px] text-emerald-200 sm:inline-flex"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {zh ? '常亮' : 'Awake'}
            </span>
          )}

          {canFullscreen && (
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3 text-xs font-medium text-white/85 transition-colors hover:border-white/35 hover:text-white"
              aria-label={isFullscreen ? (zh ? '退出全屏' : 'Exit fullscreen') : zh ? '全屏显示' : 'Fullscreen'}
            >
              <span aria-hidden="true">{isFullscreen ? '⤢' : '⛶'}</span>
              <span className="hidden sm:inline">
                {isFullscreen ? (zh ? '退出全屏' : 'Exit full') : zh ? '全屏' : 'Full'}
              </span>
            </button>
          )}

          <button
            ref={closeButtonRef}
            type="button"
            onClick={exitPerformance}
            className="inline-flex h-8 items-center gap-1 rounded-full bg-amber-200 px-3.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-amber-100"
          >
            {zh ? '退出' : 'Exit'}
          </button>
        </div>

        {/* 顶部细进度条 */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]"
        >
          <div
            className="h-full bg-amber-200 transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* 主谱面舞台（居中最大化，适配桌面和手机横屏） */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 py-2 sm:px-6 sm:py-3">
        {/* 左右热区点击翻页 */}
        <button
          type="button"
          onClick={goPrev}
          disabled={page <= 1}
          aria-label={zh ? '上一页' : 'Previous page'}
          className="group absolute inset-y-0 left-0 z-10 flex w-[18%] max-w-[140px] cursor-pointer items-center justify-start pl-2 focus:outline-none disabled:cursor-default sm:pl-4"
        >
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-lg text-white/85 backdrop-blur-md transition-opacity ${
              page <= 1 ? 'opacity-0' : 'opacity-45 group-hover:opacity-100 group-focus-visible:opacity-100'
            }`}
          >
            ‹
          </span>
        </button>

        <div className="flex h-full w-full items-center justify-center">
          <div className="relative flex h-full max-h-full items-center justify-center overflow-hidden rounded-xl bg-white shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- 演奏模式静态高分曲谱原图 */}
            <img
              key={page}
              src={musicScoreAssetUrl(`${slug}-page${page}.png`, assetBase)}
              alt={`${title} ${zh ? `第 ${page} 页` : `page ${page}`}`}
              width={1240}
              height={1754}
              decoding="async"
              draggable={false}
              className="block h-full max-h-full w-auto max-w-full object-contain"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={page >= safeTotal}
          aria-label={zh ? '下一页' : 'Next page'}
          className="group absolute inset-y-0 right-0 z-10 flex w-[18%] max-w-[140px] cursor-pointer items-center justify-end pr-2 focus:outline-none disabled:cursor-default sm:pr-4"
        >
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/55 text-lg text-white/85 backdrop-blur-md transition-opacity ${
              page >= safeTotal ? 'opacity-0' : 'opacity-45 group-hover:opacity-100 group-focus-visible:opacity-100'
            }`}
          >
            ›
          </span>
        </button>
      </div>

      {/* 底部控制栏 */}
      <footer className="z-20 flex h-12 shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-[#0d0d11]/95 px-3 backdrop-blur-md sm:h-14 sm:px-5">
        <button
          type="button"
          onClick={goPrev}
          disabled={page <= 1}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-xs font-medium text-white transition-colors hover:border-white/35 disabled:opacity-35"
        >
          <span aria-hidden="true">←</span>
          <span>{zh ? '上一页' : 'Prev'}</span>
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto py-1" role="tablist" aria-label={zh ? '页码选择' : 'Select page'}>
          {Array.from({ length: safeTotal }, (_, i) => i + 1).map((num) => {
            const active = num === page;
            return (
              <button
                key={num}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPage(num)}
                className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 font-mono text-xs transition-colors ${
                  active
                    ? 'bg-amber-200 font-semibold text-neutral-950'
                    : 'bg-white/[0.06] text-white/70 hover:bg-white/[0.14] hover:text-white'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={page >= safeTotal}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 text-xs font-medium text-white transition-colors hover:border-white/35 disabled:opacity-35"
        >
          <span>{zh ? '下一页' : 'Next'}</span>
          <span aria-hidden="true">→</span>
        </button>
      </footer>
    </div>
  );
}
