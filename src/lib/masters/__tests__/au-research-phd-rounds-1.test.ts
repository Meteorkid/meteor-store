import { describe, expect, it } from 'vitest';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { auResearchPhdRounds1 } from '@/data/au-research-phd-rounds-1';

describe('Australia research PhD rounds 1', () => {
  it('keeps both rounds schema-valid and uniquely identified', () => {
    expect(auResearchPhdRounds1).toHaveLength(2);
    expect(new Set(auResearchPhdRounds1.map(round => round.id)).size).toBe(2);
    for (const round of auResearchPhdRounds1) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.status).toBe('published');
      expect(round.verifiedOn).toBe('2026-12-09');
    }
  });

  it('records Sydney as four research periods without inventing a deadline', () => {
    const sydney = auResearchPhdRounds1.find(round => round.id === 'sydney-phd-engineering-2027-rolling')!;
    expect(sydney.region).toBe('australia');
    expect(sydney.details.programme).toBe('Doctor of Philosophy (Engineering)');
    expect(sydney.details.deadlineStatus).toBe('unannounced');
    expect(sydney.details.deadlineOn).toBeNull();
    expect(sydney.details.rolling).toBe(true);
    expect(sydney.details.openingState).toBe('open');
    expect(sydney.details.deadlineText).toContain('四个研究期');
  });

  it('records the UNSW Term 2 2027 domestic scholarship deadline exactly', () => {
    const unsw = auResearchPhdRounds1.find(round => round.id === 'unsw-cs-phd-2027-term2-scholarship')!;
    expect(unsw.details.programme).toBe('Doctor of Philosophy (Computer Science and Engineering)');
    expect(unsw.details.deadlineStatus).toBe('confirmed');
    expect(unsw.details.deadlineOn).toBe('2027-01-15');
    expect(unsw.details.deadlineAt).toBeNull();
    expect(unsw.details.rolling).toBe(false);
    expect(unsw.details.roundName).toContain('奖学金');
    expect(unsw.details.roundName).toContain('仅限本地申请人');
    expect(unsw.details.intakeLabel).toContain('本地生');
    expect(unsw.details.applicantGroup).toContain('国际生不适用');
    expect(unsw.details.deadlineText).toContain('2026-08-14');
    expect(unsw.details.deadlineText).toContain('不适用此日期');
    expect(unsw.details.sourceNote).toContain('CSC');
  });
});
