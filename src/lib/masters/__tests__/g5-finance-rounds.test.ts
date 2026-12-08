import { describe, expect, it } from 'vitest';
import { g5FinanceRounds } from '@/data/g5-finance-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('G5 finance rounds', () => {
  it('publishes only parsed, uniquely identified 2027/28 rounds', () => {
    expect(g5FinanceRounds).toHaveLength(8);
    for (const round of g5FinanceRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('uk');
      expect(['confirmed', 'unannounced']).toContain(parsed.details.deadlineStatus);
      if (parsed.details.deadlineStatus === 'confirmed') {
        expect(parsed.details.deadlineOn).toBeTruthy();
        expect(parsed.details.deadlineTimeZone).toBe('Europe/London');
      }
    }
    const ids = g5FinanceRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps each school timeline in official order', () => {
    expect(g5FinanceRounds
      .filter(round => round.id?.startsWith('cambridge-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2027-05-31']);
    expect(g5FinanceRounds
      .filter(round => round.id?.startsWith('imperial-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-09-28', '2027-01-19', '2027-03-11', '2027-04-29']);
    expect(g5FinanceRounds
      .filter(round => round.id?.startsWith('lse-'))
      .map(round => round.details.deadlineOn)
    ).toEqual([null]);
    expect(g5FinanceRounds
      .filter(round => round.id?.startsWith('ucl-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2027-06-25', '2027-08-27']);
  });

  it('keeps deadline instants consistent with London local dates', () => {
    const imperial = g5FinanceRounds.filter(round => round.id === 'imperial-mscfin-2027-round-1')[0];
    expect(imperial.details.deadlineAt).toBe('2026-09-28T23:59:00+01:00');
    const uclVisa = g5FinanceRounds.filter(round => round.id === 'ucl-mscfin-2027-visa')[0];
    expect(uclVisa.details.deadlineAt).toBe('2027-06-25T17:00:00+01:00');
    expect(uclVisa.details.applicantGroup).toContain('需要学生签证');
  });
});
