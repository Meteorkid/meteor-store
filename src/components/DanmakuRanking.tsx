import { getTranslations } from 'next-intl/server';
import { formatAdminTimestamp } from '@/lib/admin-date';
import type { DanmakuRankEntry } from '@/lib/danmaku-ranking';

/**
 * 「被回复最多的锐评」看板。
 *
 * 筛选过的反馈列表告诉你「有什么新意见」，这块回答另一个问题：
 * 1000 条预置吐槽里，哪一句最常被用户接话。数字高说明那句话真的戳到了，
 * 下一轮改版应该先改它——而不是先改声音最大的那一条。
 *
 * 纯服务端渲染，没有交互；数字与时间都来自数据库，不缓存。
 */
export default async function DanmakuRanking({
  entries,
  locale,
}: {
  entries: DanmakuRankEntry[];
  locale: string;
}) {
  const t = await getTranslations({ locale, namespace: 'AdminFeedbackPage' });

  return (
    <section className="rounded-2xl border border-amber-200/15 bg-amber-200/[0.03] p-6">
      <header>
        <h2 className="t-title-4 text-amber-100/90">{t('roastTitle')}</h2>
        <p className="mt-1 text-sm text-white/50">{t('roastSubtitle')}</p>
      </header>

      {entries.length === 0 ? (
        <p className="mt-6 text-sm text-white/40">{t('roastEmpty')}</p>
      ) : (
        <ol className="mt-5 grid gap-3 lg:grid-cols-2">
          {entries.map((entry, index) => (
            <li
              key={entry.code}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/45">
                <span className="font-mono text-white/35">{String(index + 1).padStart(2, '0')}</span>
                <code className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[11px] text-amber-200/80">
                  {entry.code}
                </code>
                <span className="rounded-full bg-amber-300/10 px-2 py-0.5 text-amber-100/80">
                  {t('roastReplies', { count: entry.count })}
                </span>
                <time className="ml-auto" dateTime={entry.latestAt}>
                  {formatAdminTimestamp(entry.latestAt, locale)}
                </time>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/80">「{entry.quote}」</p>
              {entry.latestReply && (
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/45">
                  ↳ {entry.latestReply}
                </p>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
