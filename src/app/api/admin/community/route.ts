import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { logAdminAction } from '@/lib/admin-audit';
import { SITE_URL } from '@/lib/constants';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { pingSearchEngines } from '@/lib/search-ping';
import {
  COMMUNITY_POST_STATUSES,
  type CommunityPostStatus,
} from '@/lib/product-community-constants';
import { AdminCommunityReviewSchema } from '@/lib/product-community-validation';
import {
  getCommunityPostById,
  listAdminCommunityPosts,
  reviewCommunityPost,
  takedownCommunityPost,
} from '@/lib/product-community';

function forbidden() {
  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const statusParam = req.nextUrl.searchParams.get('status') ?? 'pending';
  const status: CommunityPostStatus = (COMMUNITY_POST_STATUSES as readonly string[]).includes(statusParam)
    ? (statusParam as CommunityPostStatus)
    : 'pending';

  const posts = await listAdminCommunityPosts(status);
  return NextResponse.json({ posts }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || !isAdminSession(session)) return forbidden();

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`admin-community:${session.userId}:${ip}`, 60, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '操作过于频繁' }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = AdminCommunityReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  const { postId, action, expectedUpdatedAt, note } = parsed.data;

  if (action === 'takedown') {
    const changed = await takedownCommunityPost({
      postId,
      reviewerId: session.userId,
      note,
    });
    if (!changed) {
      return NextResponse.json({ error: '帖子状态已变化，请刷新后重试' }, { status: 409 });
    }
    await logAdminAction(session, {
      action: 'community_post.takedown',
      targetType: 'community_post',
      targetId: postId,
      detail: note ? { note } : undefined,
      ip,
    });
    return NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
  }

  if (!expectedUpdatedAt) {
    return NextResponse.json({ error: '缺少 expectedUpdatedAt' }, { status: 400 });
  }
  if (action === 'reject' && !note) {
    return NextResponse.json({ error: '驳回需要写明理由' }, { status: 400 });
  }

  const changed = await reviewCommunityPost({
    postId,
    expectedUpdatedAt,
    reviewerId: session.userId,
    approve: action === 'approve',
    note,
  });

  if (!changed) {
    return NextResponse.json({ error: '帖子已变更或已处理，请刷新后重试' }, { status: 409 });
  }

  await logAdminAction(session, {
    action: action === 'approve' ? 'community_post.approve' : 'community_post.reject',
    targetType: 'community_post',
    targetId: postId,
    detail: note ? { note } : undefined,
    ip,
  });

  if (action === 'approve') {
    try {
      revalidatePath('/sitemap.xml');
      const post = await getCommunityPostById(postId);
      if (post) {
        void pingSearchEngines([
          `${SITE_URL}/zh/products/${post.productId}/community/${post.id}`,
          `${SITE_URL}/en/products/${post.productId}/community/${post.id}`,
        ]);
      }
    } catch (error) {
      console.error('community post post-approve seo ping failed:', error);
    }
  }

  return NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
}
