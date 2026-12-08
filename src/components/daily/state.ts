import { dailyEditionChannels, DAILY_CHANNEL_IDS, DAILY_EDITION_CHANNEL_IDS, DailyPreferencesSchema, DailyPreferencesStateSchema, isDailyHistoryDate, type DailyChannelId, type DailyEditionChannelId, type DailyEdition, type DailyPreferences, type DailyPreferencesState } from '@/lib/daily/types';

export const GUEST_PREFERENCES_KEY = 'ms_daily_preferences_v1:guest';
export const DAILY_STORAGE_EVENT = 'daily-storage-changed';
export const DAILY_PREFERENCES_EVENT = 'daily-preferences-changed';
export const MAX_DAILY_READ_KEYS = DAILY_EDITION_CHANNEL_IDS.length * 30;

export function latestDailyUpdate(editions: readonly DailyEdition[]): string | null {
  return editions.filter(edition => edition.status === 'published' && edition.content !== null
    && Number.isFinite(Date.parse(edition.updatedAt)))
    .reduce<string | null>((latest, edition) => !latest || Date.parse(edition.updatedAt) > Date.parse(latest) ? edition.updatedAt : latest, null);
}

export function parseGuestPreferences(raw: string | null): DailyPreferences | null {
  if (!raw) return null;
  try {
    const parsed = DailyPreferencesSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function pickPreferences(userId: string | null, account: DailyPreferences | null, guest: DailyPreferences | null) {
  return userId === null ? guest : account;
}

export class DailyPreferencesOwnerChangedError extends Error {}

export function parseAccountPreferences(value: unknown, userId: string): DailyPreferencesState {
  if (!value || typeof value !== 'object' || !('userId' in value) || value.userId !== userId || !('preferences' in value)) {
    throw new DailyPreferencesOwnerChangedError('preferences owner changed');
  }
  return DailyPreferencesStateSchema.parse({ preferences: value.preferences, revision: 'revision' in value ? value.revision : undefined });
}

/**
 * 用户自定义顺序只作用于日刊栏目。旧偏好可能还带着 masters；
 * 它已经不再是 Daily 栏目，读取时直接丢弃。
 */
export function orderDailyChannels(channels: readonly DailyChannelId[]): DailyEditionChannelId[] {
  const seen = new Set<DailyEditionChannelId>();
  return channels.filter((id): id is DailyEditionChannelId => {
    if (id === 'masters' || seen.has(id) || !DAILY_CHANNEL_IDS.includes(id)) return false;
    seen.add(id);
    return true;
  });
}

export function visibleChannels(view: 'all' | 'following', preferences: DailyPreferences | null): DailyEditionChannelId[] {
  if (preferences === null) return [...DAILY_EDITION_CHANNEL_IDS];
  const followed = orderDailyChannels(preferences.channels);
  if (view === 'following') {
    // 旧偏好如果只选了已下线的申请日历，视作未设置，回退到默认日刊栏目。
    return followed.length === 0 && preferences.channels.length > 0 ? [...DAILY_EDITION_CHANNEL_IDS] : followed;
  }
  // 「全部栏目」先按用户顺序展示已关注栏目，未关注栏目按默认顺序补在后面。
  const rest = DAILY_EDITION_CHANNEL_IDS.filter(id => !followed.includes(id));
  return [...followed, ...rest];
}

/** 概览和正文使用同一期、同一组栏目；全年日历不参与日刊阅读进度。 */
export function getDailyEditionEntries(date: string, selected: readonly DailyChannelId[], editions: readonly DailyEdition[], readKeys: readonly string[]) {
  return selected.flatMap(id => {
    const channel = dailyEditionChannels.find(item => item.id === id);
    if (!channel) return [];
    const edition = editions.find(item => item.date === date && item.channel === channel.id);
    const status: 'published' | 'empty' | 'failed' | 'unpublished' = edition?.status === 'published' && edition.content !== null ? 'published'
      : edition?.status === 'empty' ? 'empty' : edition?.status === 'failed' ? 'failed' : 'unpublished';
    return [{ channel, edition, status, isRead: status === 'published' && readKeys.includes(`${date}:${channel.id}`) }];
  });
}

export type DailyEditionEntry = ReturnType<typeof getDailyEditionEntries>[number];

export function dailyReadStorageKey(userId: string | null) {
  return `ms_daily_read_v1:${userId === null ? 'guest' : `user:${encodeURIComponent(userId)}`}`;
}

export function parseReadKeys(raw: string | null, today: string): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((item): item is string => {
      if (typeof item !== 'string') return false;
      const [date, channel, extra] = item.split(':');
      return extra === undefined && isDailyHistoryDate(date, today)
        && DAILY_EDITION_CHANNEL_IDS.some(id => id === channel);
    }))].slice(-MAX_DAILY_READ_KEYS);
  } catch {
    return [];
  }
}

export function toggleReadKey(keys: string[], key: string): string[] {
  return keys.includes(key) ? keys.filter(item => item !== key) : [...keys, key].slice(-MAX_DAILY_READ_KEYS);
}

export function gradeAnswers(answers: Array<number | undefined>, expected: number[]): number {
  return expected.filter((answer, index) => answers[index] === answer).length;
}
