import { and, eq, inArray, sql } from 'drizzle-orm';
import type { db } from './db';
import { licenseKeys, orders } from './db/schema';
import { revokeUncoveredOrderDevices } from './software-licenses/service';

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** 仅限已核实的全退，或买家明确确认且已核销退款回执的误购。与发码路径按相同顺序锁订单、父码、设备。 */
export async function finalizeRefund(tx: Tx, orderId: string) {
  const [order] = await tx.update(orders).set({
    status: 'refunded',
    deliveryStatus: sql`case when ${orders.deliveryStatus} = 'emailed' then 'emailed' else 'not_required' end`,
    deliveryClaimedAt: null,
  }).where(and(eq(orders.id, orderId), inArray(orders.status, ['pending', 'paid', 'refunded'])))
    .returning({ email: orders.email, productId: orders.productId });
  if (!order) return false;
  // 历史订单可能已标记退款，但仍有未撤销的父码或会话。只有再次确认全退才修复。
  await tx.update(licenseKeys).set({ status: 'revoked' })
    .where(and(eq(licenseKeys.orderId, orderId), eq(licenseKeys.status, 'active')));
  await revokeUncoveredOrderDevices(tx, order);
  return true;
}
