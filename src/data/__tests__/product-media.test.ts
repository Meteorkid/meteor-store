import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { products } from '../products';

/**
 * 产品页媒体契约。
 *
 * 2026-11 之前 `public/products/<id>/demo.mp4` 是 GIF 转出来的：360–480px、
 * 5–8fps、20–65KB。页面上糊成一团，而且**没有任何测试拦得住**——数据里只写了
 * 一个路径，路径存在就算过。这里把「画质」折成几条可断言的下限，
 * 至少让下一次误替换在 CI 里当场失败。
 */

const publicPath = (url: string) => resolve(process.cwd(), 'public', url.replace(/^\//, ''));

const withMedia = products.filter((product) => product.media);

it('SelectWrite 使用当前品牌，并保留既有下载入口', () => {
  const product = products.find(item => item.id === 'selection-translator');
  expect(product?.name).toEqual({ zh: 'SelectWrite', en: 'SelectWrite' });
  expect(product?.github).toBe('https://github.com/Meteorkid/SelectWrite');
  expect(product?.downloads?.[0]).toMatchObject({
    id: 'macos-arm64',
    url: expect.stringMatching(/^https:\/\/github\.com\/Meteorkid\/SelectWrite\/releases\/download\/v[\d.]+\/SelectWrite-[\d.]+\.zip$/),
  });
});

describe('产品页媒体', () => {
  it('每款产品有独立的方形 WebP 图标', async () => {
    for (const product of products) {
      const logo = `/products/${product.id}/logo.webp`;
      expect(product.logo).toBe(logo);
      const image = await sharp(publicPath(logo)).metadata();
      expect(image.format).toBe('webp');
      expect(image.width).toBe(192);
      expect(image.height).toBe(192);
    }
  });

  it('每款产品都有封面，且至少有宣传片或一张界面实景', () => {
    expect(withMedia.length).toBe(products.length);
    for (const product of withMedia) {
      expect(existsSync(publicPath(product.media!.cover)), `${product.id} 缺封面`).toBe(true);
      expect(product.media!.screenshots.length, product.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('演示片同时提供 MP4、WebM 与海报帧', async () => {
    for (const product of withMedia) {
      const media = product.media!;
      if (!media.demo) continue;
      expect(media.demo.endsWith('.mp4'), `${product.id} 的 demo 必须是 mp4`).toBe(true);
      expect(existsSync(publicPath(media.demo)), `${product.id} 缺 demo.mp4`).toBe(true);
      expect(media.demoWebm, `${product.id} 缺 WebM 备用源`).toBeTruthy();
      expect(existsSync(publicPath(media.demoWebm!)), `${product.id} 的 WebM 不存在`).toBe(true);
      expect(media.demoPoster, `${product.id} 缺海报帧`).toBeTruthy();
      expect(existsSync(publicPath(media.demoPoster!)), `${product.id} 的海报帧不存在`).toBe(true);
      // 旧资源仍留在仓库，单查文件存在无法识别回退或混用两个版本。
      expect(media.demo, product.id).not.toMatch(/\/demo-v[23]\.mp4$/);
      if (media.demo.includes('/walkthrough-')) {
        const recording = media.demo.replace(/\.mp4$/, '');
        expect(media.demoWebm).toBe(`${recording}.webm`);
        expect(media.demoPoster).toBe(`${recording}.webp`);
        const poster = await sharp(publicPath(media.demoPoster!)).metadata();
        expect(poster).toMatchObject({ format: 'webp', width: 1600, height: 900 });
      }
    }
  });

  it('Floatlight 手机片源和原片同版，体积小于原片一半', () => {
    const { demo, mobileSources } = products.find(item => item.id === 'webgl-fluid-sim')!.media!;
    expect(mobileSources).toHaveLength(2);
    const base = demo!.replace(/\.mp4$/, '');
    const original = statSync(publicPath(demo!)).size;
    expect(mobileSources!.map(s => s.src)).toEqual([`${base}-mobile-hevc.mp4`, `${base}-mobile.mp4`]);
    for (const { src } of mobileSources!) {
      const bytes = statSync(publicPath(src)).size;
      expect(bytes).toBeGreaterThan(500 * 1024);
      expect(bytes).toBeLessThan(original / 2);
    }
  });

  it('演示片不再是 GIF 转码的低清文件', () => {
    for (const product of withMedia) {
      const media = product.media!;
      if (!media.demo) continue;
      const bytes = statSync(publicPath(media.demo)).size;
      // 500KB 这条线是给「别再把 40KB 的 GIF 转码塞回来」留的余量。
      expect(bytes, `${product.id} 的 demo.mp4 只有 ${(bytes / 1024).toFixed(0)}KB，疑似 GIF 转码`)
        .toBeGreaterThan(500 * 1024);
    }
  });

  it('截图文件存在，且双语 alt 都不为空', () => {
    for (const product of withMedia) {
      for (const shot of product.media!.screenshots) {
        expect(existsSync(publicPath(shot.src)), `${product.id} 缺 ${shot.src}`).toBe(true);
        expect(statSync(publicPath(shot.src)).size).toBeGreaterThan(8 * 1024);
        expect(shot.alt.zh.trim().length).toBeGreaterThan(4);
        expect(shot.alt.en.trim().length).toBeGreaterThan(4);
      }
    }
  });

  it('不同产品不复用同一个演示片', () => {
    const demos = withMedia.map((product) => product.media!.demo).filter(Boolean);
    expect(new Set(demos).size).toBe(demos.length);
  });
});
