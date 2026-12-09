'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// SSR 阶段没有布局可测；在服务端退化成 useEffect，避免 React 的 useLayoutEffect 警告
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * 分段控件（iOS UISegmentedControl / Material 3 segmented button 的做法）。
 *
 * 手机上两个互斥视图的切换不该是一排小胶囊：整条等宽、可点面积 40px、
 * 选中项抬起来（浅色底 + 内高光），一眼能看出「现在在哪一档」。
 * 桌面保持内容宽度，不铺满整行。
 *
 * 选中块是独立的一层，切换时从旧位置滑到新位置——iOS 分段控件的手感。
 * 位置靠测量得到（ResizeObserver + 字体加载完成各测一次），
 * 所以换语言、换字号、转屏都不会错位；系统开了「减少动态效果」就直接跳过去。
 */
export default function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
  className = '',
}: {
  label: string;
  value: T;
  options: { value: T; label: string; buttonProps?: Record<string, string | undefined> }[];
  onChange: (value: T) => void;
  className?: string;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);

  useIsomorphicLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const measure = () => {
      const active = group.querySelector<HTMLElement>('[data-segment-active="true"]');
      if (!active) return;
      // offsetLeft 相对的是这个已定位的容器，含容器 4px 内边距
      setThumb({ left: active.offsetLeft, width: active.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(group);
    void document.fonts?.ready.then(measure).catch(() => {});
    return () => observer.disconnect();
  }, [value, options.length]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={label}
      className={`relative flex rounded-xl border border-white/10 bg-white/[0.03] p-1 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1 top-1 rounded-lg bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_1px_3px_rgba(0,0,0,0.35)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none"
        style={{
          width: thumb ? thumb.width : 0,
          transform: `translateX(${thumb ? thumb.left - 4 : 0}px)`,
          opacity: thumb ? 1 : 0,
        }}
      />
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            data-segment-active={active ? 'true' : undefined}
            onClick={() => onChange(option.value)}
            className={`relative z-10 min-h-10 flex-1 whitespace-nowrap rounded-lg px-3 text-xs font-medium transition-colors sm:flex-none ${
              active ? 'text-white' : 'text-white/55'
            }`}
            {...option.buttonProps}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
