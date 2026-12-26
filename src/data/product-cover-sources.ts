import { productDisplayOrderIds } from './product-order';

export interface ProductCoverSource {
  poster: string;
  video?: string;
}

/** 这里只登记 16:10 短片。完整演示独立加载，浏览目录时不下载。 */
export const productCoverSources: Record<string, ProductCoverSource> = Object.fromEntries(
  productDisplayOrderIds.map(id => [id, {
    poster: `/products/${id}/showcase.webp`,
    video: `/products/${id}/showcase.mp4`,
  }]),
);

export function getProductCoverSource(id: string, fallbackPoster?: string): ProductCoverSource {
  return productCoverSources[id] ?? { poster: fallbackPoster ?? `/products/${id}/cover.webp` };
}
