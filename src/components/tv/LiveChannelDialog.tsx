'use client';

import { useEffect, useRef, useState } from 'react';
import { TV_LIVE_EMBED_ORIGIN, type TvLiveChannel } from '@/data/tv-channels';
import styles from './MeteorTv.module.css';
import { tvText } from './text';

export default function LiveChannelDialog({ channel, locale, onClose }: {
  channel: TvLiveChannel;
  locale: 'zh' | 'en';
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const fullscreenControl = useRef<HTMLButtonElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const zh = locale === 'zh';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    fullscreenControl.current?.focus({ preventScroll: true });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === stageRef.current);
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('fullscreenchange', syncFullscreen);
    };
  }, []);

  const toggleFullscreen = async () => {
    const stage = stageRef.current;
    if (!stage) return;
    setFullscreenError(false);
    try {
      if (document.fullscreenElement === stage) await document.exitFullscreen();
      else await stage.requestFullscreen();
    } catch {
      setFullscreenError(true);
    }
  };

  const closePlayer = async () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    if (document.fullscreenElement === stageRef.current) {
      try {
        await document.exitFullscreen();
      } catch {
        // 个别浏览器拒绝退出请求时，移除全屏容器也会结束全屏。
      }
    }
    if (dialog.open) dialog.close();
  };

  return (
    <dialog
      ref={dialogRef}
      data-tv-live-dialog="1"
      className={styles.liveDialog}
      aria-labelledby="meteor-tv-live-channel-title"
      onClose={onClose}
      onCancel={event => {
        if (!stageRef.current || document.fullscreenElement !== stageRef.current) return;
        event.preventDefault();
        void toggleFullscreen();
      }}
      onKeyDown={event => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]'));
        const index = controls.indexOf(document.activeElement as HTMLElement);
        if (index < 0) return;
        event.preventDefault();
        event.stopPropagation();
        const step = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
        controls[(index + step + controls.length) % controls.length]?.focus();
      }}
    >
      <div ref={stageRef} className={styles.liveStage} data-tv-live-stage>
        <header className={styles.liveDialogHeader}>
          <h2 id="meteor-tv-live-channel-title" className={styles.liveDialogTitle}>{channel.name[locale]}</h2>
          <div className={styles.liveDialogActions}>
            <button ref={fullscreenControl} type="button" className={styles.liveDialogAction} onClick={() => void toggleFullscreen()}>
              {fullscreen ? (zh ? '退出全屏' : 'Exit fullscreen') : (zh ? '全屏' : 'Fullscreen')}
            </button>
            <button data-tv-live-close type="button" className={`${styles.liveDialogAction} ${styles.liveDialogClose}`} onClick={() => void closePlayer()}>
              <svg className={styles.closeGlyph} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M7 7l10 10M17 7 7 17" />
              </svg>
              {tvText[locale].close}
            </button>
          </div>
        </header>
        {/* 使用页面全屏，确保顶部关闭按钮始终在全屏容器里。 */}
        <iframe
          ref={frameRef}
          className={styles.liveFrame}
          title={zh ? `${channel.name.zh}官方直播播放器` : `${channel.name.en} official live player`}
          src={`${TV_LIVE_EMBED_ORIGIN}/embed/${channel.youtubeLiveId}?autoplay=1&playsinline=1&fs=0`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen 'none'"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <div className={styles.liveDialogControls}>
          <button type="button" className={styles.secondaryButton} onClick={() => frameRef.current?.contentWindow?.focus()}>
            {zh ? '操作播放器' : 'Use player controls'}
          </button>
          <a className={styles.secondaryButton} href={channel.officialUrl} target="_blank" rel="noreferrer">
            {zh ? '频道官网 ↗' : 'Channel website ↗'}
          </a>
          {fullscreenError && <p role="status">{zh ? '当前浏览器无法全屏。' : 'Fullscreen is unavailable in this browser.'}</p>}
        </div>
      </div>
    </dialog>
  );
}
