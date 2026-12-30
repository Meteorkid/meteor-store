import { and, desc, eq, ilike, inArray, ne, or, sql, type SQL } from 'drizzle-orm';
import { db } from './db';
import { orderAmounts } from './admin-order-amounts';
import {
  creemMistakeTerms,
  creemRefundQuotes,
  creemReversals,
  licenseKeys,
  orders,
  paymentRefundAttempts,
  softwareLicenseCodes,
  softwareLicenseTrials,
} from './db/schema';
import { PASS_GIFT_PAYMENT_METHOD } from '@/data/pass';
import { mistakeRefundViews } from './creem-refunds/service';
import { getPaymentRefundSummary, requestPaymentRefund } from './payment-refunds';

function escapeCommerceLike(input: string): string {
  return input.replace(/[\\%_]/g, (c) => `\\${c}`);
}

const amounts = orderAmounts();
const deliveryFailed = and(eq(orders.status, 'paid'), eq(orders.deliveryStatus, 'failed'))!;

export interface CommerceFilterOptions {
  query?: string;
  status?: string;
  method?: string;
  page?: number;
  pageSize?: number;
}

export interface CommerceInsights {
  summary: {
    cnyPaidTotal: number;
    cnyRefundedTotal: number;
    cnyPaidCount: number;
    usdPaidMinorTotal: number;
    internationalRefunds: { currency: string; minor: number }[];
    usdPaidCount: number;
    freeCount: number;
    deliveryFailedCount: number;
    giftCount: number;
    softwareCodeCount: number;
    trialCount: number;
  };
  softwareCodes: {
    id: string;
    productId: string;
    email: string;
    code: string;
    kind: string;
    sourceType: string;
    grantedAt: string;
  }[];
  softwareTrials: {
    id: string;
    productId: string;
    deviceId: string;
    startedAt: string;
  }[];
}

export async function listCommerceOperations(
  viewerId?: string,
  search?: string,
  options: CommerceFilterOptions = {},
) {
  const conditions: SQL[] = [];
  if (search) {
    conditions.push(and(
      eq(orders.paymentProvider, 'creem'),
      or(eq(orders.id, search), eq(orders.externalOrderId, search)),
    )!);
  }
  const q = options.query?.trim();
  if (q) {
    const pattern = `%${escapeCommerceLike(q)}%`;
    conditions.push(or(
      eq(orders.id, q),
      eq(orders.externalOrderId, q),
      ilike(orders.email, pattern),
      ilike(orders.productId, pattern),
      eq(orders.alipayTradeNo, q),
    )!);
  }
  if (options.status === 'positive') {
    conditions.push(amounts.paid);
  } else if (options.status === 'delivery-failed') {
    conditions.push(deliveryFailed);
  } else if (options.status && ['paid', 'pending', 'failed', 'refunded', 'revoked'].includes(options.status)) {
    conditions.push(eq(orders.status, options.status));
  }
  if (options.method && ['alipay', 'wechat', 'creem', 'free', PASS_GIFT_PAYMENT_METHOD].includes(options.method)) {
    conditions.push(eq(orders.paymentMethod, options.method));
  }
  const orderFilter = conditions.length > 0 ? and(...conditions) : undefined;
  const pageSize = Math.min(Math.max(options.pageSize ?? 100, 1), 100);
  const page = Math.max(options.page ?? 1, 1);

  const licenseFilter = search
    ? and(eq(orders.paymentProvider, 'creem'), or(eq(orders.id, search), eq(orders.externalOrderId, search)))
    : q
      ? or(
          ilike(licenseKeys.email, `%${escapeCommerceLike(q)}%`),
          ilike(licenseKeys.productId, `%${escapeCommerceLike(q)}%`),
          eq(licenseKeys.orderId, q),
          ilike(licenseKeys.key, `%${escapeCommerceLike(q)}%`),
        )
      : undefined;

  const [orderRows, orderCountRows, licenseRows] = await Promise.all([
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
    }).from(orders).where(orderFilter).orderBy(desc(orders.createdAt)).limit(pageSize).offset((page - 1) * pageSize),
    db.select({ total: sql<number>`count(*)::int` }).from(orders).where(orderFilter),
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
    }).from(licenseKeys).leftJoin(orders, eq(orders.id, licenseKeys.orderId)).where(licenseFilter).orderBy(desc(licenseKeys.createdAt)).limit(100),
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
    orderTotal: Number(orderCountRows[0]?.total ?? 0),
    page,
    pageSize,
  };
}

/** 分币种营收汇总与新软件授权码/试用记录（严禁把美元金额混入人民币合计）。 */
export async function getCommerceInsights(query?: string): Promise<CommerceInsights> {
  const q = query?.trim();
  const codeWhere = q
    ? or(
        ilike(softwareLicenseCodes.email, `%${escapeCommerceLike(q)}%`),
        ilike(softwareLicenseCodes.code, `%${escapeCommerceLike(q)}%`),
        ilike(softwareLicenseCodes.productId, `%${escapeCommerceLike(q)}%`),
      )
    : undefined;
  const trialWhere = q
    ? or(
        ilike(softwareLicenseTrials.deviceId, `%${escapeCommerceLike(q)}%`),
        ilike(softwareLicenseTrials.productId, `%${escapeCommerceLike(q)}%`),
      )
    : undefined;

  // 美元商品的实际扣款可能为日元等其他币种。按已核对的扣款币种汇总退款，
  // 仅结清的误购报价扣费用，旧订单没有结算记录时沿用订单原币金额。
  const refundCurrency = sql<string>`coalesce(${creemMistakeTerms.currency}, ${orders.currency})`;
  const [orderAgg, refunds, codeCountRows, trialCountRows, softwareCodes, softwareTrials] = await Promise.all([
    db.select({
      cnyPaidTotal: sql<number>`coalesce(sum(${orders.amountCny}) filter (where ${orders.status} = 'paid' and ${amounts.cny}), 0)::float8`,
      cnyRefundedTotal: sql<number>`coalesce(sum(${orders.amountCny}) filter (where ${orders.status} = 'refunded' and ${amounts.cny}), 0)::float8`,
      cnyPaidCount: sql<number>`count(*) filter (where ${orders.status} = 'paid' and ${amounts.cny})::int`,
      usdPaidMinorTotal: sql<number>`coalesce(sum(${orders.amountMinor}) filter (where ${orders.status} = 'paid' and ${amounts.usd}), 0)`,
      usdPaidCount: sql<number>`count(*) filter (where ${orders.status} = 'paid' and ${amounts.usd})::int`,
      freeCount: sql<number>`count(*) filter (where ${orders.status} = 'paid' and ${orders.paymentMethod} = 'free')::int`,
      deliveryFailedCount: sql<number>`count(*) filter (where ${deliveryFailed})::int`,
      giftCount: sql<number>`count(*) filter (where ${orders.status} = 'paid' and ${orders.paymentMethod} = ${PASS_GIFT_PAYMENT_METHOD})::int`,
    }).from(orders),
    db.select({
      currency: refundCurrency,
      minor: sql<number>`sum(coalesce(${creemMistakeTerms.paidMinor}, ${orders.amountMinor}) - coalesce(${creemRefundQuotes.feeMinor}, 0))`,
    }).from(orders)
      .leftJoin(creemMistakeTerms, eq(creemMistakeTerms.orderId, orders.id))
      .leftJoin(creemRefundQuotes, and(
        eq(creemRefundQuotes.orderId, creemMistakeTerms.orderId),
        eq(creemRefundQuotes.status, 'settled'),
      ))
      .where(and(eq(orders.status, 'refunded'), amounts.usd))
      .groupBy(refundCurrency)
      .orderBy(refundCurrency),
    db.select({ total: sql<number>`count(*)::int` }).from(softwareLicenseCodes),
    db.select({ total: sql<number>`count(*)::int` }).from(softwareLicenseTrials),
    db.select({
      id: softwareLicenseCodes.id,
      productId: softwareLicenseCodes.productId,
      email: softwareLicenseCodes.email,
      code: softwareLicenseCodes.code,
      kind: softwareLicenseCodes.kind,
      sourceType: softwareLicenseCodes.sourceType,
      grantedAt: softwareLicenseCodes.grantedAt,
    }).from(softwareLicenseCodes).where(codeWhere).orderBy(desc(softwareLicenseCodes.createdAt)).limit(50),
    db.select({
      id: softwareLicenseTrials.id,
      productId: softwareLicenseTrials.productId,
      deviceId: softwareLicenseTrials.deviceId,
      startedAt: softwareLicenseTrials.startedAt,
    }).from(softwareLicenseTrials).where(trialWhere).orderBy(desc(softwareLicenseTrials.startedAt)).limit(50),
  ]);

  const agg = orderAgg[0];
  return {
    summary: {
      cnyPaidTotal: Number(agg?.cnyPaidTotal ?? 0),
      cnyRefundedTotal: Number(agg?.cnyRefundedTotal ?? 0),
      cnyPaidCount: Number(agg?.cnyPaidCount ?? 0),
      usdPaidMinorTotal: Number(agg?.usdPaidMinorTotal ?? 0),
      internationalRefunds: refunds.map(row => ({ currency: row.currency, minor: Number(row.minor) })),
      usdPaidCount: Number(agg?.usdPaidCount ?? 0),
      freeCount: Number(agg?.freeCount ?? 0),
      deliveryFailedCount: Number(agg?.deliveryFailedCount ?? 0),
      giftCount: Number(agg?.giftCount ?? 0),
      softwareCodeCount: Number(codeCountRows[0]?.total ?? 0),
      trialCount: Number(trialCountRows[0]?.total ?? 0),
    },
    softwareCodes,
    softwareTrials,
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
