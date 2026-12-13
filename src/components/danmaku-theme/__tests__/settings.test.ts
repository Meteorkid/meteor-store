import { describe, expect, it } from 'vitest';
import {
  DANMAKU_AREA_RATIO,
  DANMAKU_COUNT_OPTIONS,
  DANMAKU_DENSITY_GAP_MS,
  DANMAKU_FONT_PX,
  DANMAKU_SPEED_PX,
  DEFAULT_DANMAKU_SETTINGS,
  parseDanmakuSettings,
} from '@/components/danmaku-theme/settings';

describe('弹幕设置解析', () => {
  it('空值与非对象回落到默认', () => {
    expect(parseDanmakuSettings(null)).toEqual(DEFAULT_DANMAKU_SETTINGS);
    expect(parseDanmakuSettings('nope')).toEqual(DEFAULT_DANMAKU_SETTINGS);
    expect(parseDanmakuSettings([])).toEqual(DEFAULT_DANMAKU_SETTINGS);
  });

  it('脏档位一律回落，不让设置把弹幕弄没', () => {
    const parsed = parseDanmakuSettings({
      enabled: 'yes',
      opacity: 'opaque',
      fontSize: 'huge',
      speed: 'warp',
      area: 'whole',
      density: 'wall',
    });
    expect(parsed).toEqual(DEFAULT_DANMAKU_SETTINGS);
  });

  it('不透明度钳在 0.2–1', () => {
    expect(parseDanmakuSettings({ opacity: 0 }).opacity).toBe(0.2);
    expect(parseDanmakuSettings({ opacity: 0.5 }).opacity).toBe(0.5);
    expect(parseDanmakuSettings({ opacity: 9 }).opacity).toBe(1);
    expect(parseDanmakuSettings({ opacity: Number.NaN }).opacity).toBe(DEFAULT_DANMAKU_SETTINGS.opacity);
  });

  it('合法值原样保留，方便跨版本读取', () => {
    const parsed = parseDanmakuSettings({
      enabled: false,
      opacity: 0.35,
      fontSize: 'large',
      speed: 'fast',
      area: 'half',
      align: 'bottom',
      count: 500,
      density: 'dense',
      sceneMode: 'wild',
    });
    expect(parsed).toEqual({
      enabled: false,
      opacity: 0.35,
      fontSize: 'large',
      speed: 'fast',
      area: 'half',
      align: 'bottom',
      count: 500,
      density: 'dense',
      sceneMode: 'wild',
    });
  });
});

describe('弹幕设置映射', () => {
  it('字号、速度、区域、密度都有完整档位', () => {
    expect(Object.keys(DANMAKU_FONT_PX)).toEqual(['small', 'medium', 'large']);
    expect(Object.keys(DANMAKU_SPEED_PX)).toEqual(['slow', 'normal', 'fast']);
    expect(Object.keys(DANMAKU_AREA_RATIO)).toEqual(['quarter', 'half', 'threeQuarter', 'full']);
    expect(Object.keys(DANMAKU_DENSITY_GAP_MS)).toEqual(['sparse', 'normal', 'dense']);
  });

  it('数值按档位递增或递减，默认全屏、标准速度', () => {
    expect(DANMAKU_FONT_PX.small).toBeLessThan(DANMAKU_FONT_PX.large);
    expect(DANMAKU_SPEED_PX.slow).toBeLessThan(DANMAKU_SPEED_PX.fast);
    expect(DANMAKU_AREA_RATIO.quarter).toBeLessThan(DANMAKU_AREA_RATIO.full);
    expect(DANMAKU_DENSITY_GAP_MS.dense).toBeLessThan(DANMAKU_DENSITY_GAP_MS.sparse);
    expect(DEFAULT_DANMAKU_SETTINGS.area).toBe('full');
    expect(DEFAULT_DANMAKU_SETTINGS.align).toBe('center');
    expect(DEFAULT_DANMAKU_SETTINGS.count).toBe(300);
    expect(DEFAULT_DANMAKU_SETTINGS.speed).toBe('normal');
  });

  it('同屏条数只接受面板里的档位，旧数据回落 300', () => {
    expect(DANMAKU_COUNT_OPTIONS).toEqual([100, 200, 300, 500]);
    expect(parseDanmakuSettings({ count: 200 }).count).toBe(200);
    expect(parseDanmakuSettings({ count: 999 }).count).toBe(300);
    expect(parseDanmakuSettings({ count: 'many' }).count).toBe(300);
  });

  it('位置只接受 top/center/bottom', () => {
    expect(parseDanmakuSettings({ align: 'bottom' }).align).toBe('bottom');
    expect(parseDanmakuSettings({ align: 'left' }).align).toBe('center');
  });
});
