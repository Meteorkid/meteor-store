import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds8 } from '@/data/uk-cs-phd-rounds-8';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Imperial and UCL Computer Science PhD 2027 rounds', () => {
  it('keeps Imperial rolling applications separate from funding review deadlines', () => {
    const rolling = ukCsPhdRounds8.find(round => round.id === 'imperial-cs-phd-2027-rolling')!;
    expect(() => MastersRoundInputSchema.parse(rolling)).not.toThrow();
    expect(rolling.details.university).toBe('Imperial College London');
    expect(rolling.details.programme).toBe('Computing Research PhD');
    expect(rolling.details.studyType).toBe('research');
    expect(rolling.details.deadlineStatus).toBe('unannounced');
    expect(rolling.details.deadlineOn).toBeNull();
    expect(rolling.details.rolling).toBe(true);
    expect(rolling.details.deadlineText).toContain('无统一申请截止');

    const february = ukCsPhdRounds8.find(round => round.id === 'imperial-cs-phd-2027-funding-feb')!;
    expect(() => MastersRoundInputSchema.parse(february)).not.toThrow();
    expect(february.details.eventType).toBe('scholarship');
    expect(february.details.deadlineStatus).toBe('confirmed');
    expect(february.details.deadlineOn).toBe('2027-02-01');
    expect(february.details.deadlineTimeZone).toBe('Europe/London');

    const april = ukCsPhdRounds8.find(round => round.id === 'imperial-cs-phd-2027-funding-apr')!;
    expect(april.details.deadlineOn).toBe('2027-04-01');
    expect(april.details.deadlineText).toContain('最后一轮');
  });

  it('keeps UCL rolling admission separate from the scholarship deadline', () => {
    const rolling = ukCsPhdRounds8.find(round => round.id === 'ucl-cs-phd-2027-rolling')!;
    expect(() => MastersRoundInputSchema.parse(rolling)).not.toThrow();
    expect(rolling.details.university).toBe('University College London');
    expect(rolling.details.programme).toBe('Computer Science (4 Year Programme) MPhil/PhD');
    expect(rolling.details.studyMode).toContain('全日制 4 年');
    expect(rolling.details.deadlineStatus).toBe('unannounced');
    expect(rolling.details.rolling).toBe(true);
    expect(rolling.details.officialUrl).toContain('ucl.ac.uk');

    const scholarship = ukCsPhdRounds8.find(round => round.id === 'ucl-cs-phd-2027-res-scholarship')!;
    expect(() => MastersRoundInputSchema.parse(scholarship)).not.toThrow();
    expect(scholarship.details.eventType).toBe('scholarship');
    expect(scholarship.details.deadlineStatus).toBe('confirmed');
    expect(scholarship.details.deadlineOn).toBe('2027-01-08');
    expect(scholarship.details.deadlineText).toContain('常规博士申请另按滚动受理');
    expect(scholarship.details.sourceNote).toContain('不是常规博士申请的统一截止');
    expect(scholarship.details.officialUrl).toContain('computer-science-mphilphd');
  });
});
