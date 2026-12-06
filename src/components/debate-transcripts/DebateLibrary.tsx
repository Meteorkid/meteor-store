'use client';

import { useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { debateCopy, type DebateLocale } from './debate-text';

/**
 * 文稿库列表：按年份升序平铺，可搜索标题、辩题与赛事。
 *
 * 不做分页：这是一个按年份慢慢长出来的小型语料库，一屏能看完比「加载更多」更清楚。
 */

export interface DebateLibraryItem {
  slug: string;
  year: number;
  title: string;
  topic: string;
  event: string;
  side: string;
  speaker: string;
  duration: string;
  excerpt?: boolean;
  study?: boolean;
  full?: boolean;
  stageCount?: number;
  series?: 'xin' | 'qipa' | null;
  summary: string;
  segments: number;
}

interface Props {
  locale: DebateLocale;
  items: DebateLibraryItem[];
}

export default function DebateLibrary({ locale, items }: Props) {
  const copy = debateCopy(locale);
  const [series, setSeries] = useState<'all' | 'xin' | 'qipa'>('all');
  const [speaker, setSpeaker] = useState<'all' | string>('all');
  const [year, setYear] = useState<'all' | number>('all');
  const [query, setQuery] = useState('');

  const speakers = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) counts.set(item.speaker, (counts.get(item.speaker) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-Hans-CN'));
  }, [items]);

  const years = useMemo(() => [...new Set(items.map(item => item.year))].sort((a, b) => a - b), [items]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase().replace(/\s+/g, ' ');
    return items.filter(item => {
      if (series === 'xin' && item.series !== 'xin') return false;
      if (series === 'qipa' && item.series !== 'qipa') return false;
      if (speaker !== 'all' && item.speaker !== speaker) return false;
      if (year !== 'all' && item.year !== year) return false;
      const text = `${item.title} ${item.topic} ${item.event} ${item.side} ${item.speaker}`;
      return !search || text.toLowerCase().replace(/\s+/g, ' ').includes(search);
    });
  }, [items, series, speaker, year, query]);

  const chipClass = (active: boolean) =>
    `min-h-11 min-w-11 shrink-0 rounded-full border px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${
      active ? 'border-violet-400/60 bg-violet-400/15 text-white' : 'border-white/12 text-white/60 hover:text-white/85'
    }`;

  return (
    <div>
      <div className="space-y-3 border-b border-white/10 pb-5">
        <label className="block max-w-xl">
          <span className="t-footnote text-white/60">{copy.searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder={copy.searchPlaceholder}
            className="mt-2 min-h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-base text-white placeholder:text-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          />
        </label>
        <div className="grid gap-2 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
          <div className="flex min-h-11 items-center gap-2">
            <span className="t-footnote shrink-0 text-white/60">{copy.filterSeries}</span>
            <button type="button" onClick={() => setSeries('all')} aria-pressed={series === 'all'} className={chipClass(series === 'all')}>
              {copy.allSeries}
            </button>
            <button type="button" onClick={() => setSeries('xin')} aria-pressed={series === 'xin'} className={chipClass(series === 'xin')}>
              {copy.seriesXin}
            </button>
            <button type="button" onClick={() => setSeries('qipa')} aria-pressed={series === 'qipa'} className={chipClass(series === 'qipa')}>
              {copy.seriesQipa}
            </button>
          </div>

          <label className="flex min-w-0 items-center gap-2">
            <span className="t-footnote w-10 shrink-0 text-white/60">{copy.filterSpeaker}</span>
            <select
              value={speaker}
              onChange={event => setSpeaker(event.target.value)}
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              <option value="all">{copy.allSpeakers}</option>
              {speakers.map(([name, count]) => (
                <option key={name} value={name}>{name} · {count}</option>
              ))}
            </select>
          </label>

          <label className="flex min-w-0 items-center gap-2">
            <span className="t-footnote w-10 shrink-0 text-white/60">{copy.filterYear}</span>
            <select
              value={year}
              onChange={event => setYear(event.target.value === 'all' ? 'all' : Number(event.target.value))}
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            >
              <option value="all">{copy.allYears}</option>
              {years.map(value => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-4 t-footnote text-white/60">
        {copy.searchCount(filtered.length, items.length)}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-8 t-body text-white/60">{items.length === 0 ? copy.emptyLibrary : copy.empty}</p>
      ) : (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {filtered.map(item => (
            <li key={item.slug}>
              <Link
                href={`/study/debate/${item.slug}`}
                className="glass-card flex h-full flex-col rounded-2xl border border-white/10 p-5 transition-colors hover:border-violet-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 text-[11px] text-violet-200">{item.year}</span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] text-white/70">{item.speaker}</span>
                  {item.study ? (
                    <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-2 py-0.5 text-[11px] text-sky-100">{copy.studyBadge}</span>
                  ) : item.excerpt && (
                    <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[11px] text-amber-100">{copy.excerptBadge}</span>
                  )}
                  {item.full && (
                    <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2 py-0.5 text-[11px] text-emerald-100">{copy.fullBadge}</span>
                  )}
                  <span className="min-w-0 truncate t-footnote text-white/60">{item.event}</span>
                  {item.full && <span className="ml-auto shrink-0 t-footnote text-white/45">{copy.minutes(item.duration)}</span>}
                </div>
                <h3 className="mt-3 t-title-3 text-white">{item.title}</h3>
                <p className="mt-2 t-footnote text-white/60">{item.topic}</p>
                <p className="mt-3 line-clamp-2 t-body text-white/75">{item.summary}</p>
                <div className="mt-auto flex items-center gap-3 pt-4 t-footnote text-white/45">
                  <span>{item.side}</span>
                  <span aria-hidden="true" className="h-3 w-px bg-white/15" />
                  <span>{item.full ? copy.stageCount(item.stageCount ?? 0) : copy.segments(item.segments)}</span>
                  <span className="ml-auto text-violet-300">{copy.open} →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
