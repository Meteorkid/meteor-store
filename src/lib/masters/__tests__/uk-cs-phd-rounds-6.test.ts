import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds6 } from '@/data/uk-cs-phd-rounds-6';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Exeter and Liverpool CS PhD 2027 rounds', () => {
  it('keeps Exeter September deadline and Liverpool rolling intake explicit', () => {
    expect(ukCsPhdRounds6).toHaveLength(2);
    expect(new Set(ukCsPhdRounds6.map(round => round.id)).size).toBe(2);
    for (const round of ukCsPhdRounds6) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.details.studyType).toBe('research');
      expect(round.details.openingState).toBe('open');
      expect(round.details.officialUrl).toContain('https://');
    }
    const exeter = ukCsPhdRounds6.find(round => round.id === 'exeter-cs-phd-2027-september')!;
    expect(exeter.details.deadlineStatus).toBe('confirmed');
    expect(exeter.details.deadlineOn).toBe('2027-06-30');
    expect(exeter.details.rolling).toBe(false);
    const liverpool = ukCsPhdRounds6.find(round => round.id === 'liverpool-cs-phd-2027-rolling')!;
    expect(liverpool.details.deadlineStatus).toBe('unannounced');
    expect(liverpool.details.deadlineOn).toBeNull();
    expect(liverpool.details.rolling).toBe(true);
    expect(liverpool.details.deadlineText).toContain('全年');
  });
});
