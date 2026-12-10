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
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)} className="mt-1 items-center text-xs text-white/60">
        {open ? collapseLabel : expandLabel}
      </button>
    </div>
  );
}
