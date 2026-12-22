import { randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createDisclosure, verifyDisclosure } from '../terms';
import { formatMinor, parseMinor, netRefund } from '../money';

const purchase = { product: 'prod_example', amount: 499, email: 'buyer@example.invalid' };
beforeEach(() => vi.stubEnv('JWT_SECRET', randomUUID()));
afterEach(() => vi.unstubAllEnvs());

describe('海外误购规则只适用于已确认的本次购买', () => {
  it('凭证绑定产品、报价、邮箱和确认时间，不包含邮箱', () => {
    const now = Date.now();
    const token = createDisclosure(purchase, now);
    expect(token).not.toContain('buyer');
    expect(verifyDisclosure(token, purchase, now + 1000)).toMatchObject({ acceptedAt: new Date(now).toISOString() });
    for (const change of [{ product: 'prod_other' }, { amount: 599 }, { email: 'other@example.invalid' }]) {
      expect(verifyDisclosure(token, { ...purchase, ...change }, now + 1000)).toBeNull();
    }
    for (const bad of ['', 'v1', token + 'x', undefined]) expect(verifyDisclosure(bad, purchase, now)).toBeNull();
    expect(verifyDisclosure(token, purchase, now - 1000)).toBeNull();
    expect(verifyDisclosure(token, purchase, now + 25 * 3600000)).toBeNull();
    vi.stubEnv('JWT_SECRET', '');
    expect(verifyDisclosure(token, purchase, now)).toBeNull();
    expect(() => createDisclosure(purchase)).toThrow();
  });
});

describe('扣费退款只使用渠道账单上的实际金额', () => {
  it('按原扣款币种计算，支持 0、2、3 位小数', () => {
    expect(parseMinor('0.59', 'USD')).toBe(59);
    expect(parseMinor('1.1', 'USD')).toBe(110);
    expect(netRefund(499, 59)).toBe(440);
    expect(formatMinor(440, 'USD')).toBe('USD 4.40');
    expect(formatMinor(parseMinor('725', 'JPY')!, 'JPY')).toBe('JPY 725');
    expect(formatMinor(parseMinor('2.005', 'KWD')!, 'KWD')).toBe('KWD 2.005');
  });
  it('不替用户四舍五入，不推算费率，不接受零退款或额外扣款', () => {
    for (const value of ['.2', '0.001', '-1', '0.00', '5e2', 'NaN', '', '500000000.00']) {
      expect(parseMinor(value, 'USD')).toBeNull();
    }
    expect(parseMinor('1.5', 'JPY')).toBeNull();
    expect(parseMinor('1.00', 'XXX')).toBeNull();
    for (const fee of [-1, 0, 499, 500, 9.5]) expect(netRefund(499, fee)).toBeNull();
  });
});
