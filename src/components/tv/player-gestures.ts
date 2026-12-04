import { SEEK_SECONDS } from './playback-time';

/** 两次轻点落在这段时间内、且位置没有明显移动，才算双击。 */
export const PLAYER_DOUBLE_TAP_MS = 320;
/** 双击允许的手指漂移；超过就当成两次独立点击。 */
export const PLAYER_DOUBLE_TAP_SLOP_PX = 46;
/** 横向滑动超过这个距离才进入快进/后退预览，避免轻点抖动误触。 */
export const PLAYER_SWIPE_MIN_PX = 44;
/** 每滑过这么远，进度条跳 15 秒；太灵敏会让一次滑动直接跳过整部片。 */
export const PLAYER_SWIPE_STEP_PX = 88;
export const PLAYER_SWIPE_MAX_STEPS = 4;

export type PlayerSwipeDirection = 'back' | 'forward';

export interface PlayerSwipePreview {
  direction: PlayerSwipeDirection;
  seconds: number;
}

export type PlayerTap = {
  at: number;
  x: number;
  y: number;
};

/**
 * 手机的横向滑动是“快退/快进”，纵向滑动和斜向滑动都不抢进度条。
 * 返回 null 表示这次移动还不够构成快进/后退手势。
 */
export function playerSwipePreview(dx: number, dy: number): PlayerSwipePreview | null {
  const horizontal = Math.abs(dx);
  const vertical = Math.abs(dy);
  if (horizontal < PLAYER_SWIPE_MIN_PX) return null;
  if (horizontal < vertical * 1.2) return null;

  const steps = Math.min(
    PLAYER_SWIPE_MAX_STEPS,
    Math.max(1, Math.round(horizontal / PLAYER_SWIPE_STEP_PX)),
  );

  return {
    direction: dx < 0 ? 'back' : 'forward',
    seconds: steps * SEEK_SECONDS,
  };
}

/** 第二下轻点是否构成双击；时间倒流或跨得太远都按单击处理。 */
export function isPlayerDoubleTap(previous: PlayerTap | null, next: PlayerTap): boolean {
  if (!previous) return false;
  const elapsed = next.at - previous.at;
  if (elapsed < 0 || elapsed > PLAYER_DOUBLE_TAP_MS) return false;
  return Math.hypot(next.x - previous.x, next.y - previous.y) <= PLAYER_DOUBLE_TAP_SLOP_PX;
}
