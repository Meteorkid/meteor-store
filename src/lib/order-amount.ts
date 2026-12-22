/** 订单金额展示：海外订单原币种（USD $x.xx），人民币订单 ¥，不换算。 */
export function formatOrderAmount(order: {
  amountCny: number | null;
  currency?: string | null;
  amountMinor?: number | null;
}): string {
  if (order.currency && order.amountMinor !== null && order.amountMinor !== undefined) {
    const symbol = order.currency === 'USD' ? '$' : `${order.currency} `;
    return `${symbol}${(order.amountMinor / 100).toFixed(2)}`;
  }
  return `¥${order.amountCny ?? 0}`;
}

/** 只接受按人民币记账的本地支付订单。历史订单可能没有独立的 provider 和 currency。 */
export function isDomesticPaymentOrder(order: {
  amountCny: number | null;
  paymentMethod: string;
  paymentProvider?: string | null;
  currency?: string | null;
}) {
  return (order.paymentMethod === 'alipay' || order.paymentMethod === 'wechat')
    && (order.paymentProvider == null || order.paymentProvider === order.paymentMethod)
    && (order.currency == null || order.currency === 'CNY')
    && order.amountCny != null && Number.isFinite(order.amountCny) && order.amountCny > 0;
}
