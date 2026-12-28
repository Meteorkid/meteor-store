'use client';

import { useCallback, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { LocalizedProduct } from '@/data/products';
import type { ProductGuide } from '@/data/product-guides';
import ImageLightbox from '@/components/ImageLightbox';
import styles from './ProductShowcase.module.css';

interface GalleryProps {
  product: Pick<LocalizedProduct, 'name' | 'media'>;
  chapters: ProductGuide['chapters'];
  note?: string;
}

// 浏览器会在页面脚本执行前选择片源，横屏手机也应优先使用小屏版本。
const mobilePlaybackQuery = '(max-width: 767px), (max-height: 600px) and (pointer: coarse)';

function timeLabel(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

export default function ProductGallery({ product, chapters, note }: GalleryProps) {
  const t = useTranslations('ProductDetailPage');
  const video = useRef<HTMLVideoElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<{ index: number; trigger: HTMLButtonElement } | null>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const attachPlayer = useCallback((player: HTMLVideoElement | null) => {
    video.current = player;
    // 服务端输出的片源可能在 React 接管前就已全部失败。新建播放器尚未选源时不要误报。
    if (player?.error || (player?.currentSrc && player.networkState === player.NETWORK_NO_SOURCE)) {
      setFailed(true);
    }
  }, []);

  const media = product.media;
  if (!media) return null;
  const { demo, demoWebm, mobileSources, demoPoster, screenshots } = media;
  if (!demo && !screenshots.length) return null;

  const slide = screenshots[active];
  function select(index: number) {
    setActive(index);
    const player = video.current;
    if (!player) return;
    player.currentTime = chapters[index][0];
    // 保留原生播放控件，浏览器若限制自动播放仍可手动继续。
    void player.play().catch(() => {
      if (player.error) setFailed(true);
    });
  }

  function moveRail(direction: number) {
    const list = rail.current;
    if (!list) return;
    const card = list.querySelector('figure');
    if (!card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(list).columnGap);
    const end = list.scrollWidth - list.clientWidth;
    if (direction > 0 && list.scrollLeft >= end - 2) list.scrollTo({ left: 0 });
    else if (direction < 0 && list.scrollLeft <= 2) list.scrollTo({ left: end });
    else list.scrollBy({ left: direction * step });
  }

  return (
    <section className={styles.gallery} id="demo" aria-labelledby="demo-title">
      <div className={styles.sectionHeading}>
        <div>
          <p className="t-eyebrow">{demo ? t('filmBadge') : t('interactiveSample')}</p>
          <h2 className="t-title-2" id="demo-title">{t('watchTitle', { name: product.name })}</h2>
        </div>
      </div>

      <div className={styles.theatre}>
        <figure>
          <div className={styles.player} data-illustration={!demo || undefined}>
            {demo && !failed ? (
              <video
                ref={attachPlayer}
                poster={demoPoster}
                controls
                muted
                playsInline
                preload="metadata"
                onError={({ currentTarget, target }) => {
                  // React 会把单个 source 的错误也交给 video，先让浏览器尝试后续片源。
                  if (target === currentTarget || target === currentTarget.lastElementChild) setFailed(true);
                }}
                onTimeUpdate={event => {
                  const now = event.currentTarget.currentTime;
                  const index = chapters.findLastIndex(([second]) => now >= second);
                  if (index >= 0) setActive(index);
                }}
                aria-label={t('demoAlt', { name: product.name })}
              >
                {mobileSources?.map(({ src, type }) => (
                  <source key={src} media={mobilePlaybackQuery} src={src} type={type} />
                ))}
                <source src={demo} type="video/mp4" />
                {demoWebm && <source src={demoWebm} type="video/webm" />}
              </video>
            ) : (
              <Image
                src={demo ? demoPoster ?? media.cover : slide.src}
                alt={demo ? t('demoAlt', { name: product.name }) : slide.alt}
                fill
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-contain"
              />
            )}
          </div>
          <figcaption aria-live={demo ? 'off' : 'polite'}>
            {demo ? note ?? t('demoAlt', { name: product.name }) : slide.alt}
          </figcaption>
        </figure>
        <div className={styles.chapters}>
          <h3 className="t-title-4">{demo ? t('chapterHeading') : t('chooseAction')}</h3>
          {failed ? (
            <div role="status">
              <p>{t('filmError')}</p>
              <button type="button" onClick={() => { setActive(0); setFailed(false); }}>{t('retryFilm')}</button>
            </div>
          ) : chapters.map(([second, label], index) => (
            <button type="button" key={label} aria-pressed={active === index} onClick={() => select(index)}>
              <span>{demo ? timeLabel(second) : String(index + 1).padStart(2, '0')}</span>
              {label}
              <span aria-hidden="true">{demo ? '▶' : '✓'}</span>
            </button>
          ))}
          <p>{demo ? t('chapterHint') : note}</p>
        </div>
      </div>

      {/* 流程示意的三张图已在上方逐步展示，无需在下方重复平铺。 */}
      {demo && screenshots.length > 0 && (
        <>
          <div className={styles.railHeading}>
            <h3 className="t-title-3">{t('galleryTitle')} <span>{screenshots.length}</span></h3>
            <div className={styles.railControls} data-frames={screenshots.length}>
              <span>{t('clickToZoom')}</span>
              <button type="button" aria-label={t('previousImage')} onClick={() => moveRail(-1)}>←</button>
              <button type="button" aria-label={t('nextImage')} onClick={() => moveRail(1)}>→</button>
            </div>
          </div>
          <div className={styles.rail} ref={rail}>
            {screenshots.map((shot, index) => (
              <figure key={shot.src}>
                <button
                  type="button"
                  aria-label={t('zoomAriaScreenshot', { alt: shot.alt })}
                  aria-haspopup="dialog"
                  onClick={event => {
                    video.current?.pause();
                    setLightbox({ index, trigger: event.currentTarget });
                  }}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(min-width: 960px) 33vw, (min-width: 640px) 50vw, 87vw"
                    className="object-contain"
                  />
                </button>
                <figcaption>{shot.alt}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}
      {lightbox && (
        <ImageLightbox
          images={screenshots}
          initialIndex={lightbox.index}
          trigger={lightbox.trigger}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
