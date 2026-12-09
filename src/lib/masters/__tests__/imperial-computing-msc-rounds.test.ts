import { describe, expect, it } from 'vitest';
import { imperialComputingMscRounds } from '@/data/imperial-computing-msc-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('Imperial Computing MSc 2027 staged rounds', () => {
  it('parses ten official rounds for AI and Computing', () => {
    expect(imperialComputingMscRounds).toHaveLength(10);
    for (const round of imperialComputingMscRounds) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
    }
  });

  it('keeps the final non-visa round restricted and the January round open', () => {
    const ai = imperialComputingMscRounds.filter(row => row.details.programme === 'MSc in Artificial Intelligence');
    expect(ai).toHaveLength(5);
    expect(ai[0].details.openingState).toBe('open');
    expect(ai[0].details.deadlineAt).toBe('2027-01-06T23:59:00+00:00');
    expect(ai.at(-1)?.details.applicantGroup).toContain('NON-visa nationals');
    expect(ai.at(-1)?.details.deadlineAt).toBe('2027-08-18T23:59:00+01:00');
  });

  it('maps to verified Imperial P1 keys', () => {
    for (const round of imperialComputingMscRounds) {
      const key = programmeKeyFor(round.region, round.details.university, round.details.programme, round.details.studyType);
      expect(['p_uk_13eqydl', 'p_uk_c1mcay']).toContain(key);
      expect(verifiedAdmissionsProgrammes.some(item => item.key === key && item.kind === 'masters')).toBe(true);
    }
  });
});
