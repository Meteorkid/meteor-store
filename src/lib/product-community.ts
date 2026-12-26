import { randomBytes } from 'node:crypto';
import { and, desc, eq, inArray, sql } from 'drizzle-orm';
import { db } from './db';
import { productCommunityPosts, users } from './db/schema';
import {
  COMMUNITY_PAGE_SIZE,
  makeCommunityExcerpt,
  type CommunityExternalLink,
  type CommunityPostKind,
  type CommunityPostStatus,
  type CommunitySort,
} from './product-community-constants';

/**
 * 产品社区帖子服务层。
 *
 * 约定：
 * - 列表查询不返回完整正文 `content`，只取前 200 字做摘要（避免大文本拖慢列表）；
 * - 相关子查询统一使用带表限定名的 `"product_community_posts"."id"`，防止 Drizzle
 *   在单表 SELECT 列表中剥离表名导致相关子查询算错；
 * - 审核与撤回/更新均走原子条件更新（status + updatedAt），防止并发覆盖。
 */

export interface CommunityPostSummary {
  id: string;
  productId: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl: string | null;
  kind: CommunityPostKind;
  title: string;
  excerpt: string;
  coverImageUrl: string | null;
  externalLinks: CommunityExternalLink[];
  status: CommunityPostStatus;
  reviewNote: string | null;
  locale: 'zh' | 'en';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  favoriteCount: number;
}

export interface CommunityPostDetail extends Omit<CommunityPostSummary, 'excerpt'> {
  content: string;
  authorBio: string | null;
  reviewerId: string | null;
  reviewedAt: string | null;
}

export type AdminCommunityPostItem = CommunityPostDetail;

const TARGET_EXPR = sql`('community:' || "product_community_posts"."id")`;
const VIEW_COUNT_SQL = sql<number>`(SELECT count(*)::int FROM page_views WHERE target_id = ${TARGET_EXPR})`;
const LIKE_COUNT_SQL = sql<number>`(SELECT count(*)::int FROM likes WHERE target_id = ${TARGET_EXPR})`;
const COMMENT_COUNT_SQL = sql<number>`(SELECT count(*)::int FROM comments WHERE target_id = ${TARGET_EXPR} AND status = 'approved')`;
const FAVORITE_COUNT_SQL = sql<number>`(SELECT count(*)::int FROM post_favorites WHERE target_id = ${TARGET_EXPR})`;
const HOT_SCORE_SQL = sql<number>`(
  (SELECT count(*)::int FROM likes WHERE target_id = ${TARGET_EXPR}) * 3
  + (SELECT count(*)::int FROM comments WHERE target_id = ${TARGET_EXPR} AND status = 'approved') * 2
  + (SELECT count(*)::int FROM post_favorites WHERE target_id = ${TARGET_EXPR}) * 2
  + (SELECT count(*)::int FROM page_views WHERE target_id = ${TARGET_EXPR})
)`;

const summaryColumns = {
  id: productCommunityPosts.id,
  productId: productCommunityPosts.productId,
  authorId: productCommunityPosts.authorId,
  authorName: users.name,
  authorAvatarUrl: users.avatarUrl,
  kind: productCommunityPosts.kind,
  title: productCommunityPosts.title,
  snippet: sql<string>`left("product_community_posts"."content", 240)`,
  coverImageUrl: productCommunityPosts.coverImageUrl,
  externalLinks: productCommunityPosts.externalLinks,
  status: productCommunityPosts.status,
  reviewNote: productCommunityPosts.reviewNote,
  locale: productCommunityPosts.locale,
  publishedAt: productCommunityPosts.publishedAt,
  createdAt: productCommunityPosts.createdAt,
  updatedAt: productCommunityPosts.updatedAt,
  viewCount: VIEW_COUNT_SQL,
  likeCount: LIKE_COUNT_SQL,
  commentCount: COMMENT_COUNT_SQL,
  favoriteCount: FAVORITE_COUNT_SQL,
} as const;

type SummaryRow = {
  id: string;
  productId: string;
  authorId: string;
  authorName: string | null;
  authorAvatarUrl: string | null;
  kind: CommunityPostKind;
  title: string;
  snippet: string;
  coverImageUrl: string | null;
  externalLinks: CommunityExternalLink[];
  status: CommunityPostStatus;
  reviewNote: string | null;
  locale: 'zh' | 'en';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  viewCount: number;
  likeCount: number;
  commentCount: number;
  favoriteCount: number;
};

function mapSummary(row: SummaryRow): CommunityPostSummary {
  return {
    id: row.id,
    productId: row.productId,
    authorId: row.authorId,
    authorName: row.authorName || '匿名用户',
    authorAvatarUrl: row.authorAvatarUrl ?? null,
    kind: row.kind,
    title: row.title,
    excerpt: makeCommunityExcerpt(row.snippet ?? '', 120),
    coverImageUrl: row.coverImageUrl ?? null,
    externalLinks: Array.isArray(row.externalLinks) ? row.externalLinks : [],
    status: row.status,
    reviewNote: row.reviewNote ?? null,
    locale: row.locale,
    publishedAt: row.publishedAt ?? null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    viewCount: Number(row.viewCount ?? 0),
    likeCount: Number(row.likeCount ?? 0),
    commentCount: Number(row.commentCount ?? 0),
    favoriteCount: Number(row.favoriteCount ?? 0),
  };
}

/** 生成 11 位 URL 安全的短 ID，与 posts 表一致 */
function generateCommunityPostId(): string {
  return randomBytes(8).toString('base64url');
}

/**
 * 构造公开帖子列表查询（单独导出以便单测直接断言 `.toSQL()` 而不连真数据库）。
 */
export function buildPublishedCommunityListQuery(params: {
  productId: string;
  kind?: CommunityPostKind;
  sort?: CommunitySort;
  limit?: number;
  offset?: number;
}) {
  const limit = Math.min(Math.max(params.limit ?? COMMUNITY_PAGE_SIZE, 1), 50);
  const offset = Math.max(params.offset ?? 0, 0);
  const conditions = [
    eq(productCommunityPosts.productId, params.productId),
    eq(productCommunityPosts.status, 'published'),
  ];
  if (params.kind) {
    conditions.push(eq(productCommunityPosts.kind, params.kind));
  }

  const orderBy =
    params.sort === 'hot'
      ? [desc(HOT_SCORE_SQL), desc(productCommunityPosts.publishedAt), desc(productCommunityPosts.createdAt)]
      : [desc(productCommunityPosts.publishedAt), desc(productCommunityPosts.createdAt)];

  return db
    .select(summaryColumns)
    .from(productCommunityPosts)
    .leftJoin(users, eq(productCommunityPosts.authorId, users.id))
    .where(and(...conditions))
    .orderBy(...orderBy)
    .limit(limit)
    .offset(offset);
}

export async function listPublishedCommunityPosts(params: {
  productId: string;
  kind?: CommunityPostKind;
  sort?: CommunitySort;
  limit?: number;
  offset?: number;
}): Promise<CommunityPostSummary[]> {
  const rows = await buildPublishedCommunityListQuery(params);
  return rows.map((row) => mapSummary(row as SummaryRow));
}

export async function countPublishedCommunityPosts(
  productId: string,
  kind?: CommunityPostKind,
): Promise<number> {
  const conditions = [
    eq(productCommunityPosts.productId, productId),
    eq(productCommunityPosts.status, 'published'),
  ];
  if (kind) conditions.push(eq(productCommunityPosts.kind, kind));
  const [row] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(productCommunityPosts)
    .where(and(...conditions));
  return Number(row?.count ?? 0);
}

export async function listMyCommunityPosts(params: {
  productId: string;
  authorId: string;
}): Promise<CommunityPostSummary[]> {
  const rows = await db
    .select(summaryColumns)
    .from(productCommunityPosts)
    .leftJoin(users, eq(productCommunityPosts.authorId, users.id))
    .where(
      and(
        eq(productCommunityPosts.productId, params.productId),
        eq(productCommunityPosts.authorId, params.authorId),
      ),
    )
    .orderBy(desc(productCommunityPosts.updatedAt));
  return rows.map((row) => mapSummary(row as SummaryRow));
}

export async function getCommunityPostById(id: string): Promise<CommunityPostDetail | null> {
  const [row] = await db
    .select({
      id: productCommunityPosts.id,
      productId: productCommunityPosts.productId,
      authorId: productCommunityPosts.authorId,
      authorName: users.name,
      authorAvatarUrl: users.avatarUrl,
      authorBio: users.bio,
      kind: productCommunityPosts.kind,
      title: productCommunityPosts.title,
      content: productCommunityPosts.content,
      coverImageUrl: productCommunityPosts.coverImageUrl,
      externalLinks: productCommunityPosts.externalLinks,
      status: productCommunityPosts.status,
      reviewNote: productCommunityPosts.reviewNote,
      reviewerId: productCommunityPosts.reviewerId,
      reviewedAt: productCommunityPosts.reviewedAt,
      locale: productCommunityPosts.locale,
      publishedAt: productCommunityPosts.publishedAt,
      createdAt: productCommunityPosts.createdAt,
      updatedAt: productCommunityPosts.updatedAt,
      viewCount: VIEW_COUNT_SQL,
      likeCount: LIKE_COUNT_SQL,
      commentCount: COMMENT_COUNT_SQL,
      favoriteCount: FAVORITE_COUNT_SQL,
    })
    .from(productCommunityPosts)
    .leftJoin(users, eq(productCommunityPosts.authorId, users.id))
    .where(eq(productCommunityPosts.id, id))
    .limit(1);

  if (!row) return null;
  return {
    id: row.id,
    productId: row.productId,
    authorId: row.authorId,
    authorName: row.authorName || '匿名用户',
    authorAvatarUrl: row.authorAvatarUrl ?? null,
    authorBio: row.authorBio ?? null,
    kind: row.kind,
    title: row.title,
    content: row.content,
    coverImageUrl: row.coverImageUrl ?? null,
    externalLinks: Array.isArray(row.externalLinks) ? row.externalLinks : [],
    status: row.status,
    reviewNote: row.reviewNote ?? null,
    reviewerId: row.reviewerId ?? null,
    reviewedAt: row.reviewedAt ?? null,
    locale: row.locale,
    publishedAt: row.publishedAt ?? null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    viewCount: Number(row.viewCount ?? 0),
    likeCount: Number(row.likeCount ?? 0),
    commentCount: Number(row.commentCount ?? 0),
    favoriteCount: Number(row.favoriteCount ?? 0),
  };
}

export async function createCommunityPost(input: {
  productId: string;
  authorId: string;
  kind: CommunityPostKind;
  title: string;
  content: string;
  coverImageUrl: string | null;
  externalLinks: CommunityExternalLink[];
  locale: 'zh' | 'en';
  submit: boolean;
}): Promise<{ id: string; status: CommunityPostStatus; updatedAt: string }> {
  const id = generateCommunityPostId();
  const now = new Date().toISOString();
  const status: CommunityPostStatus = input.submit ? 'pending' : 'draft';

  await db.insert(productCommunityPosts).values({
    id,
    productId: input.productId,
    authorId: input.authorId,
    kind: input.kind,
    title: input.title,
    content: input.content,
    coverImageUrl: input.coverImageUrl,
    externalLinks: input.externalLinks,
    status,
    locale: input.locale,
    createdAt: now,
    updatedAt: now,
  });

  return { id, status, updatedAt: now };
}

export type CommunityUpdateResult =
  | { ok: true; status: CommunityPostStatus; updatedAt: string }
  | { ok: false; code: 'not_found' | 'forbidden' | 'invalid_status' | 'conflict' };

/**
 * 更新或撤回社区帖子。
 *
 * 规则（保证先审后发不被绕过）：
 * - 普通作者撤回（withdraw）：仅允许 `pending → draft`；
 * - 普通作者编辑：不允许直接改 `pending`（必须先撤回）；
 *   编辑 `published` 帖子提交后自动回到 `pending`（若 `submit=false` 则为 `draft`），防止已审帖子被篡改成违规内容；
 * - 管理员可编辑任意状态，但不改变 `published` 以外的审核状态（除显式 submit）。
 */
export async function updateCommunityPost(params: {
  id: string;
  productId: string;
  actorId: string;
  isAdmin: boolean;
  action: 'update' | 'withdraw';
  patch?: {
    kind?: CommunityPostKind;
    title?: string;
    content?: string;
    coverImageUrl?: string | null;
    externalLinks?: CommunityExternalLink[];
    locale?: 'zh' | 'en';
    submit?: boolean;
  };
  expectedUpdatedAt?: string;
}): Promise<CommunityUpdateResult> {
  const [existing] = await db
    .select({
      id: productCommunityPosts.id,
      productId: productCommunityPosts.productId,
      authorId: productCommunityPosts.authorId,
      status: productCommunityPosts.status,
      updatedAt: productCommunityPosts.updatedAt,
    })
    .from(productCommunityPosts)
    .where(and(eq(productCommunityPosts.id, params.id), eq(productCommunityPosts.productId, params.productId)))
    .limit(1);

  if (!existing) return { ok: false, code: 'not_found' };
  if (existing.authorId !== params.actorId && !params.isAdmin) {
    return { ok: false, code: 'forbidden' };
  }
  if (params.expectedUpdatedAt && existing.updatedAt !== params.expectedUpdatedAt) {
    return { ok: false, code: 'conflict' };
  }

  const now = new Date().toISOString();

  if (params.action === 'withdraw') {
    if (existing.status !== 'pending') return { ok: false, code: 'invalid_status' };
    const [updated] = await db
      .update(productCommunityPosts)
      .set({ status: 'draft', updatedAt: now })
      .where(
        and(
          eq(productCommunityPosts.id, params.id),
          eq(productCommunityPosts.status, 'pending'),
          eq(productCommunityPosts.updatedAt, existing.updatedAt),
        ),
      )
      .returning({ id: productCommunityPosts.id });
    if (!updated) return { ok: false, code: 'conflict' };
    return { ok: true, status: 'draft', updatedAt: now };
  }

  if (existing.status === 'pending' && !params.isAdmin) {
    return { ok: false, code: 'invalid_status' };
  }

  const patch = params.patch ?? {};
  let nextStatus: CommunityPostStatus = existing.status;
  if (params.isAdmin) {
    if (patch.submit === true) nextStatus = 'pending';
    else if (patch.submit === false && existing.status !== 'published') nextStatus = 'draft';
  } else {
    // 作者修改已发布/驳回/草稿后，要么进 pending 重审，要么暂存 draft
    nextStatus = patch.submit === false ? 'draft' : 'pending';
  }

  const setValues: Partial<typeof productCommunityPosts.$inferInsert> = {
    status: nextStatus,
    updatedAt: now,
  };
  if (patch.kind !== undefined) setValues.kind = patch.kind;
  if (patch.title !== undefined) setValues.title = patch.title;
  if (patch.content !== undefined) setValues.content = patch.content;
  if (patch.coverImageUrl !== undefined) setValues.coverImageUrl = patch.coverImageUrl;
  if (patch.externalLinks !== undefined) setValues.externalLinks = patch.externalLinks;
  if (patch.locale !== undefined) setValues.locale = patch.locale;
  if (nextStatus === 'pending' && existing.status !== 'pending') {
    setValues.reviewNote = null;
  }

  const [updated] = await db
    .update(productCommunityPosts)
    .set(setValues)
    .where(
      and(
        eq(productCommunityPosts.id, params.id),
        eq(productCommunityPosts.updatedAt, existing.updatedAt),
      ),
    )
    .returning({ id: productCommunityPosts.id });
  if (!updated) return { ok: false, code: 'conflict' };
  return { ok: true, status: nextStatus, updatedAt: now };
}

export async function deleteCommunityPost(params: {
  id: string;
  productId: string;
  actorId: string;
  isAdmin: boolean;
}): Promise<'deleted' | 'not_found' | 'forbidden'> {
  const [existing] = await db
    .select({
      id: productCommunityPosts.id,
      authorId: productCommunityPosts.authorId,
    })
    .from(productCommunityPosts)
    .where(and(eq(productCommunityPosts.id, params.id), eq(productCommunityPosts.productId, params.productId)))
    .limit(1);

  if (!existing) return 'not_found';
  if (existing.authorId !== params.actorId && !params.isAdmin) return 'forbidden';

  await db.delete(productCommunityPosts).where(eq(productCommunityPosts.id, params.id));
  return 'deleted';
}

export async function listAdminCommunityPosts(
  status: CommunityPostStatus = 'pending',
): Promise<AdminCommunityPostItem[]> {
  const rows = await db
    .select({
      id: productCommunityPosts.id,
      productId: productCommunityPosts.productId,
      authorId: productCommunityPosts.authorId,
      authorName: users.name,
      authorAvatarUrl: users.avatarUrl,
      authorBio: users.bio,
      kind: productCommunityPosts.kind,
      title: productCommunityPosts.title,
      content: productCommunityPosts.content,
      coverImageUrl: productCommunityPosts.coverImageUrl,
      externalLinks: productCommunityPosts.externalLinks,
      status: productCommunityPosts.status,
      reviewNote: productCommunityPosts.reviewNote,
      reviewerId: productCommunityPosts.reviewerId,
      reviewedAt: productCommunityPosts.reviewedAt,
      locale: productCommunityPosts.locale,
      publishedAt: productCommunityPosts.publishedAt,
      createdAt: productCommunityPosts.createdAt,
      updatedAt: productCommunityPosts.updatedAt,
      viewCount: VIEW_COUNT_SQL,
      likeCount: LIKE_COUNT_SQL,
      commentCount: COMMENT_COUNT_SQL,
      favoriteCount: FAVORITE_COUNT_SQL,
    })
    .from(productCommunityPosts)
    .leftJoin(users, eq(productCommunityPosts.authorId, users.id))
    .where(eq(productCommunityPosts.status, status))
    .orderBy(desc(productCommunityPosts.createdAt))
    .limit(100);

  return rows.map((row) => ({
    id: row.id,
    productId: row.productId,
    authorId: row.authorId,
    authorName: row.authorName || '匿名用户',
    authorAvatarUrl: row.authorAvatarUrl ?? null,
    authorBio: row.authorBio ?? null,
    kind: row.kind,
    title: row.title,
    content: row.content,
    coverImageUrl: row.coverImageUrl ?? null,
    externalLinks: Array.isArray(row.externalLinks) ? row.externalLinks : [],
    status: row.status,
    reviewNote: row.reviewNote ?? null,
    reviewerId: row.reviewerId ?? null,
    reviewedAt: row.reviewedAt ?? null,
    locale: row.locale,
    publishedAt: row.publishedAt ?? null,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    viewCount: Number(row.viewCount ?? 0),
    likeCount: Number(row.likeCount ?? 0),
    commentCount: Number(row.commentCount ?? 0),
    favoriteCount: Number(row.favoriteCount ?? 0),
  }));
}

/**
 * 管理员审核待审帖子（原子条件更新防多人同时点击覆盖）。
 */
export async function reviewCommunityPost(params: {
  postId: string;
  expectedUpdatedAt: string;
  reviewerId: string;
  approve: boolean;
  note?: string;
}): Promise<boolean> {
  const now = new Date().toISOString();
  const updated = await db
    .update(productCommunityPosts)
    .set({
      status: params.approve ? 'published' : 'rejected',
      reviewNote: params.approve ? null : (params.note ?? null),
      reviewerId: params.reviewerId,
      reviewedAt: now,
      publishedAt: params.approve ? now : null,
      updatedAt: now,
    })
    .where(
      and(
        eq(productCommunityPosts.id, params.postId),
        eq(productCommunityPosts.status, 'pending'),
        eq(productCommunityPosts.updatedAt, params.expectedUpdatedAt),
      ),
    )
    .returning({ id: productCommunityPosts.id });
  return updated.length > 0;
}

/** 管理员显式下架已发布帖子（如收到举报后处置），状态转为 rejected。 */
export async function takedownCommunityPost(params: {
  postId: string;
  reviewerId: string;
  note?: string;
}): Promise<boolean> {
  const now = new Date().toISOString();
  const updated = await db
    .update(productCommunityPosts)
    .set({
      status: 'rejected',
      reviewNote: params.note ?? '因违规或举报已被管理员下架',
      reviewerId: params.reviewerId,
      reviewedAt: now,
      updatedAt: now,
    })
    .where(
      and(
        eq(productCommunityPosts.id, params.postId),
        eq(productCommunityPosts.status, 'published'),
      ),
    )
    .returning({ id: productCommunityPosts.id });
  return updated.length > 0;
}

/** 批量查询已发布社区帖的轻量字段，供 sitemap.xml 使用（不读取正文）。 */
export async function listPublishedCommunitySitemapEntries(): Promise<
  Array<{ id: string; productId: string; lastModified: string }>
> {
  const rows = await db
    .select({
      id: productCommunityPosts.id,
      productId: productCommunityPosts.productId,
      publishedAt: productCommunityPosts.publishedAt,
      updatedAt: productCommunityPosts.updatedAt,
    })
    .from(productCommunityPosts)
    .where(eq(productCommunityPosts.status, 'published'))
    .orderBy(desc(productCommunityPosts.publishedAt))
    .limit(1000);
  return rows.map((row) => ({
    id: row.id,
    productId: row.productId,
    lastModified: row.publishedAt ?? row.updatedAt,
  }));
}

/** 批量查询一组社区帖的预览信息，供举报后台复用。 */
export async function getCommunityPostsPreviewByIds(
  ids: string[],
): Promise<Map<string, { title: string; status: string; productId: string }>> {
  const result = new Map<string, { title: string; status: string; productId: string }>();
  if (ids.length === 0) return result;
  const rows = await db
    .select({
      id: productCommunityPosts.id,
      title: productCommunityPosts.title,
      status: productCommunityPosts.status,
      productId: productCommunityPosts.productId,
    })
    .from(productCommunityPosts)
    .where(inArray(productCommunityPosts.id, ids));
  for (const row of rows) {
    result.set(row.id, { title: row.title, status: row.status, productId: row.productId });
  }
  return result;
}
