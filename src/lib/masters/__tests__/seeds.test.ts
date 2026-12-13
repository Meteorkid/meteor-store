import { describe, expect, it } from 'vitest';
import { mastersSeeds } from '../seeds';
import { verifiedAdmissionsProgrammes } from '@/data/admissions-verified';
import { MASTERS_REGIONS, MastersRoundInputSchema } from '../types';

describe('硕士申请首批官方来源', () => {
  it('五地区均有项目，标识唯一且全部是待审草稿', () => {
    expect(new Set(mastersSeeds.map((round) => round.region))).toEqual(new Set(MASTERS_REGIONS));
    expect(new Set(mastersSeeds.map((round) => round.id)).size).toBe(mastersSeeds.length);
    for (const round of mastersSeeds) {
      expect(MastersRoundInputSchema.safeParse(round).success, round.id).toBe(true);
      expect(round.status).toBe('draft');
      expect(['2026-10-14', '2026-12-06', '2026-12-07', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14']).toContain(round.verifiedOn);
      expect(round.intakeYear).toBe(2027);
      expect(round.id).toBeTruthy();
      expect(round.details.sourceNote).toBeTruthy();
    }
  });

  it('每条硕士轮次都能匹配到同地区、同学校、同项目、同类型', () => {
    const keys = new Set(verifiedAdmissionsProgrammes
      .filter((programme) => programme.kind === 'masters')
      .map((programme) => [programme.region, programme.university, programme.programme, programme.studyType].join('|')));
    const orphans = mastersSeeds
      .filter((round) => !keys.has([round.region, round.details.university, round.details.programme, round.details.studyType].join('|')))
      .map((round) => `${round.id}: ${round.details.university} / ${round.details.programme}`);
    expect(orphans).toEqual([]);
  });

  it('仅使用已经核实的高校官方项目页面', () => {
    const hosts = new Set(['master.cds.hku.hk', 'mdasc.cds.hku.hk', 'mimt.hkust.edu.hk', 'fof.cityu.edu.mo', 'www.comp.nus.edu.sg', 'www.math.nus.edu.sg', 'www.ln.edu.hk', 'www.eduhk.hk', 'www.ox.ac.uk', 'www.postgraduate.study.cam.ac.uk', 'www.imperial.ac.uk', 'grs.um.edu.mo', 'study.uq.edu.au', 'portal.hku.hk', 'prog-crs.hkust.edu.hk', 'www.cb.cityu.edu.hk', 'www.polyu.edu.hk', 'msc.cse.cuhk.edu.hk', 'www.cityu.edu.hk', 'ar.hkbu.edu.hk', 'www.unsw.edu.au', 'www.studyonline.unsw.edu.au', 'www.sydney.edu.au', 'www.lse.ac.uk', 'dsbs.cuhk.edu.hk', 'www.comp.hkbu.edu.hk', 'www.stat.nus.edu.sg', 'gradsch.hku.hk', 'www.gs.cuhk.edu.hk', 'gs.hkbu.edu.hk', 'study.anu.edu.au', 'www.uwa.edu.au', 'adelaide.edu.au', 'www.handbook.unsw.edu.au', 'computing.smu.edu.sg', 'sgs.must.edu.mo', 'www.suss.edu.sg', 'ado.cityu.edu.mo', 'www.mpu.edu.mo', 'www.usj.edu.mo', 'www.singaporetech.edu.sg', 'seng.hkust.edu.hk', 'www.utm.edu.mo', 'www.sutd.edu.sg', 'www.ntu.edu.sg', 'www.kcl.ac.uk', 'www.rmit.edu.au', 'www.qut.edu.au', 'www.uow.edu.au']);
    expect(mastersSeeds.every((round) => hosts.has(new URL(round.details.officialUrl).hostname))).toBe(true);
  });

  it('HKUST滚动审理仍分开保留四轮截止与香港时区', () => {
    const rounds = mastersSeeds.filter((round) => round.id?.startsWith('hkust-mimt'));
    expect(rounds.map((round) => round.details.deadlineOn)).toEqual(['2026-10-11', '2026-11-29', '2027-01-10', '2027-02-28']);
    expect(rounds.every((round) => round.details.rolling && round.details.deadlineTimeZone === 'Asia/Hong_Kong')).toBe(true);
    expect(rounds.every((round) => round.details.opensOn === null)).toBe(true);
  });

  it('澳门城大和NUS仅日期的截止不补时刻时区，不套用校级截止', () => {
    const city = mastersSeeds.find((round) => round.region === 'macau')!;
    const nus = mastersSeeds.find((round) => round.region === 'singapore')!;
    expect(city.details.deadlineOn).toBe('2027-04-30');
    expect(nus.details.opensOn).toBe('2026-10-01');
    expect(nus.details.deadlineOn).toBe('2027-01-31');
    for (const round of [city, nus]) {
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
    }
  });

  it('英国中午截止保留Europe/London，不套用其他专业一月日期', () => {
    const oxford = mastersSeeds.find((round) => round.region === 'uk')!;
    expect(oxford.details.deadlineAt).toBe('2027-01-06T12:00:00Z');
    expect(oxford.details.deadlineTimeZone).toBe('Europe/London');
  });

  it('UQ国际申请采用11月30日/5月31日，不混入本地1月31日/6月30日', () => {
    const rounds = mastersSeeds.filter((round) => round.id?.startsWith('uq-computer-science-2027-international-'));
    expect(rounds.map((round) => round.details.deadlineOn)).toEqual(['2026-11-30', '2027-05-31']);
    for (const round of rounds) {
      expect(round.details.applicantGroup).toContain('国际申请者');
      expect(round.details.officialUrl).toContain('year=2027');
      expect(round.details.sourceNote).toContain('data-student-type="international"');
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
    }
  });

  it('澳科大 2027/28 第二轮与 SUSS 2027 年 7 月入学只写到官方日期', () => {
    const mustRounds = mastersSeeds.filter((round) => round.id?.startsWith('must-'));
    expect(mustRounds.map((round) => round.details.deadlineOn)).toEqual(['2027-03-31', '2027-03-31', '2027-03-31']);
    expect(mustRounds.every((round) => round.details.opensOn === '2026-11-17')).toBe(true);
    const suss = mastersSeeds.find((round) => round.id === 'suss-msdav-2027-july')!;
    expect(suss.details.opensOn).toBe('2026-10-16');
    expect(suss.details.deadlineOn).toBe('2027-04-15');
    for (const round of [...mustRounds, suss]) {
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
    }
  });

  it('HKUST FinTech、城大管理分析与 UTM 数码营销只写到官网公布日期', () => {
    const fintech = mastersSeeds.filter((round) => round.id?.startsWith('hkust-fintech-'));
    expect(fintech.map((round) => round.details.deadlineOn)).toEqual(['2026-12-01', '2027-03-01']);
    expect(fintech.every((round) => round.details.opensOn === null)).toBe(true);
    const mma = mastersSeeds.find((round) => round.id === 'cityu-mo-mma-2027-round-1')!;
    expect(mma.details.opensOn).toBe('2026-09-01');
    expect(mma.details.deadlineOn).toBe('2027-04-30');
    const utm = mastersSeeds.find((round) => round.id === 'utm-dma-2027')!;
    expect(utm.details.opensOn).toBe('2026-10-20');
    expect(utm.details.deadlineOn).toBe('2027-05-15');
    for (const round of [...fintech, mma, utm]) {
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
    }
  });

  it('澳门城大、澳理工与圣若瑟 2027/28 只写到官网公布日期', () => {
    const cityuRounds = mastersSeeds.filter((round) => round.id?.startsWith('cityu-mo-msc-'));
    expect(cityuRounds).toHaveLength(3);
    expect(cityuRounds.every((round) => round.details.opensOn === '2026-09-01' && round.details.deadlineOn === '2027-04-30')).toBe(true);
    const mpuRounds = mastersSeeds.filter((round) => round.id?.startsWith('mpu-'));
    expect(mpuRounds.map((round) => round.details.deadlineOn)).toEqual(['2027-05-15', '2027-05-15', '2027-05-15']);
    expect(mpuRounds.every((round) => round.details.opensOn === '2026-10-15')).toBe(true);
    const usj = mastersSeeds.find((round) => round.id === 'usj-business-analytics-2027-phase-1')!;
    expect(usj.details.opensOn).toBe('2026-10-21');
    expect(usj.details.deadlineOn).toBe('2027-04-02');
    for (const round of [...cityuRounds, ...mpuRounds, usj]) {
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
    }
  });

  it('港校 CS/DS 2027/28 截止按项目官网精度分开记录', () => {
    const hku = mastersSeeds.filter((round) => round.id?.startsWith('hku-mdasc-'));
    expect(hku.map((round) => round.details.deadlineOn)).toEqual(['2026-12-01', '2027-04-30']);
    expect(hku.map((round) => round.details.deadlineAt)).toEqual(['2026-12-01T12:00:00+08:00', '2027-04-30T12:00:00+08:00']);
    expect(hku.every((round) => round.details.deadlineTimeZone === 'Asia/Hong_Kong')).toBe(true);

    const cuhk = mastersSeeds.find((round) => round.id === 'cuhk-msccs-2027-main')!;
    expect(cuhk.details.deadlineOn).toBe('2027-01-31');
    expect(cuhk.details.deadlineAt).toBeNull();
    expect(cuhk.details.deadlineTimeZone).toBeNull();

    const cityuCs = mastersSeeds.find((round) => round.id === 'cityu-msccs-2027-main')!;
    const cityuDs = mastersSeeds.find((round) => round.id === 'cityu-mscds-2027-main')!;
    expect(cityuCs.details.deadlineOn).toBe('2027-05-31');
    expect(cityuDs.details.deadlineOn).toBe('2027-03-31');
    expect(cityuCs.details.opensOn).toBe('2026-09-15');
    expect(cityuDs.details.opensOn).toBe('2026-09-15');
    for (const round of [cityuCs, cityuDs]) {
      expect(round.details.deadlineAt).toMatch(/T23:59:00\+08:00$/);
      expect(round.details.deadlineTimeZone).toBe('Asia/Hong_Kong');
    }

    const polyu = mastersSeeds.find((round) => round.id === 'polyu-mscdsa-2027-main')!;
    expect(polyu.details.opensOn).toBe('2026-07-02');
    expect(polyu.details.deadlineOn).toBe('2027-02-25');
    expect(polyu.details.deadlineAt).toBeNull();
    expect(polyu.details.deadlineTimeZone).toBeNull();
  });

  it('NUS 2027 年 8 月入学只记常规轮，早轮不混入', () => {
    const mcomp = mastersSeeds.find((round) => round.id === 'nus-mcomp-cs-2027-august')!;
    const dsml = mastersSeeds.find((round) => round.id === 'nus-dsml-2027-august-regular')!;
    for (const round of [mcomp, dsml]) {
      expect(round.details.opensOn).toBe('2026-10-01');
      expect(round.details.deadlineOn).toBe('2027-01-31');
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
    }
    expect(dsml.details.roundName).toContain('常规');
    expect(dsml.details.sourceNote).toContain('2026-07-15');
  });

  it('岭南与教大 2027/28 只写官网申请期，不把主轮当成最终截止', () => {
    const lingnan = mastersSeeds.find((round) => round.id === 'lingnan-mscds-2027')!;
    expect(lingnan.details.opensOn).toBe('2026-08-01');
    expect(lingnan.details.deadlineOn).toBe('2027-06-30');
    expect(lingnan.details.rolling).toBe(true);
    expect(lingnan.details.mayCloseEarly).toBe(true);

    const eduhk = mastersSeeds.filter((round) => round.id?.startsWith('eduhk-msc'));
    expect(eduhk).toHaveLength(2);
    for (const round of eduhk) {
      expect(round.details.opensOn).toBe('2026-10-05');
      expect(round.details.deadlineOn).toBe('2027-05-10');
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
      expect(round.details.sourceNote).toContain('2027-02-15');
    }
    expect(lingnan.details.deadlineAt).toBeNull();
    expect(lingnan.details.deadlineTimeZone).toBeNull();
  });

  it('澳洲 2027 国际生日期按 offshore 记录，不混入 onshore', () => {
    const anu = mastersSeeds.filter((round) => round.id?.startsWith('anu-mcomp-2027-'));
    expect(anu.map((round) => [round.id, round.details.deadlineOn])).toEqual([
      ['anu-mcomp-2027-semester-1', '2026-12-15'],
      ['anu-mcomp-2027-semester-2', '2027-05-15'],
    ]);

    const unsw = mastersSeeds.filter((round) => round.id?.startsWith('unsw-mdsd-2027-'));
    expect(unsw.map((round) => round.details.deadlineOn)).toEqual(['2026-11-15', '2027-02-25', '2027-06-10']);
    for (const round of unsw) {
      expect(round.details.applicantGroup).toContain('offshore');
      expect(round.details.sourceNote).toContain('onshore');
    }

    const unswOnline = mastersSeeds.filter((round) => round.id?.startsWith('unsw-online-mds-2027-hexa-'));
    expect(unswOnline).toHaveLength(6);
    expect(unswOnline.map((round) => round.details.deadlineOn)).toEqual([
      '2027-01-10', '2027-03-07', '2027-05-02', '2027-06-27', '2027-08-22', '2027-10-17',
    ]);
    expect(unswOnline.every((round) => round.details.studyMode.includes('在线'))).toBe(true);
    expect(unswOnline.every((round) => round.details.sourceNote.includes('不与校园版'))).toBe(true);

    const sydney = mastersSeeds.filter((round) => round.id?.startsWith('sydney-msc'));
    expect(sydney).toHaveLength(4);
    for (const round of sydney) {
      expect(round.details.mayCloseEarly).toBe(true);
      expect(round.details.deadlineAt).toBeNull();
      expect(round.details.deadlineTimeZone).toBeNull();
    }
    expect(sydney.filter((round) => round.id?.includes('semester-2')).every((round) => round.details.deadlineOn === '2027-05-29')).toBe(true);

    const uq = mastersSeeds.filter((round) => round.id?.startsWith('uq-data-science-2027-'));
    expect(uq.map((round) => round.details.deadlineOn)).toEqual(['2026-11-30', '2027-05-31']);
    const uwa = mastersSeeds.filter((round) => round.id?.startsWith('uwa-mscds-2027-'));
    expect(uwa.map((round) => round.details.deadlineOn)).toEqual(['2027-01-11', '2027-06-07']);

    const lse = mastersSeeds.find((round) => round.id === 'lse-msc-data-science-2027-rolling')!;
    expect(lse.details.deadlineStatus).toBe('unannounced');
    expect(lse.details.deadlineOn).toBeNull();
    expect(lse.details.rolling).toBe(true);
    expect(lse.details.sourceNote).toContain('2027-04-22');
    expect(lse.details.sourceNote).toContain('不是申请截止');

    const dsbs = mastersSeeds.filter((round) => round.id?.startsWith('cuhk-dsbs-2027-'));
    expect(dsbs.map((round) => round.details.deadlineOn)).toEqual(['2026-12-31', '2027-02-28']);
    expect(dsbs.every((round) => round.details.rolling && round.details.mayCloseEarly)).toBe(true);

    const daai = mastersSeeds.find((round) => round.id === 'hkbu-daai-2027-main')!;
    expect(daai.details.deadlineOn).toBe('2027-02-01');
    expect(daai.details.deadlineAt).toBeNull();
    expect(daai.details.deadlineTimeZone).toBeNull();

    const imperial = mastersSeeds.filter((round) => round.id?.startsWith('imperial-mres-ai-ml-2027-'));
    expect(imperial.map((round) => round.details.deadlineAt)).toEqual([
      '2027-01-06T23:59:00Z', '2027-03-10T23:59:00Z', '2027-04-28T22:59:00Z',
    ]);
    expect(imperial.every((round) => round.details.deadlineTimeZone === 'Europe/London')).toBe(true);

    const nusStatistics = mastersSeeds.find((round) => round.id === 'nus-msc-statistics-2027-august-regular')!;
    expect(nusStatistics.details.deadlineOn).toBe('2027-01-31');
    expect(nusStatistics.details.opensOn).toBe('2026-10-01');

    const hku = mastersSeeds.filter((round) => round.id?.startsWith('hku-mphil-cs-2027-'));
    expect(hku.map((round) => round.details.deadlineOn)).toEqual(['2026-12-01', '2027-04-30', '2027-08-31']);
    expect(hku.every((round) => round.details.studyType === 'research')).toBe(true);

    const cuhk = mastersSeeds.filter((round) => round.id?.startsWith('cuhk-mphil-cse-2027-'));
    expect(cuhk.map((round) => round.details.deadlineOn)).toEqual(['2026-12-01', '2027-03-31']);

    const polyu = mastersSeeds.find((round) => round.id === 'polyu-mphil-comp-2027')!;
    expect(polyu.details.deadlineOn).toBe('2027-05-31');
    expect(polyu.details.studyType).toBe('research');

    const cityu = mastersSeeds.filter((round) => round.id?.startsWith('cityu-mphil-cs-2027-'));
    expect(cityu.map((round) => round.details.deadlineOn)).toEqual(['2026-12-01', null]);
    expect(cityu[1].details.deadlineStatus).toBe('unannounced');
    expect(cityu[1].details.rolling).toBe(true);

    const hkbu = mastersSeeds.filter((round) => round.id?.startsWith('hkbu-mphil-cs-2027-'));
    expect(hkbu.map((round) => round.details.deadlineOn)).toEqual(['2026-12-01', '2027-04-15']);

    const hkust = mastersSeeds.filter((round) => round.id === 'hkust-mphil-cse-2027-nonlocal');
    expect(hkust).toHaveLength(1);
    expect(hkust[0].details.deadlineOn).toBe('2027-06-01');
    expect(hkust[0].details.deadlineAt).toBe('2027-06-01T23:59:00+08:00');
    expect(hkust[0].details.applicantGroup).toContain('非本地');
    expect(hkust[0].details.officialUrl).toContain('2027-28');

    const sutd = mastersSeeds.find((round) => round.id === 'sutd-mtd-ai-2027-september')!;
    expect(sutd.details.deadlineOn).toBe('2027-05-31');
    expect(sutd.details.deadlineAt).toBeNull();
    expect(sutd.details.openingState).toBe('open');
    expect(sutd.details.officialUrl).toContain('mtd-artificial-intelligence/application');

    const ntuMeng = mastersSeeds.find((round) => round.id === 'ntu-meng-research-2027-august')!;
    expect(ntuMeng.details.deadlineOn).toBe('2027-01-31');
    expect(ntuMeng.details.opensOn).toBe('2026-10-01');
    expect(ntuMeng.details.deadlineAt).toBeNull();
    expect(ntuMeng.details.studyType).toBe('research');
    expect(ntuMeng.details.officialUrl).toContain('radmissionguide');
  });
});
