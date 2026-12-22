'use client';

import { useMemo, useState } from 'react';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { admissionsConfig } from '@/lib/admissions/config';
import { buildLoginHref } from '@/lib/login-return';
import type { ProgrammeCard } from '@/lib/admissions/programme';
import type {
  AdmissionsApplication,
  AdmissionsPlanTask,
  AdmissionsProfile,
  AdmissionsSupervisor,
  AdmissionsSupervisorContactStatus,
  AdmissionsWorkspace,
} from '@/lib/admissions/workspace-types';
import { getMastersRoundState } from '@/lib/masters/dates';
import { buildWorkspaceBackup } from '@/lib/admissions/export';
import { downloadTextFile } from './clipboard';
import ShortlistPanel, { type ShortlistEntry } from './ShortlistPanel';
import FitPanel from './FitPanel';
import PlanPanel from './PlanPanel';
import SupervisorPanel from './SupervisorPanel';
import ApplicationsPanel from './ApplicationsPanel';
import { Badge, daysUntil, nextDeadlineLabel, primaryButtonClass } from './ui';
import { workspaceText } from './text';

export type WorkspaceTab = 'shortlist' | 'fit' | 'plan' | 'supervisors' | 'applications';

export interface MastersWorkspaceProps {
  kind: 'masters' | 'phd';
  year: number;
  nowIso: string;
  programmes: ProgrammeCard[];
  supervisors: AdmissionsSupervisor[];
  workspace: AdmissionsWorkspace;
  userId: string | null;
  initialTab?: WorkspaceTab;
  loadFailed?: boolean;
}

const TAB_ORDER: WorkspaceTab[] = ['shortlist', 'fit', 'plan', 'supervisors', 'applications'];

function isTab(value: string | undefined): value is WorkspaceTab {
  return Boolean(value && TAB_ORDER.includes(value as WorkspaceTab));
}

export default function MastersWorkspace({
  kind, year, nowIso, programmes, supervisors, workspace: initialWorkspace, userId, initialTab = 'shortlist', loadFailed = false,
}: MastersWorkspaceProps) {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const copy = workspaceText[locale];
  const config = admissionsConfig[kind];
  const router = useRouter();
  const pathname = usePathname();
  const now = new Date(nowIso);
  const [workspace, setWorkspace] = useState(initialWorkspace);
  const [tab, setTab] = useState<WorkspaceTab>(isTab(initialTab) ? initialTab : 'shortlist');
  const [selectedCompare, setSelectedCompare] = useState<string[]>(() => initialWorkspace.shortlist.slice(0, 4).map(item => item.programmeKey));
  const [error, setError] = useState('');

  const programmeByKey = useMemo(() => new Map(programmes.map(programme => [programme.key, programme])), [programmes]);
  const entries = useMemo<ShortlistEntry[]>(() => workspace.shortlist
    .map(item => ({ item, programme: programmeByKey.get(item.programmeKey) }))
    .filter((entry): entry is ShortlistEntry => Boolean(entry.programme)),
  [workspace.shortlist, programmeByKey]);
  const openTasks = workspace.tasks.filter(task => task.status !== 'done');
  const nextRound = entries
    .map(entry => entry.programme.nextRound)
    .filter((round): round is NonNullable<typeof round> => Boolean(round))
    .sort((first, second) => {
      const firstDays = getMastersRoundState(first, now).daysLeft ?? Number.POSITIVE_INFINITY;
      const secondDays = getMastersRoundState(second, now).daysLeft ?? Number.POSITIVE_INFINITY;
      return firstDays - secondDays;
    })[0] ?? null;
  const nextDays = nextRound ? getMastersRoundState(nextRound, now).daysLeft : null;

  const mutate = async (action: Record<string, unknown>): Promise<AdmissionsWorkspace> => {
    if (!userId) throw new Error('Not signed in');
    const response = await fetch(`/api/admissions/${kind}/workspace`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Admissions-User': userId },
      body: JSON.stringify(action),
    });
    if (!response.ok) throw new Error('Workspace action failed');
    const data = await response.json() as { userId?: string; workspace?: AdmissionsWorkspace };
    if (data.userId !== userId || !data.workspace) throw new Error('Account changed');
    setWorkspace(data.workspace);
    setSelectedCompare(previous => previous.filter(key => data.workspace!.shortlist.some(item => item.programmeKey === key)).slice(0, 4));
    return data.workspace;
  };

  const goTab = (next: WorkspaceTab) => {
    setTab(next);
    router.replace(`${pathname}?year=${year}&tab=${next}`, { scroll: false });
  };
  const goDiscover = () => router.push(`${config.href}?year=${year}`);
  const toggleCompare = (programmeKey: string) => {
    setSelectedCompare(previous => previous.includes(programmeKey)
      ? previous.filter(key => key !== programmeKey)
      : previous.length < 4 ? [...previous, programmeKey] : previous);
  };
  const remove = async (programmeKey: string) => {
    if (!window.confirm(copy.shortlist.removeConfirm)) return;
    setError('');
    try {
      await mutate({ action: 'shortlist.remove', programmeKey });
    } catch { setError(copy.errors.save); }
  };
  const savePriority = async (programmeKey: string, priority: ShortlistEntry['item']['priority']) => {
    setError('');
    try {
      await mutate({ action: 'shortlist.add', programmeKey, priority });
    } catch { setError(copy.errors.save); }
  };
  const saveNote = async (programmeKey: string, note: string) => {
    setError('');
    try {
      await mutate({ action: 'shortlist.add', programmeKey, note });
    } catch { setError(copy.errors.save); }
  };
  const saveProfile = async (profile: AdmissionsProfile) => {
    await mutate({ action: 'profile.save', profile });
  };
  const generatePlan = async (): Promise<number> => {
    const before = workspace.tasks.length;
    const next = await mutate({ action: 'plan.generate', year });
    return Math.max(0, next.tasks.length - before);
  };
  const saveTask = async (task: Omit<AdmissionsPlanTask, 'createdAt' | 'updatedAt' | 'id'> & { id?: string }) => {
    await mutate({ action: 'plan.save', task });
  };
  const deleteTask = async (id: string) => {
    await mutate({ action: 'plan.delete', id });
  };
  const saveApplication = async (application: Omit<AdmissionsApplication, 'updatedAt'>) => {
    await mutate({ action: 'application.save', application });
  };
  const deleteApplication = async (programmeKey: string) => {
    await mutate({ action: 'application.delete', programmeKey });
  };
  const contactSupervisor = async (supervisorId: string, status: AdmissionsSupervisorContactStatus, note: string) => {
    await mutate({ action: 'supervisor.contact', supervisorId, status, note });
  };

  const tabs: Array<{ id: WorkspaceTab; label: string; count: string }> = [
    { id: 'shortlist', label: copy.tabs.shortlist, count: String(entries.length) },
    { id: 'fit', label: copy.tabs.fit, count: workspace.profile ? '✓' : '—' },
    { id: 'plan', label: copy.tabs.plan, count: String(openTasks.length) },
    // 这里显示导师库可联系人数，不是已保存的联系记录数；否则 24 位导师的库里会挂一个 0，看起来像没数据。
    { id: 'supervisors', label: copy.tabs.supervisors, count: String(supervisors.length) },
    { id: 'applications', label: copy.tabs.applications, count: String(workspace.applications.length) },
  ];

  const overdue = openTasks.filter(task => daysUntil(task.dueOn, now) !== null && (daysUntil(task.dueOn, now) ?? 0) < 0).length;
  const verifiedShortlist = entries.filter(entry => entry.programme.details).length;
  const exportBackup = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    const backup = buildWorkspaceBackup(kind, year, workspace, new Date().toISOString());
    downloadTextFile(`meteor-workspace-${kind}-${year}-${stamp}.json`, JSON.stringify(backup, null, 2), 'application/json;charset=utf-8');
  };
  const nextAction = (() => {
    if (!userId) return { title: copy.nextAction.login, hint: copy.nextAction.loginHint, cta: copy.common.login, action: () => router.push(buildLoginHref(`${config.href}/workspace?year=${year}`)) };
    if (!entries.length) return { title: copy.nextAction.empty, hint: copy.nextAction.emptyHint, cta: copy.nextAction.goDiscover, action: goDiscover };
    if (!workspace.profile) return { title: copy.nextAction.profile, hint: copy.nextAction.profileHint, cta: copy.nextAction.goFit, action: () => goTab('fit') };
    if (!workspace.tasks.length) return { title: copy.nextAction.plan, hint: copy.nextAction.planHint, cta: copy.nextAction.goPlan, action: () => goTab('plan') };
    if (overdue > 0) return {
      title: copy.nextAction.overdueTasks.replace('{count}', String(overdue)),
      hint: nextRound ? nextDeadlineLabel(nextRound, now, locale) : copy.nextAction.planHint,
      cta: copy.nextAction.viewPlan,
      action: () => goTab('plan'),
    };
    const researchTarget = kind === 'phd' || entries.some(entry => entry.programme.studyType === 'research');
    if (researchTarget && supervisors.length > 0 && !workspace.supervisorContacts.length && !workspace.applications.length) return {
      title: copy.nextAction.supervisor,
      hint: copy.nextAction.supervisorHint,
      cta: copy.nextAction.goSupervisors,
      action: () => goTab('supervisors'),
    };
    if (!workspace.applications.length) return { title: copy.nextAction.application, hint: copy.nextAction.applicationHint, cta: copy.nextAction.goApplications, action: () => goTab('applications') };
    return {
      title: nextRound ? `${copy.nextAction.due}: ${nextRound.details.university} · ${nextRound.details.roundName}` : copy.nextAction.plan,
      hint: nextRound ? nextDeadlineLabel(nextRound, now, locale) : copy.nextAction.thisWeek.replace('{count}', '0'),
      cta: copy.nextAction.viewPlan,
      action: () => goTab('plan'),
    };
  })();

  return <div className="mx-auto max-w-6xl">
    <header className="border-b border-white/10 pb-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={goDiscover} className="inline-flex min-h-8 items-center t-footnote text-violet-200">← {copy.back}</button>
        <div className="flex items-center gap-2">
          {programmes.some(programme => programme.details?.isDemo) && <Badge tone="violet">{copy.common.demo}</Badge>}
          {userId && <button type="button" onClick={exportBackup} className="inline-flex min-h-8 items-center rounded-lg border border-white/10 px-2.5 t-footnote text-white/60 hover:bg-white/[0.05]">{copy.common.exportBackup}</button>}
          <Link href={`${config.href}?year=${year}`} className="inline-flex min-h-8 items-center rounded-lg border border-white/10 px-2.5 t-footnote text-white/60">{config.label[locale]}</Link>
        </div>
      </div>
      <p className="mt-3 t-eyebrow text-violet-300">{copy.eyebrow}</p>
      <h1 className="mt-1 t-title-2 text-white">{kind === 'phd' ? copy.phdTitle : copy.title}</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-white/55">{kind === 'phd' ? copy.phdDescription : copy.description}</p>
      <p className="mt-2 max-w-4xl t-footnote leading-5 text-white/40">{copy.stepHint}</p>
      {(programmes.some(programme => programme.details?.isDemo) || supervisors.some(supervisor => supervisor.isDemo)) && <p className="mt-3 rounded-xl border border-violet-300/15 bg-violet-400/[0.04] px-3 py-2 t-footnote leading-5 text-violet-100/70">{copy.demoNotice}</p>}
    </header>

    {loadFailed && <div role="alert" className="mt-4 rounded-xl border border-amber-300/20 bg-amber-400/[0.04] px-4 py-3 t-footnote text-amber-100">{copy.errors.load}</div>}
    {error && <p role="alert" className="mt-4 rounded-xl border border-rose-300/20 bg-rose-400/[0.04] px-4 py-3 t-footnote text-rose-100">{error}</p>}

    <section className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {[
        [copy.stats.shortlist, String(entries.length)],
        [copy.stats.compare, String(selectedCompare.length)],
        [copy.stats.nextDeadline, nextDays === null ? '—' : `${nextDays}${copy.common.days}`],
        [copy.stats.openTasks, String(openTasks.length)],
      ].map(([label, value]) => <div key={label} className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5">
        <p className="t-footnote text-white/40">{label}</p>
        <p className="mt-0.5 t-title-3 tabular-nums text-white">{value}</p>
      </div>)}
    </section>
    {userId && entries.length > 0 && <p className="mt-2 t-footnote text-white/35">{copy.verifiedLine.replace('{verified}', String(verifiedShortlist)).replace('{total}', String(entries.length))}</p>}

    {userId && <section className="mt-3 flex flex-col rounded-2xl border border-violet-300/20 bg-violet-500/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="t-eyebrow text-violet-200/70">{copy.nextAction.title}</p>
        <h2 className="mt-1 t-title-4 text-white">{nextAction.title}</h2>
        <p className="mt-1 t-footnote leading-5 text-white/55">{nextAction.hint}</p>
      </div>
      <button type="button" onClick={nextAction.action} className={`${primaryButtonClass} mt-3 shrink-0 self-end sm:mt-0`}>{nextAction.cta}</button>
    </section>}

    {userId && <div className="mt-5 grid grid-cols-5 gap-1 border-b border-white/10 pb-2 sm:flex sm:gap-1 sm:overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label={copy.eyebrow}>
      {tabs.map((item, index) => {
        const active = tab === item.id;
        return <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => goTab(item.id)}
          className={`inline-flex min-h-10 min-w-0 items-center justify-center gap-1 rounded-xl px-1 text-xs transition-colors sm:shrink-0 sm:gap-2 sm:px-3 sm:text-sm ${active ? 'bg-white/[0.10] font-semibold text-white' : 'text-white/45 hover:bg-white/[0.04] hover:text-white/75'}`}
        >
          <span className={`hidden t-footnote tabular-nums sm:inline ${active ? 'text-violet-200' : 'text-white/30'}`}>0{index + 1}</span>
          {item.label}
          <span className={`rounded-full px-1.5 py-0.5 t-footnote tabular-nums ${active ? 'bg-violet-400/15 text-violet-100' : 'bg-white/[0.05] text-white/35'}`}>{item.count}</span>
        </button>;
      })}
    </div>}

    <main className="mt-6 pb-12">
      {!userId
        ? <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-12 text-center">
          <h2 className="t-title-3 text-white">{copy.nextAction.login}</h2>
          <p className="mx-auto mt-2 max-w-xl t-footnote leading-6 text-white/55">{copy.nextAction.loginHint}</p>
          <button type="button" onClick={nextAction.action} className={`${primaryButtonClass} mt-5`}>{copy.common.login}</button>
        </div>
        : <>
          {tab === 'shortlist' && <ShortlistPanel
            entries={entries}
            profile={workspace.profile}
            selected={selectedCompare}
            copy={copy}
            locale={locale}
            now={now}
            onToggleCompare={toggleCompare}
            onRemove={remove}
            onPriority={savePriority}
            onNote={saveNote}
            onGoDiscover={goDiscover}
          />}
          {tab === 'fit' && <FitPanel profile={workspace.profile} entries={entries} catalogueCount={programmes.length} verifiedTotal={programmes.filter(programme => programme.details).length} now={now} copy={copy} locale={locale} onSave={saveProfile} onGoShortlist={() => goTab('shortlist')} />}
          {tab === 'plan' && <PlanPanel entries={entries} tasks={workspace.tasks} copy={copy} locale={locale} now={now} onGenerate={generatePlan} onSaveTask={saveTask} onDeleteTask={deleteTask} />}
          {tab === 'supervisors' && <SupervisorPanel kind={kind} supervisors={supervisors} contacts={workspace.supervisorContacts} entries={entries} profile={workspace.profile} copy={copy} locale={locale} phdSupervisorsHref={`/${locale}/phd/workspace?year=${year}&tab=supervisors`} onContact={contactSupervisor} />}
          {tab === 'applications' && <ApplicationsPanel entries={entries} programmes={programmes} applications={workspace.applications} now={now} copy={copy} locale={locale} onSave={saveApplication} onDelete={deleteApplication} />}
        </>}
    </main>
  </div>;
}
