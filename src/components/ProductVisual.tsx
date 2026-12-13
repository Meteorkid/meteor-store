'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { LocalizedProduct } from '@/data/products';
import { useReducedMotion } from '@/lib/motion';
import MotionCover from './product-covers/MotionCover';
import styles from './product-covers/cover.module.css';

interface ProductVisualProps {
  product: LocalizedProduct;
  /** 首屏封面预加载；其余真实截图懒加载。 */
  priority?: boolean;
  /** 入屏播放新制作的操作短片；原录屏仅保留在详情画廊。 */
  showDemo?: boolean;
  className?: string;
  transitionName?: string;
  /** 在封面底部叠加产品名 + 一句话 + 功能点。给封面偏暗的产品用，
      避免卡片上只剩一块黑、看不出产品长什么样；不生成虚假截图。 */
  caption?: boolean;
}

/** 封面平均亮度过低、在卡片尺寸下接近纯黑的产品（本地像素统计核对） */
export const DARK_COVER_PRODUCT_IDS = new Set([
  'claude-phone-control',
  'cursor-source-analyzer',
  'xisland',
  'duocast',
  'webgl-fluid-sim',
]);

export default function ProductVisual({
  product,
  priority = false,
  showDemo = true,
  className = '',
  transitionName,
  caption = false,
}: ProductVisualProps) {
  const t = useTranslations('ProductDetailPage');
  const coverRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  useEffect(() => {
    const cover = coverRef.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!cover || !showDemo || reducedMotion || connection?.saveData || !('IntersectionObserver' in window)) return;

    let inView = false;
    const update = () => setActive(inView && document.visibilityState === 'visible');
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { threshold: 0.15 });
    observer.observe(cover);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [showDemo, reducedMotion]);

  return (
    <div
      ref={coverRef}
      role="img"
      aria-label={t('coverAlt', { name: product.name, description: product.tagline })}
      data-product-cover={product.id}
      data-active={active && showDemo && !reducedMotion}
      className={`${styles.cover} relative aspect-[16/10] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0a0e17] ${className}`}
      style={transitionName ? { viewTransitionName: transitionName } : undefined}
    >
      <MotionCover productId={product.id} fallbackPoster={product.media?.cover} priority={priority} animate={active && showDemo && !reducedMotion} />
      {caption && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pb-3 pt-10">
          <p className="text-sm font-semibold text-white">{product.name}</p>
          <p className="mt-0.5 line-clamp-1 text-xs text-white/75">{product.tagline}</p>
          {product.features.length > 0 && (
            <p className="mt-1.5 flex flex-wrap gap-1.5">
              {product.features.slice(0, 2).map((feature) => (
                <span key={feature} className="rounded-full bg-white/12 px-2 py-0.5 text-[11px] text-white/85">{feature}</span>
              ))}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
