import type { PointerEvent } from 'react';
import { useEffect, useRef } from 'react';
import { SEEK_HOLD_DELAY_MS, SEEK_REPEAT_MS, SEEK_SECONDS, seekStepForHold } from './playback-time';

export default function SeekButton({ direction, label, className, disabled, onSeek }: {
  direction: -1 | 1;
  label: string;
  className: string;
  disabled: boolean;
  onSeek: (delta: number) => void;
}) {
  const pointer = useRef<number | null>(null);
  const timer = useRef<number | null>(null);
  const repeated = useRef(false);

  const stop = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    pointer.current = null;
  };

  useEffect(() => {
    window.addEventListener('blur', stop);
    return () => {
      window.removeEventListener('blur', stop);
      stop();
    };
  }, [disabled]);

  const begin = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary || event.button !== 0 || pointer.current !== null) return;
    pointer.current = event.pointerId;
    repeated.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
    const startedAt = performance.now();
    const tick = () => {
      repeated.current = true;
      onSeek(direction * seekStepForHold(performance.now() - startedAt));
      timer.current = window.setTimeout(tick, SEEK_REPEAT_MS);
    };
    timer.current = window.setTimeout(tick, SEEK_HOLD_DELAY_MS);
  };

  const end = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointer.current === event.pointerId) stop();
  };

  return (
    <button type="button" className={className} disabled={disabled} aria-label={label}
      onPointerDown={begin} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      onContextMenu={event => { if (pointer.current !== null || repeated.current) event.preventDefault(); }}
      onClick={event => {
        if (!repeated.current || event.detail === 0) onSeek(direction * SEEK_SECONDS);
        repeated.current = false;
      }}>
      {direction === -1 ? '−15s' : '+15s'}
    </button>
  );
}
