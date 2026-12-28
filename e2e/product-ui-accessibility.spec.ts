import { expect, test, type Page } from '@playwright/test';
import { products } from '../src/data/products';
import { getProductGuide } from '../src/data/product-guides';
import { GUEST_THEME_KEY, THEME_COOKIE } from '../src/lib/appearance';

// 公开页面交互验收只允许 GET；统计、遥测和业务写入均不发送。
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => route.request().method() === 'GET' ? route.continue() : route.abort());
  await page.route('**/api/auth/me', route => route.fulfill({ json: { user: null } }));
});

test('产品目录的每张卡片都是完整的点击区域，封面四周保留内边距', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/zh/products', { waitUntil: 'domcontentloaded' });
  const covers = page.locator('main [data-product-cover]');
  await expect(covers).toHaveCount(products.length);
  const broken = await covers.evaluateAll(elements => elements.filter(cover => {
    const card = cover.closest('a');
    if (!card || card.getClientRects().length !== 1) return true;
    const outer = card.getBoundingClientRect();
    const inner = cover.getBoundingClientRect();
    return inner.left <= outer.left || inner.right >= outer.right ||
      inner.top <= outer.top || inner.bottom >= outer.bottom;
  }).map(cover => cover.getAttribute('data-product-cover')));
  expect(broken).toEqual([]);
});

test('弹幕经过产品索引和卡片时仍能点击定位、打开详情', async ({ page, baseURL }) => {
  await page.context().addCookies([{ name: THEME_COOKIE, value: 'danmaku', url: baseURL! }]);
  await page.addInitScript(key => localStorage.setItem(key, 'danmaku'), GUEST_THEME_KEY);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/zh/products', { waitUntil: 'domcontentloaded' });
  // 固定一条真实弹幕的命中范围，避免随机的轨道和速度导致测试偶尔漏掉重叠。
  const line = '[data-scene][data-paused] > button:first-of-type';
  await page.addStyleTag({ content: `${line} { inset: 0 !important; width: 100%; height: 100%; animation: none !important; transform: none !important; }` });
  await expect(page.locator(line)).toBeVisible();
  await page.locator('[data-product-link="xnook"]').click({ timeout: 5000 });
  await expect(page).toHaveURL(/\/zh\/products#xnook$/);
  await page.locator('[data-product-cover="xnook"]').click({ timeout: 5000 });
  await expect(page).toHaveURL(/\/zh\/products\/xnook$/);
});

async function openProduct(page: Page) {
  const identity = page.waitForResponse(response => response.url().endsWith('/api/auth/me'));
  await page.goto('/en/products/xnook');
  await identity;
}

test('图片灯箱支持Space、焦点环绕、背景隔离和搜索交接', async ({ page }) => {
  await openProduct(page);
  const trigger = page.getByRole('button', { name: /^Zoom in:/ }).last();
  await trigger.scrollIntoViewIfNeeded();
  await trigger.focus();
  await page.evaluate(() => { document.body.style.overflow = 'clip'; });
  await page.keyboard.press('Space');
  const dialog = page.getByRole('dialog');
  const close = dialog.getByRole('button', { name: 'Close', exact: true });
  const previous = dialog.getByRole('button', { name: 'Previous image' });
  const next = dialog.getByRole('button', { name: 'Next image' });
  await expect(close).toBeFocused();
  for (const target of [previous, next, close]) {
    await page.keyboard.press('Tab');
    await expect(target).toBeFocused();
  }
  for (const target of [next, previous, close]) {
    await page.keyboard.press('Shift+Tab');
    await expect(target).toBeFocused();
  }
  await trigger.evaluate(element => element.focus());
  await expect(trigger).not.toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('clip');

  await page.keyboard.press('Enter');
  await expect(close).toBeFocused();
  await page.keyboard.press('ControlOrMeta+k');
  await expect(page.getByRole('dialog')).toHaveCount(1);
  await expect(page.getByRole('dialog', { name: 'Site-wide search' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('hidden');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).toBe('clip');
});

test('Floatlight 只加载一个匹配屏幕的片源，切换章节不重复下载桌面版', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const requested = new Set<string>();
  page.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith('/products/webgl-fluid-sim/walkthrough-') && /\.(mp4|webm)$/.test(path)) {
      requested.add(path);
    }
  });
  await page.goto('/zh/products/webgl-fluid-sim');
  const demo = page.locator('#demo');
  const video = demo.locator('video');
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => [v.videoWidth, v.videoHeight]))
    .toEqual(isMobile ? [1280, 720] : [1600, 900]);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  const [start, title] = getProductGuide('webgl-fluid-sim', 'zh').chapters.at(-1)!;
  const last = demo.getByRole('button', { name: title });
  await last.click();
  await expect(last).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => video.evaluate(
    (v: HTMLVideoElement, time) => !v.paused && !v.seeking && v.currentTime > time, start,
  )).toBeTruthy();
  expect([...requested]).toEqual([await video.evaluate((v: HTMLVideoElement) => new URL(v.currentSrc).pathname)]);
});

test('Floatlight 两种手机片源失败时继续播放通用片源', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const rejected = new Set<string>();
  await page.route(/\/products\/webgl-fluid-sim\/[^/]+-mobile(?:-hevc)?\.mp4(?:\?|$)/, route => {
    rejected.add(route.request().url());
    return route.fulfill({ status: 404 });
  });
  await page.goto('/zh/products/webgl-fluid-sim');
  const video = page.locator('#demo video');
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.videoWidth)).toBe(1600);
  expect(rejected.size).toBeGreaterThan(0);
  await page.locator('#demo button[aria-pressed]').first().click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
});

test('Floatlight 全部片源失败后能重试', async ({ page }) => {
  const movies = /\/products\/webgl-fluid-sim\/walkthrough-[^/]+\.(mp4|webm)(?:\?|$)/;
  await page.route(movies, route => route.fulfill({ status: 404 }));
  // 先让浏览器尝试完服务端输出的片源，再允许 React 接管，覆盖快速 404 的时序。
  const scripts = Promise.withResolvers<void>();
  await page.route(/\/_next\/static\/.*\.js(?:\?|$)/, async route => {
    await scripts.promise;
    await route.continue();
  });
  try {
    await page.goto('/zh/products/webgl-fluid-sim', { waitUntil: 'commit' });
    await page.waitForFunction(() => {
      const video = document.querySelector<HTMLVideoElement>('#demo video');
      return video?.currentSrc && video.networkState === video.NETWORK_NO_SOURCE;
    });
  } finally {
    scripts.resolve();
  }
  const demo = page.locator('#demo');
  const retry = demo.getByRole('button', { name: '重新加载影片' });
  await expect(retry).toBeVisible();
  await page.unroute(movies);
  await retry.click();
  await expect.poll(() => demo.locator('video').evaluate((v: HTMLVideoElement) => v.readyState)).toBeGreaterThan(0);
  await expect(retry).toHaveCount(0);
});

test('减少动画时内联演示保留控制条并等待用户播放', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openProduct(page);
  const video = page.locator('#demo video');
  await expect(video).toBeVisible();
  expect(await video.evaluate((element: HTMLVideoElement) => ({ autoplay: element.autoplay, paused: element.paused, controls: element.controls })))
    .toEqual({ autoplay: false, paused: true, controls: true });
  await expect(page.locator('[data-product-cover] video')).toHaveCount(0);
  await expect(page.locator('#demo dialog')).toHaveCount(0);
});

for (const locale of ['en', 'zh']) {
  test(`${locale} 旧在线体验链接转到产品目录，可从产品页打开全屏应用`, async ({ page }) => {
    const response = await page.request.get(`/${locale}/playground`, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(new URL(response.headers().location, response.url()).pathname).toBe(`/${locale}/products`);
    await page.goto(`/${locale}/playground`);
    await expect(page).toHaveURL(new RegExp(`/${locale}/products$`));
    await page.locator('main a[href$="/products/tollow"]:visible').first().click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/products/tollow$`));
    const experience = page.locator(`main a[href="/${locale}/apps/tollow/trial"]`).first();
    await expect(experience).toBeVisible();
    await expect(experience).toHaveAttribute('target', '_blank');
  });
}
