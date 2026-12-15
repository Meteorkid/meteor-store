import { roastLines, roastLinesEn } from '@/data/roast';
import type { RoastLine } from '@/data/roast/types';
import { getRedis } from './redis';

/**
 * 弹幕轻反应：同感 / 笑死 / 同意。
 *
 * 只存在 Redis，不进数据库：
 * - 这是可丢的互动计数，不值得为它加一张要迁移、要备份的表；
 * - 周榜用 sorted set，按 ISO 周自动换榜，旧榜 14 天后过期；
 * - 三类计数各一个 hash，字段是弹幕 id；HINCRBY 原子自增，不用读改写。
 *
 * 只允许站方预置文案（r/e 系列），用户自己发的弹幕不参与：
 * 那些 id 是 `feedback:{id}`，没有稳定的公开生命周期，也不该被拿来排名。
 */
export const DANMAKU_REACTION_TYPES = ['like', 'laugh', 'agree'] as const;
export type DanmakuReactionType = (typeof DANMAKU_REACTION_TYPES)[number];

const COUNTS_KEY_PREFIX = 'meteor:danmaku:reactions:count:';
const COUNTS_KEY_TTL_SECONDS = 60 * 60 * 24 * 180;
const WEEK_KEY_PREFIX = 'meteor:danmaku:reactions:week:';

const LINES_BY_LOCALE: Record<'zh' | 'en', Map<string, RoastLine>> = {
  zh: new Map(roastLines.map(line => [line.id, line])),
  en: new Map(roastLinesEn.map(line => [line.id, line])),
};

export function isDanmakuReactionType(value: unknown): value is DanmakuReactionType {
  return typeof value === 'string' && (DANMAKU_REACTION_TYPES as readonly string[]).includes(value);
}

/** 只认站方预置的弹幕 id，挡住任意字符串把 Redis 当键值库写。 */
export function isKnownDanmakuId(id: string): boolean {
  return LINES_BY_LOCALE.zh.has(id) || LINES_BY_LOCALE.en.has(id);
}

export function getKnownDanmakuLine(locale: 'zh' | 'en', id: string): RoastLine | undefined {
  return LINES_BY_LOCALE[locale].get(id);
}

/** 逗号分隔的 id 列表，去重、限长，非法项直接丢弃。 */
export function parseDanmakuIds(raw: string | null, limit = 50): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  for (const item of raw.split(',')) {
    const id = item.trim();
    if (id && isKnownDanmakuId(id)) seen.add(id);
    if (seen.size >= limit) break;
  }
  return [...seen];
}

/** ISO 周（UTC 口径）；跨年时按 ISO 年，不用自然年。 */
export function danmakuWeekKey(date = new Date()): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const isoYear = d.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const week = Math.ceil((((d.getTime() - yearStart.getTime()) / 86_400_000) + 1) / 7);
  return `${isoYear}-W${String(week).padStart(2, '0')}`;
}

export interface DanmakuReactionCounts {
  [id: string]: { like: number; laugh: number; agree: number };
}

export type DanmakuHotLine = RoastLine & { count: number };

function emptyCounts(): { like: number; laugh: number; agree: number } {
  return { like: 0, laugh: 0, agree: 0 };
}

/** 读一批弹幕的三类计数；Redis 不可用时返回全 0，不影响弹幕本身。 */
export async function getDanmakuReactionCounts(ids: string[]): Promise<DanmakuReactionCounts> {
  // Map 收集、fromEntries 出对象：用户给的 id 作键时不触发 __proto__ 等原型键问题
  const byId = new Map<string, { like: number; laugh: number; agree: number }>(
    ids.map((id) => [id, emptyCounts()]),
  );
  if (ids.length === 0) return Object.fromEntries(byId);

  const redis = getRedis();
  if (!redis) return Object.fromEntries(byId);

  try {
    const [like, laugh, agree] = await Promise.all(
      DANMAKU_REACTION_TYPES.map(type => redis.hmget(`${COUNTS_KEY_PREFIX}${type}`, ...ids)),
    );
    ids.forEach((id, index) => {
      byId.set(id, {
        like: Number(like[index]) || 0,
        laugh: Number(laugh[index]) || 0,
        agree: Number(agree[index]) || 0,
      });
    });
  } catch (error) {
    console.error('[danmaku-reactions] read failed:', error);
  }
  return Object.fromEntries(byId);
}

/** 原子自增：总数 hash + 本周 sorted set。返回该弹幕的最新总计数。 */
export async function addDanmakuReaction(
  id: string,
  reaction: DanmakuReactionType,
  now = new Date(),
): Promise<{ like: number; laugh: number; agree: number }> {
  const redis = getRedis();
  if (!redis) throw new Error('Redis unavailable');

  const weekKey = `${WEEK_KEY_PREFIX}${danmakuWeekKey(now)}`;
  const pipeline = redis.multi();
  pipeline.hincrby(`${COUNTS_KEY_PREFIX}${reaction}`, id, 1);
  pipeline.expire(`${COUNTS_KEY_PREFIX}${reaction}`, COUNTS_KEY_TTL_SECONDS);
  pipeline.zincrby(weekKey, 1, id);
  pipeline.expire(weekKey, 60 * 60 * 24 * 14);
  await pipeline.exec();

  return (await getDanmakuReactionCounts([id]))[id];
}

/** 本周热榜；只返回当前语言牌堆里还能找到的 id。 */
export async function getWeeklyHotDanmaku(
  locale: 'zh' | 'en',
  limit = 5,
  now = new Date(),
): Promise<DanmakuHotLine[]> {
  const redis = getRedis();
  if (!redis) return [];
  const weekKey = `${WEEK_KEY_PREFIX}${danmakuWeekKey(now)}`;

  try {
    const raw = await redis.zrevrange(weekKey, 0, Math.max(0, limit - 1), 'WITHSCORES');
    const lines: DanmakuHotLine[] = [];
    for (let i = 0; i < raw.length; i += 2) {
      const id = raw[i];
      const count = Number(raw[i + 1]) || 0;
      const line = getKnownDanmakuLine(locale, id);
      if (line) lines.push({ ...line, count });
    }
    return lines;
  } catch (error) {
    console.error('[danmaku-reactions] weekly top failed:', error);
    return [];
  }
}
