import { describe, expect, it } from 'vitest';
import { hongKongAccountingRounds } from '@/data/hong-kong-accounting-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Hong Kong accounting rounds', () => {
  it('publishes only parsed, uniquely identified 2027/28 rounds', () => {
    expect(hongKongAccountingRounds).toHaveLength(7);
    for (const round of hongKongAccountingRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('hong-kong');
      expect(parsed.details.deadlineStatus).toBe('confirmed');
      expect(parsed.details.deadlineOn).toBeTruthy();
    }
    const ids = hongKongAccountingRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps each school timeline in official order', () => {
    expect(hongKongAccountingRounds
      .filter(round => round.id?.startsWith('hku-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-07-24', '2026-09-28', '2026-12-04', '2027-02-26']);
    expect(hongKongAccountingRounds
      .filter(round => round.id?.startsWith('cuhk-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2027-03-31']);
    expect(hongKongAccountingRounds
      .filter(round => round.id?.startsWith('hkust-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-08-15', '2027-04-01']);
  });
});
