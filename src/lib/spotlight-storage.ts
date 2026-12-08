/**
 * Spotlight 搜索历史的本地存储。
 *
 * 历史/最近记录原本没有用户隔离，TV 片名一旦写进去，同一台设备上的下一个
 * 访客就能看到。v2 起：TV 结果不写历史；升级后的第一次加载清掉旧记录。
 */
export const SPOTLIGHT_HISTORY_KEY = 'spotlight:history';
export const SPOTLIGHT_RECENT_KEY = 'spotlight:recent';
export const SPOTLIGHT_PRIVACY_VERSION_KEY = 'spotlight:privacy-v2';

function getStorage(): Storage | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    return localStorage;
  } catch {
    return null;
  }
}

/** 首次加载时清掉 v2 之前的共享历史；只跑一次。 */
export function ensureSpotlightHistoryPrivacy(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    if (storage.getItem(SPOTLIGHT_PRIVACY_VERSION_KEY) === '1') return;
    storage.removeItem(SPOTLIGHT_HISTORY_KEY);
    storage.removeItem(SPOTLIGHT_RECENT_KEY);
    storage.setItem(SPOTLIGHT_PRIVACY_VERSION_KEY, '1');
  } catch {
    // localStorage 被禁用/写满时不阻塞搜索。
  }
}

/** 登出时清掉历史；不保留任何可能含 TV 片名的记录。 */
export function clearSpotlightHistory(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(SPOTLIGHT_HISTORY_KEY);
    storage.removeItem(SPOTLIGHT_RECENT_KEY);
    storage.setItem(SPOTLIGHT_PRIVACY_VERSION_KEY, '1');
  } catch {
    // 忽略存储异常。
  }
}
