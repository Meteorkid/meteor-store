import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { findPassPlan, PASS_GIFT_ORDER_PREFIX, PASS_GIFT_PAYMENT_METHOD, PASS_PRODUCT_ID, type PassPlanId } from '@/data/pass';
import { db } from './db';
import { orders, users } from './db/schema';

type GrantAdminPassResult =
  | { status: 'created' | 'existing'; email: string }
  | { status: 'not_found' | 'conflict' };

/** 零元礼赠进入既有权益账本，累期和软件授权沿用同一笔记录。 */
export async function grantAdminPass({ userId, planId, requestId }: {
  userId: string;
  planId: PassPlanId;
  requestId: string;
}): Promise<GrantAdminPassResult> {
  const plan = findPassPlan(planId);
  if (!plan) return { status: 'conflict' };
  const orderId = `${PASS_GIFT_ORDER_PREFIX}${requestId.toLowerCase()}`;

  return db.transaction(async (tx) => {
    const [recipient] = await tx.select({ email: users.email }).from(users)
      .where(eq(users.id, userId)).limit(1).for('update');
    if (!recipient) return { status: 'not_found' };

    const now = new Date().toISOString();
    const [created] = await tx.insert(orders).values({
      id: orderId,
      productId: PASS_PRODUCT_ID,
      planId: plan.id,
      planName: plan.name.zh,
      email: recipient.email,
      userId,
      amountCny: 0,
      paymentMethod: PASS_GIFT_PAYMENT_METHOD,
      status: 'paid',
      paidAt: now,
      billingPeriod: plan.id,
      deliveryStatus: 'not_required',
      accessToken: randomUUID(),
      createdAt: now,
    }).onConflictDoNothing({ target: orders.id }).returning({ id: orders.id });
    if (created) return { status: 'created', email: recipient.email };

    const [existing] = await tx.select({
      paymentMethod: orders.paymentMethod, productId: orders.productId, userId: orders.userId, planId: orders.billingPeriod,
    }).from(orders).where(eq(orders.id, orderId)).limit(1);
    if (existing?.paymentMethod !== PASS_GIFT_PAYMENT_METHOD || existing.productId !== PASS_PRODUCT_ID
      || existing.userId !== userId || existing.planId !== plan.id) return { status: 'conflict' };
    return { status: 'existing', email: recipient.email };
  });
}
