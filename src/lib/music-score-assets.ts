/**
 * 音乐专区曲谱静态资产（PNG 谱面、PDF、MusicXML、MIDI）的公共地址解析。
 *
 * - 生产优先读 NEXT_PUBLIC_MUSIC_SCORES_BASE（便于日后切换自定义 CDN 域名，只需改环境变量）；
 * - 未显式配置时从 R2_PUBLIC_BASE 派生 `${R2_PUBLIC_BASE}/music-scores`；
 * - 本地开发与无 R2 环境的 CI 回落为同源 `/music-scores`。
 */
export function resolveMusicScoresBaseUrl(
  musicScoresBase?: string | null,
  r2PublicBase?: string | null,
): string {
  const explicit = musicScoresBase?.trim().replace(/\/+$/, '');
  if (explicit) return explicit;
  const r2 = r2PublicBase?.trim().replace(/\/+$/, '');
  if (r2) return `${r2}/music-scores`;
  return '/music-scores';
}

export function getMusicScoresBaseUrl(): string {
  return resolveMusicScoresBaseUrl(
    process.env.NEXT_PUBLIC_MUSIC_SCORES_BASE,
    process.env.R2_PUBLIC_BASE,
  );
}

export function musicScoreAssetUrl(filename: string, assetBase = '/music-scores'): string {
  const cleanBase = assetBase.trim().replace(/\/+$/, '') || '/music-scores';
  const cleanFile = filename.replace(/^\/+/, '');
  return `${cleanBase}/${cleanFile}`;
}
