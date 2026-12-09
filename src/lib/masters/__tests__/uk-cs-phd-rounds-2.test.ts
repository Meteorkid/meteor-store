import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds2 } from '@/data/uk-cs-phd-rounds-2';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Bristol, Warwick and Glasgow CS PhD 2027 rounds', () => {
  it('keeps the three application and funding dates explicit', () => {
    expect(ukCsPhdRounds2).toHaveLength(3);
    expect(new Set(ukCsPhdRounds2.map(round => round.id)).size).toBe(3);
    for (const round of ukCsPhdRounds2) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.details.studyType).toBe('research');
      expect(round.details.deadlineStatus).toBe('confirmed');
      expect(round.details.openingState).toBe('open');
      expect(round.details.officialUrl).toContain('https://');
    }
    const bristol = ukCsPhdRounds2.find(round => round.id === 'bristol-cs-phd-2027-overseas')!;
    expect(bristol.details.deadlineOn).toBe('2027-07-31');
    expect(bristol.details.eventType).toBe('application');
    expect(bristol.details.rolling).toBe(false);
    const warwick = ukCsPhdRounds2.find(round => round.id === 'warwick-cs-phd-2027-visa')!;
    expect(warwick.details.deadlineOn).toBe('2027-08-02');
    expect(warwick.details.eventType).toBe('application');
    expect(warwick.details.rolling).toBe(false);
    const glasgow = ukCsPhdRounds2.find(round => round.id === 'glasgow-cs-phd-2027-funding')!;
    expect(glasgow.details.deadlineOn).toBe('2027-01-31');
    expect(glasgow.details.eventType).toBe('scholarship');
    expect(glasgow.details.rolling).toBe(true);
    expect(glasgow.details.deadlineText).toContain('普通入学');
  });
});
