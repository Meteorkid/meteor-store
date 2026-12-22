import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

export const DISCLOSURE_VERSION = 'mistake-v1';
export const DISCLOSURE_FIELD = 'meteor_refund';
type Purchase = { product: string; amount: number; email: string };

// Share 链接的 metadata 可被修改，不能直接信任其中的版本或金额。链接不携带邮箱明文。
function signature(proof: string, purchase: Purchase) {
  const secret = process.env.JWT_SECRET;
  if (!secret?.trim()) throw new Error('Checkout signing unavailable');
  return createHmac('sha256', secret)
    .update(JSON.stringify(['creem:refund-disclosure', proof, purchase.product, purchase.amount, purchase.email.trim().toLowerCase()]))
    .digest('base64url');
}

export function createDisclosure(purchase: Purchase, now = Date.now()) {
  const proof = `${DISCLOSURE_VERSION}.${now}.${randomUUID()}`;
  return `${proof}.${signature(proof, purchase)}`;
}

export function verifyDisclosure(value: unknown, purchase: Purchase, orderedAt: number) {
  if (!process.env.JWT_SECRET?.trim() || typeof value !== 'string' || value.length > 140 || !Number.isFinite(orderedAt)) return null;
  const [version, time, id, mac, ...extra] = value.split('.');
  if (version !== DISCLOSURE_VERSION || !/^\d{13}$/.test(time) || !/^[0-9a-f-]{36}$/.test(id)
      || !/^[\w-]{43}$/.test(mac) || extra.length || orderedAt < Number(time)
      || orderedAt - Number(time) > 86400000) return null;
  const expected = signature([version, time, id].join('.'), purchase);
  if (!timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null;
  return { version, proofId: id, acceptedAt: new Date(Number(time)).toISOString() };
}
