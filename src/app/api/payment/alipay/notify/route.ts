import { NextRequest, NextResponse } from 'next/server';
import { verifyAlipayNotify } from '@/lib/alipay';
import { sendAdminAlert } from '@/lib/email';
import { handleAlipayRefundNotice } from '@/lib/payment-refunds';
import { confirmDomesticPayment } from '@/lib/domestic-payment';

// 支付宝异步通知回调
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const params: Record<string, string> = Object.create(null);
    for (const [key, value] of formData) {
      if (typeof value !== 'string' || key in params) return new NextResponse('fail', { status: 400 });
      params[key] = value;
    }

    // 仅在非生产环境输出完整通知参数，避免生产日志泄露业务数据
    if (process.env.NODE_ENV !== 'production') {
      console.log('Alipay notify:', { out_trade_no: params.out_trade_no, trade_status: params.trade_status });
    }

    // 1. 验证签名
    const isValid = verifyAlipayNotify(params);
    if (!isValid) {
      console.error('Invalid alipay notify signature');
      return new NextResponse('fail', { status: 400 });
    }

    const {
      trade_status,
      out_trade_no,
      total_amount,
      app_id,
      seller_id,
    } = params;

    // 2. 业务校验：核对 app_id 和 seller_id
    if (!app_id || app_id !== process.env.ALIPAY_APP_ID) {
      console.error('Alipay notify: app_id mismatch');
      return new NextResponse('fail', { status: 400 });
    }
    if (!process.env.ALIPAY_SELLER_ID) {
      console.error('Alipay notify: ALIPAY_SELLER_ID not configured');
      return new NextResponse('fail', { status: 500 });
    }
    if (seller_id !== process.env.ALIPAY_SELLER_ID) {
      console.error('Alipay notify: seller_id mismatch');
      return new NextResponse('fail', { status: 400 });
    }

    // 支付宝可能复用支付回调发送退款信息。退款只由独立的退款状态机确认。
    if (params.gmt_refund || (params.refund_fee && !/^0(?:\.0{1,2})?$/.test(params.refund_fee))) {
      const result = await handleAlipayRefundNotice(params).catch(() => null);
      if (!result || (result.changed && result.attempt.needsReview)) {
        void sendAdminAlert('支付宝退款通知需人工核对，未自动停用', { orderId: out_trade_no });
      }
      return result ? new NextResponse('success') : new NextResponse('fail', { status: 503 });
    }
    if (trade_status !== 'TRADE_SUCCESS' && trade_status !== 'TRADE_FINISHED') return new NextResponse('success');
    const accepted = await confirmDomesticPayment({
      method: 'alipay', orderId: out_trade_no, transactionId: params.trade_no, total: total_amount,
    });
    return accepted ? new NextResponse('success') : new NextResponse('fail', { status: 400 });
  } catch {
    console.error('Alipay notify failed');
    return new NextResponse('fail', { status: 500 });
  }
}
