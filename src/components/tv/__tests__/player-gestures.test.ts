import { describe, expect, it } from 'vitest';
import {
  PLAYER_DOUBLE_TAP_MS,
  PLAYER_DOUBLE_TAP_SLOP_PX,
  PLAYER_SWIPE_MAX_STEPS,
  PLAYER_SWIPE_MIN_PX,
  PLAYER_SWIPE_STEP_PX,
  PLAYER_VOLUME_MAX_STEPS,
  PLAYER_VOLUME_MIN_PX,
  PLAYER_VOLUME_STEP_PX,
  isPlayerDoubleTap,
  playerSwipePreview,
  playerVolumePreview,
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

describe('player volume gesture', () => {
  it('swiping up raises the volume in 10% steps', () => {
    expect(playerVolumePreview(0, -PLAYER_VOLUME_STEP_PX * 2, 0.5)).toEqual({
      direction: 'up',
      percent: 70,
    });
  });

  it('swiping down lowers the volume', () => {
    expect(playerVolumePreview(0, PLAYER_VOLUME_STEP_PX, 0.5)).toEqual({
      direction: 'down',
      percent: 40,
    });
  });

  it('caps one gesture and clamps to the valid volume range', () => {
    expect(playerVolumePreview(0, -PLAYER_VOLUME_STEP_PX * 20, 0.5)).toEqual({
      direction: 'up',
      percent: 90,
    });
    expect(playerVolumePreview(0, -PLAYER_VOLUME_STEP_PX * PLAYER_VOLUME_MAX_STEPS, 1)).toEqual({
      direction: 'up',
      percent: 100,
    });
    expect(playerVolumePreview(0, PLAYER_VOLUME_STEP_PX * PLAYER_VOLUME_MAX_STEPS, 0)).toEqual({
      direction: 'down',
      percent: 0,
    });
  });

  it('leaves horizontal, diagonal and short movement to other gestures', () => {
    expect(playerVolumePreview(160, 0, 0.5)).toBeNull();
    expect(playerVolumePreview(120, 110, 0.5)).toBeNull();
    expect(playerVolumePreview(0, PLAYER_VOLUME_MIN_PX - 1, 0.5)).toBeNull();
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
