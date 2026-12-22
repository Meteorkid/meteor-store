import { describe, expect, it } from 'vitest';
import { buildOutreachDraft } from '../outreach';

const supervisor = {
  name: 'Wei Chen',
  title: 'Professor',
  university: 'Example University',
  researchAreas: ['Artificial Intelligence', 'Computer Vision', 'Robotics'],
  recentWork: 'Efficient vision models for edge devices.',
  acceptingStatus: 'unknown' as const,
};

describe('导师联系提纲', () => {
  it('使用研究方向命中项并询问名额，不编造经历', () => {
    const draft = buildOutreachDraft(supervisor, { researchInterests: '人工智能', targetIntake: '2027 Fall', publications: '' }, 'zh');
    expect(draft).toContain('Wei Chen 老师');
    expect(draft).toContain('2027 Fall');
    expect(draft).toContain('人工智能');
    expect(draft).toContain('Artificial Intelligence');
    expect(draft).toContain('是否计划招收研究生');
    expect(draft).toContain('Efficient vision models');
    expect(draft).not.toContain('论文发表');
  });

  it('没有个人条件时提示补研究方向，仍可生成英文提纲', () => {
    const draft = buildOutreachDraft(supervisor, null, 'en');
    expect(draft).toContain('Dear Professor Wei Chen');
    expect(draft).toContain('(add your research interests)');
    expect(draft).toContain('whether you plan to take research students');
  });

  it('没有近期工作时省略相关句子', () => {
    const draft = buildOutreachDraft({ ...supervisor, recentWork: '' }, { researchInterests: 'Robotics', targetIntake: '', publications: '' }, 'zh');
    expect(draft).not.toContain('我也留意到您近期的工作');
    expect(draft).toContain('Robotics');
  });
});