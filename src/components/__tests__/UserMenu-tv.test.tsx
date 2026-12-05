import type { AnchorHTMLAttributes } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({
  hasPass: false,
  user: null as { email: string; canAccessTv: boolean } | null,
}));

vi.mock('react', async original => ({
  ...await original<typeof import('react')>(),
  useState: () => [true, vi.fn()],
}));
vi.mock('next-intl', () => ({ useLocale: () => 'zh', useTranslations: () => (key: string) => key }));
vi.mock('@/i18n/navigation', () => ({
  Link: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
  useRouter: () => ({}),
}));
vi.mock('../AuthProvider', () => ({ useAuth: () => ({ user: state.user, loading: false }) }));
vi.mock('../usePassStatus', () => ({ usePassStatus: () => ({ status: { hasPass: state.hasPass } }) }));
vi.mock('../PassStatusNotice', () => ({ default: () => null }));
vi.mock('../LoginCta', () => ({ default: () => null }));
vi.mock('../AdminPendingBadge', () => ({ default: () => null, AdminPendingCount: () => null }));

import UserMenu from '../UserMenu';

describe('账号菜单的 Meteor TV 入口', () => {
  it('普通 Meteor Pass 可以显示会员徽标，但没有电视入口', () => {
    state.hasPass = true;
    state.user = { email: 'member@example.test', canAccessTv: false };
    const markup = renderToStaticMarkup(<UserMenu />);
    expect(markup).toContain('>PASS<');
    expect(markup).not.toContain('href="/zh/tv"');
  });

  it('有 TV 权限的账号可独立看到电视入口', () => {
    state.hasPass = false;
    state.user = { email: 'tv@example.test', canAccessTv: true };
    const markup = renderToStaticMarkup(<UserMenu />);
    expect(markup).toContain('href="/zh/tv"');
    expect(markup).toContain('Meteor TV');
  });
});
