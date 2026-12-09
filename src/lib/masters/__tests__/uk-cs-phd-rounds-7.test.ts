import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds7 } from '@/data/uk-cs-phd-rounds-7';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Leeds CS PhD and QMUL CS by Research MSc 2027 rounds', () => {
  it('keeps both rolling intakes explicit without inventing deadlines', () => {
    expect(ukCsPhdRounds7).toHaveLength(2);
    expect(new Set(ukCsPhdRounds7.map(round => round.id)).size).toBe(2);
    for (const round of ukCsPhdRounds7) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.details.studyType).toBe('research');
      expect(round.details.openingState).toBe('open');
      expect(round.details.officialUrl).toContain('https://');
      expect(round.details.deadlineStatus).toBe('unannounced');
      expect(round.details.deadlineOn).toBeNull();
      expect(round.details.rolling).toBe(true);
    }
    const leeds = ukCsPhdRounds7.find(round => round.id === 'leeds-cs-phd-2027-rolling')!;
    expect(leeds.details.programme).toBe('PhD Computer Science');
    expect(leeds.details.deadlineText).toContain('全年');
    const qmul = ukCsPhdRounds7.find(round => round.id === 'qmul-cs-research-msc-2027-september')!;
    expect(qmul.details.programme).toBe('Computer Science by Research MSc');
    expect(qmul.details.studyMode).toContain('全日制 1 年');
    expect(qmul.details.deadlineText).toContain('未列统一截止');
  });
});
