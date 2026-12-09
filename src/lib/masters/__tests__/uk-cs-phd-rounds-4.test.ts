import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds4 } from '@/data/uk-cs-phd-rounds-4';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('St Andrews and Bath CS PhD 2027 rounds', () => {
  it('keeps St Andrews rolling and Bath September deadline explicit', () => {
    expect(ukCsPhdRounds4).toHaveLength(2);
    expect(new Set(ukCsPhdRounds4.map(round => round.id)).size).toBe(2);
    for (const round of ukCsPhdRounds4) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.details.studyType).toBe('research');
      expect(round.details.openingState).toBe('open');
      expect(round.details.officialUrl).toContain('https://');
    }
    const stAndrews = ukCsPhdRounds4.find(round => round.id === 'st-andrews-cs-phd-2027-rolling')!;
    expect(stAndrews.details.deadlineStatus).toBe('unannounced');
    expect(stAndrews.details.deadlineOn).toBeNull();
    expect(stAndrews.details.rolling).toBe(true);
    const bath = ukCsPhdRounds4.find(round => round.id === 'bath-cs-phd-2027-september')!;
    expect(bath.details.deadlineStatus).toBe('confirmed');
    expect(bath.details.deadlineOn).toBe('2027-06-30');
    expect(bath.details.rolling).toBe(false);
    expect(bath.details.deadlineText).toContain('3 个月');
  });
});
