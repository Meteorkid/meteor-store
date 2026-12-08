import { describe, expect, it } from 'vitest';
import { uclMastersRounds } from '@/data/ucl-masters-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('UCL masters rounds', () => {
  it('publishes the two mutually exclusive 2027 applicant windows for all three programmes', () => {
    expect(uclMastersRounds).toHaveLength(6);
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
    const visa = uclMastersRounds.filter(round => round.id?.endsWith('-2027-visa'))!;
    const nonVisa = uclMastersRounds.filter(round => round.id?.endsWith('-2027-non-visa'))!;
    expect(visa).toHaveLength(3);
    expect(nonVisa).toHaveLength(3);
    for (const round of visa) {
      expect(round.details.deadlineOn).toBe('2027-03-22');
      expect(round.details.deadlineAt).toBe('2027-03-22T17:00:00+00:00');
      expect(round.details.applicantGroup).toContain('签证');
    }
    const cs = nonVisa.find(round => round.id === 'ucl-cs-2027-non-visa')!;
    const ds = nonVisa.find(round => round.id === 'ucl-ds-2027-non-visa')!;
    expect(cs.details.deadlineOn).toBe('2027-08-27');
    expect(cs.details.deadlineAt).toBe('2027-08-27T09:00:00+00:00');
    expect(cs.details.deadlineText).toContain('10:00');
    expect(ds.details.deadlineOn).toBe('2027-08-27');
    expect(ds.details.deadlineAt).toBe('2027-08-27T16:00:00+00:00');
    expect(ds.details.deadlineText).toContain('17:00');
  });
});
