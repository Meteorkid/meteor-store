'use client';

import { useState } from 'react';
import type { AdmissionsProfile } from '@/lib/admissions/workspace-types';
import { evaluateFit, fitStatusLabel } from '@/lib/admissions/fit';
import type { ShortlistEntry } from './ShortlistPanel';
import { Badge, EmptyState, Field, SectionHeading, buttonClass, inputClass, primaryButtonClass, programmeName } from './ui';
import type { WorkspaceCopy } from './text';

interface Props {
  profile: AdmissionsProfile | null;
  entries: ShortlistEntry[];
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

function CheckRow({ check, copy }: { check: ReturnType<typeof evaluateFit>['checks'][number]; copy: WorkspaceCopy }) {
  const tone = check.status === 'meets' ? 'emerald' : check.status === 'gap' ? 'amber' : 'neutral';
  const note = check.note ? copy.fit.notes[check.note as keyof typeof copy.fit.notes] : '';
  return <li className="border-t border-white/5 py-3 first:border-0">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-sm text-white/80">{copy.fit.checks[check.key]}</span>
      <Badge tone={tone}>{copy.fit.status[check.status]}</Badge>
    </div>
    <div className="mt-1.5 grid gap-1 t-footnote leading-5 text-white/50 sm:grid-cols-2">
      {check.actual && <p><span className="text-white/35">{copy.fit.actual}: </span>{check.actual}</p>}
      {check.required && <p><span className="text-white/35">{copy.fit.required}: </span>{check.required}</p>}
    </div>
    {note && <p className="mt-1 t-footnote text-amber-100/75">{note}</p>}
  </li>;
}

export default function FitPanel({ profile, entries, now, copy, locale, onSave, onGoShortlist }: Props) {
  const [form, setForm] = useState<FormState>(() => toForm(profile));
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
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

  return <div className="space-y-8">
    <section>
      <SectionHeading title={copy.fit.title} hint={copy.fit.hint} />
      <form onSubmit={submit} className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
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
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label={copy.fit.fields.degreeLevel}>
            <select value={form.degreeLevel} onChange={event => update('degreeLevel', event.target.value as FormState['degreeLevel'])} className={inputClass}>
              <option value="">{copy.common.notSet}</option>
              <option value="bachelor">{copy.fit.degreeLevels.bachelor}</option>
              <option value="master">{copy.fit.degreeLevels.master}</option>
              <option value="other">{copy.fit.degreeLevels.other}</option>
            </select>
          </Field>
          <Field label={copy.fit.fields.institution}><input value={form.institution} onChange={event => update('institution', event.target.value)} className={inputClass} maxLength={160} /></Field>
          <Field label={copy.fit.fields.degreeField}><input value={form.degreeField} onChange={event => update('degreeField', event.target.value)} className={inputClass} maxLength={160} /></Field>
          <Field label={copy.fit.fields.gpa}>
            <div className="grid grid-cols-[1fr_6rem] gap-2">
              <input type="number" step="0.01" min="0" max="100" value={form.gpa} onChange={event => update('gpa', event.target.value)} className={inputClass} />
              <select value={form.gpaScale} onChange={event => update('gpaScale', event.target.value)} className={inputClass}>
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
          <Field label={copy.fit.fields.careerGoal}>
            <textarea value={form.careerGoal} onChange={event => update('careerGoal', event.target.value)} rows={3} maxLength={1000} className={`${inputClass} py-2`} />
          </Field>
        </div>
        {error && <p role="alert" className="mt-3 t-footnote text-rose-200">{error}</p>}
      </form>
    </section>

    <section>
      <SectionHeading title={copy.fit.fitTitle} hint={copy.fit.disclaimer} />
      {!entries.length
        ? <EmptyState title={copy.fit.noShortlist} hint={copy.shortlist.emptyHint} action={<button type="button" onClick={onGoShortlist} className={buttonClass}>{copy.nextAction.goShortlist}</button>} />
        : <div className="mt-4 grid gap-3 lg:grid-cols-2">
          {entries.map(({ programme }) => {
            const fit = evaluateFit(profile, programme.details, now);
            const tone = fit.status === 'meets' ? 'emerald' : fit.status === 'gap' ? 'amber' : 'neutral';
            return <article key={programme.key} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="t-title-4 text-white">{programmeName(programme)}</h3>
                  <p className="mt-0.5 break-words t-footnote text-white/45">{programme.programme} · {programme.university}</p>
                </div>
                <Badge tone={tone}>{fitStatusLabel(fit.status, locale)}</Badge>
              </div>
              {!programme.details
                ? <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5">
                  <p className="t-footnote text-white/50">{copy.fit.noRequirements}</p>
                  {programme.nextRound && <a href={programme.nextRound.details.officialUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex t-footnote text-violet-200 underline underline-offset-4">{copy.fit.requirementsSource} ↗</a>}
                </div>
                : <>
                  {fit.checks.length > 0 && <ul className="mt-3">{fit.checks.map(check => <CheckRow key={`${programme.key}:${check.key}`} check={check} copy={copy} />)}</ul>}
                  {fit.status === 'meets' && fit.checks.some(check => check.status === 'unknown') && <p className="mt-2 t-footnote text-amber-100/75">{copy.fit.manualPending.replace('{count}', String(fit.checks.filter(check => check.status === 'unknown').length))}</p>}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3">
                    <a href={programme.details.requirements.sourceUrl} target="_blank" rel="noreferrer" className="t-footnote text-violet-200 underline underline-offset-4">{copy.fit.requirementsSource} ↗</a>
                    <span className="t-footnote text-white/35">{programme.details.requirements.verifiedOn ? `${copy.common.verified}: ${programme.details.requirements.verifiedOn}` : copy.common.unknown}</span>
                  </div>
                </>}
            </article>;
          })}
        </div>}
    </section>
  </div>;
}
