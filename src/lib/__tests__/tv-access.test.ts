import { afterEach, describe, expect, it, vi } from 'vitest';
import { canAccessTv, getTvEmails, isTvEmail } from '../tv-access';

const originalAdmin = process.env.ADMIN_EMAILS;
const originalTv = process.env.TV_EMAILS;

afterEach(() => {
  vi.unstubAllEnvs();
  if (originalAdmin === undefined) delete process.env.ADMIN_EMAILS;
  else process.env.ADMIN_EMAILS = originalAdmin;
  if (originalTv === undefined) delete process.env.TV_EMAILS;
  else process.env.TV_EMAILS = originalTv;
});

describe('Meteor TV access', () => {
  it('allows verified administrators alongside the designated TV account', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    expect(canAccessTv({ email: 'admin@example.com', emailVerified: true })).toBe(true);
  });

  it('checks the current administrator list and rejects unverified or removed administrators', () => {
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    vi.stubEnv('ADMIN_EMAILS', ' Admin@Example.com ');
    const admin = { email: 'admin@example.com', emailVerified: true, hasTvMembership: false };
    expect(canAccessTv(admin)).toBe(true);
    expect(canAccessTv({ ...admin, emailVerified: false })).toBe(false);
    vi.stubEnv('ADMIN_EMAILS', '');
    expect(canAccessTv({ ...admin, hasTvMembership: true })).toBe(false);
  });

  it('allows the dedicated TV account without making it an admin', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    expect(canAccessTv({ email: 'tv@example.com', emailVerified: true })).toBe(true);
    expect(isTvEmail('TV@Example.com')).toBe(true);
  });

  it('fails closed for multiple addresses even when the user has a grant', () => {
    vi.stubEnv('TV_EMAILS', 'one@example.com, two@example.com');
    for (const email of getTvEmails()) {
      expect(canAccessTv({ email, emailVerified: true, hasTvMembership: true })).toBe(false);
    }
  });

  it('rejects unverified and unrelated accounts', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    expect(canAccessTv({ email: 'tv@example.com', emailVerified: false })).toBe(false);
    expect(canAccessTv({ email: 'stranger@example.com', emailVerified: true })).toBe(false);
    expect(canAccessTv(null)).toBe(false);
  });

  it('keeps verified administrator access when TV_EMAILS is empty', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', ' , ');
    expect(getTvEmails()).toEqual([]);
    expect(canAccessTv({ email: 'tv@example.com', emailVerified: true })).toBe(false);
    expect(canAccessTv({ email: 'admin@example.com', emailVerified: true })).toBe(true);
  });

  it('会员资格不能替代指定电视账号', () => {
    vi.stubEnv('ADMIN_EMAILS', '');
    vi.stubEnv('TV_EMAILS', '');
    const member = { email: 'member@example.com', emailVerified: true, hasTvMembership: true };
    expect(canAccessTv(member)).toBe(false);
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    expect(canAccessTv(member)).toBe(false);
    expect(canAccessTv({ ...member, emailVerified: false })).toBe(false);
    expect(canAccessTv({ ...member, hasTvMembership: false })).toBe(false);
  });
});
