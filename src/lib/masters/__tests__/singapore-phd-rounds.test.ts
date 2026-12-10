import { describe, expect, it } from 'vitest';
import { singaporePhdRounds1 } from '@/data/singapore-phd-rounds-1';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Singapore Computer Science PhD 2027 rounds', () => {
  it('keeps the NUS August 2027 deadline separate from the January intake', () => {
    const nus = singaporePhdRounds1.find(round => round.id === 'nus-cs-phd-2027-aug')!;
    expect(() => MastersRoundInputSchema.parse(nus)).not.toThrow();
    expect(nus.details.university).toBe('National University of Singapore');
    expect(nus.details.programme).toBe('PhD in Computer Science');
    expect(nus.details.studyType).toBe('research');
    expect(nus.details.deadlineStatus).toBe('confirmed');
    expect(nus.details.deadlineOn).toBe('2026-12-15');
    expect(nus.details.rolling).toBe(false);
    expect(nus.details.deadlineText).toContain('2028 年 1 月入学为另一轮');
    expect(nus.details.officialUrl).toContain('comp.nus.edu.sg');
  });

  it('records the NTU August 2027 deadline and application opening', () => {
    const ntu = singaporePhdRounds1.find(round => round.id === 'ntu-ccds-phd-2027-aug')!;
    expect(() => MastersRoundInputSchema.parse(ntu)).not.toThrow();
    expect(ntu.details.university).toBe('Nanyang Technological University');
    expect(ntu.details.programme).toBe('Doctor of Philosophy (Computing and Data Science)');
    expect(ntu.details.studyType).toBe('research');
    expect(ntu.details.opensOn).toBe('2026-10-01');
    expect(ntu.details.openingState).toBe('open');
    expect(ntu.details.deadlineStatus).toBe('confirmed');
    expect(ntu.details.deadlineOn).toBe('2027-01-31');
    expect(ntu.details.deadlineText).toContain('2028 年 1 月入学为另一轮');
    expect(ntu.details.officialUrl).toContain('ntu.edu.sg');
  });
});
