import { describe, expect, it } from 'vitest';
import {
  PLAYER_DOUBLE_TAP_MS,
  PLAYER_DOUBLE_TAP_SLOP_PX,
  PLAYER_SWIPE_MAX_STEPS,
  PLAYER_SWIPE_MIN_PX,
  PLAYER_SWIPE_STEP_PX,
  isPlayerDoubleTap,
  playerSwipePreview,
} from '../player-gestures';

describe('player swipe gestures', () => {
  it('left swipe rewinds one step', () => {
    expect(playerSwipePreview(-PLAYER_SWIPE_MIN_PX, 0)).toEqual({
      direction: 'back',
      seconds: 15,
    });
  });

  it('right swipe fast-forwards and grows with distance', () => {
    expect(playerSwipePreview(PLAYER_SWIPE_STEP_PX * 2, 0)).toEqual({
      direction: 'forward',
      seconds: 30,
    });
  });

  it('caps a long swipe so one gesture cannot skip the whole film', () => {
    expect(playerSwipePreview(PLAYER_SWIPE_STEP_PX * 20, 0)).toEqual({
      direction: 'forward',
      seconds: 15 * PLAYER_SWIPE_MAX_STEPS,
    });
  });

  it('ignores short, vertical and diagonal movement', () => {
    expect(playerSwipePreview(PLAYER_SWIPE_MIN_PX - 1, 0)).toBeNull();
    expect(playerSwipePreview(10, 160)).toBeNull();
    expect(playerSwipePreview(120, 110)).toBeNull();
  });
});

describe('player double tap', () => {
  const first = { at: 1000, x: 120, y: 240 };

  it('accepts a second tap inside the time and distance window', () => {
    expect(isPlayerDoubleTap(first, { at: 1000 + PLAYER_DOUBLE_TAP_MS, x: 150, y: 250 })).toBe(true);
  });

  it('rejects a slow second tap', () => {
    expect(isPlayerDoubleTap(first, { at: 1000 + PLAYER_DOUBLE_TAP_MS + 1, x: 120, y: 240 })).toBe(false);
  });

  it('rejects a second tap too far away from the first', () => {
    expect(isPlayerDoubleTap(first, {
      at: 1100,
      x: 120 + PLAYER_DOUBLE_TAP_SLOP_PX + 1,
      y: 240,
    })).toBe(false);
  });

  it('rejects a previous tap recorded in the future', () => {
    expect(isPlayerDoubleTap({ ...first, at: 2000 }, { at: 1900, x: 120, y: 240 })).toBe(false);
  });
});
