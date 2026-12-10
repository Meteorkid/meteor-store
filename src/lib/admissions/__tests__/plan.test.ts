import { describe, expect, it } from 'vitest';
import { PLAN_TASK_TEMPLATES, buildPlanTaskInputs, planTargets, shiftDate } from '../plan';

describe('申请计划模板', () => {
  it('以最近截止日为锚点倒推关键任务', () => {
    const tasks = buildPlanTaskInputs('2027-01-31');
    const byKey = Object.fromEntries(tasks.map(task => [task.taskKey, task]));
    expect(byKey['language-test'].dueOn).toBe('2026-12-02');
    expect(byKey.transcript.dueOn).toBe('2026-12-17');
    expect(byKey.submit.dueOn).toBe('2027-01-17');
    expect(byKey.interview.dueOn).toBe('2027-02-14');
    expect(byKey.visa.dueOn).toBe('2027-04-01');
    expect(PLAN_TASK_TEMPLATES).toHaveLength(9);
  });

  it('没有截止日期时只生成占位任务，不编造日期', () => {
    const tasks = buildPlanTaskInputs(null);
    expect(tasks).toHaveLength(9);
    expect(tasks.every(task => task.dueOn === null)).toBe(true);
  });

  it('没有轮次的已选项目仍进入计划目标，不因查不到截止日期消失', () => {
    const targets = planTargets(['with-round', 'no-round'], [
      { key: 'with-round', nextRound: { details: { deadlineOn: '2027-01-31' } } },
    ]);
    expect(targets).toEqual([
      { key: 'with-round', deadlineOn: '2027-01-31' },
      { key: 'no-round', deadlineOn: null },
    ]);
    expect(buildPlanTaskInputs(targets[1].deadlineOn)).toHaveLength(9);
  });

  it('跨月与跨年都按 UTC 日期计算', () => {
    expect(shiftDate('2027-01-31', 1)).toBe('2027-02-01');
    expect(shiftDate('2026-12-31', 1)).toBe('2027-01-01');
    expect(shiftDate('2026-01-01', -1)).toBe('2025-12-31');
  });
});
