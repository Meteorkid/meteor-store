'use client';

import { useEffect, useRef, useState } from 'react';
import { TV_LIVE_EMBED_ORIGIN, type TvLiveChannel } from '@/data/tv-channels';
import styles from './MeteorTv.module.css';

export default function LiveChannelDialog({ channel, locale, onClose }: {
  channel: TvLiveChannel;
  locale: 'zh' | 'en';
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const playbackControl = useRef<HTMLButtonElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const zh = locale === 'zh';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    playbackControl.current?.focus();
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

  return (
    <dialog
      ref={dialogRef}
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
        <h2 id="meteor-tv-live-channel-title" className={styles.liveDialogTitle}>{channel.name[locale]}</h2>
        <iframe
          ref={frameRef}
          className={styles.liveFrame}
          title={zh ? `${channel.name.zh}官方直播播放器` : `${channel.name.en} official live player`}
          src={`${TV_LIVE_EMBED_ORIGIN}/embed/${channel.youtubeLiveId}?autoplay=1&playsinline=1`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <div className={styles.liveDialogControls}>
          <button ref={playbackControl} type="button" className={styles.secondaryButton} onClick={() => frameRef.current?.contentWindow?.focus()}>
            {zh ? '操作播放器' : 'Use player controls'}
          </button>
          <button type="button" className={styles.secondaryButton} onClick={() => void toggleFullscreen()}>
            {fullscreen ? (zh ? '退出全屏' : 'Exit fullscreen') : (zh ? '全屏' : 'Fullscreen')}
          </button>
          <button type="button" className={styles.secondaryButton} onClick={() => dialogRef.current?.close()}>
            {zh ? '返回频道' : 'Back to channels'}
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
