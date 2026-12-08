import { describe, expect, it } from 'vitest';
import { hongKongBaRounds } from '@/data/hong-kong-ba-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Hong Kong business analytics rounds', () => {
  it('publishes only parsed, uniquely identified 2027/28 rounds', () => {
    expect(hongKongBaRounds).toHaveLength(7);
    for (const round of hongKongBaRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('hong-kong');
      expect(parsed.details.deadlineStatus).toBe('confirmed');
      expect(parsed.details.deadlineOn).toBeTruthy();
    }
    const ids = hongKongBaRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps each school timeline in official order', () => {
    expect(hongKongBaRounds
      .filter(round => round.id?.startsWith('hku-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-07-24', '2026-09-28']);
    expect(hongKongBaRounds
      .filter(round => round.id?.startsWith('hkust-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-10-11', '2026-11-29', '2027-01-10']);
    expect(hongKongBaRounds
      .filter(round => round.id?.startsWith('cuhk-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-07-31', '2027-03-31']);
  });

  it('does not duplicate the rounds already stored elsewhere', () => {
    const ids = new Set(hongKongBaRounds.map(round => round.id));
    expect(ids.has('hku-mscba-2027-round-2')).toBe(false);
    expect(ids.has('hkust-mscba-2027-final')).toBe(false);
  });
});
