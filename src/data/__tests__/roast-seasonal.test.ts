import { describe, expect, it } from 'vitest';
import { getSeasonalRoastLines, seasonalRoastLines, seasonalRoastLinesEn } from '@/data/roast/seasonal';
import { buildRoastDeck } from '@/lib/roast';

const ALL = [...seasonalRoastLines, ...seasonalRoastLinesEn];

describe('弹幕季节包', () => {
  it('中英文各 24 条，id 不重复', () => {
    expect(seasonalRoastLines).toHaveLength(24);
    expect(seasonalRoastLinesEn).toHaveLength(24);
    expect(new Set(ALL.map(line => line.id)).size).toBe(ALL.length);
  });

  it('中文短句不超过 64 字，英文不超过 150 字符', () => {
    for (const line of seasonalRoastLines) {
      expect(line.text.length).toBeLessThanOrEqual(64);
    }
    for (const line of seasonalRoastLinesEn) {
      expect(line.text.length).toBeLessThanOrEqual(150);
    }
  });

  it('按月份取对应季节，且都是全站兜底区域', () => {
    const winter = getSeasonalRoastLines('zh', 12);
    const exam = getSeasonalRoastLines('zh', 4);
    const summer = getSeasonalRoastLines('zh', 7);
    const back = getSeasonalRoastLines('zh', 9);
    expect(winter.map(line => line.id)).toEqual(['w001', 'w002', 'w003', 'w004', 'w005', 'w006']);
    expect(exam.map(line => line.id)).toEqual(['x001', 'x002', 'x003', 'x004', 'x005', 'x006']);
    expect(summer.map(line => line.id)).toEqual(['u001', 'u002', 'u003', 'u004', 'u005', 'u006']);
    expect(back.map(line => line.id)).toEqual(['b001', 'b002', 'b003', 'b004', 'b005', 'b006']);
    expect([...winter, ...exam, ...summer, ...back].every(line => line.area === 'global')).toBe(true);
  });

  it('只有显式开启时混入牌堆，不影响默认 1000 条口径', () => {
    const plain = buildRoastDeck('zh', () => 0.5);
    const seasonal = buildRoastDeck('zh', () => 0.5, undefined, { seasonal: true });
    expect(plain).toHaveLength(1000);
    expect(seasonal.length).toBeGreaterThan(plain.length);
    expect(seasonal.some(line => line.id.startsWith('w') || line.id.startsWith('x') || line.id.startsWith('u') || line.id.startsWith('b'))).toBe(true);
  });
});
