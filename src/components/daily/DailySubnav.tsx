'use client';

import { useEffect, useRef, useState } from 'react';

export interface DailySubnavItem {
  id: string;
  label: string;
  status: 'published' | 'empty' | 'failed' | 'unpublished' | 'calendar';
  isRead: boolean;
  /** 给读屏用的状态说明，视觉上只用一个圆点表示 */
  statusLabel: string;
}

/**
 * 日刊的二级导航：概览 + 当期各栏目，一条液态玻璃索引。
 * 和作品页、学习与机会同形制；栏目状态用 4px 圆点带出来，已读再加一个对勾。
 */
export default function DailySubnav({ items, overviewLabel, activeId, onNavigate, ariaLabel }: {
  items: DailySubnavItem[];
  overviewLabel: string;
  activeId: string;
  onNavigate: (id: string) => void;
  ariaLabel: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  // 父组件每次滚动都会重建 items 数组，用 id 串做依赖，别让 ResizeObserver 跟着重装
  const signature = items.map(item => item.id).join('|');

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const check = () => setOverflowing(box.scrollWidth > box.clientWidth + 1);
    check();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(check);
    observer.observe(box);
    return () => observer.disconnect();
  }, [signature]);

  // 激活栏目在窄屏上可能滚出横向可视区，随手把它带回来（只动容器自身，不滚整页）
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !overflowing) return;
    const link = box.querySelector<HTMLElement>(`[data-daily-link="${activeId}"]`);
    if (!link) return;
    const boxRect = box.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    if (linkRect.left < boxRect.left) box.scrollLeft -= boxRect.left - linkRect.left + 8;
    else if (linkRect.right > boxRect.right) box.scrollLeft += linkRect.right - boxRect.right + 8;
  }, [activeId, overflowing]);

  if (items.length === 0) return null;

  const entries = [
    { id: 'daily-overview', label: overviewLabel, status: null, isRead: false, statusLabel: '' },
    ...items,
  ];

  return (
    <nav aria-label={ariaLabel} data-daily-subnav className="min-w-0 w-full">
      <div className="glass inline-flex max-w-full rounded-2xl p-1.5">
        <div
          ref={boxRef}
          className={`relative flex min-w-0 items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${overflowing ? '[mask-image:linear-gradient(90deg,#000_0,#000_calc(100%_-_32px),transparent)]' : ''}`}
        >
          {entries.map(item => {
            const current = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-daily-link={item.id}
                aria-current={current ? 'true' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl px-2.5 text-[13px] transition-colors duration-200 ${
                  current
                    ? 'bg-white/[0.12] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                    : 'text-white/55 hover:bg-white/[0.05] hover:text-white/85'
                }`}
              >
                {item.id === 'daily-overview' && <span aria-hidden="true">↑</span>}
                <span>{item.label}</span>
                {item.isRead && <span aria-hidden="true" className="text-[11px] text-emerald-200">✓</span>}
                {item.status && <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${statusDot(item.status)}`} />}
                {item.statusLabel && <span className="sr-only">{item.statusLabel}</span>}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

function statusDot(status: DailySubnavItem['status']) {
  if (status === 'failed') return 'bg-amber-300';
  if (status === 'published') return 'bg-emerald-300/80';
  if (status === 'calendar') return 'daily-accent-calendar-dot';
  return 'bg-white/25';
}
