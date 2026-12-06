'use client';

import { useMemo, useState } from 'react';
import type { AdmissionsSupervisor, AdmissionsSupervisorContact, AdmissionsSupervisorContactStatus } from '@/lib/admissions/workspace-types';
import { mastersRegions } from '@/lib/masters/types';
import type { ShortlistEntry } from './ShortlistPanel';
import { Badge, EmptyState, SectionHeading, inputClass, regionName, buttonClass, primaryButtonClass, programmeName } from './ui';
import type { WorkspaceCopy } from './text';

interface Props {
  kind: 'masters' | 'phd';
  supervisors: AdmissionsSupervisor[];
  contacts: AdmissionsSupervisorContact[];
  entries: ShortlistEntry[];
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  phdSupervisorsHref?: string;
  onContact: (supervisorId: string, status: AdmissionsSupervisorContactStatus, note: string) => Promise<void>;
}

function SupervisorCard({ supervisor, contact, copy, locale, onContact }: {
  supervisor: AdmissionsSupervisor;
  contact: AdmissionsSupervisorContact | undefined;
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  onContact: Props['onContact'];
}) {
  const [status, setStatus] = useState<AdmissionsSupervisorContactStatus>(contact?.status ?? 'shortlisted');
  const [note, setNote] = useState(contact?.note ?? '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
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
  return <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h3 className="t-title-4 text-white">{supervisor.name}</h3>
        <p className="mt-0.5 t-footnote text-white/45">{supervisor.title || copy.common.notSet}</p>
        <p className="mt-1 text-sm text-white/60">{supervisor.university} · {regionName(supervisor.region, locale)}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Badge tone={tone}>{supervisor.acceptingStatus === 'not_accepting' ? copy.supervisors.notAccepting : copy.supervisors[supervisor.acceptingStatus]}</Badge>
        {supervisor.isDemo && <Badge tone="violet">{copy.supervisors.demo}</Badge>}
      </div>
    </div>
    <div className="mt-3 flex flex-wrap gap-1.5">
      {supervisor.researchAreas.map(area => <span key={area} className="rounded-full bg-white/[0.05] px-2 py-0.5 t-footnote text-white/65">{area}</span>)}
    </div>
    {supervisor.recentWork && <p className="mt-3 text-sm leading-6 text-white/55">{supervisor.recentWork}</p>}
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3">
      <a href={supervisor.officialUrl} target="_blank" rel="noreferrer" className="t-footnote text-violet-200 underline underline-offset-4">{copy.supervisors.official} ↗</a>
      <span className="t-footnote text-white/35">{supervisor.verifiedOn ? `${copy.common.verified}: ${supervisor.verifiedOn}` : copy.common.unknown}</span>
    </div>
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

export default function SupervisorPanel({ kind, supervisors, contacts, entries, copy, locale, phdSupervisorsHref, onContact }: Props) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('');
  const [university, setUniversity] = useState('');
  const [acceptingOnly, setAcceptingOnly] = useState(false);
  const [programmeFilter, setProgrammeFilter] = useState('');
  const universities = useMemo(() => [...new Set(supervisors.map(item => item.university))].sort(), [supervisors]);
  const contactBySupervisor = useMemo(() => new Map(contacts.map(contact => [contact.supervisorId, contact])), [contacts]);
  const researchProgrammes = entries.filter(entry => entry.programme.studyType === 'research');
  const filtered = supervisors.filter(supervisor => {
    const keyword = query.trim().toLowerCase();
    const matchesKeyword = !keyword || [supervisor.name, supervisor.university, ...supervisor.researchAreas, supervisor.recentWork]
      .some(value => value.toLowerCase().includes(keyword));
    return matchesKeyword
      && (!region || supervisor.region === region)
      && (!university || supervisor.university === university)
      && (!acceptingOnly || supervisor.acceptingStatus === 'accepting')
      && (!programmeFilter || supervisor.programmeKey === programmeFilter);
  });

  return <div className="space-y-6">
    <SectionHeading title={copy.supervisors.title} hint={copy.supervisors.hint} />
    <div className={`rounded-2xl border px-4 py-3 t-footnote leading-6 ${kind === 'phd' || researchProgrammes.length > 0 ? 'border-violet-300/15 bg-violet-400/[0.04] text-violet-100/80' : 'border-amber-300/15 bg-amber-400/[0.04] text-amber-100/80'}`}>
      {kind === 'phd' || researchProgrammes.length > 0 ? copy.supervisors.researchNote : copy.supervisors.taughtNote}
    </div>

    <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-end">
      <label className="min-w-0 sm:w-56 sm:flex-none">
        <span className="sr-only">{copy.supervisors.search}</span>
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={copy.supervisors.search} className={inputClass} />
      </label>
      <select value={region} onChange={event => setRegion(event.target.value)} className={`${inputClass} sm:w-40`} aria-label={copy.supervisors.region}>
        <option value="">{copy.common.all} · {copy.supervisors.region}</option>
        {mastersRegions.map(item => <option key={item.id} value={item.id}>{item[locale]}</option>)}
      </select>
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
    </div>

    <p className="t-footnote text-white/45" role="status">{copy.supervisors.count.replace('{count}', String(filtered.length))}</p>
    {!filtered.length
      ? <EmptyState
        title={kind === 'masters' && !supervisors.length ? copy.supervisors.mastersNoSupervisors : copy.supervisors.noSupervisors}
        hint={kind === 'masters' && !supervisors.length ? copy.supervisors.mastersNoSupervisorsHint : copy.supervisors.noSupervisorsHint}
        action={kind === 'masters' && !supervisors.length && phdSupervisorsHref
          ? <a href={phdSupervisorsHref} className={primaryButtonClass}>{copy.supervisors.openPhdSupervisors} ↗</a>
          : undefined}
      />
      : <div className="grid gap-3 lg:grid-cols-2">
        {filtered.map(supervisor => <SupervisorCard key={supervisor.id} supervisor={supervisor} contact={contactBySupervisor.get(supervisor.id)} copy={copy} locale={locale} onContact={onContact} />)}
      </div>}
  </div>;
}
