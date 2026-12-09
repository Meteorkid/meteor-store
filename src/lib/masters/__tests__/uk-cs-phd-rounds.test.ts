import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds } from '@/data/uk-cs-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Manchester and KCL CS PhD 2027 rounds', () => {
  it('keeps Manchester rolling and KCL funding date explicit', () => {
    expect(ukCsPhdRounds).toHaveLength(2);
    expect(new Set(ukCsPhdRounds.map(round => round.id)).size).toBe(2);
    for (const round of ukCsPhdRounds) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.details.studyType).toBe('research');
      expect(round.details.officialUrl).toContain('https://');
    }
    const manchester = ukCsPhdRounds.find(round => round.id === 'manchester-cs-phd-2027-rolling')!;
    expect(manchester.details.rolling).toBe(true);
    expect(manchester.details.deadlineStatus).toBe('unannounced');
    expect(manchester.details.deadlineOn).toBeNull();
    expect(manchester.details.openingState).toBe('open');
    const kcl = ukCsPhdRounds.find(round => round.id === 'kcl-cs-phd-2027-funding')!;
    expect(kcl.details.deadlineStatus).toBe('confirmed');
    expect(kcl.details.deadlineOn).toBe('2027-01-15');
    expect(kcl.details.rolling).toBe(true);
    expect(kcl.details.eventType).toBe('scholarship');
  });
});
