import { NextRequest, NextResponse } from 'next/server';
import type { orders } from '@/lib/db/schema';
import { findCreemOrder, recordCreemReversal, saveCreemOrder } from '@/lib/creem-reversals';
import { findCreemProduct, parseCreemEvent, verifyCreemSignature, type CreemEvent } from '@/lib/creem';
import { matchesCreemPrice } from '@/lib/pricing/checkout';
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
    const saved = await saveCreemOrder({
      id: crypto.randomUUID(),
      productId: mapping.productId,
      planName: mapping.planName,
      planId: 'lifetime',
      email: event.email,
      amountCny: null,
      paymentMethod: 'creem',
      paymentProvider: 'creem',
      alipayTradeNo: event.transactionId ?? null,
      externalOrderId: event.externalOrderId,
      currency: mapping.currency,
      amountMinor: event.paidAmountMinor,
      status: 'paid',
      paidAt: now,
      billingPeriod: 'lifetime',
      deliveryStatus: 'pending',
      accessToken: crypto.randomUUID(),
      createdAt: now,
    }, event.mistakeTerms);
    if (!saved) return NextResponse.json({ error: 'order unavailable' }, { status: 503 });
    return resumeDelivery(saved, mapping.productId, event);
  }

  const result = await recordCreemReversal(event);
  if (result.notify) {
    const subject = result.additional ? 'Creem 已结案订单收到新的退款或争议，请复核'
      : result.queued ? 'Creem 退款或争议已记录，等待匹配订单' : 'Creem 退款或争议待人工核对（未自动停用）';
    void sendAdminAlert(subject, {
      kind: event.kind,
      externalOrderId: event.externalOrderId,
      orderId: result.orderId ?? 'pending',
      refundCurrency: event.refundCurrency ?? 'unknown',
      refundAmountMinor: String(event.refundAmountMinor ?? 'unknown'),
      paidAmountMinor: String(event.paidAmountMinor ?? 'unknown'),
    });
  }
  if (result.queued) return NextResponse.json({ received: true, queued: true });
  if (result.manualReview) return NextResponse.json({ received: true, manualReview: true });
  return NextResponse.json({ received: true, ...result });
}

function resumeDelivery(saved: typeof orders.$inferSelect, productId: string, event: Extract<CreemEvent, { kind: 'checkout.completed' }>) {
  if ((saved.alipayTradeNo && saved.alipayTradeNo !== event.transactionId) ||
      saved.productId !== productId || saved.currency !== event.currency ||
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
