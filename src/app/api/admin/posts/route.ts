import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { getAllPosts } from '@/lib/admin-stats';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getSectionById, type BlogSectionId } from '@/data/blog-sections';
import { adminDeletePost, adminMovePostSection, adminSetPostStatus } from '@/lib/posts';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { revalidatePublishedPaths } from '@/lib/revalidate';

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}

const PatchSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('set-status'),
    postId: z.string().min(1).max(120),
    status: z.enum(['published', 'draft', 'rejected']),
    note: z.string().max(500).optional(),
  }),
  z.object({
    action: z.literal('set-section'),
    postId: z.string().min(1).max(120),
    sectionId: z.string().min(1).max(80),
  }),
]);

export async function GET() {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const posts = await getAllPosts();
  return NextResponse.json({ posts });
}

export async function PATCH(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-posts:ip:${ip}`, 30, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const parsed = PatchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: '参数无效' }, { status: 400 });
  }

  if (parsed.data.action === 'set-status') {
    const { postId, status, note } = parsed.data;
    if (status === 'rejected' && !note?.trim()) {
      return NextResponse.json({ error: '驳回时请填写理由' }, { status: 400 });
    }
    const result = await adminSetPostStatus({
      postId,
      status,
      reviewerId: session.userId,
      note,
    });
    if (!result.ok) {
      return NextResponse.json({ error: '文章不存在' }, { status: 404 });
    }
    if (result.wasPublished || status === 'published') {
      revalidatePublishedPaths();
    }
    await logAdminAction(session, {
      action: `post.set-status.${status}`,
      targetType: 'post',
      targetId: postId,
      detail: {
        previousStatus: result.previousStatus,
        status,
        ...(note?.trim() ? { note: note.trim().slice(0, 200) } : {}),
      },
      ip,
    });
    return NextResponse.json({ success: true, status });
  }

  const { postId, sectionId } = parsed.data;
  if (!getSectionById(sectionId)) {
    return NextResponse.json({ error: '分区不存在' }, { status: 400 });
  }
  const moved = await adminMovePostSection({
    postId,
    sectionId: sectionId as BlogSectionId,
  });
  if (!moved.ok) {
    return NextResponse.json({ error: '文章不存在' }, { status: 404 });
  }
  if (moved.wasPublished) {
    revalidatePublishedPaths();
  }
  await logAdminAction(session, {
    action: 'post.move-section',
    targetType: 'post',
    targetId: postId,
    detail: { previousSectionId: moved.previousSectionId, sectionId },
    ip,
  });
  return NextResponse.json({ success: true, sectionId });
}

export async function DELETE(req: NextRequest) {
  const originError = assertMatchingOrigin(req);
  if (originError) return originError;

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-posts-delete:ip:${ip}`, 20, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '请求过于频繁' }, { status: 429 });
  }

  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const postId = req.nextUrl.searchParams.get('id')?.trim();
  if (!postId || postId.length > 120) {
    return NextResponse.json({ error: '缺少有效的 id 参数' }, { status: 400 });
  }

  const deleted = await adminDeletePost(postId);
  if (!deleted.ok) {
    return NextResponse.json({ error: '文章不存在' }, { status: 404 });
  }
  if (deleted.wasPublished) {
    revalidatePublishedPaths();
  }
  await logAdminAction(session, {
    action: 'post.delete',
    targetType: 'post',
    targetId: postId,
    detail: { wasPublished: deleted.wasPublished, title: deleted.title.slice(0, 120) },
    ip,
  });
  return NextResponse.json({ success: true });
}
