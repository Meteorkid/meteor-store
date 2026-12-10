import { randomUUID } from 'node:crypto';
import { and, eq, sql } from 'drizzle-orm';
import type { ZodType } from 'zod';
import { db } from '@/lib/db';
import {
  admissionsApplications,
  admissionsPlanTasks,
  admissionsProfiles,
  admissionsProgrammes,
  admissionsShortlist,
  admissionsSupervisorContacts,
  admissionsSupervisors,
} from '@/lib/db/schema';
import { listMastersRounds } from '@/lib/masters/service';
import { listPhdRounds } from '@/lib/phd/service';
import { buildPlanTaskInputs, planTargets } from './plan';
import { groupRoundsByProgramme, programmeKeyIsValid } from './programme';
import {
  AdmissionsApplicationSchema,
  AdmissionsPlanTaskSchema,
  AdmissionsProfileSchema,
  AdmissionsProgrammeSchema,
  AdmissionsShortlistSchema,
  AdmissionsSupervisorContactSchema,
  AdmissionsSupervisorSchema,
  EMPTY_ADMISSIONS_WORKSPACE,
  type AdmissionsApplication,
  type AdmissionsPlanTask,
  type AdmissionsProfile,
  type AdmissionsProgramme,
  type AdmissionsShortlist,
  type AdmissionsSupervisor,
  type AdmissionsSupervisorContact,
  type AdmissionsWorkspace,
  type AdmissionsWorkspaceKind,
} from './workspace-types';


const PROGRAMME_KEYS = ['key', 'kind', 'region', 'university', 'programme', 'subject', 'studyType', 'studyMode', 'durationMonths', 'tuitionText', 'currency', 'requirements', 'officialUrl', 'sourceNote', 'verifiedOn', 'isDemo'] as const;
const SUPERVISOR_KEYS = ['id', 'kind', 'region', 'university', 'programmeKey', 'name', 'title', 'researchAreas', 'recentWork', 'acceptingStatus', 'officialUrl', 'contactNote', 'verifiedOn', 'isDemo', 'status'] as const;
const SHORTLIST_KEYS = ['programmeKey', 'priority', 'note', 'createdAt', 'updatedAt'] as const;
const TASK_KEYS = ['id', 'programmeKey', 'taskKey', 'title', 'dueOn', 'status', 'taskKind', 'createdAt', 'updatedAt'] as const;
const APPLICATION_KEYS = ['programmeKey', 'roundId', 'stage', 'appliedOn', 'decisionOn', 'offerDeadline', 'depositDeadline', 'tuitionText', 'scholarshipText', 'notes', 'updatedAt'] as const;
const CONTACT_KEYS = ['supervisorId', 'status', 'note', 'updatedAt'] as const;

function parseColumns<T>(schema: ZodType<T>, row: Record<string, unknown>, keys: readonly string[]): T | null {
  const picked = Object.fromEntries(keys.map(key => [key, row[key]]));
  const parsed = schema.safeParse(picked);
  return parsed.success ? parsed.data : null;
}

function nowIso() {
  return new Date().toISOString();
}

export async function getAdmissionsProgrammeProfiles(kind: AdmissionsWorkspaceKind): Promise<AdmissionsProgramme[]> {
  const rows = await db.select().from(admissionsProgrammes).where(eq(admissionsProgrammes.kind, kind));
  return rows.flatMap(row => {
    const parsed = parseColumns(AdmissionsProgrammeSchema, row as Record<string, unknown>, PROGRAMME_KEYS);
    return parsed ? [parsed] : [];
  });
}

export async function getAdmissionsSupervisors(kind: AdmissionsWorkspaceKind): Promise<AdmissionsSupervisor[]> {
  const rows = await db.select().from(admissionsSupervisors)
    .where(and(eq(admissionsSupervisors.kind, kind), eq(admissionsSupervisors.status, 'published')));
  return rows.flatMap(row => {
    const parsed = parseColumns(AdmissionsSupervisorSchema, row as Record<string, unknown>, SUPERVISOR_KEYS);
    return parsed ? [parsed] : [];
  });
}

export async function getAdmissionsWorkspace(kind: AdmissionsWorkspaceKind, userId: string | null): Promise<AdmissionsWorkspace> {
  if (!userId) return EMPTY_ADMISSIONS_WORKSPACE;
  const [profileRows, shortlistRows, taskRows, applicationRows, contactRows] = await Promise.all([
    db.select().from(admissionsProfiles).where(and(eq(admissionsProfiles.userId, userId), eq(admissionsProfiles.kind, kind))).limit(1),
    db.select().from(admissionsShortlist).where(and(eq(admissionsShortlist.userId, userId), eq(admissionsShortlist.kind, kind))),
    db.select().from(admissionsPlanTasks).where(and(eq(admissionsPlanTasks.userId, userId), eq(admissionsPlanTasks.kind, kind))),
    db.select().from(admissionsApplications).where(and(eq(admissionsApplications.userId, userId), eq(admissionsApplications.kind, kind))),
    db.select().from(admissionsSupervisorContacts).where(and(eq(admissionsSupervisorContacts.userId, userId), eq(admissionsSupervisorContacts.kind, kind))),
  ]);
  const profile = profileRows[0] ? AdmissionsProfileSchema.safeParse(profileRows[0].data) : null;
  const shortlist = shortlistRows.flatMap(row => {
    const parsed = parseColumns(AdmissionsShortlistSchema, row as Record<string, unknown>, SHORTLIST_KEYS);
    return parsed ? [parsed] : [];
  });
  const tasks = taskRows.flatMap(row => {
    const parsed = parseColumns(AdmissionsPlanTaskSchema, row as Record<string, unknown>, TASK_KEYS);
    return parsed ? [parsed] : [];
  });
  const applications = applicationRows.flatMap(row => {
    const parsed = parseColumns(AdmissionsApplicationSchema, row as Record<string, unknown>, APPLICATION_KEYS);
    return parsed ? [parsed] : [];
  });
  const supervisorContacts = contactRows.flatMap(row => {
    const parsed = parseColumns(AdmissionsSupervisorContactSchema, row as Record<string, unknown>, CONTACT_KEYS);
    return parsed ? [parsed] : [];
  });
  return {
    profile: profile?.success ? profile.data : null,
    shortlist,
    tasks,
    applications,
    supervisorContacts,
  };
}

export async function getAdmissionsShortlistKeys(kind: AdmissionsWorkspaceKind, userId: string | null): Promise<string[]> {
  if (!userId) return [];
  const rows = await db.select({ programmeKey: admissionsShortlist.programmeKey }).from(admissionsShortlist)
    .where(and(eq(admissionsShortlist.userId, userId), eq(admissionsShortlist.kind, kind)));
  return rows.map(row => row.programmeKey);
}

export async function saveAdmissionsProfile(kind: AdmissionsWorkspaceKind, userId: string, value: AdmissionsProfile): Promise<void> {
  const profile = AdmissionsProfileSchema.parse(value);
  const updatedAt = nowIso();
  await db.insert(admissionsProfiles).values({ userId, kind, data: profile, updatedAt })
    .onConflictDoUpdate({ target: [admissionsProfiles.userId, admissionsProfiles.kind], set: { data: profile, updatedAt } });
}

export async function addAdmissionsShortlist(
  kind: AdmissionsWorkspaceKind,
  userId: string,
  programmeKey: string,
  priority?: AdmissionsShortlist['priority'] | null,
  note?: string,
): Promise<boolean> {
  if (!programmeKeyIsValid(programmeKey)) return false;
  const existing = await db.select({ programmeKey: admissionsShortlist.programmeKey }).from(admissionsShortlist)
    .where(and(eq(admissionsShortlist.userId, userId), eq(admissionsShortlist.kind, kind)));
  if (!existing.some(row => row.programmeKey === programmeKey) && existing.length >= 20) return false;
  const now = nowIso();
  // 只更新本次显式提交的字段。优先级和备注是两个独立输入，若把未提交的
  // 字段也写成默认值，快速连续修改会用旧值覆盖新值。
  const update = {
    updatedAt: now,
    ...(priority !== undefined ? { priority } : {}),
    ...(note !== undefined ? { note: note.slice(0, 500) } : {}),
  };
  await db.insert(admissionsShortlist).values({
    userId, kind, programmeKey, priority: priority ?? null, note: (note ?? '').slice(0, 500), createdAt: now, updatedAt: now,
  }).onConflictDoUpdate({
    target: [admissionsShortlist.userId, admissionsShortlist.kind, admissionsShortlist.programmeKey],
    set: update,
  });
  return true;
}

export async function removeAdmissionsShortlist(kind: AdmissionsWorkspaceKind, userId: string, programmeKey: string): Promise<void> {
  await db.transaction(async tx => {
    await tx.delete(admissionsShortlist).where(and(
      eq(admissionsShortlist.userId, userId), eq(admissionsShortlist.kind, kind), eq(admissionsShortlist.programmeKey, programmeKey),
    ));
    // 选校移除后计划任务一并清掉；申请/offer 是历史记录，保留。
    await tx.delete(admissionsPlanTasks).where(and(
      eq(admissionsPlanTasks.userId, userId), eq(admissionsPlanTasks.kind, kind), eq(admissionsPlanTasks.programmeKey, programmeKey),
    ));
  });
}

export async function saveAdmissionsPlanTask(
  kind: AdmissionsWorkspaceKind,
  userId: string,
  value: Omit<AdmissionsPlanTask, 'createdAt' | 'updatedAt' | 'id'> & { id?: string },
): Promise<AdmissionsPlanTask | null> {
  const now = nowIso();
  if (value.id) {
    const [updated] = await db.update(admissionsPlanTasks).set({
      programmeKey: value.programmeKey,
      title: value.title.slice(0, 200),
      dueOn: value.dueOn,
      status: value.status,
      taskKind: value.taskKind,
      updatedAt: now,
    }).where(and(
      eq(admissionsPlanTasks.id, value.id), eq(admissionsPlanTasks.userId, userId), eq(admissionsPlanTasks.kind, kind),
    )).returning();
    return updated ? parseColumns(AdmissionsPlanTaskSchema, updated as Record<string, unknown>, TASK_KEYS) : null;
  }
  const [inserted] = await db.insert(admissionsPlanTasks).values({
    id: randomUUID(),
    userId,
    kind,
    programmeKey: value.programmeKey,
    taskKey: value.taskKey || `custom-${randomUUID()}`,
    title: value.title.slice(0, 200),
    dueOn: value.dueOn,
    status: value.status,
    taskKind: value.taskKind,
    createdAt: now,
    updatedAt: now,
  }).onConflictDoNothing().returning();
  return inserted ? parseColumns(AdmissionsPlanTaskSchema, inserted as Record<string, unknown>, TASK_KEYS) : null;
}

export async function deleteAdmissionsPlanTask(kind: AdmissionsWorkspaceKind, userId: string, id: string): Promise<void> {
  await db.delete(admissionsPlanTasks).where(and(
    eq(admissionsPlanTasks.id, id), eq(admissionsPlanTasks.userId, userId), eq(admissionsPlanTasks.kind, kind),
  ));
}

export async function generateAdmissionsPlanTasks(
  kind: AdmissionsWorkspaceKind,
  userId: string,
  year: number,
  programmeKeys?: string[],
): Promise<{ created: number }> {
  const [shortlist, rounds] = await Promise.all([
    db.select({ programmeKey: admissionsShortlist.programmeKey }).from(admissionsShortlist)
      .where(and(eq(admissionsShortlist.userId, userId), eq(admissionsShortlist.kind, kind))),
    kind === 'masters' ? listMastersRounds(year) : listPhdRounds(year),
  ]);
  // 计划只能从当前选校生成。客户端即使传入任意 programmeKey，也不能把
  // 不在选校里的项目写进任务板；否则 shortlist 与 plan 会出现两套来源。
  const shortlistKeys = new Set(shortlist.map(row => row.programmeKey));
  const requested = programmeKeys?.length ? programmeKeys : [...shortlistKeys];
  const allowed = new Set(requested.filter(key => shortlistKeys.has(key)));
  if (!allowed.size) return { created: 0 };
  const groups = groupRoundsByProgramme(rounds, new Date());
  const values: (typeof admissionsPlanTasks.$inferInsert)[] = [];
  const now = nowIso();
  // 没有公布 2027 轮次的项目也要能进计划板：模板允许 dueOn 为 null，
  // 不能因为目录里查不到轮次就静默跳过这个已选项目。
  for (const target of planTargets(allowed, groups)) {
    for (const task of buildPlanTaskInputs(target.deadlineOn)) {
      values.push({
        id: randomUUID(), userId, kind, programmeKey: target.key,
        taskKey: task.taskKey, title: task.title, dueOn: task.dueOn,
        status: 'todo', taskKind: task.taskKind, createdAt: now, updatedAt: now,
      });
    }
  }
  if (!values.length) return { created: 0 };
  // 轮次可能晚于计划才公布：重新生成时只把仍为空白的 dueOn 补上，
  // 不覆盖用户已经手动改过的日期。已存在的任务不会被重复插入。
  const affected = await db.insert(admissionsPlanTasks).values(values)
    .onConflictDoUpdate({
      target: [admissionsPlanTasks.userId, admissionsPlanTasks.kind, admissionsPlanTasks.programmeKey, admissionsPlanTasks.taskKey],
      set: { dueOn: sql`coalesce(${admissionsPlanTasks.dueOn}, excluded.due_on)` },
    })
    .returning({ id: admissionsPlanTasks.id });
  return { created: affected.length };
}

export async function saveAdmissionsApplication(
  kind: AdmissionsWorkspaceKind,
  userId: string,
  value: Omit<AdmissionsApplication, 'updatedAt'>,
): Promise<void> {
  const application = AdmissionsApplicationSchema.parse({ ...value, updatedAt: nowIso() });
  await db.insert(admissionsApplications).values({ userId, kind, ...application, updatedAt: nowIso() })
    .onConflictDoUpdate({
      target: [admissionsApplications.userId, admissionsApplications.kind, admissionsApplications.programmeKey],
      set: {
        roundId: application.roundId,
        stage: application.stage,
        appliedOn: application.appliedOn,
        decisionOn: application.decisionOn,
        offerDeadline: application.offerDeadline,
        depositDeadline: application.depositDeadline,
        tuitionText: application.tuitionText,
        scholarshipText: application.scholarshipText,
        notes: application.notes,
        updatedAt: nowIso(),
      },
    });
}

export async function deleteAdmissionsApplication(kind: AdmissionsWorkspaceKind, userId: string, programmeKey: string): Promise<void> {
  await db.delete(admissionsApplications).where(and(
    eq(admissionsApplications.userId, userId), eq(admissionsApplications.kind, kind), eq(admissionsApplications.programmeKey, programmeKey),
  ));
}

export async function saveAdmissionsSupervisorContact(
  kind: AdmissionsWorkspaceKind,
  userId: string,
  supervisorId: string,
  status: AdmissionsSupervisorContact['status'],
  note = '',
): Promise<boolean> {
  const [supervisor] = await db.select({ id: admissionsSupervisors.id }).from(admissionsSupervisors)
    .where(and(eq(admissionsSupervisors.id, supervisorId), eq(admissionsSupervisors.kind, kind), eq(admissionsSupervisors.status, 'published'))).limit(1);
  if (!supervisor) return false;
  await db.insert(admissionsSupervisorContacts).values({
    userId, kind, supervisorId, status, note: note.slice(0, 500), updatedAt: nowIso(),
  }).onConflictDoUpdate({
    target: [admissionsSupervisorContacts.userId, admissionsSupervisorContacts.kind, admissionsSupervisorContacts.supervisorId],
    set: { status, note: note.slice(0, 500), updatedAt: nowIso() },
  });
  return true;
}
