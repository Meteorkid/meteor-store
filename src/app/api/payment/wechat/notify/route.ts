import { NextRequest, NextResponse } from 'next/server';
import { parseWechatNotify, parseWechatRefundNotify } from '@/lib/wechat';
import { sendAdminAlert } from '@/lib/email';
import { confirmDomesticPayment } from '@/lib/domestic-payment';
import { applyWechatRefundSnapshot } from '@/lib/payment-refunds';

/** 微信退款结果回调事件：成功 / 异常（渠道侧需人工介入）/ 已关闭（退款失败终态）。 */
const REFUND_EVENT_TYPES = ['REFUND.SUCCESS', 'REFUND.ABNORMAL', 'REFUND.CLOSED'];

/** 从回调包体里读 event_type，只用于分流；验签在各自解析函数内部完成。 */
function readEventType(rawBody: string): string {
  try {
    const payload = JSON.parse(rawBody) as { event_type?: unknown };
    return String(payload.event_type ?? '');
  } catch {
    return '';
  }
}

// 微信支付异步通知回调（API v3）。
// 回调包体是 AES-256-GCM 加密的，需用 API v3 密钥解密；请求头带 Wechatpay-Signature，
// 用平台公钥验签。返回纯文本，微信要求 2xx 之外的响应会重试。
export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const headers = request.headers;

    // 0. 退款结果回调分流：终态事件直接走退款回写，其余走支付流程。
    const eventType = readEventType(rawBody);
    if (REFUND_EVENT_TYPES.includes(eventType)) {
      return await handleRefundNotify(rawBody, headers, eventType);
    }

    // 1. 验签 + 解密。验签失败返回 500，让微信稍后重试（避免误判拒绝导致丢单）。
    const paid = parseWechatNotify(rawBody, headers);
    if (!paid) {
      console.error('Invalid wechat notify signature');
      return new NextResponse('FAIL', { status: 500 });
    }

    const { outTradeNo, transactionId, total, tradeState } = paid;

    if (process.env.NODE_ENV !== 'production') {
      console.log('Wechat notify:', { out_trade_no: outTradeNo, trade_state: tradeState });
    }

    // 2. 只处理支付成功的交易
    if (tradeState !== 'SUCCESS') {
      console.log('Wechat notify: non-success trade state', { outTradeNo, tradeState });
      return new NextResponse('SUCCESS', { status: 200 });
    }

    const accepted = await confirmDomesticPayment({ method: 'wechat', orderId: outTradeNo, transactionId, total });
    return accepted ? new NextResponse('SUCCESS') : new NextResponse('FAIL', { status: 500 });
  } catch {
    console.error('Wechat notify failed');
    return new NextResponse('FAIL', { status: 500 });
  }
}

/** 退款号、金额、交易号与终态由共享状态机校验并持久化，不做失败回调“复活”。 */
async function handleRefundNotify(rawBody: string, headers: Headers, eventType: string): Promise<NextResponse> {
  const refund = parseWechatRefundNotify(rawBody, headers);
  if (!refund || eventType !== `REFUND.${refund.refundStatus}`) {
    return new NextResponse('FAIL', { status: 500 });
  }
  const { attempt, changed } = await applyWechatRefundSnapshot(refund);
  if (changed && (attempt.needsReview || attempt.status === 'CLOSED')) {
    void sendAdminAlert('微信退款状态需核验', {
      orderId: attempt.orderId,
      outRefundNo: attempt.requestNo,
      status: attempt.status,
      note: attempt.needsReview ? '部分退款、退款异常或历史状态不明，请在商户平台人工核验；未自动恢复授权' : '退款已关闭，原付费权益保持不变',
    });
  }
  return new NextResponse('SUCCESS', { status: 200 });
}
