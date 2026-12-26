import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const productPage = readFileSync(
  resolve(process.cwd(), 'src/app/[locale]/products/[id]/page.tsx'),
  'utf8',
);

describe('站内应用全屏体验入口', () => {
  it('产品页不再内嵌应用 iframe', () => {
    expect(productPage).not.toContain("import ProductAppTrial");
    expect(productPage).not.toContain('<ProductAppTrial');
  });
});
