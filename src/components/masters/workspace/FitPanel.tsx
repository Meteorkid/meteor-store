'use client';

import { useState } from 'react';
import type { AdmissionsProfile } from '@/lib/admissions/workspace-types';
import { evaluateFit, fitAdviceKey, fitStatusLabel, summarizeFitGaps, type FitAdviceKey, type FitCheckKey, type FitResult, type FitStatus } from '@/lib/admissions/fit';
import type { ShortlistEntry } from './ShortlistPanel';
import { Badge, EmptyState, Field, SectionHeading, buttonClass, inputClass, nextDeadlineLabel, primaryButtonClass, programmeName } from './ui';
import { shouldShowRequirementText, workspaceDeadlineKindLabel, type WorkspaceCopy } from './text';

interface Props {
  profile: AdmissionsProfile | null;
  entries: ShortlistEntry[];
  catalogueCount: number;
  verifiedTotal: number;
  now: Date;
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  onSave: (profile: AdmissionsProfile) => Promise<void>;
  onGoShortlist: () => void;
}

type FormState = {
  degreeLevel: AdmissionsProfile['degreeLevel'];
  institution: string;
  degreeField: string;
  gpa: string;
  gpaScale: string;
  englishTest: AdmissionsProfile['englishTest'];
  englishScore: string;
  englishValidUntil: string;
  completedCoursework: string;
  researchInterests: string;
  publications: string;
  workExperience: string;
  budgetCny: string;
  targetIntake: string;
  careerGoal: string;
};

type Filter = 'all' | 'gap' | 'unknown' | 'meets';

const EMPTY_FORM: FormState = {
  degreeLevel: '', institution: '', degreeField: '', gpa: '', gpaScale: '', englishTest: '', englishScore: '',
  englishValidUntil: '', completedCoursework: '', researchInterests: '', publications: '', workExperience: '',
  budgetCny: '', targetIntake: '', careerGoal: '',
};

function toForm(profile: AdmissionsProfile | null): FormState {
  if (!profile) return EMPTY_FORM;
  return {
    degreeLevel: profile.degreeLevel,
    institution: profile.institution,
    degreeField: profile.degreeField,
    gpa: profile.gpa === null ? '' : String(profile.gpa),
    gpaScale: profile.gpaScale === null ? '' : String(profile.gpaScale),
    englishTest: profile.englishTest,
    englishScore: profile.englishScore === null ? '' : String(profile.englishScore),
    englishValidUntil: profile.englishValidUntil ?? '',
    completedCoursework: profile.completedCoursework,
    researchInterests: profile.researchInterests,
    publications: profile.publications,
    workExperience: profile.workExperience,
    budgetCny: profile.budgetCny === null ? '' : String(profile.budgetCny),
    targetIntake: profile.targetIntake,
    careerGoal: profile.careerGoal,
  };
}

function toProfile(form: FormState): AdmissionsProfile {
  const numberOrNull = (value: string) => value.trim() === '' ? null : Number(value);
  const scale = form.gpaScale === '4' ? 4 : form.gpaScale === '5' ? 5 : form.gpaScale === '7' ? 7 : form.gpaScale === '100' ? 100 : null;
  return {
    degreeLevel: form.degreeLevel,
    institution: form.institution.trim(),
    degreeField: form.degreeField.trim(),
    gpa: numberOrNull(form.gpa),
    gpaScale: scale,
    englishTest: form.englishTest,
    englishScore: numberOrNull(form.englishScore),
    englishValidUntil: form.englishValidUntil || null,
    completedCoursework: form.completedCoursework.trim(),
    researchInterests: form.researchInterests.trim(),
    publications: form.publications.trim(),
    workExperience: form.workExperience.trim(),
    budgetCny: numberOrNull(form.budgetCny),
    targetIntake: form.targetIntake.trim(),
    careerGoal: form.careerGoal.trim(),
  };
}

function statusTone(status: FitStatus) {
  return status === 'meets' ? 'emerald' : status === 'gap' ? 'amber' : 'neutral';
}

function CheckRow({ check, copy, locale }: { check: FitResult['checks'][number]; copy: WorkspaceCopy; locale: 'zh' | 'en' }) {
  const tone = statusTone(check.status);
  const note = check.note ? copy.fit.notes[check.note as keyof typeof copy.fit.notes] : '';
  return <li className="border-t border-white/5 py-2.5 first:border-0">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-sm text-white/80">{copy.fit.checks[check.key]}</span>
      <Badge tone={tone}>{copy.fit.status[check.status]}</Badge>
    </div>
    <div className="mt-1 grid gap-1 t-footnote leading-5 text-white/50 sm:grid-cols-2">
      {check.actual && <p><span className="text-white/35">{copy.fit.actual}: </span>{check.actual}</p>}
      {check.required && (shouldShowRequirementText(check.required, locale)
        ? <p><span className="text-white/35">{copy.fit.required}: </span>{check.required}</p>
        : <p className="text-violet-200/65">{copy.fit.requirementInChinese}</p>)}
    </div>
    {note && <p className="mt-1 t-footnote text-amber-100/75">{note}</p>}
    {(() => {
      const adviceKey = fitAdviceKey(check);
      return adviceKey ? <p className="mt-1 t-footnote leading-5 text-violet-100/70">{copy.fit.adviceTitle}: {copy.fit.advice[adviceKey]}</p> : null;
    })()}
  </li>;
}

function FitCard({ programme, fit, copy, locale, now }: {
  programme: ShortlistEntry['programme'];
  fit: FitResult;
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  now: Date;
}) {
  const tone = statusTone(fit.status);
  const unknownChecks = fit.checks.filter(check => check.status === 'unknown').length;
  return <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0">
        <h3 className="t-title-4 text-white">{programmeName(programme)}</h3>
        <p className="mt-0.5 break-words t-footnote text-white/45">{programme.university} · {programme.programme}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Badge tone={tone}>{fitStatusLabel(fit.status, locale)}</Badge>
        <Badge tone="violet">{programme.studyType === 'research' ? copy.shortlist.typeResearch : copy.shortlist.typeTaught}</Badge>
        {programme.details && <Badge tone="neutral">{copy.fit.verifiedCount}</Badge>}
      </div>
    </div>

    {programme.nextRound && <p className="mt-2 t-footnote text-white/45">{workspaceDeadlineKindLabel(copy, programme.nextRound.details.eventType)}: <span className="text-white/70">{nextDeadlineLabel(programme.nextRound, now, locale)}</span></p>}

    {!programme.details
      ? <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5">
        <p className="t-footnote text-white/50">{copy.fit.noRequirements}</p>
        {programme.nextRound && <a href={programme.nextRound.details.officialUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex t-footnote text-violet-200 underline underline-offset-4">{copy.fit.requirementsSource} ↗</a>}
      </div>
      : <>
        <div className="mt-3 flex flex-wrap gap-1.5" aria-label={copy.fit.fitTitle}>
          {fit.checks.map(check => <span key={`${programme.key}:${check.key}:chip`} className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 t-footnote ${
            check.status === 'meets' ? 'border-emerald-300/20 bg-emerald-400/10 text-emerald-100'
              : check.status === 'gap' ? 'border-amber-300/20 bg-amber-400/10 text-amber-100'
                : 'border-white/10 bg-white/[0.03] text-white/55'
          }`}>
            {copy.fit.checks[check.key]}
            <span aria-hidden="true">{check.status === 'meets' ? '✓' : check.status === 'gap' ? '!' : '?'}</span>
          </span>)}
        </div>
        <details className="mt-2 rounded-xl border border-white/8 bg-black/10 px-3" open={fit.status !== 'meets'}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-2.5 t-footnote text-white/65">
            <span>{copy.fit.fitTitle}</span>
            <span className="text-white/35">{fit.knownMeets}/{fit.knownTotal} · {unknownChecks} {copy.fit.status.unknown}</span>
          </summary>
          <ul>{fit.checks.map(check => <CheckRow key={`${programme.key}:${check.key}`} check={check} copy={copy} locale={locale} />)}</ul>
        </details>
        {fit.status === 'meets' && unknownChecks > 0 && <p className="mt-2 t-footnote text-amber-100/75">{copy.fit.manualPending.replace('{count}', String(unknownChecks))}</p>}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3">
          <a href={programme.details.requirements.sourceUrl} target="_blank" rel="noreferrer" className="t-footnote text-violet-200 underline underline-offset-4">{copy.fit.requirementsSource} ↗</a>
          <span className="t-footnote text-white/35">{programme.details.requirements.verifiedOn ? `${copy.common.verified}: ${programme.details.requirements.verifiedOn}` : copy.common.unknown}</span>
        </div>
      </>}
  </article>;
}

export default function FitPanel({ profile, entries, catalogueCount, verifiedTotal, now, copy, locale, onSave, onGoShortlist }: Props) {
  const [form, setForm] = useState<FormState>(() => toForm(profile));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm(previous => ({ ...previous, [key]: value }));
    setSaved(false);
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      await onSave(toProfile(form));
      setSaved(true);
    } catch {
      setError(copy.errors.save);
    } finally {
      setSaving(false);
    }
  };

  const results = entries.map(entry => ({ programme: entry.programme, fit: evaluateFit(profile, entry.programme.details, now) }));
  const gapSummaries = summarizeFitGaps(results.map(result => ({ key: result.programme.key, fit: result.fit })));
  const adviceKeyForGap = (checkKey: FitCheckKey, note?: string): FitAdviceKey => {
    if (note === 'english-expired') return 'englishExpired';
    if (checkKey === 'english') return 'english';
    if (checkKey === 'gpa') return 'gpa';
    if (checkKey === 'background') return 'background';
    return 'manual';
  };
  const counts = {
    meets: results.filter(result => result.fit.status === 'meets').length,
    gap: results.filter(result => result.fit.status === 'gap').length,
    unknown: results.filter(result => result.fit.status === 'unknown').length,
  };
  const verifiedCount = entries.filter(entry => entry.programme.details).length;
  const filtered = filter === 'all' ? results : results.filter(result => result.fit.status === filter);
  const filterItems: Array<{ id: Filter; label: string; count: number }> = [
    { id: 'all', label: copy.fit.filter.all, count: results.length },
    { id: 'gap', label: copy.fit.filter.gap, count: counts.gap },
    { id: 'unknown', label: copy.fit.filter.unknown, count: counts.unknown },
    { id: 'meets', label: copy.fit.filter.meets, count: counts.meets },
  ];

  return <div className="space-y-6">
    <SectionHeading title={copy.fit.title} hint={copy.fit.hint} />
    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:items-start">
      <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 lg:sticky lg:top-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="t-title-4 text-white">{copy.fit.profileTitle}</h3>
            <p className="mt-1 t-footnote text-white/45">{copy.fit.profileHint}</p>
          </div>
          <div className="flex items-center gap-2">
            {saved && <span className="t-footnote text-emerald-200">{copy.fit.profileSaved}</span>}
            <button type="submit" disabled={saving} className={primaryButtonClass}>{saving ? copy.common.saving : copy.fit.saveProfile}</button>
          </div>
        </div>

        <div className="mt-5 border-t border-white/8 pt-4">
          <h4 className="t-footnote font-semibold text-white/70">{copy.fit.basicTitle}</h4>
          <p className="mt-0.5 t-footnote text-white/35">{copy.fit.basicHint}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label={copy.fit.fields.degreeLevel}>
              <select value={form.degreeLevel} onChange={event => update('degreeLevel', event.target.value as FormState['degreeLevel'])} className={inputClass}>
                <option value="">{copy.common.notSet}</option>
                <option value="bachelor">{copy.fit.degreeLevels.bachelor}</option>
                <option value="master">{copy.fit.degreeLevels.master}</option>
                <option value="other">{copy.fit.degreeLevels.other}</option>
              </select>
            </Field>
            <Field label={copy.fit.fields.degreeField}><input value={form.degreeField} onChange={event => update('degreeField', event.target.value)} className={inputClass} maxLength={160} /></Field>
            <Field label={copy.fit.fields.institution}><input value={form.institution} onChange={event => update('institution', event.target.value)} className={inputClass} maxLength={160} /></Field>
            <Field label={copy.fit.fields.gpa}>
              <div className="grid grid-cols-[1fr_6rem] gap-2">
                <input type="number" step="0.01" min="0" max="100" value={form.gpa} onChange={event => update('gpa', event.target.value)} className={inputClass} />
                <select value={form.gpaScale} onChange={event => update('gpaScale', event.target.value)} className={inputClass} aria-label={copy.fit.fields.gpaScale}>
                  <option value="">{copy.fit.fields.gpaScale}</option>
                  <option value="4">4.0</option>
                  <option value="5">5.0</option>
                  <option value="7">7.0</option>
                  <option value="100">100</option>
                </select>
              </div>
            </Field>
            <Field label={copy.fit.fields.englishTest}>
              <select value={form.englishTest} onChange={event => update('englishTest', event.target.value as FormState['englishTest'])} className={inputClass}>
                <option value="">{copy.common.notSet}</option>
                <option value="ielts">IELTS</option>
                <option value="toefl">TOEFL</option>
                <option value="pte">PTE</option>
                <option value="duolingo">Duolingo</option>
                <option value="none">{copy.fit.englishTests.none}</option>
              </select>
            </Field>
            <Field label={copy.fit.fields.englishScore}>
              <div className="grid grid-cols-[1fr_9.5rem] gap-2">
                <input type="number" step="0.5" min="0" max="200" value={form.englishScore} onChange={event => update('englishScore', event.target.value)} className={inputClass} />
                <input type="date" aria-label={copy.fit.fields.englishValidUntil} value={form.englishValidUntil} onChange={event => update('englishValidUntil', event.target.value)} className={inputClass} />
              </div>
            </Field>
          </div>
        </div>

        <details className="mt-5 border-t border-white/8 pt-4">
          <summary className="cursor-pointer list-none t-footnote font-semibold text-white/65">
            <span className="text-violet-200">+</span> {copy.fit.advancedTitle}
            <span className="mt-0.5 block font-normal text-white/35">{copy.fit.advancedHint}</span>
          </summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label={copy.fit.fields.completedCoursework}>
              <textarea value={form.completedCoursework} onChange={event => update('completedCoursework', event.target.value)} rows={3} maxLength={2000} className={`${inputClass} py-2`} />
            </Field>
            <Field label={copy.fit.fields.researchInterests}>
              <textarea value={form.researchInterests} onChange={event => update('researchInterests', event.target.value)} rows={3} maxLength={2000} className={`${inputClass} py-2`} />
            </Field>
            <Field label={copy.fit.fields.publications}>
              <textarea value={form.publications} onChange={event => update('publications', event.target.value)} rows={3} maxLength={2000} className={`${inputClass} py-2`} />
            </Field>
            <Field label={copy.fit.fields.workExperience}>
              <textarea value={form.workExperience} onChange={event => update('workExperience', event.target.value)} rows={3} maxLength={2000} className={`${inputClass} py-2`} />
            </Field>
            <Field label={copy.fit.fields.budgetCny}>
              <input type="number" min="0" max="10000000" value={form.budgetCny} onChange={event => update('budgetCny', event.target.value)} className={inputClass} />
            </Field>
            <Field label={copy.fit.fields.targetIntake}><input value={form.targetIntake} onChange={event => update('targetIntake', event.target.value)} className={inputClass} maxLength={100} /></Field>
            <div className="sm:col-span-2">
              <Field label={copy.fit.fields.careerGoal}>
                <textarea value={form.careerGoal} onChange={event => update('careerGoal', event.target.value)} rows={2} maxLength={1000} className={`${inputClass} py-2`} />
              </Field>
            </div>
          </div>
        </details>
        {error && <p role="alert" className="mt-3 t-footnote text-rose-200">{error}</p>}
      </form>

      <section className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 className="t-title-3 text-white">{copy.fit.fitTitle}</h3>
            <p className="mt-1 t-footnote text-white/45">{copy.fit.coverage.replace('{verified}', String(verifiedCount)).replace('{total}', String(entries.length))}</p>
            <p className="mt-0.5 t-footnote text-white/30">{copy.fit.catalogueCoverage.replace('{verified}', String(verifiedTotal)).replace('{total}', String(catalogueCount))}</p>
          </div>
          <span className="t-footnote text-white/35">{copy.fit.overview.total.replace('{count}', String(entries.length))}</span>
        </div>

        {!entries.length
          ? <EmptyState title={copy.fit.noShortlist} hint={copy.shortlist.emptyHint} action={<button type="button" onClick={onGoShortlist} className={buttonClass}>{copy.nextAction.goShortlist}</button>} />
          : <>
            {profile && gapSummaries.length > 0 && <div className="mt-3 rounded-2xl border border-amber-300/20 bg-amber-400/[0.04] p-3.5 sm:p-4">
              <h4 className="t-title-4 text-amber-50">{copy.fit.gapSummaryTitle}</h4>
              <p className="mt-1 t-footnote leading-5 text-amber-100/60">{copy.fit.gapSummaryHint}</p>
              <ul className="mt-3 space-y-2.5">
                {gapSummaries.slice(0, 3).map(item => <li key={item.key} className="border-t border-amber-200/10 pt-2.5 first:border-0 first:pt-0">
                  <p className="text-sm text-amber-50/90">{copy.fit.gapSummaryItem.replace('{count}', String(item.count)).replace('{required}', item.required)}</p>
                  <p className="mt-0.5 t-footnote leading-5 text-amber-100/65">{copy.fit.advice[adviceKeyForGap(item.checkKey, item.note)]}</p>
                </li>)}
              </ul>
            </div>}

            <div className="mt-3 grid grid-cols-3 gap-2" aria-label={copy.fit.fitTitle}>
              {[
                { key: 'meets', label: copy.fit.overview.meets, count: counts.meets, tone: 'text-emerald-100 border-emerald-300/20 bg-emerald-400/[0.06]' },
                { key: 'gap', label: copy.fit.overview.gap, count: counts.gap, tone: 'text-amber-100 border-amber-300/20 bg-amber-400/[0.06]' },
                { key: 'unknown', label: copy.fit.overview.unknown, count: counts.unknown, tone: 'text-white/70 border-white/10 bg-white/[0.03]' },
              ].map(item => <div key={item.key} className={`rounded-xl border px-3 py-2 ${item.tone}`}>
                <p className="t-title-4 tabular-nums">{item.count}</p>
                <p className="mt-0.5 t-footnote opacity-75">{item.label}</p>
              </div>)}
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={copy.fit.filter.all}>
              {filterItems.map(item => <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={`inline-flex min-h-8 items-center gap-1 rounded-full border px-2.5 t-footnote transition-colors ${
                  filter === item.id ? 'border-violet-300/35 bg-violet-500/15 text-violet-50' : 'border-white/10 text-white/50 hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
                <span className="tabular-nums opacity-60">{item.count}</span>
              </button>)}
            </div>

            <div className="mt-3 grid gap-3">
              {filtered.length
                ? filtered.map(({ programme, fit }) => <FitCard key={programme.key} programme={programme} fit={fit} copy={copy} locale={locale} now={now} />)
                : <p className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center t-footnote text-white/45">{copy.fit.noFiltered}</p>}
            </div>
          </>}
      </section>
    </div>
  </div>;
}
