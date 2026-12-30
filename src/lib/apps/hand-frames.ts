type HandDetector<T> = {
  onResults(listener: (results: T) => void): void;
  send(input: { image: HTMLVideoElement }): Promise<void>;
};

type FrameOptions<T> = {
  interval?: number;
  onReady: () => void;
  onResult: (value: T) => void;
  onFailure: (source: 'video' | 'model') => void;
};

// 每个实例只管理一轮推理。重试后旧 Promise 不能关闭新摄像头，也不能多启动一条帧循环。
export function runHandFrames<T>(video: HTMLVideoElement, stream: MediaStream, model: HandDetector<T>, options: FrameOptions<T>) {
  let active = true;
  let ready = false;
  let lastTime = -1;
  let lastSent = -Infinity;
  let frame: number | undefined;
  let deadline: ReturnType<typeof setTimeout>;
  const tracks = stream.getVideoTracks();

  function stop() {
    if (!active) return;
    active = false;
    clearTimeout(deadline);
    if (frame !== undefined) cancelAnimationFrame(frame);
    for (const track of tracks) track.removeEventListener('ended', lostVideo);
  }
  function fail(reason: 'video' | 'model') {
    if (!active) return;
    stop();
    options.onFailure(reason);
  }
  function lostVideo() {
    fail('video');
  }
  function armTimeout() {
    clearTimeout(deadline);
    deadline = setTimeout(() => fail(video.readyState < 2 || lastTime < 0 ? 'video' : 'model'), 15_000);
  }
  async function pump(now: number) {
    if (!active) return;
    if (video.readyState >= 2 && video.currentTime !== lastTime && now - lastSent >= (options.interval ?? 0)) {
      lastTime = video.currentTime;
      lastSent = now;
      try {
        await model.send({ image: video });
      } catch {
        fail('model');
        return;
      }
    }
    if (active) frame = requestAnimationFrame(pump);
  }

  model.onResults(value => {
    if (!active) return;
    options.onResult(value);
    if (!ready) {
      ready = true;
      options.onReady();
    }
    armTimeout();
  });
  for (const track of tracks) track.addEventListener('ended', lostVideo);
  // 覆盖首次没有有效视频帧、send 卡住和模型没有回调三种情况。
  armTimeout();
  if (!tracks.length || tracks.every(track => track.readyState === 'ended')) queueMicrotask(lostVideo);
  else frame = requestAnimationFrame(pump);
  return stop;
}
