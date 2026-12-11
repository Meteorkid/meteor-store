import { describe, expect, it } from 'vitest';
import { laneReadyInMs, pickFreeLane, planDanmakuLanes, scrollTravelMs } from '@/lib/danmaku-layout';

describe('弹幕轨道规划', () => {
  it('全屏时按字号切出足够轨道，并让开顶部导航与底部控制栏', () => {
    const plan = planDanmakuLanes({ viewportHeight: 900, areaRatio: 1, fontSize: 24 });
    expect(plan.top).toBe(84);
    expect(plan.bottom).toBe(802);
    expect(plan.areaHeight).toBe(718);
    expect(plan.laneHeight).toBe(37);
    expect(plan.laneCount).toBe(19);
  });

  it('1/4 屏的轨道数少于全屏，但不会退化成一条', () => {
    const full = planDanmakuLanes({ viewportHeight: 900, areaRatio: 1, fontSize: 24 });
    const quarter = planDanmakuLanes({ viewportHeight: 900, areaRatio: 0.25, fontSize: 24 });
    expect(quarter.laneCount).toBeLessThan(full.laneCount);
    expect(quarter.laneCount).toBeGreaterThanOrEqual(4);
    expect(quarter.areaHeight).toBe(179.5);
  });

  it('手机矮屏仍保留最小轨道数', () => {
    const plan = planDanmakuLanes({
      viewportHeight: 640,
      areaRatio: 0.25,
      fontSize: 18,
      topInset: 64,
      bottomInset: 82,
      minLanes: 4,
    });
    expect(plan.laneCount).toBe(4);
    expect(plan.laneHeight).toBe(28);
  });

  it('弹幕场用 1.18 倍行高时能塞下 25 条以上轨道', () => {
    const plan = planDanmakuLanes({
      viewportHeight: 900,
      areaRatio: 1,
      fontSize: 24,
      topInset: 56,
      bottomInset: 78,
      minLanes: 8,
      maxLanes: 44,
      laneHeightRatio: 1.18,
    });
    expect(plan.laneHeight).toBe(28);
    expect(plan.laneCount).toBeGreaterThanOrEqual(25);
  });

  it('字号越大轨道越少，避免大字叠在一起', () => {
    const small = planDanmakuLanes({ viewportHeight: 900, areaRatio: 1, fontSize: 18 });
    const large = planDanmakuLanes({ viewportHeight: 900, areaRatio: 1, fontSize: 30 });
    expect(small.laneCount).toBeGreaterThan(large.laneCount);
  });
});

describe('空闲轨道选择', () => {
  it('只从已经空出来的轨道里挑', () => {
    expect(pickFreeLane([0, 200, 0, 300], 100, () => 0)).toBe(0);
    expect(pickFreeLane([0, 200, 0, 300], 100, () => 0.99)).toBe(2);
  });

  it('全部占用时返回 -1，调用方跳过这一拍', () => {
    expect(pickFreeLane([200, 300], 100)).toBe(-1);
  });

  it('边界时间视为已空闲', () => {
    expect(pickFreeLane([100], 100, () => 0)).toBe(0);
  });
});

describe('飞行时长', () => {
  it('屏幕越宽或文字越长，飞得越久', () => {
    expect(scrollTravelMs(1440, 300, 148)).toBeGreaterThan(scrollTravelMs(390, 300, 148));
    expect(scrollTravelMs(1440, 600, 148)).toBeGreaterThan(scrollTravelMs(1440, 300, 148));
  });

  it('速度越快，时长越短', () => {
    expect(scrollTravelMs(1440, 300, 210)).toBeLessThan(scrollTravelMs(1440, 300, 96));
  });

  it('轨道要等前一条尾巴加安全间隔离开右边缘', () => {
    expect(laneReadyInMs(300, 56, 148)).toBe(2405);
  });

  it('负间隔允许新弹幕压住前一条尾巴，用于满屏叠字', () => {
    expect(laneReadyInMs(300, -102, 148)).toBe(1338);
    expect(laneReadyInMs(300, -300, 148)).toBe(0);
  });
});
