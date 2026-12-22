import { and, eq } from 'drizzle-orm';
import type { db } from '../db';
import { creemMistakeTerms, creemRefundQuotes, creemReversals, orders } from '../db/schema';
import { findCreemProduct } from '../creem';
import { finalizeRefund } from '../refund-finalization';
import { netRefund } from './money';

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** 由持有同一外部订单锁的回调或管理员核对调用，不能把普通部分退款当作终止授权。 */
export async function settleMistakeRefund(tx: Tx, order: typeof orders.$inferSelect) {
  if (order.status !== 'paid' || order.paymentProvider !== 'creem' || order.paymentMethod !== 'creem'
      || !order.externalOrderId || !order.alipayTradeNo) return false;
  const [pair] = await tx.select({ terms: creemMistakeTerms, quote: creemRefundQuotes })
    .from(creemRefundQuotes).innerJoin(creemMistakeTerms, eq(creemMistakeTerms.orderId, creemRefundQuotes.orderId))
    .where(and(eq(creemRefundQuotes.orderId, order.id), eq(creemRefundQuotes.status, 'processing'))).for('update');
  if (!pair) return false;
  const { terms, quote } = pair;
  if (!quote.decidedAt || !quote.startedAt) return false;
  const receipts = await tx.select({ evidence: creemReversals.evidence }).from(creemReversals)
    .where(eq(creemReversals.externalOrderId, order.externalOrderId));
  // 不能累加重投，也不能将先前的退款或争议碰巧相等的金额视为本次买家确认。
  if (!receipts.length) return false;
  const e = receipts[0].evidence;
  if (receipts.length !== 1 || terms.activatedAt || e.kind !== 'refund.created' || !e.confirmedPartial
      || !e.occurredAt || Date.parse(e.occurredAt) < Date.parse(quote.startedAt)
      || e.externalOrderId !== order.externalOrderId || e.transactionId !== order.alipayTradeNo
      || e.refundCurrency !== terms.currency || e.paidAmountMinor !== terms.paidMinor
      || e.refundAmountMinor !== netRefund(terms.paidMinor, quote.feeMinor)
      || (e.productId && findCreemProduct(e.productId)?.productId !== order.productId)
      || (e.orderPaidMinor != null && e.orderPaidMinor !== order.amountMinor)
      || (e.orderCurrency && e.orderCurrency !== order.currency)
      || (e.refundCurrency !== order.currency && !e.fxVerified)) {
    // 不匹配的是普通部分退款或争议，保留权益并释放新激活限制，不允许再发起退款。
    await tx.update(creemRefundQuotes).set({ needsReview: true }).where(eq(creemRefundQuotes.id, quote.id));
    return false;
  }
  // 金额、交易和时间均已吻合，仅差登记或更正编号时仍在办理中，避免纠错期间再次激活。
  if (!quote.refundId || e.reversalId !== quote.refundId) return false;
  if (!await finalizeRefund(tx, order.id)) return false;
  await tx.update(creemRefundQuotes).set({ status: 'settled', needsReview: false, settledAt: new Date().toISOString() })
    .where(eq(creemRefundQuotes.id, quote.id));
  return true;
}
