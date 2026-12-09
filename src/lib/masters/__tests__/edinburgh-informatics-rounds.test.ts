import { describe, expect, it } from 'vitest';
import { edinburghInformaticsRounds } from '@/data/edinburgh-informatics-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('Edinburgh Informatics 2027 rounds', () => {
  it('parses seven official deadline rows', () => {
    expect(edinburghInformaticsRounds).toHaveLength(7);
    for (const round of edinburghInformaticsRounds) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
    }
  });

  it('keeps the AI single deadline distinct from the 31 March Informatics deadline', () => {
    const ai = edinburghInformaticsRounds.filter(row => row.details.programme === 'MSc in Artificial Intelligence');
    expect(ai).toHaveLength(1);
    expect(ai[0].details.deadlineOn).toBe('2027-03-30');
    const cs = edinburghInformaticsRounds.filter(row => row.details.programme === 'MSc in Computer Science');
    expect(cs.map(row => row.details.deadlineOn)).toEqual(['2027-03-31', '2027-05-31']);
  });

  it('maps every round to a verified Edinburgh P1 key', () => {
    for (const round of edinburghInformaticsRounds) {
      const key = programmeKeyFor(
        round.region,
        round.details.university,
        round.details.programme,
        round.details.studyType,
      );
      expect(
        verifiedAdmissionsProgrammes.some(item => item.key === key && item.kind === 'masters'),
        round.id,
      ).toBe(true);
    }
  });
});
