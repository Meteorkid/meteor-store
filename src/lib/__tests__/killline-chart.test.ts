import { describe, expect, it } from 'vitest';
import { formatKillLineCost, getKillLineFrontier } from '../killline-chart';

describe('getKillLineFrontier', () => {
  it('排除同价低分、同分高价及完全重复的点', () => {
    const lowCost = { point: { cost: 0.006, score: 18 } };
    const samePriceLowerScore = { point: { cost: 1.014, score: 57.2 } };
    const higherScore = { point: { cost: 1.014, score: 57.3 } };
    const sameScoreHigherPrice = { point: { cost: 2, score: 57.3 } };
    const duplicate = { point: { ...higherScore.point } };
    const highScore = { point: { cost: 5, score: 61 } };
    const points = [samePriceLowerScore, sameScoreHigherPrice, lowCost, higherScore, duplicate, highScore];

    expect(getKillLineFrontier(points)).toEqual([lowCost, higherScore, highScore]);
    expect(points[0]).toBe(samePriceLowerScore);
  });

  it('允许空筛选结果', () => {
    expect(getKillLineFrontier([])).toEqual([]);
  });
});

describe('formatKillLineCost', () => {
  it('保留来源提供的千分之一美元精度', () => {
    expect(formatKillLineCost(0.006)).toBe('$0.006');
    expect(formatKillLineCost(1.014)).toBe('$1.014');
    expect(formatKillLineCost(4)).toBe('$4.00');
  });
});
