import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

const game = readFileSync(resolve('public/game-assets/meteor-kart-gp/game.js'), 'utf8');

// 只跑本仓库的赛道与物理逻辑。固定道具和碰撞随机序列，避免实时时钟影响名次断言。
function runRace(seed: number) {
  const canvas = { clientWidth: 900, clientHeight: 562, getContext() { return {}; }, addEventListener() {} };
  return runInNewContext(`
    let entropy = ${seed};
    Math.random = () => (entropy = entropy * 16807 % 2147483647) / 2147483647;
    ${game}
    ({
      state,
      place: player().place,
      order: [...karts].sort((a,b) => a.place - b.place).map(k => k.finished || Infinity),
    })
  `, {
    document: { getElementById: () => canvas },
    window: { dispatchEvent() {} },
    location: { search: '?shot=end' },
    URLSearchParams, Event, devicePixelRatio: 1, performance: { now: () => 0 },
    requestAnimationFrame() {}, addEventListener() {}, setTimeout() {},
  }, { timeout: 8000 }) as { state: string; place: number; order: number[] };
}

describe('Meteor Kart GP 完赛', () => {
  it('低速急弯后电脑车手仍能完成三圈', () => {
    expect(runRace(229).state).toBe('finished');
  }, 10000);

  it('先完赛的对手按照首次越线用时排序，不能强制让演示车手获胜', () => {
    const { state, place, order } = runRace(233);
    expect(state).toBe('finished');
    expect(place).toBeGreaterThan(1);
    expect(order).toHaveLength(8);
    expect(order).toEqual([...order].sort((a,b) => a-b));
    expect(Number.isFinite(order[place - 1])).toBe(true);
  }, 10000);
});
