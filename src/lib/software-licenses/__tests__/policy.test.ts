import { describe, expect, it } from 'vitest';
import { calculateSoftwareCoverage, requireActiveCoverage } from '../policy';
import { toSoftwareLeaseKind } from '../types';

describe('桌面授权期限', () => {
  it('一份来源只累计一次，月末按日历月钳制', () => {
    const grant = { id: 'source', kind: 'monthly' as const, grantedAt: '2027-01-31T12:00:00.000Z' };
    expect(calculateSoftwareCoverage([grant, grant])).toEqual({ kind: 'monthly', expiresAt: '2027-02-28T12:00:00.000Z' });
  });
  it('提前续费保留余期，过期后重买从付款时起算', () => {
    expect(calculateSoftwareCoverage([
      { id: 'a', kind: 'monthly', grantedAt: '2027-01-01T00:00:00.000Z' },
      { id: 'b', kind: 'annual', grantedAt: '2027-01-15T00:00:00.000Z' },
    ])).toEqual({ kind: 'annual', expiresAt: '2028-02-01T00:00:00.000Z' });
    expect(calculateSoftwareCoverage([
      { id: 'a', kind: 'monthly', grantedAt: '2027-01-01T00:00:00.000Z' },
      { id: 'b', kind: 'monthly', grantedAt: '2027-03-15T00:00:00.000Z' },
    ])?.expiresAt).toBe('2027-04-15T00:00:00.000Z');
  });
  it('支持 7 天和 14 天内部体验档位、顺序顺延且对外租约映射为 monthly', () => {
    expect(calculateSoftwareCoverage([
      { id: 't7', kind: 'trial_7d', grantedAt: '2027-01-01T00:00:00.000Z' },
    ])).toEqual({ kind: 'trial_7d', expiresAt: '2027-01-08T00:00:00.000Z' });
    expect(calculateSoftwareCoverage([
      { id: 't14', kind: 'trial_14d', grantedAt: '2027-01-01T00:00:00.000Z' },
    ])).toEqual({ kind: 'trial_14d', expiresAt: '2027-01-15T00:00:00.000Z' });
    // 未过期叠加体验奖励时顺延期限但不把付费年付展示降级成体验档
    expect(calculateSoftwareCoverage([
      { id: 'a', kind: 'annual', grantedAt: '2027-01-01T00:00:00.000Z' },
      { id: 'b', kind: 'trial_7d', grantedAt: '2027-02-01T00:00:00.000Z' },
    ])).toEqual({ kind: 'annual', expiresAt: '2028-01-08T00:00:00.000Z' });
    // 过期后重新领取体验码，从领取时起算并更新展示档位
    expect(calculateSoftwareCoverage([
      { id: 'a', kind: 'trial_7d', grantedAt: '2027-01-01T00:00:00.000Z' },
      { id: 'b', kind: 'trial_14d', grantedAt: '2027-02-01T00:00:00.000Z' },
    ])).toEqual({ kind: 'trial_14d', expiresAt: '2027-02-15T00:00:00.000Z' });
    // 缺失或非法起始时间不放行
    expect(calculateSoftwareCoverage([
      { id: 'bad', kind: 'trial_7d', grantedAt: 'not-a-date' },
    ])).toBeNull();
    // 对外 MSL1 租约必须兼容老客户端枚举
    expect(toSoftwareLeaseKind('trial_7d')).toBe('monthly');
    expect(toSoftwareLeaseKind('trial_14d')).toBe('monthly');
    expect(toSoftwareLeaseKind('monthly')).toBe('monthly');
    expect(toSoftwareLeaseKind('annual')).toBe('annual');
    expect(toSoftwareLeaseKind('lifetime')).toBe('lifetime');
  });
  it('买断不会被后续月付或体验档降级', () => {
    expect(calculateSoftwareCoverage([
      { id: 'a', kind: 'lifetime', grantedAt: '2027-01-01T00:00:00.000Z' },
      { id: 'b', kind: 'monthly', grantedAt: '2027-02-01T00:00:00.000Z' },
      { id: 'c', kind: 'trial_7d', grantedAt: '2027-03-01T00:00:00.000Z' },
    ])).toEqual({ kind: 'lifetime', expiresAt: null });
  });
  it('截止秒以前可用，恰好到期即拒绝，无来源不能变永久', () => {
    const coverage = { kind: 'monthly' as const, expiresAt: '2027-02-01T00:00:00.000Z' };
    expect(requireActiveCoverage(coverage, new Date('2027-01-31T23:59:59.999Z'))).toEqual(coverage);
    expect(() => requireActiveCoverage(coverage, new Date(coverage.expiresAt))).toThrow('授权已到期');
    expect(() => requireActiveCoverage(null, new Date())).toThrow('授权已撤销');
  });
});
