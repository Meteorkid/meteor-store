import crypto from 'crypto';
import { getSiteUrl } from './constants';

const BASE_URL = 'https://api.mch.weixin.qq.com';

// 微信支付 API v3 客户端。
//
// 与支付宝不同，微信支付走 JSON over HTTPS，请求头部用商户 API 私钥做
// RSA-SHA256 签名（WECHATPAY2-SHA256-RSA2048），回调与响应用平台公钥验签，
// 回调内容用 API v3 密钥做 AES-256-GCM 解密。所有调用都在服务端发起，
// 浏览器从不直连微信，因此无需放宽站点 CSP 的 connect-src。

/** 将密钥/证书公钥规范化为 PEM 格式（兼容裸 base64 / 已带 PEM 头）。 */
function normalizePem(key: string, type: 'PRIVATE' | 'PUBLIC' | 'CERT'): string {
  if (!key) return '';
  const k = key.trim().replace(/\\n/g, '\n');
  if (k.includes('-----BEGIN')) return k;
  const body = k.replace(/\s+/g, '').match(/.{1,64}/g)?.join('\n') ?? '';
  if (type === 'PRIVATE') {
    // 商户 API 私钥官方只发 PKCS#8，但兼容 PKCS#1 以防复制格式差异
    for (const header of ['PRIVATE KEY', 'RSA PRIVATE KEY']) {
      const pem = `-----BEGIN ${header}-----\n${body}\n-----END ${header}-----`;
      try {
        crypto.createPrivateKey(pem);
        return pem;
      } catch {
        // 尝试下一种格式
      }
    }
    throw new Error('WECHAT_PRIVATE_KEY 无法解析：既不是 PKCS#8 也不是 PKCS#1 格式');
  }
  const header = type === 'CERT' ? 'CERTIFICATE' : 'PUBLIC KEY';
  return `-----BEGIN ${header}-----\n${body}\n-----END ${header}-----`;
}

function getWechatConfig() {
  return {
    mchid: process.env.WECHAT_MCHID || '',
    appid: process.env.WECHAT_APPID || '',
    privateKey: normalizePem(process.env.WECHAT_PRIVATE_KEY || '', 'PRIVATE'),
    serialNo: process.env.WECHAT_SERIAL_NO || '',
    apiV3Key: process.env.WECHAT_API_V3_KEY || '',
    platformPublicKey: normalizePem(process.env.WECHAT_PLATFORM_PUBLIC_KEY || '', 'PUBLIC'),
    // 平台公钥模式下的公钥 ID（PUB_KEY_ID_xxx）。配置后校验响应头 Wechatpay-Serial 一致。
    platformPublicKeyId: process.env.WECHAT_PLATFORM_PUBLIC_KEY_ID || '',
    notifyUrl: `${getCanonicalSiteUrl()}/api/payment/wechat/notify`,
  };
}

function getCanonicalSiteUrl(): string {
  const site = new URL(getSiteUrl());
  // 生产主域名由 Vercel 规范到 www。回调地址本身不能依赖 308 跳转，
  // 否则微信支付收不到回调。
  const canonicalHost = `www.${site.hostname.replace(/^www\./, '')}`;
  if (site.hostname !== canonicalHost) site.hostname = canonicalHost;
  return site.origin;
}

/** 下单或退款前确认微信支付所需配置全部可用。 */
export function isWechatConfigured(): boolean {
  try {
    const config = getWechatConfig();
    return Boolean(
      config.mchid &&
      config.appid &&
      config.privateKey &&
      config.serialNo &&
      config.apiV3Key &&
      config.platformPublicKey &&
      config.notifyUrl,
    );
  } catch {
    return false;
  }
}

/**
 * 构造请求头里的 Authorization 签名。
 * 签名串：`METHOD\nURL(含查询串)\nTIMESTAMP\nNONCE\nBODY\n`，用商户 API 私钥 RSA-SHA256 签名。
 */
function buildAuthHeader(
  method: string,
  url: string,
  body: string,
): { authorization: string; nonce: string; timestamp: string } {
  const config = getWechatConfig();
  const nonce = crypto.randomBytes(16).toString('hex');
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const message = `${method}\n${url}\n${timestamp}\n${nonce}\n${body}\n`;
  const signature = crypto.createSign('RSA-SHA256').update(message).sign(config.privateKey, 'base64');
  return {
    authorization:
      `WECHATPAY2-SHA256-RSA2048 mchid="${config.mchid}",` +
      `nonce_str="${nonce}",timestamp="${timestamp}",serial_no="${config.serialNo}",` +
      `signature="${signature}"`,
    nonce,
    timestamp,
  };
}

/** 用平台公钥校验微信响应/回调的 Wechatpay-Signature。 */
function verifyPlatformSignature(rawBody: string, headers: Headers): boolean {
  const config = getWechatConfig();
  const timestamp = headers.get('wechatpay-timestamp') || '';
  const nonce = headers.get('wechatpay-nonce') || '';
  const signature = headers.get('wechatpay-signature') || '';
  if (!timestamp || !nonce || !signature) return false;
  // 防重放：超过 5 分钟的签名直接拒绝
  if (!/^\d+$/.test(timestamp) || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  // 平台公钥模式：响应头 Wechatpay-Serial 携带公钥 ID，配置后必须与之一致
  const serial = headers.get('wechatpay-serial') || '';
  if (config.platformPublicKeyId && serial !== config.platformPublicKeyId) {
    return false;
  }
  try {
    const message = `${timestamp}\n${nonce}\n${rawBody}\n`;
    return crypto
      .createVerify('RSA-SHA256')
      .update(message)
      .verify(config.platformPublicKey, signature, 'base64');
  } catch {
    return false;
  }
}

/** 用 API v3 密钥对回调的 AES-256-GCM 密文解密。 */
function decryptResource(resource: {
  ciphertext: string;
  nonce: string;
  associated_data?: string;
}): Record<string, unknown> {
  const config = getWechatConfig();
  const key = Buffer.from(config.apiV3Key, 'utf8');
  if (key.length !== 32) throw new Error('WECHAT_API_V3_KEY 必须是 32 字节（32 位字符）');
  const ciphertext = Buffer.from(resource.ciphertext, 'base64');
  const authTag = ciphertext.subarray(ciphertext.length - 16);
  const data = ciphertext.subarray(0, ciphertext.length - 16);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(resource.nonce, 'utf8'));
  decipher.setAuthTag(authTag);
  if (resource.associated_data) decipher.setAAD(Buffer.from(resource.associated_data, 'utf8'));
  const plaintext = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
  return JSON.parse(plaintext) as Record<string, unknown>;
}

async function postJson(path: string, payload: Record<string, unknown>): Promise<{
  data: Record<string, unknown>;
  rawBody: string;
  headers: Headers;
}> {
  const url = `${BASE_URL}${path}`;
  const body = JSON.stringify(payload);
  const { authorization } = buildAuthHeader('POST', path, body);
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: authorization,
      'User-Agent': 'meteor-store',
    },
    body,
    signal: AbortSignal.timeout(10_000),
  });
  const rawBody = await response.text();
  if (!response.ok) {
    let errorBody: Record<string, unknown> = {};
    try { errorBody = JSON.parse(rawBody); } catch { /* 非JSON错误仍保留HTTP状态，不回显响应正文。 */ }
    throw new WechatApiError(response.status, String(errorBody.code ?? 'HTTP_ERROR'), String(errorBody.message ?? '微信支付请求失败'));
  }
  return { data: JSON.parse(rawBody) as Record<string, unknown>, rawBody, headers: response.headers };
}

class WechatApiError extends Error {
  constructor(readonly httpStatus: number, readonly code: string, message: string) {
    super(`微信支付请求失败：HTTP ${httpStatus} ${code} ${message}`);
  }
}

// 微信商户单号上限 32 位。站内 UUID 和旧单号不变，仅在渠道边界压缩并还原。
function wechatOrderId(id: string) {
  return /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id)
    ? id.replaceAll('-', '') : id;
}

function storeOrderId(id: string) {
  return id.replace(/^([a-f0-9]{8})([a-f0-9]{4})(4[a-f0-9]{3})([89ab][a-f0-9]{3})([a-f0-9]{12})$/i, '$1-$2-$3-$4-$5');
}

export type WechatOrderResult = { codeUrl: string } | { h5Url: string };

/**
 * 创建微信支付下单（Native 扫码 或 H5 拉起）。
 * - native：返回 { codeUrl }，前端渲染成二维码让用户扫码
 * - h5：返回 { h5Url }，前端跳转拉起微信
 * 金额单位是分（微信最小单位），从 CNY 元换算。
 */
export async function createWechatOrder(params: {
  orderId: string;
  amountCny: number;
  description: string;
  clientIp: string;
  channel: 'native' | 'h5';
}): Promise<WechatOrderResult> {
  const config = getWechatConfig();
  if (!isWechatConfigured()) {
    throw new Error('Wechat Pay configuration missing');
  }
  const { orderId, amountCny, description, clientIp, channel } = params;
  const total = Math.round(amountCny * 100);

  if (channel === 'native') {
    const { data } = await postJson('/v3/pay/transactions/native', {
      appid: config.appid,
      mchid: config.mchid,
      description,
      out_trade_no: wechatOrderId(orderId),
      notify_url: config.notifyUrl,
      amount: { total, currency: 'CNY' },
      scene_info: { payer_client_ip: clientIp },
    });
    const codeUrl = String(data.code_url ?? '');
    if (!codeUrl) throw new Error('微信 Native 下单未返回 code_url');
    return { codeUrl };
  }

  const { data } = await postJson('/v3/pay/transactions/h5', {
    appid: config.appid,
    mchid: config.mchid,
    description,
    out_trade_no: wechatOrderId(orderId),
    notify_url: config.notifyUrl,
    amount: { total, currency: 'CNY' },
    scene_info: {
      payer_client_ip: clientIp,
      h5_info: { type: 'Wap' },
    },
  });
  const h5Url = String(data.h5_url ?? '');
  if (!h5Url) throw new Error('微信 H5 下单未返回 h5_url');
  return { h5Url };
}

/** 微信支付成功的回调里，resource 解密后的交易状态。 */
export type WechatPaidResult = {
  outTradeNo: string;
  transactionId: string;
  /** 支付金额（分） */
  total: number;
  tradeState: string;
};

/**
 * 校验并解密微信支付回调。返回 null 表示验签不通过（调用方应返回失败让微信重试）；
 * 否则返回解密后的交易信息。
 */
export function parseWechatNotify(
  rawBody: string,
  headers: Headers,
): WechatPaidResult | null {
  if (!verifyPlatformSignature(rawBody, headers)) return null;

  try {
    const payload = JSON.parse(rawBody);
    if (payload?.event_type !== 'TRANSACTION.SUCCESS' || !payload.resource?.ciphertext) return null;
    const resource = decryptResource(payload.resource);
    const { mchid, appid } = getWechatConfig();
    const amount = resource.amount as { total?: unknown; currency?: unknown } | undefined;
    if (!mchid || !appid || resource.mchid !== mchid || resource.appid !== appid || resource.trade_state !== 'SUCCESS'
      || typeof resource.out_trade_no !== 'string' || !resource.out_trade_no.trim()
      || typeof resource.transaction_id !== 'string' || !resource.transaction_id.trim()
      || typeof amount?.total !== 'number' || !Number.isSafeInteger(amount.total) || amount.total <= 0
      || amount.currency !== 'CNY') return null;
    return { outTradeNo: storeOrderId(resource.out_trade_no), transactionId: resource.transaction_id,
      total: amount.total, tradeState: resource.trade_state };
  } catch { return null; }
}

/** 微信退款结果回调（REFUND.SUCCESS / REFUND.ABNORMAL / REFUND.CLOSED）解密后的退款信息。 */
export type WechatRefundNotify = {
  outTradeNo: string;
  outRefundNo: string;
  refundStatus: string;
  /** 本次退款金额（分） */
  refundAmount: number;
  /** 原订单总金额（分） */
  totalAmount: number;
  transactionId: string;
  refundId: string;
};

const REFUND_EVENT_TYPES = ['REFUND.SUCCESS', 'REFUND.ABNORMAL', 'REFUND.CLOSED'];

/**
 * 校验并解密微信退款结果回调。
 * 验签失败返回 null（调用方返回失败让微信重试）；非退款事件也返回 null，由调用方自行分流。
 */
export function parseWechatRefundNotify(
  rawBody: string,
  headers: Headers,
): WechatRefundNotify | null {
  if (!verifyPlatformSignature(rawBody, headers)) return null;

  let payload: {
    event_type?: unknown;
    resource?: { ciphertext: string; nonce: string; associated_data?: string };
  };
  try {
    payload = JSON.parse(rawBody) as typeof payload;
  } catch {
    return null;
  }
  if (!REFUND_EVENT_TYPES.includes(String(payload.event_type ?? ''))) return null;
  if (!payload.resource?.ciphertext) return null;

  try {
    const resource = decryptResource(payload.resource);
    if (resource.mchid !== getWechatConfig().mchid) return null;
    const parsed = readRefundResource(resource, 'refund_status');
    return parsed && payload.event_type === `REFUND.${parsed.refundStatus}` ? parsed : null;
  } catch { return null; }
}

function readRefundResource(resource: Record<string, unknown>, statusField: 'status' | 'refund_status'): WechatRefundNotify | null {
  const amount = resource.amount as { refund?: unknown; total?: unknown; currency?: unknown } | undefined;
  if (amount?.currency != null && amount.currency !== 'CNY') return null;
  const refundAmount = amount?.refund;
  const totalAmount = amount?.total;
  const fields = ['out_trade_no', 'out_refund_no', 'transaction_id', 'refund_id'] as const;
  if (fields.some(field => typeof resource[field] !== 'string' || !resource[field] || (resource[field] as string).length > 64)
    || typeof refundAmount !== 'number' || !Number.isSafeInteger(refundAmount) || refundAmount <= 0
    || typeof totalAmount !== 'number' || !Number.isSafeInteger(totalAmount) || refundAmount > totalAmount
    || !['SUCCESS', 'PROCESSING', 'CLOSED', 'ABNORMAL'].includes(String(resource[statusField]))) return null;
  return { outTradeNo: storeOrderId(resource.out_trade_no as string), outRefundNo: resource.out_refund_no as string,
    transactionId: resource.transaction_id as string, refundId: resource.refund_id as string,
    refundStatus: resource[statusField] as string, refundAmount, totalAmount };
}

export type WechatRefundResult =
  | { success: true; refundStatus: string; refundId: string }
  | { success: false; code: string; msg: string };

/**
 * 主动发起微信退款（POST /v3/refund/domestic/refunds）。
 * 微信退款通常异步受理，返回的 status 为 PROCESSING / SUCCESS 等即时快照；
 * 这里只确认「退款指令已被受理」，不阻塞等待终态。
 */
export async function refundWechatOrder(params: {
  outTradeNo: string;
  transactionId: string;
  outRefundNo: string;
  refundAmountCny: number;
}): Promise<WechatRefundResult> {
  if (!isWechatConfigured()) return { success: false, code: 'CONFIGURATION_MISSING', msg: '微信退款配置未完成' };
  const { outTradeNo, transactionId, refundAmountCny, outRefundNo } = params;
  let response: Awaited<ReturnType<typeof postJson>>;
  try { response = await postJson('/v3/refund/domestic/refunds', {
    out_refund_no: outRefundNo,
    transaction_id: transactionId,
    notify_url: getWechatConfig().notifyUrl,
    reason: '用户退款',
    amount: {
      refund: Math.round(refundAmountCny * 100),
      total: Math.round(refundAmountCny * 100),
      currency: 'CNY',
    },
  }); } catch (error) {
    if (error instanceof WechatApiError && [400, 401, 403, 404].includes(error.httpStatus) && error.code !== 'SYSTEM_ERROR') {
      return { success: false, code: error.code, msg: error.message };
    }
    throw error;
  }
  if (!verifyPlatformSignature(response.rawBody, response.headers)) throw new Error('微信退款响应签名无效');
  const result = readRefundResource(response.data, 'status');
  if (!result || result.outRefundNo !== outRefundNo || result.outTradeNo !== outTradeNo || result.transactionId !== transactionId
    || result.refundAmount !== Math.round(refundAmountCny * 100) || result.totalAmount !== Math.round(refundAmountCny * 100)) throw new Error('微信退款响应与申请不匹配');
  return { success: true, refundStatus: result.refundStatus, refundId: result.refundId };
}

/** 查询必须沿用已落账的商户退款号；未知结果不得另起退款号重试。 */
export async function queryWechatRefund(outRefundNo: string): Promise<{ found: false } | { found: true; refund: WechatRefundNotify }> {
  if (!isWechatConfigured()) throw new Error('Wechat Pay configuration missing');
  const path = `/v3/refund/domestic/refunds/${encodeURIComponent(outRefundNo)}`;
  const { authorization } = buildAuthHeader('GET', path, '');
  const response = await fetch(`${BASE_URL}${path}`, { headers: { Accept: 'application/json', Authorization: authorization }, signal: AbortSignal.timeout(10000) });
  const rawBody = await response.text();
  let data: Record<string, unknown>;
  try { data = JSON.parse(rawBody); } catch { throw new Error('微信查单响应格式无效'); }
  if (response.status === 404 && data.code === 'RESOURCE_NOT_EXISTS') return { found: false };
  if (!response.ok) throw new WechatApiError(response.status, String(data.code ?? 'HTTP_ERROR'), '退款状态暂不可确认');
  if (!verifyPlatformSignature(rawBody, response.headers)) throw new Error('微信退款查询签名无效');
  const refund = readRefundResource(data, 'status');
  if (!refund || refund.outRefundNo !== outRefundNo) throw new Error('微信退款查询与申请不匹配');
  return { found: true, refund };
}
