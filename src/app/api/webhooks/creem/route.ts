import { NextRequest, NextResponse } from 'next/server';
import { and, eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { licenseKeys, orders } from '@/lib/db/schema';
import { findCreemProduct, isFullCreemReversal, parseCreemEvent, verifyCreemSignature, type CreemEvent } from '@/lib/creem';
import { matchesCreemPrice } from '@/lib/pricing/checkout';
import { revokeUncoveredOrderDevices } from '@/lib/software-licenses/service';
import { sendAdminAlert } from '@/lib/email';
import { fulfillOrder } from '@/lib/order-fulfillment';

/**
 * Creem webhook（自有激活码方案）。
 * - 验签不过 401，不解析业务；secret 未配置 503（不静默放行）。
 * - 幂等锚点是 Creem order id（external_order_id 唯一），不按 event id：
 *   自动重试保 event id、手动重发换新 event id，同一订单只发一次码一封邮件。
 * - 发码只认本 webhook，success_url 回跳不作付款凭证。
 * - 退款/拒付：全额才自动撤销授权，部分退款只告警人工核对。
 */
export async function POST(request: NextRequest) {
  const secret = process.env.CREEM_WEBHOOK_SECRET;
  if (!secret?.trim()) {
    console.error('Creem webhook: CREEM_WEBHOOK_SECRET not configured');
    return NextResponse.json({ error: 'webhook not configured' }, { status: 503 });
  }

  const rawBody = new Uint8Array(await request.arrayBuffer());
  if (!verifyCreemSignature(rawBody, request.headers.get('creem-signature'), secret)) {
    console.error('Creem webhook: invalid signature');
    return NextResponse.json({ error: 'invalid signature' }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(rawBody));
  } catch {
    return NextResponse.json({ error: 'invalid json' }, { status: 400 });
  }

  const event = parseCreemEvent(payload);
  if (!event) {
    console.error('Creem webhook: unparseable event');
    return NextResponse.json({ error: 'unparseable event' }, { status: 400 });
  }
  if (event.kind === 'ignored') {
    return NextResponse.json({ received: true, ignored: true });
  }

  try {
    return await processPayment(event);
  } catch {
    // 数据库异常可能包含原始参数，不向日志或调用方输出。
    console.error('Creem webhook: processing failed', event.kind);
    return NextResponse.json({ error: 'processing failed' }, { status: 503 });
  }
}

function findCreemOrder(externalOrderId: string) {
  return db.select().from(orders).where(and(
    eq(orders.externalOrderId, externalOrderId), eq(orders.paymentProvider, 'creem'),
  )).limit(1);
}

async function processPayment(event: Exclude<CreemEvent, { kind: 'ignored' }>) {
  if (event.kind === 'checkout.completed') {
    const mapping = findCreemProduct(event.creemProductId);
    const knownProduct = mapping && event.currency === mapping.currency;
    const match = knownProduct && await matchesCreemPrice(mapping.productId, event);
    if (match !== true && knownProduct) {
      // 原单已落库时，重投必须按原单的产品、币种、实付、邮箱核对。绝不按新价重建旧单。
      const [saved] = await findCreemOrder(event.externalOrderId);
      if (saved) return resumeDelivery(saved, mapping.productId, event);
    }
    if (match === 'pending') return NextResponse.json({ error: 'price sync pending' }, { status: 503 });
    if (!mapping || !match) {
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
    // 唯一约束兜底并发投递。重试仍须核对原单并恢复失败的邮件交付。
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
      amountMinor: event.paidAmountMinor,
      status: 'paid',
      paidAt: now,
      billingPeriod: 'lifetime',
      deliveryStatus: 'pending',
      accessToken: crypto.randomUUID(),
      createdAt: now,
    }).onConflictDoNothing({ target: orders.externalOrderId }).returning({ id: orders.id });

    if (inserted[0]) return deliver(inserted[0].id, event.externalOrderId);
    const [saved] = await findCreemOrder(event.externalOrderId);
    if (!saved) return NextResponse.json({ error: 'order unavailable' }, { status: 503 });
    return resumeDelivery(saved, mapping.productId, event);
  }

  // refund.created / dispute.created
  const [order] = await findCreemOrder(event.externalOrderId);
  if (!order) {
    console.error('Creem webhook: refund/dispute for unknown order', event.externalOrderId);
    void sendAdminAlert('Creem 退款/拒付找不到订单', { externalOrderId: event.externalOrderId, kind: event.kind });
    // 退款通知可能先于付款通知送达，留给平台重试和告警核对。
    return NextResponse.json({ error: 'unknown order' }, { status: 503 });
  }
  if (order.status === 'refunded') {
    return NextResponse.json({ received: true, alreadyRefunded: true });
  }

  if (order.status !== 'paid' || !isFullCreemReversal(event, order)) {
    console.warn('Creem webhook: partial/unknown refund, manual review', {
      externalOrderId: event.externalOrderId,
      refundAmountMinor: event.refundAmountMinor,
      paidAmountMinor: event.paidAmountMinor,
    });
    void sendAdminAlert('Creem 退款或争议待人工核对（未自动停用）', {
      kind: event.kind,
      refundCurrency: event.refundCurrency ?? 'unknown',
      externalOrderId: event.externalOrderId,
      orderId: order.id,
      refundAmountMinor: String(event.refundAmountMinor ?? 'unknown'),
      paidAmountMinor: String(event.paidAmountMinor ?? 'unknown'),
    });
    return NextResponse.json({ received: true, manualReview: true });
  }

  await db.transaction(async (tx) => {
    const [changed] = await tx.update(orders).set({ status: 'refunded' })
      .where(and(eq(orders.id, order.id), eq(orders.status, 'paid'), eq(orders.paymentProvider, 'creem')))
      .returning({ id: orders.id });
    if (!changed) return;
    await tx.update(licenseKeys).set({ status: 'revoked' })
      .where(eq(licenseKeys.orderId, order.id));
    await revokeUncoveredOrderDevices(tx, order);
  });
  return NextResponse.json({ received: true, refunded: true });
}

function resumeDelivery(saved: typeof orders.$inferSelect, productId: string, event: Extract<CreemEvent, { kind: 'checkout.completed' }>) {
  if (saved.productId !== productId || saved.currency !== event.currency ||
      saved.amountMinor !== event.paidAmountMinor || saved.email !== event.email) {
    void sendAdminAlert('Creem 重放与原订单不一致', { orderId: saved.id });
    return NextResponse.json({ error: 'order conflict' }, { status: 409 });
  }
  if (saved.status !== 'paid' || saved.deliveryStatus === 'emailed') {
    return NextResponse.json({ received: true, duplicate: true });
  }
  return deliver(saved.id, event.externalOrderId);
}

async function deliver(orderId: string, externalOrderId: string) {
  // 并发回调由原子认领兜底。发信失败时保留原订单和码，允许 Creem 重新投递。
  const result = await fulfillOrder(orderId);
  if (result.status === 'failed') {
    void sendAdminAlert('Creem 订单交付失败，等待重试', { orderId });
    return NextResponse.json({ error: 'delivery failed' }, { status: 503 });
  }
  if (result.status === 'skipped') {
    // 另一进程可能在认领后退出。尚未完成的交付不能向 Creem 确认成功。
    const [current] = await findCreemOrder(externalOrderId);
    if (!current || (current.status === 'paid' && current.deliveryStatus !== 'emailed')) {
      return NextResponse.json({ error: 'delivery pending' }, { status: 503 });
    }
  }
  return NextResponse.json({ received: true });
}
