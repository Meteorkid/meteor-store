import { describe, expect, it } from 'vitest';
import { g5EconomicsRounds } from '@/data/g5-economics-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('G5 economics rounds', () => {
  it('publishes only parsed, uniquely identified 2027/28 rounds', () => {
    expect(g5EconomicsRounds).toHaveLength(9);
    for (const round of g5EconomicsRounds) {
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
    const ids = g5EconomicsRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('attaches every round to the verified P1 programme key', () => {
    const p1Keys = new Set(verifiedAdmissionsProgrammes.map(item => item.key));
    for (const round of g5EconomicsRounds) {
      const key = programmeKeyFor(
        round.region,
        round.details.university,
        round.details.programme,
        round.details.studyType,
      );
      expect(p1Keys.has(key)).toBe(true);
    }
  });

  it('keeps each school timeline in official order', () => {
    expect(g5EconomicsRounds
      .filter(round => round.id?.startsWith('oxford-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2027-01-26', '2027-03-02']);
    expect(g5EconomicsRounds
      .filter(round => round.id?.startsWith('cambridge-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2027-02-02']);
    expect(g5EconomicsRounds
      .filter(round => round.id?.startsWith('lse-'))
      .map(round => round.details.deadlineOn)
    ).toEqual([null]);
    expect(g5EconomicsRounds
      .filter(round => round.id?.startsWith('ucl-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2027-05-21']);
    expect(g5EconomicsRounds
      .filter(round => round.id?.startsWith('imperial-'))
      .map(round => round.details.deadlineOn)
    ).toEqual(['2026-09-29', '2027-01-06', '2027-03-10', '2027-04-28']);
  });

  it('marks only officially open programmes as open', () => {
    for (const id of [
      'oxford-mphil-econ-2027-scholarship',
      'cambridge-mphil-econ-2027-final',
      'lse-mscecon-2027-rolling',
      'imperial-mscesb-2027-round-1',
    ]) {
      expect(g5EconomicsRounds.find(round => round.id === id)?.details.openingState).toBe('open');
    }
    expect(g5EconomicsRounds.find(round => round.id === 'ucl-mscecon-2027-final')?.details.openingState).toBe('unknown');
  });

  it('keeps deadline instants consistent with London local dates', () => {
    const oxford = g5EconomicsRounds.find(round => round.id === 'oxford-mphil-econ-2027-scholarship')!;
    expect(oxford.details.deadlineAt).toBe('2027-01-26T12:00:00+00:00');
    const cambridge = g5EconomicsRounds.find(round => round.id === 'cambridge-mphil-econ-2027-final')!;
    expect(cambridge.details.deadlineAt).toBe('2027-02-02T23:59:00+00:00');
    const ucl = g5EconomicsRounds.find(round => round.id === 'ucl-mscecon-2027-final')!;
    expect(ucl.details.deadlineAt).toBe('2027-05-21T17:00:00+01:00');
    const lse = g5EconomicsRounds.find(round => round.id === 'lse-mscecon-2027-rolling')!;
    expect(lse.details.deadlineStatus).toBe('unannounced');
    expect(lse.details.rolling).toBe(true);
  });
});
