import { describe, expect, it } from 'vitest';
import { oxfordDphilEconomicsRounds } from '@/data/oxford-dphil-economics-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('Oxford DPhil Economics round', () => {
  it('publishes the official open 2027/28 final deadline', () => {
    expect(oxfordDphilEconomicsRounds).toHaveLength(1);
    const parsed = MastersRoundInputSchema.parse(oxfordDphilEconomicsRounds[0]);
    expect(parsed.status).toBe('published');
    expect(parsed.intakeYear).toBe(2027);
    expect(parsed.region).toBe('uk');
    expect(parsed.details.studyType).toBe('research');
    expect(parsed.details.deadlineStatus).toBe('confirmed');
    expect(parsed.details.deadlineOn).toBe('2027-01-26');
    expect(parsed.details.deadlineAt).toBe('2027-01-26T12:00:00+00:00');
    expect(parsed.details.deadlineTimeZone).toBe('Europe/London');
    expect(parsed.details.openingState).toBe('open');
  });

  it('attaches to the verified Oxford economics DPhil P1 key', () => {
    const round = oxfordDphilEconomicsRounds[0];
    const key = programmeKeyFor(
      round.region,
      round.details.university,
      round.details.programme,
      round.details.studyType,
    );
    expect(key).toBe('p_uk_1s3437l');
    expect(verifiedAdmissionsProgrammes.some(item => item.key === key && item.kind === 'phd')).toBe(true);
  });
});
