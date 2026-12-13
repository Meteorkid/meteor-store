import { describe, expect, it } from 'vitest';
import { ROAST_AREA_LABEL, type RoastArea } from '@/data/roast/types';
import { buildSceneScript, nextDirectedScene, sceneIntervalMs } from '@/components/danmaku-theme/scene';

const AREAS = Object.keys(ROAST_AREA_LABEL) as RoastArea[];

describe('弹幕场景导演', () => {
  it('每个页面区域都有非空剧本', () => {
    for (const area of AREAS) {
      expect(buildSceneScript(area, 'auto').length).toBeGreaterThan(0);
      expect(buildSceneScript(area, 'wild').length).toBeGreaterThan(0);
    }
  });

  it('克制档只保留低刺激场景', () => {
    const allowed = new Set(['rainbow', 'mono', 'holo', 'editorial']);
    for (const area of AREAS) {
      const script = buildSceneScript(area, 'restrained');
      expect(script.length).toBeGreaterThan(0);
      expect(script.every(kind => allowed.has(kind))).toBe(true);
    }
  });

  it('狂欢沿用自动剧本，不另写一套内容', () => {
    for (const area of AREAS) {
      expect(buildSceneScript(area, 'wild')).toEqual(buildSceneScript(area, 'auto'));
    }
  });

  it('按剧本循环，当前场景不在剧本里时从第一幕开始', () => {
    const script = ['red', 'mono', 'holo'] as const;
    expect(nextDirectedScene('red', script)).toBe('mono');
    expect(nextDirectedScene('mono', script)).toBe('holo');
    expect(nextDirectedScene('holo', script)).toBe('red');
    expect(nextDirectedScene('rainbow', script)).toBe('red');
    expect(nextDirectedScene('rainbow', [])).toBe('rainbow');
  });

  it('切换节拍：克制最慢，狂欢最快', () => {
    const restrained = sceneIntervalMs('restrained', () => 0);
    const auto = sceneIntervalMs('auto', () => 0);
    const wild = sceneIntervalMs('wild', () => 0);
    expect(restrained).toBeGreaterThan(auto);
    expect(auto).toBeGreaterThan(wild);
  });
});
