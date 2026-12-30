import type { MastersCatalogueEntry } from '@/data/masters-catalogue';
import { standardChineseProgrammeName } from '@/data/masters-programme-names';
import { getMastersRoundState, type RoundTimingInput } from '@/lib/masters/dates';
import { mastersRegions, type MastersRegion, type MastersRound, type MastersRoundDetails } from '@/lib/masters/types';
import { programmeKey } from '@/lib/admissions/programme';

// 同一份目录会在 Node 和浏览器各排序一次。不同 ICU 版本对中英文和空格的排序不同，
// 所以只在业务排序的同分项用稳定的字符串次序，避免首帧筛选标签和项目错位。
export function compareCatalogueText(a: string, b: string): number {
  return a === b ? 0 : a < b ? -1 : 1;
}

export interface CatalogueFilters {
  year: number;
  regions: string[];
  universities: string[];
  subjects: string[];
  studyTypes: Array<'taught' | 'research'>;
  intakes: string[];
  query: string;
  deadlineWindow?: 30 | 60 | 90;
}

export const EMPTY_CATALOGUE_FILTERS: CatalogueFilters = {
  year: 2027, regions: [], universities: [], subjects: [], studyTypes: [], intakes: [], query: '',
};

export function latestVerifiedOn(programme: Pick<CatalogueProgramme, 'verifiedOn' | 'rounds'>): string {
  return [programme.verifiedOn, ...programme.rounds.map(round => round.verifiedOn)]
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1) ?? '';
}

export interface CatalogueRound {
  id: string;
  verifiedOn: string | null;
  status: MastersRound['status'];
  details: Pick<MastersRoundDetails, 'openingState' | 'deadlineStatus' | 'deadlineOn' | 'deadlineAt' | 'deadlineTimeZone' | 'deadlineText' | 'opensOn' | 'rolling' | 'eventType' | 'roundName' | 'intakeLabel' | 'applicantGroup'>;
}

export interface CatalogueProgramme extends MastersCatalogueEntry {
  rounds: CatalogueRound[];
  nextRound: CatalogueRound | null;
}

export interface CatalogueSchoolGroup {
  key: string;
  region: MastersRegion;
  university: string;
  universityEn: string;
  programmes: CatalogueProgramme[];
  nextRound: CatalogueRound | null;
  roundCount: number;
}

export interface CatalogueRegionGroup {
  region: MastersRegion;
  schools: CatalogueSchoolGroup[];
  programmeCount: number;
  schoolCount: number;
}

export interface CatalogueFacetOption<T extends string = string> {
  value: T;
  count: number;
}

export interface CatalogueFacets {
  regions: CatalogueFacetOption<MastersRegion>[];
  universities: CatalogueFacetOption[];
  subjects: CatalogueFacetOption[];
  studyTypes: CatalogueFacetOption<'taught' | 'research'>[];
  intakes: CatalogueFacetOption[];
}


// 学校排序按“常见目标校”而不是拼音：用户先看到港大、中大、科大这类主目标，
// 而不是因为中文排序把岭南大学放在最前面。未列出的学校排在后面再按名称排序。
const SCHOOL_PRIORITY: Record<string, string[]> = {
  'hong-kong': ['香港大学', '香港中文大学', '香港科技大学', '香港理工大学', '香港城市大学', '香港浸会大学', '岭南大学', '香港教育大学'],
  macau: ['澳门大学', '澳门科技大学', '澳门城市大学', '澳门理工大学', '澳门旅游大学', '澳门圣若瑟大学', '镜湖护理学院', '澳门管理学院'],
  singapore: ['新加坡国立大学', '南洋理工大学', '新加坡管理大学', '新加坡科技设计大学', '新加坡理工大学', '新加坡社科大学', '拉萨尔艺术学院', '南洋艺术学院'],
  uk: ['University of Oxford', 'University of Cambridge', 'Imperial College London', 'University College London', 'London School of Economics and Political Science', 'The University of Edinburgh', 'The University of Manchester', "King's College London"],
  australia: ['The University of Melbourne', 'The University of Sydney', 'UNSW Sydney', 'The Australian National University', 'Monash University', 'The University of Queensland', 'Adelaide University', 'The University of Western Australia'],
};

function schoolRank(region: MastersRegion, university: string): number {
  const index = SCHOOL_PRIORITY[region]?.indexOf(university) ?? -1;
  return index === -1 ? 99 : index;
}

function roundRank(round: RoundTimingInput, now: Date): number {
  const timing = getMastersRoundState(round, now);
  return timing.state === 'closed' ? Number.POSITIVE_INFINITY : timing.daysLeft ?? Number.POSITIVE_INFINITY;
}

function sortRounds(rounds: MastersRound[], now: Date): MastersRound[] {
  return [...rounds].sort((first, second) => roundRank(first, now) - roundRank(second, now)
    || compareCatalogueText(first.details.deadlineOn ?? '', second.details.deadlineOn ?? '')
    || compareCatalogueText(first.id, second.id));
}

function nextOpenRound(rounds: MastersRound[], now: Date): MastersRound | null {
  return sortRounds(rounds, now).find(round => getMastersRoundState(round, now).state !== 'closed') ?? null;
}

function fallbackEntry(round: MastersRound): MastersCatalogueEntry {
  return {
    key: programmeKey(round),
    intakeYear: round.intakeYear,
    region: round.region,
    university: round.details.university,
    universityEn: round.details.university,
    programme: round.details.programme,
    programmeZh: standardChineseProgrammeName(round.details.programme, round.details.subject),
    subject: round.details.subject,
    studyType: round.details.studyType,
    studyMode: round.details.studyMode,
    intakeLabel: round.details.intakeLabel,
    officialUrl: round.details.officialUrl,
    sourceNote: round.details.sourceNote,
    verifiedOn: round.verifiedOn ?? '',
  };
}

function slimRound(round: MastersRound): CatalogueRound {
  return {
    id: round.id,
    verifiedOn: round.verifiedOn,
    status: round.status,
    details: {
      openingState: round.details.openingState,
      deadlineStatus: round.details.deadlineStatus,
      deadlineOn: round.details.deadlineOn,
      deadlineAt: round.details.deadlineAt,
      deadlineTimeZone: round.details.deadlineTimeZone,
      deadlineText: round.details.deadlineText,
      opensOn: round.details.opensOn,
      rolling: round.details.rolling,
      eventType: round.details.eventType,
      roundName: round.details.roundName,
      intakeLabel: round.details.intakeLabel,
      applicantGroup: round.details.applicantGroup,
    },
  };
}

/**
 * 目录与轮次合并。目录决定“有哪些专业”，轮次只给其中已核验的项目补截止日期。
 * 目录缺失时仍回退到轮次数据，避免已有项目在页面上凭空消失。
 */
export function mergeCatalogue(entries: readonly MastersCatalogueEntry[], rounds: MastersRound[], now: Date): CatalogueProgramme[] {
  const byKey = new Map<string, MastersRound[]>();
  for (const round of rounds) {
    const key = programmeKey(round);
    byKey.set(key, [...(byKey.get(key) ?? []), round]);
  }
  const catalogue = entries.map(entry => {
    const programmeRounds = sortRounds(byKey.get(entry.key) ?? [], now);
    byKey.delete(entry.key);
    const slimRounds = programmeRounds.map(slimRound);
    const next = nextOpenRound(programmeRounds, now);
    return { ...entry, rounds: slimRounds, nextRound: next ? slimRound(next) : null };
  });
  // 轮次里存在但目录没收录的项目不能消失，否则用户会以为项目被下架。
  const fallback = [...byKey.values()].map(programmeRounds => {
    const sorted = sortRounds(programmeRounds, now);
    const slimSorted = sorted.map(slimRound);
    const next = nextOpenRound(sorted, now);
    return { ...fallbackEntry(sorted[0]), rounds: slimSorted, nextRound: next ? slimRound(next) : null };
  });
  return [...catalogue, ...fallback];
}

function hasValue<T>(selected: T[], value: T): boolean {
  return selected.length === 0 || selected.includes(value);
}

function matchesQuery(programme: CatalogueProgramme, query: string): boolean {
  if (!query) return true;
  const terms = query.split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;
  const fields = [programme.university, programme.universityEn, programme.programme, programme.programmeZh, programme.subject, programme.intakeLabel]
    .map(value => value.toLowerCase());
  return terms.every(term => fields.some(value => value.includes(term)));
}

function matchesFilters(programme: CatalogueProgramme, filters: CatalogueFilters, ignore?: keyof CatalogueFilters, now = new Date()): boolean {
  if (programme.intakeYear !== filters.year) return false;
  if (ignore !== 'regions' && !hasValue(filters.regions, programme.region)) return false;
  if (ignore !== 'universities' && !hasValue(filters.universities, programme.university)) return false;
  if (ignore !== 'subjects' && !hasValue(filters.subjects, programme.subject)) return false;
  if (ignore !== 'studyTypes' && !hasValue(filters.studyTypes, programme.studyType)) return false;
  if (ignore !== 'intakes' && !hasValue(filters.intakes, programme.intakeLabel)) return false;
  if (ignore !== 'query' && !matchesQuery(programme, filters.query.trim().toLowerCase())) return false;
  if (filters.deadlineWindow) {
    if (!programme.nextRound || programme.nextRound.details.deadlineStatus !== 'confirmed' || !programme.nextRound.details.deadlineOn) return false;
    const days = getMastersRoundState(programme.nextRound, now).daysLeft;
    if (days === null || days > filters.deadlineWindow) return false;
  }
  return true;
}

export function filterCatalogue(programmes: CatalogueProgramme[], filters: CatalogueFilters, now: Date): CatalogueProgramme[] {
  return programmes.filter(programme => matchesFilters(programme, filters, undefined, now));
}

function countBy<T extends string>(programmes: CatalogueProgramme[], value: (programme: CatalogueProgramme) => T): Map<T, number> {
  const counts = new Map<T, number>();
  for (const programme of programmes) {
    const key = value(programme);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

/**
 * 分面计数：每个维度只受其它维度影响，避免选中“香港”后学校计数仍显示全校总量。
 * 已选但当前为 0 的选项仍保留，用户才能在原位取消。
 */
export function buildCatalogueFacets(programmes: CatalogueProgramme[], filters: CatalogueFilters, now: Date): CatalogueFacets {
  const except = (key: keyof CatalogueFilters) => programmes.filter(programme => matchesFilters(programme, filters, key, now));
  return {
    regions: mastersRegions.map(meta => ({
      value: meta.id,
      count: except('regions').filter(programme => programme.region === meta.id).length,
    })),
    universities: [...countBy(except('universities'), programme => programme.university).entries()]
      .map(([value, count]) => ({ value, count }))
      .sort((first, second) => compareCatalogueText(first.value, second.value)),
    subjects: [...countBy(except('subjects'), programme => programme.subject).entries()]
      .map(([value, count]) => ({ value, count }))
      .sort((first, second) => second.count - first.count || compareCatalogueText(first.value, second.value)),
    studyTypes: (['taught', 'research'] as const).map(value => ({
      value,
      count: except('studyTypes').filter(programme => programme.studyType === value).length,
    })),
    intakes: [...countBy(except('intakes'), programme => programme.intakeLabel).entries()]
      .map(([value, count]) => ({ value, count }))
      .sort((first, second) => compareCatalogueText(first.value, second.value)),
  };
}

export function groupCatalogueSchools(programmes: CatalogueProgramme[], now: Date): CatalogueRegionGroup[] {
  const byRegion = new Map<MastersRegion, Map<string, CatalogueProgramme[]>>();
  for (const programme of programmes) {
    const schools = byRegion.get(programme.region) ?? new Map<string, CatalogueProgramme[]>();
    const key = programme.university.trim().toLowerCase();
    schools.set(key, [...(schools.get(key) ?? []), programme]);
    byRegion.set(programme.region, schools);
  }
  return mastersRegions.flatMap(meta => {
    const schools = byRegion.get(meta.id);
    if (!schools) return [];
    const groups: CatalogueSchoolGroup[] = [...schools.entries()].map(([key, schoolProgrammes]) => {
      // 已有核验轮次的项目排在前面，用户先看到能行动的项目，而不是被 0 轮次淹没。
      const sorted = [...schoolProgrammes].sort((first, second) => (second.rounds.length > 0 ? 1 : 0) - (first.rounds.length > 0 ? 1 : 0) || compareCatalogueText(first.programme, second.programme));
      const withRounds = sorted.filter(programme => programme.rounds.length > 0);
      const nextRound = withRounds.map(programme => programme.nextRound).filter((round): round is CatalogueRound => Boolean(round))
        .sort((first, second) => roundRank(first, now) - roundRank(second, now))[0] ?? null;
      return {
        key: `${meta.id}:${key}`,
        region: meta.id,
        university: sorted[0].university,
        universityEn: sorted[0].universityEn,
        programmes: sorted,
        nextRound,
        roundCount: sorted.reduce((total, programme) => total + programme.rounds.length, 0),
      };
    }).sort((first, second) => schoolRank(meta.id, first.university) - schoolRank(meta.id, second.university) || compareCatalogueText(first.university, second.university));
    return [{
      region: meta.id,
      schools: groups,
      schoolCount: groups.length,
      programmeCount: groups.reduce((total, school) => total + school.programmes.length, 0),
    }];
  });
}
