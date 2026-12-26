import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { findProduct } from '@/lib/products';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import {
  COMMUNITY_PAGE_SIZE,
  COMMUNITY_POST_KINDS,
  COMMUNITY_SORT_OPTIONS,
  type CommunityPostKind,
  type CommunitySort,
} from '@/lib/product-community-constants';
import { CommunityPostCreateSchema } from '@/lib/product-community-validation';
import {
  countPublishedCommunityPosts,
  createCommunityPost,
  listMyCommunityPosts,
  listPublishedCommunityPosts,
} from '@/lib/product-community';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!findProduct(id)) {
    return NextResponse.json({ error: '产品不存在' }, { status: 404 });
  }

  const mine = req.nextUrl.searchParams.get('mine') === '1';
  if (mine) {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: '请先登录' }, { status: 401 });
    }
    const posts = await listMyCommunityPosts({ productId: id, authorId: session.userId });
    return NextResponse.json(
      { posts },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const kindParam = req.nextUrl.searchParams.get('kind');
  const sortParam = req.nextUrl.searchParams.get('sort');
  const offsetParam = Number(req.nextUrl.searchParams.get('offset') ?? '0');
  const limitParam = Number(req.nextUrl.searchParams.get('limit') ?? COMMUNITY_PAGE_SIZE);

  const kind =
    kindParam && (COMMUNITY_POST_KINDS as readonly string[]).includes(kindParam)
      ? (kindParam as CommunityPostKind)
      : undefined;
  const sort: CommunitySort =
    sortParam && (COMMUNITY_SORT_OPTIONS as readonly string[]).includes(sortParam)
      ? (sortParam as CommunitySort)
      : 'latest';
  const offset = Number.isFinite(offsetParam) ? Math.max(0, Math.floor(offsetParam)) : 0;
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(Math.floor(limitParam), 1), 50) : COMMUNITY_PAGE_SIZE;

  const [posts, total] = await Promise.all([
    listPublishedCommunityPosts({ productId: id, kind, sort, limit, offset }),
    countPublishedCommunityPosts(id, kind),
  ]);

  return NextResponse.json({ posts, total, offset, limit });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  if (!findProduct(id)) {
    return NextResponse.json({ error: '产品不存在' }, { status: 404 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: '请先登录' }, { status: 401 });
  }

  const ip = getClientIp(req);
  const { limited } = await rateLimit(`community-post:${session.userId}:${ip}`, 10, 60_000, {
    fallback: 'memory',
  });
  if (limited) {
    return NextResponse.json({ error: '发帖太频繁了，稍后再试' }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = CommunityPostCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0].message }, { status: 400 });
  }

  const created = await createCommunityPost({
    productId: id,
    authorId: session.userId,
    kind: parsed.data.kind,
    title: parsed.data.title,
    content: parsed.data.content,
    coverImageUrl: parsed.data.coverImageUrl ?? null,
    externalLinks: parsed.data.externalLinks,
    locale: parsed.data.locale,
    submit: parsed.data.submit,
  });

  return NextResponse.json(created, { status: 201 });
}
