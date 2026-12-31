import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/constants', async importOriginal => ({
  ...await importOriginal<typeof import('@/lib/constants')>(), SHOW_PRICING: true,
}));

import { searchEntries } from '../search-index';
import { prepareReleaseBody } from '@/data/product-changelog';

describe('商城方案与历史版本入口', () => {
  it.each([
    ['效率包', '/pricing#bundle'], ['Mac 桌面效率包', '/pricing#bundle'],
    ['Mac Desktop Efficiency Bundle', '/pricing#bundle'], ['Meteor Pass', '/pricing#pass'],
  ])('%s 精确搜索优先于帮助', (text, dest) => {
    for (const lang of ['zh', 'en'] as const) expect(searchEntries(text, lang)[0]?.href).toBe(dest);
  });

  it('XNook 校验文件必须属于当前官方版本，只修正正文里的相对链接', () => {
    const relative = '[下载校验文件](SHA256SUMS-1.6.6.txt)';
    const releases = 'https://github.com/Meteorkid/XNook/releases';
    const tag = releases + '/tag/v1.6.6';
    expect(prepareReleaseBody(relative, tag)).toBe('[下载校验文件](' + releases + '/download/v1.6.6/SHA256SUMS-1.6.6.txt)');
    expect(prepareReleaseBody(relative, releases + '/tag/v2.0.1')).toBe(relative);
    expect(prepareReleaseBody(relative, 'https://example.invalid/tag/v1.6.6')).toBe(relative);
    const code = '~~~\n' + relative + '\n~~~';
    expect(prepareReleaseBody(code, tag)).toBe(code);
  });
});
