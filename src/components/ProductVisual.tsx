'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { ProductCardInfo } from '@/data/product-card';
import { useReducedMotion } from '@/lib/motion';
import MotionCover from './product-covers/MotionCover';
import styles from './product-covers/cover.module.css';

interface ProductVisualProps {
  product: Pick<ProductCardInfo, 'id' | 'name' | 'tagline' | 'media'>;
  priority?: boolean;
  showDemo?: boolean;
  className?: string;
  transitionName?: string;
  /** 只在详情页渲染独立控件，目录卡片自身是链接。 */
  controls?: boolean;
}

export default function ProductVisual({
  product, priority = false, showDemo = true, className = '', transitionName, controls = false,
}: ProductVisualProps) {
  const t = useTranslations('ProductDetailPage');
  const coverRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  // 离屏时释放播放器，保留用户主动暂停的时间点。
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const [playback, setPlayback] = useState<'playing' | 'paused' | 'ended' | 'failed'>('paused');
  const active = visible && showDemo && !reducedMotion;

  useEffect(() => {
    const cover = coverRef.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!cover || !showDemo || reducedMotion || connection?.saveData || !('IntersectionObserver' in window)) return;

    let inView = false;
    const update = () => setVisible(inView && document.visibilityState === 'visible');
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      update();
    }, { threshold: 0.15 });
    observer.observe(cover);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [showDemo, reducedMotion]);

  function togglePlayback() {
    const video = coverRef.current?.querySelector('video');
    if (!video) return;
    if (!video.paused) {
      setPausedAt(video.currentTime);
      video.pause();
      return;
    }
    if (video.ended) video.currentTime = 0;
    void video.play().catch(() => {
      if (video.error) setPlayback('failed');
    });
  }

  return (
    <>
      <div
        ref={coverRef}
        role="img"
        aria-label={t('coverAlt', { name: product.name, description: product.tagline })}
        data-product-cover={product.id}
        data-active={active}
        className={`${styles.cover} relative aspect-[16/10] overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0a0e17] ${className}`}
        style={transitionName ? { viewTransitionName: transitionName } : undefined}
        onPlay={controls ? () => {
          setPausedAt(null);
          setPlayback('playing');
        } : undefined}
        onPause={controls ? () => setPlayback('paused') : undefined}
        onEnded={controls ? () => setPlayback('ended') : undefined}
        onError={controls ? () => setPlayback('failed') : undefined}
      >
        <div className={styles.studyChrome} data-study-cover-chrome="true" aria-hidden="true">
          <span className={styles.studyChromeDots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.studyChromeTitle}>{product.name}</span>
          <span className={styles.studyChromeBadge}>APP</span>
        </div>
        <div className={styles.studyMediaBody}>
          <MotionCover productId={product.id} fallbackPoster={product.media?.cover} priority={priority} animate={active} pausedAt={pausedAt} />
        </div>
      </div>
      {controls && (
        <div className={styles.toolbar}>
          <a href="#demo">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 2.75v10.5L13 8Z" fill="currentColor" />
            </svg>
            {t('seeDemo')}
          </a>
          <a href="#how-to">{t('howTo')} <span aria-hidden="true">↓</span></a>
          {active && playback !== 'failed' && (
            <button type="button" onClick={togglePlayback}>
              {t(playback === 'playing' ? 'pauseCover' : playback === 'ended' ? 'replayCover' : 'playCover')}
            </button>
          )}
        </div>
      )}
    </>
  );
}
