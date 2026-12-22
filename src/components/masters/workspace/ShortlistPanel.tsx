'use client';

import { useMemo, useState } from 'react';
import type { AdmissionsPriority, AdmissionsProfile, AdmissionsShortlist } from '@/lib/admissions/workspace-types';
import type { ProgrammeCard } from '@/lib/admissions/programme';
import { evaluateFit, fitStatusLabel } from '@/lib/admissions/fit';
import { buildCompareMarkdown } from '@/lib/admissions/export';
import { copyText } from './clipboard';
import { getMastersRoundState } from '@/lib/masters/dates';
import { mastersRegions } from '@/lib/masters/types';
import { Badge, EmptyState, SectionHeading, buttonClass, dangerButtonClass, nextDeadlineLabel, regionName, inputClass, programmeName } from './ui';
import type { WorkspaceCopy } from './text';
import { workspaceDeadlineKindLabel } from './text';

export interface ShortlistEntry {
  item: AdmissionsShortlist;
  programme: ProgrammeCard;
}

interface Props {
  entries: ShortlistEntry[];
  profile: AdmissionsProfile | null;
  selected: string[];
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  now: Date;
  onToggleCompare: (programmeKey: string) => void;
  onRemove: (programmeKey: string) => void;
  onPriority: (programmeKey: string, priority: AdmissionsPriority | null) => void;
  onNote: (programmeKey: string, note: string) => void;
  onGoDiscover: () => void;
}

const PRIORITY_RANK: Record<AdmissionsPriority, number> = { reach: 0, match: 1, safety: 2 };

function gpaLabel(programme: ProgrammeCard, copy: WorkspaceCopy): string {
  const requirements = programme.details?.requirements;
  if (!requirements || requirements.minimumGpa === null || !requirements.gpaScale) return copy.common.missing;
  return `${requirements.minimumGpa} / ${requirements.gpaScale}`;
}

function languageLabel(programme: ProgrammeCard, copy: WorkspaceCopy): string {
  const requirements = programme.details?.requirements;
  if (!requirements?.english.length) return copy.common.missing;
  return requirements.english.map(item => `${item.test.toUpperCase()} ${item.minimum}`).join(' · ');
}

function tuitionLabel(programme: ProgrammeCard, copy: WorkspaceCopy): string {
  const details = programme.details;
  if (!details?.tuitionText) return copy.common.missing;
  return details.tuitionText;
}

function typeLabel(programme: ProgrammeCard, copy: WorkspaceCopy): string {
  const type = programme.studyType === 'research' ? copy.shortlist.typeResearch : copy.shortlist.typeTaught;
  const mode = programme.studyMode?.trim();
  const months = programme.details?.durationMonths;
  // studyMode 是经过官网核验的完整口径，含年限/月数时优先展示；
  // durationMonths 只在 studyMode 尚未写入学制时兜底，避免同一项目在项目卡
  // 写“1–2 年”、短名单却写成固定“12 个月”。
  const modeHasDuration = mode ? /(年|个月|month|year)/i.test(mode) : false;
  if (mode && modeHasDuration) return `${type} · ${mode}`;
  return months ? `${type} · ${copy.shortlist.duration.replace('{months}', String(months))}` : `${type}${mode ? ` · ${mode}` : ''}`;
}

function priorityValue(entry: ShortlistEntry): AdmissionsPriority | 'none' {
  return entry.item.priority ?? 'none';
}

export default function ShortlistPanel({
  entries, profile, selected, copy, locale, now, onToggleCompare, onRemove, onPriority, onNote, onGoDiscover,
}: Props) {
  const [priorityFilter, setPriorityFilter] = useState<AdmissionsPriority | 'none' | ''>('');
  const [regionFilter, setRegionFilter] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'default' | 'deadline' | 'priority'>('default');
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'failed'>('idle');

  const visibleEntries = useMemo(() => {
    const filtered = entries.filter(entry => {
      const matchesPriority = !priorityFilter || priorityValue(entry) === priorityFilter;
      const matchesRegion = !regionFilter.length || regionFilter.includes(entry.programme.region);
      return matchesPriority && matchesRegion;
    });
    const deadlineRank = (entry: ShortlistEntry) => {
      const round = entry.programme.nextRound;
      if (!round) return Number.POSITIVE_INFINITY;
      const timing = getMastersRoundState(round, now);
      return timing.daysLeft ?? Number.POSITIVE_INFINITY;
    };
    if (sortBy === 'deadline') return [...filtered].sort((first, second) => deadlineRank(first) - deadlineRank(second));
    if (sortBy === 'priority') return [...filtered].sort((first, second) => {
      const firstRank = first.item.priority ? PRIORITY_RANK[first.item.priority] : 9;
      const secondRank = second.item.priority ? PRIORITY_RANK[second.item.priority] : 9;
      return firstRank - secondRank || deadlineRank(first) - deadlineRank(second);
    });
    return filtered;
  }, [entries, priorityFilter, regionFilter, sortBy, now]);

  if (!entries.length) {
    return <EmptyState
      title={copy.shortlist.emptyTitle}
      hint={copy.shortlist.emptyHint}
      action={<button type="button" onClick={onGoDiscover} className={buttonClass}>{copy.shortlist.discover}</button>}
    />;
  }

  const compared = selected
    .map(key => entries.find(entry => entry.programme.key === key))
    .filter((entry): entry is ShortlistEntry => Boolean(entry));

  const fitOf = (entry: ShortlistEntry) => evaluateFit(profile, entry.programme.details, now);

  const rows: Array<{ label: string; value: (entry: ShortlistEntry) => string; tone?: (entry: ShortlistEntry) => string }> = [
    { label: copy.shortlist.fields.region, value: entry => regionName(entry.programme.region, locale) },
    { label: copy.shortlist.fields.university, value: entry => entry.programme.university },
    { label: copy.shortlist.fields.programme, value: entry => programmeName(entry.programme) },
    { label: copy.shortlist.fields.type, value: entry => typeLabel(entry.programme, copy) },
    { label: copy.shortlist.comparePriority, value: entry => entry.item.priority ? copy.shortlist.priorities[entry.item.priority] : copy.shortlist.noPriority },
    {
      label: copy.shortlist.compareFit,
      value: entry => profile ? fitStatusLabel(fitOf(entry).status, locale) : copy.shortlist.compareNoProfile,
      tone: entry => {
        if (!profile) return 'text-white/45';
        const status = fitOf(entry).status;
        return status === 'meets' ? 'text-emerald-100' : status === 'gap' ? 'text-amber-100' : 'text-white/55';
      },
    },
    { label: copy.shortlist.fields.tuition, value: entry => tuitionLabel(entry.programme, copy) },
    { label: copy.shortlist.fields.gpa, value: entry => gpaLabel(entry.programme, copy) },
    { label: copy.shortlist.fields.language, value: entry => languageLabel(entry.programme, copy) },
    { label: copy.shortlist.fields.deadline, value: entry => nextDeadlineLabel(entry.programme.nextRound, now, locale, entry.programme.rounds.length > 0) },
    { label: copy.shortlist.compareNote, value: entry => entry.item.note || copy.common.missing },
  ];

  const copyComparison = async () => {
    if (compared.length < 2) return;
    const markdown = buildCompareMarkdown(
      compared.map(entry => ({ name: programmeName(entry.programme), university: entry.programme.university })),
      rows.map(row => ({ label: row.label, values: compared.map(entry => row.value(entry)) })),
      locale,
    );
    setCopyState((await copyText(markdown)) ? 'done' : 'failed');
  };

  const priorityCounts: Array<{ id: AdmissionsPriority | 'none'; count: number }> = [
    { id: 'reach', count: entries.filter(entry => priorityValue(entry) === 'reach').length },
    { id: 'match', count: entries.filter(entry => priorityValue(entry) === 'match').length },
    { id: 'safety', count: entries.filter(entry => priorityValue(entry) === 'safety').length },
    { id: 'none', count: entries.filter(entry => priorityValue(entry) === 'none').length },
  ];
  const markedPriorities = priorityCounts.filter(item => item.id !== 'none' && item.count > 0);
  const sameStrategy = entries.length >= 2 && markedPriorities.length === 1;
  const priorityItems: Array<{ id: AdmissionsPriority | 'none' | ''; label: string }> = [
    { id: '', label: copy.common.all },
    { id: 'reach', label: copy.shortlist.priorities.reach },
    { id: 'match', label: copy.shortlist.priorities.match },
    { id: 'safety', label: copy.shortlist.priorities.safety },
    { id: 'none', label: copy.shortlist.noPriority },
  ];

  return <div className="space-y-8">
    <section>
      <SectionHeading
        title={copy.shortlist.title}
        hint={copy.shortlist.hint}
        actions={<>
          <span className="t-footnote text-white/45">{copy.shortlist.selectedCount.replace('{count}', String(selected.length))}</span>
          <button type="button" onClick={onGoDiscover} className={buttonClass}>{copy.shortlist.discover}</button>
        </>}
      />

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={copy.shortlist.filterPriority}>
          <span className="mr-1 t-footnote text-white/35">{copy.shortlist.filterPriority}</span>
          {priorityItems.map(item => <button
            key={item.id || 'all'}
            type="button"
            aria-pressed={priorityFilter === item.id}
            onClick={() => setPriorityFilter(item.id)}
            className={`min-h-8 rounded-full border px-2.5 t-footnote ${priorityFilter === item.id ? 'border-violet-300/35 bg-violet-500/15 text-violet-50' : 'border-white/10 text-white/50 hover:bg-white/[0.04]'}`}
          >{item.label}</button>)}
          <span className="ml-2 mr-1 t-footnote text-white/35">{copy.shortlist.filterRegion}</span>
          {mastersRegions.map(region => {
            const active = regionFilter.includes(region.id);
            return <button
              key={region.id}
              type="button"
              aria-pressed={active}
              onClick={() => setRegionFilter(previous => active ? previous.filter(id => id !== region.id) : [...previous, region.id])}
              className={`min-h-8 rounded-full border px-2.5 t-footnote ${active ? 'border-violet-300/35 bg-violet-500/15 text-violet-50' : 'border-white/10 text-white/50 hover:bg-white/[0.04]'}`}
            >{region[locale]}</button>;
          })}
          <label className="ml-auto inline-flex items-center gap-2 t-footnote text-white/40">
            <span>{copy.shortlist.sort}</span>
            <select value={sortBy} onChange={event => setSortBy(event.target.value as typeof sortBy)} className={`${inputClass} min-h-8 w-auto text-xs`}>
              <option value="default">{copy.shortlist.sortDefault}</option>
              <option value="deadline">{copy.shortlist.sortDeadline}</option>
              <option value="priority">{copy.shortlist.sortPriority}</option>
            </select>
          </label>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/5 pt-2 t-footnote text-white/45">
          <span className="text-white/30">{copy.shortlist.prioritySummary}</span>
          {priorityCounts.map(item => <span key={item.id} className="tabular-nums">
            {item.id === 'none' ? copy.shortlist.noPriority : copy.shortlist.priorities[item.id]} <span className="text-white/70">{item.count}</span>
          </span>)}
          {sameStrategy && <span className="text-amber-100/70">{copy.shortlist.priorityHint}</span>}
        </div>
      </div>

      {!visibleEntries.length
        ? <p className="mt-4 rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center t-footnote text-white/45">{copy.shortlist.noFiltered}</p>
        : <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {visibleEntries.map(({ item, programme }) => {
            const checked = selected.includes(programme.key);
            const disabled = !checked && selected.length >= 4;
            const timing = programme.nextRound ? getMastersRoundState(programme.nextRound, now) : null;
            const urgent = timing?.daysLeft !== null && timing?.daysLeft !== undefined && timing.daysLeft <= 14;
            return <article key={programme.key} className={`rounded-2xl border p-4 transition-colors ${checked ? 'border-violet-300/35 bg-violet-500/[0.07]' : 'border-white/10 bg-white/[0.02]'}`}>
              <div className="flex items-start gap-3">
                <label className="mt-1 inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={disabled}
                    onChange={() => onToggleCompare(programme.key)}
                    className="h-4 w-4 accent-violet-400"
                    aria-label={`${copy.shortlist.compareTitle}: ${programmeName(programme)}`}
                  />
                </label>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="t-footnote text-white/45">{regionName(programme.region, locale)} · {programme.studyType === 'research' ? copy.shortlist.typeResearch : copy.shortlist.typeTaught}</p>
                      <h3 className="mt-1 t-title-4 text-white">{programmeName(programme)}</h3>
                      <p className="mt-0.5 break-words t-footnote text-white/35">{programme.programme}</p>
                      <p className="mt-0.5 text-sm text-white/60">{programme.university}</p>
                    </div>
                    <button type="button" onClick={() => onRemove(programme.key)} className={dangerButtonClass}>{copy.common.remove}</button>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Badge tone={urgent ? 'amber' : 'neutral'}>{workspaceDeadlineKindLabel(copy, programme.nextRound?.details.eventType)}: {nextDeadlineLabel(programme.nextRound, now, locale, programme.rounds.length > 0)}</Badge>
                    <Badge tone="neutral">{copy.shortlist.rounds.replace('{count}', String(programme.rounds.length))}</Badge>
                    {programme.details && <Badge tone="neutral">{copy.fit.verifiedCount}</Badge>}
                    {programme.details?.isDemo && <Badge tone="violet">{copy.common.demo}</Badge>}
                  </div>
                  {programme.nextRound?.details.applicantGroup && <p className="mt-2 t-footnote leading-5 text-white/40">{copy.common.applicant}: {programme.nextRound.details.applicantGroup}</p>}
                  <div className="mt-3 grid gap-2 sm:grid-cols-[9rem_minmax(0,1fr)]">
                    <label className="block">
                      <span className="block t-footnote text-white/45">{copy.shortlist.priority}</span>
                      <select
                        value={item.priority ?? ''}
                        onChange={event => onPriority(programme.key, (event.target.value || null) as AdmissionsPriority | null)}
                        className={`${inputClass} mt-1 min-h-9 text-xs`}
                      >
                        <option value="">{copy.shortlist.noPriority}</option>
                        <option value="reach">{copy.shortlist.priorities.reach}</option>
                        <option value="match">{copy.shortlist.priorities.match}</option>
                        <option value="safety">{copy.shortlist.priorities.safety}</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="block t-footnote text-white/45">{copy.shortlist.note}</span>
                      <input
                        defaultValue={item.note}
                        onBlur={event => { if (event.target.value !== item.note) onNote(programme.key, event.target.value); }}
                        placeholder={copy.shortlist.notePlaceholder}
                        maxLength={500}
                        className={`${inputClass} mt-1 min-h-9 text-xs`}
                      />
                    </label>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {programme.nextRound && <a href={programme.nextRound.details.officialUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center rounded-lg border border-white/12 px-2.5 t-footnote text-white/70 hover:bg-white/[0.06]">{copy.common.official} ↗</a>}
                    {programme.details && <a href={programme.details.officialUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center rounded-lg border border-white/12 px-2.5 t-footnote text-white/70 hover:bg-white/[0.06]">{copy.fit.requirementsSource} ↗</a>}
                  </div>
                </div>
              </div>
            </article>;
          })}
        </div>}
    </section>

    <section>
      <SectionHeading
        title={copy.shortlist.compareTitle}
        hint={copy.shortlist.compareHint}
        actions={compared.length >= 2 ? <>
          {copyState === 'done' && <span role="status" className="t-footnote text-emerald-200">{copy.common.copied}</span>}
          {copyState === 'failed' && <span role="status" className="t-footnote text-rose-200">{copy.common.copyFailed}</span>}
          <button type="button" onClick={copyComparison} className={buttonClass}>{copy.shortlist.compareCopy}</button>
        </> : undefined}
      />
      {compared.length < 2
        ? <div className="mt-4 rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center">
          <p className="t-title-4 text-white">{copy.shortlist.selectToCompare}</p>
          <p className="mt-2 t-footnote text-white/45">{copy.shortlist.selectedCount.replace('{count}', String(selected.length))}</p>
        </div>
        : <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th scope="col" className="sticky left-0 z-10 w-40 bg-[#08080a] px-4 py-3 t-footnote font-medium text-white/45">{copy.common.programme}</th>
                {compared.map(entry => <th key={entry.programme.key} scope="col" className="min-w-44 px-4 py-3 align-top">
                  <a href={entry.programme.details?.officialUrl ?? entry.programme.nextRound?.details.officialUrl ?? '#'} target="_blank" rel="noreferrer" className="t-title-4 text-white underline decoration-white/20 underline-offset-4 hover:decoration-violet-300">
                    {programmeName(entry.programme)}
                  </a>
                  <p className="mt-1 t-footnote font-normal text-white/45">{entry.programme.university}</p>
                </th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map(row => <tr key={row.label} className="border-b border-white/5 last:border-0">
                <th scope="row" className="sticky left-0 z-10 bg-[#08080a] px-4 py-3 t-footnote font-medium text-white/45">{row.label}</th>
                {compared.map(entry => <td key={entry.programme.key} className={`px-4 py-3 text-sm leading-6 ${row.tone ? row.tone(entry) : 'text-white/75'}`}>{row.value(entry)}</td>)}
              </tr>)}
            </tbody>
          </table>
        </div>}
    </section>
  </div>;
}