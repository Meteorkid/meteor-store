import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { findProduct } from '@/lib/products';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { CommunityPostPatchSchema } from '@/lib/product-community-validation';
import {
  deleteCommunityPost,
  getCommunityPostById,
  updateCommunityPost,
} from '@/lib/product-community';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string; postId: string }> },
) {
  const { id, postId } = await context.params;
  if (!findProduct(id)) {
    return NextResponse.json({ error: '产品不存在' }, { status: 404 });
  }

  const post = await getCommunityPostById(postId);
  if (!post || post.productId !== id) {
    return NextResponse.json({ error: '帖子不存在' }, { status: 404 });
  }

  if (post.status !== 'published') {
    const session = await getSession();
    const canView =
      session && (session.userId === post.authorId || isAdminSession(session));
    if (!canView) {
      return NextResponse.json({ error: '帖子不存在' }, { status: 404 });
    }
    return NextResponse.json(
      { post },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  }

  return NextResponse.json({ post });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string; postId: string }> },
) {
  const { id, postId } = await context.params;
  if (!findProduct(id)) {
    return NextResponse.json({ error: '产品不存在' }, { status: 404 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: '请先登录' }, { status: 401 });
  }

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`community-edit:${session.userId}:${ip}`, 20, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '操作太频繁了，稍后再试' }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = CommunityPostPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  const result = await updateCommunityPost({
    id: postId,
    productId: id,
    actorId: session.userId,
    isAdmin: isAdminSession(session),
    action: parsed.data.action,
    patch: {
      kind: parsed.data.kind,
      title: parsed.data.title,
      content: parsed.data.content,
      coverImageUrl: parsed.data.coverImageUrl,
      externalLinks: parsed.data.externalLinks,
      locale: parsed.data.locale,
      submit: parsed.data.submit,
    },
    expectedUpdatedAt: parsed.data.expectedUpdatedAt,
  });

  if (!result.ok) {
    if (result.code === 'not_found') return NextResponse.json({ error: '帖子不存在' }, { status: 404 });
    if (result.code === 'forbidden') return NextResponse.json({ error: '没有权限' }, { status: 403 });
    if (result.code === 'conflict') return NextResponse.json({ error: '帖子已被修改，请刷新后重试' }, { status: 409 });
    return NextResponse.json({ error: '当前状态不允许此操作，请先撤回审核' }, { status: 409 });
  }

  return NextResponse.json({ status: result.status, updatedAt: result.updatedAt });
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string; postId: string }> },
) {
  const { id, postId } = await context.params;
  if (!findProduct(id)) {
    return NextResponse.json({ error: '产品不存在' }, { status: 404 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: '请先登录' }, { status: 401 });
  }

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`community-del:${session.userId}:${ip}`, 20, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '操作太频繁了，稍后再试' }, { status: 429 });
  }

  const outcome = await deleteCommunityPost({
    id: postId,
    productId: id,
    actorId: session.userId,
    isAdmin: isAdminSession(session),
  });

  if (outcome === 'not_found') return NextResponse.json({ error: '帖子不存在' }, { status: 404 });
  if (outcome === 'forbidden') return NextResponse.json({ error: '没有权限' }, { status: 403 });
  return NextResponse.json({ success: true });
}
