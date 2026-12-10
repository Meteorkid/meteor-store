import { describe, expect, it } from 'vitest';
import { qmulCsPhdRound } from '@/data/qmul-cs-phd-round';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('QMUL Computer Science PhD 2027 round', () => {
  it('records rolling admission without inventing a deadline', () => {
    expect(() => MastersRoundInputSchema.parse(qmulCsPhdRound)).not.toThrow();
    expect(qmulCsPhdRound.id).toBe('qmul-cs-phd-2027-rolling');
    expect(qmulCsPhdRound.intakeYear).toBe(2027);
    expect(qmulCsPhdRound.region).toBe('uk');
    expect(qmulCsPhdRound.details.programme).toBe('PhD Computer Science');
    expect(qmulCsPhdRound.details.studyType).toBe('research');
    expect(qmulCsPhdRound.details.studyMode).toContain('3–4 年');
    expect(qmulCsPhdRound.details.deadlineStatus).toBe('unannounced');
    expect(qmulCsPhdRound.details.deadlineOn).toBeNull();
    expect(qmulCsPhdRound.details.rolling).toBe(true);
    expect(qmulCsPhdRound.details.deadlineText).toContain('全年接受申请');
    expect(qmulCsPhdRound.details.officialUrl).toContain('qmul.ac.uk');
  });
});
