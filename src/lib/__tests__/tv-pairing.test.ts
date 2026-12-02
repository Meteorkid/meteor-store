import { beforeEach, describe, expect, it } from 'vitest';
import type { SessionPayload } from '@/lib/auth';
import {
  TV_PAIRING_TTL_MS,
  approveTvPairing,
  clearTvPairings,
  createTvPairing,
  getTvPairing,
  takeApprovedTvPairing,
} from '@/lib/tv/pairing';

const session: SessionPayload = {
  userId: 'tv-user',
  email: 'tv@example.com',
  emailVerified: true,
};

describe('电视扫码配对码', () => {
  beforeEach(() => clearTvPairings());

  it('生成 6 位数字码，并在有效期内可取回', () => {
    const pairing = createTvPairing(1_000);
    expect(pairing.code).toMatch(/^\d{6}$/);
    expect(getTvPairing(pairing.code, 1_000 + TV_PAIRING_TTL_MS - 1)?.code).toBe(pairing.code);
  });

  it('手机批准后电视只能消费一次', () => {
    const pairing = createTvPairing(1_000);
    expect(takeApprovedTvPairing(pairing.code, 1_001)).toBeNull();
    expect(approveTvPairing(pairing.code, session, 1_001)).toBe(true);
    expect(takeApprovedTvPairing(pairing.code, 1_002)?.userId).toBe(session.userId);
    expect(takeApprovedTvPairing(pairing.code, 1_003)).toBeNull();
  });

  it('过期或格式错误的码不会通过', () => {
    const pairing = createTvPairing(1_000);
    expect(getTvPairing(pairing.code, 1_000 + TV_PAIRING_TTL_MS)).toBeNull();
    expect(getTvPairing('12345')).toBeNull();
    expect(getTvPairing('abcdef')).toBeNull();
    expect(approveTvPairing('000000', session)).toBe(false);
  });
});
