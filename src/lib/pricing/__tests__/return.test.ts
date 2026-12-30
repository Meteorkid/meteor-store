import { expect, it } from 'vitest';
import { buildLoginHref, normalizeLoginReturn } from '@/lib/login-return';
import { checkoutChoice, checkoutFromPath, checkoutPath, verificationLoginPath } from '../return';

const plans = [
  ['mac-desktop-bundle', 'lifetime', '/pricing#bundle-lifetime'],
  ['mac-desktop-bundle', 'annual', '/pricing#bundle-annual'],
  ['meteor-pass', 'monthly', '/pricing#pass-monthly'],
  ['meteor-pass', 'annual', '/pricing#pass-annual'],
  ['meteor-pass', 'lifetime', '/pricing#pass-lifetime'],
  ['xnook', 'lifetime', '/products/xnook#pricing'],
  ['xisland', 'lifetime', '/products/xisland#pricing'],
];

it.each(plans)('%s %s 登录、验邮后回原方案，英文 CNY 不落入美元区', (product, plan, path) => {
  const choice = checkoutChoice(product, plan)!;
  for (const locale of ['zh', 'en']) {
    const expected = locale === 'zh' ? path : path.replace('#', '?currency=CNY#');
    expect(checkoutPath(choice, locale)).toBe(expected);
    expect(checkoutFromPath(expected)).toEqual(choice);
    expect(buildLoginHref(expected)).toBe(`/login?next=${encodeURIComponent(expected)}`);
    expect(verificationLoginPath(expected, false)).toBe(buildLoginHref(expected));
    expect(verificationLoginPath(expected, true)).toBe(`/login?verified=1&next=${encodeURIComponent(expected)}`);
  }
});

it.each(['/pricing#pass-free', '/pricing#bundle-monthly', '/pricing?price=1#bundle-annual',
  '/pricing?currency=USD#pass-lifetime', '/pricing#pass-annual\n', '//example.invalid', '/pricing#pass-annual?auto=1',
])('拒绝无效方案或附加参数 %s', value => {
  expect(checkoutFromPath(value)).toBeUndefined();
  expect(normalizeLoginReturn(value)).toBe('/');
  expect(verificationLoginPath(value, false)).toBe('/login');
  expect(verificationLoginPath(value, true)).toBe('/login?verified=1');
});
