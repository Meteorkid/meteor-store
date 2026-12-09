import { describe, expect, it } from 'vitest';
import { ukCsPhdRounds7 } from '@/data/uk-cs-phd-rounds-7';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Leeds CS PhD 2027 round', () => {
  it('keeps the rolling intake explicit without inventing a deadline', () => {
    expect(ukCsPhdRounds7).toHaveLength(1);
    const leeds = ukCsPhdRounds7[0];
    expect(() => MastersRoundInputSchema.parse(leeds)).not.toThrow();
    expect(leeds.id).toBe('leeds-cs-phd-2027-rolling');
    expect(leeds.intakeYear).toBe(2027);
    expect(leeds.region).toBe('uk');
    expect(leeds.details.programme).toBe('PhD Computer Science');
    expect(leeds.details.studyType).toBe('research');
    expect(leeds.details.openingState).toBe('open');
    expect(leeds.details.deadlineStatus).toBe('unannounced');
    expect(leeds.details.deadlineOn).toBeNull();
    expect(leeds.details.rolling).toBe(true);
    expect(leeds.details.deadlineText).toContain('全年');
    expect(leeds.details.officialUrl).toContain('https://');
  });
});
