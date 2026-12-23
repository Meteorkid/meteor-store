import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import SoftwareLicenseList from '../SoftwareLicenseList';
import type { SoftwareLicenseCodeView } from '@/lib/software-licenses/types';

const codes: SoftwareLicenseCodeView[] = [
  { id: 'nook', sourceLicenseId: 'source', productId: 'xnook', productName: 'XNook', code: 'MS-NOOK', kind: 'monthly', expiresAt: '2026-11-26T10:00:00.000Z', status: 'active', createdAt: '2026-10-26T10:00:00.000Z' },
  { id: 'island', sourceLicenseId: 'source', productId: 'xisland', productName: 'XIsland', code: 'MS-ISLAND', kind: 'lifetime', expiresAt: null, status: 'revoked', createdAt: '2026-10-26T10:00:00.000Z' },
];

describe('按软件展示激活码', () => {
  it('同一订单展示两款软件、独立码、真实期限与撤销状态', () => {
    const html = renderToStaticMarkup(<SoftwareLicenseList licenses={codes} locale="zh" />);
    for (const text of ['XNook', 'XIsland', 'MS-NOOK', 'MS-ISLAND', '一个月激活码', '当前无有效授权期限', '已撤销', '2026', 'UTC+8']) expect(html).toContain(text);
    expect(html).not.toContain('永久有效');
  });

  it('英文展示与HTML转义不会把产品字段作为markup', () => {
    const html = renderToStaticMarkup(<SoftwareLicenseList licenses={[{ ...codes[0], productName: '<script>bad</script>', status: 'expired' }]} locale="en" />);
    expect(html).toContain('1-month activation code');
    expect(html).toContain('Expired');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
  });

  it('展示 7 天与 14 天体验激活码标签', () => {
    const trialCodes: SoftwareLicenseCodeView[] = [
      { ...codes[0], id: 't7', kind: 'trial_7d' },
      { ...codes[0], id: 't14', kind: 'trial_14d' },
    ];
    const zh = renderToStaticMarkup(<SoftwareLicenseList licenses={trialCodes} locale="zh" />);
    expect(zh).toContain('7 天体验激活码');
    expect(zh).toContain('14 天体验激活码');
    const en = renderToStaticMarkup(<SoftwareLicenseList licenses={trialCodes} locale="en" />);
    expect(en).toContain('7-day trial activation code');
    expect(en).toContain('14-day trial activation code');
  });
});
