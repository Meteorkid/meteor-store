import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AdminUserSummary } from '@/lib/admin-users';

const mocks = vi.hoisted(() => ({ locale: 'zh' }));
vi.mock('next-intl', () => ({ useLocale: () => mocks.locale, useTranslations: () => (key: string) => key }));
vi.mock('../AuthProvider', () => ({ useAuth: () => ({ user: { id: 'operator', emailVerified: true }, loading: false }) }));
import UserManager from '../UserManager';
import SoftwareLicensePanel from '../SoftwareLicensePanel';

const user: AdminUserSummary = {
  id: 'target', email: 'recipient@example.test', name: '收件用户', emailVerified: false,
  disabledAt: null,
  tvMembershipGrantedAt: null,
  isStudent: false, totpEnabled: false, hasWechat: false, createdAt: '2026-10-26T12:00:00Z',
  isAdmin: false, pass: null, paidOrders: 0, totalSpentCny: 0, postCount: 0, commentCount: 0,
  redemptionCount: 0, activeTokens: 0,
};
const initial = { users: [user], total: 1, page: 1, pageSize: 25 };
beforeEach(() => { mocks.locale = 'zh'; });

describe('账号管理的定向赠码入口', () => {
  it('开关关闭不显示，启用后在账号操作区显示赠送入口', () => {
    const disabled = renderToStaticMarkup(<UserManager initial={initial} roster={[]} ownerId="operator" />);
    expect(disabled).not.toContain('赠送激活码');
    const enabled = renderToStaticMarkup(<UserManager initial={initial} roster={[]} ownerId="operator" softwareLicensingEnabled />);
    expect(enabled).toContain('赠送激活码');
    expect(enabled).toContain('recipient@example.test');
  });

  it('锁定选中账号邮箱，提示未验证但不提供隐式验证动作', () => {
    const html = renderToStaticMarkup(<SoftwareLicensePanel ownerId="operator" locale="zh" admin recipient={{ userId: user.id, email: user.email, emailVerified: false }} />);
    expect(html).toMatch(/<input[^>]*readOnly=""[^>]*value="recipient@example.test"/i);
    expect(html).toContain('此账号尚未验证邮箱');
    expect(html).toContain('software-licenses-target');
    expect(html).toContain('Mac 桌面效率包（XIsland + XNook）');
    expect(html).toContain('一个月');
    expect(html).toContain('一年');
    expect(html).toContain('永久');
  });

  it('英文账号列表有对应入口', () => {
    mocks.locale = 'en';
    const html = renderToStaticMarkup(<UserManager initial={initial} roster={[]} ownerId="operator" softwareLicensingEnabled />);
    expect(html).toContain('Gift activation codes');
  });
});

describe('账号管理的创建账号和会员赠送', () => {
  it('拥有当前管理员标识时显示账号创建和会员赠送入口', () => {
    const disabled = renderToStaticMarkup(<UserManager initial={initial} roster={[]} />);
    expect(disabled).not.toContain('admin-create-account');
    expect(disabled).not.toContain('membership-gift-target');
    const enabled = renderToStaticMarkup(<UserManager initial={initial} roster={[]} ownerId="operator" />);
    expect(enabled).toContain('aria-controls="admin-create-account"');
    expect(enabled).toContain('aria-controls="membership-gift-target"');
    expect(enabled).not.toContain('赠送激活码');
  });

  it('独立展示已授予的 TV 会员', () => {
    const withTv = { ...initial, users: [{ ...user, tvMembershipGrantedAt: '2026-12-05T05:30:00Z' }] };
    const html = renderToStaticMarkup(<UserManager initial={withTv} roster={[]} ownerId="operator" />);
    expect(html).toContain('badgeTvMembership');
    expect(html).toContain('passNone');
  });

  it('封禁状态展示徽标与解封按钮，管理员及自身不展示封禁按钮', () => {
    const disabled = renderToStaticMarkup(
      <UserManager
        initial={{ ...initial, users: [{ ...user, disabledAt: '2026-12-23T00:00:00.000Z' }] }}
        roster={[]}
        ownerId="operator"
      />,
    );
    expect(disabled).toContain('badgeDisabled');
    expect(disabled).toContain('actionEnable');
    expect(disabled).not.toContain('actionDisable');

    const normal = renderToStaticMarkup(<UserManager initial={initial} roster={[]} ownerId="operator" />);
    expect(normal).toContain('actionDisable');

    const selfOrAdmin = renderToStaticMarkup(
      <UserManager
        initial={{ ...initial, users: [{ ...user, id: 'operator', isAdmin: true }] }}
        roster={[]}
        ownerId="operator"
      />,
    );
    expect(selfOrAdmin).not.toContain('actionDisable');
  });
});
