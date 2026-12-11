'use client';

import { useId, useState } from 'react';

/**
 * 手机上把长说明折起来：默认只显示两行，留一个「展开」。
 *
 * 站内很多介绍段是给第一次来的人写的，一进来就占掉半屏，老用户每次都要滑过去。
 * 桌面不动——宽屏放得下，也没有「读一半」的焦虑。折叠在 CSS 里做
 * （globals 的 [data-expandable-text]），所以服务端直出就是折好的样子，不会闪。
 */
export default function ExpandableText({ text, expandLabel, collapseLabel }: { text: string; expandLabel: string; collapseLabel: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div data-expandable-text data-open={open ? 'true' : 'false'} className="max-w-3xl">
      <p id={id} className="t-body text-white/65">{text}</p>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)} className="mt-1.5 items-center gap-1 rounded-full border border-white/10 px-3 text-xs text-white/55 transition-colors hover:text-white/80">
        {open ? collapseLabel : expandLabel}
        <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <path d="M5.5 8 10 12.5 14.5 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
