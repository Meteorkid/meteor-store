import { and, eq, inArray, isNull, lt, or } from 'drizzle-orm';
import { db } from './db';
import { licenseKeys, orders } from './db/schema';
import { sendOrderConfirmation } from './email';
import { createClaimedOrderKey } from './license';
import { ensureSoftwareCodesForOrder } from './software-licenses/service';

const CLAIM_TIMEOUT_MS = 10 * 60_000;

export type FulfillmentResult = {
  status: 'emailed' | 'failed' | 'skipped';
};

/**
 * 原子认领并交付一笔已支付订单。
 * 同一时刻只有一个调用能进入发信阶段；进程崩溃后，十分钟以前的认领可被安全接管。
 */
export async function fulfillOrder(orderId: string): Promise<FulfillmentResult> {
  const claimedAt = new Date().toISOString();
  const staleBefore = new Date(Date.now() - CLAIM_TIMEOUT_MS).toISOString();

  const [order] = await db
    .update(orders)
    .set({ deliveryStatus: 'processing', deliveryClaimedAt: claimedAt })
    .where(
      and(
        eq(orders.id, orderId),
        eq(orders.status, 'paid'),
        or(
          inArray(orders.deliveryStatus, ['pending', 'failed']),
          and(
            eq(orders.deliveryStatus, 'processing'),
            or(
              isNull(orders.deliveryClaimedAt),
              lt(orders.deliveryClaimedAt, staleBefore),
            ),
          ),
        ),
      ),
    )
    .returning();

  if (!order) return { status: 'skipped' };

  const claim = and(
    eq(orders.id, order.id), eq(orders.status, 'paid'),
    eq(orders.deliveryStatus, 'processing'), eq(orders.deliveryClaimedAt, claimedAt),
  );
  try {
    const licenseKey = await createClaimedOrderKey(order.id, claimedAt);
    if (!licenseKey) return { status: 'skipped' };
    const softwareLicenses = await ensureSoftwareCodesForOrder(order.id);
    // 不在事务里发邮件。发送前再查一次订单、认领和父授权，退款后不补发。
    const [current] = await db.select({ active: licenseKeys.status }).from(orders)
      .innerJoin(licenseKeys, eq(licenseKeys.orderId, orders.id)).where(claim).limit(1);
    if (!current) return { status: 'skipped' };
    if (current.active !== 'active') throw new Error('Order license is revoked');
    if (order.paymentProvider === 'creem' && (!softwareLicenses.length || softwareLicenses.some(code => code.status !== 'active'))) {
      throw new Error('Creem order has no active software codes');
    }
    await sendOrderConfirmation({
      email: order.email,
      orderId: order.id,
      productId: order.productId,
      planName: order.planName,
      amount: order.currency && order.amountMinor !== null
        ? order.amountMinor / 100
        : order.amountCny ?? 0,
      currency: order.currency ?? undefined,
      licenseKey,
      softwareLicenses,
      accessToken: order.accessToken,
    });
    const result = await db.update(orders).set({ deliveryStatus: 'emailed', deliveryClaimedAt: null }).where(claim);
    return { status: result.rowCount ? 'emailed' : 'skipped' };
  } catch {
    const result = await db.update(orders).set({ deliveryStatus: 'failed', deliveryClaimedAt: null }).where(claim);
    if (!result.rowCount) return { status: 'skipped' };
    console.error('Order fulfillment failed', { orderId: order.id });
    return { status: 'failed' };
  }
}
