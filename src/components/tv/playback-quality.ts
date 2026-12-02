export type QualityChoice = { index: number; label: string };

export function qualityChoices(levels: readonly {
  height: number;
  bitrate: number;
}[]): QualityChoice[] {
  const seen = new Set<string>();
  const variants = levels.flatMap(({ height, bitrate }, index) => {
    const resolution = Number.isFinite(height) && height > 0 ? height : 0;
    const bits = Number.isFinite(bitrate) && bitrate > 0 ? bitrate : 0;
    const key = `${resolution}:${bits}`;
    if ((!resolution && !bits) || seen.has(key)) return [];
    seen.add(key);
    return [{ index, resolution, bits }];
  });
  if (variants.length < 2) return [];
  return variants.map(({ index, resolution, bits }) => {
    const sameHeight = variants.some(other => other.index !== index && other.resolution === resolution);
    const rate = bits ? `${(bits / 1_000_000).toFixed(2)} Mbps` : '';
    const label = resolution ? `${resolution}p${sameHeight && rate ? ` · ${rate}` : ''}` : rate;
    return { index, label };
  });
}
