import { NextRequest, NextResponse } from 'next/server';
import { eq, desc, inArray } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '@/lib/db';
import { comments, posts } from '@/lib/db/schema';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { assertMatchingOrigin } from '@/lib/csrf';
import { countPendingReports } from '@/lib/reports';
import { rateLimit, getClientIp } from '@/lib/rate-limit';

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}

const PatchSchema = z.union([
  z.object({
    commentId: z.string().min(1).max(120),
    action: z.enum(['approve', 'reject']),
  }),
  z.object({
    commentIds: z.array(z.string().min(1).max(120)).min(1).max(50),
    action: z.enum(['approve', 'reject']),
  }),
]);

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const status = req.nextUrl.searchParams.get('status') ?? undefined;

  const condition = status ? eq(comments.status, status) : undefined;
  const rows = await db
    .select()
    .from(comments)
    .where(condition)
    .orderBy(desc(comments.createdAt));

  // 一次批量反查评论所属文章标题与跳转路径，失败时不阻断评论审核列表
  const targetIds = [...new Set(rows.map((row) => row.targetId).filter(Boolean))];
  const postMap = new Map<string, { title: string; status: string }>();
  if (targetIds.length > 0) {
    try {
      const matched = await db
        .select({ id: posts.id, title: posts.title, status: posts.status })
        .from(posts)
        .where(inArray(posts.id, targetIds));
      for (const p of matched) {
        postMap.set(p.id, { title: p.title, status: p.status });
      }
    } catch (err) {
      console.error('读取评论关联文章失败', err);
    }
  }

  let reportCounts = new Map<string, number>();
  try {
    reportCounts = await countPendingReports('comment', rows.map((r) => r.id));
  } catch (err) {
    console.error('读取评论待处理举报数失败', err);
  }

  return NextResponse.json({
    comments: rows.map((row) => {
      const post = postMap.get(row.targetId);
      const targetHref = post
        ? (post.status === 'published'
          ? `/blog/p/${row.targetId}`
          : `/blog/submit?id=${encodeURIComponent(row.targetId)}&admin=1`)
        : null;
      return {
        ...row,
        targetTitle: post?.title ?? null,
        targetHref,
        pendingReports: reportCounts.get(row.id) ?? 0,
      };
    }),
  });
}

export async function PATCH(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-comments:ip:${ip}`, 30, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const body = await req.json().catch(() => null);
  const parsed = PatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: '参数无效' }, { status: 400 });
  }

  const now = new Date().toISOString();
  const { action } = parsed.data;
  const status = action === 'approve' ? 'approved' : 'rejected';
  const ids = 'commentIds' in parsed.data ? [...new Set(parsed.data.commentIds)] : [parsed.data.commentId];

  await db
    .update(comments)
    .set({ status, reviewedAt: now })
    .where(inArray(comments.id, ids));

  await logAdminAction(session, {
    action: ids.length > 1 ? `comment.batch-${action}` : `comment.${action}`,
    targetType: 'comment',
    targetId: ids.length === 1 ? ids[0] : `${ids.length} comments`,
    detail: { status, count: ids.length, ids: ids.slice(0, 50) },
    ip,
  });

  return NextResponse.json({ success: true, count: ids.length });
}

export async function DELETE(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-comments:ip:${ip}`, 30, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const id = req.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: '缺少 id 参数' }, { status: 400 });
  }

  await db.delete(comments).where(eq(comments.id, id));

  await logAdminAction(session, {
    action: 'comment.delete',
    targetType: 'comment',
    targetId: id,
    ip,
  });

  return NextResponse.json({ success: true });
}
