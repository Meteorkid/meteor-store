import { describe, expect, it } from 'vitest';
import { qualityChoices } from '../playback-quality';

describe('HLS quality choices', () => {
  it('hides the selector for a single rendition, including duplicates', () => {
    expect(qualityChoices([{ height: 1080, bitrate: 3_000_000 }])).toEqual([]);
    expect(qualityChoices([
      { height: 1080, bitrate: 3_000_000 },
      { height: 1080, bitrate: 3_000_000 },
      { height: NaN, bitrate: NaN },
    ])).toEqual([]);
  });

  it('preserves hls.js level indices and distinguishes equal resolutions by bitrate', () => {
    expect(qualityChoices([
      { height: 720, bitrate: 1_700_000 },
      { height: 720, bitrate: 1_700_000 },
      { height: 720, bitrate: 2_000_000 },
      { height: 1080, bitrate: 3_600_000 },
      { height: 0, bitrate: 450_000 },
    ])).toEqual([
      { label: '720p · 1.70 Mbps', index: 0 },
      { label: '720p · 2.00 Mbps', index: 2 },
      { label: '1080p', index: 3 },
      { label: '0.45 Mbps', index: 4 },
    ]);
  });
});
