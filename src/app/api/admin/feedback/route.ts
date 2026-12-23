import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { deleteFeedback, listFeedback, reopenFeedback, resolveFeedback } from '@/lib/admin-feedback';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const ResolveSchema = z.object({
  id: z.string().min(1).max(100),
  status: z.enum(['pending', 'resolved', 'dismissed']),
});

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}

export async function GET() {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();
  return NextResponse.json({ feedback: await listFeedback() });
}

export async function PATCH(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;
  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-feedback:ip:${ip}`, 30, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();
  const parsed = ResolveSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: '参数无效' }, { status: 400 });
  }

  const updated = parsed.data.status === 'pending'
    ? await reopenFeedback(parsed.data.id)
    : await resolveFeedback(parsed.data.id, parsed.data.status, session.userId);
  if (!updated) {
    return NextResponse.json({ error: '反馈状态未变化或已被其他管理员处理' }, { status: 409 });
  }
  await logAdminAction(session, {
    action: parsed.data.status === 'pending'
      ? 'feedback.reopen'
      : `feedback.${parsed.data.status === 'resolved' ? 'resolve' : 'dismiss'}`,
    targetType: 'feedback',
    targetId: parsed.data.id,
    ip,
  });
  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;
  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-feedback-delete:ip:${ip}`, 20, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();
  const id = req.nextUrl.searchParams.get('id')?.trim();
  if (!id || id.length > 100) {
    return NextResponse.json({ error: '参数无效' }, { status: 400 });
  }
  const deleted = await deleteFeedback(id);
  if (!deleted) {
    return NextResponse.json({ error: '反馈不存在' }, { status: 404 });
  }
  await logAdminAction(session, {
    action: 'feedback.delete',
    targetType: 'feedback',
    targetId: id,
    ip,
  });
  return NextResponse.json({ success: true });
}
