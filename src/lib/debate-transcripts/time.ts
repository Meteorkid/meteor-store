/**
 * 时间码工具：把 mm:ss 转成秒，并生成带起播时间的视频链接。
 *
 * 阅读器里的时间码只标段首，点击后回到 Bilibili 的同一秒，
 * 方便对照现场语气、停顿和观众反应。
 */

export function debateTimecodeToSeconds(time: string): number {
  return time
    .split(':')
    .map(part => Number.parseInt(part, 10))
    .reduce((total, part) => total * 60 + part, 0);
}

export function debateVideoAt(videoUrl: string, time: string): string {
  if (!/^\d{2}:\d{2}$/.test(time)) return videoUrl;
  const url = new URL(videoUrl);
  url.searchParams.set('t', String(debateTimecodeToSeconds(time)));
  return url.toString();
}
