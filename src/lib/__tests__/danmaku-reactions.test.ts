import { describe, expect, it } from 'vitest';
import {
  danmakuWeekKey,
  isDanmakuReactionType,
  isKnownDanmakuId,
  parseDanmakuIds,
} from '@/lib/danmaku-reactions';

describe('弹幕轻反应', () => {
  it('只认三种反应', () => {
    expect(isDanmakuReactionType('like')).toBe(true);
    expect(isDanmakuReactionType('laugh')).toBe(true);
    expect(isDanmakuReactionType('agree')).toBe(true);
    expect(isDanmakuReactionType('dislike')).toBe(false);
    expect(isDanmakuReactionType(null)).toBe(false);
  });

  it('只认站方预置弹幕 id，用户投稿 id 不参与排名', () => {
    expect(isKnownDanmakuId('r001')).toBe(true);
    expect(isKnownDanmakuId('e1000')).toBe(true);
    expect(isKnownDanmakuId('feedback:abc')).toBe(false);
    expect(isKnownDanmakuId('w001')).toBe(false);
  });

  it('id 列表去重、过滤非法值并限长', () => {
    expect(parseDanmakuIds('r001,e002,r001,feedback:x,bad')).toEqual(['r001', 'e002']);
    expect(parseDanmakuIds(null)).toEqual([]);
    expect(parseDanmakuIds('r001,r002,r003', 2)).toEqual(['r001', 'r002']);
  });

  it('ISO 周键跨年按 ISO 年计算', () => {
    expect(danmakuWeekKey(new Date('2026-01-01T12:00:00Z'))).toBe('2026-W01');
    expect(danmakuWeekKey(new Date('2026-12-31T12:00:00Z'))).toBe('2026-W53');
  });
});
