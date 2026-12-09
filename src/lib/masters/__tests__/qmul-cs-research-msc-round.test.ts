import { describe, expect, it } from 'vitest';
import { qmulCsResearchMscRound } from '@/data/qmul-cs-research-msc-round';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('QMUL Computer Science by Research MSc 2027 round', () => {
  it('is a masters research round, not a PhD round, and has no invented deadline', () => {
    expect(() => MastersRoundInputSchema.parse(qmulCsResearchMscRound)).not.toThrow();
    expect(qmulCsResearchMscRound.id).toBe('qmul-cs-research-msc-2027-september');
    expect(qmulCsResearchMscRound.intakeYear).toBe(2027);
    expect(qmulCsResearchMscRound.region).toBe('uk');
    expect(qmulCsResearchMscRound.details.programme).toBe('Computer Science by Research MSc');
    expect(qmulCsResearchMscRound.details.studyType).toBe('research');
    expect(qmulCsResearchMscRound.details.studyMode).toContain('全日制 1 年');
    expect(qmulCsResearchMscRound.details.deadlineStatus).toBe('unannounced');
    expect(qmulCsResearchMscRound.details.deadlineOn).toBeNull();
    expect(qmulCsResearchMscRound.details.rolling).toBe(true);
    expect(qmulCsResearchMscRound.details.deadlineText).toContain('未列统一截止');
    expect(qmulCsResearchMscRound.details.officialUrl).toContain('https://');
  });
});
