import { describe, expect, it } from 'vitest';
import { sutdIstdPhdRounds } from '@/data/singapore-sutd-istd-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('SUTD ISTD PhD 2027 September round', () => {
  it('records the official September 2027 application window', () => {
    const round = sutdIstdPhdRounds.find(item => item.id === 'sutd-istd-phd-2027-sep')!;
    expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
    expect(round.details.university).toBe('Singapore University of Technology and Design');
    expect(round.details.programme).toBe('Doctor of Philosophy (Information Systems Technology and Design)');
    expect(round.details.subject).toBe('信息系统');
    expect(round.details.studyType).toBe('research');
    expect(round.details.eventType).toBe('application');
    expect(round.details.openingState).toBe('open');
    expect(round.details.opensOn).toBe('2026-11-23');
    expect(round.details.deadlineOn).toBe('2027-03-31');
    expect(round.details.deadlineTimeZone).toBe('Asia/Singapore');
    expect(round.details.deadlineText).toContain('2027-03-31');
    expect(round.details.rolling).toBe(false);
    expect(round.details.sourceNote).toContain('2026-11-23');
    expect(round.details.sourceNote).toContain('S$21.80');
    expect(round.details.officialUrl).toContain('sutd.edu.sg');
  });
});
