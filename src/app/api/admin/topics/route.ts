import { NextRequest, NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { getSession } from '@/lib/auth';
import { assertMatchingOrigin } from '@/lib/csrf';
import { db } from '@/lib/db';
import { topicProposals } from '@/lib/db/schema';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const headers = { 'Cache-Control': 'no-store' };

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404, headers });
}

const PatchSchema = z.object({
  id: z.string().min(1).max(120),
  status: z.enum(['pending', 'accepted', 'rejected']),
});

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const status = req.nextUrl.searchParams.get('status');
  const condition = status === 'pending' || status === 'accepted' || status === 'rejected'
    ? eq(topicProposals.status, status)
    : undefined;

  const proposals = await db
    .select()
    .from(topicProposals)
    .where(condition)
    .orderBy(desc(topicProposals.createdAt))
    .limit(200);

  return NextResponse.json({ proposals }, { headers });
}

export async function PATCH(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-topics:ip:${ip}`, 30, 60_000, {
    fallback: 'memory',
  });
  if (limited) return NextResponse.json({ error: '请求过于频繁' }, { status: 429, headers });

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const parsed = PatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: '参数无效' }, { status: 400, headers });

  const [updated] = await db
    .update(topicProposals)
    .set({ status: parsed.data.status })
    .where(eq(topicProposals.id, parsed.data.id))
    .returning({ id: topicProposals.id, title: topicProposals.title });

  if (!updated) return NextResponse.json({ error: '话题提议不存在' }, { status: 404, headers });

  await logAdminAction(session, {
    action: `topic-proposal.set-status.${parsed.data.status}`,
    targetType: 'topic_proposal',
    targetId: updated.id,
    detail: { title: updated.title.slice(0, 120), status: parsed.data.status },
    ip,
  });

  return NextResponse.json({ success: true, status: parsed.data.status }, { headers });
}

export async function DELETE(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-topics-delete:ip:${ip}`, 20, 60_000, {
    fallback: 'memory',
  });
  if (limited) return NextResponse.json({ error: '请求过于频繁' }, { status: 429, headers });

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const id = req.nextUrl.searchParams.get('id')?.trim();
  if (!id || id.length > 120) return NextResponse.json({ error: '缺少有效的 id 参数' }, { status: 400, headers });

  const [deleted] = await db
    .delete(topicProposals)
    .where(eq(topicProposals.id, id))
    .returning({ id: topicProposals.id, title: topicProposals.title });

  if (!deleted) return NextResponse.json({ error: '话题提议不存在' }, { status: 404, headers });

  await logAdminAction(session, {
    action: 'topic-proposal.delete',
    targetType: 'topic_proposal',
    targetId: deleted.id,
    detail: { title: deleted.title.slice(0, 120) },
    ip,
  });

  return NextResponse.json({ success: true }, { headers });
}
