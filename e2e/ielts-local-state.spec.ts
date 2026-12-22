import { expect, test } from '@playwright/test';

const lesson = '/zh/study/ielts/listening/test-01-part-1';
const draft = 'ielts:listening-draft:test-01-part-1';
const lines = 'ielts:listening-marks:test-01-part-1';
const rate = 'ielts:listening-rate';
const slug = 'task2-opinion-university-education';

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('恢复听力草稿、收藏和语速，整篇与错题重练互不覆盖', async ({ page }) => {
  await page.goto(lesson);
  const first = page.locator('[data-listening-q="1"] input');
  const speed = page.getByRole('combobox', { name: '语速' });
  await expect(first).toBeVisible();
  await page.evaluate(({ draft, lines, rate }) => {
    localStorage.setItem(draft, JSON.stringify({ 1: 'original' }));
    localStorage.setItem(draft + ':q2', JSON.stringify({ 1: 'outside', 2: 'retry' }));
    localStorage.setItem(lines, '[2,2,-1,9999]');
    localStorage.setItem(rate, '0.75');
  }, { draft, lines, rate });
  await page.reload();
  await expect(first).toHaveValue('original');
  await expect(page.locator('[data-draft-restored]')).toBeVisible();
  await expect(speed).toHaveValue('0.75');
  await speed.selectOption('1.25');
  await first.fill('edited');
  await page.getByRole('button', { name: '显示原文 / Show' }).click();
  await page.locator('[data-marked-lines-filter]').click();
  await expect(page.locator('[data-line-mark]')).toHaveCount(1);
  await page.locator('[data-line-mark]').click();
  await expect(page.locator('[data-marked-lines-filter]')).toHaveCount(0);
  await expect(page.locator('#sentence-1')).toBeVisible();

  await page.goto(lesson + '?q=2');
  await expect(page.locator('[data-listening-q="2"] input')).toHaveValue('retry');
  await expect(speed).toHaveValue('1.25');
  await page.getByRole('button', { name: '清空作答' }).click();
  expect(await page.evaluate(key => localStorage.getItem(key), draft + ':q2')).toBeNull();
  await page.goto(lesson);
  await expect(first).toHaveValue('edited');
  await page.getByRole('button', { name: '提交并查看解析 / Submit', exact: true }).click();
  await expect(page.getByRole('button', { name: '再做一遍 / Try again' })).toBeVisible();
  await expect(first).toHaveValue('edited');
  expect(await page.evaluate(key => localStorage.getItem(key), draft)).toBeNull();
});

test('同篇错题重练时切换作答范围，恢复对应草稿并重置交卷状态', async ({ page }) => {
  await page.addInitScript(key => localStorage.setItem(key, '{"2":"saved retry"}'), draft + ':q2');
  await page.goto(lesson + '?q=1,2');
  await page.locator('[data-listening-q="1"] input').fill('Krause');
  await page.getByRole('button', { name: '提交并查看解析 / Submit', exact: true }).click();
  await page.getByRole('link', { name: '只重练错题 / Retry wrong' }).click();
  await expect(page).toHaveURL(/\?q=2$/);
  const second = page.locator('[data-listening-q="2"] input');
  await expect(second).toBeEditable();
  await expect(second).toHaveValue('saved retry');
  await expect(page.locator('[data-draft-restored]')).toBeVisible();
});

test('存储不可用时仍能作答、修改语速和标记原文', async ({ page }) => {
  await page.addInitScript(() => {
    for (const method of ['getItem', 'setItem', 'removeItem'] as const) {
      const original = Storage.prototype[method];
      Object.defineProperty(Storage.prototype, method, { value(key: string, ...args: string[]) {
        if (key.startsWith('ielts:')) throw new DOMException('Storage disabled', 'SecurityError');
        return Reflect.apply(original, this, [key, ...args]);
      } });
    }
  });
  await page.goto(lesson);
  const first = page.locator('[data-listening-q="1"] input');
  const speed = page.getByRole('combobox', { name: '语速' });
  await expect(speed).toHaveValue('1');
  await first.fill('Krause');
  await speed.selectOption('0.9');
  await page.getByRole('button', { name: '显示原文 / Show' }).click();
  await page.locator('[data-line-mark]').first().click();
  await expect(page.locator('[data-marked-lines-filter]')).toContainText('(1)');
  await expect(first).toHaveValue('Krause');
  await expect(speed).toHaveValue('0.9');
  await expect(page.locator('[data-draft-restored]')).toHaveCount(0);
  await page.getByRole('button', { name: '提交并查看解析 / Submit', exact: true }).click();
  await page.getByRole('link', { name: '只重练错题 / Retry wrong' }).click();
  await expect(page.locator('[data-listening-q="2"] input')).toBeEditable();
  await expect(speed).toHaveValue('0.9');
  await page.getByRole('button', { name: '显示原文 / Show' }).click();
  await expect(page.locator('[data-marked-lines-filter]')).toContainText('(1)');
});

test('写作只看标记时，目录和步进器从第一处可见标记开始', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(key => localStorage.setItem(key, '[10,6,6,-1,9999]'), 'ielts:marked:' + slug);
  await page.goto('/zh/study/ielts/' + slug);
  await expect(page.locator('[data-marked="true"]')).toHaveCount(2);
  await page.locator('[data-ielts-toolbar] button[aria-haspopup="dialog"]').click();
  await page.getByRole('switch', { name: /只看标记句对/ }).click();
  await page.keyboard.press('Escape');
  const stepper = page.locator('[data-stepper-scope="marked"]');
  await expect(stepper).toContainText('1 / 2');
  await stepper.getByRole('button', { name: '段落目录' }).click();
  await expect(page.getByRole('dialog').locator('li button').first()).toHaveAttribute('aria-current', 'true');
  await page.keyboard.press('Escape');
  await stepper.getByRole('button', { name: '下一句对' }).click();
  await expect(page.locator('[data-sentence-index="10"]')).toHaveAttribute('data-flash', 'true');
  await page.getByRole('button', { name: /取消标记/ }).first().click();
  await expect(stepper).toContainText('1 / 1');
  await page.getByRole('button', { name: /取消标记/ }).click();
  await expect(stepper).toHaveCount(0);
  await page.getByRole('button', { name: '显示全部句对' }).click();
  await expect(page.locator('[data-stepper-scope="all"]')).toBeVisible();
});
