/** 新制作的原型操作短片；不复用旧 demo.mp4 或截图平移动画。 */
const motionProductIds = [
  'xisland', 'xnook', 'statux', 'claude-phone-control', 'cursor-source-analyzer',
  'omnicrawl', 'skeleton-anatomy', 'tollow', 'chakra-visualizer', 'webgl-fluid-sim',
  'ex-memory', 'ui-design-system', 'duocast',
] as const;

export interface ProductCoverSource {
  poster: string;
  video?: string;
}

export const productCoverSources: Record<string, ProductCoverSource> = {
  ...Object.fromEntries(
    motionProductIds.map((id) => [id, {
      poster: `/products/${id}/cover-motion.webp`,
      video: `/products/${id}/cover-motion.mp4`,
    }]),
  ),
  // Cursor 的 cover-motion 海报平均亮度极低、亮像素仅 1%，卡片上几乎是黑块；
  // 改用仓库已有的架构总览截图作海报（真实界面），短片仍播 cover-motion。
  'cursor-source-analyzer': {
    poster: '/products/cursor-source-analyzer/reference-overview.webp',
    video: '/products/cursor-source-analyzer/cover-motion.mp4',
  },
};

export function getProductCoverSource(id: string, fallbackPoster?: string): ProductCoverSource {
  return productCoverSources[id] ?? { poster: fallbackPoster ?? `/products/${id}/cover.webp` };
}
