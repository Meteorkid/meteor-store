import { describe, expect, it } from 'vitest';
import { SEEK_SECONDS, seekStepForHold, seekTarget, stepVolume } from '../playback-time';

describe('web TV seeking', () => {
  it('seeks fifteen seconds in either direction and clamps at both ends', () => {
    expect(SEEK_SECONDS).toBe(15);
    expect(seekTarget(120, 42 - SEEK_SECONDS)).toBe(27);
    expect(seekTarget(120, 42 + SEEK_SECONDS)).toBe(57);
    expect(seekTarget(120, 3 - SEEK_SECONDS)).toBe(0);
    expect(seekTarget(120, 119 + SEEK_SECONDS)).toBe(120);
  });

  it('accepts fractional positions and ignores unknown duration or invalid offsets', () => {
    expect(seekTarget(120, 29.7)).toBe(29.7);
    expect(seekTarget(0, 15)).toBeNull();
    expect(seekTarget(Infinity, 15)).toBeNull();
    expect(seekTarget(120, NaN)).toBeNull();
  });

  it('increases the seek distance from 15 to 30 to 60 seconds during a hold', () => {
    expect([0, 999, 1000, 2199, 2200, 60_000].map(seekStepForHold))
      .toEqual([15, 15, 30, 30, 60, 60]);
  });
});

describe('web TV volume', () => {
  it('adjusts by five percentage points and clamps at both ends', () => {
    expect(stepVolume(1, -1)).toBe(0.95);
    expect(stepVolume(0.95, 1)).toBe(1);
    expect(stepVolume(0.98, 1)).toBe(1);
    expect(stepVolume(0.02, -1)).toBe(0);
    expect(stepVolume(0, 1)).toBe(0.05);
  });
});
