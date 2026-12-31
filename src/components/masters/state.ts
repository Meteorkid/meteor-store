import { z } from 'zod';
import { DailyDateSchema, dailyDate } from '@/lib/daily/types';
import { compareCatalogueText } from '@/lib/masters/catalogue';
import { getDeadlineFormatter } from '@/lib/masters/date-format';
import { getMastersRoundState, type RoundTimingInput } from '@/lib/masters/dates';
import { standardChineseProgrammeName } from '@/data/masters-programme-names';
import { mastersRegions, MastersWatchInputSchema, type MastersRegion, type MastersRound, type MastersWatch } from '@/lib/masters/types';

const WatchSchema = MastersWatchInputSchema.extend({ updatedAt: z.string().datetime({ offset: true }) });

export interface MastersFilters {
  year: number;
  region: string;
  school: string;
  subject: string;
  studyType: string;
  intake: string;
  deadlineWindow?: 30 | 60 | 90;
}

export function filterMastersRounds(rounds: MastersRound[], filters: MastersFilters, now = new Date()): MastersRound[] {
  return rounds.filter(round => {
    const matches = round.intakeYear === filters.year
    && (!filters.region || round.region === filters.region)
    && (!filters.school || round.details.university === filters.school)
    && (!filters.subject || round.details.subject === filters.subject)
    && (!filters.studyType || round.details.studyType === filters.studyType)
    && (!filters.intake || round.details.intakeLabel === filters.intake);
    if (!matches || !filters.deadlineWindow) return matches;
    const timing = getMastersRoundState(round, now);
    return canExportMastersRound(round, now) && timing.daysLeft !== null && timing.daysLeft <= filters.deadlineWindow;
  });
}

/** 使用既有日期口径排序；日期未核验或开放未知，不凭排序推断申请已开放。 */
function mastersRoundRank(round: MastersRound, now: Date) {
  const timing = getMastersRoundState(round, now);
  return canExportMastersRound(round, now) && timing.daysLeft !== null ? timing.daysLeft : Infinity;
}

export function compareMastersRounds(first: MastersRound, second: MastersRound, now: Date) {
  return mastersRoundRank(first, now) - mastersRoundRank(second, now)
    || (first.details.deadlineAt && second.details.deadlineAt ? Date.parse(first.details.deadlineAt) - Date.parse(second.details.deadlineAt) : 0)
    || compareCatalogueText(first.details.deadlineOn ?? '', second.details.deadlineOn ?? '')
    || compareCatalogueText(first.id, second.id);
}

export function sortMastersRounds(rounds: MastersRound[], now: Date) {
  return [...rounds].sort((first, second) => compareMastersRounds(first, second, now));
}

/** 最近一个尚未截止的轮次；全部截止时返回 null，不把过期轮次当作可申请。 */
export function nextMastersRound(rounds: MastersRound[], now: Date): MastersRound | null {
  return sortMastersRounds(rounds, now).find(round => getMastersRoundState(round, now).state !== 'closed') ?? null;
}

export function organizeMastersRounds(rounds: MastersRound[], now: Date) {
  const sorted = sortMastersRounds(rounds, now);
  const active = sorted.filter(round => getMastersRoundState(round, now).state !== 'closed');
  const closed = sorted.filter(round => getMastersRoundState(round, now).state === 'closed');
  return { active: groupMastersRounds(active), closed: groupMastersRounds(closed), activeCount: active.length, closedCount: closed.length };
}

export interface MastersProgrammeGroup {
  key: string;
  university: string;
  programme: string;
  programmeZh: string;
  subject: string;
  studyType: MastersRound['details']['studyType'];
  studyMode: string;
  intakeLabels: string[];
  rounds: MastersRound[];
  /** 最近一个尚未截止的轮次；全部截止时为 null。 */
  nextRound: MastersRound | null;
}

export interface MastersSchoolGroup {
  key: string;
  region: MastersRegion;
  university: string;
  programmes: MastersProgrammeGroup[];
  roundCount: number;
  nextRound: MastersRound | null;
}

export interface MastersRegionGroup {
  region: MastersRegion;
  schools: MastersSchoolGroup[];
  schoolCount: number;
  programmeCount: number;
  roundCount: number;
}

/**
 * 学校目录的唯一分组口径：地区 → 学校 → 专业；专业内部保留每个独立轮次。
 * 学校与专业都按最近的有效截止排序，全部截止的沉到各自分组末尾。
 */
export function groupMastersSchools(rounds: MastersRound[], now: Date): MastersRegionGroup[] {
  const byRegion = new Map<MastersRegion, Map<string, Map<string, MastersRound[]>>>();
  for (const round of rounds) {
    const region = byRegion.get(round.region) ?? new Map<string, Map<string, MastersRound[]>>();
    const schoolKey = round.details.university.trim().toLowerCase();
    const bySchool = region.get(schoolKey) ?? new Map<string, MastersRound[]>();
    const programmeKey = `${round.details.programme.trim().toLowerCase()}|${round.details.studyType}`;
    bySchool.set(programmeKey, [...(bySchool.get(programmeKey) ?? []), round]);
    region.set(schoolKey, bySchool);
    byRegion.set(round.region, region);
  }

  return mastersRegions.flatMap(meta => {
    const region = byRegion.get(meta.id);
    if (!region) return [];
    const schools: MastersSchoolGroup[] = [...region.values()].map(bySchool => {
      const programmes: MastersProgrammeGroup[] = [...bySchool.entries()].map(([key, programmeRounds]) => {
        const sorted = sortMastersRounds(programmeRounds, now);
        const first = sorted[0];
        return {
          key,
          university: first.details.university,
          programme: first.details.programme,
          programmeZh: standardChineseProgrammeName(first.details.programme, first.details.subject),
          subject: first.details.subject,
          studyType: first.details.studyType,
          studyMode: first.details.studyMode,
          intakeLabels: [...new Set(sorted.map(round => round.details.intakeLabel))].sort(compareCatalogueText),
          rounds: sorted,
          nextRound: nextMastersRound(sorted, now),
        };
      }).sort((first, second) => (first.nextRound ? mastersRoundRank(first.nextRound, now) : Infinity)
        - (second.nextRound ? mastersRoundRank(second.nextRound, now) : Infinity)
        || compareCatalogueText(first.programme, second.programme));
      const sortedProgrammeRounds = programmes.flatMap(programme => programme.rounds);
      const nextRound = nextMastersRound(sortedProgrammeRounds, now);
      return {
        key: `${meta.id}:${programmes[0].university.trim().toLowerCase()}`,
        region: meta.id,
        university: programmes[0].university,
        programmes,
        roundCount: sortedProgrammeRounds.length,
        nextRound,
      };
    }).sort((first, second) => (first.nextRound ? mastersRoundRank(first.nextRound, now) : Infinity)
      - (second.nextRound ? mastersRoundRank(second.nextRound, now) : Infinity)
      || compareCatalogueText(first.university, second.university));
    return [{
      region: meta.id,
      schools,
      schoolCount: schools.length,
      programmeCount: schools.reduce((total, school) => total + school.programmes.length, 0),
      roundCount: schools.reduce((total, school) => total + school.roundCount, 0),
    }];
  });
}

function groupMastersRounds(rounds: MastersRound[]) {
  const groups = new Map<string, { key: string; rounds: MastersRound[] }>();
  for (const round of rounds) {
    const key = JSON.stringify([round.region, round.details.university, round.details.programme, round.intakeYear, round.details.intakeLabel, round.details.studyType]);
    const group = groups.get(key) ?? { key, rounds: [] };
    group.rounds.push(round);
    groups.set(key, group);
  }
  return [...groups.values()];
}

export function assertMastersOwner(value: unknown, userId: string): asserts value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || !('userId' in value) || value.userId !== userId) {
    throw new Error('Account changed');
  }
}

export function parseMastersWatches(value: unknown, userId: string): { watches: MastersWatch[]; rounds: MastersRound[] } {
  assertMastersOwner(value, userId);
  const watches = z.array(WatchSchema).parse(value.watches);
  if (!Array.isArray(value.rounds)) throw new Error('Rounds unavailable');
  return { watches, rounds: value.rounds as MastersRound[] };
}

export function parseMastersWatch(value: unknown, userId: string): MastersWatch {
  assertMastersOwner(value, userId);
  return WatchSchema.parse(value.watch);
}

export function unavailableWatches(watches: MastersWatch[], publishedRounds: MastersRound[]) {
  const known = new Set(publishedRounds.map(round => round.id));
  return watches.filter(watch => !known.has(watch.roundId));
}

export function canExportMastersRound(round: MastersRound, now: Date): boolean {
  return round.status === 'published' && !!round.verifiedOn
    && DailyDateSchema.safeParse(round.verifiedOn).success && round.verifiedOn <= dailyDate(now)
    && round.details.deadlineStatus === 'confirmed' && !!round.details.deadlineOn
    && getMastersRoundState(round, now).state !== 'closed';
}

export function mastersDeadlineLabel(round: { details: Pick<MastersRound['details'], 'deadlineStatus' | 'deadlineOn' | 'deadlineAt' | 'deadlineTimeZone' | 'deadlineText'> }, locale: 'zh' | 'en'): string {
  const details = round.details;
  if (details.deadlineStatus !== 'confirmed' || !details.deadlineOn) return details.deadlineText;
  if (!details.deadlineAt || !details.deadlineTimeZone) return details.deadlineOn;
  try {
    return `${getDeadlineFormatter(locale, details.deadlineTimeZone).format(new Date(details.deadlineAt))} (${details.deadlineTimeZone})`;
  } catch { return details.deadlineOn; }
}

/** 只有官方明确关闭时才使用“已关闭”，日期推算不能替代官方状态。 */
export function mastersStateLabel(round: RoundTimingInput, now: Date, locale: 'zh' | 'en'): string {
  const state = getMastersRoundState(round, now).state;
  const localOnly = /仅限本地|本地申请人|国际生不适用|domestic applicants? only|local applicants? only|not applicable to international/i.test(`${round.details.applicantGroup} ${round.details.roundName}`);
  if (localOnly && state === 'closed') return locale === 'zh' ? '本地轮次已截止' : 'Local round closed';
  if (localOnly && (state === 'open' || state === 'closing')) return locale === 'zh' ? '仅限本地申请人' : 'Local applicants only';
  if (state === 'closed') {
    if (round.details.openingState === 'closed') return locale === 'zh' ? '官方已关闭' : 'Closed by the university';
    if (round.details.deadlineAt) return locale === 'zh' ? '截止时间已过' : 'Deadline time has passed';
    return locale === 'zh' ? '截止日期已过' : 'Deadline date has passed';
  }
  if (state === 'unverified' && round.details.deadlineStatus === 'confirmed') return locale === 'zh' ? '开放状态待确认' : 'Opening status unconfirmed';
  if (state === 'unannounced' && round.details.rolling) return locale === 'zh' ? '滚动录取' : 'Rolling admissions';
  const labels = {
    unverified: { zh: '日期待核验', en: 'Date awaiting verification' },
    unannounced: { zh: '截止未公布', en: 'Deadline not announced' },
    upcoming: { zh: '尚未开放', en: 'Not open yet' },
    open: { zh: '开放中', en: 'Open' },
    closing: { zh: '即将截止', en: 'Closing soon' },
  };
  return labels[state][locale];
}
