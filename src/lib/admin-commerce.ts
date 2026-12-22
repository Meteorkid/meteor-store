import { and, desc, eq, inArray, ne, or, sql } from 'drizzle-orm';
import { db } from './db';
import { creemReversals, licenseKeys, orders, paymentRefundAttempts } from './db/schema';
import { mistakeRefundViews } from './creem-refunds/service';
import { getPaymentRefundSummary, requestPaymentRefund } from './payment-refunds';

export async function listCommerceOperations(viewerId?: string, search?: string) {
  const orderFilter = search ? and(eq(orders.paymentProvider, 'creem'),
    or(eq(orders.id, search), eq(orders.externalOrderId, search))) : undefined;
  const [orderRows, licenseRows] = await Promise.all([
    db.select({
      id: orders.id,
      productId: orders.productId,
      planName: orders.planName,
      email: orders.email,
      amountCny: orders.amountCny,
      currency: orders.currency,
      amountMinor: orders.amountMinor,
      status: orders.status,
      deliveryStatus: orders.deliveryStatus,
      paymentMethod: orders.paymentMethod,
      paymentProvider: orders.paymentProvider,
      alipayTradeNo: orders.alipayTradeNo,
      externalOrderId: orders.externalOrderId,
      // 单表投影中 Drizzle 会省略列前缀，子查询中的同名列必须显式指定所属表。
      hasReversal: sql<boolean>`exists (select 1 from ${creemReversals} r
        where r.external_order_id = ${orders}.external_order_id)`,
      paidAt: orders.paidAt,
      createdAt: orders.createdAt,
    }).from(orders).where(orderFilter).orderBy(desc(orders.createdAt)).limit(100),
    db.select({
      id: licenseKeys.id,
      orderId: licenseKeys.orderId,
      orderStatus: orders.status,
      productId: licenseKeys.productId,
      planName: licenseKeys.planName,
      email: licenseKeys.email,
      key: licenseKeys.key,
      status: licenseKeys.status,
      createdAt: licenseKeys.createdAt,
    }).from(licenseKeys).leftJoin(orders, eq(orders.id, licenseKeys.orderId)).where(orderFilter).orderBy(desc(licenseKeys.createdAt)).limit(100),
  ]);
  const attempts = orderRows.length ? await db.select().from(paymentRefundAttempts)
    .where(inArray(paymentRefundAttempts.orderId, orderRows.map(order => order.id))) : [];
  const mistakes = await mistakeRefundViews(orderRows, viewerId);
  return {
    orders: orderRows.map(order => ({
      ...order, ...getPaymentRefundSummary(order, attempts.filter(attempt => attempt.orderId === order.id)),
      mistake: mistakes.get(order.id),
      ...(mistakes.get(order.id)?.quote?.needsReview ? { refundStatus: 'MANUAL_REVIEW' } : {}),
    })),
    licenses: licenseRows,
  };
}

export async function setLicenseStatus(
  licenseId: string,
  status: 'active' | 'revoked',
): Promise<boolean> {
  return db.transaction(async tx => {
    if (status === 'active') {
      const [key] = await tx.select({ orderId: licenseKeys.orderId }).from(licenseKeys).where(eq(licenseKeys.id, licenseId));
      if (!key) return false;
      // 先锁订单再改父码，和退款顺序一致。邀请、赠送等来源不一定有对应订单。
      const [order] = await tx.select({ status: orders.status }).from(orders).where(eq(orders.id, key.orderId)).for('update');
      if (order && order.status !== 'paid') return false;
    }
    const result = await tx.update(licenseKeys).set({ status })
      .where(and(eq(licenseKeys.id, licenseId), ne(licenseKeys.status, status)));
    return (result.rowCount ?? 0) > 0;
  });
}

/** 两种支付渠道都以持久尝试和确认结果收回权益，受理/超时不等于已退款。 */
export async function refundOrder(orderId: string, mode: 'request' | 'check' = 'request'): Promise<'refunded' | 'processing' | 'skipped' | 'not-found'> {
  return requestPaymentRefund(orderId, mode);
}
