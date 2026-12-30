import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { runHandFrames } from '../hand-frames';

describe('摄像头首帧、取消和重新打开', () => {
  let callbacks: Map<number, FrameRequestCallback>;
  beforeEach(() => {
    vi.useFakeTimers();
    callbacks = new Map();
    let next = 0;
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callbacks.set(++next, callback);
      return next;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => callbacks.delete(id));
  });
  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function nextFrame(now = 0) {
    const [id, callback] = [...callbacks][0];
    callbacks.delete(id);
    callback(now);
  }

  function createTracker(send = vi.fn(async () => {})) {
    const track = new EventTarget();
    const stream = { getVideoTracks: () => [track] } as unknown as MediaStream;
    const video = { readyState: 2, currentTime: 0 } as HTMLVideoElement;
    const events = { onReady: vi.fn(), onResult: vi.fn(), onFailure: vi.fn() };
    let report!: (result: number) => void;
    const stop = runHandFrames<number>(video, stream, {
      onResults: listener => { report = listener; }, send,
    }, events);
    return { ...events, track, video, report, send, stop };
  }

  it('未收到第一帧时不报就绪，持续无图像会停止等待', () => {
    const tracker = createTracker();
    Object.assign(tracker.video, { readyState: 1 });
    nextFrame();
    expect(tracker.send).not.toHaveBeenCalled();
    vi.advanceTimersByTime(15_001);
    expect(tracker.onFailure).toHaveBeenCalledWith('video');
    expect(tracker.onReady).not.toHaveBeenCalled();
    expect(callbacks.size).toBe(0);
  });

  it('有效结果只触发一次就绪，轨道中断立即结束', async () => {
    const tracker = createTracker();
    nextFrame();
    expect(tracker.onReady).not.toHaveBeenCalled();
    tracker.report(1);
    tracker.report(2);
    await Promise.resolve();
    expect(tracker.onReady).toHaveBeenCalledOnce();
    tracker.track.dispatchEvent(new Event('ended'));
    tracker.report(3);
    expect(tracker.onFailure).toHaveBeenCalledExactlyOnceWith('video');
    expect(tracker.onResult).toHaveBeenCalledTimes(2);
    expect(callbacks.size).toBe(0);
  });

  it.each([true, false])('旧推理返回时不会干扰新会话（失败=%s）', async fail => {
    const old = Promise.withResolvers<void>();
    const first = createTracker(vi.fn(() => old.promise));
    nextFrame();
    first.stop();
    const second = createTracker();
    if (fail) old.reject(new Error('stale'));
    else old.resolve();
    await Promise.resolve();
    first.report(1);
    expect(first.onReady).not.toHaveBeenCalled();
    expect(first.onFailure).not.toHaveBeenCalled();
    expect(second.onFailure).not.toHaveBeenCalled();
    expect(callbacks.size).toBe(1);
    second.stop();
  });

  it('send 不返回时只发一帧并给出模型错误', () => {
    const t = createTracker(vi.fn(() => new Promise<void>(() => {})));
    nextFrame();
    vi.advanceTimersByTime(30_000);
    expect(t.onFailure).toHaveBeenCalledExactlyOnceWith('model');
    expect(t.send).toHaveBeenCalledOnce();
    expect(callbacks.size).toBe(0);
  });
});
