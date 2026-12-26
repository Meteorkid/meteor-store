'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

interface ImageLightboxProps {
  images: { src: string; alt: string }[];
  initialIndex: number;
  onClose: () => void;
  trigger?: HTMLElement;
}

export default function ImageLightbox({ images, initialIndex, onClose, trigger }: ImageLightboxProps) {
  const t = useTranslations('common');
  const gallery = useTranslations('ProductDetailPage');
  const [index, setIndex] = useState(initialIndex);
  const { src, alt } = images[index];
  const move = (direction: number) => setIndex(current => (current + direction + images.length) % images.length);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    const previousOverflow = document.body.style.overflow;
    let restoreFocus = true;
    // 原生模态框负责焦点环绕和背景 inert，不再叠加 document 级焦点陷阱。
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    const handOffToSearch = () => {
      restoreFocus = false;
      // 捕获阶段先释放灯箱和滚动锁，随后搜索才读取原滚动状态并接管焦点。
      flushSync(() => onCloseRef.current());
    };
    window.addEventListener('spotlight:open', handOffToSearch, true);
    return () => {
      window.removeEventListener('spotlight:open', handOffToSearch, true);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (restoreFocus && previousFocus?.isConnected && previousFocus.getClientRects().length > 0) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [trigger]);

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-0 h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-black/90 p-0 text-white backdrop-blur-sm open:flex"
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key === 'Escape') event.stopPropagation();
        // WebKit 的默认 Tab 顺序可能跳过按钮。灯箱内仅这三个控件，按 DOM 顺序显式环绕。
        if (event.key === 'Tab') {
          event.preventDefault();
          const controls = Array.from(event.currentTarget.querySelectorAll('button'));
          const index = controls.findIndex(button => button === document.activeElement);
          const next = (index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
          (controls[next] ?? closeRef.current)?.focus({ preventScroll: true });
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.stopPropagation();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      aria-modal="true"
      aria-label={alt}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-black/70 text-white ring-1 ring-white/20 hover:bg-black/90"
        aria-label={t('lightboxClose')}
      >
        <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <div className="mx-auto grid max-h-dvh w-full max-w-7xl grid-rows-[minmax(0,1fr)_auto] gap-3 p-4 pt-16">
        <Image
          src={src}
          alt={alt}
          width={1920}
          height={1200}
          unoptimized
          className="mx-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full rounded-lg object-contain"
        />
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3">
          <button type="button" aria-label={gallery('previousImage')} className="size-11 shrink-0 rounded-full border border-white/20" onClick={() => move(-1)}>←</button>
          <p className="min-w-0 text-center text-sm leading-relaxed text-white/85" aria-live="polite">
            <span className="mr-2 tabular-nums text-white/65">{index + 1} / {images.length}</span>{alt}
          </p>
          <button type="button" aria-label={gallery('nextImage')} className="size-11 shrink-0 rounded-full border border-white/20" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </dialog>
  );
}
