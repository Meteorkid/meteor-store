const LOCALES = new Set(['zh', 'en']);

/** 判断当前地址是否为只展示应用本体的全屏体验页。 */
export function isFullscreenExperiencePath(pathname: string): boolean {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[0] && LOCALES.has(segments[0])) segments.shift();

  // 电视端只要影院本体：粒子、彩蛋、站内搜索都不该出现。
  // `/tv` 是桌面版，`/tv-lite` 是旧内核电视专用版，两者都算全屏体验。
  if (segments[0] === 'tv' || segments[0] === 'tv-lite') return segments.length === 1;

  if (segments[0] === 'play') {
    return segments.length === 2 && (segments[1] === 'lantern-vale' || segments[1] === 'meteor-kart-gp');
  }
  if (segments[0] !== 'apps') return false;

  const isExMemory = segments.length === 2 && segments[1] === 'ex-memory';
  const isTrial = segments.length === 3 && segments[2] === 'trial';
  return isExMemory || isTrial;
}
