import { createHmac, timingSafeEqual } from 'node:crypto';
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

export const CREEM_PRODUCTS: readonly CreemProductMapping[] = [
  { creemProductId: 'prod_77EzXudqd58Jt7kPnURIAZ', productId: 'xnook', planName: 'Lifetime', currency: 'USD', amountMinor: 499 },
  { creemProductId: 'prod_4dxMFOdEesfuv45Lb4Rczu', productId: 'xisland', planName: 'Lifetime', currency: 'USD', amountMinor: 599 },
  { creemProductId: 'prod_1BKh1AqkaoTrbUZOmPX0RP', productId: MAC_DESKTOP_BUNDLE_ID, planName: 'Lifetime', currency: 'USD', amountMinor: 799 },
  { creemProductId: 'prod_2a96xb88Kb3VqtnkrhAJar', productId: PASS_PRODUCT_ID, planName: 'Lifetime', currency: 'USD', amountMinor: 999 },
] as const;

export function findCreemProduct(creemProductId: unknown): CreemProductMapping | undefined {
  if (typeof creemProductId !== 'string') return undefined;
  return CREEM_PRODUCTS.find((item) => item.creemProductId === creemProductId);
}

/** HMAC-SHA256 原始请求体验签，常量时间比较（官方文档：creem-signature 头）。 */
export function verifyCreemSignature(rawBody: string, signature: string | null, secret: string | undefined): boolean {
  if (!secret || !signature) return false;
  const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
  const received = signature.trim().toLowerCase();
  if (received.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(received), Buffer.from(expected));
}

type JsonRecord = Record<string, unknown>;
const record = (value: unknown): JsonRecord => (
  value && typeof value === 'object' && !Array.isArray(value) ? value as JsonRecord : {}
);
const str = (value: unknown): string | undefined => (
  typeof value === 'string' && value.trim() ? value.trim() : undefined
);
const num = (value: unknown): number | undefined => (
  typeof value === 'number' && Number.isFinite(value) ? value : undefined
);

export type CreemEvent =
  | {
      kind: 'checkout.completed';
      externalOrderId: string;
      creemProductId: string;
      email: string;
      currency: string;
      amountMinor: number;
    }
  | {
      kind: 'refund.created' | 'dispute.created';
      externalOrderId: string;
      /** 退款金额（最小单位）与币种；缺失时按全额处理需人工核对，见路由。 */
      refundAmountMinor?: number;
      refundCurrency?: string;
      /** 订单实付（同币种口径时可比）；缺失则无法判定全额/部分。 */
      paidAmountMinor?: number;
    }
  | { kind: 'ignored'; eventType: string };

/**
 * 防御式解析 Creem 事件体。官方文档样本字段：顶层 eventType + object；
 * checkout 对象含 order/product/customer 子对象，金额在 order.amount（最小单位）、
 * 币种 order.currency。沙盒联调时须以真实样本复核本解析（见方案验证清单）。
 */
export function parseCreemEvent(payload: unknown): CreemEvent | null {
  const root = record(payload);
  const eventType = str(root.eventType) ?? str(root.event_type) ?? str(root.type);
  if (!eventType) return null;
  const object = record(root.object ?? root.data ?? root);

  if (eventType === 'checkout.completed') {
    const order = record(object.order);
    const product = record(object.product);
    const customer = record(object.customer);
    const externalOrderId = str(order.id) ?? str(object.order_id);
    const creemProductId = str(product.id) ?? str(object.product_id) ?? str(order.product_id);
    const email = str(customer.email) ?? str(object.customer_email) ?? str(order.customer_email);
    const currency = (str(order.currency) ?? str(object.currency))?.toUpperCase();
    const amountMinor = num(order.amount) ?? num(object.amount);
    if (!externalOrderId || !creemProductId || !email || !currency || amountMinor === undefined) return null;
    return { kind: 'checkout.completed', externalOrderId, creemProductId, email: email.toLowerCase(), currency, amountMinor };
  }

  if (eventType === 'refund.created' || eventType === 'dispute.created') {
    const order = record(object.order);
    const transaction = record(object.transaction);
    const externalOrderId = str(order.id) ?? str(object.order_id) ?? str(transaction.order_id);
    if (!externalOrderId) return null;
    return {
      kind: eventType,
      externalOrderId,
      refundAmountMinor: num(object.refund_amount) ?? num(object.amount),
      refundCurrency: (str(object.refund_currency) ?? str(object.currency))?.toUpperCase(),
      paidAmountMinor: num(transaction.amount_paid) ?? num(order.amount_paid),
    };
  }

  return { kind: 'ignored', eventType };
}
