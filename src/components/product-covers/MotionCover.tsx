'use client';

import Image from 'next/image';
import { getProductCoverSource } from '@/data/product-cover-sources';
import styles from './cover.module.css';

function OperationMovie({ src, pausedAt }: { src: string; pausedAt: number | null }) {
  return (
    <video
      data-motion-video="true"
      className={styles.movie}
      src={src}
      autoPlay={pausedAt === null}
      onLoadedMetadata={event => {
        if (pausedAt !== null) event.currentTarget.currentTime = pausedAt;
      }}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      ref={(node) => {
        if (node && node.readyState >= 2) node.dataset.ready = 'true';
      }}
      onLoadedData={(event) => { event.currentTarget.dataset.ready = 'true'; }}
      onPlaying={(event) => {
        event.currentTarget.dataset.ready = 'true';
        delete event.currentTarget.dataset.ended;
      }}
      onEnded={(event) => { event.currentTarget.dataset.ended = 'true'; }}
      onError={(event) => { event.currentTarget.dataset.failed = 'true'; }}
      onPointerEnter={(event) => {
        const video = event.currentTarget;
        if (video.ended) {
          video.currentTime = 0;
          void video.play().catch(() => {});
        }
      }}
    />
  );
}

/** 仅可见时挂载短片，离屏即释放；静态首图始终保留，播放失败也不留空白。 */
export default function MotionCover({ productId, fallbackPoster, priority = false, animate = false, pausedAt = null }: {
  productId: string;
  fallbackPoster?: string;
  priority?: boolean;
  animate?: boolean;
  pausedAt?: number | null;
}) {
  const source = getProductCoverSource(productId, fallbackPoster);
  return (
    <div className={styles.stage} aria-hidden="true">
      <Image
        data-cover-frame="poster"
        src={source.poster}
        alt=""
        fill
        unoptimized
        preload={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={styles.poster}
        style={source.video ? undefined : { objectFit: 'contain' }}
      />
      {animate && source.video && <OperationMovie key={source.video} src={source.video} pausedAt={pausedAt} />}
    </div>
  );
}
