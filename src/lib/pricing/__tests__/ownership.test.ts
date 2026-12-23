import { beforeEach, describe, expect, it, vi } from 'vitest';
import { lifetimeOwnership } from '../ownership';

const mocks = vi.hoisted(() => ({ session: vi.fn(), summary: vi.fn() }));
vi.mock('@/lib/auth', () => ({ getSession: mocks.session }));
vi.mock('@/lib/entitlements', () => ({ getUserEntitlementSummary: mocks.summary }));

beforeEach(() => {
  vi.clearAllMocks();
  mocks.session.mockResolvedValue({ userId: 'member', email: 'buyer@example.invalid', emailVerified: true });
});

describe('结账前的永久授权检查', () => {
  it('访客可进入 Creem，不查询会员身份', async () => {
    mocks.session.mockResolvedValue(null);
    expect(await lifetimeOwnership()).toEqual([]);
    expect(mocks.summary).not.toHaveBeenCalled();
  });
  it('已买断的单品不重复购买；限期授权仍可升级为永久', async () => {
    mocks.summary.mockResolvedValue({ activePass: { planId: 'annual' }, entitlements: [
      { productId: 'xnook', expiresAt: null, viaPass: false },
      { productId: 'xisland', expiresAt: '2027-12-31T00:00:00Z', viaPass: true },
    ] });
    expect(await lifetimeOwnership()).toEqual(['xnook']);
  });
  it('买断两款软件时不再出售覆盖相同的套装，真实 Pass 身份仍单独判断', async () => {
    mocks.summary.mockResolvedValue({ activePass: null, entitlements: [
      { productId: 'xisland', expiresAt: null, viaPass: false }, { productId: 'xnook', expiresAt: null, viaPass: false },
    ] });
    const owned = await lifetimeOwnership();
    expect(owned).toContain('mac-desktop-bundle');
    expect(owned).not.toContain('meteor-pass');
    mocks.summary.mockResolvedValue({ activePass: { planId: 'lifetime' }, entitlements: [] });
    expect(await lifetimeOwnership()).toContain('meteor-pass');
  });
  it('用户表校验失败时不发起访客支付', async () => {
    mocks.session.mockRejectedValueOnce(new Error('fixture'));
    expect(await lifetimeOwnership()).toBeNull();
    expect(mocks.session).toHaveBeenCalledWith({ throwOnLookupError: true });
    expect(mocks.summary).not.toHaveBeenCalled();
  });
  it('会员档位不明或读取失败时不能当成访客', async () => {
    mocks.summary.mockResolvedValue({ activePass: { planId: null }, entitlements: [] });
    expect(await lifetimeOwnership()).toBeNull();
    mocks.summary.mockRejectedValue(new Error('test'));
    expect(await lifetimeOwnership()).toBeNull();
  });
});
