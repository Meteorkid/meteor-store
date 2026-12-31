import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { waitForHandModel } from '../mediapipe';

describe('手势首屏的慢网处理', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  function setup() {
    const init = Promise.withResolvers<void>();
    const controller = new AbortController();
    const model = { initialize: () => init.promise, close: vi.fn(async () => {}) };
    const work = waitForHandModel(model, controller.signal);
    return { model, init, controller, work };
  }

  it('完整模型并行下载时首个文件 108 秒到达，151 秒完成仍可就绪', async () => {
    const { init, model, work } = setup();
    vi.advanceTimersByTime(151_000);
    init.resolve();
    await expect(work).resolves.toBe(model);
    expect(model.close).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('持续无响应时三分钟后退出，迟到的实例也要释放', async () => {
    const { init, work, model } = setup();
    vi.advanceTimersByTime(180_000);
    await expect(work).rejects.toThrow('timed out');
    expect(model.close).not.toHaveBeenCalled();
    init.resolve();
    await Promise.resolve();
    expect(model.close).toHaveBeenCalledOnce();
  });

  it('手动取消立即退出等待，模型在完成初始化后只释放一次', async () => {
    const { init, controller, work, model } = setup();
    controller.abort();
    await expect(work).rejects.toMatchObject({ name: 'AbortError' });
    expect(model.close).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
    init.resolve();
    await Promise.resolve();
    expect(model.close).toHaveBeenCalledOnce();
  });

  it('真实错误直接返回，不等三分钟', async () => {
    const { init, work, model } = setup();
    init.reject(new Error('network unavailable'));
    await expect(work).rejects.toThrow('network unavailable');
    expect(model.close).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });
});
