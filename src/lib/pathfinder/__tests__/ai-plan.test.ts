import { describe, expect, it } from 'vitest';

import {
  aiPlanMaxTokens,
  buildAiPlanPrompt,
  normalizeAiPlan,
  parseAiPlanDate,
  parseAiPlanTaskLine,
  parsePastedPlan,
  type AiPlanInput,
} from '../ai-plan';
import { PathfinderPlanSchema } from '../schema';

const input: AiPlanInput & { now: Date } = {
  goal: '六周内准备好春季实习，补 SQL 并完成一个小项目',
  durationWeeks: 2,
  weeklyHours: 6,
  level: 'intermediate',
  startDate: '2026-12-05',
  locale: 'zh',
  now: new Date('2026-12-05T02:00:00.000Z'),
};

describe('AI 学习计划归一化', () => {
  it('把模型输出夹成可保存的计划：每周最多 7 个任务、日期在范围内', () => {
    const result = normalizeAiPlan({
      title: '实习准备',
      summary: '两周计划',
      weeks: [
        {
          title: '补基础',
          objective: '把 SQL 捡起来',
          tasks: [
            { action: '复习 SELECT 与 JOIN', minutes: 45, date: '2026-12-05', evidence: '能独立写出 5 条查询' },
            { action: '完成 10 道 SQL 题', minutes: 60, date: '2026-12-06' },
            { action: '整理错题', minutes: 30, date: '2026-12-06' },
            { action: '写项目 README 草稿', minutes: 40, date: '2026-12-07' },
            { action: '做一次模拟面试', minutes: 60, date: '2026-12-08' },
            { action: '复盘并补漏', minutes: 30, date: '2026-12-09' },
            { action: '准备简历初稿', minutes: 45, date: '2026-12-10' },
            { action: '多出来的任务', minutes: 20, date: '2026-12-11' },
          ],
        },
        {
          tasks: ['2026-12-12 做一套模拟面试（60 分钟）'],
        },
      ],
    }, input);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(PathfinderPlanSchema.safeParse(result.plan).success).toBe(true);
    expect(result.plan.source).toBe('ai');
    expect(result.plan.durationWeeks).toBe(2);
    expect(result.plan.weeks).toHaveLength(2);
    expect(result.plan.weeks[0].tasks).toHaveLength(7);
    expect(result.plan.weeks[0].tasks.every((task) => task.itemId === 'custom')).toBe(true);
    expect(result.plan.weeks[0].tasks[0].scheduledDate).toBe('2026-12-05');
    expect(result.plan.weeks[1].tasks[0].action).toContain('模拟面试');
    expect(result.plan.warnings.join('')).toContain('7 个任务');
  });

  it('模型少给几周时按实际周数保存，不补空周', () => {
    const result = normalizeAiPlan({
      weeks: [{ tasks: [{ action: '背单词', minutes: 30, date: '2026-12-05' }] }],
    }, input);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.plan.durationWeeks).toBe(1);
    expect(result.plan.weeks).toHaveLength(1);
    expect(result.plan.warnings.join('')).toContain('只返回了 1 周');
  });

  it('范围外的日期被丢弃而不是改写成别的日期', () => {
    const result = normalizeAiPlan({
      weeks: [{ tasks: [{ action: '提前做的任务', minutes: 30, date: '2026-11-01' }] }],
    }, input);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.plan.weeks[0].tasks[0].scheduledDate).toBeUndefined();
    expect(result.plan.warnings.join('')).toContain('日期');
  });

  it('少给周数时，落在被砍掉那周的日期也要丢弃', () => {
    const result = normalizeAiPlan({
      weeks: [{ tasks: [{ action: '第二周才该做的任务', minutes: 30, date: '2026-12-12' }] }],
    }, input);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.plan.durationWeeks).toBe(1);
    expect(result.plan.weeks[0].tasks[0].scheduledDate).toBeUndefined();
    expect(result.plan.warnings.join('')).toContain('日期');
  });

  it('没有任何可执行任务时明确失败', () => {
    const result = normalizeAiPlan({ weeks: [{ tasks: [{ minutes: 30 }] }] }, input);
    expect(result.ok).toBe(false);
  });

  it('空周不会留下断号', () => {
    const result = normalizeAiPlan({
      weeks: [
        { title: '空周', tasks: [] },
        { tasks: [{ action: '第二周才开始的练习', minutes: 30 }] },
      ],
    }, input);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.plan.weeks).toHaveLength(1);
    expect(result.plan.weeks[0].week).toBe(1);
    expect(result.plan.weeks[0].phase).toBe('practice');
  });
});

describe('AI 计划粘贴解析', () => {
  it('解析带代码块的 JSON', () => {
    const result = parsePastedPlan(`好的，下面是计划：
\`\`\`json
{"weeks":[{"title":"第一周","tasks":[{"action":"背 50 个词","minutes":30,"date":"2026-12-05"}]}]}
\`\`\`
请查收。`, input);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.plan.weeks[0].title).toBe('第一周');
    expect(result.plan.weeks[0].tasks[0].action).toBe('背 50 个词');
  });

  it('解析 Markdown 清单与日期、分钟', () => {
    const result = parsePastedPlan(`第 1 周 · 补基础
- 2026-12-05 背 50 个词（30 分钟）
- [ ] 做一套听力 60min
第 2 周 · 做项目
1. 12/08 写项目 README（45 分钟）
2. 复盘本周（20 分钟）`, input);

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.plan.weeks).toHaveLength(2);
    expect(result.plan.weeks[0].tasks[0].scheduledDate).toBe('2026-12-05');
    expect(result.plan.weeks[0].tasks[0].estimatedMinutes).toBe(30);
    expect(result.plan.weeks[0].tasks[1].estimatedMinutes).toBe(60);
    expect(result.plan.weeks[1].tasks[0].scheduledDate).toBe('2026-12-08');
  });

  it('无法识别的文本给出可操作的错误', () => {
    const result = parsePastedPlan('今天天气不错', input);
    expect(result.ok).toBe(false);
  });
});

describe('AI 计划日期与提示词', () => {
  it('相对日期按计划起始日计算，并限制在范围内', () => {
    expect(parseAiPlanDate('明天', '2026-12-05', 1)).toBe('2026-12-06');
    expect(parseAiPlanDate('2026-12-20', '2026-12-05', 1)).toBeNull();
    expect(parseAiPlanDate('12月7日', '2026-12-05', 1)).toBe('2026-12-07');
  });

  it('任务行拆出日期、动作与时长', () => {
    expect(parseAiPlanTaskLine('2026-12-06 做一套听力（1.5 小时）')).toEqual({
      action: '做一套听力', minutes: 90, date: '2026-12-06',
    });
  });

  it('提示词要求只输出 JSON，且带计划范围', () => {
    const prompt = buildAiPlanPrompt({ ...input, durationWeeks: 1 });
    expect(prompt).toContain('只输出 JSON');
    expect(prompt).toContain('2026-12-05');
    expect(prompt).toContain('2026-12-11');
    expect(prompt).toContain('每个任务都必须带 date');
  });

  it('支持 12 周长计划，并保留每一周', () => {
    const result = normalizeAiPlan({
      weeks: Array.from({ length: 12 }, (_, index) => ({
        tasks: [{ action: `第 ${index + 1} 周任务`, minutes: 30 }],
      })),
    }, { ...input, durationWeeks: 12 });

    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.plan.durationWeeks).toBe(12);
    expect(result.plan.weeks).toHaveLength(12);
    expect(PathfinderPlanSchema.safeParse(result.plan).success).toBe(true);
  });

  it('把专业方向写进提示词，并明确不默认计算机专业', () => {
    const prompt = buildAiPlanPrompt({ ...input, durationWeeks: 16, major: '法学' });
    expect(prompt).toContain('法学');
    expect(prompt).toContain('不要默认计算机专业');
    expect(prompt).toContain('1–3 个具体任务');
  });

  it('未填专业时要求模型从目标判断，不能默认计算机', () => {
    const prompt = buildAiPlanPrompt({ ...input, major: undefined });
    expect(prompt).toContain('不要默认用户是计算机专业');
  });

  it('长计划使用更高 token 上限，短计划保持原上限', () => {
    expect(aiPlanMaxTokens(8)).toBe(2_600);
    expect(aiPlanMaxTokens(9)).toBe(5_200);
    expect(aiPlanMaxTokens(16)).toBe(5_200);
  });
});
