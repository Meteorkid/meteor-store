import { describe, expect, it } from 'vitest';
import { cambridgeMlmiRounds } from '@/data/cambridge-mlmi-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('Cambridge MLMI 2027 round', () => {
  it('records the closed 2026-12-08 deadline without inventing a new one', () => {
    expect(cambridgeMlmiRounds).toHaveLength(1);
    const parsed = MastersRoundInputSchema.parse(cambridgeMlmiRounds[0]);
    expect(parsed.details.deadlineOn).toBe('2026-12-08');
    expect(parsed.details.openingState).toBe('closed');
    expect(parsed.details.deadlineAt).toBeNull();
  });

  it('maps to the verified MLMI P1 key', () => {
    const round = cambridgeMlmiRounds[0];
    const key = programmeKeyFor(round.region, round.details.university, round.details.programme, round.details.studyType);
    expect(key).toBe('p_uk_1l60qx2');
    expect(verifiedAdmissionsProgrammes.some(item => item.key === key && item.kind === 'masters')).toBe(true);
  });
});
