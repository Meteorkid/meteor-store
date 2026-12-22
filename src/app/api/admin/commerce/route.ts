import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { listCommerceOperations, refundOrder, setLicenseStatus } from '@/lib/admin-commerce';
import { getSession } from '@/lib/auth';
import { fulfillOrder } from '@/lib/order-fulfillment';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getSiteFreeLicenseState, setSiteFreeLicenseEnabled } from '@/lib/free-license';

const ActionSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('retry-delivery'),
    orderId: z.string().uuid(),
  }),
  z.object({
    action: z.literal('set-license-status'),
    licenseId: z.string().min(1).max(100),
    status: z.enum(['active', 'revoked']),
  }),
  z.object({ action: z.literal('set-site-free-license'), enabled: z.boolean() }),
  z.object({
    action: z.literal('refund-order'),
    orderId: z.string().uuid(),
  }),
  z.object({
    action: z.literal('check-refund'),
    orderId: z.string().uuid(),
  }),
]);

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}

export async function GET(req?: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();
  const search = req?.nextUrl?.searchParams.get('creemOrder')?.trim() || undefined;
  if (search && !/^[a-zA-Z0-9_-]{1,128}$/.test(search)) return NextResponse.json({ error: '订单号无效' }, { status: 400 });
  return NextResponse.json({ ...(await listCommerceOperations(session.userId, search)), freeLicense: await getSiteFreeLicenseState() }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function PATCH(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;
  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-commerce:ip:${ip}`, 30, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const parsed = ActionSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: '参数无效' }, { status: 400 });
  }

  if (parsed.data.action === 'set-site-free-license') {
    try {
      const result = await setSiteFreeLicenseEnabled({ enabled: parsed.data.enabled, adminId: session.userId, adminEmail: session.email, ip });
      return NextResponse.json({ success: true, ...result }, { headers: { 'Cache-Control': 'no-store' } });
    } catch (error) {
      console.error('site free license toggle failed:', error);
      return NextResponse.json({ error: '限免状态切换失败，状态与公告均未变更，请检查数据库迁移后重试' }, { status: 502 });
    }
  }
  if (parsed.data.action === 'retry-delivery') {
    const result = await fulfillOrder(parsed.data.orderId);
    if (result.status === 'skipped') {
      return NextResponse.json({ error: '订单当前不可交付或已被其他任务处理' }, { status: 409 });
    }
    if (result.status === 'failed') {
      return NextResponse.json({ error: '交付仍然失败，请检查邮件配置和日志' }, { status: 502 });
    }
    await logAdminAction(session, {
      action: 'order.retry-delivery',
      targetType: 'order',
      targetId: parsed.data.orderId,
      ip,
    });
    return NextResponse.json({ success: true, status: result.status });
  }

  if (parsed.data.action === 'refund-order' || parsed.data.action === 'check-refund') {
    const mode = parsed.data.action === 'check-refund' ? 'check' : 'request';
    let result: Awaited<ReturnType<typeof refundOrder>>;
    try {
      result = await refundOrder(parsed.data.orderId, mode);
    } catch (error) {
      // 明确拒绝会提示核验；网络未知由状态机保留未决记录，不回滚成功事实。
      return NextResponse.json(
        { error: error instanceof Error ? error.message : '退款失败，请稍后重试' },
        { status: 502 },
      );
    }
    if (result === 'not-found') {
      return NextResponse.json({ error: '订单不存在' }, { status: 404 });
    }
    if (result === 'skipped') {
      return NextResponse.json({ error: '订单状态或支付渠道不支持站内原路退款' }, { status: 409 });
    }
    await logAdminAction(session, {
      action: 'order.refund',
      targetType: 'order',
      targetId: parsed.data.orderId,
      detail: { status: result, mode },
      ip,
    });
    return NextResponse.json({ success: true, status: result }, { headers: { 'Cache-Control': 'no-store' } });
  }

  const updated = await setLicenseStatus(parsed.data.licenseId, parsed.data.status);
  if (!updated) {
    return NextResponse.json({ error: '授权状态未变化、订单已退款或记录不存在' }, { status: 409 });
  }
  await logAdminAction(session, {
    action: 'license.set-status',
    targetType: 'license',
    targetId: parsed.data.licenseId,
    detail: { status: parsed.data.status },
    ip,
  });
  return NextResponse.json({ success: true });
}
