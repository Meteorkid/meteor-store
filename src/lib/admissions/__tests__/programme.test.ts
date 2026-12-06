import { describe, expect, it } from 'vitest';
import { roundFixture } from '@/components/masters/__tests__/fixtures';
import { localizeMastersRound } from '@/lib/masters/localize';
import { mastersCatalogue } from '@/data/masters-catalogue';
import { AdmissionsProgrammeSchema } from '../workspace-types';
import { buildProgrammeCards, groupRoundsByProgramme, programmeKey } from '../programme';

const now = new Date('2026-10-14T04:00:00Z');

describe('项目级选校键', () => {
  it('同一项目的多个轮次得到同一个键，不同项目不会合并', () => {
    const first = roundFixture();
    const second = roundFixture({ id: 'school-cs-2027-round2', details: { ...first.details, roundName: 'Round 2', deadlineOn: '2027-02-01' } });
    const other = roundFixture({ id: 'other-school', region: 'uk', details: { ...first.details, university: 'Other University', programme: 'MSc Data Science' } });

    expect(programmeKey(first)).toBe(programmeKey(second));
    expect(programmeKey(first)).not.toBe(programmeKey(other));
    expect(programmeKey(first)).toMatch(/^[a-z0-9_-]{6,100}$/);
  });

  it('英文页本地化后仍保留中文源数据生成的项目键', () => {
    const round = roundFixture();
    const localized = localizeMastersRound(round, 'en');
    expect(localized.programmeKey).toBe(programmeKey(round));
    expect(programmeKey(localized)).toBe(programmeKey(round));
    expect(localized.details.university).toBe('Example University');
  });

  it('轮次按项目聚合，项目卡按学校名排序并带上下一个未关闭轮次', () => {
    const first = roundFixture();
    const closed = roundFixture({ id: 'closed', details: { ...first.details, deadlineOn: '2026-01-01' } });
    const later = roundFixture({ id: 'later', details: { ...first.details, deadlineOn: '2027-03-01' } });
    const other = roundFixture({ id: 'other', region: 'uk', details: { ...first.details, university: 'A University', programme: 'MSc Data' } });
    const groups = groupRoundsByProgramme([first, closed, later, other], now);
    expect(groups).toHaveLength(2);
    const cards = buildProgrammeCards([first, closed, later, other], [], 'masters', now);
    expect(cards).toHaveLength(2);
    expect(cards[0].university).toBe('A University');
    expect(cards[0].rounds).toHaveLength(1);
    expect(cards[1].rounds).toHaveLength(3);
    expect(cards[1].nextRound?.id).toBe(first.id);
  });
});


describe('工作台项目卡的数据来源', () => {
  it('目录里有、当年没有轮次的项目仍会进入工作台', () => {
    const entry = mastersCatalogue[0];
    const cards = buildProgrammeCards([], [], 'masters', now, [entry]);
    expect(cards).toHaveLength(1);
    expect(cards[0].key).toBe(entry.key);
    expect(cards[0].programmeZh).toBe(entry.programmeZh);
    expect(cards[0].rounds).toHaveLength(0);
    expect(cards[0].nextRound).toBeNull();
  });

  it('只有结构化项目资料、没有轮次时也不会从工作台消失', () => {
    const entry = mastersCatalogue[0];
    const details = AdmissionsProgrammeSchema.parse({
      key: entry.key, kind: 'masters', region: entry.region, university: entry.university,
      programme: entry.programme, subject: entry.subject, studyType: entry.studyType,
      studyMode: entry.studyMode, durationMonths: 12, tuitionText: '', currency: '',
      requirements: {
        minimumGpa: null, gpaScale: null, english: [], requiredBackground: [], prerequisites: [],
        experience: '', portfolio: '', other: [], sourceUrl: 'https://example.com/admissions', sourceNote: '',
        verifiedOn: null, isDemo: false,
      },
      officialUrl: 'https://example.com/programme', sourceNote: '', verifiedOn: null, isDemo: false,
    });
    const cards = buildProgrammeCards([], [details], 'masters', now);
    expect(cards).toHaveLength(1);
    expect(cards[0].details?.key).toBe(entry.key);
    expect(cards[0].programmeZh.length).toBeGreaterThan(0);
  });
});
