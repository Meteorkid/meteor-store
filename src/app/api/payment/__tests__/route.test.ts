import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { NextRequest } from 'next/server';

vi.mock('@/lib/constants', () => ({
  SHOW_PRICING: true,
  ANNUAL_DISCOUNT: 0.8,
  getSiteUrl: () => 'https://www.imagentx.top',
}));

vi.mock('@/lib/rate-limit', () => ({
  getClientIp: () => '127.0.0.1',
  rateLimit: async () => ({ limited: false }),
}));

const inserted: Record<string, unknown>[] = [];
const priceRows: { key: string; value: unknown }[] = [];
vi.mock('@/lib/db', () => ({
  db: {
    select: () => ({
      from: () => ({
        where: () => ({ limit: async (count: number) => count > 1 ? priceRows : [] }),
      }),
    }),
    insert: () => ({
      values: async (value: Record<string, unknown>) => {
        inserted.push(value);
      },
    }),
    update: () => ({ set: () => ({ where: async () => ({ rowCount: 1 }) }) }),
  },
}));

const createDesktopOrder = vi.fn();
const alipayConfigured = vi.fn();
vi.mock('@/lib/alipay', () => ({
  createAlipayOrder: (...args: unknown[]) => createDesktopOrder(...args),
  createAlipayMobileOrder: vi.fn(),
  isAlipayConfigured: () => alipayConfigured(),
}));

const createWechat = vi.fn();
const wechatConfigured = vi.fn();
vi.mock('@/lib/wechat', () => ({
  createWechatOrder: (...args: unknown[]) => createWechat(...args),
  isWechatConfigured: () => wechatConfigured(),
}));

// 下单时会读会话回填 userId；测试按游客下单处理（真实 getSession 依赖请求上下文，测试里取不到）
const getSession = vi.fn();
vi.mock('@/lib/auth', () => ({ getSession: () => getSession() }));

vi.mock('@/lib/license', () => ({ createLicenseKey: vi.fn() }));
vi.mock('@/lib/email', () => ({ sendOrderConfirmation: vi.fn() }));

describe('创建支付订单', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    inserted.length = 0;
    priceRows.length = 0;
    alipayConfigured.mockReturnValue(true);
    createDesktopOrder.mockResolvedValue('https://openapi.alipay.com/pay');
    wechatConfigured.mockReturnValue(true);
    getSession.mockResolvedValue(null);
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'false');
  });
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    ['xisland', 'lifetime', 'wechat'], ['xnook', 'lifetime', 'alipay'],
    ['mac-desktop-bundle', 'annual', 'alipay'], ['meteor-pass', 'monthly', 'wechat'],
  ])('服务端按实时人民币报价创建 %s %s 的 %s 订单，拒绝过期报价', async (productName, planId, paymentMethod) => {
    const { POST } = await import('../route');
    priceRows.push({ key: `price:CNY:${productName}:${planId}`, value: {
      revision: crypto.randomUUID(), terms: { regular: 1500, sale: 1201 },
    } });
    const make = (expectedAmountMinor?: number) => new Request('https://www.imagentx.top/api/payment', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName, planId, planName: planId, email: 'buyer@example.com', paymentMethod, expectedAmountMinor }),
    }) as NextRequest;
    createWechat.mockResolvedValue({ codeUrl: 'weixin://wxpay/bizpayurl?pr=fixture' });
    expect((await POST(make(1))).status).toBe(409);
    expect((await POST(make())).status).toBe(409);
    expect(inserted).toHaveLength(0);
    expect((await POST(make(1201))).status).toBe(200);
    expect(inserted).toHaveLength(1);
    expect(inserted[0]).toMatchObject({ productId: productName, planId, paymentMethod, amountCny: 12.01 });
    if (paymentMethod === 'wechat') expect(createWechat).toHaveBeenCalledWith(expect.objectContaining({ amountCny: 12.01 }));
    else expect(createDesktopOrder).toHaveBeenCalledWith(expect.objectContaining({ amount: 12.01 }));
  });

  it('单独限免只拦截对应的付费下单，失效配置不可降级到默认价', async () => {
    const { POST } = await import('../route');
    const make = (productName: string) => new Request('https://www.imagentx.top/api/payment', { method: 'POST',
      body: JSON.stringify({ productName, planName: 'lifetime', planId: 'lifetime', paymentMethod: 'alipay', email: 'buyer@example.com' }) }) as NextRequest;
    priceRows.push({ key: 'price:CNY:xisland:lifetime', value: { revision: crypto.randomUUID(), terms: { regular: 1290, free: true } } });
    expect((await POST(make('xisland'))).status).toBe(409);
    expect((await POST(make('xnook'))).status).toBe(200);
    priceRows[0].value = { regular: 0 };
    expect((await POST(make('xisland'))).status).toBe(503);
    expect(inserted).toHaveLength(1);
  });
  it.each(['meteor-pass'])('启用软件授权后 %s 下单必须验证邮箱', async (productName) => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    const { POST } = await import('../route');
    const make = () => new Request('https://www.imagentx.top/api/payment', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName, planName: 'monthly', paymentMethod: 'alipay', email: 'buyer@example.com' }) }) as unknown as NextRequest;
    expect((await POST(make())).status).toBe(401);
    getSession.mockResolvedValue({ userId: 'user', email: 'buyer@example.com', emailVerified: false });
    expect((await POST(make())).status).toBe(401);
    expect(inserted).toHaveLength(0);
    expect(createDesktopOrder).not.toHaveBeenCalled();
    // 动态 import 整个支付路由 + 两次请求，满负载跑全量时会超过默认 5s
  }, 20_000);

  it('不能用自己的已验证账号给他人邮箱下单并继承其历史授权', async () => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    getSession.mockResolvedValue({ userId: 'user', email: 'attacker@example.com', emailVerified: true });
    const { POST } = await import('../route');
    const response = await POST(new Request('https://www.imagentx.top/api/payment', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName: 'meteor-pass', planName: 'monthly', paymentMethod: 'alipay', email: 'buyer@example.com' }) }) as unknown as NextRequest);
    expect(response.status).toBe(403);
    expect(inserted).toHaveLength(0);
    expect(createDesktopOrder).not.toHaveBeenCalled();
  });

  it('匹配的已验证邮箱可购买，大小写不影响身份匹配', async () => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    getSession.mockResolvedValue({ userId: 'user', email: 'Buyer@Example.com', emailVerified: true });
    const { POST } = await import('../route');
    const response = await POST(new Request('https://www.imagentx.top/api/payment', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName: 'meteor-pass', planName: 'monthly', paymentMethod: 'alipay', email: 'buyer@example.com' }) }) as unknown as NextRequest);
    expect(response.status).toBe(200);
    expect(inserted[0]).toMatchObject({ userId: 'user', email: 'buyer@example.com' });
  });

  it.each([
    ['xisland', 'lifetime'],
    ['xnook', 'lifetime'],
    ['mac-desktop-bundle', 'lifetime'],
    ['meteor-pass', 'lifetime'],
  ])('启用软件授权后永久买断 %s %s 允许游客凭邮箱直买', async (productName, planId) => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    getSession.mockResolvedValue(null);
    const { POST } = await import('../route');
    const response = await POST(new Request('https://www.imagentx.top/api/payment', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName, planId, planName: '买断', paymentMethod: 'alipay', email: 'Guest@Example.com' }) }) as unknown as NextRequest);
    expect(response.status).toBe(200);
    expect(inserted[0]).toMatchObject({ productId: productName, planId: 'lifetime', billingPeriod: 'lifetime', email: 'guest@example.com', userId: null });
  });

  it('已登录账号用其他邮箱买买断时不绑定自身 userId', async () => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    getSession.mockResolvedValue({ userId: 'alice', email: 'alice@example.com', emailVerified: true });
    const { POST } = await import('../route');
    const response = await POST(new Request('https://www.imagentx.top/api/payment', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName: 'xisland', planId: 'lifetime', planName: '买断', paymentMethod: 'alipay', email: 'bob@example.com' }) }) as unknown as NextRequest);
    expect(response.status).toBe(200);
    expect(inserted[0]).toMatchObject({ email: 'bob@example.com', userId: null });
  });

  it('启用软件授权后非买断年付仍要求登录并验证邮箱', async () => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    getSession.mockResolvedValue({ userId: 'user', email: 'buyer@example.com', emailVerified: false });
    const { POST } = await import('../route');
    const response = await POST(new Request('https://www.imagentx.top/api/payment', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName: 'mac-desktop-bundle', planId: 'annual', planName: '年付', paymentMethod: 'alipay', email: 'buyer@example.com' }) }) as unknown as NextRequest);
    expect(response.status).toBe(401);
    expect(inserted).toHaveLength(0);
  });

  it('其它产品维持原规则，不被软件邮箱校验提前拦截', async () => {
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    const { POST } = await import('../route');
    const response = await POST(new Request('https://www.imagentx.top/api/payment', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ productName: 'unknown-product', planName: 'Pro', paymentMethod: 'alipay', email: 'buyer@example.com' }) }) as unknown as NextRequest);
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: '产品不存在' });
  });

  it('零价方案不走支付，改由 /api/claim 免费入库', async () => {
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        // 用真正带零元档的产品做样例：零价方案永远不该创建支付订单。
        productName: 'statux',
        planName: 'Free',
        paymentMethod: 'alipay',
        email: 'buyer@example.com',
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: '免费方案无需创建订单' });
    expect(inserted).toHaveLength(0);
    expect(createDesktopOrder).not.toHaveBeenCalled();
  });

  it('支付宝回调配置不完整时不创建数据库订单', async () => {
    alipayConfigured.mockReturnValue(false);
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planName: 'monthly',
        paymentMethod: 'alipay',
        email: 'buyer@example.com',
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);

    expect(response.status).toBe(503);
    expect(inserted).toHaveLength(0);
    expect(createDesktopOrder).not.toHaveBeenCalled();
  });

  it('Meteor Pass 按档位定价，档位 id 写进 billing_period', async () => {
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planName: '年付',
        paymentMethod: 'alipay',
        email: 'buyer@example.com',
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(inserted).toHaveLength(1);
    expect(inserted[0]).toMatchObject({
      productId: 'meteor-pass',
      planName: '年付',
      amountCny: 23.9,
      billingPeriod: 'annual',
    });
  });

  it('Pass 的年付档不再套用月付年付折扣，价格就是标价', async () => {
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planName: 'monthly',
        paymentMethod: 'alipay',
        email: 'buyer@example.com',
        // 客户端即使传了 isAnnual，Pass 分支也必须忽略它
        isAnnual: true,
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(inserted[0]).toMatchObject({
      amountCny: 6.9,
      billingPeriod: 'monthly',
    });
  });

  it('Pass 的档位不存在时拒绝下单', async () => {
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planName: 'enterprise',
        paymentMethod: 'alipay',
        email: 'buyer@example.com',
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: '方案不存在' });
    expect(inserted).toHaveLength(0);
  });

  it('微信 Native 下单（桌面）返回 codeUrl 并写 paymentMethod=wechat', async () => {
    createWechat.mockResolvedValue({ codeUrl: 'weixin://wxpay/bizpayurl?pr=abc' });
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planName: 'monthly',
        paymentMethod: 'wechat',
        email: 'buyer@example.com',
        isMobile: false,
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(createWechat).toHaveBeenCalledWith(expect.objectContaining({ channel: 'native' }));
    expect(body.codeUrl).toBe('weixin://wxpay/bizpayurl?pr=abc');
    expect(inserted[0]).toMatchObject({ paymentMethod: 'wechat' });
  });

  it('买断档按稳定 planId 下单，客户端文案改了也不影响价格', async () => {
    // XIsland / XNook 已改为限时免费（走 /api/claim），带稳定 planId 的下单链路
    // 现在只剩 Meteor Pass 买断档可验，这里用它的 lifetime 档守住这条契约。
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planId: 'lifetime',
        planName: '客户端可变文案',
        paymentMethod: 'alipay',
        email: 'buyer@example.com',
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(inserted[0]).toMatchObject({
      productId: 'meteor-pass',
      planName: '买断',
      amountCny: 43,
      billingPeriod: 'lifetime',
    });
  });

  it('微信 H5 下单（手机）返回 h5Url', async () => {
    createWechat.mockResolvedValue({ h5Url: 'https://wx.tenpay.com/cgi-bin/mmpayweb-bin/h5' });
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planName: 'monthly',
        paymentMethod: 'wechat',
        email: 'buyer@example.com',
        isMobile: true,
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(createWechat).toHaveBeenCalledWith(expect.objectContaining({ channel: 'h5' }));
    expect(body.h5Url).toContain('wx.tenpay.com');
  });

  it('微信配置不完整时不下单返回 503', async () => {
    wechatConfigured.mockReturnValue(false);
    const { POST } = await import('../route');
    const request = new Request('https://www.imagentx.top/api/payment', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        productName: 'meteor-pass',
        planName: 'monthly',
        paymentMethod: 'wechat',
        email: 'buyer@example.com',
      }),
    }) as unknown as NextRequest;

    const response = await POST(request);

    expect(response.status).toBe(503);
    expect(inserted).toHaveLength(0);
    expect(createWechat).not.toHaveBeenCalled();
  });
});
