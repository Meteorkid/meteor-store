import { describe, expect, it } from 'vitest';
import { manchesterMastersRounds } from '@/data/manchester-masters-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Manchester masters rounds', () => {
  it('publishes only parsed, uniquely identified 2027 rounds', () => {
    expect(manchesterMastersRounds).toHaveLength(12);
    for (const round of manchesterMastersRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('uk');
      expect(parsed.details.deadlineStatus).toBe('confirmed');
      expect(parsed.details.deadlineOn).toBeTruthy();
    }
    const ids = manchesterMastersRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the Data Science stages distinct from the ACS/AI stages', () => {
    const acs = manchesterMastersRounds.filter(round => round.id?.startsWith('manchester-acs-'));
    const ds = manchesterMastersRounds.filter(round => round.id?.startsWith('manchester-ds-'));
    expect(acs.map(round => round.details.deadlineOn)).toEqual([
      '2026-11-06', '2027-01-01', '2027-02-26', '2027-05-21',
    ]);
    expect(ds.map(round => round.details.deadlineOn)).toEqual([
      '2026-12-06', '2027-03-01', '2027-05-04', '2027-07-04',
    ]);
  });
});
