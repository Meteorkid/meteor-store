'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

export interface ProductsSubnavItem {
  id: string;
  name: string;
  /** 分组：同一组内不加分隔，组与组之间画一根细分隔线 */
  group?: string;
}

/**
 * 作品页的二级导航：把 13 件作品的名字直接铺成一条液态玻璃索引。
 *
 * 和「学习与机会」的二级条同一个形制（glass + rounded-2xl + 内层胶囊），
 * 但这里不切页，而是跳到同页对应的产品卡：点一次就知道「有哪些作品」，
 * 也顺手完成定位。当前作品按滚动位置高亮，滚动条里的激活项会自动露出来。
 */
export default function ProductsSubnav({
  items,
  ariaLabel,
}: {
  items: ProductsSubnavItem[];
  ariaLabel: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? '');
  const activeRef = useRef(active);
  const boxRef = useRef<HTMLDivElement>(null);
  // 点名字触发的平滑滚动途中会经过好几行，期间别让 spy 把高亮改成路过的那行
  const pinUntilRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < pinUntilRef.current) return;
      const probe = window.scrollY + 170;
      let current = items[0]?.id ?? '';
      let currentTop = -Infinity;
      let groupStart = current;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe && top > currentTop) {
          currentTop = top;
          current = item.id;
          groupStart = item.id;
        }
      }
      // 三列网格里一行三张卡共享同一个 top，靠 scrollY 分不出点的是哪张：
      // 已经停在这行的那张保留高亮，否则落到行首。
      const activeEl = document.getElementById(activeRef.current);
      const activeTop = activeEl ? activeEl.getBoundingClientRect().top + window.scrollY : Infinity;
      const stillInRow = Math.abs(activeTop - currentTop) < 1;
      const next = stillInRow ? activeRef.current : groupStart;
      if (next !== activeRef.current) {
        activeRef.current = next;
        setActive(next);
      }
    };

    const unpin = () => {
      pinUntilRef.current = 0;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', unpin, { passive: true });
    window.addEventListener('touchstart', unpin, { passive: true });
    window.addEventListener('keydown', unpin);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', unpin);
      window.removeEventListener('touchstart', unpin);
      window.removeEventListener('keydown', unpin);
    };
  }, [items]);

  // 激活项在窄屏上可能滚出横向可视区，随手把它带回来（只动容器自身，不滚整页）
  useEffect(() => {
    const box = boxRef.current;
    const link = box?.querySelector<HTMLElement>(`[data-product-link="${active}"]`);
    if (!box || !link) return;
    const boxRect = box.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    if (linkRect.left < boxRect.left) box.scrollLeft -= boxRect.left - linkRect.left + 8;
    else if (linkRect.right > boxRect.right) box.scrollLeft += linkRect.right - boxRect.right + 8;
  }, [active]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label={ariaLabel}
      data-products-subnav
      className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-1 pt-3 md:pt-4"
    >
      <div className="glass flex w-full max-w-full rounded-2xl p-1.5">
        <div
          ref={boxRef}
          className="flex min-w-0 items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(90deg,#000_0,#000_calc(100%_-_32px),transparent)] md:flex-wrap md:justify-center md:overflow-visible md:[mask-image:none]"
        >
          {items.map((item, index) => {
            const current = active === item.id;
            const startsGroup = index > 0 && item.group !== items[index - 1]?.group;
            return (
              <Fragment key={item.id}>
                {startsGroup && (
                  <span
                    aria-hidden="true"
                    className="mx-1 h-3.5 w-px shrink-0 self-center bg-white/15"
                  />
                )}
              <a
                key={item.id}
                href={`#${item.id}`}
                data-product-link={item.id}
                aria-current={current ? 'true' : undefined}
                onClick={() => {
                  activeRef.current = item.id;
                  pinUntilRef.current = Date.now() + 1200;
                  setActive(item.id);
                }}
                className={`inline-flex min-h-9 shrink-0 items-center rounded-xl px-1.5 text-[13px] transition-colors duration-200 ${
                  current
                    ? 'bg-white/[0.12] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                    : 'text-white/55 hover:bg-white/[0.05] hover:text-white/85'
                }`}
              >
                {item.name}
              </a>
              </Fragment>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
