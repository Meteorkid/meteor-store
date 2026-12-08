import { describe, expect, it } from 'vitest';
import { lseEconomicsPhdRounds } from '@/data/lse-economics-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('LSE MRes/PhD Economics round', () => {
  it('publishes the official 2027/28 deadline as a closed node', () => {
    expect(lseEconomicsPhdRounds).toHaveLength(1);
    const parsed = MastersRoundInputSchema.parse(lseEconomicsPhdRounds[0]);
    expect(parsed.status).toBe('published');
    expect(parsed.intakeYear).toBe(2027);
    expect(parsed.region).toBe('uk');
    expect(parsed.details.studyType).toBe('research');
    expect(parsed.details.deadlineStatus).toBe('confirmed');
    expect(parsed.details.deadlineOn).toBe('2026-12-03');
    expect(parsed.details.deadlineAt).toBeNull();
    expect(parsed.details.deadlineTimeZone).toBeNull();
    expect(parsed.details.openingState).toBe('closed');
    expect(parsed.details.officialUrl).toBe('https://www.lse.ac.uk/study-at-lse/graduate/mresphd-economics');
  });

  it('attaches to the verified LSE economics PhD P1 key', () => {
    const round = lseEconomicsPhdRounds[0];
    const key = programmeKeyFor(
      round.region,
      round.details.university,
      round.details.programme,
      round.details.studyType,
    );
    expect(key).toBe('p_uk_1jt2009');
    expect(verifiedAdmissionsProgrammes.some(item => item.key === key && item.kind === 'phd')).toBe(true);
  });

  it('does not claim a standalone LSE MPhil programme', () => {
    expect(lseEconomicsPhdRounds.every(round => round.details.programme !== 'MPhil in Economics')).toBe(true);
    expect(lseEconomicsPhdRounds[0].details.programme).toBe('MRes/PhD Economics');
  });
});
