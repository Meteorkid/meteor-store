import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { and, desc, eq, inArray, sql } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db';
import { creemMistakeTerms, creemRefundQuotes, creemReversals, orders } from '../db/schema';
import { lockOrderCoverage } from '../software-licenses/service';
import { lockCreemOrder } from '../creem-reversals';
import { sendAdminAlert, sendCreemRefundQuote } from '../email';
import { netRefund, parseMinor, type RefundReview } from './money';
import { settleMistakeRefund } from './settlement';
import { DISCLOSURE_VERSION } from './terms';

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
type Order = typeof orders.$inferSelect;
type Terms = typeof creemMistakeTerms.$inferSelect;
type Quote = typeof creemRefundQuotes.$inferSelect;
const DAY = 86_400_000;
const digest = (token: string) => createHash('sha256').update(token).digest('hex');
const active = ['pending', 'approved', 'processing', 'settled'];
function validRequest(terms: Terms, requestedAt: string) {
  const received = Date.parse(requestedAt);
  const purchased = Date.parse(terms.purchasedAt);
  return received >= purchased && received <= purchased + 7 * DAY && received <= Date.now();
}
const expired = (quote: Quote) => Date.parse(quote.expiresAt) <= Date.now();
export class RefundReviewError extends Error {}

const orderId = z.uuid();
const quoteId = z.uuid();
export const staffAction = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('offer'), orderId, reason: z.literal('mistake'), requestedAt: z.iso.datetime(),
    paid: z.string().max(16), fee: z.string().max(16), currency: z.string().regex(/^[A-Z]{3}$/),
    billReference: z.string().trim().regex(/^[a-zA-Z0-9_-]{1,128}$/),
    verifiedFee: z.literal(true), eligibleOverseas: z.literal(true), voluntaryOnly: z.literal(true),
  }).strict(),
  z.object({ action: z.literal('cancel'), orderId, quoteId }).strict(),
  z.object({ action: z.literal('start'), orderId, quoteId }).strict(),
  z.object({ action: z.literal('release'), orderId, quoteId, noRefundIssued: z.literal(true) }).strict(),
  z.object({ action: z.literal('register'), orderId, quoteId, refundId: z.string().trim().regex(/^ref_[A-Za-z0-9_-]{1,124}$/) }).strict(),
]);

const token = z.string().regex(/^[a-f0-9]{64}$/);
export const buyerAction = z.discriminatedUnion('action', [
  z.object({ action: z.literal('review'), token }).strict(),
  z.object({ action: z.literal('decline'), token, quoteId }).strict(),
  z.object({ action: z.literal('approve'), token, quoteId, confirmed: z.literal(true),
    paidMinor: z.int().positive(), feeMinor: z.int().positive(), refundMinor: z.int().positive(),
    currency: z.string().length(3) }).strict(),
]);

function review(order: Order, terms: Terms, quote: Quote): RefundReview {
  const refundMinor = netRefund(terms.paidMinor, quote.feeMinor);
  if (refundMinor == null) throw new RefundReviewError('invalid-amount');
  return {
    quoteId: quote.id, orderId: order.id, productId: order.productId, expiresAt: quote.expiresAt,
    currency: terms.currency, paidMinor: terms.paidMinor, feeMinor: quote.feeMinor, refundMinor,
  };
}

function eligible(order: Order, terms: Terms) {
  return order.paymentMethod === 'creem' && order.paymentProvider === 'creem' && order.status === 'paid'
    && !!order.alipayTradeNo && order.deliveryStatus === 'emailed' && order.currency === 'USD'
    && terms.version === DISCLOSURE_VERSION && terms.country !== 'CN' && !terms.activatedAt;
}

/** 所有路径都先锁外部订单、再锁站内订单和告知记录，最后处理确认记录。 */
async function lockedOrder(tx: Tx, id: string) {
  const [source] = await tx.select({ external: orders.externalOrderId }).from(orders).where(eq(orders.id, id));
  if (!source?.external) throw new RefundReviewError('unavailable');
  await lockCreemOrder(tx, source.external);
  const [record] = await tx.select({ order: orders, terms: creemMistakeTerms }).from(orders)
    .innerJoin(creemMistakeTerms, eq(creemMistakeTerms.orderId, orders.id))
    .where(and(eq(orders.id, id), eq(orders.externalOrderId, source.external))).for('update');
  if (!record || record.order.status !== 'paid' || record.order.paymentProvider !== 'creem'
      || record.order.paymentMethod !== 'creem') throw new RefundReviewError('unavailable');
  const [receipt] = await tx.select({ id: creemReversals.fingerprint }).from(creemReversals)
    .where(eq(creemReversals.externalOrderId, source.external)).limit(1);
  return { ...record, hasReceipt: !!receipt };
}

async function createQuote(input: Extract<z.infer<typeof staffAction>, { action: 'offer' }>, adminId: string) {
  const secret = randomBytes(32).toString('hex');
  const { details, email } = await db.transaction(async tx => {
    const { order, terms, hasReceipt } = await lockedOrder(tx, input.orderId);
    const now = Date.now();
    // 以买家首次来信时间判定七天；重发不得重置窗口，管理员晚处理不影响资格。
    const received = terms.requestedAt ?? input.requestedAt;
    if (!eligible(order, terms) || hasReceipt || !validRequest(terms, received)) {
      throw new RefundReviewError('unavailable');
    }
    const feeMinor = parseMinor(input.fee, terms.currency);
    if (input.billReference !== order.alipayTradeNo) throw new RefundReviewError('wrong-transaction');
    if (input.currency !== terms.currency || parseMinor(input.paid, terms.currency) !== terms.paidMinor
        || !feeMinor || !netRefund(terms.paidMinor, feeMinor)) throw new RefundReviewError('invalid-amount');
    if (!terms.requestedAt) {
      await tx.update(creemMistakeTerms).set({ requestedAt: received }).where(eq(creemMistakeTerms.orderId, order.id));
    }
    const [quote] = await tx.insert(creemRefundQuotes).values({
      id: randomUUID(), orderId: order.id, createdBy: adminId, tokenHash: digest(secret),
      createdAt: new Date(now).toISOString(), expiresAt: new Date(now + 2 * DAY).toISOString(),
      billReference: input.billReference, feeMinor, status: 'pending',
    }).onConflictDoNothing().returning();
    if (!quote) throw new RefundReviewError('existing-quote');
    return { details: review(order, terms, quote), email: order.email };
  });
  try {
    await sendCreemRefundQuote({ ...details, email, token: secret });
  } catch {
    await db.update(creemRefundQuotes).set({ status: 'cancelled' }).where(and(
      eq(creemRefundQuotes.id, details.quoteId), eq(creemRefundQuotes.status, 'pending'),
    ));
    throw new RefundReviewError('email-failed');
  }
  return { status: 'pending', quoteId: details.quoteId };
}

export async function manageMistakeRefund(body: unknown, adminId: string) {
  const input = staffAction.parse(body);
  if (input.action === 'offer') return createQuote(input, adminId);
  return db.transaction(async tx => {
    const { order, terms, hasReceipt } = await lockedOrder(tx, input.orderId);
    const [quote] = await tx.select().from(creemRefundQuotes).where(and(
      eq(creemRefundQuotes.id, input.quoteId), eq(creemRefundQuotes.orderId, input.orderId),
    )).for('update');
    if (!quote) throw new RefundReviewError('unavailable');
    const where = eq(creemRefundQuotes.id, quote.id);
    if (input.action === 'cancel' || input.action === 'release') {
      const allowed = input.action === 'cancel'
        ? ['pending', 'approved'].includes(quote.status)
        : quote.status === 'processing' && quote.startedBy === adminId && !quote.refundId && !hasReceipt;
      if (!allowed) throw new RefundReviewError('unavailable');
      await tx.update(creemRefundQuotes).set({ status: 'cancelled' }).where(where);
      return { status: 'cancelled', quoteId: quote.id };
    }
    if (input.action === 'start') {
      if (quote.status !== 'approved' || !quote.decidedAt || hasReceipt || !eligible(order, terms)
          || expired(quote)) throw new RefundReviewError('unavailable');
      await lockOrderCoverage(tx, order);
      await tx.update(creemRefundQuotes).set({ status: 'processing', startedBy: adminId, startedAt: new Date().toISOString() }).where(where);
      return { status: 'processing', quoteId: quote.id };
    }
    // 编号录错时，只有已收到的有效回执能证明新编号。没有证据就不能改绑。
    if (quote.status !== 'processing' || quote.startedBy !== adminId || (quote.refundId && quote.refundId !== input.refundId && !hasReceipt)) {
      throw new RefundReviewError('unavailable');
    }
    await tx.update(creemRefundQuotes).set({ refundId: input.refundId }).where(where);
    const matched = await settleMistakeRefund(tx, order);
    if (!matched && hasReceipt) throw new RefundReviewError('mismatch');
    return { status: matched ? 'settled' : 'waiting', quoteId: quote.id };
  });
}

export async function answerMistakeRefund(body: unknown) {
  const input = buyerAction.parse(body);
  const result = await db.transaction(async tx => {
    const hash = digest(input.token);
    const [source] = await tx.select({ orderId: creemRefundQuotes.orderId }).from(creemRefundQuotes)
      .where(eq(creemRefundQuotes.tokenHash, hash));
    if (!source) throw new RefundReviewError('unavailable');
    const { order, terms, hasReceipt } = await lockedOrder(tx, source.orderId);
    const [quote] = await tx.select().from(creemRefundQuotes).where(eq(creemRefundQuotes.tokenHash, hash)).for('update');
    if (!quote || quote.status !== 'pending' || !eligible(order, terms) || hasReceipt
        || expired(quote)) throw new RefundReviewError('unavailable');
    const details = review(order, terms, quote);
    if (input.action === 'review') return { status: 'pending' as const, details };
    if (input.quoteId !== quote.id || (input.action === 'approve' && (input.paidMinor !== details.paidMinor
        || input.feeMinor !== details.feeMinor || input.refundMinor !== details.refundMinor || input.currency !== details.currency))) {
      throw new RefundReviewError('mismatch');
    }
    const status = input.action === 'approve' ? 'approved' as const : 'declined' as const;
    await tx.update(creemRefundQuotes).set({ status, decidedAt: new Date().toISOString() }).where(eq(creemRefundQuotes.id, quote.id));
    return { status, details };
  });
  if (result.status !== 'pending') {
    void sendAdminAlert('Creem 误购退款明细已收到买家回复', { orderId: result.details.orderId, status: result.status });
  }
  return result;
}

// 后台只下发操作所需的金额和进度。令牌摘要、账单凭据和管理员身份不发给浏览器。
export async function mistakeRefundViews(rows: Pick<Order, 'id' | 'paymentMethod' | 'status' | 'deliveryStatus'>[], viewerId?: string) {
  const ids = rows.filter(row => row.paymentMethod === 'creem').map(row => row.id);
  const views = new Map<string, MistakeRefundView>();
  if (!ids.length) return views;
  const items = await db.select({ terms: creemMistakeTerms, quote: creemRefundQuotes }).from(creemMistakeTerms)
    .leftJoin(creemRefundQuotes, eq(creemRefundQuotes.orderId, creemMistakeTerms.orderId))
    .where(inArray(creemMistakeTerms.orderId, ids))
    .orderBy(sql`case when ${creemRefundQuotes.status} in ('pending','approved','processing','settled') then 0 else 1 end`,
      desc(creemRefundQuotes.createdAt));
  for (const { terms, quote } of items) {
    const row = rows.find(o => o.id === terms.orderId);
    if (!row || views.has(row.id)) continue;
    const status = quote?.status;
    const canOffer = row.status === 'paid' && row.deliveryStatus === 'emailed' && !terms.activatedAt
      && (!status || !active.includes(status));
    views.set(row.id, {
      country: terms.country, currency: terms.currency, paidMinor: terms.paidMinor, canOffer,
      purchasedAt: terms.purchasedAt, requestedAt: terms.requestedAt,
      quote: quote && { id: quote.id, status: quote.status, feeMinor: quote.feeMinor, expiresAt: quote.expiresAt,
        refundId: quote.refundId, handling: !!viewerId && quote.startedBy === viewerId, needsReview: quote.needsReview,
        canStart: status === 'approved' && !expired(quote) && !terms.activatedAt },
    });
  }
  return views;
}

export type MistakeRefundView = {
  country: string; currency: string; paidMinor: number; canOffer: boolean;
  purchasedAt: string; requestedAt: string | null;
  quote: null | { id: string; status: Quote['status']; feeMinor: number; expiresAt: string; refundId: string | null; handling: boolean; needsReview: boolean; canStart: boolean };
};
