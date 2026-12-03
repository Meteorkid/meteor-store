import { existsSync } from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { products, localizeProduct } from '@/data/products';
import { getProductCoverSource, productCoverSources } from '@/data/product-cover-sources';
import ProductVisual from '@/components/ProductVisual';

vi.mock('next-intl', () => ({
  useTranslations: () => (_key: string, values?: { name: string; description: string }) =>
    `${values?.name} 原型操作动画：${values?.description}`,
}));

describe('产品封面真实素材契约', () => {
  it('未登记独立动画的两款产品直接使用产品封面', () => {
    const staticProducts = products.filter((product) => !productCoverSources[product.id]);
    expect(staticProducts.map((product) => product.id).sort()).toEqual(['maclike', 'selection-translator']);
    for (const product of staticProducts) {
      expect(getProductCoverSource(product.id, product.media?.cover)).toEqual({ poster: product.media?.cover });
    }
  });

  it.each(products)('$id 服务端保留封面，不提前下载短片', (product) => {
    const source = getProductCoverSource(product.id, product.media?.cover);
    for (const file of [source.poster, source.video].filter((p): p is string => Boolean(p))) {
      expect(file).toMatch(/^\/products\/[^/]+\/[^/]+\.(webp|mp4)$/);
      expect(existsSync(path.join(process.cwd(), 'public', file))).toBe(true);
    }
    const html = renderToStaticMarkup(<ProductVisual product={localizeProduct(product, 'zh')} />);
    expect(html).toContain(`data-product-cover="${product.id}"`);
    expect(html).toContain('原型操作动画');
    expect(html).toContain(`src="${source.poster}"`);
    expect(html).toContain('data-cover-frame="poster"');
    expect(html).not.toMatch(/<(video|canvas|svg)\b/);
    expect(html).not.toContain('demo.mp4');
    expect(html).not.toContain('CONCEPT');
    expect(html).not.toContain('Agents, together.');
  });

  it('首屏尚未进入视口时不挂载播放器', () => {
    const html = renderToStaticMarkup(<ProductVisual product={localizeProduct(products.find((p) => p.id === 'xisland')!, 'zh')} />);
    expect(html).toContain('data-active="false"');
    expect(html).toContain('data-cover-frame="poster"');
  });
});
