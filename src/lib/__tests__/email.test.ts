import { describe, it, expect, vi, beforeEach } from 'vitest';
import {
  isEmailDeliveryConfigured,
  sendEmailVerification,
  sendNewsletterUnsubscribeConfirmation,
  sendOrderConfirmation,
  sendCreemRefundQuote,
  sendPasswordReset,
  sendStudentVerification,
} from '../email';

// Mock Resend
const mockSend = vi.fn();
vi.mock('resend', () => {
  return {
    Resend: class MockResend {
      emails = { send: mockSend };
    },
  };
});

// Mock products — 返回双语结构，与 src/data/products.ts 保持一致
vi.mock('../products', () => ({
  findPurchasable: vi.fn((id: string) => {
    const products: Record<string, { name: { zh: string; en: string } }> = {
      'omnicrawl': { name: { zh: 'OmniCrawl', en: 'OmniCrawl' } },
      'ex-memory': { name: { zh: 'ExMemory', en: 'ExMemory' } },
      'meteor-pass': { name: { zh: 'Meteor Pass', en: 'Meteor Pass' } },
    };
    return products[id] || null;
  }),
}));

// escapeHtml 是 email.ts 的内部函数，这里单独测试其逻辑
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

describe('escapeHtml', () => {
  it('escapes ampersand', () => {
    expect(escapeHtml('a & b')).toBe('a &amp; b');
  });

  it('escapes less-than', () => {
    expect(escapeHtml('a < b')).toBe('a &lt; b');
  });

  it('escapes greater-than', () => {
    expect(escapeHtml('a > b')).toBe('a &gt; b');
  });

  it('escapes double quotes', () => {
    expect(escapeHtml('say "hello"')).toBe('say &quot;hello&quot;');
  });

  it('escapes single quotes', () => {
    expect(escapeHtml("it's")).toBe('it&#39;s');
  });

  it('escapes all special characters together', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    );
  });

  it('returns empty string for empty input', () => {
    expect(escapeHtml('')).toBe('');
  });

  it('does not modify safe strings', () => {
    expect(escapeHtml('Hello World 123')).toBe('Hello World 123');
  });
});

describe('sendOrderConfirmation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = 'test-key';
    process.env.RESEND_FROM_EMAIL = 'test@example.com';
    process.env.RESEND_REPLY_TO_EMAIL = 'support@example.com';
    process.env.NEXT_PUBLIC_SITE_URL = 'https://imagentx.top/';
  });

  it('should send email with correct content', async () => {
    mockSend.mockResolvedValue({ error: null });

    await sendOrderConfirmation({
      email: 'buyer@test.com',
      orderId: 'order-123',
      productId: 'omnicrawl',
      planName: 'Pro',
      amount: 199,
    });

    expect(mockSend).toHaveBeenCalledOnce();
    const call = mockSend.mock.calls[0][0];
    expect(call.from).toBe('Meteor Store <test@example.com>');
    expect(call.replyTo).toBe('support@example.com');
    expect(call.to).toBe('buyer@test.com');
    expect(call.subject).toContain('OmniCrawl');
    expect(call.subject).toContain('Pro');
    expect(call.html).toContain('order-123');
    expect(call.html).toContain('¥199');
  });

  it('误购确认邮件列明原币实付、实际手续费和净退款，确认凭据只放在链接片段', async () => {
    mockSend.mockResolvedValue({ error: null });
    await sendCreemRefundQuote({
      email: 'buyer@example.invalid', token: 'test-review-fixture', quoteId: 'quote-fixture',
      orderId: 'order-fixture', productId: 'meteor-pass', currency: 'USD', paidMinor: 999, feeMinor: 79,
      refundMinor: 920, expiresAt: '2026-12-24T04:00:00.000Z',
    });
    const [message, options] = mockSend.mock.calls[0];
    expect(options).toEqual({ idempotencyKey: 'creem-refund-quote/quote-fixture' });
    expect(message.to).toBe('buyer@example.invalid');
    for (const value of ['USD 9.99', 'USD 0.79', 'USD 9.20', 'Meteor Pass', 'Opening this link does not approve']) {
      expect(message.html).toContain(value);
    }
    const link = new URL(message.html.match(/href="([^"]+)"/)[1]);
    expect(link.pathname).toBe('/en/refund/confirm');
    expect(link.search).toBe('');
    expect(link.hash).toBe('#token=test-review-fixture');
    expect(message.subject).not.toContain('test-review-fixture');
  });

  it('美元订单使用英文说明和按订单去重的发送键，只显示应用激活码', async () => {
    mockSend.mockResolvedValue({ error: null });
    await sendOrderConfirmation({
      email: 'buyer@example.test', orderId: 'usd-order', productId: 'meteor-pass', planName: 'Lifetime',
      amount: 11.99, currency: 'USD', licenseKey: 'not-an-app-code',
      softwareLicenses: [{ id: 'n', sourceLicenseId: 's', productId: 'xnook', productName: 'XNook', code: 'app-code', kind: 'lifetime', expiresAt: null, status: 'active', createdAt: '2026-10-26T10:00:00Z' }],
    });
    const [mail, options] = mockSend.mock.calls[0];
    expect(options).toEqual({ idempotencyKey: 'creem-order/usd-order' });
    for (const text of ['$11.99 USD', 'XNook activation code', 'app-code', '3 devices', '180 days', 'unbind a device', 'https://imagentx.top/en/account#software-licenses']) expect(mail.html).toContain(text);
    expect(mail.html).not.toMatch(/¥|[\u4e00-\u9fff]|not-an-app-code/);
  });

  it('Pass交付列出每款软件与期限，不把旧主授权码冒充客户端激活码', async () => {
    mockSend.mockResolvedValue({ error: null });
    await sendOrderConfirmation({ email: 'buyer@test.com', orderId: 'pass-order', productId: 'meteor-pass', planName: '年付', amount: 19, licenseKey: 'MC-OLD', softwareLicenses: [
      { id: 'n', sourceLicenseId: 'source', productId: 'xnook', productName: 'XNook', code: 'MS-NOOK', kind: 'annual', expiresAt: '2027-10-26T10:00:00Z', status: 'active', createdAt: '2026-10-26T10:00:00Z' },
      { id: 'i', sourceLicenseId: 'source', productId: 'xisland', productName: 'XIsland<script>', code: 'MS-ISLAND', kind: 'annual', expiresAt: '2027-10-26T10:00:00Z', status: 'active', createdAt: '2026-10-26T10:00:00Z' },
    ] });
    const html = mockSend.mock.calls[0][0].html;
    for (const text of ['XNook', 'XIsland&lt;script&gt;', 'MS-NOOK', 'MS-ISLAND', '一年激活码', '2027', '3 台设备', '解绑换机', 'https://imagentx.top/zh/account#software-licenses']) expect(html).toContain(text);
    expect(html).not.toContain('MC-OLD');
    expect(html).not.toContain('<script>');
  });

  it('should throw when Resend returns error', async () => {
    mockSend.mockResolvedValue({ error: { message: 'Rate limited' } });

    await expect(
      sendOrderConfirmation({
        email: 'buyer@test.com',
        orderId: 'order-456',
        productId: 'omnicrawl',
        planName: 'Starter',
        amount: 99,
      })
    ).rejects.toThrow('Email send failed: Rate limited');
  });

  it('should throw when send throws', async () => {
    mockSend.mockRejectedValue(new Error('Network error'));

    await expect(
      sendOrderConfirmation({
        email: 'buyer@test.com',
        orderId: 'order-789',
        productId: 'omnicrawl',
        planName: 'Pro',
        amount: 199,
      })
    ).rejects.toThrow('Network error');
  });

  it('should escape HTML in user content', async () => {
    mockSend.mockResolvedValue({ error: null });

    await sendOrderConfirmation({
      email: 'buyer@test.com',
      orderId: 'order-123',
      productId: 'omnicrawl',
      planName: 'Pro <b>Plan</b>',
      amount: 199,
    });

    const call = mockSend.mock.calls[0][0];
    expect(call.html).toContain('Pro &lt;b&gt;Plan&lt;/b&gt;');
  });
});

describe('sendEmailVerification', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = 'test-key';
    process.env.RESEND_FROM_EMAIL = 'test@example.com';
    process.env.RESEND_REPLY_TO_EMAIL = 'support@example.com';
    process.env.NEXT_PUBLIC_SITE_URL = 'https://imagentx.top/';
  });

  it('发送中文验证邮件，token 只出现在 URL fragment', async () => {
    mockSend.mockResolvedValue({ error: null });

    await sendEmailVerification({
      email: 'user@example.com',
      token: 'signed.token/value',
      locale: 'zh',
    });

    const call = mockSend.mock.calls[0][0];
    expect(call.replyTo).toBe('support@example.com');
    expect(call.subject).toContain('验证邮箱');
    expect(call.html).toContain(
      'https://imagentx.top/zh/verify-email#token=signed.token%2Fvalue',
    );
    expect(call.html).not.toContain('?token=');
  });

  it('验证邮件中的所选期限跟随片段传递，不把验证凭据放进查询参数', async () => {
    mockSend.mockResolvedValue({ error: null });
    await sendEmailVerification({
      email: 'user@example.com', token: 'signed.test', locale: 'en', checkout: '/pricing?currency=CNY#pass-annual',
    });
    const html = mockSend.mock.calls[0][0].html;
    expect(html).toContain('/en/verify-email#token=signed.test&amp;next=%2Fpricing%3Fcurrency%3DCNY%23pass-annual');
    expect(html).not.toContain('?token=');
  });

  it('已有 API key 时允许复用默认发件地址', () => {
    delete process.env.RESEND_FROM_EMAIL;

    expect(isEmailDeliveryConfigured()).toBe(true);
  });
});

describe('sendPasswordReset', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = 'test-key';
    process.env.RESEND_FROM_EMAIL = 'test@example.com';
    process.env.RESEND_REPLY_TO_EMAIL = 'support@example.com';
    process.env.NEXT_PUBLIC_SITE_URL = 'https://www.imagentx.top/';
  });

  it('重置 token 只出现在 URL fragment 并携带 Reply-To', async () => {
    mockSend.mockResolvedValue({ error: null });

    await sendPasswordReset({
      email: 'user@example.com',
      token: 'signed.token/value',
      locale: 'zh',
    });

    const call = mockSend.mock.calls[0][0];
    expect(call.replyTo).toBe('support@example.com');
    expect(call.subject).toContain('重置密码');
    expect(call.html).toContain(
      'https://www.imagentx.top/zh/reset-password#token=signed.token%2Fvalue',
    );
    expect(call.html).not.toContain('?token=');
  });
});

describe('sendNewsletterUnsubscribeConfirmation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = 'test-key';
    process.env.RESEND_FROM_EMAIL = 'test@example.com';
    process.env.RESEND_REPLY_TO_EMAIL = 'support@example.com';
    process.env.NEXT_PUBLIC_SITE_URL = 'https://www.imagentx.top/';
  });

  it('退订 token 只出现在 URL fragment 并携带 Reply-To', async () => {
    mockSend.mockResolvedValue({ error: null });

    await sendNewsletterUnsubscribeConfirmation({
      email: 'user@example.com',
      token: 'signed.token/value',
      locale: 'zh',
    });

    const call = mockSend.mock.calls[0][0];
    expect(call.replyTo).toBe('support@example.com');
    expect(call.subject).toContain('确认退订');
    expect(call.html).toContain(
      'https://www.imagentx.top/zh/newsletter/unsubscribe#token=signed.token%2Fvalue',
    );
    expect(call.html).not.toContain('?token=');
  });
});

describe('sendStudentVerification', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = 'test-key';
    process.env.RESEND_FROM_EMAIL = 'test@example.com';
    process.env.RESEND_REPLY_TO_EMAIL = 'support@example.com';
    process.env.NEXT_PUBLIC_SITE_URL = 'https://www.imagentx.top/';
  });

  it('学生验证 token 只出现在 URL fragment 并携带 Reply-To', async () => {
    mockSend.mockResolvedValue({ error: null });

    await sendStudentVerification({
      email: 'student@mit.edu',
      token: 'signed.token/value',
      locale: 'zh',
    });

    const call = mockSend.mock.calls[0][0];
    expect(call.replyTo).toBe('support@example.com');
    expect(call.subject).toContain('学生身份');
    expect(call.html).toContain(
      'https://www.imagentx.top/zh/student#token=signed.token%2Fvalue',
    );
    expect(call.html).not.toContain('?token=');
  });
});
