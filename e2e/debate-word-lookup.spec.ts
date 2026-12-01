import { expect, test } from '@playwright/test';

const PAGE = '/zh/study/debate/2014-civil-violence';
const endpoint = '**/api/debate/word-lookup';
const result = (word: string, meaning = '测试用辩论语境释义') => ({
  entry: { word, lemma: word, partOfSpeech: 'noun', meaningZh: meaning, usageZh: '此处仅为辩论查词界面回归测试内容。' },
  source: 'ai',
  saveToken: 'mock.receipt',
  sourceKey: 'a'.repeat(64),
});

test('点击辩论英文单词显示语境释义，Escape 关闭并回到原词', async ({ page }) => {
  await page.route(endpoint, route => route.fulfill({ json: result(route.request().postDataJSON().word) }));
  await page.goto(PAGE);
  const word = page.locator('[data-lookup-word="sanction"]').first();
  await word.click();
  const panel = page.getByRole('dialog');
  await expect(panel.getByRole('heading', { name: 'sanction', exact: true })).toBeVisible();
  await expect(panel.getByText('AI 语境释义', { exact: true })).toBeVisible();
  await expect(panel.getByText('测试用辩论语境释义')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await expect(word).toBeFocused();
});

test('方向键在英文段落内移词，Enter 查询当前词', async ({ page }) => {
  await page.route(endpoint, route => route.fulfill({ json: result(route.request().postDataJSON().word) }));
  await page.goto(PAGE);
  const first = page.locator('[data-lookup-word="thank"]').first();
  await first.focus();
  await page.keyboard.press('ArrowRight');
  const second = page.locator('[data-lookup-word="you"]').first();
  await expect(second).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'you', exact: true })).toBeVisible();
});

test('拖选复制英文不发起查词', async ({ page }) => {
  let requests = 0;
  await page.route(endpoint, async route => { requests += 1; await route.fulfill({ json: result('thank') }); });
  await page.goto(PAGE);
  const paragraph = page.locator('[data-word-sentence="segment-0"]').first();
  await paragraph.scrollIntoViewIfNeeded();
  const box = (await paragraph.boundingBox())!;
  await page.mouse.move(box.x + 2, box.y + 14);
  await page.mouse.down();
  await page.mouse.move(box.x + Math.min(box.width - 4, 280), box.y + 14, { steps: 15 });
  await page.mouse.up();
  expect(await page.evaluate(() => window.getSelection()?.toString().length ?? 0)).toBeGreaterThan(5);
  expect(requests).toBe(0);
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('320px 底部查词面板不溢出', async ({ page }) => {
  await page.route(endpoint, route => route.fulfill({ json: result(route.request().postDataJSON().word) }));
  await page.setViewportSize({ width: 320, height: 812 });
  await page.goto(PAGE);
  await page.locator('[data-lookup-word="sanction"]').first().click();
  const panel = page.getByRole('dialog');
  await expect(panel.getByText('测试用辩论语境释义')).toBeVisible();
  const box = (await panel.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(320);
  expect(box.y + box.height).toBeLessThanOrEqual(812);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
});
