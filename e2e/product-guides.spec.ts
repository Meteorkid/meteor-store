import { expect, test } from '@playwright/test';
import { getProductGuide } from '../src/data/product-guides';

test('产品目录可以直接跳转新作品，四款作品仍只出现一次', async ({ page }) => {
  await page.goto('/zh/products');
  const group = page.locator('#open-projects');
  await page.locator('a[href="#open-projects"]').click();
  await expect(group.getByRole('heading', { name: '独立游戏与微信工具' })).toBeInViewport();
  await expect(group.locator('[data-product-card]')).toHaveCount(4);
  await expect(page.locator('[data-product-card]')).toHaveCount(19);
});

test('影片章节可定位，灯箱支持键盘，关闭回到原按钮', async ({ page }) => {
  await page.goto('/zh/products/selection-translator');
  await page.getByRole('link', { name: '看演示' }).click();
  const demo = page.locator('#demo');
  const label = '打开生词本';
  const chapter = getProductGuide('selection-translator', 'zh').chapters.find(([, title]) => title === label);
  if (!chapter) throw new Error(`未找到章节「${label}」`);
  const button = demo.getByRole('button', { name: label });
  const player = demo.locator('video');
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => player.evaluate((video: HTMLVideoElement) => video.currentTime))
    .toBeCloseTo(chapter[0], 0);
  const first = demo.locator('button[aria-haspopup="dialog"]').first();
  await first.click();
  await expect(player.evaluate((video: HTMLVideoElement) => video.paused)).resolves.toBe(true);
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('img')).toHaveAttribute('alt', /OCR/);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(first).toBeFocused();
  await page.locator('#how-to summary').click();
  await expect(page.locator('#how-to details p')).toBeVisible();
});

test('桥接工具在本页切换示意图，不进入登录、下单或外部应用', async ({ page }) => {
  await page.goto('/en/products/wechat-bridge');
  await expect(page.locator('#pricing')).toHaveCount(0);
  const action = page.locator('#demo').getByRole('button', { name: /Use Antigravity/ });
  await action.click();
  await expect(action).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#demo img')).toHaveAttribute('alt', /Antigravity/);
  await expect(page).toHaveURL(/\/en\/products\/wechat-bridge$/);
});

for (const id of ['meteor-kart-gp', 'lantern-vale']) {
  test(`${id} 新窗口启动、暂停、返回产品页`, async ({ page, isMobile }) => {
    await page.goto(`/zh/products/${id}`);
    const opening = page.waitForEvent('popup');
    await page.getByRole('link', { name: /开始游戏/ }).first().click();
    const game = await opening;
    const errors: string[] = [];
    game.on('pageerror', error => errors.push(error.message));
    await expect(game.locator('canvas')).toBeVisible();
    expect(await game.evaluate(() => window.opener === null)).toBe(true);
    if (isMobile) {
      await game.setViewportSize({ width: 844, height: 390 });
      await game.locator('canvas').tap();
      const bounds = await game.locator('canvas').boundingBox();
      if (!bounds) throw new Error('找不到游戏画布');
      const buttons = game.locator('.pad button');
      await expect(buttons.first()).toBeVisible();
      for (const button of await buttons.all()) {
        const box = await button.boundingBox();
        if (!box) throw new Error('触控键不可见');
        expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
        expect(box.x + box.width <= bounds.x + 1 || box.x >= bounds.x + bounds.width - 1).toBe(true);
      }
    } else {
      await game.keyboard.press('Enter');
    }
    await game.getByRole('button', { name: '暂停并查看操作说明' }).click();
    const dialog = game.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: '继续游戏' }).click();
    await expect(dialog).not.toBeVisible();
    await game.keyboard.press('Escape');
    await dialog.getByRole('link', { name: '返回产品页' }).click();
    await expect(game).toHaveURL(page.url());
    expect(errors).toEqual([]);
    await game.close();
  });
}
