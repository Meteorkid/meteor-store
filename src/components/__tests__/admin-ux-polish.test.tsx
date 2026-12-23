import { renderToStaticMarkup } from 'react-dom/server';
import type { AnchorHTMLAttributes } from 'react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next-intl', () => ({
  useLocale: () => 'zh',
  useTranslations: () => (key: string) => key,
}));
vi.mock('next/navigation', () => ({
  usePathname: () => '/zh/admin/posts',
}));
vi.mock('@/i18n/navigation', () => ({
  Link: ({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a {...props} href={href} />
  ),
}));

import AdminNav from '../AdminNav';
import FeedbackManager from '../FeedbackManager';
import CommerceManager from '../CommerceManager';

describe('后台滚动与跳转体验', () => {
  it('桌面侧边导航支持独立纵向滚动，避免低屏高度裁掉下方分组', () => {
    const html = renderToStaticMarkup(<AdminNav />);
    expect(html).toContain('max-h-[calc(100dvh-7rem)]');
    expect(html).toContain('overflow-y-auto');
    expect(html).toContain('overscroll-contain');
    expect(html).toContain('aria-current="page"');
  });

  it('反馈管理支持按初始状态筛选并保留各状态计数', () => {
    const items = [
      { id: 'f1', email: null, type: 'bug', content: '待处理内容', status: 'pending', resolverId: null, resolvedAt: null, createdAt: '2026-12-20T00:00:00Z' },
      { id: 'f2', email: null, type: 'feature', content: '已处理内容', status: 'resolved', resolverId: null, resolvedAt: null, createdAt: '2026-12-19T00:00:00Z' },
    ];
    const html = renderToStaticMarkup(<FeedbackManager initialFeedback={items} initialStatus="pending" />);
    expect(html).toContain('待处理内容');
    expect(html).not.toContain('已处理内容');
    expect(html).toContain('role="tablist"');
  });

  it('订单与授权之间支持双向锚点跳转', () => {
    const order = {
      id: 'ORD-1',
      productId: 'xnook',
      planName: 'Lifetime',
      email: 'u@example.invalid',
      amountCny: 9.9,
      paymentMethod: 'alipay',
      status: 'paid',
      deliveryStatus: 'emailed',
      alipayTradeNo: 'T1',
      paidAt: null,
      createdAt: '2026-12-20T00:00:00Z',
    };
    const license = {
      id: 'LIC-1',
      orderId: 'ORD-1',
      productId: 'xnook',
      planName: 'Lifetime',
      email: 'u@example.invalid',
      key: 'MC-123',
      status: 'active',
      createdAt: '2026-12-20T00:00:00Z',
    };
    const html = renderToStaticMarkup(<CommerceManager initialOrders={[order]} initialLicenses={[license]} />);
    expect(html).toContain('id="orders"');
    expect(html).toContain('id="licenses"');
    expect(html).toContain('href="#license-order-ORD-1"');
    expect(html).toContain('href="#order-ORD-1"');
  });
});
