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
/** 纵向滑动超过这个距离才进入音量调节，避免误触。 */
export const PLAYER_VOLUME_MIN_PX = 44;
/** 每滑过这么远，音量调整 10%；一次最多 40%。 */
export const PLAYER_VOLUME_STEP_PX = 88;
export const PLAYER_VOLUME_STEP = 0.1;
export const PLAYER_VOLUME_MAX_STEPS = 4;

export type PlayerSwipeDirection = 'back' | 'forward';

export interface PlayerSwipePreview {
  direction: PlayerSwipeDirection;
  seconds: number;
}

export type PlayerVolumeDirection = 'up' | 'down';

export interface PlayerVolumePreview {
  direction: PlayerVolumeDirection;
  percent: number;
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

/**
 * 手机的纵向滑动调节音量：上滑加、下滑减。
 * 横滑优先给进度条，斜向和短距离移动不抢音量。
 */
export function playerVolumePreview(
  dx: number,
  dy: number,
  startVolume: number,
): PlayerVolumePreview | null {
  const horizontal = Math.abs(dx);
  const vertical = Math.abs(dy);
  if (vertical < PLAYER_VOLUME_MIN_PX) return null;
  if (vertical < horizontal * 1.2) return null;

  const steps = Math.min(
    PLAYER_VOLUME_MAX_STEPS,
    Math.max(1, Math.round(vertical / PLAYER_VOLUME_STEP_PX)),
  );
  const delta = steps * PLAYER_VOLUME_STEP;
  const next = Math.min(1, Math.max(0, startVolume + (dy < 0 ? delta : -delta)));

  return {
    direction: dy < 0 ? 'up' : 'down',
    percent: Math.round(next * 100),
  };
}

/** 第二下轻点是否构成双击；时间倒流或跨得太远都按单击处理。 */
export function isPlayerDoubleTap(previous: PlayerTap | null, next: PlayerTap): boolean {
  if (!previous) return false;
  const elapsed = next.at - previous.at;
  if (elapsed < 0 || elapsed > PLAYER_DOUBLE_TAP_MS) return false;
  return Math.hypot(next.x - previous.x, next.y - previous.y) <= PLAYER_DOUBLE_TAP_SLOP_PX;
}
