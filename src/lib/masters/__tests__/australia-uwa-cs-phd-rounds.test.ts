import { describe, expect, it } from 'vitest';
import { uwaCsPhdRounds } from '@/data/australia-uwa-cs-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('UWA Computer Science PhD 2027 scholarship round', () => {
  it('records the closed international scholarship round without inventing a 2028 date', () => {
    const round = uwaCsPhdRounds.find(item => item.id === 'uwa-cs-phd-2027-scholarship')!;
    expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
    expect(round.details.university).toBe('The University of Western Australia');
    expect(round.details.programme).toBe('Doctor of Philosophy (Computer Science)');
    expect(round.details.studyType).toBe('research');
    expect(round.details.studyMode).toContain('3–4 年');
    expect(round.details.eventType).toBe('scholarship');
    expect(round.details.openingState).toBe('closed');
    expect(round.details.deadlineStatus).toBe('confirmed');
    expect(round.details.deadlineOn).toBe('2026-09-15');
    expect(round.details.deadlineTimeZone).toBe('Australia/Perth');
    expect(round.details.deadlineText).toContain('已截止');
    expect(round.details.rolling).toBe(false);
    expect(round.details.sourceNote).toContain('2026-08-01');
    expect(round.details.sourceNote).toContain('2026-09-15');
    expect(round.details.sourceNote).toContain('2028');
    expect(round.details.officialUrl).toContain('uwa.edu.au');
  });
});
