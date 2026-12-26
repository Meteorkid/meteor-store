import { eq, and, desc, inArray, sql } from 'drizzle-orm';
import { roastLines, roastLinesEn } from '@/data/roast';
import { db } from './db';
import { reports, comments, posts, users, feedbacks, productCommunityPosts } from './db/schema';

/**
 * UGC 举报服务层。
 *
 * 举报对象：评论（comments.id）、读者投稿（posts.id）或弹幕。
 * 站主自己的文件文章不通过这里举报——它来自仓库,有问题直接 GitHub PR。
 *
 * 弹幕有两类 targetId：
 * - 站方预置条 `r001` / `e001`：不落库，预览时直接从锐评数据里查文案；
 * - 观众自己发的 `viewer-{feedbackId}`：创建举报时归一化成 `feedback:{id}`，
 *   预览时回查 `feedbacks`，并限制 `type='danmaku'`，避免把普通反馈当弹幕展示。
 *
 * 限频由 API 层做（每用户每分钟 5 次,防止恶意刷举报队列）。
 * 这里只负责数据正确性。
 */

export type ReportTargetType = 'comment' | 'post' | 'community_post' | 'danmaku';
export type ReportReason = 'spam' | 'abuse' | 'nsfw' | 'illegal' | 'other';
export type ReportStatus = 'pending' | 'resolved' | 'dismissed';

export interface ReportInput {
  targetType: ReportTargetType;
  targetId: string;
  reporterId: string;
  reason: ReportReason;
  detail?: string;
  /** 弹幕举报发生时的页面路径，便于管理员判断上下文；只写入 detail 尾部 */
  pagePath?: string;
}

export interface AdminReportRow {
  id: string;
  targetType: ReportTargetType;
  targetId: string;
  reason: ReportReason;
  detail: string | null;
  status: ReportStatus;
  reporterName: string | null;
  reporterEmail: string | null;
  createdAt: string;
  resolvedAt: string | null;
  /** 被举报内容的预览（评论正文 / 投稿标题 / 弹幕文案） */
  targetPreview: string | null;
  /** 被举报内容当前状态（评论: approved/pending/rejected;投稿: published/pending/...） */
  targetStatus: string | null;
  /** 产品社区帖所属产品 ID，供后台直达对应社区页 */
  targetProductId?: string | null;
}

const DANMAKU_LINE_TEXT = new Map(
  [...roastLines, ...roastLinesEn].map(line => [line.id, line.text] as const),
);

const FEEDBACK_TARGET_PREFIX = 'feedback:';
const VIEWER_TARGET_PREFIX = 'viewer-';

function normalizeDanmakuTargetId(targetId: string): string {
  if (targetId.startsWith(VIEWER_TARGET_PREFIX)) {
    return `${FEEDBACK_TARGET_PREFIX}${targetId.slice(VIEWER_TARGET_PREFIX.length)}`;
  }
  return targetId;
}

function cleanDanmakuText(text: string | null): string | null {
  if (!text) return null;
  const cleaned = text.replace(/^【(?:观众弹幕|Viewer danmaku)】\s*/, '').trim();
  return cleaned || text;
}


/**
 * 创建举报。
 *
 * 验证目标存在性：
 *  - 评论必须存在（任意状态都允许举报——pending 的评论管理员可能还没看到问题）
 *  - 投稿必须存在,且只允许举报 published 状态的（pending 的投稿管理员本来就正在审,无需举报）
 *  - 弹幕必须是站方预置编号，或一条真实存在的 `type='danmaku'` 反馈
 *
 * 不做"同一用户对同一目标只能举报一次"约束：用户可能因新增违规内容再次举报。
 * 队列由管理员侧按 (targetType, targetId) 聚合查看,重复举报不挤压队列。
 */
export async function createReport(input: ReportInput): Promise<{ id: string }> {
  let targetId = input.targetId;

  // 校验目标存在
  if (input.targetType === 'comment') {
    const [row] = await db
      .select({ id: comments.id })
      .from(comments)
      .where(eq(comments.id, targetId))
      .limit(1);
    if (!row) {
      throw new ReportError('被举报的评论不存在');
    }
  } else if (input.targetType === 'post') {
    const [row] = await db
      .select({ id: posts.id, status: posts.status })
      .from(posts)
      .where(eq(posts.id, targetId))
      .limit(1);
    if (!row) {
      throw new ReportError('被举报的文章不存在');
    }
    if (row.status !== 'published') {
      throw new ReportError('只能举报已发布的文章');
    }
  } else if (input.targetType === 'community_post') {
    const [row] = await db
      .select({ id: productCommunityPosts.id, status: productCommunityPosts.status })
      .from(productCommunityPosts)
      .where(eq(productCommunityPosts.id, targetId))
      .limit(1);
    if (!row) {
      throw new ReportError('被举报的社区帖子不存在');
    }
    if (row.status !== 'published') {
      throw new ReportError('只能举报已发布的社区帖子');
    }
  } else {
    targetId = normalizeDanmakuTargetId(targetId);
    if (targetId.startsWith(FEEDBACK_TARGET_PREFIX)) {
      const feedbackId = targetId.slice(FEEDBACK_TARGET_PREFIX.length);
      const [row] = await db
        .select({ id: feedbacks.id })
        .from(feedbacks)
        .where(and(eq(feedbacks.id, feedbackId), eq(feedbacks.type, 'danmaku')))
        .limit(1);
      if (!row) {
        throw new ReportError('被举报的弹幕不存在');
      }
    } else if (!DANMAKU_LINE_TEXT.has(targetId)) {
      throw new ReportError('被举报的弹幕不存在');
    }
  }

  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const detail = input.targetType === 'danmaku' && input.pagePath
    ? [input.detail?.trim(), `页面：${input.pagePath}`].filter(Boolean).join('\n')
    : input.detail ?? null;

  await db.insert(reports).values({
    id,
    targetType: input.targetType,
    targetId,
    reporterId: input.reporterId,
    reason: input.reason,
    detail,
    status: 'pending',
    createdAt: now,
  });

  return { id };
}

/**
 * 管理员侧查询：举报列表,按时间倒序。
 * 可按 status / targetType / targetId 过滤。targetId 必须配合 targetType 使用。
 * 返回包含被举报内容的预览与状态（供管理员判断是否已处理过）。
 *
 * 当传入 targetType + targetId 时,会过滤到具体目标的全部举报——
 * 用于 admin/posts / admin/comments 列表点「查看举报」跳转的场景。
 */
export async function listReports(
  status?: ReportStatus,
  targetType?: ReportTargetType,
  targetId?: string,
): Promise<AdminReportRow[]> {
  const conditions = [];
  if (status) conditions.push(eq(reports.status, status));
  if (targetType) conditions.push(eq(reports.targetType, targetType));
  if (targetId && targetType) conditions.push(eq(reports.targetId, targetId));

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const rows = await db
    .select({
      id: reports.id,
      targetType: reports.targetType,
      targetId: reports.targetId,
      reason: reports.reason,
      detail: reports.detail,
      status: reports.status,
      reporterName: users.name,
      reporterEmail: users.email,
      createdAt: reports.createdAt,
      resolvedAt: reports.resolvedAt,
    })
    .from(reports)
    .leftJoin(users, eq(reports.reporterId, users.id))
    .where(where)
    .orderBy(desc(reports.createdAt));

  if (rows.length === 0) return [];

  // 批量取被举报内容的预览。三种 targetType 分别查,用 inArray 批量拉。
  const commentIds = rows
    .filter((r) => r.targetType === 'comment')
    .map((r) => r.targetId);
  const postIds = rows
    .filter((r) => r.targetType === 'post')
    .map((r) => r.targetId);
  const communityPostIds = rows
    .filter((r) => r.targetType === 'community_post')
    .map((r) => r.targetId);
  const feedbackIds = rows
    .filter((r) => r.targetType === 'danmaku' && r.targetId.startsWith(FEEDBACK_TARGET_PREFIX))
    .map((r) => r.targetId.slice(FEEDBACK_TARGET_PREFIX.length));

  const commentMap = new Map<string, { content: string; status: string }>();
  const postMap = new Map<string, { title: string; status: string }>();
  const communityPostMap = new Map<string, { title: string; status: string; productId: string }>();
  const feedbackMap = new Map<string, { content: string; status: string }>();

  if (commentIds.length > 0) {
    const list = await db
      .select({ id: comments.id, content: comments.content, status: comments.status })
      .from(comments)
      .where(inArray(comments.id, commentIds));
    for (const c of list) commentMap.set(c.id, { content: c.content, status: c.status });
  }

  if (postIds.length > 0) {
    const list = await db
      .select({ id: posts.id, title: posts.title, status: posts.status })
      .from(posts)
      .where(inArray(posts.id, postIds));
    for (const p of list) postMap.set(p.id, { title: p.title, status: p.status });
  }

  if (communityPostIds.length > 0) {
    const list = await db
      .select({
        id: productCommunityPosts.id,
        title: productCommunityPosts.title,
        status: productCommunityPosts.status,
        productId: productCommunityPosts.productId,
      })
      .from(productCommunityPosts)
      .where(inArray(productCommunityPosts.id, communityPostIds));
    for (const p of list) {
      communityPostMap.set(p.id, { title: p.title, status: p.status, productId: p.productId });
    }
  }

  if (feedbackIds.length > 0) {
    const list = await db
      .select({ id: feedbacks.id, content: feedbacks.content, status: feedbacks.status })
      .from(feedbacks)
      .where(and(inArray(feedbacks.id, feedbackIds), eq(feedbacks.type, 'danmaku')));
    for (const feedback of list) {
      feedbackMap.set(feedback.id, { content: feedback.content, status: feedback.status });
    }
  }

  return rows.map((r) => {
    const common = {
      id: r.id,
      targetType: r.targetType as ReportTargetType,
      targetId: r.targetId,
      reason: r.reason as ReportReason,
      detail: r.detail,
      status: r.status as ReportStatus,
      reporterName: r.reporterName,
      reporterEmail: r.reporterEmail,
      createdAt: r.createdAt,
      resolvedAt: r.resolvedAt,
    };
    if (r.targetType === 'comment') {
      const c = commentMap.get(r.targetId);
      return {
        ...common,
        targetPreview: c?.content ?? null,
        targetStatus: c?.status ?? null,
      };
    }
    if (r.targetType === 'danmaku') {
      const feedbackId = r.targetId.startsWith(FEEDBACK_TARGET_PREFIX)
        ? r.targetId.slice(FEEDBACK_TARGET_PREFIX.length)
        : null;
      const feedback = feedbackId ? feedbackMap.get(feedbackId) : null;
      return {
        ...common,
        targetPreview: feedback
          ? cleanDanmakuText(feedback.content)
          : DANMAKU_LINE_TEXT.get(r.targetId) ?? null,
        targetStatus: feedback?.status ?? null,
      };
    }
    if (r.targetType === 'community_post') {
      const p = communityPostMap.get(r.targetId);
      return {
        ...common,
        targetPreview: p?.title ?? null,
        targetStatus: p?.status ?? null,
        targetProductId: p?.productId ?? null,
      };
    }
    const p = postMap.get(r.targetId);
    return {
      ...common,
      targetPreview: p?.title ?? null,
      targetStatus: p?.status ?? null,
    };
  });
}

/**
 * 管理员处理举报。条件更新防并发：只有 pending 的能被处理。
 *
 * 注意：这里只改举报记录自身状态,**不会自动删除/驳回被举报内容**——
 * 删除评论走 /api/admin/comments,驳回投稿走 /api/admin/posts。
 * 让管理员显式做这两个动作,避免"举报即删"被人当武器。
 */
export async function resolveReport(params: {
  reportId: string;
  action: 'resolve' | 'dismiss';
  resolverId: string;
}): Promise<void> {
  const { reportId, action, resolverId } = params;
  const now = new Date().toISOString();
  const nextStatus: ReportStatus = action === 'resolve' ? 'resolved' : 'dismissed';

  // 条件更新:只对 pending 状态的举报生效
  const updatedRows = await db
    .update(reports)
    .set({ status: nextStatus, resolverId, resolvedAt: now })
    .where(and(eq(reports.id, reportId), eq(reports.status, 'pending')))
    .returning({ id: reports.id });

  if (updatedRows.length > 0) return;

  // 条件更新未命中时再查询,区分记录不存在与已被其他管理员处理
  const [row] = await db
    .select({ status: reports.status })
    .from(reports)
    .where(eq(reports.id, reportId))
    .limit(1);

  if (!row) {
    throw new ReportError('举报记录不存在');
  }
  throw new ReportError('该举报已被处理过,无需重复操作');
}

export class ReportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ReportError';
  }
}

/**
 * 批量查询一组目标的 pending 举报数。
 * 用于 admin/posts / admin/comments 列表显示「该内容有 N 条待处理举报」。
 *
 * 只统计 pending——已 resolved/dismissed 的不再提示管理员。
 * 返回 Map<targetId, count>,未命中的 targetId 不在 Map 中(调用方按 0 处理)。
 *
 * targetType 决定查询条件: 评论、投稿与弹幕的 targetId 分属不同空间,
 * 调用方按需各调一次,不要混查。
 */
export async function countPendingReports(
  targetType: ReportTargetType,
  targetIds: string[],
): Promise<Map<string, number>> {
  const result = new Map<string, number>();
  if (targetIds.length === 0) return result;

  const rows = await db
    .select({
      targetId: reports.targetId,
      count: sql<number>`count(*)::int`,
    })
    .from(reports)
    .where(
      and(
        eq(reports.targetType, targetType),
        eq(reports.status, 'pending'),
        inArray(reports.targetId, targetIds),
      ),
    )
    .groupBy(reports.targetId);

  for (const r of rows) {
    result.set(r.targetId, r.count);
  }
  return result;
}
