'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import SearchField from '@/components/app/SearchField';
import { getMastersRoundState } from '@/lib/masters/dates';
import { mastersRegions, type MastersRegion, type MastersRound, type MastersWatch, type MastersWatchInput } from '@/lib/masters/types';
import { programmeKey } from '@/lib/admissions/programme';
import { groupMastersSchools, mastersDeadlineLabel, mastersStateLabel, type MastersProgrammeGroup } from './state';
import { deadlineKindLabel, type MastersCopy } from './text';

interface MastersSchoolsProps {
  rounds: MastersRound[];
  now: Date;
  locale: 'zh' | 'en';
  copy: MastersCopy;
  watches: MastersWatch[];
  signedIn: boolean;
  watchesReady: boolean;
  pending: string[];
  shortlistKeys: string[];
  shortlistBusy: string[];
  onToggleShortlist: (programmeKey: string) => void;
  onOpenRound: (roundId: string, trigger?: HTMLElement) => void;
  onFollow: (input: MastersWatchInput) => void;
  workspaceHref: string;
}

function stateTone(round: MastersRound, now: Date) {
  const state = getMastersRoundState(round, now).state;
  if (state === 'closing') return 'text-amber-200';
  if (state === 'closed') return 'text-white/45';
  if (state === 'open') return 'text-emerald-200';
  return 'text-white/55';
}

function deadlineCardTone(round: MastersRound | null, now: Date): string {
  if (!round) return 'border-white/10 bg-white/[0.025] text-white/55';
  const state = getMastersRoundState(round, now).state;
  if (state === 'closing') return 'border-amber-300/35 bg-amber-400/10 text-amber-100';
  if (state === 'open') return 'border-emerald-300/25 bg-emerald-400/[0.07] text-emerald-100';
  if (state === 'upcoming') return 'border-sky-300/25 bg-sky-400/[0.07] text-sky-100';
  if (state === 'closed') return 'border-white/10 bg-white/[0.025] text-white/45';
  return 'border-amber-300/20 bg-amber-400/[0.055] text-amber-100';
}

/**
 * 学校目录：地区 → 学校 → 专业 → 轮次。
 * 专业默认收起轮次，先让「这所学校有哪些专业」一眼可见；点开再看每一轮的日期与状态。
 */
export default function MastersSchools({ rounds, now, locale, copy, watches, signedIn, watchesReady, pending, shortlistKeys, shortlistBusy, onToggleShortlist, onOpenRound, onFollow, workspaceHref }: MastersSchoolsProps) {
  const [query, setQuery] = useState('');
  const keyword = query.trim().toLowerCase();
  const searched = keyword
    ? rounds.filter(round => {
      const region = mastersRegions.find(item => item.id === round.region);
      return [round.details.university, round.details.programme, round.details.subject, region?.[locale] ?? '']
        .some(value => value.toLowerCase().includes(keyword));
    })
    : rounds;
  const groups = groupMastersSchools(searched, now);
  const totals = groups.reduce((total, group) => ({
    schools: total.schools + group.schoolCount,
    programmes: total.programmes + group.programmeCount,
    rounds: total.rounds + group.roundCount,
  }), { schools: 0, programmes: 0, rounds: 0 });
  const watchByRound = new Map(watches.map(watch => [watch.roundId, watch]));
  const regionLabel = (region: MastersRegion) => mastersRegions.find(item => item.id === region)?.[locale] ?? region;
  const singular: Record<string, string> = { universities: 'university', programmes: 'programme', rounds: 'round' };
  const plural = (text: string) => locale === 'en'
    ? text.replace(/\b1 (universities|programmes|rounds)\b/g, (_, word: string) => `1 ${singular[word]}`)
    : text;
  const fill = (template: string, values: Record<string, number>) => plural(
    Object.entries(values).reduce((text, [key, value]) => text.replace(`{${key}}`, String(value)), template),
  );

  const nextLabel = (round: MastersRound | null) => {
    if (!round) return copy.allRoundsClosed;
    if (round.details.deadlineStatus !== 'confirmed' || !round.details.deadlineOn) {
      return mastersStateLabel(round, now, locale);
    }
    return `${mastersDeadlineLabel(round, locale)} · ${mastersStateLabel(round, now, locale)}`;
  };

  const roundRow = (round: MastersRound) => {
    const watch = watchByRound.get(round.id);
    return <li key={round.id} className="flex flex-col gap-2 border-t border-white/5 px-4 py-3 first:border-t-0 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="min-w-0">
        <p className="text-sm text-white/85">{round.details.roundName} · {round.details.intakeLabel}</p>
        <p className="mt-1 t-footnote text-white/55">
          {round.details.opensOn
            ? `${copy.calendarOpens} ${round.details.opensOn}`
            : round.details.rolling && round.details.openingState === 'open'
              ? copy.rollingOpen
              : round.details.openingState === 'open'
                ? copy.openNow
                : copy.unknownOpening}
          <span aria-hidden> · </span>
          {deadlineKindLabel(copy, round.details.eventType)} {mastersDeadlineLabel(round, locale)}
          <span aria-hidden> · </span>
          <span className={stateTone(round, now)}>{mastersStateLabel(round, now, locale)}</span>
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {watch ? <span className={`rounded-full border px-2.5 py-1 t-footnote ${watch.status === 'submitted' ? 'border-emerald-300/25 bg-emerald-400/10 text-emerald-100' : watch.status === 'abandoned' ? 'border-white/10 bg-white/[0.03] text-white/45' : 'border-violet-300/25 bg-violet-400/10 text-violet-100'}`}>{copy[watch.status]}</span>
          : signedIn && <button type="button" disabled={!watchesReady || pending.includes(round.id)} onClick={() => onFollow({ roundId: round.id, status: 'preparing', reminders: false })} className="inline-flex min-h-10 items-center rounded-lg border border-white/12 px-3 text-xs text-white/75 disabled:opacity-40 hover:bg-white/[0.06]">{copy.followRound}</button>}
        <button type="button" onClick={event => onOpenRound(round.id, event.currentTarget)} aria-haspopup="dialog" className="inline-flex min-h-10 items-center rounded-lg border border-violet-300/25 bg-violet-400/10 px-3 text-xs font-medium text-violet-100 hover:bg-violet-400/15">{copy.calendarJump}</button>
      </div>
    </li>;
  };

  const programmeRow = (programme: MastersProgrammeGroup) => {
    const watched = programme.rounds.filter(round => watchByRound.has(round.id)).length;
    const key = programmeKey(programme.rounds[0]);
    const shortlisted = shortlistKeys.includes(key);
    const busy = shortlistBusy.includes(key);
    return <details key={programme.key} className="group border-t border-white/5 first:border-t-0">
      <summary className="flex cursor-pointer list-none flex-col gap-2 px-4 py-3.5 outline-none focus-visible:bg-white/[0.03] sm:px-5 [&::-webkit-details-marker]:hidden">
        <div className="flex flex-wrap items-start gap-x-2 gap-y-1">
          <div className="min-w-0 flex-1">
            <span className="block t-title-4 text-white">{locale === 'zh' ? programme.programmeZh : programme.programme}</span>
            {(locale === 'zh' ? programme.programme : programme.programmeZh) !== (locale === 'zh' ? programme.programmeZh : programme.programme) && <span className="mt-0.5 block t-footnote text-white/38">{locale === 'zh' ? programme.programme : programme.programmeZh}</span>}
          </div>
          <span className="rounded-full bg-violet-400/10 px-2 py-0.5 t-footnote text-violet-100">{programme.subject}</span>
          {watched > 0 && <span className="rounded-full border border-emerald-300/20 px-2 py-0.5 t-footnote text-emerald-100">{copy.watchedCount.replace('{count}', String(watched))}</span>}
        </div>
        <div className="grid gap-1.5 sm:grid-cols-2">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.022] px-2 py-1.5">
            <span className="block t-eyebrow text-white/35">{copy.studyType}</span>
            <span className={`mt-1 inline-flex min-h-6 items-center rounded-md border px-1.5 t-footnote font-medium ${programme.studyType === 'research' ? 'border-amber-300/30 bg-amber-400/10 text-amber-100' : 'border-cyan-300/25 bg-cyan-400/[0.08] text-cyan-100'}`}>{copy[programme.studyType]}</span>
            <span className="ml-1.5 t-footnote text-white/45">{programme.studyMode}</span>
          </div>
          <div className={`rounded-lg border px-2 py-1.5 ${deadlineCardTone(programme.nextRound, now)}`}>
            <span className="block t-eyebrow text-white/35">{deadlineKindLabel(copy, programme.nextRound?.details.eventType)}</span>
            <span className="mt-1 inline-flex min-h-6 items-center rounded-md border border-white/10 bg-white/[0.03] px-1.5 t-footnote">{nextLabel(programme.nextRound)}</span>
          </div>
        </div>
        <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 t-footnote">
          <span className="text-white/45">{programme.intakeLabels.join(' / ')} · {fill(copy.roundsCount, { count: programme.rounds.length })}</span>
          <span className="flex flex-wrap items-center gap-2">
            {programme.studyType === 'research' && <Link href={`${workspaceHref}&tab=supervisors`} onClick={event => event.stopPropagation()} className="inline-flex min-h-8 items-center rounded-lg border border-amber-300/20 bg-amber-400/[0.06] px-2.5 t-footnote font-medium text-amber-100 hover:bg-amber-400/10">{copy.findSupervisor} →</Link>}
            <button
              type="button"
              aria-pressed={shortlisted}
              disabled={busy}
              onClick={event => { event.preventDefault(); event.stopPropagation(); onToggleShortlist(key); }}
              className={`inline-flex min-h-8 items-center rounded-lg border px-2.5 t-footnote font-medium disabled:opacity-50 ${shortlisted ? 'border-emerald-300/25 bg-emerald-400/10 text-emerald-100' : 'border-violet-300/25 bg-violet-400/10 text-violet-100 hover:bg-violet-400/15'}`}
            >
              {busy ? '…' : shortlisted ? (locale === 'zh' ? '已加入选校' : 'Shortlisted') : (locale === 'zh' ? '加入选校' : 'Add to shortlist')}
            </button>
            <span className="inline-flex items-center gap-1 text-violet-200">{fill(copy.viewRounds, { count: programme.rounds.length })} <span aria-hidden className="transition-transform duration-200 group-open:rotate-90">›</span></span>
          </span>
        </span>
      </summary>
      <ul className="border-t border-white/5 bg-white/[0.015]">{programme.rounds.map(roundRow)}</ul>
    </details>;
  };

  return <section aria-labelledby="masters-schools-title" className="mt-4">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 id="masters-schools-title" className="t-title-3 text-white">{copy.schoolDirectory}</h2>
        <p className="mt-1 max-w-2xl t-footnote text-white/55">{copy.schoolDirectoryHint}</p>
      </div>
      <div className="w-full sm:max-w-xs">
        <SearchField value={query} onChange={setQuery} placeholder={copy.searchSchools} ariaLabel={copy.searchSchools} clearLabel={copy.clearSearch} inputClassName="bg-background" />
      </div>
    </div>

    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-white/10 pb-3">
      <p className="t-footnote text-white/50" role="status">{fill(copy.schoolCount, totals)}</p>
      {groups.length > 0 && <nav aria-label={copy.schoolIndex} className="flex flex-wrap items-center gap-1.5">
        {groups.map(group => <a key={group.region} href={`#schools-region-${group.region}`} className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 t-footnote text-white/65 hover:bg-white/[0.06] hover:text-white" aria-label={`${regionLabel(group.region)} · ${fill(copy.schoolCount, { schools: group.schoolCount, programmes: group.programmeCount, rounds: group.roundCount })}`}>
          {regionLabel(group.region)}<span className="text-white/35">{group.schoolCount}</span>
        </a>)}
      </nav>}
    </div>

    {groups.length === 0
      ? <div className="mt-6 rounded-xl border border-white/10 px-6 py-10 text-center">
        <h3 className="t-title-3 text-white">{copy.noSchools}</h3>
        <p className="mt-3 t-footnote text-white/60">{copy.noSchoolsHint}</p>
      </div>
      : <div className="mt-6 space-y-8">
        {groups.map(group => <section key={group.region} id={`schools-region-${group.region}`} aria-labelledby={`schools-region-${group.region}-title`} className="scroll-mt-24">
          <div data-region-header className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-white/10 pb-2">
            <h3 id={`schools-region-${group.region}-title`} className="t-title-3 text-white">{regionLabel(group.region)}</h3>
            <p className="t-footnote text-white/50">{fill(copy.schoolCount, { schools: group.schoolCount, programmes: group.programmeCount, rounds: group.roundCount })}</p>
          </div>
          <div className="space-y-3">
            {group.schools.map((school, index) => <article key={school.key} id={`school-${group.region}-${index}`} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
              <header className="flex flex-wrap items-start justify-between gap-3 px-4 py-3.5 sm:px-5">
                <div className="min-w-0">
                  <h4 className="t-title-4 text-white">{school.university}</h4>
                  <p className="mt-1 t-footnote text-white/55">{fill(copy.schoolMeta, { programmes: school.programmes.length, rounds: school.roundCount })}</p>
                </div>
                <div className="shrink-0 text-left sm:text-right">
                  <p className="t-footnote text-white/40">{school.nextRound?.details.deadlineStatus === 'confirmed' && school.nextRound.details.deadlineOn ? deadlineKindLabel(copy, school.nextRound.details.eventType) : copy.applicationStatus}</p>
                  <p className="mt-0.5 t-footnote text-white/70">{nextLabel(school.nextRound)}</p>
                </div>
              </header>
              <div className="border-t border-white/10">{school.programmes.map(programmeRow)}</div>
            </article>)}
          </div>
        </section>)}
      </div>}
  </section>;
}
