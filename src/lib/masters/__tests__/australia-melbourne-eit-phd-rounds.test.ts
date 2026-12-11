import { describe, expect, it } from 'vitest';
import { melbourneEitPhdRounds } from '@/data/australia-melbourne-eit-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Melbourne DR-PHILEIT 2027 scholarship rounds', () => {
  it('records the official 2027 round 3 and round 4 closing dates', () => {
    expect(melbourneEitPhdRounds).toHaveLength(2);
    for (const round of melbourneEitPhdRounds) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.details.university).toBe('The University of Melbourne');
      expect(round.details.programme).toBe('Doctor of Philosophy - Engineering and IT');
      expect(round.details.subject).toBe('计算机与信息系统');
      expect(round.details.studyType).toBe('research');
      expect(round.details.eventType).toBe('scholarship');
      expect(round.details.openingState).toBe('unknown');
      expect(round.details.deadlineStatus).toBe('confirmed');
      expect(round.details.deadlineTimeZone).toBe('Australia/Melbourne');
      expect(round.details.rolling).toBe(false);
      expect(round.details.officialUrl).toContain('unimelb.edu.au');
      expect(round.details.sourceNote).toContain('2027');
    }
    const r3 = melbourneEitPhdRounds.find(item => item.id === 'melbourne-eit-phd-2027-scholarship-r3')!;
    expect(r3.details.deadlineOn).toBe('2027-01-17');
    expect(r3.details.deadlineText).toContain('2027-01-17');
    const r4 = melbourneEitPhdRounds.find(item => item.id === 'melbourne-eit-phd-2027-scholarship-r4')!;
    expect(r4.details.deadlineOn).toBe('2027-04-25');
    expect(r4.details.deadlineText).toContain('2027-04-25');
  });
});
