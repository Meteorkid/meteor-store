import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds3 } from '@/data/uk-cs-phd-rounds-3';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Nottingham and Sheffield CS PhD 2027 rounds', () => {
  it('keeps both as rolling applications without inventing a deadline', () => {
    expect(ukCsPhdRounds3).toHaveLength(2);
    expect(new Set(ukCsPhdRounds3.map(round => round.id)).size).toBe(2);
    for (const round of ukCsPhdRounds3) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.details.studyType).toBe('research');
      expect(round.details.deadlineStatus).toBe('unannounced');
      expect(round.details.deadlineOn).toBeNull();
      expect(round.details.rolling).toBe(true);
      expect(round.details.openingState).toBe('open');
      expect(round.details.officialUrl).toContain('https://');
    }
  });
});
