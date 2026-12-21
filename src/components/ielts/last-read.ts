/**
 * 写作对照的阅读位置记忆（只存本机）。
 *
 * 微信读书、浏览器阅读器都会在回到书架时给一张「继续阅读」卡片：
 * 13 对正文重新滑到上次那句太费劲，回去时应当一步落在原地。
 * 和配色 / 字号 / 只看 8 分版同一套 localStorage 约定，不新增接口。
 */
export const IELTS_LAST_READ_KEY = 'ielts:last-read';
const IELTS_LAST_READ_EVENT = 'ielts:last-read-changed';

export interface IeltsLastRead {
  slug: string;
  /** 0 起的句对下标；只在读到第 2 对及以后才记，避免刚打开就把更早的进度覆盖掉 */
  pair: number;
  total: number;
  at: number;
}

/** 解析存下来的原始字符串；任何一项不合法都当没有记录（旧版本/被改过的值不会让列表崩）。 */
export function parseIeltsLastRead(raw: string | null): IeltsLastRead | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<IeltsLastRead>;
    if (typeof parsed.slug !== 'string' || !parsed.slug) return null;
    if (typeof parsed.pair !== 'number' || !Number.isInteger(parsed.pair) || parsed.pair <= 0) return null;
    if (typeof parsed.total !== 'number' || !Number.isInteger(parsed.total) || parsed.total <= 0) return null;
    return { slug: parsed.slug, pair: parsed.pair, total: parsed.total, at: typeof parsed.at === 'number' ? parsed.at : 0 };
  } catch {
    return null;
  }
}

/** useSyncExternalStore 的快照：原始字符串可比较，不会因每次新对象而无限重渲染。 */
export function getIeltsLastReadSnapshot(): string {
  try {
    return window.localStorage.getItem(IELTS_LAST_READ_KEY) ?? '';
  } catch {
    return '';
  }
}

export function subscribeIeltsLastRead(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(IELTS_LAST_READ_EVENT, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(IELTS_LAST_READ_EVENT, listener);
  };
}

export function saveIeltsLastRead(slug: string, pair: number, total: number) {
  if (pair <= 0 || total <= 0) return;
  try {
    const payload: IeltsLastRead = { slug, pair, total, at: Date.now() };
    window.localStorage.setItem(IELTS_LAST_READ_KEY, JSON.stringify(payload));
  } catch {
    // 隐私模式或空间已满时静默放弃，不影响阅读本身。
  }
}

export function clearIeltsLastRead() {
  try {
    window.localStorage.removeItem(IELTS_LAST_READ_KEY);
    window.dispatchEvent(new Event(IELTS_LAST_READ_EVENT));
  } catch {
    // 同上。
  }
}