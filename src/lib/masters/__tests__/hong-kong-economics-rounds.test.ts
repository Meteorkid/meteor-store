import { describe, expect, it } from 'vitest';
import { hongKongEconomicsRounds } from '@/data/hong-kong-economics-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Hong Kong economics rounds', () => {
  it('publishes only parsed, uniquely identified 2027/28 rounds', () => {
    expect(hongKongEconomicsRounds).toHaveLength(9);
    for (const round of hongKongEconomicsRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('hong-kong');
      expect(parsed.details.deadlineStatus).toBe('confirmed');
      expect(parsed.details.deadlineOn).toBeTruthy();
    }
    const ids = hongKongEconomicsRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps each school timeline in official order', () => {
    expect(hongKongEconomicsRounds
      .filter(round => round.id?.startsWith('hku-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-07-24', '2026-09-28', '2026-12-04', '2027-02-26']);
    expect(hongKongEconomicsRounds
      .filter(round => round.id?.startsWith('cuhk-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-10-12', '2026-12-14', '2027-02-22']);
    expect(hongKongEconomicsRounds
      .filter(round => round.id?.startsWith('hkust-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-08-15', '2027-02-15']);
  });

  it('matches the programme names used in the verified P1 entries', () => {
    expect(new Set(hongKongEconomicsRounds.map(round => round.details.programme))).toEqual(new Set([
      'Master of Economics',
      'MSc in Economics',
    ]));
  });
});
