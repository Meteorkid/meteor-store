import { describe, expect, it } from 'vitest';
import { hongKongFinanceRounds } from '@/data/hong-kong-finance-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Hong Kong finance rounds', () => {
  it('publishes only parsed, uniquely identified 2027/28 rounds', () => {
    expect(hongKongFinanceRounds).toHaveLength(9);
    for (const round of hongKongFinanceRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('hong-kong');
      expect(parsed.details.deadlineStatus).toBe('confirmed');
      expect(parsed.details.deadlineOn).toBeTruthy();
    }
    const ids = hongKongFinanceRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps each school timeline in official order', () => {
    expect(hongKongFinanceRounds
      .filter(round => round.id?.startsWith('hku-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-07-24', '2026-09-28', '2026-12-04']);
    expect(hongKongFinanceRounds
      .filter(round => round.id?.startsWith('cuhk-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2027-03-31']);
    expect(hongKongFinanceRounds
      .filter(round => round.id?.startsWith('hkust-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-08-15', '2026-10-11', '2026-11-29', '2027-01-10', '2027-02-28']);
  });

  it('uses the official HKU award title and 2-year mode', () => {
    const hku = hongKongFinanceRounds.filter(round => round.id?.startsWith('hku-'));
    expect(new Set(hku.map(round => round.details.programme))).toEqual(new Set(['Master of Finance']));
    expect(new Set(hku.map(round => round.details.studyMode))).toEqual(new Set(['全日制 2 年']));
  });
});
