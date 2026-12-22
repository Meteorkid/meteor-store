// 扣款与退款必须使用同一币种的最小单位。账单没列明费用时不能用官网费率代算。
const currencies = new Set(Intl.supportedValuesOf('currency'));

function decimals(currency: string) {
  if (!currencies.has(currency)) return null;
  return new Intl.NumberFormat('en', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? null;
}

export function parseMinor(input: string, currency: string): number | null {
  const digits = decimals(currency);
  if (digits == null || !/^\d{1,10}(?:\.\d{1,3})?$/.test(input)) return null;
  const [whole, fraction = ''] = input.split('.');
  if (fraction.length > digits) return null;
  const amount = Number(whole + fraction.padEnd(digits, '0'));
  return amount > 0 && amount <= 2147483647 ? amount : null;
}

export function formatMinor(amount: number, currency: string): string {
  const digits = decimals(currency);
  if (digits == null || !Number.isSafeInteger(amount)) throw new Error('Invalid charge amount');
  return `${currency} ${(amount / 10 ** digits).toFixed(digits)}`;
}

export function netRefund(paid: number, fee: number): number | null {
  return Number.isSafeInteger(paid) && Number.isSafeInteger(fee) && fee > 0 && fee < paid ? paid - fee : null;
}

export type RefundBreakdown = { currency: string; paidMinor: number; feeMinor: number; refundMinor: number };
export type RefundReview = RefundBreakdown & {
  quoteId: string; productId: string; orderId: string; expiresAt: string;
};
