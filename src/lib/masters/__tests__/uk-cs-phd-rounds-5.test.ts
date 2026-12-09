import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds5 } from '@/data/uk-cs-phd-rounds-5';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Birmingham and York CS PhD 2027 rounds', () => {
  it('keeps both programmes rolling without inventing a hard deadline', () => {
    expect(ukCsPhdRounds5).toHaveLength(2);
    expect(new Set(ukCsPhdRounds5.map(round => round.id)).size).toBe(2);
    for (const round of ukCsPhdRounds5) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.details.studyType).toBe('research');
      expect(round.details.openingState).toBe('open');
      expect(round.details.deadlineStatus).toBe('unannounced');
      expect(round.details.deadlineOn).toBeNull();
      expect(round.details.rolling).toBe(true);
      expect(round.details.officialUrl).toContain('https://');
    }
    const birmingham = ukCsPhdRounds5.find(round => round.id === 'birmingham-cs-phd-2027-september')!;
    expect(birmingham.details.deadlineText).toContain('2027-06-01');
    expect(birmingham.details.mayCloseEarly).toBe(true);
    const york = ukCsPhdRounds5.find(round => round.id === 'york-cs-phd-2027-rolling')!;
    expect(york.details.deadlineText).toContain('3 个月');
    expect(york.details.mayCloseEarly).toBe(false);
  });
});
