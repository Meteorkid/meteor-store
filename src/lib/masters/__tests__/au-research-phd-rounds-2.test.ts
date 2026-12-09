import { describe, expect, it } from 'vitest';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { auResearchPhdRounds2 } from '@/data/au-research-phd-rounds-2';

describe('Australia research PhD rounds 2', () => {
  it('keeps both rounds schema-valid and uniquely identified', () => {
    expect(auResearchPhdRounds2).toHaveLength(2);
    expect(new Set(auResearchPhdRounds2.map(round => round.id)).size).toBe(2);
    for (const round of auResearchPhdRounds2) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.status).toBe('published');
      expect(round.verifiedOn).toBe('2026-12-09');
    }
  });

  it('keeps Adelaide as rolling without inventing a deadline', () => {
    const adelaide = auResearchPhdRounds2.find(round => round.id === 'adelaide-phd-2027-jan-jul-rolling')!;
    expect(adelaide.region).toBe('australia');
    expect(adelaide.details.programme).toBe('Doctor of Philosophy');
    expect(adelaide.details.deadlineStatus).toBe('unannounced');
    expect(adelaide.details.deadlineOn).toBeNull();
    expect(adelaide.details.rolling).toBe(true);
    expect(adelaide.details.openingState).toBe('open');
    expect(adelaide.details.deadlineText).toContain('1 月/7 月');
  });

  it('records the ANU Round 2 scholarship deadline exactly', () => {
    const anu = auResearchPhdRounds2.find(round => round.id === 'anu-computing-phd-2027-round2-scholarship')!;
    expect(anu.details.programme).toBe('Doctor of Philosophy, School of Computing');
    expect(anu.details.deadlineStatus).toBe('confirmed');
    expect(anu.details.deadlineOn).toBe('2027-04-15');
    expect(anu.details.deadlineAt).toBeNull();
    expect(anu.details.rolling).toBe(false);
    expect(anu.details.roundName).toContain('Round 2');
  });
});
