import { Link } from '@/i18n/navigation';
import { classicReadingMinutes, type ClassicDebate } from '@/lib/debate-classics/types';
import { classicCopy } from './classic-text';

interface Props {
  locale: 'zh' | 'en';
  items: ClassicDebate[];
}

/**
 * 经典全场列表：四场完整比赛平铺。
 *
 * 不做筛选：数量少，按年份排好，读者一眼能看到「哪几道题、谁打谁、打多久」。
 */

export default function ClassicDebateLibrary({ locale, items }: Props) {
  const copy = classicCopy(locale);

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((entry, index) => (
        <li key={entry.slug}>
          <Link
            href={`/study/debate/classics/${entry.slug}`}
            className="glass-card flex h-full flex-col rounded-2xl border border-white/10 p-5 transition-colors hover:border-violet-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 text-[11px] text-violet-200">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 truncate t-footnote text-white/60">{entry.origin[locale]}</span>
              <span className="ml-auto shrink-0 t-footnote text-white/45">{copy.minutes(classicReadingMinutes(entry))}</span>
            </div>

            <h3 className="mt-3 t-title-3 text-white">{entry.title[locale]}</h3>
            <p className="mt-2 t-body text-white/85">{entry.motion[locale]}</p>
            <p className="mt-3 line-clamp-3 t-footnote leading-6 text-white/60">{locale === 'en' ? entry.summaryEn : entry.summary}</p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {entry.tags.map(tag => (
                <span key={tag} className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/55">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-3 pt-4 t-footnote text-white/45">
              <span>{copy.stageCount(entry.stages.length)}</span>
              <span aria-hidden="true" className="h-3 w-px bg-white/15" />
              <span className="min-w-0 truncate">{entry.affirmative[locale]}</span>
              <span className="ml-auto shrink-0 text-violet-300">{copy.open} →</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
