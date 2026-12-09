import { describe, expect, it } from 'vitest';
import { edinburghInformaticsPhdRounds } from '@/data/edinburgh-informatics-phd-rounds';
import { MastersRoundInputSchema } from '@/lib/masters/types';

describe('Edinburgh Informatics PhD 2027 rounds', () => {
  it('covers six official pathways with unique ids', () => {
    expect(edinburghInformaticsPhdRounds).toHaveLength(6);
    expect(new Set(edinburghInformaticsPhdRounds.map(round => round.id)).size).toBe(6);
    for (const round of edinburghInformaticsPhdRounds) {
      expect(() => MastersRoundInputSchema.parse(round)).not.toThrow();
      expect(round.intakeYear).toBe(2027);
      expect(round.region).toBe('uk');
      expect(round.status).toBe('published');
      expect(round.details.studyType).toBe('research');
      expect(round.details.programme).toContain('Informatics:');
      expect(round.details.officialUrl).toContain('study.ed.ac.uk/programmes/postgraduate-research/');
      expect(round.details.openingState).toBe('open');
      expect(round.details.rolling).toBe(true);
      expect(round.details.deadlineStatus).toBe('unannounced');
      expect(round.details.deadlineOn).toBeNull();
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineText).toContain('2026-11-30');
    }
  });

  it('does not add the MScR duration into PhD records', () => {
    for (const round of edinburghInformaticsPhdRounds) {
      expect(round.details.studyMode).toBe('全日制 3 年（兼读 6 年）');
      expect(round.details.roundName).toContain('滚动');
      expect(round.details.sourceNote).toContain('不伪造最终截止日');
    }
  });
});
