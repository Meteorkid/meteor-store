'use client';

import { useMemo, useState } from 'react';
import type { AdmissionsProfile, AdmissionsSupervisor, AdmissionsSupervisorContact, AdmissionsSupervisorContactStatus } from '@/lib/admissions/workspace-types';
import { matchResearchAreas } from '@/lib/admissions/research-match';
import { buildOutreachDraft } from '@/lib/admissions/outreach';
import { copyText } from './clipboard';
import { mastersRegions } from '@/lib/masters/types';
import type { ShortlistEntry } from './ShortlistPanel';
import { Badge, EmptyState, SectionHeading, inputClass, regionName, buttonClass, primaryButtonClass, programmeName } from './ui';
import type { WorkspaceCopy } from './text';

interface Props {
  kind: 'masters' | 'phd';
  supervisors: AdmissionsSupervisor[];
  contacts: AdmissionsSupervisorContact[];
  entries: ShortlistEntry[];
  profile: AdmissionsProfile | null;
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  phdSupervisorsHref?: string;
  onContact: (supervisorId: string, status: AdmissionsSupervisorContactStatus, note: string) => Promise<void>;
}

function matchedAreas(supervisor: AdmissionsSupervisor, profile: AdmissionsProfile | null): string[] {
  return matchResearchAreas(supervisor.researchAreas, profile?.researchInterests ?? '');
}

function SupervisorCard({ supervisor, contact, profile, copy, locale, matched, onContact }: {
  supervisor: AdmissionsSupervisor;
  contact: AdmissionsSupervisorContact | undefined;
  profile: AdmissionsProfile | null;
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  matched: string[];
  onContact: Props['onContact'];
}) {
  const [status, setStatus] = useState<AdmissionsSupervisorContactStatus>(contact?.status ?? 'shortlisted');
  const [note, setNote] = useState(contact?.note ?? '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [outreachState, setOutreachState] = useState<'idle' | 'done' | 'failed'>('idle');
  const copyOutreach = async () => {
    const ok = await copyText(buildOutreachDraft(supervisor, profile, locale));
    setOutreachState(ok ? 'done' : 'failed');
  };
  const save = async () => {
    setSaving(true); setError('');
    try {
      await onContact(supervisor.id, status, note);
      setSaved(true);
    } catch {
      setError(copy.errors.save);
    } finally { setSaving(false); }
  };
  const accepting = supervisor.acceptingStatus === 'accepting';
  const tone = accepting ? 'emerald' : supervisor.acceptingStatus === 'not_accepting' ? 'red' : 'neutral';
  const strongMatch = matched.length >= 2;
  return <article className={`rounded-2xl border bg-white/[0.02] p-4 ${strongMatch ? 'border-violet-300/25' : 'border-white/10'}`}>
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h3 className="t-title-4 text-white">{supervisor.name}</h3>
        <p className="mt-0.5 t-footnote text-white/45">{supervisor.title || copy.common.notSet}</p>
        <p className="mt-1 text-sm text-white/60">{supervisor.university} · {regionName(supervisor.region, locale)}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Badge tone={tone}>{supervisor.acceptingStatus === 'not_accepting' ? copy.supervisors.notAccepting : copy.supervisors[supervisor.acceptingStatus]}</Badge>
        {matched.length > 0 && <Badge tone="violet">{copy.supervisors.matchRatio.replace('{matched}', String(matched.length)).replace('{total}', String(supervisor.researchAreas.length))}</Badge>}
        {strongMatch && <Badge tone="violet">{copy.supervisors.matchResearch}</Badge>}
        {supervisor.isDemo && <Badge tone="violet">{copy.supervisors.demo}</Badge>}
      </div>
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5">
      {supervisor.researchAreas.map(area => <span key={area} className={`rounded-full px-2 py-0.5 t-footnote ${matched.includes(area) ? 'bg-violet-400/15 text-violet-100' : 'bg-white/[0.05] text-white/65'}`}>{area}</span>)}
    </div>
    {strongMatch && <p className="mt-2 t-footnote leading-5 text-violet-100/70">{copy.supervisors.matchNote.replace('{areas}', matched.join(' / '))}</p>}
    {supervisor.recentWork && <p className="mt-3 text-sm leading-6 text-white/55">{supervisor.recentWork}</p>}
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3">
      <div className="flex flex-wrap items-center gap-3">
        <a href={supervisor.officialUrl} target="_blank" rel="noreferrer" className="t-footnote text-violet-200 underline underline-offset-4">{copy.supervisors.official} ↗</a>
        <button type="button" onClick={copyOutreach} className="t-footnote text-violet-200 underline underline-offset-4">{copy.supervisors.copyOutreach}</button>
        {outreachState === 'done' && <span role="status" className="t-footnote text-emerald-200">{copy.supervisors.outreachCopied}</span>}
        {outreachState === 'failed' && <span role="status" className="t-footnote text-rose-200">{copy.common.copyFailed}</span>}
      </div>
      <span className="t-footnote text-white/35">{supervisor.verifiedOn ? `${copy.common.verified}: ${supervisor.verifiedOn}` : copy.common.unknown}</span>
    </div>
    <p className="mt-1.5 t-footnote leading-5 text-white/35">{copy.supervisors.outreachNote}</p>
    {contact && <p className="mt-1.5 t-footnote text-white/35">{copy.supervisors.lastUpdated.replace('{date}', contact.updatedAt.slice(0, 10))}</p>}
    <div className="mt-3 grid gap-2 sm:grid-cols-[10rem_minmax(0,1fr)_auto]">
      <label>
        <span className="block t-footnote text-white/45">{copy.supervisors.contact}</span>
        <select value={status} onChange={event => { setStatus(event.target.value as AdmissionsSupervisorContactStatus); setSaved(false); }} className={`${inputClass} mt-1 min-h-9 text-xs`}>
          {(Object.keys(copy.supervisors.contactStatuses) as AdmissionsSupervisorContactStatus[]).map(value => <option key={value} value={value}>{copy.supervisors.contactStatuses[value]}</option>)}
        </select>
      </label>
      <label>
        <span className="block t-footnote text-white/45">{copy.supervisors.contactNote}</span>
        <input value={note} onChange={event => { setNote(event.target.value); setSaved(false); }} maxLength={500} placeholder={copy.supervisors.contactNotePlaceholder} className={`${inputClass} mt-1 min-h-9 text-xs`} />
      </label>
      <div className="flex items-end">
        <button type="button" onClick={save} disabled={saving} className={buttonClass}>{saving ? copy.common.saving : copy.common.save}</button>
      </div>
    </div>
    {saved && <p role="status" className="mt-2 t-footnote text-emerald-200">{copy.supervisors.saved}</p>}
    {error && <p role="alert" className="mt-2 t-footnote text-rose-200">{error}</p>}
  </article>;
}

export default function SupervisorPanel({ kind, supervisors, contacts, entries, profile, copy, locale, phdSupervisorsHref, onContact }: Props) {
  const [query, setQuery] = useState('');
  const [regions, setRegions] = useState<string[]>([]);
  const [university, setUniversity] = useState('');
  const [areas, setAreas] = useState<string[]>([]);
  const [acceptingOnly, setAcceptingOnly] = useState(false);
  const [matchOnly, setMatchOnly] = useState(false);
  const [programmeFilter, setProgrammeFilter] = useState('');
  const [contactFilter, setContactFilter] = useState<'all' | AdmissionsSupervisorContactStatus>('all');
  const universities = useMemo(() => [...new Set(supervisors.map(item => item.university))].sort(), [supervisors]);
  const topAreas = useMemo(() => {
    const counts = new Map<string, number>();
    for (const supervisor of supervisors) for (const area of supervisor.researchAreas) counts.set(area, (counts.get(area) ?? 0) + 1);
    return [...counts.entries()].sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0])).slice(0, 14).map(([area]) => area);
  }, [supervisors]);
  const contactBySupervisor = useMemo(() => new Map(contacts.map(contact => [contact.supervisorId, contact])), [contacts]);
  const contactStatusOf = (supervisorId: string): AdmissionsSupervisorContactStatus => contactBySupervisor.get(supervisorId)?.status ?? 'shortlisted';
  const contactCounts = useMemo(() => {
    const counts: Record<AdmissionsSupervisorContactStatus, number> = { shortlisted: 0, contacted: 0, replied: 0, closed: 0 };
    for (const supervisor of supervisors) counts[contactStatusOf(supervisor.id)] += 1;
    return counts;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supervisors, contactBySupervisor]);
  const outreachSummary = {
    contacted: contacts.filter(contact => contact.status !== 'shortlisted').length,
    replied: contacts.filter(contact => contact.status === 'replied').length,
  };
  const researchProgrammes = entries.filter(entry => entry.programme.studyType === 'research');
  const hasInterests = Boolean(profile?.researchInterests.trim());
  const filtered = supervisors
    .map(supervisor => ({ supervisor, matched: matchedAreas(supervisor, profile) }))
    .filter(({ supervisor, matched }) => {
      const keyword = query.trim().toLowerCase();
      const matchesKeyword = !keyword || [supervisor.name, supervisor.university, ...supervisor.researchAreas, supervisor.recentWork]
        .some(value => value.toLowerCase().includes(keyword));
      return matchesKeyword
        && (!regions.length || regions.includes(supervisor.region))
        && (!university || supervisor.university === university)
        && (!areas.length || areas.some(area => supervisor.researchAreas.includes(area)))
        && (!acceptingOnly || supervisor.acceptingStatus === 'accepting')
        && (!matchOnly || matched.length > 0)
        && (!programmeFilter || supervisor.programmeKey === programmeFilter)
        && (contactFilter === 'all' || contactStatusOf(supervisor.id) === contactFilter);
    })
    .sort((first, second) => {
      if (second.matched.length !== first.matched.length) return second.matched.length - first.matched.length;
      if (first.supervisor.acceptingStatus !== second.supervisor.acceptingStatus) return first.supervisor.acceptingStatus === 'accepting' ? -1 : 1;
      return first.supervisor.name.localeCompare(second.supervisor.name);
    });
  const activeFilters = regions.length + areas.length + (university ? 1 : 0) + (acceptingOnly ? 1 : 0) + (matchOnly ? 1 : 0) + (programmeFilter ? 1 : 0) + (contactFilter !== 'all' ? 1 : 0);
  const clearFilters = () => {
    setQuery(''); setRegions([]); setUniversity(''); setAreas([]); setAcceptingOnly(false); setMatchOnly(false); setProgrammeFilter(''); setContactFilter('all');
  };
  const toggleRegion = (value: string) => setRegions(previous => previous.includes(value) ? previous.filter(item => item !== value) : [...previous, value]);
  const toggleArea = (value: string) => setAreas(previous => previous.includes(value) ? previous.filter(item => item !== value) : [...previous, value]);

  return <div className="space-y-6">
    <SectionHeading title={copy.supervisors.title} hint={copy.supervisors.hint} />
    <div className={`rounded-2xl border px-4 py-3 t-footnote leading-6 ${kind === 'phd' || researchProgrammes.length > 0 ? 'border-violet-300/15 bg-violet-400/[0.04] text-violet-100/80' : 'border-amber-300/15 bg-amber-400/[0.04] text-amber-100/80'}`}>
      {kind === 'phd' || researchProgrammes.length > 0
        ? <><p>{copy.supervisors.researchNote}</p><p className="mt-1 text-white/40">{copy.supervisors.coverageNote}</p></>
        : copy.supervisors.taughtNote}
    </div>

    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end">
        <label className="min-w-0 sm:w-56 sm:flex-none">
          <span className="sr-only">{copy.supervisors.search}</span>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={copy.supervisors.search} className={inputClass} />
        </label>
        <select value={university} onChange={event => setUniversity(event.target.value)} className={`${inputClass} sm:w-44`} aria-label={copy.supervisors.university}>
          <option value="">{copy.common.all} · {copy.supervisors.university}</option>
          {universities.map(item => <option key={item} value={item}>{item}</option>)}
        </select>
        {researchProgrammes.length > 0 && <select value={programmeFilter} onChange={event => setProgrammeFilter(event.target.value)} className={`${inputClass} sm:w-48`} aria-label={copy.common.programme}>
          <option value="">{copy.common.all} · {copy.common.programme}</option>
          {researchProgrammes.map(entry => <option key={entry.programme.key} value={entry.programme.key}>{programmeName(entry.programme)}</option>)}
        </select>}
        <label className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/12 px-3 t-footnote text-white/60">
          <input type="checkbox" checked={acceptingOnly} onChange={event => setAcceptingOnly(event.target.checked)} className="h-4 w-4 accent-violet-400" />
          {copy.supervisors.acceptingOnly}
        </label>
        <label className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 t-footnote ${hasInterests ? 'border-white/12 text-white/60' : 'border-white/8 text-white/30'}`} title={hasInterests ? undefined : copy.supervisors.noProfileInterests}>
          <input type="checkbox" checked={matchOnly} disabled={!hasInterests} onChange={event => setMatchOnly(event.target.checked)} className="h-4 w-4 accent-violet-400 disabled:opacity-40" />
          {copy.supervisors.matchOnly}
        </label>
        {activeFilters > 0 && <button type="button" onClick={clearFilters} className="min-h-10 t-footnote text-violet-200 underline underline-offset-4">{copy.supervisors.clearFilters}</button>}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label={copy.supervisors.region}>
        <span className="mr-1 t-footnote text-white/35">{copy.supervisors.region}</span>
        {mastersRegions.map(item => <button key={item.id} type="button" aria-pressed={regions.includes(item.id)} onClick={() => toggleRegion(item.id)} className={`min-h-8 rounded-full border px-2.5 t-footnote ${regions.includes(item.id) ? 'border-violet-300/35 bg-violet-500/15 text-violet-50' : 'border-white/10 text-white/50 hover:bg-white/[0.04]'}`}>{item[locale]}</button>)}
        {topAreas.length > 0 && <>
          <span className="ml-2 mr-1 t-footnote text-white/35">{copy.supervisors.researchAreas}</span>
          {topAreas.map(area => <button key={area} type="button" aria-pressed={areas.includes(area)} onClick={() => toggleArea(area)} className={`min-h-8 rounded-full border px-2.5 t-footnote ${areas.includes(area) ? 'border-violet-300/35 bg-violet-500/15 text-violet-50' : 'border-white/10 text-white/50 hover:bg-white/[0.04]'}`}>{area}</button>)}
        </>}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/5 pt-3" role="group" aria-label={copy.supervisors.contactFilter}>
        <span className="mr-1 t-footnote text-white/35">{copy.supervisors.contactFilter}</span>
        <button type="button" aria-pressed={contactFilter === 'all'} onClick={() => setContactFilter('all')} className={`min-h-8 rounded-full border px-2.5 t-footnote ${contactFilter === 'all' ? 'border-violet-300/35 bg-violet-500/15 text-violet-50' : 'border-white/10 text-white/50 hover:bg-white/[0.04]'}`}>
          {copy.supervisors.contactFilterAll} <span className="tabular-nums opacity-60">{supervisors.length}</span>
        </button>
        {(Object.keys(copy.supervisors.contactStatuses) as AdmissionsSupervisorContactStatus[]).map(status => <button
          key={status}
          type="button"
          aria-pressed={contactFilter === status}
          onClick={() => setContactFilter(contactFilter === status ? 'all' : status)}
          className={`min-h-8 rounded-full border px-2.5 t-footnote ${contactFilter === status ? 'border-violet-300/35 bg-violet-500/15 text-violet-50' : 'border-white/10 text-white/50 hover:bg-white/[0.04]'}`}
        >{copy.supervisors.contactStatuses[status]} <span className="tabular-nums opacity-60">{contactCounts[status]}</span></button>)}
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="t-footnote text-white/45" role="status">{copy.supervisors.count.replace('{count}', String(filtered.length))}</p>
      <p className="t-footnote text-white/35">{copy.supervisors.contactSummary.replace('{contacted}', String(outreachSummary.contacted)).replace('{replied}', String(outreachSummary.replied))}{matchOnly ? ` · ${copy.supervisors.matchOnly}` : ''}</p>
    </div>
    {!filtered.length
      ? <EmptyState
        title={kind === 'masters' && !supervisors.length ? copy.supervisors.mastersNoSupervisors : copy.supervisors.noSupervisors}
        hint={kind === 'masters' && !supervisors.length ? copy.supervisors.mastersNoSupervisorsHint : copy.supervisors.noSupervisorsHint}
        action={kind === 'masters' && !supervisors.length && phdSupervisorsHref
          ? <a href={phdSupervisorsHref} className={primaryButtonClass}>{copy.supervisors.openPhdSupervisors} ↗</a>
          : undefined}
      />
      : <div className="grid gap-3 lg:grid-cols-2">
        {filtered.map(({ supervisor, matched }) => <SupervisorCard key={supervisor.id} supervisor={supervisor} contact={contactBySupervisor.get(supervisor.id)} profile={profile} copy={copy} locale={locale} matched={matched} onContact={onContact} />)}
      </div>}
  </div>;
}
