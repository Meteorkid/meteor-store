import { describe, expect, it } from 'vitest';
import { cambridgeCsPhdRounds } from '@/data/cambridge-cs-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('Cambridge PhD Computer Science 2027 rounds', () => {
  it('keeps funding and final deadlines separate', () => {
    expect(cambridgeCsPhdRounds).toHaveLength(2);
    const parsed = cambridgeCsPhdRounds.map(round => MastersRoundInputSchema.parse(round));
    const funding = parsed.find(round => round.id === 'cambridge-cs-phd-2027-funding')!;
    const final = parsed.find(round => round.id === 'cambridge-cs-phd-2027-final')!;
    expect(funding.details.deadlineOn).toBe('2026-12-08');
    expect(funding.details.openingState).toBe('closed');
    expect(final.details.deadlineOn).toBe('2027-05-13');
    expect(final.details.openingState).toBe('open');
  });

  it('maps to the verified Cambridge CS PhD P1 key', () => {
    for (const round of cambridgeCsPhdRounds) {
      const key = programmeKeyFor(round.region, round.details.university, round.details.programme, round.details.studyType);
      expect(key).toBe('p_uk_12g7b79');
      expect(verifiedAdmissionsProgrammes.some(item => item.key === key && item.kind === 'phd')).toBe(true);
    }
  });
});
