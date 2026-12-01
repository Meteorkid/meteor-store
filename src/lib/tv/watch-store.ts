import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { tvWatchStates } from '@/lib/db/schema';
import {
  emptyTvWatchData,
  mergeTvWatchData,
  normalizeTvWatchData,
  type TvWatchData,
  type TvWatchResponse,
} from './watch-state';

/**
 * 读取某账号的观看状态。没有记录时返回空状态，而不是 404：
 * TV 首次登录、第一次跨端同步都应该是一条正常路径。
 */
export async function getTvWatchState(userId: string): Promise<TvWatchResponse> {
  const [row] = await db
    .select({
      history: tvWatchStates.history,
      progress: tvWatchStates.progress,
      historyClearedAt: tvWatchStates.historyClearedAt,
      historyRemoved: tvWatchStates.historyRemoved,
      updatedAt: tvWatchStates.updatedAt,
    })
    .from(tvWatchStates)
    .where(eq(tvWatchStates.userId, userId))
    .limit(1);

  if (!row) return { ...emptyTvWatchData(), updatedAt: null };

  // 数据库里的 jsonb 也可能来自旧版本/手工修复；返回前统一清洗一次。
  const normalized = normalizeTvWatchData(row);
  return {
    ...mergeTvWatchData(normalized, emptyTvWatchData()),
    updatedAt: row.updatedAt,
  };
}

/**
 * 合并写入：服务端先读旧值再按时间戳合并，避免两台设备几乎同时播放时
 * 后到的整份请求把另一台刚写的历史覆盖掉。
 *
 * 这里不加事务锁：这是一台电视 + 一台电脑的低频个人数据，冲突窗口很小；
 * 合并逻辑和客户端一致，真正需要强一致时再升级成行锁。
 */
export async function saveTvWatchState(
  userId: string,
  incoming: TvWatchData,
): Promise<TvWatchResponse> {
  const existing = await getTvWatchState(userId);
  const merged = mergeTvWatchData(existing, incoming);
  const updatedAt = new Date().toISOString();

  await db
    .insert(tvWatchStates)
    .values({
      userId,
      history: merged.history,
      progress: merged.progress,
      historyClearedAt: merged.historyClearedAt,
      historyRemoved: merged.historyRemoved,
      updatedAt,
    })
    .onConflictDoUpdate({
      target: tvWatchStates.userId,
      set: {
        history: merged.history,
        progress: merged.progress,
        historyClearedAt: merged.historyClearedAt,
        historyRemoved: merged.historyRemoved,
        updatedAt,
      },
    });

  return { ...merged, updatedAt };
}
