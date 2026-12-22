import { and, eq, isNull, or } from 'drizzle-orm';
import { db } from './db';
import { orders } from './db/schema';
import { isDomesticPaymentOrder } from './order-amount';
import { sendAdminAlert } from './email';
import { fulfillOrder } from './order-fulfillment';

type Payment =
  | { method: 'alipay'; total: string; orderId: string; transactionId: string }
  | { method: 'wechat'; total: number; orderId: string; transactionId: string };

/** 仅接收已验签、商户匹配的成功通知。返回值只表示是否应向渠道确认收件。 */
export async function confirmDomesticPayment(payment: Payment): Promise<boolean> {
  const { orderId, transactionId, method, total } = payment;
  if (!orderId || !transactionId?.trim() || transactionId !== transactionId.trim()) return false;
  const [order] = await db.select().from(orders).where(eq(orders.id, orderId)).limit(1);
  if (!order || order.paymentMethod !== method || !isDomesticPaymentOrder(order) || order.amountCny == null) return false;

  const paid = order.status === 'paid';
  const channel = method === 'alipay' ? '支付宝' : '微信';
  const expected = method === 'alipay' ? order.amountCny.toFixed(2) : Math.round(order.amountCny * 100);
  if (total !== expected) {
    void sendAdminAlert(`${channel}通知金额不一致${paid ? '（已支付订单）' : ''}`, {
      orderId, expected: String(expected), received: String(total),
    });
    return paid;
  }
  if ((paid || order.alipayTradeNo) && order.alipayTradeNo !== transactionId) {
    void sendAdminAlert(`${channel}通知交易号与原订单不一致`, { orderId });
    return paid;
  }
  if (paid) {
    if (order.deliveryStatus !== 'emailed') await fulfillOrder(order.id);
    return true;
  }
  if (order.status !== 'pending') return true;
  const result = await db.update(orders).set({
    status: 'paid', alipayTradeNo: transactionId, paidAt: new Date().toISOString(),
  }).where(and(
    eq(orders.id, orderId), eq(orders.status, 'pending'), eq(orders.paymentMethod, method),
    or(isNull(orders.alipayTradeNo), eq(orders.alipayTradeNo, transactionId)),
  ));
  if (result.rowCount) await fulfillOrder(orderId);
  return true;
}
