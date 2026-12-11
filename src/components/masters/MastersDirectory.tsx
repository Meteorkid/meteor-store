'use client';

import { useMemo, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { getMastersRoundState } from '@/lib/masters/dates';
import {
  buildCatalogueFacets,
  EMPTY_CATALOGUE_FILTERS,
  filterCatalogue,
  groupCatalogueSchools,
  latestVerifiedOn,
  mergeCatalogue,
  type CatalogueFacetOption,
  type CatalogueFilters,
  type CatalogueProgramme,
  type CatalogueSchoolGroup,
} from '@/lib/masters/catalogue';
import type { MastersCatalogueEntry } from '@/data/masters-catalogue';
import { mastersRegions, type MastersRegion, type MastersRound, type MastersWatch, type MastersWatchInput } from '@/lib/masters/types';
import { mastersDeadlineLabel, mastersStateLabel } from './state';
import { deadlineKindLabel, type MastersCopy } from './text';

interface MastersDirectoryProps {
  catalogue: readonly MastersCatalogueEntry[];
  rounds: MastersRound[];
  year: number;
  now: Date;
  locale: 'zh' | 'en';
  copy: MastersCopy;
  watches: MastersWatch[];
  signedIn: boolean;
  watchesReady: boolean;
  pending: string[];
  shortlistKeys: string[];
  shortlistBusy: string[];
  onToggleShortlist: (key: string) => void;
  onOpenRound: (roundId: string, trigger?: HTMLElement) => void;
  onFollow: (input: MastersWatchInput) => void;
  workspaceHref: string;
  initialQuery?: string;
}

interface FacetOption {
  value: string;
  label?: string;
  count: number;
}


const STUDY_MODE_EN: Record<string, string> = {
  '全日制 1 年': 'Full-time, 1 year',
  '全日制 1–2 年': 'Full-time, 1–2 years',
  '全日制 2 年': 'Full-time, 2 years',
  '全日制 3 年': 'Full-time, 3 years',
  '全日制 1–1.5 年': 'Full-time, 1–1.5 years',
  '全日制 1.5–2 年': 'Full-time, 1.5–2 years',
};
const INTAKE_EN: Record<string, string> = {
  '2027/28 秋季': 'Fall 2027/28',
  '2027/2028 学年': '2027/28 academic year',
  '2027 年 8 月入学': 'August 2027 intake',
  '2027 学年': '2027 academic year',
};

function displayMode(value: string, locale: 'zh' | 'en'): string {
  return locale === 'en' ? (STUDY_MODE_EN[value] ?? value) : value;
}
function displayIntake(value: string, locale: 'zh' | 'en'): string {
  return locale === 'en' ? (INTAKE_EN[value] ?? value) : value;
}
function programmeTitles(programme: CatalogueProgramme, locale: 'zh' | 'en'): { primary: string; secondary: string } {
  if (locale === 'zh') return { primary: programme.programmeZh, secondary: programme.programme };
  return { primary: programme.programme, secondary: '' };
}

function deadlineTone(programme: CatalogueProgramme, now: Date): { border: string; background: string; text: string; dot: string } {
  if (programme.nextRound) {
    const state = getMastersRoundState(programme.nextRound, now).state;
    if (state === 'closing') return { border: 'border-amber-300/35', background: 'bg-amber-400/10', text: 'text-amber-100', dot: 'bg-amber-300' };
    if (state === 'open') return { border: 'border-emerald-300/25', background: 'bg-emerald-400/[0.07]', text: 'text-emerald-100', dot: 'bg-emerald-300' };
    if (state === 'upcoming') return { border: 'border-sky-300/25', background: 'bg-sky-400/[0.07]', text: 'text-sky-100', dot: 'bg-sky-300' };
    if (state === 'closed') return { border: 'border-white/10', background: 'bg-white/[0.03]', text: 'text-white/45', dot: 'bg-white/30' };
  }
  return { border: 'border-white/10', background: 'bg-white/[0.025]', text: 'text-white/55', dot: 'bg-white/30' };
}

function typeTone(studyType: 'taught' | 'research'): string {
  return studyType === 'research'
    ? 'border-amber-300/30 bg-amber-400/10 text-amber-100'
    : 'border-cyan-300/25 bg-cyan-400/[0.08] text-cyan-100';
}

function fill(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce((text, [key, value]) => text.replace(`{${key}}`, String(value)), template);
}

function toggleValue<T extends string>(selected: T[], value: T): T[] {
  return selected.includes(value) ? selected.filter(item => item !== value) : [...selected, value];
}

function shortDeadline(round: MastersRound | null): string {
  return round?.details.deadlineOn ? round.details.deadlineOn.replaceAll('-', '/') : '';
}

function regionLabel(region: MastersRegion, locale: 'zh' | 'en'): string {
  return mastersRegions.find(item => item.id === region)?.[locale] ?? region;
}

function FacetGroup({ title, options, selected, onToggle, clearLabel, showAllLabel, showFewerLabel, preserveOrder = false, limit = 8 }: {
  title: string;
  options: FacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
  clearLabel: string;
  showAllLabel: string;
  showFewerLabel: string;
  preserveOrder?: boolean;
  limit?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  // 已选项永远排在最前面，避免筛选后选项被计数排序挤到折叠区。
  const ordered = [...options].sort((first, second) => {
    const firstSelected = selected.includes(first.value) ? 0 : 1;
    const secondSelected = selected.includes(second.value) ? 0 : 1;
    if (preserveOrder) return firstSelected - secondSelected;
    return firstSelected - secondSelected || second.count - first.count || (first.label ?? first.value).localeCompare(second.label ?? second.value, 'zh-Hans-CN');
  });
  const visible = expanded ? ordered : ordered.slice(0, limit);
  return <section className="border-t border-white/[0.07] pt-3 first:border-t-0 first:pt-0">
    <div className="mb-1.5 flex items-center justify-between gap-2">
      <h3 className="t-eyebrow text-white/40">{title}</h3>
      {selected.length > 0 && <button type="button" onClick={() => selected.forEach(onToggle)} className="t-footnote text-white/35 hover:text-white/70">{clearLabel}</button>}
    </div>
    <div className="flex flex-wrap gap-1.5">
      {visible.map(option => {
        const active = selected.includes(option.value);
        return <button
          key={option.value}
          type="button"
          aria-pressed={active}
          onClick={() => onToggle(option.value)}
          className={`inline-flex min-h-7 max-w-full items-center gap-1 rounded-lg border px-2 py-1 text-left t-footnote transition-colors ${
            active
              ? 'border-violet-300/40 bg-violet-400/15 text-violet-50'
              : option.count === 0
                ? 'border-white/[0.05] text-white/25'
                : 'border-white/[0.08] bg-white/[0.02] text-white/60 hover:border-white/15 hover:bg-white/[0.06] hover:text-white/85'
          }`}
        >
          <span className="truncate">{option.label ?? option.value}</span>
          <span className={`tabular-nums ${active ? 'text-violet-200/70' : 'text-white/30'}`}>{option.count}</span>
        </button>;
      })}
    </div>
    {ordered.length > limit && <button type="button" onClick={() => setExpanded(value => !value)} className="mt-1.5 t-footnote text-white/35 underline decoration-white/15 underline-offset-4 hover:text-white/70">
      {expanded ? showFewerLabel : fill(showAllLabel, { count: ordered.length })}
    </button>}
  </section>;
}

function FilterPanel({ facets, filters, locale, copy, onToggle, onDeadline, onClear, onQuery }: {
  facets: ReturnType<typeof buildCatalogueFacets>;
  filters: CatalogueFilters;
  locale: 'zh' | 'en';
  copy: MastersCopy;
  onToggle: (field: 'regions' | 'universities' | 'subjects' | 'studyTypes' | 'intakes', value: string) => void;
  onDeadline: (value: 30 | 60 | 90 | undefined) => void;
  onClear: () => void;
  onQuery: (value: string) => void;
}) {
  const withSelected = (options: CatalogueFacetOption[], selected: string[]): FacetOption[] => {
    const map = new Map(options.map(option => [option.value, option]));
    return [...selected, ...options.map(option => option.value).filter(value => !selected.includes(value))]
      .map(value => map.get(value) ?? { value, count: 0 });
  };
  const regionOptions = facets.regions.map(option => ({ value: option.value, count: option.count, label: regionLabel(option.value, locale) }));
  const universityOptions = withSelected(facets.universities, filters.universities);
  const subjectOptions = withSelected(facets.subjects, filters.subjects);
  const intakeOptions = withSelected(facets.intakes, filters.intakes);
  const typeLabels: Record<string, string> = { taught: copy.taught, research: copy.research };
  return <div>
    <div className="mb-3 flex items-start justify-between gap-2">
      <div>
        <h2 className="t-title-4 text-white">{copy.filterTitle}</h2>
        <p className="mt-1 t-footnote leading-5 text-white/40">{copy.filterHint}</p>
      </div>
      <button type="button" onClick={onClear} className="shrink-0 t-footnote text-white/45 underline decoration-white/15 underline-offset-4 hover:text-white">{copy.clearAllFilters}</button>
    </div>
    <label className="mb-3 block">
      <span className="sr-only">{copy.searchCatalogue}</span>
      <input type="search" value={filters.query} onChange={event => onQuery(event.target.value)} placeholder={copy.searchCatalogue} className="min-h-9 w-full rounded-lg border border-white/10 bg-black/20 px-2.5 text-xs text-white outline-none placeholder:text-white/30 focus:border-violet-400/60" />
    </label>
    <div className="space-y-3">
      <FacetGroup title={copy.filterGroupRegion} options={regionOptions} selected={filters.regions} onToggle={value => onToggle('regions', value)} clearLabel={copy.clearGroup} showAllLabel={copy.showAllOptions} showFewerLabel={copy.showFewerOptions} preserveOrder limit={8} />
      <FacetGroup title={copy.filterGroupUniversity} options={universityOptions} selected={filters.universities} onToggle={value => onToggle('universities', value)} clearLabel={copy.clearGroup} showAllLabel={copy.showAllOptions} showFewerLabel={copy.showFewerOptions} limit={8} />
      <FacetGroup title={copy.filterGroupSubject} options={subjectOptions} selected={filters.subjects} onToggle={value => onToggle('subjects', value)} clearLabel={copy.clearGroup} showAllLabel={copy.showAllOptions} showFewerLabel={copy.showFewerOptions} limit={10} />
      <FacetGroup title={copy.filterGroupType} options={facets.studyTypes.map(option => ({ ...option, label: typeLabels[option.value] ?? option.value }))} selected={filters.studyTypes} onToggle={value => onToggle('studyTypes', value)} clearLabel={copy.clearGroup} showAllLabel={copy.showAllOptions} showFewerLabel={copy.showFewerOptions} preserveOrder limit={4} />
      <p className="-mt-1.5 t-footnote leading-5 text-white/30">{copy.researchFilterHint}</p>
      <FacetGroup title={copy.filterGroupIntake} options={intakeOptions} selected={filters.intakes} onToggle={value => onToggle('intakes', value)} clearLabel={copy.clearGroup} showAllLabel={copy.showAllOptions} showFewerLabel={copy.showFewerOptions} preserveOrder limit={6} />
      <section className="border-t border-white/[0.07] pt-3">
        <h3 className="mb-1.5 t-eyebrow text-white/40">{copy.filterGroupDeadline}</h3>
        <div className="flex flex-wrap gap-1.5">
          {([undefined, 30, 60, 90] as const).map(value => {
            const active = filters.deadlineWindow === value;
            return <button key={value ?? 'any'} type="button" aria-pressed={active} onClick={() => onDeadline(active ? undefined : value)} className={`min-h-7 rounded-lg border px-2 t-footnote ${active ? 'border-violet-300/40 bg-violet-400/15 text-violet-50' : 'border-white/[0.08] bg-white/[0.02] text-white/60 hover:bg-white/[0.06]'}`}>
              {value ? copy.nextDays.replace('{days}', String(value)) : copy.anyDeadline}
            </button>;
          })}
        </div>
      </section>
    </div>
  </div>;
}

function SelectedChips({ filters, locale, copy, onToggle, onDeadline, onClear }: {
  filters: CatalogueFilters;
  locale: 'zh' | 'en';
  copy: MastersCopy;
  onToggle: (field: 'regions' | 'universities' | 'subjects' | 'studyTypes' | 'intakes', value: string) => void;
  onDeadline: (value: undefined) => void;
  onClear: () => void;
}) {
  const chips: Array<{ field: 'regions' | 'universities' | 'subjects' | 'studyTypes' | 'intakes'; value: string; label: string }> = [
    ...filters.regions.map(value => ({ field: 'regions' as const, value, label: regionLabel(value as MastersRegion, locale) })),
    ...filters.universities.map(value => ({ field: 'universities' as const, value, label: value })),
    ...filters.subjects.map(value => ({ field: 'subjects' as const, value, label: value })),
    ...filters.studyTypes.map(value => ({ field: 'studyTypes' as const, value, label: value === 'taught' ? copy.taught : copy.research })),
    ...filters.intakes.map(value => ({ field: 'intakes' as const, value, label: value })),
  ];
  if (filters.deadlineWindow) chips.push({ field: 'intakes', value: '__deadline', label: copy.nextDays.replace('{days}', String(filters.deadlineWindow)) });
  if (!chips.length) return null;
  return <div className="mb-3 flex flex-wrap items-center gap-1.5" aria-label={copy.selectedFilters}>
    <span className="t-eyebrow mr-1 text-white/35">{copy.selectedFilters}</span>
    {chips.map(chip => <span key={`${chip.field}:${chip.value}`} className="inline-flex items-center gap-1 rounded-lg bg-white/[0.10] px-2 py-1 t-footnote text-white/90">
      {chip.label}
      <button type="button" onClick={() => chip.value === '__deadline' ? onDeadline(undefined) : onToggle(chip.field, chip.value)} aria-label={`${copy.clearGroup}: ${chip.label}`} className="text-white/45 hover:text-white">×</button>
    </span>)}
    <button type="button" onClick={onClear} className="ml-1 t-footnote text-white/40 underline decoration-white/15 underline-offset-4 hover:text-white">{copy.clearAllFilters}</button>
  </div>;
}

function ProgrammeRow({ programme, now, locale, copy, watches, signedIn, watchesReady, pending, shortlistKeys, shortlistBusy, onToggleShortlist, onOpenRound, onFollow, workspaceHref }: {
  programme: CatalogueProgramme;
  now: Date;
  locale: 'zh' | 'en';
  copy: MastersCopy;
  watches: MastersWatch[];
  signedIn: boolean;
  watchesReady: boolean;
  pending: string[];
  shortlistKeys: string[];
  shortlistBusy: string[];
  onToggleShortlist: (key: string) => void;
  onOpenRound: (roundId: string, trigger?: HTMLElement) => void;
  onFollow: (input: MastersWatchInput) => void;
  workspaceHref: string;
}) {
  const shortlisted = shortlistKeys.includes(programme.key);
  const busy = shortlistBusy.includes(programme.key);
  const [open, setOpen] = useState(false);
  const watchByRound = new Map(watches.map(watch => [watch.roundId, watch]));
  const deadline = programme.nextRound
    ? `${programme.nextRound.details.deadlineOn ? shortDeadline(programme.nextRound) : mastersDeadlineLabel(programme.nextRound, locale)} · ${mastersStateLabel(programme.nextRound, now, locale)}`
    : programme.rounds.length > 0 ? copy.roundsClosed : copy.noDeadline;
  const addButton = <button
    type="button"
    aria-pressed={shortlisted}
    disabled={busy}
    onClick={() => onToggleShortlist(programme.key)}
    className={`inline-flex min-h-8 shrink-0 items-center rounded-lg border px-2.5 t-footnote font-medium disabled:opacity-50 ${shortlisted ? 'border-emerald-300/25 bg-emerald-400/10 text-emerald-100' : 'border-violet-300/25 bg-violet-400/10 text-violet-100 hover:bg-violet-400/15'}`}
  >
    {busy ? '…' : shortlisted ? copy.addedShortlist : signedIn ? copy.addShortlist : copy.addShortlistLogin}
  </button>;
  const titles = programmeTitles(programme, locale);
  const tone = deadlineTone(programme, now);
  const content = <div className="min-w-0">
    <div className="flex flex-wrap items-start gap-x-2 gap-y-1">
      <div className="min-w-0 flex-1">
        <span className="block t-title-4 text-white">{titles.primary}</span>
        {titles.secondary && <span className="mt-0.5 block break-words t-footnote text-white/38">{titles.secondary}</span>}
      </div>
      <span className="rounded-full bg-violet-400/10 px-1.5 py-0.5 t-footnote text-violet-100">{programme.subject}</span>
    </div>
    <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
      <div className="rounded-lg border border-white/[0.07] bg-white/[0.022] px-2 py-1.5">
        <span className="block t-eyebrow text-white/35">{copy.studyType}</span>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <span className={`inline-flex min-h-6 items-center rounded-md border px-1.5 t-footnote font-medium ${typeTone(programme.studyType)}`}>
            {programme.studyType === 'research' ? copy.research : copy.taught}
          </span>
          {programme.studyType === 'research' && <span className="rounded-md border border-amber-300/20 px-1.5 py-0.5 t-footnote text-amber-200/80">{copy.researchSupervisor}</span>}
          <span className="t-footnote text-white/45">{displayMode(programme.studyMode, locale)}</span>
        </div>
      </div>
      <div className={`rounded-lg border px-2 py-1.5 ${tone.border} ${tone.background}`}>
        <span className="block t-eyebrow text-white/35">{deadlineKindLabel(copy, programme.nextRound?.details.eventType)}</span>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-1.5">
          <span className={`inline-flex min-h-6 items-center gap-1.5 rounded-md border px-1.5 t-footnote font-medium ${tone.border} ${tone.background} ${tone.text}`}>
            <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
            {deadline}
          </span>
          {programme.rounds.length > 0 && <button type="button" aria-expanded={open} onClick={() => setOpen(value => !value)} className="inline-flex min-h-6 items-center gap-1 rounded-md px-1 t-footnote text-violet-200 hover:bg-white/[0.05]">
            {fill(copy.viewRounds, { count: programme.rounds.length })}
            <span aria-hidden className={`transition-transform ${open ? 'rotate-90' : ''}`}>›</span>
          </button>}
        </div>
      </div>
    </div>
    <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 t-footnote text-white/35">
      <span>{displayIntake(programme.intakeLabel, locale)}</span>
      {latestVerifiedOn(programme) && <span>· {copy.verified} {latestVerifiedOn(programme)}</span>}
    </p>
  </div>;
  const roundList = programme.rounds.length > 0 && <ul className="border-t border-white/5 bg-white/[0.012]">
    {programme.rounds.map(round => {
      const watch = watchByRound.get(round.id);
      return <li key={round.id} className="flex flex-col gap-2 border-t border-white/5 px-3 py-2.5 first:border-t-0 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs text-white/80">{round.details.roundName} · {round.details.intakeLabel}</p>
          <p className="mt-0.5 t-footnote text-white/45">{deadlineKindLabel(copy, round.details.eventType)} {mastersDeadlineLabel(round, locale)} · {mastersStateLabel(round, now, locale)}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {watch ? <span className={`rounded-full border px-2 py-0.5 t-footnote ${watch.status === 'submitted' ? 'border-emerald-300/25 bg-emerald-400/10 text-emerald-100' : watch.status === 'abandoned' ? 'border-white/10 text-white/40' : 'border-violet-300/25 bg-violet-400/10 text-violet-100'}`}>{copy[watch.status]}</span>
            : signedIn && <button type="button" disabled={!watchesReady || pending.includes(round.id)} onClick={() => onFollow({ roundId: round.id, status: 'preparing', reminders: false })} className="inline-flex min-h-8 items-center rounded-lg border border-white/12 px-2 t-footnote text-white/65 disabled:opacity-40 hover:bg-white/[0.06]">{copy.followRound}</button>}
          <button type="button" onClick={event => onOpenRound(round.id, event.currentTarget)} aria-haspopup="dialog" className="inline-flex min-h-8 items-center rounded-lg border border-violet-300/20 bg-violet-400/10 px-2 t-footnote text-violet-100 hover:bg-violet-400/15">{copy.calendarJump}</button>
        </div>
      </li>;
    })}
  </ul>;
  return <div className="border-t border-white/5 first:border-t-0">
    <div className="px-3 py-3 sm:px-4">
      {content}
      <div className="mt-2 flex flex-wrap items-center justify-end gap-1.5">
        {programme.studyType === 'research' && <Link href={`${workspaceHref}&tab=supervisors`} className="inline-flex min-h-8 items-center rounded-lg border border-amber-300/20 bg-amber-400/[0.06] px-2.5 t-footnote font-medium text-amber-100 hover:bg-amber-400/10">{copy.findSupervisor} →</Link>}
        {addButton}
      </div>
    </div>
    {open && roundList}
  </div>;
}

function SchoolCard({ school, ...props }: {
  school: CatalogueSchoolGroup;
  now: Date;
  locale: 'zh' | 'en';
  copy: MastersCopy;
  watches: MastersWatch[];
  signedIn: boolean;
  watchesReady: boolean;
  pending: string[];
  shortlistKeys: string[];
  shortlistBusy: string[];
  onToggleShortlist: (key: string) => void;
  onOpenRound: (roundId: string, trigger?: HTMLElement) => void;
  onFollow: (input: MastersWatchInput) => void;
  workspaceHref: string;
}) {
  const { copy, locale, now } = props;
  const [expanded, setExpanded] = useState(false);
  const visibleProgrammes = expanded ? school.programmes : school.programmes.slice(0, 4);
  const nextLabel = school.nextRound
    ? school.nextRound.details.deadlineOn
      ? `${shortDeadline(school.nextRound)} · ${mastersStateLabel(school.nextRound, now, locale)}`
      : mastersStateLabel(school.nextRound, now, locale)
    : school.roundCount > 0 ? copy.roundsClosed : copy.noDeadline;
  const deadlineLabel = school.nextRound?.details.deadlineOn ? deadlineKindLabel(copy, school.nextRound.details.eventType) : copy.applicationStatus;
  return <article className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.018]">
    <header className="flex flex-wrap items-start justify-between gap-2 border-b border-white/[0.08] px-3 py-3 sm:px-4">
      <div className="min-w-0">
        <h4 className="t-title-4 text-white">{locale === 'en' ? school.universityEn : school.university}</h4>
        <p className="mt-0.5 t-footnote text-white/40">{fill(copy.schoolMetaResearch, {
          programmes: school.programmes.length,
          research: school.programmes.filter(programme => programme.studyType === 'research').length,
          rounds: school.roundCount,
        })}</p>
        <a href={school.programmes[0]?.officialUrl} target="_blank" rel="noreferrer" className="mt-1 inline-flex t-footnote text-violet-200/65 hover:text-violet-100">{copy.catalogueOfficial} ↗</a>
      </div>
      <div className="text-right">
        <p className="t-footnote text-white/30">{deadlineLabel}</p>
        <p className="mt-0.5 max-w-[11rem] t-footnote leading-5 text-white/65">{nextLabel}</p>
      </div>
    </header>
    <div>{visibleProgrammes.map(programme => <ProgrammeRow key={programme.key} programme={programme} {...props} />)}</div>
    {school.programmes.length > 4 && <div className="border-t border-white/[0.07] px-3 py-2 sm:px-4">
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded(value => !value)} className="inline-flex min-h-8 w-full items-center justify-center gap-1 rounded-lg t-footnote text-violet-200 hover:bg-white/[0.04]">
        {expanded ? copy.showFewerProgrammes : fill(copy.showAllProgrammes, { count: school.programmes.length })}
        <span aria-hidden className={`transition-transform ${expanded ? 'rotate-180' : ''}`}>⌄</span>
      </button>
    </div>}
  </article>;
}

export default function MastersDirectory({
  catalogue, rounds, year, now, locale, copy, watches, signedIn, watchesReady, pending, shortlistKeys, shortlistBusy, onToggleShortlist, onOpenRound, onFollow, workspaceHref, initialQuery = '',
}: MastersDirectoryProps) {
  const [filters, setFilters] = useState<CatalogueFilters>({ ...EMPTY_CATALOGUE_FILTERS, year, query: initialQuery });
  const merged = useMemo(() => mergeCatalogue(catalogue.filter(entry => entry.intakeYear === year), rounds.filter(round => round.intakeYear === year), now), [catalogue, rounds, year, now]);
  const filtered = useMemo(() => filterCatalogue(merged, filters, now), [merged, filters, now]);
  const facets = useMemo(() => buildCatalogueFacets(merged, filters, now), [merged, filters, now]);
  const groups = useMemo(() => groupCatalogueSchools(filtered, now), [filtered, now]);
  const totals = useMemo(() => groups.reduce((result, group) => ({ schools: result.schools + group.schoolCount, programmes: result.programmes + group.programmeCount }), { schools: 0, programmes: 0 }), [groups]);
  const researchCount = useMemo(() => filtered.filter(programme => programme.studyType === 'research').length, [filtered]);
  const activeCount = filters.regions.length + filters.universities.length + filters.subjects.length + filters.studyTypes.length + filters.intakes.length + (filters.deadlineWindow ? 1 : 0);
  const toggle = (field: 'regions' | 'universities' | 'subjects' | 'studyTypes' | 'intakes', value: string) => {
    setFilters(previous => {
      const next = { ...previous, [field]: toggleValue(previous[field] as string[], value) } as CatalogueFilters;
      if (field === 'regions') {
        next.universities = next.universities.filter(university => merged.some(programme => next.regions.includes(programme.region) && programme.university === university));
      }
      if (field === 'universities' && next.universities.includes(value)) {
        const region = merged.find(programme => programme.university === value)?.region;
        if (region && !next.regions.includes(region)) next.regions = [...next.regions, region];
      }
      return next;
    });
  };
  const clear = () => setFilters({ ...EMPTY_CATALOGUE_FILTERS, year });
  const filterProps = { facets, filters, locale, copy, onToggle: toggle, onDeadline: (value: 30 | 60 | 90 | undefined) => setFilters(previous => ({ ...previous, deadlineWindow: value })), onClear: clear, onQuery: (value: string) => setFilters(previous => ({ ...previous, query: value })) };
  return <section aria-labelledby="masters-directory-title" className="mt-3 sm:mt-5">
    <div className="flex flex-col gap-3 border-b border-white/10 pb-3 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="hidden t-eyebrow text-violet-300 sm:block">{fill(copy.directoryEyebrow, { year })}</p>
        <h2 id="masters-directory-title" className="mt-1 t-title-3 text-white">{copy.schoolDirectory}</h2>
      </div>
      <p className="t-footnote tabular-nums text-white/45" role="status">{fill(copy.resultSummary, { schools: totals.schools, programmes: totals.programmes })} · {fill(copy.resultResearch, { count: researchCount })}</p>
    </div>
    <div className="mt-3 flex flex-col gap-1.5 rounded-xl border border-violet-300/15 bg-violet-400/[0.05] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
      <div className="min-w-0">
        <p className="t-eyebrow text-violet-200/70">{copy.nextStep}</p>
        <p className="mt-0.5 t-footnote leading-5 text-white/60">{shortlistKeys.length > 0 ? fill(copy.nextStepReady, { count: shortlistKeys.length }) : copy.nextStepEmpty}</p>
      </div>
      <Link href={workspaceHref} className="inline-flex min-h-7 shrink-0 items-center justify-center self-start rounded-lg border border-violet-300/25 bg-violet-400/10 px-2.5 t-footnote font-medium text-violet-100 hover:bg-violet-400/15 sm:min-h-8 sm:self-auto">{copy.nextStepAction} →</Link>
    </div>
    {groups.length > 0 && <nav aria-label={copy.schoolIndex} className="mt-3 flex items-center gap-2">
      <span className="t-eyebrow shrink-0 text-white/30">{copy.schoolIndex}</span>
      <div data-region-chips className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {groups.map(group => <a key={group.region} href={`#schools-region-${group.region}`} className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 t-footnote text-white/65 transition-colors hover:bg-white/[0.06] hover:text-white">{regionLabel(group.region, locale)}<span className="tabular-nums text-white/35">{group.schoolCount}</span></a>)}
      </div>
    </nav>}

    <div className="mt-4 grid gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-start">
      <aside className="hidden rounded-2xl border border-white/[0.08] bg-white/[0.015] p-3 lg:sticky lg:top-24 lg:block">
        <FilterPanel {...filterProps} />
      </aside>
      <div className="min-w-0">
        <details className="mb-3 rounded-xl border border-white/[0.09] bg-white/[0.02] p-3 lg:hidden">
          <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium text-white [&::-webkit-details-marker]:hidden">
            <span>{copy.openFilters}{activeCount > 0 ? ` · ${fill(copy.selectedCount, { count: activeCount })}` : ''}</span>
            <span aria-hidden className="text-white/40">›</span>
          </summary>
          <div className="mt-3 border-t border-white/[0.07] pt-3"><FilterPanel {...filterProps} /></div>
        </details>
        <SelectedChips filters={filters} locale={locale} copy={copy} onToggle={toggle} onDeadline={value => setFilters(previous => ({ ...previous, deadlineWindow: value }))} onClear={clear} />
        {groups.length === 0 ? <div className="rounded-2xl border border-dashed border-white/12 px-6 py-12 text-center">
          <h3 className="t-title-3 text-white">{copy.filterEmpty}</h3>
          <p className="mt-2 t-footnote text-white/50">{copy.filterEmptyHint}</p>
          <button type="button" onClick={clear} className="mt-4 min-h-9 rounded-lg border border-white/15 px-3 text-xs text-white/75 hover:bg-white/[0.06]">{copy.clearAllFilters}</button>
        </div> : <div className="space-y-7">
          {groups.map(group => <section key={group.region} id={`schools-region-${group.region}`} aria-labelledby={`schools-region-${group.region}-title`} className="scroll-mt-24">
            <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2">
              <div className="flex items-baseline gap-2">
                <h3 id={`schools-region-${group.region}-title`} className="t-title-3 text-white">{regionLabel(group.region, locale)}</h3>
                <span className="t-footnote text-white/40">{fill(copy.schoolCount, { schools: group.schoolCount, programmes: group.programmeCount, rounds: group.schools.reduce((total, school) => total + school.roundCount, 0) })}</span>
              </div>
            </div>
            <div className="grid items-start gap-3 xl:grid-cols-2">
              {group.schools.map(school => <SchoolCard key={school.key} school={school} now={now} locale={locale} copy={copy} watches={watches} signedIn={signedIn} watchesReady={watchesReady} pending={pending} shortlistKeys={shortlistKeys} shortlistBusy={shortlistBusy} onToggleShortlist={onToggleShortlist} onOpenRound={onOpenRound} onFollow={onFollow} workspaceHref={workspaceHref} />)}
            </div>
          </section>)}
        </div>}
      </div>
    </div>
  </section>;
}
