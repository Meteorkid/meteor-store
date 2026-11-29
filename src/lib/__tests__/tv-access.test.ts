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
  it('allows the admin account', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    expect(canAccessTv({ email: 'admin@example.com', emailVerified: true })).toBe(true);
  });

  it('allows the dedicated TV account without making it an admin', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    expect(canAccessTv({ email: 'tv@example.com', emailVerified: true })).toBe(true);
    expect(isTvEmail('TV@Example.com')).toBe(true);
  });

  it('rejects unverified and unrelated accounts', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', 'tv@example.com');
    expect(canAccessTv({ email: 'tv@example.com', emailVerified: false })).toBe(false);
    expect(canAccessTv({ email: 'stranger@example.com', emailVerified: true })).toBe(false);
    expect(canAccessTv(null)).toBe(false);
  });

  it('falls back to admins when TV_EMAILS is empty', () => {
    vi.stubEnv('ADMIN_EMAILS', 'admin@example.com');
    vi.stubEnv('TV_EMAILS', ' , ');
    expect(getTvEmails()).toEqual([]);
    expect(canAccessTv({ email: 'tv@example.com', emailVerified: true })).toBe(false);
    expect(canAccessTv({ email: 'admin@example.com', emailVerified: true })).toBe(true);
  });
});
