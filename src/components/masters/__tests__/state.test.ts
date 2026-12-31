import { describe, expect, it } from 'vitest';
import { filterMastersRounds, groupMastersSchools, nextMastersRound, organizeMastersRounds, sortMastersRounds, unavailableWatches, parseMastersWatches, parseMastersWatch, canExportMastersRound, mastersDeadlineLabel, mastersStateLabel } from '../state';
import { roundFixture, watchFixture } from './fixtures';

const now = new Date('2026-10-14T04:00:00Z');

describe('申请日历阅读与个人状态边界', () => {
  it('临近有效截止优先，同项目不同轮次聚合且过期轮次分开', () => {
    const base = roundFixture();
    const withDate = (id: string, deadlineOn: string) => roundFixture({ id, details: { ...base.details, programme: id === 'near' ? 'Near programme' : base.details.programme, deadlineOn } });
    const far = withDate('far', '2027-04-01');
    const near = withDate('near', '2026-10-20');
    const first = withDate('first', '2026-11-01');
    const past = withDate('past', '2026-10-01');
    const unknown = roundFixture({ id: 'unknown', verifiedOn: null, details: { ...base.details, programme: 'Unknown programme', deadlineOn: '2026-10-15' } });
    const result = organizeMastersRounds([far, unknown, past, first, near], now);
    expect(result.active.map(group => group.rounds.map(round => round.id))).toEqual([['near'], ['first', 'far'], ['unknown']]);
    expect(result.closed.flatMap(group => group.rounds.map(round => round.id))).toEqual(['past']);
    expect(result.activeCount).toBe(4);
    expect(result.closedCount).toBe(1);
  });

  it('近期筛选含边界当天，排除过期、未核验和未公布，不更改日期精度', () => {
    const base = roundFixture();
    const filters = { year: 2027, region: '', school: '', subject: '', studyType: '', intake: '' };
    const fixture = (id: string, deadlineOn: string) => roundFixture({ id, details: { ...base.details, opensOn: null, openingState: 'unknown', deadlineOn } });
    const rounds = [fixture('today', '2026-10-14'), fixture('day30', '2026-11-13'), fixture('day60', '2026-12-13'), fixture('day90', '2027-01-12'), fixture('past', '2026-10-13'), fixture('day91', '2027-01-13'), { ...fixture('not-verified', '2026-10-20'), verifiedOn: null }, { ...base, id: 'not-announced', details: { ...base.details, deadlineStatus: 'unannounced' as const, deadlineOn: null } }];
    expect(filterMastersRounds(rounds, { ...filters, deadlineWindow: 30 }, now).map(round => round.id)).toEqual(['today', 'day30']);
    expect(filterMastersRounds(rounds, { ...filters, deadlineWindow: 60 }, now).map(round => round.id)).toEqual(['today', 'day30', 'day60']);
    expect(filterMastersRounds(rounds, { ...filters, deadlineWindow: 90 }, now).map(round => round.id)).toEqual(['today', 'day30', 'day60', 'day90']);
    expect(rounds[1].details.deadlineAt).toBeNull();
    expect(mastersStateLabel(rounds[1], now, 'zh')).toBe('开放状态待确认');
    const rolling = { ...base, id: 'rolling', details: { ...base.details, deadlineStatus: 'unannounced' as const, deadlineOn: null, rolling: true } };
    expect(mastersStateLabel(rolling, now, 'zh')).toBe('滚动录取');
    expect(mastersStateLabel(rolling, now, 'en')).toBe('Rolling admissions');
  });

  it('入学年份与筛选组合不会合并同校的不同轮次', () => {
    const first = roundFixture();
    const second = roundFixture({ id: 'round2', details: { ...first.details, roundName: 'Round 2' } });
    const nextYear = roundFixture({ id: 'next-year', intakeYear: 2028 });
    const filters = { year: 2027, region: 'hong-kong', school: 'Example University', subject: 'Computer Science', studyType: 'taught', intake: 'September 2027' };
    expect(filterMastersRounds([first, second, nextYear], filters).map(round => round.id)).toEqual([first.id, second.id]);
    expect(filterMastersRounds([first], { ...filters, studyType: 'research' })).toEqual([]);
  });

  it('跨年公开轮次不会误判成已下架关注', () => {
    const first = roundFixture();
    const nextYear = roundFixture({ id: 'next-year', intakeYear: 2028 });
    const watches = [watchFixture(first.id), watchFixture(nextYear.id), watchFixture('unpublished')];
    expect(unavailableWatches(watches, [first, nextYear])).toEqual([watches[2]]);
  });

  it('私人响应必须属于请求账号，缺失rounds不能伪装成已下架', () => {
    const value = { userId: 'user-a', watches: [watchFixture()], rounds: [roundFixture()] };
    expect(parseMastersWatches(value, 'user-a').watches).toEqual(value.watches);
    expect(() => parseMastersWatches(value, 'user-b')).toThrow();
    expect(() => parseMastersWatches({ userId: 'user-a', watches: [] }, 'user-a')).toThrow();
    expect(() => parseMastersWatch({ userId: 'user-b', watch: watchFixture() }, 'user-a')).toThrow();
    expect(parseMastersWatch({ userId: 'user-a', watch: watchFixture() }, 'user-a').reminders).toBe(false);
  });

  it('只有核验过且未截止的明确日期可选入ICS', () => {
    const round = roundFixture();
    expect(canExportMastersRound(round, now)).toBe(true);
    expect(canExportMastersRound({ ...round, status: 'draft' }, now)).toBe(false);
    expect(canExportMastersRound({ ...round, verifiedOn: null }, now)).toBe(false);
    expect(canExportMastersRound({ ...round, verifiedOn: '2026-11-01' }, now)).toBe(false);
    expect(canExportMastersRound({ ...round, details: { ...round.details, deadlineStatus: 'unannounced', deadlineOn: null } }, now)).toBe(false);
    expect(canExportMastersRound({ ...round, details: { ...round.details, openingState: 'closed' } }, now)).toBe(false);
  });

  it('日期精度不会被渲染成午夜截止，也不会宣称官方已关闭', () => {
    const round = roundFixture();
    expect(mastersDeadlineLabel(round, 'zh')).toBe('2026-12-01');
    const later = new Date('2026-12-02T04:00:00Z');
    expect(mastersStateLabel(round, later, 'zh')).toBe('截止日期已过');
    expect(mastersStateLabel({ ...round, details: { ...round.details, openingState: 'closed' } }, later, 'zh')).toBe('官方已关闭');
  });

  it('本地生专属轮次不向国际生显示“开放中”', () => {
    const round = roundFixture();
    const local = { ...round, details: { ...round.details, applicantGroup: '本地申请人（国际生不适用）', roundName: '本地生奖学金轮次（仅限本地申请人）' } };
    expect(mastersStateLabel(local, now, 'zh')).toBe('仅限本地申请人');
    expect(mastersStateLabel(local, new Date('2026-12-02T04:00:00Z'), 'zh')).toBe('本地轮次已截止');
    expect(mastersStateLabel(local, now, 'en')).toBe('Local applicants only');
    const localized = { ...round, details: { ...round.details, applicantGroup: 'Domestic applicants for Term 2, 2027 entry (not applicable to international applicants)', roundName: 'Term 2, 2027 scholarship round (domestic applicants only)' } };
    expect(mastersStateLabel(localized, now, 'en')).toBe('Local applicants only');
  });

  it('已核验截止但未知开放日时不冒充开放中', () => {
    const round = roundFixture();
    const unknownOpening = { ...round, details: { ...round.details, opensOn: null, openingState: 'unknown' as const } };
    expect(mastersStateLabel(unknownOpening, now, 'zh')).toBe('开放状态待确认');
    expect(canExportMastersRound(unknownOpening, now)).toBe(true);
  });
});

describe('学校目录分组', () => {
  const base = roundFixture();
  const round = (id: string, details: Partial<typeof base.details>, region: typeof base.region = 'hong-kong') =>
    roundFixture({ id, region, details: { ...base.details, ...details } });

  it('博士项目的中英文混合入学标签在服务端和浏览器保持同一顺序', () => {
    const scholarship = '2027/28 学年（UCL-RES / UCL-ROS 奖学金轮）';
    const admission = '2027/28 学年（开学日待 UCL 2027/28 课程页公布）';
    const rounds = [admission, scholarship].map((intakeLabel, i) =>
      round(`ucl-${i}`, { university: 'UCL', programme: 'Computer Science PhD', intakeLabel }));
    for (const entries of [rounds, [...rounds].reverse()]) {
      const [group] = groupMastersSchools(entries, now);
      expect(group.schools[0].programmes[0].intakeLabels).toEqual([scholarship, admission]);
    }
  });

  it('地区 → 学校 → 专业逐级分组，学校和专业按最近有效截止排序', () => {
    const hkuLater = round('hku-later', { university: '香港大学', programme: 'MSc Computer Science', deadlineOn: '2027-02-01' });
    const hkuNear = round('hku-near', { university: '香港大学', programme: 'MSc Computer Science', deadlineOn: '2026-12-01' });
    const hkust = round('hkust', { university: '香港科技大学', programme: 'MSc in International Management', subject: '国际管理', deadlineOn: '2026-12-05' });
    const nus = round('nus', { university: '新加坡国立大学', programme: 'Master of Computing', deadlineOn: '2027-01-31' }, 'singapore');

    const groups = groupMastersSchools([hkuLater, nus, hkust, hkuNear], now);
    expect(groups.map(group => group.region)).toEqual(['hong-kong', 'singapore']);
    expect(groups[0].schoolCount).toBe(2);
    expect(groups[0].programmeCount).toBe(2);
    expect(groups[0].roundCount).toBe(3);
    expect(groups[0].schools.map(school => school.university)).toEqual(['香港大学', '香港科技大学']);
    expect(groups[0].schools[0].programmes[0].rounds.map(item => item.id)).toEqual(['hku-near', 'hku-later']);
    expect(groups[0].schools[0].programmes[0].nextRound?.id).toBe('hku-near');
    expect(groups[1].schools[0].programmes[0].nextRound?.id).toBe('nus');
  });

  it('同校不同专业不合并，同专业不同入学季保留在同一条目并各自列出轮次', () => {
    const firstIntake = round('cs-1', { programme: 'MSc Computer Science', intakeLabel: '2027 Semester 1', deadlineOn: '2026-11-30' });
    const secondIntake = round('cs-2', { programme: 'MSc Computer Science', intakeLabel: '2027 Semester 2', deadlineOn: '2027-05-31' });
    const finance = round('fin', { programme: 'MSc Finance', subject: '金融', deadlineOn: '2027-01-15' });

    const [group] = groupMastersSchools([finance, secondIntake, firstIntake], now);
    expect(group.schools).toHaveLength(1);
    expect(group.schools[0].programmes.map(programme => programme.programme)).toEqual(['MSc Computer Science', 'MSc Finance']);
    expect(group.schools[0].programmes[0].intakeLabels).toEqual(['2027 Semester 1', '2027 Semester 2']);
    expect(group.schools[0].programmes[0].rounds.map(item => item.id)).toEqual(['cs-1', 'cs-2']);
  });

  it('全部轮次截止时保留专业，但最近截止为空，不把过期轮次当作可申请', () => {
    const past = round('past', { deadlineOn: '2026-10-01' });
    const [group] = groupMastersSchools([past], now);
    expect(group.schools[0].programmes).toHaveLength(1);
    expect(group.schools[0].programmes[0].nextRound).toBeNull();
    expect(group.schools[0].nextRound).toBeNull();
    expect(nextMastersRound([past], now)).toBeNull();
    expect(sortMastersRounds([past], now).map(item => item.id)).toEqual(['past']);
  });
});
