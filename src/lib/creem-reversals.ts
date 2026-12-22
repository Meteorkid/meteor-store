import { createHash } from 'node:crypto';
import { and, eq, sql } from 'drizzle-orm';
import { db } from './db';
import { creemReversals, orders } from './db/schema';
import { isFullCreemReversal, type CreemReversal } from './creem';
import { finalizeRefund } from './refund-finalization';

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

// 同一外部订单的付款与退款必须串行。订单尚未创建时行锁不起作用。
async function lockCreemOrder(tx: Tx, externalOrderId: string) {
  await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${'creem-order:' + externalOrderId}, 0))`);
}

export function findCreemOrder(externalOrderId: string, q: Pick<typeof db, 'select'> = db) {
  return q.select().from(orders).where(and(
    eq(orders.externalOrderId, externalOrderId), eq(orders.paymentProvider, 'creem'),
  )).limit(1);
}

/** 首次写入和核销早到的退款在同一事务里完成，外部任务看不到中间的 paid 状态。 */
export function saveCreemOrder(values: typeof orders.$inferInsert & { externalOrderId: string }) {
  return db.transaction(async tx => {
    await lockCreemOrder(tx, values.externalOrderId);
    const [order] = await tx.insert(orders).values(values)
      .onConflictDoNothing({ target: orders.externalOrderId }).returning();
    if (!order) return (await findCreemOrder(values.externalOrderId, tx))[0];
    const receipts = await tx.select({ evidence: creemReversals.evidence }).from(creemReversals)
      .where(eq(creemReversals.externalOrderId, values.externalOrderId));
    if (receipts.some(({ evidence }) => isFullCreemReversal(evidence, order))) {
      await finalizeRefund(tx, order.id);
      return { ...order, status: 'refunded' };
    }
    return order;
  });
}

export function recordCreemReversal(event: CreemReversal) {
  return db.transaction(async tx => {
    await lockCreemOrder(tx, event.externalOrderId);
    const [order] = await findCreemOrder(event.externalOrderId, tx);
    if (order?.status === 'refunded') {
      if (isFullCreemReversal(event, order)) await finalizeRefund(tx, order.id);
      return { alreadyRefunded: true } as const;
    }

    // 手动重投会换事件 ID。按解析后的核对字段去重，不累计重投金额。
    const fingerprint = createHash('sha256').update(JSON.stringify(event)).digest('hex');
    const [inserted] = await tx.insert(creemReversals).values({
      externalOrderId: event.externalOrderId, fingerprint, evidence: event, createdAt: new Date().toISOString(),
    }).onConflictDoNothing().returning({ fingerprint: creemReversals.fingerprint });
    if (!order) return { queued: true, notify: !!inserted } as const;
    if (order.status === 'paid' && isFullCreemReversal(event, order) && await finalizeRefund(tx, order.id)) {
      return { refunded: true } as const;
    }
    return { manualReview: true, notify: !!inserted, orderId: order.id } as const;
  });
}
