import { and, desc, eq } from 'drizzle-orm';
import { db } from './db';
import { feedbacks } from './db/schema';
import { buildDanmakuRanking, type DanmakuRankEntry } from './danmaku-ranking';

export async function listFeedback() {
  return db
    .select()
    .from(feedbacks)
    .orderBy(desc(feedbacks.createdAt))
    .limit(100);
}

/**
 * 「被回复最多的锐评」。
 *
 * 弹幕正文自带编号，聚合只能在应用层做（SQL 里拆中文括号不如一个纯函数好测）。
 * 取最近 3000 条 danmaku 足够覆盖多年；排行按回复数降序，同分看最近时间。
 * 查询失败返回空数组：后台首页已经因为徽标查询学会了「不能把整页带崩」。
 */
export async function listDanmakuRanking(limit = 20): Promise<DanmakuRankEntry[]> {
  try {
    const rows = await db
      .select({
        id: feedbacks.id,
        content: feedbacks.content,
        createdAt: feedbacks.createdAt,
      })
      .from(feedbacks)
      .where(eq(feedbacks.type, 'danmaku'))
      .orderBy(desc(feedbacks.createdAt))
      .limit(3000);
    return buildDanmakuRanking(rows, limit);
  } catch (error) {
    console.error('Danmaku ranking error:', error);
    return [];
  }
}

export async function resolveFeedback(
  id: string,
  status: 'resolved' | 'dismissed',
  resolverId: string,
): Promise<boolean> {
  const result = await db
    .update(feedbacks)
    .set({
      status,
      resolverId,
      resolvedAt: new Date().toISOString(),
    })
    .where(and(eq(feedbacks.id, id), eq(feedbacks.status, 'pending')));
  return (result.rowCount ?? 0) > 0;
}
