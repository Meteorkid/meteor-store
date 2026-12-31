import type { DailyEditionEntry } from './state';
import type { DailyCopy } from './text';
import styles from './DailyOverview.module.css';

export default function DailyOverview({ entries, isToday, locale, copy }: {
  entries: DailyEditionEntry[];
  isToday: boolean;
  locale: 'zh' | 'en';
  copy: DailyCopy;
}) {
  if (entries.length === 0) return null;
  const published = entries.filter(entry => entry.status === 'published');
  // 先列出可读内容；保留未发布栏目的状态与各组内部的个人排序。
  const ordered = [...published, ...entries.filter(entry => entry.status !== 'published')];
  const read = published.filter(entry => entry.isRead).length;
  const title = isToday ? copy.overviewToday : copy.overviewEdition;

  return <nav id="daily-overview" tabIndex={-1} data-daily-anchor aria-label={title} className="mb-5 scroll-mt-32 border-b border-white/10 pb-5 lg:scroll-mt-24">
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
      <h2 className="t-title-4 text-white">{title}</h2>
      <p className="t-footnote text-white/60">
        {copy.overviewAvailable} {published.length}
        {published.length > 0 && <> · {copy.read} {read}/{published.length}</>}
      </p>
    </div>
    {/* 手机是单列列表行：两列卡片里每条预览只能露出十来个字，还要占四屏；
     * 列表行一条一行、预览占满整行，扫读成本低得多。≥sm 回到原来的卡片网格。 */}
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3">
      {ordered.map(({ channel, edition, status, isRead }) => {
        const content = status === 'published' ? edition?.content : null;
        const previewTitle = content && content.kind !== 'english' ? content.items[0]?.title : edition?.title;
        const count = content?.kind === 'english' ? copy.overviewLesson
          : content ? `${content.items.length} ${content.items.length === 1 ? copy.overviewItem : copy.overviewItems}` : null;
        return <li key={channel.id} className="min-w-0">
          <a href={`#${channel.id}`} className={`${styles.link} flex min-h-14 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 daily-accent-focus sm:h-full sm:min-h-24 sm:flex-col sm:items-stretch sm:gap-0 sm:p-3`}>
            <span className="min-w-0 flex-1 sm:flex sm:flex-col">
              <span className="flex items-start justify-between gap-2 text-sm font-semibold text-white">
                <span className="truncate sm:whitespace-normal">{channel[locale]}</span>
                <span aria-hidden="true" className="hidden shrink-0 daily-accent-soft sm:inline">↓</span>
              </span>
              <span className={`mt-0.5 line-clamp-1 t-footnote sm:mt-2 sm:line-clamp-2 ${status === 'failed' ? 'text-amber-200' : 'text-white/70'}`}>
                {content ? previewTitle : copy[status]}
              </span>
            </span>
            {status === 'published' && <span className="flex shrink-0 items-center gap-2 t-footnote text-white/60 sm:mt-2">
              {count && <span className="tabular-nums">{count}</span>}
              {isRead
                ? <span className="text-emerald-200">✓<span className="sr-only sm:not-sr-only sm:ml-1">{copy.read}</span></span>
                : <><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet-300 sm:hidden" /><span className="sr-only sm:not-sr-only">{copy.overviewUnread}</span></>}
            </span>}
          </a>
        </li>;
      })}
    </ul>
  </nav>;
}
