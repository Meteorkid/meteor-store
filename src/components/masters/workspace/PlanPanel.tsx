'use client';

import { useMemo, useState } from 'react';
import type { AdmissionsPlanTask, AdmissionsPlanTaskKind, AdmissionsPlanTaskStatus } from '@/lib/admissions/workspace-types';
import { planTaskTitle } from '@/lib/admissions/plan';
import type { ShortlistEntry } from './ShortlistPanel';
import { Badge, EmptyState, Field, SectionHeading, buttonClass, dangerButtonClass, daysUntil, inputClass, isOverdue, primaryButtonClass, programmeName } from './ui';
import type { WorkspaceCopy } from './text';

interface Props {
  entries: ShortlistEntry[];
  tasks: AdmissionsPlanTask[];
  copy: WorkspaceCopy;
  locale: 'zh' | 'en';
  now: Date;
  onGenerate: () => Promise<number>;
  onSaveTask: (task: Omit<AdmissionsPlanTask, 'createdAt' | 'updatedAt' | 'id'> & { id?: string }) => Promise<void>;
  onDeleteTask: (id: string) => Promise<void>;
}

const COLUMNS: AdmissionsPlanTaskStatus[] = ['todo', 'doing', 'done'];

function statusTone(status: AdmissionsPlanTaskStatus) {
  return status === 'done' ? 'emerald' : status === 'doing' ? 'violet' : 'neutral';
}

export default function PlanPanel({ entries, tasks, copy, locale, now, onGenerate, onSaveTask, onDeleteTask }: Props) {
  const [generating, setGenerating] = useState(false);
  const [generateMessage, setGenerateMessage] = useState('');
  const [programmeFilter, setProgrammeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'' | AdmissionsPlanTaskStatus>('');
  const [dueFilter, setDueFilter] = useState<'all' | 'overdue' | 'week' | 'noDue'>('all');
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [draft, setDraft] = useState({ title: '', programmeKey: '', dueOn: '', taskKind: 'other' as AdmissionsPlanTaskKind });

  const programmeByKey = useMemo(() => new Map(entries.map(entry => [entry.programme.key, entry.programme])), [entries]);
  const openTasks = tasks.filter(task => task.status !== 'done');
  const overdue = openTasks.filter(task => isOverdue(task.dueOn, now));
  const thisWeek = openTasks.filter(task => {
    const days = daysUntil(task.dueOn, now);
    return days !== null && days >= 0 && days <= 7;
  });
  const matchesDue = (task: AdmissionsPlanTask) => {
    if (dueFilter === 'all') return true;
    if (dueFilter === 'noDue') return !task.dueOn;
    if (task.status === 'done') return false;
    const days = daysUntil(task.dueOn, now);
    if (dueFilter === 'overdue') return days !== null && days < 0;
    return days !== null && days >= 0 && days <= 7;
  };
  const dueRank = (task: AdmissionsPlanTask) => task.dueOn ? Date.parse(`${task.dueOn}T00:00:00Z`) : Number.POSITIVE_INFINITY;
  const filtered = tasks
    .filter(task => (!programmeFilter || task.programmeKey === programmeFilter)
      && (!statusFilter || task.status === statusFilter)
      && matchesDue(task))
    .sort((first, second) => dueRank(first) - dueRank(second) || first.title.localeCompare(second.title));
  const doneCount = tasks.length - openTasks.length;
  const progressPercent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  const generate = async () => {
    setGenerating(true);
    setGenerateMessage('');
    setError('');
    try {
      const created = await onGenerate();
      setGenerateMessage(created > 0
        ? copy.plan.generated.replace('{count}', String(created))
        : copy.plan.generatedNone);
    } catch {
      setError(copy.errors.save);
    } finally {
      setGenerating(false);
    }
  };

  const saveStatus = async (task: AdmissionsPlanTask, status: AdmissionsPlanTaskStatus) => {
    setBusyId(task.id);
    setError('');
    try {
      await onSaveTask({
        id: task.id,
        programmeKey: task.programmeKey,
        taskKey: task.taskKey,
        title: task.title,
        dueOn: task.dueOn,
        status,
        taskKind: task.taskKind,
      });
    } catch {
      setError(copy.errors.save);
    } finally {
      setBusyId('');
    }
  };

  const remove = async (task: AdmissionsPlanTask) => {
    if (!window.confirm(copy.plan.deleteConfirm)) return;
    setBusyId(task.id);
    try {
      await onDeleteTask(task.id);
    } catch {
      setError(copy.errors.save);
    } finally {
      setBusyId('');
    }
  };

  const addTask = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.title.trim()) return;
    setBusyId('new');
    setError('');
    try {
      await onSaveTask({
        programmeKey: draft.programmeKey || null,
        taskKey: `custom-${Date.now()}`,
        title: draft.title.trim(),
        dueOn: draft.dueOn || null,
        status: 'todo',
        taskKind: draft.taskKind,
      });
      setDraft({ title: '', programmeKey: '', dueOn: '', taskKind: 'other' });
    } catch {
      setError(copy.errors.save);
    } finally {
      setBusyId('');
    }
  };

  if (!entries.length) {
    return <EmptyState title={copy.plan.noShortlist} hint={copy.shortlist.emptyHint} />;
  }

  return <div className="space-y-8">
    <section>
      <SectionHeading
        title={copy.plan.title}
        hint={copy.plan.hint}
        actions={<>
          <button type="button" onClick={generate} disabled={generating} className={primaryButtonClass}>{generating ? copy.common.saving : copy.plan.generate}</button>
        </>}
      />
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <button type="button" aria-pressed={dueFilter === 'all'} onClick={() => setDueFilter('all')} className={`rounded-xl border px-4 py-3 text-left transition-colors ${dueFilter === 'all' ? 'border-white/25 bg-white/[0.05]' : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.04]'}`}><p className="t-footnote text-white/45">{copy.plan.todo} + {copy.plan.doing}</p><p className="mt-1 t-title-3 text-white">{openTasks.length}</p></button>
        <button type="button" aria-pressed={dueFilter === 'overdue'} onClick={() => setDueFilter(dueFilter === 'overdue' ? 'all' : 'overdue')} className={`rounded-xl border px-4 py-3 text-left transition-colors ${dueFilter === 'overdue' ? 'border-amber-300/40 bg-amber-400/[0.09]' : 'border-amber-300/15 bg-amber-400/[0.04] hover:bg-amber-400/[0.07]'}`}><p className="t-footnote text-amber-100/60">{copy.plan.overdue}</p><p className="mt-1 t-title-3 text-amber-100">{overdue.length}</p></button>
        <button type="button" aria-pressed={dueFilter === 'week'} onClick={() => setDueFilter(dueFilter === 'week' ? 'all' : 'week')} className={`rounded-xl border px-4 py-3 text-left transition-colors ${dueFilter === 'week' ? 'border-violet-300/40 bg-violet-400/[0.1]' : 'border-violet-300/15 bg-violet-400/[0.04] hover:bg-violet-400/[0.07]'}`}><p className="t-footnote text-violet-100/60">{copy.plan.thisWeek}</p><p className="mt-1 t-title-3 text-violet-100">{thisWeek.length}</p></button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <div className="h-1.5 min-w-40 flex-1 overflow-hidden rounded-full bg-white/[0.06]" aria-hidden="true"><div className="h-full rounded-full bg-emerald-400/60" style={{ width: `${progressPercent}%` }} /></div>
        <span className="t-footnote tabular-nums text-white/45">{copy.plan.progress.replace('{done}', String(doneCount)).replace('{total}', String(tasks.length))}</span>
      </div>
      {generateMessage && <p role="status" className="mt-2 t-footnote text-emerald-200">{generateMessage}</p>}
      {error && <p role="alert" className="mt-2 t-footnote text-rose-200">{error}</p>}
    </section>

    <section>
      <div className="flex flex-col gap-2 border-b border-white/10 pb-3 sm:flex-row sm:items-end sm:justify-end">
        <div className="flex flex-wrap gap-2 sm:justify-end">
          <select value={programmeFilter} onChange={event => setProgrammeFilter(event.target.value)} className={`${inputClass} min-h-9 text-xs sm:w-52`}>
            <option value="">{copy.plan.allProgrammes}</option>
            {entries.map(entry => <option key={entry.programme.key} value={entry.programme.key}>{programmeName(entry.programme)}</option>)}
          </select>
          <select value={statusFilter} onChange={event => setStatusFilter(event.target.value as '' | AdmissionsPlanTaskStatus)} className={`${inputClass} min-h-9 text-xs sm:w-36`} aria-label={copy.plan.filterStatus}>
            <option value="">{copy.plan.filterStatus}</option>
            {COLUMNS.map(status => <option key={status} value={status}>{copy.plan[status]}</option>)}
          </select>
          <select value={dueFilter} onChange={event => setDueFilter(event.target.value as typeof dueFilter)} className={`${inputClass} min-h-9 text-xs sm:w-36`} aria-label={copy.plan.dueFilterLabel}>
            <option value="all">{copy.plan.dueFilter.all}</option>
            <option value="overdue">{copy.plan.dueFilter.overdue}</option>
            <option value="week">{copy.plan.dueFilter.week}</option>
            <option value="noDue">{copy.plan.dueFilter.noDue}</option>
          </select>
        </div>
      </div>
      {!filtered.length
        ? tasks.length > 0
          ? <p className="mt-4 rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center t-footnote text-white/45">{copy.plan.noFiltered}</p>
          : <div className="mt-4"><EmptyState title={copy.plan.noTasks} hint={copy.plan.noTasksHint} action={<button type="button" onClick={generate} disabled={generating} className={buttonClass}>{copy.plan.generate}</button>} /></div>
        : <div className="mt-4 grid gap-3 md:grid-cols-3">
          {COLUMNS.map(status => {
            const column = filtered.filter(task => task.status === status);
            return <div key={status} className="rounded-2xl border border-white/10 bg-white/[0.015] p-3">
              <div className="flex items-center justify-between px-1"><h4 className="t-footnote font-semibold text-white/65">{copy.plan[status]}</h4><Badge tone={statusTone(status)}>{column.length}</Badge></div>
              <div className="mt-3 space-y-2">
                {column.map(task => {
                  const programme = task.programmeKey ? programmeByKey.get(task.programmeKey) : null;
                  const dueDays = daysUntil(task.dueOn, now);
                  const late = task.status !== 'done' && isOverdue(task.dueOn, now);
                  return <article key={task.id} className={`rounded-xl border p-3 ${late ? 'border-amber-300/20 bg-amber-400/[0.04]' : 'border-white/10 bg-black/25'}`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm leading-5 ${task.status === 'done' ? 'text-white/45 line-through' : 'text-white/85'}`}>{planTaskTitle(task.taskKey, task.title, locale)}</p>
                      <button type="button" onClick={() => remove(task)} disabled={busyId === task.id} className={dangerButtonClass} aria-label={copy.common.delete}>×</button>
                    </div>
                    {programme && <p className="mt-1.5 t-footnote text-white/40">{programme.university} · {programmeName(programme)}</p>}
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <Badge tone={late ? 'amber' : 'neutral'}>{task.dueOn ? `${copy.plan.due} ${task.dueOn}` : copy.plan.noDue}</Badge>
                      {task.dueOn && task.status !== 'done' && <span className={`t-footnote ${late ? 'text-amber-200' : 'text-white/40'}`}>{late ? copy.plan.overdue : dueDays === 0 ? copy.plan.dueToday : `${dueDays}${copy.common.days}`}</span>}
                      <span className="t-footnote text-white/30">{copy.plan.taskKinds[task.taskKind]}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <select value={task.status} disabled={busyId === task.id} onChange={event => saveStatus(task, event.target.value as AdmissionsPlanTaskStatus)} className={`${inputClass} min-h-8 w-auto text-xs`}>
                        {COLUMNS.map(value => <option key={value} value={value}>{copy.plan[value]}</option>)}
                      </select>
                    </div>
                  </article>;
                })}
                {!column.length && <p className="px-1 py-4 t-footnote text-white/30">{copy.common.noData}</p>}
              </div>
            </div>;
          })}
        </div>}
    </section>

    <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
      <h3 className="t-title-4 text-white">{copy.plan.addTask}</h3>
      <form onSubmit={addTask} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_14rem_10rem_9rem_auto]">
        <Field label={copy.plan.taskTitle}><input value={draft.title} onChange={event => setDraft(previous => ({ ...previous, title: event.target.value }))} maxLength={200} className={inputClass} /></Field>
        <Field label={copy.plan.taskProgramme}>
          <select value={draft.programmeKey} onChange={event => setDraft(previous => ({ ...previous, programmeKey: event.target.value }))} className={inputClass}>
            <option value="">{copy.plan.allProgrammes}</option>
            {entries.map(entry => <option key={entry.programme.key} value={entry.programme.key}>{programmeName(entry.programme)}</option>)}
          </select>
        </Field>
        <Field label={copy.plan.taskDue}><input type="date" value={draft.dueOn} onChange={event => setDraft(previous => ({ ...previous, dueOn: event.target.value }))} className={inputClass} /></Field>
        <Field label={copy.plan.taskKind}>
          <select value={draft.taskKind} onChange={event => setDraft(previous => ({ ...previous, taskKind: event.target.value as AdmissionsPlanTaskKind }))} className={inputClass}>
            {Object.entries(copy.plan.taskKinds).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </Field>
        <div className="flex items-end"><button type="submit" disabled={busyId === 'new' || !draft.title.trim()} className={primaryButtonClass}>{copy.common.add}</button></div>
      </form>
    </section>
  </div>;
}
