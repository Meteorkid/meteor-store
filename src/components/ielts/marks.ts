/**
 * 写作对照的句对标记（只存本机，和阅读位置、字号同一套 localStorage 约定）。
 *
 * 每篇一个 key：`ielts:marked:{slug}`，值是句对下标数组。
 * 写作库靠跨 key 聚合的快照显示「已标记 N」徽标和筛选，所以保存后广播一次事件。
 */
export const IELTS_MARKED_PREFIX = 'ielts:marked:';
const IELTS_MARKED_EVENT = 'ielts:marked-changed';

export function markKey(slug: string): string {
  return `${IELTS_MARKED_PREFIX}${slug}`;
}

/** 解析存下来的下标数组；重复、负数、非整数一律丢掉，避免被改过的值让页面崩掉。 */
export function parseIeltsMarked(raw: string | null): number[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((value): value is number => Number.isInteger(value) && value >= 0))].sort((a, b) => a - b);
  } catch {
    return [];
  }
}

export function saveIeltsMarked(slug: string, indices: number[]): void {
  try {
    if (indices.length) window.localStorage.setItem(markKey(slug), JSON.stringify(indices));
    else window.localStorage.removeItem(markKey(slug));
    window.dispatchEvent(new Event(IELTS_MARKED_EVENT));
  } catch {
    // 隐私模式或空间已满时仅本次会话有效，不影响阅读本身。
  }
}

/** useSyncExternalStore 快照：只取各篇标记数量拼成可比较字符串，服务端渲染为空串。 */
export function getIeltsMarkedSnapshot(): string {
  try {
    const parts: string[] = [];
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (!key?.startsWith(IELTS_MARKED_PREFIX)) continue;
      const count = parseIeltsMarked(window.localStorage.getItem(key)).length;
      if (count > 0) parts.push(`${key.slice(IELTS_MARKED_PREFIX.length)}=${count}`);
    }
    return parts.sort().join(';');
  } catch {
    return '';
  }
}

export function parseIeltsMarkedSnapshot(raw: string): Map<string, number> {
  const map = new Map<string, number>();
  if (!raw) return map;
  for (const part of raw.split(';')) {
    const at = part.lastIndexOf('=');
    if (at <= 0) continue;
    const count = Number(part.slice(at + 1));
    if (Number.isInteger(count) && count > 0) map.set(part.slice(0, at), count);
  }
  return map;
}

export function subscribeIeltsMarked(listener: () => void): () => void {
  window.addEventListener('storage', listener);
  window.addEventListener(IELTS_MARKED_EVENT, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(IELTS_MARKED_EVENT, listener);
  };
}
