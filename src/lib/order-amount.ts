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
