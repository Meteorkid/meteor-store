/**
 * 弹幕反馈的解析与聚合。
 *
 * 用户点某条弹幕后提交的正文长这样：
 *
 *   中文：【锐评弹幕 r303】原价 ¥99 的划线太细……\n\n我的补充：我也没看出在打折
 *   英文：【Roast e042】The strikethrough is too thin...\n\nMy take: Same here
 *
 * 后台只按编号聚合，不按正文相似度：编号是稳定的，文案以后改写也不会把历史
 * 反馈拆成两条。排行回答的问题是「哪句吐槽真的戳到人」，不是「哪条反馈最新」。
 *
 * 解析保持宽松：认不出的正文直接跳过，绝不让一条脏数据把整块排行打崩。
 */

export interface DanmakuFeedbackRow {
  id: string;
  content: string;
  createdAt: string;
}

export interface DanmakuRankEntry {
  /** 稳定编号 r001–r1000 / e001–e1000 */
  code: string;
  /** 提交时携带的原句，取最新一条，文案改版后仍显示用户当时看到的那句 */
  quote: string;
  /** 收到多少条补充 */
  count: number;
  /** 最近一条补充（去掉「我的补充：」前缀） */
  latestReply: string;
  latestAt: string;
  /** 最近一条反馈的数据库 id，后台需要跳到原始记录时用 */
  latestFeedbackId: string;
}

const HEADER_PATTERN = /^【(?:锐评弹幕|Roast(?:\s+danmaku)?)\s+([re]\d{3})】([^\n]*)\n*([\s\S]*)$/;
const REPLY_PREFIX = /^(?:我的补充|My take|My addition)\s*[：:]\s*/i;

export function parseDanmakuContent(content: string): { code: string; quote: string; reply: string } | null {
  const match = content.match(HEADER_PATTERN);
  if (!match) return null;
  const [, code, rawQuote, rawReply] = match;
  const quote = rawQuote.trim();
  const reply = rawReply.trim().replace(REPLY_PREFIX, '').trim();
  if (!quote && !reply) return null;
  return { code, quote, reply };
}

export function buildDanmakuRanking(rows: DanmakuFeedbackRow[], limit = 20): DanmakuRankEntry[] {
  const byCode = new Map<string, DanmakuRankEntry>();

  for (const row of rows) {
    const parsed = parseDanmakuContent(row.content);
    if (!parsed) continue;

    const current = byCode.get(parsed.code);
    if (!current) {
      byCode.set(parsed.code, {
        code: parsed.code,
        quote: parsed.quote,
        count: 1,
        latestReply: parsed.reply,
        latestAt: row.createdAt,
        latestFeedbackId: row.id,
      });
      continue;
    }

    current.count += 1;
    if (row.createdAt > current.latestAt) {
      current.latestAt = row.createdAt;
      current.latestFeedbackId = row.id;
      current.latestReply = parsed.reply;
      if (parsed.quote) current.quote = parsed.quote;
    }
  }

  return [...byCode.values()]
    .sort((a, b) => b.count - a.count || b.latestAt.localeCompare(a.latestAt))
    .slice(0, Math.max(0, limit));
}
