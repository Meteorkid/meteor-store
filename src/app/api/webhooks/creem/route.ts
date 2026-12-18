import { NextRequest, NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { licenseKeys, orders, softwareLicenseDevices, softwareLicenseCodes } from '@/lib/db/schema';
import { findCreemProduct, parseCreemEvent, verifyCreemSignature } from '@/lib/creem';
import { sendAdminAlert } from '@/lib/email';
import { fulfillOrder } from '@/lib/order-fulfillment';

/**
 * Creem webhook（自有激活码方案）。
 * - 验签不过 401，不解析业务；secret 未配置 503（不静默放行）。
 * - 幂等锚点是 Creem order id（external_order_id 唯一），不按 event id：
 *   自动重试保 event id、手动重发换新 event id，同一订单只发一次码一封邮件。
 * - 发码只认本 webhook，success_url 回跳不作付款凭证。
 * - 退款/拒付：全额才自动 revoke 自有码并踢设备；部分退款只告警人工核对，不自动误杀。
 */
export async function POST(request: NextRequest) {
  const secret = process.env.CREEM_WEBHOOK_SECRET;
  if (!secret) {
    console.error('Creem webhook: CREEM_WEBHOOK_SECRET not configured');
    return NextResponse.json({ error: 'webhook not configured' }, { status: 503 });
  }

  const rawBody = await request.text();
  if (!verifyCreemSignature(rawBody, request.headers.get('creem-signature'), secret)) {
    console.error('Creem webhook: invalid signature');
    return NextResponse.json({ error: 'invalid signature' }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 });
  }

  const event = parseCreemEvent(payload);
  if (!event) {
    console.error('Creem webhook: unparseable event');
    return NextResponse.json({ error: 'unparseable event' }, { status: 400 });
  }
  if (event.kind === 'ignored') {
    return NextResponse.json({ received: true, ignored: event.eventType });
  }

  if (event.kind === 'checkout.completed') {
    const mapping = findCreemProduct(event.creemProductId);
    if (!mapping || event.currency !== mapping.currency || event.amountMinor !== mapping.amountMinor) {
      console.error('Creem webhook: product/amount not in whitelist', {
        externalOrderId: event.externalOrderId,
        creemProductId: event.creemProductId,
        currency: event.currency,
        amountMinor: event.amountMinor,
      });
      void sendAdminAlert('Creem webhook 产品/金额不在白名单', {
        externalOrderId: event.externalOrderId,
        creemProductId: event.creemProductId,
        currency: event.currency,
        amountMinor: String(event.amountMinor),
      });
      return NextResponse.json({ error: 'not in whitelist' }, { status: 400 });
    }

    const now = new Date().toISOString();
    // external_order_id 唯一约束兜底并发重复投递；冲突即已处理过。
    const inserted = await db.insert(orders).values({
      id: crypto.randomUUID(),
      productId: mapping.productId,
      planName: mapping.planName,
      planId: 'lifetime',
      email: event.email,
      amountCny: null,
      paymentMethod: 'creem',
      paymentProvider: 'creem',
      externalOrderId: event.externalOrderId,
      currency: mapping.currency,
      amountMinor: mapping.amountMinor,
      status: 'paid',
      paidAt: now,
      billingPeriod: 'lifetime',
      deliveryStatus: 'pending',
      accessToken: crypto.randomUUID(),
      createdAt: now,
    }).onConflictDoNothing({ target: orders.externalOrderId }).returning({ id: orders.id });

    const [order] = inserted.length
      ? inserted
      : await db.select({ id: orders.id }).from(orders)
          .where(eq(orders.externalOrderId, event.externalOrderId)).limit(1);
    if (!order) {
      console.error('Creem webhook: order insert conflict but row not found', event.externalOrderId);
      return NextResponse.json({ error: 'order not found' }, { status: 500 });
    }

    // fulfillOrder 自带原子认领：重复投递时已 emailed 会 skipped，不重发码不重发邮件。
    await fulfillOrder(order.id);
    return NextResponse.json({ received: true });
  }

  // refund.created / dispute.created
  const [order] = await db.select().from(orders)
    .where(eq(orders.externalOrderId, event.externalOrderId)).limit(1);
  if (!order) {
    console.error('Creem webhook: refund/dispute for unknown order', event.externalOrderId);
    void sendAdminAlert('Creem 退款/拒付找不到订单', { externalOrderId: event.externalOrderId, kind: event.kind });
    return NextResponse.json({ received: true, unknownOrder: true });
  }
  if (order.status === 'refunded') {
    return NextResponse.json({ received: true, alreadyRefunded: true });
  }

  // 全额判定：拒付视为全额；退款需金额可比且 >= 实付。金额缺失/不可比按部分退款人工核对。
  const isFull = event.kind === 'dispute.created'
    || (event.refundAmountMinor !== undefined
      && event.paidAmountMinor !== undefined
      && event.refundAmountMinor >= event.paidAmountMinor);
  if (!isFull) {
    console.warn('Creem webhook: partial/unknown refund, manual review', {
      externalOrderId: event.externalOrderId,
      refundAmountMinor: event.refundAmountMinor,
      paidAmountMinor: event.paidAmountMinor,
    });
    void sendAdminAlert('Creem 部分退款待人工核对（未自动停用）', {
      externalOrderId: event.externalOrderId,
      orderId: order.id,
      refundAmountMinor: String(event.refundAmountMinor ?? 'unknown'),
      paidAmountMinor: String(event.paidAmountMinor ?? 'unknown'),
    });
    return NextResponse.json({ received: true, manualReview: true });
  }

  await db.transaction(async (tx) => {
    await tx.update(orders).set({ status: 'refunded' })
      .where(and(eq(orders.id, order.id), eq(orders.status, 'paid')));
    await tx.update(licenseKeys).set({ status: 'revoked' })
      .where(eq(licenseKeys.orderId, order.id));
    // 踢已激活设备：按本订单子码覆盖的产品 + 买家邮箱撤销设备行。
    const codes = await tx.select({ productId: softwareLicenseCodes.productId })
      .from(softwareLicenseCodes)
      .innerJoin(licenseKeys, eq(licenseKeys.id, softwareLicenseCodes.sourceLicenseId))
      .where(eq(licenseKeys.orderId, order.id));
    for (const { productId } of codes) {
      await tx.update(softwareLicenseDevices)
        .set({ status: 'revoked', revokedAt: new Date().toISOString() })
        .where(and(
          eq(softwareLicenseDevices.productId, productId),
          eq(softwareLicenseDevices.email, order.email),
          eq(softwareLicenseDevices.status, 'active'),
        ));
    }
  });
  return NextResponse.json({ received: true, refunded: true });
}
