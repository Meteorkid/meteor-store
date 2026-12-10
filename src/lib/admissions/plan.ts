import type { AdmissionsPlanTaskKind } from './workspace-types';

export interface PlanTaskTemplate {
  taskKey: string;
  kind: AdmissionsPlanTaskKind;
  zh: string;
  en: string;
  /** 相对最近截止日期的天数；负数表示提前。没有截止日期时为空。 */
  offsetDays: number | null;
}

export const PLAN_TASK_TEMPLATES: readonly PlanTaskTemplate[] = [
  { taskKey: 'language-test', kind: 'test', zh: '语言考试出分', en: 'Language test result', offsetDays: -60 },
  { taskKey: 'transcript', kind: 'document', zh: '成绩单与在读/学位证明', en: 'Transcript and degree proof', offsetDays: -45 },
  { taskKey: 'cv', kind: 'document', zh: '更新英文简历', en: 'Update CV', offsetDays: -30 },
  { taskKey: 'statement', kind: 'document', zh: '个人陈述 / Statement of Purpose', en: 'Personal statement / SOP', offsetDays: -30 },
  { taskKey: 'references', kind: 'reference', zh: '确认 2 位推荐人并发送材料', en: 'Confirm two referees', offsetDays: -30 },
  { taskKey: 'submit', kind: 'submission', zh: '提交申请并缴费', en: 'Submit application and pay fee', offsetDays: -14 },
  { taskKey: 'interview', kind: 'interview', zh: '面试准备', en: 'Interview preparation', offsetDays: 14 },
  { taskKey: 'offer', kind: 'offer', zh: '录取结果与留位费决定', en: 'Offer and deposit decision', offsetDays: 45 },
  { taskKey: 'visa', kind: 'visa', zh: '签证、住宿与行前准备', en: 'Visa, housing and arrival', offsetDays: 60 },
] as const;

export const PLAN_TASK_LABELS: Record<string, { zh: string; en: string }> = Object.fromEntries(
  PLAN_TASK_TEMPLATES.map(template => [template.taskKey, { zh: template.zh, en: template.en }]),
);

export function planTaskTitle(taskKey: string, fallback: string, locale: 'zh' | 'en'): string {
  return PLAN_TASK_LABELS[taskKey]?.[locale] ?? fallback;
}

export function shiftDate(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function buildPlanTaskInputs(deadlineOn: string | null): Array<{ taskKey: string; title: string; dueOn: string | null; taskKind: AdmissionsPlanTaskKind }> {
  return PLAN_TASK_TEMPLATES.map(template => ({
    taskKey: template.taskKey,
    title: template.zh,
    dueOn: deadlineOn && template.offsetDays !== null ? shiftDate(deadlineOn, template.offsetDays) : null,
    taskKind: template.kind,
  }));
}

export interface PlanTargetGroup {
  key: string;
  nextRound?: { details: { deadlineOn: string | null } } | null;
}

/**
 * 每个已选项目都要成为计划目标，即使它没有已公布的轮次。
 * 调用方不能只遍历“有轮次的项目”，否则未公布截止日期的选校会静默消失。
 */
export function planTargets(keys: Iterable<string>, groups: Iterable<PlanTargetGroup>): Array<{ key: string; deadlineOn: string | null }> {
  const byKey = new Map<string, PlanTargetGroup>();
  for (const group of groups) byKey.set(group.key, group);
  return [...keys].map(key => ({ key, deadlineOn: byKey.get(key)?.nextRound?.details.deadlineOn ?? null }));
}
