import { createHmac, timingSafeEqual } from 'node:crypto';
import { DISCLOSURE_FIELD, verifyDisclosure } from './creem-refunds/terms';
import { MAC_DESKTOP_BUNDLE_ID } from '@/data/mac-desktop-bundle';
import { PASS_PRODUCT_ID } from '@/data/pass';

/**
 * Creem 海外收款（自有激活码方案，2026-12-18 定版）。
 * 产品映射写死服务端白名单：webhook 只认 Creem 产品 ID 查表，
 * 不信任请求体自报的产品名/金额；查不到或金额币种对不上直接拒绝发码。
 */
export interface CreemProductMapping {
  creemProductId: string;
  productId: string;
  planName: string;
  currency: 'USD';
  amountMinor: number;
}

export const CREEM_PRODUCTS = [
  { creemProductId: 'prod_77EzXudqd58Jt7kPnURIAZ', productId: 'xnook', planName: 'Lifetime', currency: 'USD', amountMinor: 499 },
  { creemProductId: 'prod_4dxMFOdEesfuv45Lb4Rczu', productId: 'xisland', planName: 'Lifetime', currency: 'USD', amountMinor: 599 },
  { creemProductId: 'prod_1BKh1AqkaoTrbUZOmPX0RP', productId: MAC_DESKTOP_BUNDLE_ID, planName: 'Lifetime', currency: 'USD', amountMinor: 799 },
  { creemProductId: 'prod_2a96xb88Kb3VqtnkrhAJar', productId: PASS_PRODUCT_ID, planName: 'Lifetime', currency: 'USD', amountMinor: 999 },
] as const satisfies readonly CreemProductMapping[];

export function findCreemProduct(creemProductId: unknown): CreemProductMapping | undefined {
  if (typeof creemProductId !== 'string') return undefined;
  return CREEM_PRODUCTS.find((item) => item.creemProductId === creemProductId);
}

/** 用原始请求体验签，只接受完整的十六进制摘要。 */
export function verifyCreemSignature(rawBody: string | Uint8Array, signature: string | null, secret: string | undefined): boolean {
  const hex = signature?.trim();
  if (!secret?.trim() || !hex || !/^[0-9a-f]{64}$/i.test(hex)) return false;
  const expected = createHmac('sha256', secret).update(rawBody).digest();
  return timingSafeEqual(Buffer.from(hex, 'hex'), expected);
}

type JsonRecord = Record<string, unknown>;
const record = (value: unknown): JsonRecord => (
  value && typeof value === 'object' && !Array.isArray(value) ? value as JsonRecord : {}
);
const str = (value: unknown) => typeof value === 'string' && value.trim() ? value.trim() : undefined;
// 与 orders.amount_minor 的 PostgreSQL integer 范围一致。
const money = (value: unknown) => (
  typeof value === 'number' && Number.isSafeInteger(value) && value > 0 && value <= 2_147_483_647
    ? value : undefined
);
const currency = (value: unknown) => {
  const code = str(value)?.toUpperCase();
  return code && /^[A-Z]{3}$/.test(code) ? code : undefined;
};

// 同一引用可能是 ID 或展开对象，冲突时不能任取其中一个。
function reference(...values: unknown[]): string | undefined {
  const ids = values.filter(v => v != null).map(v => str(v) ?? str(record(v).id));
  const first = ids[0];
  return first && /^[a-zA-Z0-9_-]{1,128}$/.test(first) && ids.every(id => id === first) ? first : undefined;
}

type Checkout = {
  kind: 'checkout.completed';
  externalOrderId: string;
  creemProductId: string;
  email: string;
  currency: string;
  amountMinor: number;
  paidAmountMinor: number;
  transactionId?: string;
  orderedAt?: string;
  mistakeTerms?: {
    proofId: string; version: string; acceptedAt: string; purchasedAt: string;
    country: string; currency: string; paidMinor: number;
  };
  discountId?: string;
  discountMinor?: number;
};

export type CreemReversal = {
  reversalId?: string;
  transactionId?: string;
  fxVerified: boolean;
  kind: 'refund.created' | 'dispute.created';
  externalOrderId: string;
  productId?: string;
  refundAmountMinor?: number;
  refundCurrency?: string;
  paidAmountMinor?: number;
  orderCurrency?: string;
  orderPaidMinor?: number;
  confirmedFull: boolean;
  confirmedPartial?: boolean;
  occurredAt?: string;
};

export type CreemEvent = Checkout | CreemReversal | { kind: 'ignored'; eventType: string };

function parseCheckout(checkout: JsonRecord, order: JsonRecord): Checkout | null {
  const product = record(checkout.product);
  const customer = record(checkout.customer);
  const externalOrderId = reference(checkout.order, checkout.order_id);
  const creemProductId = reference(checkout.product, checkout.product_id, order.product, order.product_id);
  const transactionRefs = [order.transaction, order.transaction_id, checkout.transaction, checkout.transaction_id];
  const transactionId = reference(...transactionRefs);
  if (transactionRefs.some(value => value != null) && !transactionId) return null;
  const email = str(customer.email ?? checkout.customer_email ?? order.customer_email)?.toLowerCase();
  const code = currency(order.currency);
  if (!externalOrderId || !creemProductId || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !code) return null;
  if (checkout.status !== 'completed' || order.status !== 'paid' || checkout.subscription != null ||
      (checkout.units != null && checkout.units !== 1) || order.type === 'recurring' ||
      (checkout.customer != null && order.customer != null && !reference(checkout.customer, order.customer)) ||
      (product.billing_type != null && product.billing_type !== 'onetime') ||
      (product.currency != null && currency(product.currency) !== code)) return null;

  // 只接收单件买断。订单金额以产品币种记账，不能把本地扣款的 fx_* 当成美元。
  const amount = money(order.amount);
  const paid = money(order.amount_paid);
  const tax = order.tax_amount == null || order.tax_amount === 0 ? 0 : money(order.tax_amount);
  const discount = order.discount_amount == null || order.discount_amount === 0 ? 0 : money(order.discount_amount);
  const discountId = reference(order.discount, checkout.discount);
  if (!amount || !paid || tax === undefined || discount === undefined || discount >= amount ||
      (discount ? !discountId : order.discount != null || checkout.discount != null) ||
      (product.price != null && amount !== money(product.price)) ||
      (order.amount_due != null && paid !== money(order.amount_due))) return null;
  const subtotal = amount - discount;
  const inclusive = paid === subtotal && tax <= paid;
  const exclusive = paid === subtotal + tax;
  if ((!inclusive && !exclusive) || (product.tax_mode === 'exclusive' && !exclusive)
      || (product.tax_mode === 'inclusive' && !inclusive)) return null;

  const timestamp = str(order.created_at ?? checkout.created_at);
  const orderedAt = timestamp && Number.isFinite(Date.parse(timestamp)) ? new Date(timestamp).toISOString() : undefined;
  // 只有首次成交时有签名告知凭证、境外付款资料和可核对的扣款币种时才适用。
  // 缺失或冲突只排除扣费资格，不妨碍原有订单交付。
  const country = str(customer.country)?.toUpperCase();
  const countryRefs = [order.tax_country, record(order.transaction).tax_country, record(checkout.transaction).tax_country];
  const consistentCountry = countryRefs.every(value => value == null || str(value)?.toUpperCase() === country);
  const usesFx = order.fx_currency != null || order.fx_amount_paid != null;
  const charge = usesFx ? money(order.fx_amount_paid) : paid;
  const chargeCurrency = usesFx ? currency(order.fx_currency) : code;
  const proof = verifyDisclosure(record(checkout.metadata)[DISCLOSURE_FIELD], {
    email, product: creemProductId, amount: subtotal,
  }, Date.parse(orderedAt ?? ''));
  const mistakeTerms = proof && orderedAt && Date.parse(orderedAt) <= Date.now() + 60_000 && transactionId
    && consistentCountry && country && /^[A-Z]{2}$/.test(country) && country !== 'CN' && country !== 'ZZ'
    && new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' }).of(country)
    && charge && chargeCurrency && Intl.supportedValuesOf('currency').includes(chargeCurrency)
    && (chargeCurrency !== code || charge === paid)
    ? { ...proof, country, purchasedAt: orderedAt, currency: chargeCurrency, paidMinor: charge } : undefined;
  return {
    ...(mistakeTerms ? { mistakeTerms } : {}),
    kind: 'checkout.completed', externalOrderId, creemProductId, email, currency: code, amountMinor: amount, paidAmountMinor: paid,
    ...(transactionId ? { transactionId } : {}),
    ...(discount ? { discountId, discountMinor: discount } : {}),
    ...(orderedAt ? { orderedAt } : {}),
  };
}

function parseReversal(kind: CreemReversal['kind'], object: JsonRecord, order: JsonRecord, transaction: JsonRecord): CreemReversal | null {
  const externalOrderId = reference(object.order, object.order_id, transaction.order, transaction.order_id);
  if (!externalOrderId) return null;
  const transactionRefs = [order.transaction, order.transaction_id, transaction.id, object.transaction_id];
  const transactionId = reference(...transactionRefs);
  if (transactionRefs.some(value => value != null) && !transactionId) return null;
  const reversalId = reference(object.id);
  const refund = kind === 'refund.created';
  const refundAmountMinor = money(refund ? object.refund_amount : object.amount);
  const refundCurrency = currency(refund ? object.refund_currency : object.currency);
  // Creem 的退款和 transaction 使用扣款币种。order.amount_paid 仅用于与站内订单核对。
  const paidAmountMinor = money(transaction.amount_paid);
  const orderCurrency = currency(order.currency);
  const orderPaidMinor = money(order.amount_paid);
  const productRefs = [order.product, order.product_id, record(object.checkout).product];
  const productId = reference(...productRefs);
  const succeeded = refund
    ? object.status === 'succeeded' && (transaction.status == null || transaction.status === 'refunded')
    : transaction.status === 'chargeback';
  const fxVerified = !!refundCurrency && !!paidAmountMinor && currency(order.fx_currency) === refundCurrency
    && money(order.fx_amount_paid) === paidAmountMinor;
  const consistent = !!refundCurrency && refundCurrency === currency(transaction.currency)
    && !!paidAmountMinor && !!refundAmountMinor
    && (order.amount_paid == null || !!orderPaidMinor)
    && (order.currency == null || !!orderCurrency)
    && (order.fx_currency == null || currency(order.fx_currency) === refundCurrency)
    && (order.fx_amount_paid == null || money(order.fx_amount_paid) === paidAmountMinor)
    && (productId != null || productRefs.every(value => value == null));

  const confirmedFull = consistent && succeeded && refundAmountMinor === paidAmountMinor
    && (transaction.refunded_amount == null || money(transaction.refunded_amount) === paidAmountMinor);
  // 只有单次、已成功且可核对原交易的部分退款才允许与买家同意的明细配对。
  const confirmedPartial = consistent && refund && object.status === 'succeeded'
    && transaction.status === 'partially_refunded' && !!transaction.id && !!reversalId
    && refundAmountMinor < paidAmountMinor && money(transaction.refunded_amount) === refundAmountMinor;
  const created = object.created_at;
  const at = typeof created === 'number' ? created : typeof created === 'string' ? Date.parse(created) : NaN;
  const occurredAt = at > 0 && at <= Date.now() + 60_000 ? new Date(at).toISOString() : undefined;
  return { kind, externalOrderId, reversalId, transactionId, fxVerified, productId, refundAmountMinor,
    refundCurrency, paidAmountMinor, orderCurrency, orderPaidMinor, confirmedFull,
    ...(confirmedPartial ? { confirmedPartial: true, occurredAt } : {}) };
}

/** 与 https://docs.creem.io/code/webhooks 对照。禁止用标价代替实付，或用订单币种推测退款币种。 */
export function parseCreemEvent(payload: unknown): CreemEvent | null {
  const root = record(payload);
  const eventType = str(root.eventType) ?? str(root.event_type) ?? str(root.type);
  if (!eventType) return null;
  const object = record(root.object ?? root.data ?? root);
  const order = record(object.order);
  const transaction = record(object.transaction);
  if ([root, object, order, transaction, record(object.product), record(order.transaction), record(object.checkout)].some(item =>
    item.mode != null && item.mode !== 'prod' && item.mode !== 'live' && item.mode !== 'production')) return null;

  if (eventType === 'checkout.completed') return parseCheckout(object, order);
  if (eventType === 'refund.created' || eventType === 'dispute.created') return parseReversal(eventType, object, order, transaction);
  return { kind: 'ignored', eventType };
}

export function isFullCreemReversal(event: CreemReversal, order: { productId: string; alipayTradeNo?: string | null; currency: string | null; amountMinor: number | null }) {
  if (!event.confirmedFull || !order.amountMinor || order.currency !== 'USD') return false;
  if (order.alipayTradeNo && event.transactionId !== order.alipayTradeNo) return false;
  if (event.productId && findCreemProduct(event.productId)?.productId !== order.productId) return false;
  if (event.orderCurrency && event.orderCurrency !== order.currency) return false;
  if (event.orderPaidMinor != null && event.orderPaidMinor !== order.amountMinor) return false;
  return event.refundCurrency === order.currency
    ? event.paidAmountMinor === order.amountMinor
    : event.fxVerified && event.orderCurrency === order.currency && event.orderPaidMinor === order.amountMinor;
}
