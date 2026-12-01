/**
 * Meteor TV 的跨端观看状态。
 *
 * 这里只放纯数据与纯函数：浏览器本地存储、API、数据库都用同一套 shape，
 * 避免电视端和电脑端各自维护一份“看起来差不多”的字段。
 *
 * `history` 与 `progress` 的语义和页面一致：
 * - history 记录“看过/看完”，按 lastWatchedAt 排序；
 * - progress 记录续播点，按 updatedAt 取最新；
 * - 清空历史只推进 historyClearedAt，不碰 progress。
 */
export type TvHistoryEntry = {
  lastWatchedAt: number;
  finished: boolean;
};

export type TvProgressEntry = {
  current: number;
  duration: number;
  updatedAt: number;
};

export type TvWatchData = {
  history: Record<string, TvHistoryEntry>;
  progress: Record<string, TvProgressEntry>;
  /** 最近一次“清空历史”的时间；更早的历史条目不再展示。 */
  historyClearedAt: number;
  /** 单条移除的墓碑；某部片在这个时间之前的历史不再展示。 */
  historyRemoved: Record<string, number>;
};

export type TvWatchResponse = TvWatchData & {
  /** 服务端最近一次写入时间；纯本地状态为 null。 */
  updatedAt: string | null;
};

export const TV_WATCH_ENTRY_LIMIT = 200;
/** 允许客户端时钟最多领先一天，防止未来时间戳永久压住其他设备。 */
const MAX_CLOCK_SKEW_MS = 24 * 60 * 60 * 1000;
const MAX_TIMESTAMP = 8_640_000_000_000_000;

export function emptyTvWatchData(): TvWatchData {
  return { history: {}, progress: {}, historyClearedAt: 0, historyRemoved: {} };
}

function safeTimestamp(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  return Math.min(MAX_TIMESTAMP, Math.max(0, Math.trunc(value)));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function safeKey(value: string): boolean {
  return /^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
}

function normalizeHistoryEntry(value: unknown): TvHistoryEntry | null {
  if (!isRecord(value)) return null;
  const lastWatchedAt = safeTimestamp(value.lastWatchedAt);
  if (lastWatchedAt <= 0) return null;
  return { lastWatchedAt, finished: value.finished === true };
}

function normalizeProgressEntry(value: unknown): TvProgressEntry | null {
  if (!isRecord(value)) return null;
  const current = safeTimestamp(value.current);
  const duration = safeTimestamp(value.duration);
  const updatedAt = safeTimestamp(value.updatedAt);
  if (current <= 0 || duration <= 0 || updatedAt <= 0) return null;
  return {
    current: Math.min(current, duration),
    duration,
    updatedAt,
  };
}

function trimNewest<T extends { lastWatchedAt: number }>(
  entries: Array<[string, T]>,
  limit = TV_WATCH_ENTRY_LIMIT,
): Array<[string, T]> {
  return entries
    .sort((a, b) => b[1].lastWatchedAt - a[1].lastWatchedAt)
    .slice(0, limit);
}

function trimNewestProgress(
  entries: Array<[string, TvProgressEntry]>,
  limit = TV_WATCH_ENTRY_LIMIT,
): Array<[string, TvProgressEntry]> {
  return entries
    .sort((a, b) => b[1].updatedAt - a[1].updatedAt)
    .slice(0, limit);
}

/**
 * 把未知来源（localStorage、请求体、数据库 jsonb）压成可信的 shape。
 * 非法条目直接丢弃，而不是把坏数据继续传播到另一台设备。
 */
export function normalizeTvWatchData(value: unknown, now = Date.now()): TvWatchData {
  const maxTimestamp = Math.min(MAX_TIMESTAMP, now + MAX_CLOCK_SKEW_MS);
  if (!isRecord(value)) return emptyTvWatchData();

  const history: Array<[string, TvHistoryEntry]> = [];
  if (isRecord(value.history)) {
    for (const [id, entry] of Object.entries(value.history)) {
      if (!safeKey(id)) continue;
      const normalized = normalizeHistoryEntry(entry);
      if (normalized && normalized.lastWatchedAt <= maxTimestamp) history.push([id, normalized]);
    }
  }

  const progress: Array<[string, TvProgressEntry]> = [];
  if (isRecord(value.progress)) {
    for (const [id, entry] of Object.entries(value.progress)) {
      if (!safeKey(id)) continue;
      const normalized = normalizeProgressEntry(entry);
      if (normalized && normalized.updatedAt <= maxTimestamp) progress.push([id, normalized]);
    }
  }

  const historyRemoved: Record<string, number> = {};
  if (isRecord(value.historyRemoved)) {
    for (const [id, timestamp] of Object.entries(value.historyRemoved)) {
      if (!safeKey(id)) continue;
      const normalized = safeTimestamp(timestamp);
      if (normalized > 0 && normalized <= maxTimestamp) historyRemoved[id] = normalized;
    }
  }

  const historyClearedAt = Math.min(safeTimestamp(value.historyClearedAt), maxTimestamp);
  return {
    history: Object.fromEntries(trimNewest(history)),
    progress: Object.fromEntries(trimNewestProgress(progress)),
    historyClearedAt,
    historyRemoved,
  };
}

/**
 * 两台设备合并：每部片取更晚的历史/进度，墓碑取更晚的时间。
 *
 * 这样离线设备恢复网络后，不需要“整份覆盖”另一台设备刚写的数据；
 * 清空历史或单条移除也不会被旧设备手里的旧数据带回来。
 */
export function mergeTvWatchData(
  left: TvWatchData | unknown,
  right: TvWatchData | unknown,
  now = Date.now(),
): TvWatchData {
  const a = normalizeTvWatchData(left, now);
  const b = normalizeTvWatchData(right, now);

  const history = new Map<string, TvHistoryEntry>(Object.entries(a.history));
  for (const [id, entry] of Object.entries(b.history)) {
    const current = history.get(id);
    if (!current || entry.lastWatchedAt > current.lastWatchedAt
      || (entry.lastWatchedAt === current.lastWatchedAt && entry.finished && !current.finished)) {
      history.set(id, entry);
    }
  }

  const progress = new Map<string, TvProgressEntry>(Object.entries(a.progress));
  for (const [id, entry] of Object.entries(b.progress)) {
    const current = progress.get(id);
    if (!current || entry.updatedAt >= current.updatedAt) progress.set(id, entry);
  }

  const historyRemoved = { ...a.historyRemoved };
  for (const [id, timestamp] of Object.entries(b.historyRemoved)) {
    historyRemoved[id] = Math.max(historyRemoved[id] ?? 0, timestamp);
  }
  const historyClearedAt = Math.max(a.historyClearedAt, b.historyClearedAt);

  const visibleHistory = [...history.entries()].filter(([id, entry]) => {
    if (entry.lastWatchedAt <= historyClearedAt) return false;
    const removedAt = historyRemoved[id] ?? 0;
    return entry.lastWatchedAt > removedAt;
  });

  return {
    history: Object.fromEntries(trimNewest(visibleHistory)),
    progress: Object.fromEntries(trimNewestProgress([...progress.entries()])),
    historyClearedAt,
    historyRemoved,
  };
}

/** 本地读取后立即套用墓碑，离线时也不会把已移除的片重新显示出来。 */
export function filterTvHistory(
  history: Record<string, TvHistoryEntry>,
  historyClearedAt: number,
  historyRemoved: Record<string, number>,
): Record<string, TvHistoryEntry> {
  return Object.fromEntries(
    Object.entries(history).filter(([id, entry]) => (
      entry.lastWatchedAt > historyClearedAt && entry.lastWatchedAt > (historyRemoved[id] ?? 0)
    )),
  );
}

/** 只用于判断是否需要上传，不参与业务比较。 */
export function serializeTvWatchData(value: TvWatchData): string {
  return JSON.stringify({
    history: value.history,
    progress: value.progress,
    historyClearedAt: value.historyClearedAt,
    historyRemoved: value.historyRemoved,
  });
}
