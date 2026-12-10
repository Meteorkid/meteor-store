import { describe, expect, it } from 'vitest';
import { monashItPhdRounds } from '@/data/australia-monash-it-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Monash Information Technology PhD 2027 rounds', () => {
  it('keeps year-round admission separate from scholarship rounds', () => {
    const rolling = monashItPhdRounds.find(round => round.id === 'monash-it-phd-2027-rolling')!;
    expect(() => MastersRoundInputSchema.parse(rolling)).not.toThrow();
    expect(rolling.details.university).toBe('Monash University');
    expect(rolling.details.programme).toBe('Doctor of Philosophy (Faculty of Information Technology)');
    expect(rolling.details.studyType).toBe('research');
    expect(rolling.details.studyMode).toContain('3–4 年');
    expect(rolling.details.deadlineStatus).toBe('unannounced');
    expect(rolling.details.deadlineOn).toBeNull();
    expect(rolling.details.rolling).toBe(true);
    expect(rolling.details.deadlineText).toContain('无统一课程截止');
    expect(rolling.details.sourceNote).toContain('EOI');
    expect(rolling.details.sourceNote).toContain('2 月 28 日');
    expect(rolling.details.sourceNote).toContain('3 月 31 日');
    expect(rolling.details.officialUrl).toContain('monash.edu');
  });
});
