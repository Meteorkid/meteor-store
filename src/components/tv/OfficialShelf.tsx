'use client';

import { useEffect, useRef, useState } from 'react';
import type { OfficialTitle } from '@/data/tv-official-titles';
import styles from './OfficialShelf.module.css';

type Locale = 'zh' | 'en';

function ScanDialog({ item, locale, dismiss }: {
  item: OfficialTitle;
  locale: Locale;
  dismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [qr, setQr] = useState<string>();
  const zh = locale === 'zh';
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (!node.open) node.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // 只在本机编码公开作品页，不向第三方发送片名、账号或页面地址。
    let active = true;
    void import('qrcode')
      .then(({ default: QRCode }) => QRCode.toDataURL(item.href, { margin: 4, width: 320 }))
      .then(url => { if (active) setQr(url); })
      .catch(() => { if (active) setQr(''); });
    return () => {
      active = false;
      document.body.style.overflow = previous;
    };
  }, [item.href]);

  // 原生 close 事件会延迟到下一帧，同步清除选择，避免误关下一部的弹窗。
  const closeDialog = () => {
    dialog.current?.close();
    dismiss();
  };

  return (
    <dialog ref={dialog} className={styles.dialog} data-tv-detail="official"
      aria-labelledby="official-title" onCancel={event => {
        event.preventDefault();
        closeDialog();
      }}>
      <div className={styles.caption}>{item.platform[locale]} · {item.code}</div>
      <h2 id="official-title">{item.title[locale]}</h2>
      {qr ? (
        // eslint-disable-next-line @next/next/no-img-element -- 本地生成的二维码无需图片优化。
        <img src={qr} width="320" height="320" alt={zh ? '平台页面二维码' : 'QR code for the external page'} />
      ) : (
        <p role="status">{qr === ''
          ? (zh ? '二维码生成失败，请在平台搜索片名。' : 'QR code unavailable. Search by title on the platform.')
          : (zh ? '正在生成二维码…' : 'Creating QR code…')}</p>
      )}
      <p>{zh ? '用手机扫码打开站外页面' : 'Scan with your phone to open the external page'}</p>
      <button type="button" data-tv-detail-close onClick={closeDialog}>
        {zh ? '返回片单' : 'Back to list'}
      </button>
    </dialog>
  );
}

export default function OfficialShelf({ items, locale, tvMode, search, grid = false }: {
  items: readonly OfficialTitle[];
  locale: Locale;
  tvMode: boolean;
  search: boolean;
  grid?: boolean;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<OfficialTitle | null>(null);
  const zh = locale === 'zh';
  if (!items.length) return null;
  const useGrid = grid && !tvMode;
  const withEpisode = items.some(item => item.kind === 'episode');
  const heading = withEpisode
    ? (zh ? '名侦探柯南 · 平台专区' : 'Detective Conan · Official pages')
    : (zh ? '名侦探柯南 · 剧场版' : 'Detective Conan · Movies');
  const move = (step: number) => {
    if (rail.current) rail.current.scrollBy({ left: rail.current.clientWidth * .86 * step });
  };

  return (
    <section className={styles.shelf} aria-labelledby="official-shelf" data-tv-official>
      <div className={styles.head}>
        <div>
          <h2 id="official-shelf">{heading}</h2>
          <p>{tvMode
            ? (zh ? '选择后扫码前往平台，观看权限以平台为准。' : 'Select to scan a QR code. Platform access rules apply.')
            : (zh ? '在新窗口打开站外页面，可能需要会员或受地区限制。' : 'Opens a new tab. Membership and region restrictions may apply.')}</p>
        </div>
        {!tvMode && !useGrid && items.length > 1 && (
          <div className={styles.arrows}>
            <button type="button" aria-label={zh ? '向前翻阅' : 'Previous titles'} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label={zh ? '向后翻阅' : 'Next titles'} onClick={() => move(1)}>→</button>
          </div>
        )}
      </div>
      <div ref={rail} className={useGrid ? styles.grid : styles.rail} data-tv-grid={useGrid || undefined}
        data-tv-rail={search ? 'results-official' : 'library-official'}>
        {items.map(item => {
          const action = item.kind === 'site' ? (zh ? '影片介绍' : 'Details') : (zh ? '作品页' : 'Title page');
          const label = tvMode ? (zh ? '扫码' : 'Scan') : action;
          const card = {
            className: styles.card,
            'data-tv-card': 'official-' + item.id,
            'data-tv-external': item.kind,
            'aria-label': [item.code, item.title[locale], item.year, item.platform[locale], label].join(' · '),
          };
          const content = <>
            <span className={styles.meta}><b>{item.code}</b><span>{item.year}</span></span>
            <strong>{item.title[locale]}</strong>
            <span className={styles.link}>{item.platform[locale]}
              <span>{label} ↗</span>
            </span>
          </>;
          return tvMode ? (
            <button key={item.id} {...card} type="button" aria-haspopup="dialog" onClick={event => {
              trigger.current = event.currentTarget;
              setSelected(item);
            }}>{content}</button>
          ) : (
            <a key={item.id} {...card} href={item.href} target="_blank" rel="noopener noreferrer">{content}</a>
          );
        })}
      </div>
      {selected && <ScanDialog item={selected} locale={locale} dismiss={() => {
        setSelected(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </section>
  );
}
