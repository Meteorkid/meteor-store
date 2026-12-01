import { describe, expect, it } from 'vitest';
import {
  emptyTvWatchData,
  filterTvHistory,
  mergeTvWatchData,
  normalizeTvWatchData,
  serializeTvWatchData,
  type TvWatchData,
} from '../watch-state';

const T0 = 1_700_000_000_000;
const hour = 60 * 60 * 1000;

function state(patch: Partial<TvWatchData> = {}): TvWatchData {
  return { ...emptyTvWatchData(), ...patch };
}

describe('Meteor TV 跨端观看状态', () => {
  it('首次同步时把本地历史与进度合并到空服务端', () => {
    const local = state({
      history: { metropolis: { lastWatchedAt: T0, finished: false } },
      progress: { metropolis: { current: 1200, duration: 5400, updatedAt: T0 } },
    });
    const merged = mergeTvWatchData(local, emptyTvWatchData(), T0 + hour);
    expect(merged.history.metropolis).toEqual({ lastWatchedAt: T0, finished: false });
    expect(merged.progress.metropolis?.current).toBe(1200);
  });

  it('同一部片取更晚的观看记录，时间相同时“已看完”优先', () => {
    const older = state({ history: { metropolis: { lastWatchedAt: T0, finished: true } } });
    const newer = state({ history: { metropolis: { lastWatchedAt: T0 + hour, finished: false } } });
    expect(mergeTvWatchData(older, newer, T0 + 2 * hour).history.metropolis).toEqual({
      lastWatchedAt: T0 + hour,
      finished: false,
    });

    const tie = state({ history: { metropolis: { lastWatchedAt: T0, finished: false } } });
    expect(mergeTvWatchData(older, tie, T0 + 2 * hour).history.metropolis?.finished).toBe(true);
  });

  it('清空历史只过滤历史，不碰另一台设备的播放进度', () => {
    const old = state({
      history: { metropolis: { lastWatchedAt: T0, finished: true } },
      progress: { metropolis: { current: 5000, duration: 5400, updatedAt: T0 } },
    });
    const cleared = state({ historyClearedAt: T0 + hour });
    const merged = mergeTvWatchData(old, cleared, T0 + 2 * hour);
    expect(merged.history).toEqual({});
    expect(merged.progress.metropolis?.current).toBe(5000);
    expect(merged.historyClearedAt).toBe(T0 + hour);
  });

  it('清空后重新播放的片能重新进入历史', () => {
    const old = state({ history: { metropolis: { lastWatchedAt: T0, finished: false } } });
    const cleared = state({ historyClearedAt: T0 + hour });
    const replayed = state({
      history: { metropolis: { lastWatchedAt: T0 + 2 * hour, finished: false } },
      progress: { metropolis: { current: 100, duration: 5400, updatedAt: T0 + 2 * hour } },
    });
    const merged = mergeTvWatchData(mergeTvWatchData(old, cleared, T0 + 2 * hour), replayed, T0 + 3 * hour);
    expect(merged.history.metropolis?.lastWatchedAt).toBe(T0 + 2 * hour);
  });

  it('单条移除不会被离线设备手里的旧记录带回来，但移除后的重看会保留', () => {
    const old = state({ history: { metropolis: { lastWatchedAt: T0, finished: false } } });
    const removed = state({ historyRemoved: { metropolis: T0 + hour } });
    expect(mergeTvWatchData(old, removed, T0 + 2 * hour).history).toEqual({});

    const replayed = state({
      history: { metropolis: { lastWatchedAt: T0 + 2 * hour, finished: false } },
      progress: { metropolis: { current: 200, duration: 5400, updatedAt: T0 + 2 * hour } },
    });
    expect(mergeTvWatchData(removed, replayed, T0 + 3 * hour).history.metropolis?.lastWatchedAt).toBe(T0 + 2 * hour);
  });

  it('进度按 updatedAt 取最新，历史清空不影响它', () => {
    const a = state({ progress: { metropolis: { current: 100, duration: 5400, updatedAt: T0 } } });
    const b = state({ progress: { metropolis: { current: 900, duration: 5400, updatedAt: T0 + hour } } });
    expect(mergeTvWatchData(a, b, T0 + 2 * hour).progress.metropolis?.current).toBe(900);
    expect(mergeTvWatchData(b, a, T0 + 2 * hour).progress.metropolis?.current).toBe(900);
  });

  it('非法字段、未来时间戳和超长 id 在合并前被清洗', () => {
    const dirty = normalizeTvWatchData({
      history: {
        metropolis: { lastWatchedAt: T0, finished: true },
        '../bad': { lastWatchedAt: T0, finished: true },
        future: { lastWatchedAt: T0 + 10 * 24 * hour, finished: true },
        broken: { lastWatchedAt: 'yesterday', finished: true },
      },
      progress: {
        metropolis: { current: 6000, duration: 5400, updatedAt: T0 },
      },
      historyRemoved: { metropolis: T0 + hour, '../bad': T0 + hour },
    }, T0 + hour);
    expect(Object.keys(dirty.history)).toEqual(['metropolis']);
    expect(dirty.progress.metropolis?.current).toBe(5400);
    expect(Object.keys(dirty.historyRemoved)).toEqual(['metropolis']);
  });

  it('本地读取时先套墓碑，离线也不会重新显示已移除的片', () => {
    expect(filterTvHistory(
      { a: { lastWatchedAt: T0 + hour, finished: false }, b: { lastWatchedAt: T0, finished: true } },
      T0,
      { a: T0 + 2 * hour },
    )).toEqual({});
  });

  it('序列化只包含同步数据，不包含 updatedAt', () => {
    const serialized = serializeTvWatchData(state({ history: { a: { lastWatchedAt: T0, finished: false } } }));
    expect(serialized).not.toContain('updatedAt');
    expect(JSON.parse(serialized).history.a.lastWatchedAt).toBe(T0);
  });
});
