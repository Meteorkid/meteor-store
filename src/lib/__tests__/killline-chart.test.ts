import { describe, expect, it } from 'vitest';
import { KILLLINE_FAMILY_COLOR, KILLLINE_FAMILY_SHAPE, KILLLINE_MODELS, KILLLINE_POINT_COUNT } from '@/data/killline-models';
import { formatKillLineCost, getKillLineFrontier, getKillLineHit, getKillLineLabels } from '../killline-chart';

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

  it('缺失成本的配置不能当作免费点进入前沿', () => {
    const priced = { point: { cost: 0.006, score: 19 } };
    expect(getKillLineFrontier([{ point: { cost: 0, score: 58 } }, priced])).toEqual([priced]);
  });
});

describe('formatKillLineCost', () => {
  it('保留来源提供的千分之一美元精度', () => {
    expect(formatKillLineCost(0.006)).toBe('$0.006');
    expect(formatKillLineCost(1.014)).toBe('$1.014');
    expect(formatKillLineCost(4)).toBe('$4.00');
    expect(formatKillLineCost(0)).toBe('未公布');
    expect(formatKillLineCost(0, true)).toBe('N/A');
  });
});

describe('斩杀线标注', () => {
  const items = KILLLINE_MODELS.map(model => ({ model }));

  it('保留全部模型与档位点，只限制默认可见的名字', () => {
    const desktop = getKillLineLabels(items, 1440, 1);
    expect(desktop.limit).toBe(12);
    expect(getKillLineLabels(items, 390, 1).limit).toBe(5);
    expect(desktop.candidates.length).toBeGreaterThan(desktop.limit);
    expect(getKillLineLabels(items, 1440, 2).limit).toBeGreaterThan(desktop.limit);
    expect(KILLLINE_MODELS.length).toBeGreaterThanOrEqual(205);
    expect(KILLLINE_POINT_COUNT).toBeGreaterThan(KILLLINE_MODELS.length);
    expect(new Set(items.map(item => item.model.id)).size).toBe(KILLLINE_MODELS.length);
    for (const model of KILLLINE_MODELS) {
      expect(KILLLINE_FAMILY_COLOR[model.family], `missing color for ${model.family}`).toBeTruthy();
      expect(KILLLINE_FAMILY_SHAPE[model.family], `missing shape for ${model.family}`).toBeTruthy();
    }
    expect(KILLLINE_MODELS.filter(model => model.family === 'DeepSeek').length).toBeGreaterThanOrEqual(14);
    for (const latestId of ['gemini-helium', 'mistral-5-flash-preview', 'mistral-5-nano-preview', 'muse-glimmer-1-5', 'deepseek-v4-1-flash-1214']) {
      expect(KILLLINE_MODELS.some(model => model.id === latestId), `missing latest model ${latestId}`).toBe(true);
    }
  });

  it('优先保留选中与悬停项，筛选到少量模型时显示全部', () => {
    const [selected, hovered] = items.slice(-2);
    const priority = getKillLineLabels(items, 390, 1, selected.model.id, hovered.model.id);
    expect(priority.candidates.slice(0, 2)).toEqual([selected, hovered]);
    expect(getKillLineLabels(items.slice(-3), 390, 1).limit).toBe(3);
  });
});

describe('斩杀线点选', () => {
  it('同位置连续点选可依次查看两个模型，不受选中项后绘影响', () => {
    const a = { key: 'a', x: 24, y: 48, radius: 4 };
    const b = { ...a, key: 'b' };
    const near = { ...a, key: 'near', x: 26 };
    expect(getKillLineHit([b, near, a], 24, 48, null, 'select')).toBe(a);
    expect(getKillLineHit([b, near, a], 24, 48, 'a', 'select')).toBe(b);
    expect(getKillLineHit([a, near, b], 24, 48, 'b', 'hover')).toBe(b);
    expect(getKillLineHit([a, near, b], 24, 48, 'b', 'select')).toBeNull();
    expect(getKillLineHit([near, a, b], 26, 48, 'a', 'select')).toBe(near);
    expect(getKillLineHit([a, b], 90, 80, null, 'select')).toBeNull();
  });
});
