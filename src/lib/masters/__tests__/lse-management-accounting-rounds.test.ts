import { describe, expect, it } from 'vitest';
import { lseManagementAccountingRounds } from '@/data/lse-management-accounting-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';

describe('LSE management/accounting rounds', () => {
  it('publishes exactly two parsed 2027/28 rolling nodes', () => {
    expect(lseManagementAccountingRounds).toHaveLength(2);
    for (const round of lseManagementAccountingRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('uk');
      expect(parsed.details.deadlineStatus).toBe('unannounced');
      expect(parsed.details.rolling).toBe(true);
      expect(parsed.details.deadlineOn).toBeNull();
    }
  });

  it('attaches each round to the matching verified P1 key', () => {
    const p1Keys = new Set(verifiedAdmissionsProgrammes.map(item => item.key));
    for (const round of lseManagementAccountingRounds) {
      const key = programmeKeyFor(
        round.region,
        round.details.university,
        round.details.programme,
        round.details.studyType,
      );
      expect(p1Keys.has(key)).toBe(true);
    }
  });

  it('keeps the official programme names and study modes', () => {
    expect(lseManagementAccountingRounds.map(round => round.details.programme)).toEqual([
      'MSc Management, Strategy and Economic Analysis',
      'MSc Accounting and Finance',
    ]);
    expect(lseManagementAccountingRounds.map(round => round.details.studyMode)).toEqual([
      '全日制 12 个月',
      '全日制 10 个月',
    ]);
  });
});
