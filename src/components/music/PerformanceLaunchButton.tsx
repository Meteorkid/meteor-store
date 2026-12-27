'use client';

import { useState } from 'react';
import PerformanceMode from './PerformanceMode';

interface PerformanceLaunchButtonProps {
  slug: string;
  title: string;
  subtitle?: string;
  totalPages: number;
  zh: boolean;
  assetBase?: string;
  label?: string;
  variant?: 'primary' | 'subtle';
  className?: string;
}

export default function PerformanceLaunchButton({
  slug,
  title,
  subtitle,
  totalPages,
  zh,
  assetBase,
  label,
  variant = 'primary',
  className = '',
}: PerformanceLaunchButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === 'primary'
            ? `inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-amber-200 px-6 text-sm font-semibold text-neutral-950 transition-colors hover:bg-amber-100 ${className}`
            : `inline-flex min-h-9 items-center justify-center gap-1.5 rounded-full border border-amber-200/40 bg-amber-200/12 px-3.5 text-xs font-medium text-amber-100 transition-colors hover:border-amber-200/70 hover:bg-amber-200/20 ${className}`
        }
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19.5V5.5a2 2 0 0 1 2-2h11a1 1 0 0 1 1 1V19" />
          <path d="M4 19.5a2 2 0 0 0 2 2h12" />
          <path d="M9 8h5M9 12h5" />
        </svg>
        <span>{label ?? (zh ? '进入演奏模式' : 'Performance mode')}</span>
      </button>

      {open && (
        <PerformanceMode
          slug={slug}
          title={title}
          subtitle={subtitle}
          totalPages={totalPages}
          initialPage={1}
          zh={zh}
          assetBase={assetBase}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
