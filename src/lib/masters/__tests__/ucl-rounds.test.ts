import { describe, expect, it } from 'vitest';
import { uclMastersRounds } from '@/data/ucl-masters-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('UCL masters rounds', () => {
  it('publishes the two mutually exclusive 2027 applicant windows', () => {
    expect(uclMastersRounds).toHaveLength(2);
    for (const round of uclMastersRounds) {
      const parsed = MastersRoundInputSchema.parse(round);
      expect(parsed.status).toBe('published');
      expect(parsed.intakeYear).toBe(2027);
      expect(parsed.region).toBe('uk');
      expect(parsed.details.deadlineStatus).toBe('confirmed');
      expect(parsed.details.opensOn).toBe('2026-10-19');
      expect(parsed.details.deadlineTimeZone).toBe('Europe/London');
    }
    const ids = uclMastersRounds.map(round => round.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the visa deadline separate from the non-visa deadline', () => {
    const visa = uclMastersRounds.find(round => round.id === 'ucl-aide-2027-visa')!;
    const nonVisa = uclMastersRounds.find(round => round.id === 'ucl-aide-2027-non-visa')!;
    expect(visa.details.deadlineOn).toBe('2027-03-22');
    expect(visa.details.deadlineAt).toBe('2027-03-22T17:00:00+00:00');
    expect(visa.details.applicantGroup).toContain('签证');
    expect(nonVisa.details.deadlineOn).toBe('2027-08-27');
    expect(nonVisa.details.deadlineAt).toBe('2027-08-27T17:00:00+01:00');
    expect(nonVisa.details.applicantGroup).toContain('不需要');
  });
});
