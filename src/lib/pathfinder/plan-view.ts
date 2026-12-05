import { PathfinderApiResponseSchema } from './schema';

export type PathfinderPlanPhase = 'prepare' | 'practice' | 'real-action' | 'deliver' | 'review';

export interface PathfinderPlanTaskView {
  id: string;
  action: string;
  estimatedMinutes: number;
  itemId: string;
  evidence: string;
  alternative: string;
  startsAt?: string;
  dateKind?: 'deadline';
  deadlineAt?: string;
  deadlineDate?: string;
  scheduledDate?: string;
}

export interface PathfinderPlanWeekView {
  week: number;
  phase: PathfinderPlanPhase;
  title: string;
  objective: string;
  estimatedMinutes: number;
  tasks: PathfinderPlanTaskView[];
}

export interface PathfinderGeneratedPlanView {
  version: 2;
  title: string;
  summary: string;
  durationWeeks: number;
  source?: 'deterministic' | 'ai';
  generatedAt: string;
  warnings: string[];
  weeks: PathfinderPlanWeekView[];
}

export type PathfinderApiResponse =
  | { kind: 'plan'; source: 'deterministic' | 'ai'; plan: PathfinderGeneratedPlanView }
  | { kind: 'safety'; source: 'safety'; message: string; actions: string[] };

export interface StoredPathfinderPlan {
  version: 2;
  savedAt: string;
  response: PathfinderApiResponse;
  completedTaskIds: string[];
}

export const PATHFINDER_PLAN_STORAGE_KEY = 'meteor-pathfinder:plan:v2';

export function pathfinderScrollBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? 'auto' : 'smooth';
}

export function parseStoredPathfinderPlan(raw: string | null): StoredPathfinderPlan | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<StoredPathfinderPlan>;
    if (
      value.version !== 2 ||
      typeof value.savedAt !== 'string' ||
      !Number.isFinite(Date.parse(value.savedAt)) ||
      !value.response ||
      !PathfinderApiResponseSchema.safeParse(value.response).success ||
      !Array.isArray(value.completedTaskIds) ||
      !value.completedTaskIds.every((id) => typeof id === 'string')
    ) {
      return null;
    }
    return value as StoredPathfinderPlan;
  } catch {
    return null;
  }
}

export function withToggledTask(
  completedTaskIds: readonly string[],
  taskId: string,
) {
  return completedTaskIds.includes(taskId)
    ? completedTaskIds.filter((id) => id !== taskId)
    : [...completedTaskIds, taskId];
}

export interface PlanTodayView {
  /** 计划本身是否带按天排期；false 表示回退到「本周待办」。 */
  scheduled: boolean;
  date: string;
  tasks: PathfinderPlanTaskView[];
  completedCount: number;
  totalCount: number;
}

/**
 * 工作台的「今天」：有按天排期的计划只看当天，没有排期的旧计划回退到当前周。
 *
 * 回退不是把周任务伪装成今日任务——`scheduled=false` 让界面能如实写成
 * 「本周待办」，避免用户以为今天必须全部做完。
 */
export function planTodayTasks(
  plan: Pick<PathfinderGeneratedPlanView, 'weeks'>,
  completedTaskIds: readonly string[],
  today: string,
): PlanTodayView {
  const completed = new Set(completedTaskIds);
  const allTasks = plan.weeks.flatMap((week) => week.tasks);
  const dated = allTasks.filter((task) => task.scheduledDate);
  const lastDated = dated.reduce((latest, task) => (
    task.scheduledDate && task.scheduledDate > latest ? task.scheduledDate : latest
  ), '');

  // 只有「第一周带日期」的长计划会在日期用尽后回退，否则工作台会永远停在
  // 「今天没有安排」而看不到后面几周的任务。
  if (dated.length === 0 || (lastDated && today > lastDated)) {
    const pendingWeeks = plan.weeks.filter((candidate) => candidate.tasks.some((task) => !completed.has(task.id)));
    const week = (lastDated
      ? pendingWeeks.find((candidate) => candidate.tasks.some((task) => (
        !task.scheduledDate || task.scheduledDate >= today
      )))
      : pendingWeeks[0])
      ?? pendingWeeks[0]
      ?? plan.weeks[plan.weeks.length - 1];
    if (!week) {
      return { scheduled: false, date: today, tasks: [], completedCount: 0, totalCount: 0 };
    }
    const tasks = week.tasks.filter((task) => !completed.has(task.id));
    return {
      scheduled: false,
      date: today,
      tasks,
      completedCount: week.tasks.length - tasks.length,
      totalCount: week.tasks.length,
    };
  }

  const tasks = dated.filter((task) => task.scheduledDate === today);
  return {
    scheduled: true,
    date: today,
    tasks,
    completedCount: tasks.filter((task) => completed.has(task.id)).length,
    totalCount: tasks.length,
  };
}
