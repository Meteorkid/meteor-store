import { describe, expect, it } from 'vitest';
import { utsCsPhdRounds } from '@/data/australia-uts-cs-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('UTS Computer Science PhD 2027 rounds', () => {
  it('keeps rolling admission separate from scholarship closing dates', () => {
    const rolling = utsCsPhdRounds.find(round => round.id === 'uts-cs-phd-2027-rolling')!;
    expect(() => MastersRoundInputSchema.parse(rolling)).not.toThrow();
    expect(rolling.details.university).toBe('University of Technology Sydney');
    expect(rolling.details.programme).toBe('Doctor of Philosophy (PhD Thesis: Computer Science)');
    expect(rolling.details.studyType).toBe('research');
    expect(rolling.details.studyMode).toContain('全日制 4 年');
    expect(rolling.details.deadlineStatus).toBe('unannounced');
    expect(rolling.details.deadlineOn).toBeNull();
    expect(rolling.details.rolling).toBe(true);
    expect(rolling.details.deadlineText).toContain('无统一申请截止');
    expect(rolling.details.sourceNote).toContain('2026-10-07');
    expect(rolling.details.sourceNote).toContain('2027-06-02');
    expect(rolling.details.officialUrl).toContain('uts.edu.au');
  });
});
