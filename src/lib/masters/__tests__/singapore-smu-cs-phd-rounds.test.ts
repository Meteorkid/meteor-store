import { describe, expect, it } from 'vitest';
import { smuComputerSciencePhdRounds } from '@/data/singapore-smu-cs-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('SMU Computer Science PhD 2027 August round', () => {
  it('records the official AY2027-28 Term 1 application window', () => {
    const round = smuComputerSciencePhdRounds.find(item => item.id === 'smu-cs-phd-2027-aug')!;
    expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
    expect(round.details.university).toBe('Singapore Management University');
    expect(round.details.programme).toBe('PhD in Computer Science');
    expect(round.details.studyType).toBe('research');
    expect(round.details.eventType).toBe('application');
    expect(round.details.openingState).toBe('open');
    expect(round.details.opensOn).toBe('2026-08-01');
    expect(round.details.deadlineOn).toBe('2027-01-31');
    expect(round.details.deadlineTimeZone).toBe('Asia/Singapore');
    expect(round.details.deadlineText).toContain('2027-01-31');
    expect(round.details.rolling).toBe(false);
    expect(round.details.sourceNote).toContain('2026-08-01');
    expect(round.details.officialUrl).toContain('computing.smu.edu.sg');
  });
});
