import { z } from 'zod';

import { WordLookupAiConfigSchema } from '@/lib/ielts/word-lookup-config';
import { MAX_TASKS_PER_WEEK } from './plan-edit';
import {
  PathfinderPlanSchema,
  type PathfinderPlan,
  type PathfinderPlanTask,
  type PathfinderPlanWeek,
} from './schema';

/**
 * AI 学习计划：请求契约、提示词、结果归一化与粘贴解析。
 *
 * 模型输出一律视为不可信文本：这里只接受「周 → 任务」的最小结构，
 * 周数、每周任务数、分钟数和日期全部重新夹取，最后再走一遍
 * `PathfinderPlanSchema`。AI 不会直接写数据库，也不会绕过计划页的预览。
 *
 * 不读取任何站点 Key：模型配置由用户随请求带来（BYOK），与全站其它
 * AI 功能共用同一套白名单。
 */

export const AI_PLAN_MAX_REQUEST_BYTES = 32 * 1024;
export const AI_PLAN_MAX_TOKENS = 2_600;
/** 12–16 周的长计划任务更多，给模型留出足够输出空间。 */
export const AI_PLAN_LONG_MAX_TOKENS = 5_200;
export const AI_PLAN_TIMEOUT_MS = 75_000;

export function aiPlanMaxTokens(durationWeeks: number): number {
  return durationWeeks > 8 ? AI_PLAN_LONG_MAX_TOKENS : AI_PLAN_MAX_TOKENS;
}

export const AiPlanLevelSchema = z.enum(['beginner', 'intermediate', 'advanced']);
export type AiPlanLevel = z.infer<typeof AiPlanLevelSchema>;

export const AiPlanRequestSchema = z.object({
  ai: WordLookupAiConfigSchema,
  goal: z.string().trim().min(2, '请描述你的目标').max(800, '目标描述不超过 800 字'),
  major: z.string().trim().max(80).optional(),
  durationWeeks: z.number().int().min(1).max(16).default(1),
  weeklyHours: z.number().int().min(1).max(30).default(6),
  level: AiPlanLevelSchema.default('intermediate'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, '开始日期不是合法日历日期').optional(),
  locale: z.enum(['zh', 'en']).default('zh'),
});

export type AiPlanRequest = z.infer<typeof AiPlanRequestSchema>;

export interface AiPlanInput {
  goal: string;
  /** 专业或方向；留空时由模型从目标判断，不能默认计算机专业。 */
  major?: string;
  durationWeeks: number;
  weeklyHours: number;
  level: AiPlanLevel;
  startDate: string;
  locale: 'zh' | 'en';
}

export type NormalizedPlanResult =
  | { ok: true; plan: PathfinderPlan }
  | { ok: false; message: string };

const LEVEL_LABELS: Record<'zh' | 'en', Record<AiPlanLevel, string>> = {
  zh: { beginner: '刚开始', intermediate: '有一些基础', advanced: '已经能独立完成项目' },
  en: { beginner: 'just starting', intermediate: 'some basics', advanced: 'can finish projects independently' },
};

const PHASES_BY_DURATION: Record<number, readonly PathfinderPlanWeek['phase'][]> = {
  1: ['practice'],
  2: ['prepare', 'real-action'],
  3: ['prepare', 'practice', 'review'],
  4: ['prepare', 'practice', 'real-action', 'review'],
  5: ['prepare', 'practice', 'real-action', 'deliver', 'review'],
  6: ['prepare', 'practice', 'practice', 'real-action', 'deliver', 'review'],
  7: ['prepare', 'practice', 'practice', 'real-action', 'real-action', 'deliver', 'review'],
  8: ['prepare', 'prepare', 'practice', 'practice', 'real-action', 'real-action', 'deliver', 'review'],
};

function phasesFor(durationWeeks: number): readonly PathfinderPlanWeek['phase'][] {
  const exact = PHASES_BY_DURATION[durationWeeks];
  if (exact) return exact;
  // 9–16 周没有逐周手写阶段，按「准备 → 练习 → 真实行动 → 交付 → 复盘」
  // 的比例展开；中段重复，避免长计划落到同一个阶段里。
  const middle = Math.max(1, durationWeeks - 3);
  const practiceCount = Math.max(1, Math.round(middle * 0.6));
  return [
    'prepare',
    ...Array.from({ length: middle }, (_, index) => (
      index < practiceCount ? 'practice' as const : 'real-action' as const
    )),
    'deliver',
    'review',
  ];
}

function clip(value: string, max: number): string {
  const normalized = value.trim();
  return normalized.length <= max ? normalized : `${normalized.slice(0, max - 1)}…`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function firstString(value: Record<string, unknown>, keys: readonly string[]): string {
  for (const key of keys) {
    const candidate = value[key];
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
    if (typeof candidate === 'number' && Number.isFinite(candidate)) return String(candidate);
  }
  return '';
}

function toDate(value: string): Date | null {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function addDays(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

/** 计划覆盖的日期范围（含首尾）。 */
export function aiPlanDateRange(startDate: string, durationWeeks: number): { start: string; end: string } {
  return { start: startDate, end: addDays(startDate, Math.max(1, durationWeeks) * 7 - 1) };
}

function chineseNumber(value: string): number | null {
  const digits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (value === '十') return 10;
  if (value.length === 1) {
    const digit = digits.indexOf(value);
    return digit >= 0 ? digit : null;
  }
  if (value.startsWith('十') && value.length === 2) {
    const digit = digits.indexOf(value[1]);
    return digit >= 0 ? 10 + digit : null;
  }
  return null;
}

/**
 * 把模型或用户粘贴的日期写法统一成 YYYY-MM-DD。
 * 只接受计划范围以内的日期；范围外返回 null，由调用方丢弃而不是编一个日期。
 */
export function parseAiPlanDate(
  raw: string,
  startDate: string,
  durationWeeks: number,
  today = startDate,
): string | null {
  const value = raw.trim();
  if (!value) return null;

  const relative: Record<string, number> = {
    今天: 0, 今日: 0, 明天: 1, 明日: 1, 后天: 2, 大后天: 3,
    today: 0, tomorrow: 1,
  };
  const relativeKey = value.toLowerCase();
  let candidate: string | null = null;
  if (relativeKey in relative) {
    candidate = addDays(today, relative[relativeKey]);
  } else {
    let match = value.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
    if (match) {
      candidate = `${match[1]}-${match[2].padStart(2, '0')}-${match[3].padStart(2, '0')}`;
    } else {
      match = value.match(/^(\d{1,2})[-/.](\d{1,2})$/);
      if (match) {
        candidate = `${startDate.slice(0, 4)}-${match[1].padStart(2, '0')}-${match[2].padStart(2, '0')}`;
      } else {
        match = value.match(/^(\d{1,2})月(\d{1,2})日$/);
        if (match) {
          candidate = `${startDate.slice(0, 4)}-${match[1].padStart(2, '0')}-${match[2].padStart(2, '0')}`;
        }
      }
    }
  }
  if (!candidate || !toDate(candidate)) return null;

  const range = aiPlanDateRange(startDate, durationWeeks);
  return candidate >= range.start && candidate <= range.end ? candidate : null;
}

/** 分钟数：接受 60 / "60 分钟" / "1.5 小时"。 */
export function parseAiPlanMinutes(raw: unknown, fallback = 60): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return Math.min(1_800, Math.max(5, Math.round(raw)));
  }
  if (typeof raw !== 'string') return fallback;
  const value = raw.trim().toLowerCase();
  const hours = value.match(/(\d+(?:\.\d+)?)\s*(?:小时|个小时|h|hr|hours?)/);
  if (hours) return Math.min(1_800, Math.max(5, Math.round(Number(hours[1]) * 60)));
  const minutes = value.match(/(\d+(?:\.\d+)?)\s*(?:分钟|分|min|mins|minutes?)/);
  if (minutes) return Math.min(1_800, Math.max(5, Math.round(Number(minutes[1]))));
  const bare = value.match(/^\d+(?:\.\d+)?$/);
  if (bare) return Math.min(1_800, Math.max(5, Math.round(Number(bare[0]))));
  return fallback;
}

interface TaskLine {
  action: string;
  minutes?: number;
  date?: string;
}

/** 从「2026-12-06 背 50 个单词（30 分钟）」这类文本里拆出日期、动作与分钟。 */
export function parseAiPlanTaskLine(raw: string): TaskLine {
  let text = raw
    .replace(/^\s*(?:[-*+]|\d+[.)、])\s*/, '')
    .replace(/^\[[ xX]\]\s*/, '')
    .trim();
  if (!text) return { action: '' };

  let date: string | undefined;
  const datePrefix = text.match(
    /^(?:(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})|(\d{1,2})[-/.](\d{1,2})|(\d{1,2})月(\d{1,2})日|(今天|今日|明天|明日|后天|大后天))[\s:：,，、-]*/i,
  );
  if (datePrefix) {
    if (datePrefix[1]) {
      date = `${datePrefix[1]}-${datePrefix[2].padStart(2, '0')}-${datePrefix[3].padStart(2, '0')}`;
    } else if (datePrefix[4]) {
      date = `${datePrefix[4].padStart(2, '0')}-${datePrefix[5].padStart(2, '0')}`;
    } else if (datePrefix[6]) {
      date = `${datePrefix[6].padStart(2, '0')}-${datePrefix[7].padStart(2, '0')}`;
    } else if (datePrefix[8]) {
      date = datePrefix[8];
    }
    text = text.slice(datePrefix[0].length).trim();
  }

  let minutes: number | undefined;
  const minutesSuffix = text.match(/[（(]?\s*(\d+(?:\.\d+)?)\s*(分钟|分|min|mins|minutes?|小时|h|hr|hours?)\s*[）)]?\s*$/i);
  if (minutesSuffix) {
    minutes = parseAiPlanMinutes(`${minutesSuffix[1]} ${minutesSuffix[2]}`);
    text = text.slice(0, minutesSuffix.index).trim();
  }
  return { action: text, minutes, date };
}

function normalizeTask(
  value: unknown,
  context: { startDate: string; durationWeeks: number; stamp: string; week: number; index: number; locale: 'zh' | 'en' },
): PathfinderPlanTask | null {
  let action = '';
  let minutes = 60;
  let dateToken = '';
  let evidence = '';
  let alternative = '';

  if (typeof value === 'string') {
    const parsed = parseAiPlanTaskLine(value);
    action = parsed.action;
    minutes = parsed.minutes ?? minutes;
    dateToken = parsed.date ?? '';
  } else if (isRecord(value)) {
    action = firstString(value, ['action', 'task', 'title', 'content', 'what', 'name']);
    minutes = parseAiPlanMinutes(value.minutes ?? value.estimatedMinutes ?? value.duration ?? value.time, minutes);
    dateToken = firstString(value, ['date', 'scheduledDate', 'day', 'when', 'startDate']);
    evidence = firstString(value, ['evidence', 'done', 'acceptance', 'check']);
    alternative = firstString(value, ['alternative', 'fallback']);
  }

  action = clip(action, 500);
  if (!action) return null;

  const scheduledDate = dateToken
    ? parseAiPlanDate(dateToken, context.startDate, context.durationWeeks)
    : null;

  return {
    id: `ai-${context.stamp}-w${context.week}t${context.index + 1}`,
    action,
    estimatedMinutes: Math.min(1_800, Math.max(5, Math.round(minutes))),
    itemId: 'custom',
    evidence: clip(evidence, 300) || (context.locale === 'zh'
      ? '能用自己的话说明这项任务完成了什么，并留下可检查的记录。'
      : 'You can explain what you completed and leave a checkable record.'),
    alternative: clip(alternative, 500) || (context.locale === 'zh'
      ? '时间不够时先做最小版本，并记下卡点。'
      : 'If time is short, do the smallest version and note where you got stuck.'),
    ...(scheduledDate ? { scheduledDate } : {}),
  };
}

interface RawWeek {
  title: string;
  objective: string;
  tasks: unknown[];
}

function toRawWeeks(value: unknown): RawWeek[] {
  if (!isRecord(value)) return [];
  const draft = isRecord(value.plan) ? value.plan : value;

  const weeks: RawWeek[] = [];
  const push = (item: unknown) => {
    if (Array.isArray(item)) {
      if (item.length > 0) weeks.push({ title: '', objective: '', tasks: item });
      return;
    }
    if (!isRecord(item)) return;
    const tasks = item.tasks ?? item.items ?? item.actions ?? item.days;
    if (!Array.isArray(tasks) || tasks.length === 0) return;
    weeks.push({
      title: firstString(item, ['title', 'name', 'weekTitle']),
      objective: firstString(item, ['objective', 'goal', 'summary', 'description']),
      tasks,
    });
  };

  if (Array.isArray(draft.weeks)) {
    draft.weeks.forEach(push);
    return weeks;
  }

  // 「按天」格式：days: [{ date, tasks: [...] }]，合并成一周，日期留在任务上。
  if (Array.isArray(draft.days)) {
    const tasks: unknown[] = [];
    for (const day of draft.days) {
      if (!isRecord(day) || !Array.isArray(day.tasks)) continue;
      const date = firstString(day, ['date', 'day', 'scheduledDate']);
      for (const task of day.tasks) {
        tasks.push(isRecord(task) && !firstString(task, ['date', 'scheduledDate', 'day'])
          ? { ...task, date }
          : task);
      }
    }
    if (tasks.length > 0) weeks.push({ title: '', objective: '', tasks });
    return weeks;
  }

  if (Array.isArray(draft.tasks)) {
    weeks.push({ title: '', objective: '', tasks: draft.tasks });
  }
  return weeks;
}

/**
 * 把模型输出归一化成可保存的 `PathfinderPlan`。
 *
 * 任何结构问题都降级为「少几周 / 少几个任务 / 丢掉一个日期」，只有完全
 * 没有可用任务时才失败——用户已经为这次生成花了 token，不应因为一个
 * 多余字段就整份丢弃。
 */
export function normalizeAiPlan(raw: unknown, input: AiPlanInput & { now?: Date }): NormalizedPlanResult {
  const now = input.now ?? new Date();
  const stamp = now.getTime().toString(36);
  const warnings: string[] = [];
  const requestedWeeks = Math.min(16, Math.max(1, Math.round(input.durationWeeks)));
  const rawWeeks = toRawWeeks(raw);

  if (rawWeeks.length === 0) {
    return {
      ok: false,
      message: input.locale === 'zh'
        ? '模型没有返回可用的周计划，请重试或换一个模型。'
        : 'The model did not return a usable weekly plan. Try again or switch models.',
    };
  }
  if (rawWeeks.length > requestedWeeks) {
    warnings.push(input.locale === 'zh'
      ? `模型返回了 ${rawWeeks.length} 周，已按你设定的 ${requestedWeeks} 周截取。`
      : `The model returned ${rawWeeks.length} weeks; only the first ${requestedWeeks} were kept.`);
  }

  const selectedWeeks = rawWeeks.slice(0, requestedWeeks);
  let droppedDates = 0;
  let trimmedTasks = 0;

  const prepared = selectedWeeks.map((rawWeek, index) => {
    for (const task of rawWeek.tasks) {
      const token = typeof task === 'string'
        ? parseAiPlanTaskLine(task).date
        : isRecord(task)
          ? firstString(task, ['date', 'scheduledDate', 'day', 'when', 'startDate'])
          : '';
      if (token && !parseAiPlanDate(token, input.startDate, requestedWeeks)) droppedDates += 1;
    }

    const tasks = rawWeek.tasks
      .map((task, taskIndex) => normalizeTask(task, {
        startDate: input.startDate,
        durationWeeks: requestedWeeks,
        stamp,
        week: index + 1,
        index: taskIndex,
        locale: input.locale,
      }))
      .filter((task): task is PathfinderPlanTask => task !== null);
    if (tasks.length > MAX_TASKS_PER_WEEK) trimmedTasks += tasks.length - MAX_TASKS_PER_WEEK;
    return { rawWeek, tasks: tasks.slice(0, MAX_TASKS_PER_WEEK) };
  }).filter((entry) => entry.tasks.length > 0);

  const weeks: PathfinderPlanWeek[] = prepared.map((entry, index) => {
    const total = entry.tasks.reduce((sum, task) => sum + task.estimatedMinutes, 0);
    const phase = phasesFor(prepared.length)[index] ?? 'practice';
    return {
      week: index + 1,
      phase,
      title: clip(entry.rawWeek.title, 160) || (input.locale === 'zh'
        ? `第 ${index + 1} 周 · ${phaseLabel(phase, 'zh')}`
        : `Week ${index + 1} · ${phaseLabel(phase, 'en')}`),
      objective: clip(entry.rawWeek.objective, 500) || (input.locale === 'zh'
        ? '完成本周任务，并留下可检查的产出。'
        : 'Complete this week’s tasks and leave checkable output.'),
      estimatedMinutes: Math.max(5, total),
      tasks: entry.tasks,
    };
  });

  if (weeks.length === 0) {
    return {
      ok: false,
      message: input.locale === 'zh'
        ? '模型返回的任务都缺少可执行内容，请重试。'
        : 'Every task the model returned was empty. Please try again.',
    };
  }

  // 模型可能少给几周：此时会把 durationWeeks 收紧到实际周数，落在
  // 被砍掉那几周的日期必须一起丢弃，否则工作台会在「最后一天」之后
  // 仍显示一条未来任务。
  const actualRange = aiPlanDateRange(input.startDate, weeks.length);
  for (const week of weeks) {
    for (const task of week.tasks) {
      if (task.scheduledDate
        && (task.scheduledDate < actualRange.start || task.scheduledDate > actualRange.end)) {
        delete task.scheduledDate;
        droppedDates += 1;
      }
    }
  }

  if (weeks.length < requestedWeeks) {
    warnings.push(input.locale === 'zh'
      ? `模型只返回了 ${weeks.length} 周，已按实际周数保存。`
      : `The model returned ${weeks.length} week(s); the plan was saved with that many.`);
  }
  if (trimmedTasks > 0) {
    warnings.push(input.locale === 'zh'
      ? `每周最多保留 ${MAX_TASKS_PER_WEEK} 个任务，已忽略 ${trimmedTasks} 个超出部分。`
      : `At most ${MAX_TASKS_PER_WEEK} tasks per week are kept; ${trimmedTasks} extra task(s) were ignored.`);
  }
  if (droppedDates > 0) {
    warnings.push(input.locale === 'zh'
      ? `部分任务日期不在计划范围内，已忽略这些日期。`
      : 'Some task dates fell outside the plan window and were ignored.');
  }

  const durationWeeks = weeks.length;
  const goal = clip(input.goal, 80);
  const plan: PathfinderPlan = {
    version: 2,
    title: clip(input.locale === 'zh'
      ? `${goal} · ${durationWeeks} 周计划`
      : `${goal} · ${durationWeeks}-week plan`, 160),
    summary: input.locale === 'zh'
      ? `按每周约 ${input.weeklyHours} 小时、${LEVEL_LABELS.zh[input.level]}的水平安排；每周最多 7 个任务，导入后可逐项勾选完成。`
      : `Planned for about ${input.weeklyHours} hours per week at a ${LEVEL_LABELS.en[input.level]} level, with up to 7 tasks per week. Check tasks off after import.`,
    durationWeeks,
    source: 'ai',
    generatedAt: now.toISOString(),
    warnings: warnings.slice(0, 20),
    weeks,
  };

  const parsed = PathfinderPlanSchema.safeParse(plan);
  if (!parsed.success) {
    return {
      ok: false,
      message: input.locale === 'zh'
        ? `计划结构校验失败：${parsed.error.issues[0]?.message ?? '未知错误'}`
        : `The plan failed validation: ${parsed.error.issues[0]?.message ?? 'unknown error'}`,
    };
  }
  return { ok: true, plan: parsed.data };
}

function phaseLabel(phase: PathfinderPlanWeek['phase'], locale: 'zh' | 'en'): string {
  return {
    zh: { prepare: '准备', practice: '练习', 'real-action': '真实行动', deliver: '交付', review: '复盘' },
    en: { prepare: 'Prepare', practice: 'Practice', 'real-action': 'Act', deliver: 'Deliver', review: 'Review' },
  }[locale][phase];
}

/** 从模型回复里取出 JSON；容忍 ```json 代码块和前后解释文字。 */
export function extractAiPlanJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  try {
    return JSON.parse(candidate) as unknown;
  } catch {
    const first = candidate.indexOf('{');
    const last = candidate.lastIndexOf('}');
    if (first < 0 || last <= first) return null;
    try {
      return JSON.parse(candidate.slice(first, last + 1)) as unknown;
    } catch {
      return null;
    }
  }
}

/** 粘贴导入：先试 JSON，再试 Markdown / 纯文本清单。 */
export function parsePastedPlan(text: string, input: AiPlanInput & { now?: Date }): NormalizedPlanResult {
  const trimmed = text.trim();
  if (!trimmed) {
    return {
      ok: false,
      message: input.locale === 'zh' ? '粘贴内容为空。' : 'The pasted content is empty.',
    };
  }

  const json = extractAiPlanJson(trimmed);
  if (json) {
    const normalized = normalizeAiPlan(json, input);
    if (normalized.ok) return normalized;
  }

  const draft = parseMarkdownPlan(trimmed);
  if (!draft) {
    return {
      ok: false,
      message: input.locale === 'zh'
        ? '没有解析出周计划。请使用提示词返回的 JSON，或「第 1 周 / - 任务（30 分钟）」这样的清单。'
        : 'Could not parse a weekly plan. Paste the JSON from the prompt or a “Week 1 / - task (30 min)” outline.',
    };
  }
  return normalizeAiPlan(draft, input);
}

const WEEK_HEADING = /^\s*(?:#{1,6}\s*)?(?:\*\*)?\s*(?:第\s*([0-9一二三四五六七八九十]+)\s*周|week\s*(\d+)|(\d+)\s*周)\s*(?:\*\*)?\s*[:：-]?\s*(.*)$/i;
const TASK_LINE = /^\s*(?:[-*+]|\d+[.)、])\s+(.*)$/;

function parseMarkdownPlan(text: string): { title?: string; weeks: Array<{ title: string; tasks: string[] }> } | null {
  const lines = text.split(/\r?\n/);
  const weeks: Array<{ title: string; tasks: string[] }> = [];
  let current: { title: string; tasks: string[] } | null = null;
  let title = '';

  for (const line of lines) {
    if (!line.trim()) continue;
    const heading = line.match(WEEK_HEADING);
    if (heading) {
      const number = heading[1]
        ? (/^\d+$/.test(heading[1]) ? Number(heading[1]) : chineseNumber(heading[1]))
        : heading[2] ? Number(heading[2]) : Number(heading[3]);
      if (!number || number < 1 || number > 8) continue;
      current = { title: (heading[4] ?? '').replace(/^[·:：\-–—\s]+/, '').trim(), tasks: [] };
      weeks.push(current);
      continue;
    }
    const task = line.match(TASK_LINE);
    if (task && task[1].trim()) {
      if (!current) {
        current = { title: '', tasks: [] };
        weeks.push(current);
      }
      current.tasks.push(task[1].trim());
      continue;
    }
    if (!title && !current && !/^[#>*]/.test(line)) {
      title = line.trim();
    }
  }

  return weeks.length > 0 ? { title, weeks } : null;
}

/** 给站外 AI（豆包、ChatGPT 等）复制的提示词；不包含任何 Key。 */
export function buildAiPlanPrompt(input: AiPlanInput): string {
  const range = aiPlanDateRange(input.startDate, input.durationWeeks);
  const dateRule = input.durationWeeks === 1
    ? '每个任务都必须带 date，并在 4–7 天里分散安排，不要把所有任务堆在同一天。'
    : '请给第一周的每个任务带 date；后续周可以只写任务，不写 date。';
  const schema = `{
  "title": "计划标题",
  "summary": "一句话说明这份计划怎么安排",
  "weeks": [
    {
      "title": "第 1 周标题",
      "objective": "这一周要达成的结果",
      "tasks": [
        { "action": "具体动作", "minutes": 45, "date": "YYYY-MM-DD", "evidence": "怎么算完成" }
      ]
    }
  ]
}`;

  const taskRule = input.durationWeeks === 1
    ? `这一周按天安排 4–${MAX_TASKS_PER_WEEK} 个任务，分散在 4–7 天；不要把所有任务堆在同一天。`
    : input.durationWeeks > 8
      ? '每周 1–3 个具体任务，留出消化和复盘的时间；不要把每周排满。'
      : '每周 1–4 个具体任务。';
  const major = input.major?.trim();
  const majorLine = major
    ? `专业 / 方向：${major}。`
    : '专业 / 方向：未填写，请从目标判断；不要默认用户是计算机专业。';
  const disciplineRule = '不要默认计算机专业。若目标是法学、医学、商科、语言、艺术、教育等方向，按该方向真实的学习方式安排（例如案例阅读、临床轮转、刷题、作品集、口语或教学练习），不要套用编程项目模板。';

  if (input.locale === 'en') {
    return [
      'You are a study planner for a university student. Output one JSON object only — no Markdown fence, no explanation.',
      `Goal and current situation: ${input.goal}`,
      major
        ? `Major or field: ${major}.`
        : 'Major or field: not provided. Infer it from the goal; do not assume computer science.',
      `Plan window: ${input.durationWeeks} week(s), starting ${range.start} and ending ${range.end}; about ${input.weeklyHours} hours per week; level: ${LEVEL_LABELS.en[input.level]}.`,
      `Rules: exactly the requested number of weeks. ${input.durationWeeks === 1 ? `Schedule 4–${MAX_TASKS_PER_WEEK} tasks across 4–7 days this week; do not pile everything on one day.` : input.durationWeeks > 8 ? 'Use 1–3 concrete tasks per week so there is room to digest and review.' : 'Use 1–4 concrete tasks per week.'} Each task 15–180 minutes; total minutes per week should be close to the weekly hours; tasks must be specific and checkable; no generic advice.`,
      'Do not assume computer science. For law, medicine, business, languages, arts, education, and other fields, use that field’s real study methods (case reading, clinical rotations, problem sets, portfolio work, speaking practice, teaching practice, etc.) instead of programming-project templates.',
      dateRule,
      'Use this JSON shape:',
      schema,
      'Return JSON only.',
    ].join('\n');
  }

  return [
    '你是一名大学生的学习计划教练。只输出一个 JSON 对象，不要 Markdown 代码块，不要解释。',
    `目标与现状：${input.goal}`,
    majorLine,
    `计划范围：${input.durationWeeks} 周，从 ${range.start} 到 ${range.end}；每周大约 ${input.weeklyHours} 小时；当前水平：${LEVEL_LABELS.zh[input.level]}。`,
    `规则：周数必须等于要求；${taskRule}每个任务 15–180 分钟；每周任务总时长接近每周投入；任务要具体、可执行、有完成标准；不要写空泛建议。`,
    disciplineRule,
    dateRule,
    '请严格按这个 JSON 结构输出：',
    schema,
    '只输出 JSON。',
  ].join('\n');
}

export interface AiPlanChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

/** 站内生成用的对话消息。提示词与「复制提示词」共用同一套约束。 */
export function buildAiPlanMessages(input: AiPlanInput): AiPlanChatMessage[] {
  const prompt = buildAiPlanPrompt(input);
  const [first, ...rest] = prompt.split('\n');
  return [
    { role: 'system', content: first },
    { role: 'user', content: rest.join('\n') },
  ];
}
