'use client';

import { useId } from 'react';

/**
 * 手机版搜索框（iOS UISearchBar / Vant Search 的样子）。
 *
 * 三个细节决定它「像 App」：左侧放大镜、右侧一键清空、输入法回车键是「搜索」。
 * 原生的 `type=search` 在 WebKit 里还会塞一个丑陋的小叉，这里显式关掉，
 * 换成自己的圆形按钮（40px 触控区），配色跟全站一致。
 */
export default function SearchField({
  value,
  onChange,
  placeholder,
  ariaLabel,
  clearLabel,
  id,
  className = '',
  inputClassName = '',
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel?: string;
  clearLabel: string;
  id?: string;
  className?: string;
  inputClassName?: string;
}) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className={`relative ${className}`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-white/35"
      >
        <circle cx="9" cy="9" r="5.5" />
        <path d="m13.2 13.2 3.3 3.3" />
      </svg>
      <input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        enterKeyHint="search"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        className={`min-h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] pl-10 pr-11 text-base text-white outline-none transition-colors placeholder:text-white/40 focus:border-violet-400/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden ${inputClassName}`}
      />
      {value !== '' && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={clearLabel}
          className="absolute right-0.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white/45 transition-colors hover:bg-white/[0.07] hover:text-white"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="m6 6 8 8M14 6l-8 8" />
          </svg>
        </button>
      )}
    </div>
  );
}
