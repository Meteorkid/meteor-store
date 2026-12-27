import { expect, test } from '@playwright/test';

import { productCoverSources } from '../src/data/product-cover-sources';

const ids = Object.keys(productCoverSources);

test.describe('原型操作动画封面', () => {
  test('全部新短片确实播放，离屏释放，播放结束可悬停重播', async ({ page }, testInfo) => {
    test.setTimeout(60000);
    const fullMovies: string[] = [];
    page.on('request', (request) => {
      const { pathname } = new URL(request.url());
      if (/^\/products\/[^/]+\/(?!showcase\.mp4$)[^/]+\.(mp4|webm|gif)$/.test(pathname)) {
        fullMovies.push(pathname);
      }
    });
    await page.goto('/zh/products');
    await expect(page.locator('[data-product-cover]')).toHaveCount(ids.length);
    expect(await page.locator('[data-motion-video]').count()).toBeLessThan(ids.length);
    for (const id of ids) {
      const cover = page.locator(`[data-product-cover="${id}"]`);
      await cover.scrollIntoViewIfNeeded();
      const video = cover.locator('[data-motion-video]');
      await expect(video).toHaveCount(1);
      await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0.1);
      await expect(video).toHaveAttribute('data-ready', 'true');
      const state = await video.evaluate((v: HTMLVideoElement) => ({ width: v.videoWidth, height: v.videoHeight, muted: v.muted, loop: v.loop }));
      expect(state).toEqual({ width: 1280, height: 800, muted: true, loop: false });
      await cover.screenshot({ path: testInfo.outputPath(`${id}.png`) });
    }
    const first = page.locator('[data-product-cover="xisland"]');
    await expect(first.locator('video')).toHaveCount(0);
    await first.scrollIntoViewIfNeeded();
    const video = first.locator('video');
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.ended), { timeout: 10000 }).toBe(true);
    await page.mouse.move(0, 0);
    await video.hover();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime < 2)).toBe(true);
    await page.locator('[data-product-cover="ui-design-system"]').scrollIntoViewIfNeeded();
    await expect(first.locator('video')).toHaveCount(0);
    expect(fullMovies).toEqual([]);
  });

  test('减少动态效果不加载短片，英文卡片仍正确跳转', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const movies: string[] = [];
    page.on('request', (r) => { if (r.url().includes('showcase.mp4')) movies.push(r.url()); });
    await page.goto('/en/products');
    const cover = page.locator('[data-product-cover="xisland"]');
    await cover.scrollIntoViewIfNeeded();
    await expect(cover).toHaveAttribute('data-active', 'false');
    await expect(page.locator('[data-motion-video]')).toHaveCount(0);
    await expect(cover).toHaveAttribute('aria-label', /XIsland product interaction animation/);
    await cover.click();
    await expect(page).toHaveURL(/\/en\/products\/xisland/);
    expect(movies).toEqual([]);
  });

  test('新短片加载失败仍可看到静态回退', async ({ page }) => {
    await page.route((url) => url.pathname === '/products/xisland/showcase.mp4', (route) => route.abort());
    await page.goto('/zh/products');
    const cover = page.locator('[data-product-cover="xisland"]');
    await cover.scrollIntoViewIfNeeded();
    await expect(cover.locator('video')).toHaveAttribute('data-failed', 'true');
    await expect(cover.locator('video')).toHaveCSS('display', 'none');
    await expect.poll(() => cover.locator('[data-cover-frame="poster"]').evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  });

  test('服务端输出全部回退图，不提前插入播放器', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(`${baseURL}/zh/products`);
    await expect(page.locator('[data-product-cover]')).toHaveCount(ids.length);
    await expect(page.locator('[data-motion-video]')).toHaveCount(0);
    for (const id of ids) {
      const cover = page.locator(`[data-product-cover="${id}"]`);
      await expect(cover).toHaveAttribute('aria-label', /原型操作动画/);
      const src = await cover.locator('[data-cover-frame="poster"]').getAttribute('src');
      expect(src).toContain(`/products/${id}/showcase.webp`);
      const response = await context.request.get(`${baseURL}${src}`);
      expect(response.ok()).toBe(true);
      expect(response.headers()['content-type']).toMatch(/^image\//);
    }
    await context.close();
  });
});

test('用户暂停后，滚出再回到产品首屏仍保持暂停与进度', async ({ page }) => {
  await page.goto('/zh/products/xisland');
  const video = page.locator('[data-product-cover="xisland"] video');
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(.2);
  await page.getByRole('button', { name: '暂停动效' }).click();
  const time = await video.evaluate((v: HTMLVideoElement) => v.currentTime);
  await page.locator('#how-to').scrollIntoViewIfNeeded();
  await expect(video).toHaveCount(0);
  await page.locator('h1').first().scrollIntoViewIfNeeded();
  await expect(video).toHaveAttribute('data-ready', 'true');
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused && !v.autoplay)).toBe(true);
  expect(await video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeCloseTo(time, 1);
  await page.getByRole('button', { name: '播放动效' }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(time + .1);
});
