'use client';

import { useMemo, useState } from 'react';
import type { AdmissionsApplication, AdmissionsApplicationStage } from '@/lib/admissions/workspace-types';
import type { ProgrammeCard } from '@/lib/admissions/programme';
import { buildApplicationsCsv } from '@/lib/admissions/export';
import type { ShortlistEntry } from './ShortlistPanel';
import { Badge, EmptyState, Field, SectionHeading, buttonClass, dangerButtonClass, daysUntil, inputClass, regionName, programmeName } from './ui';
import { downloadTextFile } from './clipboard';
import type { WorkspaceCopy } from './text';

interface Props {
  entries: ShortlistEntry[];
  programmes: ProgrammeCard[];
  applications: AdmissionsApplication[];
  now: Date;
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  onSave: (application: Omit<AdmissionsApplication, 'updatedAt'>) => Promise<void>;
  onDelete: (programmeKey: string) => Promise<void>;
}

const STAGES: AdmissionsApplicationStage[] = ['preparing', 'submitted', 'interview', 'offer', 'waitlisted', 'rejected', 'accepted', 'declined'];
const OFFER_STAGES: AdmissionsApplicationStage[] = ['offer', 'accepted'];

function stageTone(stage: AdmissionsApplicationStage) {
  if (stage === 'offer' || stage === 'accepted') return 'emerald';
  if (stage === 'rejected' || stage === 'declined') return 'red';
  if (stage === 'interview' || stage === 'waitlisted') return 'amber';
  return 'neutral';
}

function typeLabel(programme: ProgrammeCard, copy: WorkspaceCopy): string {
  const type = programme.studyType === 'research' ? copy.shortlist.typeResearch : copy.shortlist.typeTaught;
  const mode = programme.studyMode?.trim();
  const months = programme.details?.durationMonths;
  if (mode && /(年|个月|month|year)/i.test(mode)) return `${type} · ${mode}`;
  return months ? `${type} · ${copy.shortlist.duration.replace('{months}', String(months))}` : `${type}${mode ? ` · ${mode}` : ''}`;
}

function countdownText(date: string | null, now: Date, copy: WorkspaceCopy): string {
  const days = daysUntil(date, now);
  if (days === null) return copy.applications.daysUnset;
  if (days < 0) return copy.applications.deadlinePassed;
  if (days === 0) return copy.common.today;
  return copy.applications.daysLeft.replace('{days}', String(days));
}

function ApplicationCard({ programme, application, copy, locale, onSave, onDelete }: {
  programme: ProgrammeCard;
  application: AdmissionsApplication;
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  onSave: Props['onSave'];
  onDelete: Props['onDelete'];
}) {
  const [form, setForm] = useState({
    stage: application.stage,
    roundId: application.roundId ?? '',
    appliedOn: application.appliedOn ?? '',
    decisionOn: application.decisionOn ?? '',
    offerDeadline: application.offerDeadline ?? '',
    depositDeadline: application.depositDeadline ?? '',
    tuitionText: application.tuitionText,
    scholarshipText: application.scholarshipText,
    notes: application.notes,
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const update = (key: keyof typeof form, value: string) => { setForm(previous => ({ ...previous, [key]: value })); setSaved(false); };
  const save = async () => {
    setSaving(true); setError('');
    try {
      await onSave({
        programmeKey: programme.key,
        roundId: form.roundId || null,
        stage: form.stage,
        appliedOn: form.appliedOn || null,
        decisionOn: form.decisionOn || null,
        offerDeadline: form.offerDeadline || null,
        depositDeadline: form.depositDeadline || null,
        tuitionText: form.tuitionText.trim(),
        scholarshipText: form.scholarshipText.trim(),
        notes: form.notes.trim(),
      });
      setSaved(true);
    } catch { setError(copy.errors.save); } finally { setSaving(false); }
  };
  const remove = async () => {
    if (!window.confirm(copy.applications.deleteConfirm)) return;
    try { await onDelete(programme.key); } catch { setError(copy.errors.save); }
  };
  return <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h3 className="t-title-4 text-white">{programmeName(programme)}</h3>
        <p className="mt-0.5 break-words t-footnote text-white/45">{programme.programme} · {programme.university} · {regionName(programme.region, locale)}</p>
      </div>
      <div className="flex items-center gap-2">
        <Badge tone={stageTone(form.stage)}>{copy.applications.stages[form.stage]}</Badge>
        <button type="button" onClick={remove} className={dangerButtonClass}>{copy.common.delete}</button>
      </div>
    </div>
    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Field label={copy.applications.stage}>
        <select value={form.stage} onChange={event => update('stage', event.target.value)} className={inputClass}>
          {STAGES.map(stage => <option key={stage} value={stage}>{copy.applications.stages[stage]}</option>)}
        </select>
      </Field>
      <Field label={copy.common.deadline}>
        <select value={form.roundId} onChange={event => update('roundId', event.target.value)} className={inputClass}>
          <option value="">{copy.common.notSet}</option>
          {programme.rounds.map(round => <option key={round.id} value={round.id}>{round.details.roundName} · {round.details.deadlineOn ?? round.details.deadlineText}</option>)}
        </select>
      </Field>
      <Field label={copy.applications.appliedOn}><input type="date" value={form.appliedOn} onChange={event => update('appliedOn', event.target.value)} className={inputClass} /></Field>
      <Field label={copy.applications.decisionOn}><input type="date" value={form.decisionOn} onChange={event => update('decisionOn', event.target.value)} className={inputClass} /></Field>
      <Field label={copy.applications.offerDeadline}><input type="date" value={form.offerDeadline} onChange={event => update('offerDeadline', event.target.value)} className={inputClass} /></Field>
      <Field label={copy.applications.depositDeadline}><input type="date" value={form.depositDeadline} onChange={event => update('depositDeadline', event.target.value)} className={inputClass} /></Field>
      <Field label={copy.applications.tuition}><input value={form.tuitionText} onChange={event => update('tuitionText', event.target.value)} className={inputClass} maxLength={300} /></Field>
      <Field label={copy.applications.scholarship}><input value={form.scholarshipText} onChange={event => update('scholarshipText', event.target.value)} className={inputClass} maxLength={300} /></Field>
    </div>
    <Field label={copy.applications.notes}><textarea value={form.notes} onChange={event => update('notes', event.target.value)} rows={2} maxLength={2000} className={`${inputClass} mt-3 py-2`} /></Field>
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <button type="button" onClick={save} disabled={saving} className={buttonClass}>{saving ? copy.common.saving : copy.applications.save}</button>
        {saved && <span className="t-footnote text-emerald-200">{copy.applications.saved}</span>}
      </div>
      {error && <p role="alert" className="t-footnote text-rose-200">{error}</p>}
    </div>
  </article>;
}

export default function ApplicationsPanel({ entries, programmes, applications, now, copy, locale, onSave, onDelete }: Props) {
  const [selectedOffers, setSelectedOffers] = useState<string[]>(() => applications.filter(application => OFFER_STAGES.includes(application.stage)).slice(0, 4).map(application => application.programmeKey));
  const [starting, setStarting] = useState('');
  const [error, setError] = useState('');
  const [stageFilter, setStageFilter] = useState<'all' | AdmissionsApplicationStage>('all');
  const applicationByKey = useMemo(() => new Map(applications.map(application => [application.programmeKey, application])), [applications]);
  const programmeByKey = useMemo(() => {
    const map = new Map(programmes.map(programme => [programme.key, programme]));
    for (const entry of entries) if (!map.has(entry.programme.key)) map.set(entry.programme.key, entry.programme);
    return map;
  }, [programmes, entries]);
  const offers = applications.filter(application => OFFER_STAGES.includes(application.stage));
  const compared = selectedOffers.map(key => applicationByKey.get(key)).filter((value): value is AdmissionsApplication => Boolean(value))
    .map(application => ({ application, programme: programmeByKey.get(application.programmeKey) }))
    .filter((value): value is { application: AdmissionsApplication; programme: ProgrammeCard } => Boolean(value.programme));
  const counts = Object.fromEntries(STAGES.map(stage => [stage, applications.filter(application => application.stage === stage).length])) as Record<AdmissionsApplicationStage, number>;
  const visibleApplications = stageFilter === 'all' ? applications : applications.filter(application => application.stage === stageFilter);
  const pendingEntries = stageFilter === 'all' ? entries.filter(entry => !applicationByKey.has(entry.programme.key)) : [];

  const depositCandidates = compared
    .map(entry => ({ key: entry.programme.key, days: daysUntil(entry.application.depositDeadline, now) }))
    .filter((item): item is { key: string; days: number } => item.days !== null && item.days >= 0)
    .sort((first, second) => first.days - second.days);
  const urgentDepositKey = depositCandidates[0]?.key ?? null;

  const start = async (programme: ProgrammeCard) => {
    setStarting(programme.key); setError('');
    try {
      await onSave({
        programmeKey: programme.key,
        roundId: programme.nextRound?.id ?? null,
        stage: 'preparing',
        appliedOn: null,
        decisionOn: null,
        offerDeadline: null,
        depositDeadline: null,
        tuitionText: programme.details?.tuitionText ?? '',
        scholarshipText: '',
        notes: '',
      });
    } catch { setError(copy.errors.save); } finally { setStarting(''); }
  };

  const exportCsv = () => {
    const csv = buildApplicationsCsv(applications, programmeByKey, locale);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadTextFile(`meteor-applications-${stamp}.csv`, csv, 'text/csv;charset=utf-8');
  };

  if (!entries.length && !applications.length) return <EmptyState title={copy.applications.noShortlist} hint={copy.shortlist.emptyHint} />;

  const dash = copy.common.missing;

  return <div className="space-y-8">
    <section>
      <SectionHeading
        title={copy.applications.title}
        hint={copy.applications.hint}
        actions={applications.length > 0 ? <>
          {stageFilter !== 'all' && <button type="button" onClick={() => setStageFilter('all')} className={buttonClass}>{copy.applications.filterAll}</button>}
          <button type="button" onClick={exportCsv} className={buttonClass}>{copy.applications.exportCsv}</button>
        </> : undefined}
      />
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8" role="group" aria-label={copy.applications.filterByStage}>
        {STAGES.map(stage => {
          const active = stageFilter === stage;
          return <button
            key={stage}
            type="button"
            aria-pressed={active}
            onClick={() => setStageFilter(active ? 'all' : stage)}
            className={`rounded-xl border px-3 py-2 text-left transition-colors ${active ? 'border-violet-300/40 bg-violet-500/15' : counts[stage] ? 'border-white/12 bg-white/[0.04] hover:bg-white/[0.06]' : 'border-white/5 bg-white/[0.01] hover:bg-white/[0.03]'}`}
          >
            <p className="t-footnote text-white/40">{copy.applications.stages[stage]}</p>
            <p className="mt-0.5 t-title-4 text-white">{counts[stage]}</p>
          </button>;
        })}
      </div>
      {error && <p role="alert" className="mt-2 t-footnote text-rose-200">{error}</p>}
      <div className="mt-4 space-y-3">
        {visibleApplications.map(application => {
          const programme = programmeByKey.get(application.programmeKey);
          return programme ? <ApplicationCard key={application.programmeKey} programme={programme} application={application} copy={copy} locale={locale} onSave={onSave} onDelete={onDelete} /> : null;
        })}
        {stageFilter !== 'all' && !visibleApplications.length && <p className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center t-footnote text-white/45">{copy.applications.noFiltered}</p>}
        {pendingEntries.map(entry => (
          <article key={entry.programme.key} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.015] px-4 py-4">
            <div>
              <h3 className="t-title-4 text-white">{programmeName(entry.programme)}</h3>
              <p className="mt-0.5 break-words t-footnote text-white/45">{entry.programme.programme} · {entry.programme.university} · {regionName(entry.programme.region, locale)}</p>
            </div>
            <button type="button" onClick={() => start(entry.programme)} disabled={starting === entry.programme.key} className={buttonClass}>{starting === entry.programme.key ? copy.common.saving : copy.applications.startTracking}</button>
          </article>
        ))}
      </div>
    </section>

    <section>
      <SectionHeading title={copy.applications.offerTitle} hint={copy.applications.offerHint} />
      {!offers.length
        ? <div className="mt-4"><EmptyState title={copy.applications.noOffers} hint={copy.applications.noOffersHint} /></div>
        : <>
          <div className="mt-4 flex flex-wrap gap-2">
            {offers.map(application => {
              const programme = programmeByKey.get(application.programmeKey);
              if (!programme) return null;
              const checked = selectedOffers.includes(application.programmeKey);
              return <label key={application.programmeKey} className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 t-footnote ${checked ? 'border-emerald-300/30 bg-emerald-400/10 text-emerald-100' : 'border-white/12 text-white/60'}`}>
                <input type="checkbox" checked={checked} disabled={!checked && selectedOffers.length >= 4} onChange={() => setSelectedOffers(previous => checked ? previous.filter(key => key !== application.programmeKey) : previous.length < 4 ? [...previous, application.programmeKey] : previous)} className="h-4 w-4 accent-emerald-400" />
                {programme.university} · {programmeName(programme)}
              </label>;
            })}
          </div>
          {compared.length < 2
            ? <p className="mt-3 t-footnote text-white/45">{offers.length < 2 ? copy.applications.needMoreOffers.replace('{count}', String(offers.length)) : copy.applications.selectOffers}</p>
            : <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead><tr className="border-b border-white/10 bg-white/[0.03]">
                  <th scope="col" className="sticky left-0 z-10 w-40 bg-[#08080a] px-4 py-3 t-footnote font-medium text-white/45">{copy.applications.fields.programme}</th>
                  {compared.map(({ programme }) => <th key={programme.key} scope="col" className="min-w-44 px-4 py-3 align-top">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="t-title-4 text-white">{programmeName(programme)}</span>
                      {urgentDepositKey === programme.key && <Badge tone="amber">{copy.applications.earliestDeposit}</Badge>}
                    </div>
                    <p className="mt-1 t-footnote font-normal text-white/45">{programme.university}</p>
                  </th>)}
                </tr></thead>
                <tbody>
                  {([
                    { label: copy.applications.fields.stage, value: ({ application }: typeof compared[number]) => copy.applications.stages[application.stage] },
                    { label: copy.applications.fields.region, value: ({ programme }: typeof compared[number]) => regionName(programme.region, locale) },
                    { label: copy.applications.fields.type, value: ({ programme }: typeof compared[number]) => typeLabel(programme, copy) },
                    { label: copy.applications.fields.round, value: ({ application, programme }: typeof compared[number]) => programme.rounds.find(round => round.id === application.roundId)?.details.roundName ?? copy.common.notSet },
                    { label: copy.applications.fields.tuition, value: ({ application, programme }: typeof compared[number]) => application.tuitionText || programme.details?.tuitionText || dash },
                    { label: copy.applications.fields.scholarship, value: ({ application }: typeof compared[number]) => application.scholarshipText || dash },
                    {
                      label: copy.applications.fields.deposit,
                      value: ({ application }: typeof compared[number]) => application.depositDeadline ? `${application.depositDeadline} · ${countdownText(application.depositDeadline, now, copy)}` : dash,
                      tone: ({ programme }: typeof compared[number]) => urgentDepositKey === programme.key ? 'text-amber-100' : undefined,
                    },
                    {
                      label: copy.applications.fields.decision,
                      value: ({ application }: typeof compared[number]) => application.offerDeadline ? `${application.offerDeadline} · ${countdownText(application.offerDeadline, now, copy)}` : dash,
                    },
                    { label: copy.applications.fields.note, value: ({ application }: typeof compared[number]) => application.notes || dash },
                  ] as const).map(row => <tr key={row.label} className="border-b border-white/5 last:border-0">
                    <th scope="row" className="sticky left-0 z-10 bg-[#08080a] px-4 py-3 t-footnote font-medium text-white/45">{row.label}</th>
                    {compared.map(entry => <td key={entry.programme.key} className={`px-4 py-3 text-sm leading-6 ${('tone' in row && row.tone ? row.tone(entry) : null) ?? 'text-white/75'}`}>{row.value(entry)}</td>)}
                  </tr>)}
                </tbody>
              </table>
            </div>}
        </>}
    </section>
  </div>;
}