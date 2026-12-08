import { describe, expect, it } from 'vitest';
import { isBilingualCounterpart, toggleBilingualPair } from '../bilingual-pair';

describe('双语对照配对', () => {
  it('点中文时只高亮同段英文，点英文时只高亮同段中文', () => {
    const fromZh = toggleBilingualPair(null, 'segment-1', 'zh');
    expect(fromZh).toEqual({ key: 'segment-1', side: 'zh' });
    expect(isBilingualCounterpart(fromZh, 'segment-1', 'en')).toBe(true);
    expect(isBilingualCounterpart(fromZh, 'segment-1', 'zh')).toBe(false);
    expect(isBilingualCounterpart(fromZh, 'segment-2', 'en')).toBe(false);

    const fromEn = toggleBilingualPair(null, 'segment-1', 'en');
    expect(fromEn).toEqual({ key: 'segment-1', side: 'en' });
    expect(isBilingualCounterpart(fromEn, 'segment-1', 'zh')).toBe(true);
    expect(isBilingualCounterpart(fromEn, 'segment-1', 'en')).toBe(false);
  });

  it('同一侧再点取消，换一段则切换', () => {
    const first = toggleBilingualPair(null, 'segment-1', 'zh');
    expect(toggleBilingualPair(first, 'segment-1', 'zh')).toBeNull();
    expect(toggleBilingualPair(first, 'segment-2', 'zh')).toEqual({ key: 'segment-2', side: 'zh' });
    expect(toggleBilingualPair(first, 'segment-1', 'en')).toEqual({ key: 'segment-1', side: 'en' });
  });
});
