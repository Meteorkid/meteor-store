import type { NationalCompetition } from '@/data/national-competitions';
import { Link } from '@/i18n/navigation';
import type { CompetitionFilters, CompetitionStatus } from '@/lib/national-competitions';
import {
  competitionFields,
  competitionStatus,
  filterNationalCompetitions,
  scheduleForYear,
} from '@/lib/national-competitions';
import { competitionCalendarText, competitionFieldLabel, type CompetitionCalendarCopy } from './text';

interface Props {
  locale: 'zh' | 'en';
  year: number;
  years: readonly number[];
  nowIso: string;
  competitions: readonly NationalCompetition[];
  filters: CompetitionFilters;
  bClassNote: string;
  sources: {
    calendar2025: string;
    calendar2026: string;
  };
}

const statusClass: Record<CompetitionStatus, string> = {
  open: 'border-emerald-300/25 bg-emerald-300/10 text-emerald-100',
  upcoming: 'border-violet-300/25 bg-violet-300/10 text-violet-100',
  ended: 'border-white/10 bg-white/[0.03] text-white/60',
  pending: 'border-amber-300/25 bg-amber-300/10 text-amber-100',
};

export default function NationalCompetitionPlanner({ locale, year, years, nowIso, competitions, filters, bClassNote, sources }: Props) {
  const copy = competitionCalendarText[locale];
  const now = new Date(nowIso);
  const rows = filterNationalCompetitions(competitions, year, filters, now);
  const fields = competitionFields(competitions);
  const withWindow = competitions.filter((competition) => scheduleForYear(competition, year)).length;
  const pending = competitions.length - withWindow;
  const statusLabel: Record<CompetitionStatus, string> = {
    open: copy.statusOpen,
    upcoming: copy.statusUpcoming,
    ended: copy.statusEnded,
    pending: copy.statusPending,
  };
  const yearHref = (nextYear: number) => {
    const query = new URLSearchParams({ year: String(nextYear) });
    if (filters.query) query.set('q', filters.query);
    if (filters.field) query.set('field', filters.field);
    if (filters.status !== 'all') query.set('status', filters.status);
    if (filters.sort !== 'soon') query.set('sort', filters.sort);
    return `/competitions?${query.toString()}`;
  };
  const resetHref = `/competitions?year=${year}`;

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="container mx-auto px-4 pb-12 pt-5">
        <div className="mx-auto max-w-7xl">
          <header className="border-b border-white/10 pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link href="/pathfinder" className="inline-flex min-h-8 items-center t-footnote text-violet-200/90">← {copy.back}</Link>
              <nav className="flex flex-wrap items-center gap-1" aria-label={copy.year}>
                {years.map((option) => (
                  <Link key={option} href={yearHref(option)} aria-current={option === year ? 'page' : undefined}
                    className={`inline-flex min-h-8 items-center rounded-lg border px-2.5 text-xs font-semibold tabular-nums ${option === year ? 'border-violet-300/40 bg-violet-500/15 text-violet-100' : 'border-white/10 bg-white/[0.03] text-white/55 hover:text-white'}`}>
                    {option}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="t-title-2 text-white">{copy.title}</h1>
              <p className="t-footnote max-w-3xl text-pretty text-white/60">{copy.description}</p>
            </div>
          </header>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 t-footnote text-white/55">
            <span className="font-semibold text-white">{`${competitions.length} ${locale === 'zh' ? '项赛事' : 'events'}`}</span>
            <span aria-hidden className="text-white/20">/</span>
            <span>{locale === 'zh' ? '有报名月份' : 'with months'} <strong className="font-semibold text-white/80">{withWindow}</strong></span>
            <span aria-hidden className="text-white/20">/</span>
            <span>{locale === 'zh' ? '待公布' : 'pending'} <strong className="font-semibold text-white/80">{pending}</strong></span>
            <span aria-hidden className="text-white/20">/</span>
            <span>{locale === 'zh' ? '方向' : 'subjects'} <strong className="font-semibold text-white/80">{fields.length}</strong></span>
          </div>

          <details className="group mt-3 rounded-xl border border-white/10 bg-white/[0.025]">
            <summary className="flex min-h-9 cursor-pointer list-none items-center gap-2 px-3.5 t-footnote text-white/60 [&::-webkit-details-marker]:hidden">
              <span aria-hidden className="text-white/35 transition-transform group-open:rotate-90">›</span>
              {locale === 'zh' ? '评级口径与时间说明' : 'Class and date notes'}
            </summary>
            <div className="space-y-2 border-t border-white/10 px-3.5 py-3 t-footnote leading-6 text-white/55">
              <p className="font-semibold text-white/70">{copy.bTitle}</p>
              <p>{bClassNote}</p>
              <p>{copy.classification}</p>
              <p>{copy.monthNotice}</p>
            </div>
          </details>

          <form method="get" action={`/${locale}/competitions`} className="mt-3">
            <input type="hidden" name="year" value={year} />
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <label className="col-span-2 sm:min-w-[12rem] sm:flex-1">
                <span className="sr-only">{copy.search}</span>
                <input name="q" type="search" defaultValue={filters.query} maxLength={100} aria-label={copy.search} placeholder={copy.search} className="min-h-10 w-full rounded-xl border border-white/12 bg-white/[0.03] px-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-violet-400/60" />
              </label>
              <label className="sm:w-32"><span className="sr-only">{copy.field}</span><select name="field" defaultValue={filters.field} className={inputClass}><option value="">{copy.allFields}</option>{fields.map((field) => <option key={field} value={field}>{competitionFieldLabel(field, locale)}</option>)}</select></label>
              <label className="sm:w-28"><span className="sr-only">{copy.status}</span><select name="status" defaultValue={filters.status} className={inputClass}><option value="all">{copy.allStatuses}</option>{Object.entries(statusLabel).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
              <label className="sm:w-32"><span className="sr-only">{copy.sort}</span><select name="sort" defaultValue={filters.sort} className={inputClass}><option value="soon">{copy.sortSoon}</option><option value="source">{copy.sortSource}</option></select></label>
              <button type="submit" className="min-h-10 rounded-xl bg-violet-600 px-4 text-sm font-semibold text-white hover:bg-violet-500">{copy.submit}</button>
            </div>
          </form>

          <section className="mt-4" aria-live="polite">
            <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div className="flex items-baseline gap-3">
                <h2 className="text-sm font-semibold text-white">{copy.results.replace('{count}', String(rows.length))}</h2>
                <Link href={resetHref} className="text-xs text-white/45 underline underline-offset-4 hover:text-white/75">{copy.reset}</Link>
              </div>
              <p className="t-footnote text-white/45">{year} · {copy.englishNameNote}</p>
            </div>
            {rows.length ? (
              <>
                <div className="hidden overflow-x-auto rounded-2xl border border-white/10 lg:block">
                  <table className="min-w-full border-collapse text-left text-sm">
                    <caption className="sr-only">{copy.tableCaption.replace('{year}', String(year))}</caption>
                    <thead className="bg-white/[0.05] text-white/60">
                      <tr>{[copy.number, copy.competition, copy.level, copy.window, copy.organizer, copy.website].map((label) => <th key={label} scope="col" className="whitespace-nowrap border-b border-white/10 px-4 py-3 text-xs font-semibold">{label}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {rows.map((competition) => {
                        const schedule = scheduleForYear(competition, year);
                        const status = competitionStatus(schedule, now);
                        return <tr key={competition.id} className="align-top hover:bg-white/[0.025]">
                          <td className="px-4 py-4 font-mono text-xs text-white/35">{String(competition.order).padStart(2, '0')}</td>
                          <td className="max-w-md px-4 py-4"><p className="font-semibold leading-6 text-white">{competition.name}</p><p className="mt-1 t-footnote text-white/60">{competitionFieldLabel(competition.field, locale)}</p></td>
                          <td className="px-4 py-4"><span className="whitespace-nowrap rounded-full border border-violet-300/20 bg-violet-300/[0.08] px-2.5 py-1 text-xs text-violet-100">{copy.levelA}</span></td>
                          <td className="min-w-48 px-4 py-4"><DateWindow schedule={schedule} copy={copy} /><StatusBadge status={status} label={statusLabel[status]} /></td>
                          <td className="max-w-xs px-4 py-4 text-xs leading-5 text-white/60">{competition.organizer || '—'}</td>
                          <td className="px-4 py-4"><OfficialLink competition={competition} label={copy.official} missing={copy.noOfficial} /></td>
                        </tr>;
                      })}
                    </tbody>
                  </table>
                </div>
                {/*
                  手机端用「一行一项 + 点开看细节」的折叠列表，而不是 57 张各 300px
                  的卡片：整页原本 18685px，扫一遍要滑十几屏。折叠行保留编号、赛事名、
                  类别、时间窗口与状态，主办单位和两个外链放进展开区（外链不能放进
                  summary，点链接会同时触发展开）。
                */}
                <ul className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] lg:hidden">
                  {rows.map((competition) => {
                    const schedule = scheduleForYear(competition, year);
                    const status = competitionStatus(schedule, now);
                    return <li key={competition.id}>
                      <details data-competition-row className="group">
                        <summary className="flex cursor-pointer list-none items-start gap-2.5 px-3.5 py-3 transition-colors hover:bg-white/[0.03] [&::-webkit-details-marker]:hidden">
                          <span className="mt-0.5 w-6 shrink-0 font-mono text-[11px] tabular-nums text-white/35">{String(competition.order).padStart(2, '0')}</span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-start gap-2">
                              <span className="min-w-0 flex-1 t-title-4 leading-[1.375rem] text-white">{competition.name}</span>
                              <span className="mt-0.5 shrink-0 rounded-full border border-violet-300/20 px-2 py-0.5 text-[10px] text-violet-100">{locale === 'zh' ? 'A 类' : 'A'}</span>
                              <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-white/35 transition-transform duration-200 group-open:rotate-180"><path d="M5.5 8 10 12.5 14.5 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                            </span>
                            <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-white/55">
                              <span>{competitionFieldLabel(competition.field, locale)}</span>
                              <span aria-hidden="true" className="text-white/20">·</span>
                              <span className="font-mono tabular-nums text-white/70">{dateWindowText(schedule, copy)}</span>
                              <span className={`rounded-full border px-2 py-0.5 ${statusClass[status]}`}>{statusLabel[status]}</span>
                            </span>
                          </span>
                        </summary>
                        <div className="space-y-1.5 border-t border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 pl-12">
                          {schedule?.sourceUrl && (
                            <a href={schedule.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center text-[11px] text-white/50 underline underline-offset-2 hover:text-white/75">{copy.dateSource} ↗</a>
                          )}
                          {competition.organizer && <p className="t-footnote leading-5 text-white/60">{competition.organizer}</p>}
                          <div><OfficialLink competition={competition} label={copy.official} missing={copy.noOfficial} /></div>
                        </div>
                      </details>
                    </li>;
                  })}
                </ul>
              </>
            ) : <div className="rounded-2xl border border-white/10 px-6 py-12 text-center"><h3 className="t-title-3 text-white">{copy.empty}</h3><p className="mt-3 t-footnote text-white/60">{copy.emptyHint}</p><Link href={resetHref} className="mt-5 inline-flex min-h-11 items-center rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white">{copy.reset}</Link></div>}
          </section>

          <SourceList copy={copy} sources={sources} />
        </div>
      </main>
    </div>
  );
}

const inputClass = 'min-h-10 w-full rounded-xl border border-white/12 bg-zinc-950 px-2.5 text-sm text-white outline-none focus:border-violet-400/60';

function StatusBadge({ status, label }: { status: CompetitionStatus; label: string }) { return <span className={`mt-2 flex w-fit rounded-full border px-2.5 py-1 text-[11px] ${statusClass[status]}`}>{label}</span>; }
function dateWindowText(schedule: ReturnType<typeof scheduleForYear>, copy: CompetitionCalendarCopy) {
  if (!schedule) return copy.pendingDate;
  const start = schedule.start ? formatMonth(schedule.start) : copy.startUnknown;
  const end = schedule.end ? formatMonth(schedule.end) : (schedule.endLabel === '-' ? copy.endUnknown : formatMonth(schedule.endLabel));
  return `${start} — ${end}`;
}

function formatMonth(value: string) {
  // 数据里既有 2025-10 这样的月份，也有 2026-03-15 这样的精确日期；统一成 2025.10 / 2026.03.15。
  return value.replace(/-/g, '.');
}

function DateWindow({ schedule, copy }: { schedule: ReturnType<typeof scheduleForYear>; copy: CompetitionCalendarCopy }) {
  if (!schedule) return <><p className="t-footnote text-white/50">{copy.pendingDate}</p><p className="mt-1 text-xs text-amber-100">{copy.exactPending}</p></>;
  const start = schedule.start ? formatMonth(schedule.start) : copy.startUnknown;
  const end = schedule.end ? formatMonth(schedule.end) : (schedule.endLabel === '-' ? copy.endUnknown : formatMonth(schedule.endLabel));
  return <><p className="font-mono text-xs text-white/80">{start} — {end}</p><a href={schedule.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1.5 inline-flex text-[11px] text-white/45 underline underline-offset-2 hover:text-white/70">{copy.dateSource} ↗</a></>;
}
function OfficialLink({ competition, label, missing }: { competition: NationalCompetition; label: string; missing: string }) {
  return competition.officialUrl
    ? <a href={competition.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center whitespace-nowrap text-xs font-semibold text-violet-200 underline underline-offset-4">{label} ↗</a>
    : <span className="text-xs text-white/40">{missing}</span>;
}
function SourceList({ copy, sources }: { copy: CompetitionCalendarCopy; sources: Props['sources'] }) {
  return <footer className="mt-10 border-t border-white/10 pt-6"><p className="t-eyebrow text-white/50">{copy.sourceTitle}</p><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
    <a href={sources.calendar2025} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">{copy.sourceCalendar2025} ↗</a>
    <a href={sources.calendar2026} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">{copy.sourceCalendar2026} ↗</a>
  </div></footer>;
}
