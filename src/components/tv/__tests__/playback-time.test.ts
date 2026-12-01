import { describe, expect, it } from 'vitest';
import { SEEK_SECONDS, seekTarget } from '../playback-time';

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
});
