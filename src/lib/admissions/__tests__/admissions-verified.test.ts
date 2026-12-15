import { describe, expect, it } from 'vitest';
import { AdmissionsProgrammeSchema, AdmissionsSupervisorSchema } from '@/lib/admissions/workspace-types';
import { programmeKeyFor } from '@/lib/admissions/programme';
import { mastersCatalogue } from '@/data/masters-catalogue';
import {
  verifiedAdmissionsProgrammes,
  verifiedAdmissionsSupervisors,
} from '@/data/admissions-verified';

describe('verified admissions content', () => {
  it('keeps verified programme and supervisor coverage explicit', () => {
    expect(verifiedAdmissionsProgrammes).toHaveLength(190);
    expect(verifiedAdmissionsProgrammes.filter(item => item.kind === 'masters')).toHaveLength(143);
    expect(verifiedAdmissionsProgrammes.filter(item => item.kind === 'phd')).toHaveLength(47);
    expect(verifiedAdmissionsSupervisors).toHaveLength(167);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'masters')).toHaveLength(37);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd')).toHaveLength(130);
    expect(verifiedAdmissionsSupervisors.filter(item => !item.programmeKey)).toHaveLength(0);
    expect(verifiedAdmissionsSupervisors.filter(item => item.region === 'hong-kong')).toHaveLength(34);
    expect(verifiedAdmissionsSupervisors.filter(item => item.region === 'uk')).toHaveLength(78);
    expect(verifiedAdmissionsSupervisors.filter(item => item.region === 'australia')).toHaveLength(30);
    for (const id of ['ucl-cs-phd-david-barber', 'ntu-scse-phd-sinno-pan', 'melbourne-cis-phd-christopher-leckie']) {
      expect(verifiedAdmissionsSupervisors.some(item => item.id === id && item.verifiedOn === '2026-12-10')).toBe(true);
    }
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'sit-meng-daniel-wang' && item.acceptingStatus === 'accepting')).toBe(true);
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'cambridge-mphil-acs-neil-lawrence' && item.programmeKey === 'p_uk_14qi6ab')).toBe(true);
    for (const key of ['p_uk_ad63em', 'p_uk_mru4uy']) {
      expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'masters' && item.programmeKey === key).length).toBeGreaterThanOrEqual(3);
    }
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'oxford-mphil-econ-johannes-abeler' && item.programmeKey === 'p_uk_ad63em')).toBe(true);
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'oxford-mphil-econ-stefan-dercon' && item.programmeKey === 'p_uk_ad63em')).toBe(true);
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'cambridge-mphil-econ-sanjeev-goyal' && item.programmeKey === 'p_uk_mru4uy')).toBe(true);
    expect(verifiedAdmissionsSupervisors.filter(item => item.region === 'singapore')).toHaveLength(20);
    const sydneyPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_z20wnz')!;
    expect(sydneyPhd.kind).toBe('phd');
    expect(sydneyPhd.university).toBe('The University of Sydney');
    expect(sydneyPhd.programme).toBe('Doctor of Philosophy (Engineering)');
    expect(sydneyPhd.studyMode).toContain('3–4 年');
    expect(sydneyPhd.tuitionText).toContain('61,300');
    expect(sydneyPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(sydneyPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(6);
    const unswPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_x3gwb4')!;
    expect(unswPhd.kind).toBe('phd');
    expect(unswPhd.university).toBe('UNSW Sydney');
    expect(unswPhd.programme).toBe('Doctor of Philosophy (Computer Science and Engineering)');
    expect(unswPhd.studyMode).toContain('144 UOC');
    expect(unswPhd.tuitionText).toContain('265,849');
    expect(unswPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(unswPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(6);
    expect((unswPhd.requirements.manualHardRequirements ?? []).join(' ')).toContain('本地生');
    expect((unswPhd.requirements.manualHardRequirements ?? []).join(' ')).toContain('国际生不适用');
    expect((unswPhd.requirements.other ?? []).join(' ')).toContain('2026-08-14');
    expect((unswPhd.requirements.other ?? []).join(' ')).toContain('CSC');
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_australia_z20wnz')).toHaveLength(5);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_australia_x3gwb4')).toHaveLength(5);
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'sydney-engineering-irena-koprinska' && item.acceptingStatus === 'accepting')).toBe(true);
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'unsw-cse-wenjie-zhang' && item.acceptingStatus === 'accepting')).toBe(true);
    const anuPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_1pjbq44')!;
    expect(anuPhd.kind).toBe('phd');
    expect(anuPhd.university).toBe('Australian National University');
    expect(anuPhd.programme).toBe('Doctor of Philosophy, School of Computing');
    expect(anuPhd.studyMode).toContain('192 units');
    expect(anuPhd.tuitionText).toContain('58,925');
    expect(anuPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(anuPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(5);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_australia_1pjbq44')).toHaveLength(4);
    expect(verifiedAdmissionsSupervisors.some(item => item.id === 'anu-computing-stephen-gould' && item.acceptingStatus === 'accepting')).toBe(true);
    const adelaidePhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_1u3ldji')!;
    expect(adelaidePhd.kind).toBe('phd');
    expect(adelaidePhd.university).toBe('Adelaide University');
    expect(adelaidePhd.programme).toBe('Doctor of Philosophy');
    expect(adelaidePhd.subject).toBe('计算机科学');
    expect(adelaidePhd.studyMode).toContain('4 年');
    expect(adelaidePhd.tuitionText).toContain('53,700');
    expect(adelaidePhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(adelaidePhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(5);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_australia_1u3ldji')).toHaveLength(4);
    const utsPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_6oga14')!;
    expect(utsPhd.kind).toBe('phd');
    expect(utsPhd.university).toBe('University of Technology Sydney');
    expect(utsPhd.programme).toBe('Doctor of Philosophy (PhD Thesis: Computer Science)');
    expect(utsPhd.studyMode).toContain('全日制 4 年');
    expect(utsPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_australia_6oga14')).toHaveLength(1);
    expect(programmeKeyFor('australia', utsPhd.university, utsPhd.programme, utsPhd.studyType)).toBe(utsPhd.key);
    const monashPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_15buugt')!;
    expect(monashPhd.kind).toBe('phd');
    expect(monashPhd.university).toBe('Monash University');
    expect(monashPhd.programme).toBe('Doctor of Philosophy (Faculty of Information Technology)');
    expect(monashPhd.studyMode).toContain('3–4 年');
    expect(monashPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_australia_15buugt')).toHaveLength(2);
    expect(programmeKeyFor('australia', monashPhd.university, monashPhd.programme, monashPhd.studyType)).toBe(monashPhd.key);
    const uwaPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_1oxriet')!;
    expect(uwaPhd.kind).toBe('phd');
    expect(uwaPhd.university).toBe('The University of Western Australia');
    expect(uwaPhd.programme).toBe('Doctor of Philosophy (Computer Science)');
    expect(uwaPhd.studyMode).toContain('3–4 年');
    expect(uwaPhd.tuitionText).toContain('222,744');
    expect(uwaPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(uwaPhd.requirements.minimumGpa).toBe(70);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_australia_1oxriet')).toHaveLength(2);
    expect(programmeKeyFor('australia', uwaPhd.university, uwaPhd.programme, uwaPhd.studyType)).toBe(uwaPhd.key);
    const sutdPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_singapore_1q7lxoj')!;
    expect(sutdPhd.kind).toBe('phd');
    expect(sutdPhd.university).toBe('Singapore University of Technology and Design');
    expect(sutdPhd.programme).toBe('Doctor of Philosophy (Information Systems Technology and Design)');
    expect(sutdPhd.studyMode).toContain('3–5 年');
    expect(sutdPhd.tuitionText).toContain('33,250');
    expect(sutdPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_singapore_1q7lxoj')).toHaveLength(1);
    expect(programmeKeyFor('singapore', sutdPhd.university, sutdPhd.programme, sutdPhd.studyType)).toBe(sutdPhd.key);
    const melbournePhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_1xriceo')!;
    expect(melbournePhd.kind).toBe('phd');
    expect(melbournePhd.university).toBe('The University of Melbourne');
    expect(melbournePhd.programme).toBe('Doctor of Philosophy - Engineering and IT');
    expect(melbournePhd.subject).toBe('计算机与信息系统');
    expect(melbournePhd.studyMode).toBe('全日制 4 年；兼读 8 年');
    expect(melbournePhd.requirements.minimumGpa).toBe(75);
    expect(melbournePhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(melbournePhd.tuitionText).toContain('314,846');
    expect(programmeKeyFor('australia', melbournePhd.university, melbournePhd.programme, melbournePhd.studyType)).toBe(melbournePhd.key);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === melbournePhd.key)).toHaveLength(2);
    const smuPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_singapore_kn6yjd')!;
    expect(smuPhd.kind).toBe('phd');
    expect(smuPhd.university).toBe('Singapore Management University');
    expect(smuPhd.programme).toBe('PhD in Computer Science');
    expect(smuPhd.subject).toBe('计算机科学');
    expect(smuPhd.studyMode).toBe('全日制 3–5 年');
    expect(smuPhd.requirements.english).toHaveLength(0);
    expect(smuPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(5);
    expect(programmeKeyFor('singapore', smuPhd.university, smuPhd.programme, smuPhd.studyType)).toBe(smuPhd.key);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === smuPhd.key)).toHaveLength(7);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_australia_13xgocy')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_1lb2sb8')).toBe(true);
    for (const key of ['p_uk_1rk7tve', 'p_uk_1me0dz1', 'p_uk_1lb2sb8']) {
      const ucl = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(ucl.tuitionText).toContain('2027/28');
      expect(ucl.officialUrl).toContain('/study/prospective-students/graduate/courses/');
      expect(ucl.verifiedOn).toBe('2026-12-08');
    }
    for (const key of ['p_uk_ad63em', 'p_uk_mru4uy', 'p_uk_s5rx18', 'p_uk_1vjc04y', 'p_uk_mstrqd']) {
      const g5 = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(g5.verifiedOn).toBe('2026-12-08');
      expect(g5.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(6);
    }
    const imperialEconomics = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_mstrqd')!;
    expect(imperialEconomics.programme).toBe('MSc Economics & Strategy for Business');
    expect(imperialEconomics.tuitionText).toContain('£48,000');
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_ad63em' && item.studyMode === '全日制 21 个月')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_mru4uy' && item.studyMode === '全日制 9 个月')).toBe(true);
    expect(verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_mru4uy')?.tuitionText).toContain('46,128');
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_s5rx18' && item.tuitionText.includes('43,100'))).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_1vjc04y' && item.tuitionText.includes('40,800'))).toBe(true);
    for (const key of ['p_uk_1fl02we', 'p_uk_1r29cfu']) {
      const lse = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(lse.verifiedOn).toBe('2026-12-09');
      expect(lse.studyType).toBe('taught');
      expect(lse.tuitionText).toContain('2027/28');
      expect(lse.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    }
    expect(verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1fl02we')?.programme).toBe('MSc Management, Strategy and Economic Analysis');
    const lsePhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1jt2009')!;
    expect(lsePhd.kind).toBe('phd');
    expect(lsePhd.programme).toBe('MRes/PhD Economics');
    expect(lsePhd.studyMode).toContain('5–6 年');
    expect(lsePhd.tuitionText).toContain('5,368');
    expect(lsePhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(8);
    const oxfordDphil = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1s3437l')!;
    expect(oxfordDphil.kind).toBe('phd');
    expect(oxfordDphil.programme).toBe('DPhil in Economics');
    expect(oxfordDphil.studyMode).toBe('全日制 3–4 年');
    expect(oxfordDphil.tuitionText).toContain('32,690');
    expect(oxfordDphil.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(8);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1s3437l')).toHaveLength(4);
    const cambridgePhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_12g7b79')!;
    expect(cambridgePhd.kind).toBe('phd');
    expect(cambridgePhd.programme).toBe('PhD in Computer Science');
    expect(cambridgePhd.studyMode).toBe('全日制 3–4 年');
    expect(cambridgePhd.requirements.english?.[0]?.minimum).toBe(7.5);
    expect(cambridgePhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(8);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_12g7b79')).toHaveLength(4);
    const cambridgeMlmi = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1l60qx2')!;
    expect(cambridgeMlmi.kind).toBe('masters');
    expect(cambridgeMlmi.studyMode).toBe('全日制 11 个月');
    expect(cambridgeMlmi.requirements.english?.[0]?.minimum).toBe(7);
    expect(cambridgeMlmi.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(8);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1jt2009')).toHaveLength(4);
    expect(verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1r29cfu')?.programme).toBe('MSc Accounting and Finance');
    expect(verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1fl02we')?.tuitionText).toContain('41,900');
    expect(verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1r29cfu')?.tuitionText).toContain('45,200');
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_12hgo44')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_5ucevk')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_singapore_1guuftl')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_hong_kong_le220l')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_singapore_88svtd')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_2154d1')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_1mu8lgu')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_lo7awr')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_yb0jj0')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_teu8ht')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_1od12j8')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_1yew6ud')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_singapore_hf85c8')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_hong_kong_1m5omt5')).toBe(false);
    for (const key of ['p_hong_kong_1112k6w', 'p_hong_kong_6scip', 'p_hong_kong_c4homg']) {
      const economics = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(economics.tuitionText).toBeTruthy();
      expect((economics.requirements.manualHardRequirements ?? []).length).toBeGreaterThan(0);
      expect(economics.verifiedOn).toBe('2026-12-08');
    }
    for (const key of ['p_hong_kong_ea0d9j', 'p_hong_kong_1x2sdse', 'p_hong_kong_15cxnpz']) {
      const finance = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(finance.tuitionText).toContain('2027/28');
      expect(finance.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThan(0);
      expect(finance.verifiedOn).toBe('2026-12-08');
    }
    for (const key of ['p_uk_qaj1ci', 'p_uk_tl2scj', 'p_uk_uc3mhg', 'p_uk_8ljkd6']) {
      const g5 = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(g5.tuitionText).toContain('2027/28');
      expect(g5.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
      expect(g5.requirements.sourceUrl).toContain('https://');
      expect(g5.verifiedOn).toBe('2026-12-08');
    }
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_qaj1ci' && item.university === 'University of Cambridge' && item.programme === 'Master of Finance')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_tl2scj' && item.university === 'Imperial College London' && item.programme === 'MSc Finance')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_uc3mhg' && item.university === 'London School of Economics and Political Science' && item.programme === 'MSc Finance')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_8ljkd6' && item.university === 'University College London' && item.programme === 'MSc Finance')).toBe(true);
    expect(verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_uc3mhg')?.studyMode).toBe('全日制 10 个月');
    expect(verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_8ljkd6')?.studyMode).toBe('全日制 11 个月');
    for (const key of ['p_uk_1rk7tve', 'p_uk_1me0dz1', 'p_uk_1lb2sb8']) {
      const ucl = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(ucl.requirements.english?.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(ucl.requirements.english?.some(item => item.test === 'ielts' && item.minimum >= 6.5)).toBe(true);
      expect(ucl.requirements.english?.some(item => item.test === 'pte')).toBe(true);
    }
    for (const key of ['p_australia_1w06ua8', 'p_australia_oe2es1']) {
      const au = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(au.requirements.english?.some(item => item.test === 'ielts' && item.minimum === 6.5)).toBe(true);
      expect(au.requirements.sourceNote).toContain('2027');
    }
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_uk_mug1o6')).toBe(false);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_hong_kong_bdrh35')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_1g0gkcd')).toBe(true);
    expect(verifiedAdmissionsProgrammes.some(item => item.key === 'p_macau_1idnynt')).toBe(true);
    for (const key of ['p_hong_kong_1vil3oy', 'p_hong_kong_10biwm9', 'p_hong_kong_mvo7iz', 'p_hong_kong_eln3yj', 'p_hong_kong_1q9t1l9', 'p_uk_1o0qjz2']) {
      expect(verifiedAdmissionsProgrammes.some(item => item.key === key)).toBe(true);
      expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === key).length).toBeGreaterThanOrEqual(2);
    }
    for (const key of [
      'p_uk_1gcg56z',
      'p_uk_hwl1ex',
      'p_uk_1tspim5',
      'p_uk_inx4ge',
      'p_uk_1a5lwqq',
      'p_uk_1jus8ui',
    ]) {
      const edinburgh = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(edinburgh.kind).toBe('phd');
      expect(edinburgh.university).toBe('The University of Edinburgh');
      expect(edinburgh.programme).toContain('Informatics:');
      expect(edinburgh.studyMode).toContain('全日制 3 年');
      expect(edinburgh.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
      expect(edinburgh.requirements.english?.length).toBe(3);
      expect(edinburgh.officialUrl).toContain('study.ed.ac.uk/programmes/postgraduate-research/');
    }
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1tspim5')).toHaveLength(1);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1a5lwqq')).toHaveLength(1);
    for (const key of ['p_uk_1gcg56z', 'p_uk_hwl1ex', 'p_uk_inx4ge', 'p_uk_1jus8ui']) {
      expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === key)).toHaveLength(1);
    }
    const manchesterPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1k2mqin')!;
    expect(manchesterPhd.kind).toBe('phd');
    expect(manchesterPhd.programme).toBe('PhD Computer Science');
    expect(manchesterPhd.studyMode).toContain('3.5 年');
    expect(manchesterPhd.tuitionText).toContain('31,400');
    expect(manchesterPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(manchesterPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1k2mqin')).toHaveLength(4);
    const kclPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1mofdtj')!;
    expect(kclPhd.kind).toBe('phd');
    expect(kclPhd.programme).toBe('Computer Science Research MPhil/PhD');
    expect(kclPhd.studyMode).toContain('3–4 年');
    expect(kclPhd.requirements.english?.[1]?.minimum).toBe(92);
    expect(kclPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1mofdtj')).toHaveLength(2);
    const bristolPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_vgx8uf')!;
    expect(bristolPhd.kind).toBe('phd');
    expect(bristolPhd.university).toBe('University of Bristol');
    expect(bristolPhd.programme).toBe('PhD Computer Science');
    expect(bristolPhd.tuitionText).toContain('28,300');
    expect(bristolPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(bristolPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_vgx8uf')).toHaveLength(2);
    const warwickPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1qm2v98')!;
    expect(warwickPhd.kind).toBe('phd');
    expect(warwickPhd.programme).toBe('Computer Science MPhil/PhD');
    expect(warwickPhd.studyMode).toContain('3–4 年');
    expect(warwickPhd.tuitionText).toContain('34,765');
    expect(warwickPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1qm2v98')).toHaveLength(2);
    const glasgowPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_3p4ruz')!;
    expect(glasgowPhd.kind).toBe('phd');
    expect(glasgowPhd.programme).toBe('Computing Science PhD');
    expect(glasgowPhd.tuitionText).toContain('33,708');
    expect(glasgowPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(glasgowPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_3p4ruz')).toHaveLength(2);
    const nottinghamPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_403fl')!;
    expect(nottinghamPhd.kind).toBe('phd');
    expect(nottinghamPhd.programme).toBe('Computer Science PhD');
    expect(nottinghamPhd.studyMode).toContain('4 年');
    expect(nottinghamPhd.tuitionText).toContain('33,100');
    expect(nottinghamPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(nottinghamPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_403fl')).toHaveLength(2);
    const sheffieldPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1qx1rd7')!;
    expect(sheffieldPhd.kind).toBe('phd');
    expect(sheffieldPhd.university).toBe('The University of Sheffield');
    expect(sheffieldPhd.tuitionText).toContain('31,870');
    expect(sheffieldPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(sheffieldPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(4);
    expect((sheffieldPhd.requirements.other ?? []).join(' ')).toContain('31,870');
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1qx1rd7')).toHaveLength(2);
    const stAndrewsPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_c0lo7x')!;
    expect(stAndrewsPhd.kind).toBe('phd');
    expect(stAndrewsPhd.programme).toBe('Computer Science PhD');
    expect(stAndrewsPhd.tuitionText).toContain('28,140');
    expect(stAndrewsPhd.requirements.english?.[0]?.minimum).toBe(7);
    expect(stAndrewsPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_c0lo7x')).toHaveLength(2);
    const bathPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1mjxb0x')!;
    expect(bathPhd.kind).toBe('phd');
    expect(bathPhd.programme).toBe('Computer Science PhD');
    expect(bathPhd.tuitionText).toContain('31,350');
    expect(bathPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(bathPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1mjxb0x')).toHaveLength(2);
    const birminghamPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_qhsx82')!;
    expect(birminghamPhd.kind).toBe('phd');
    expect(birminghamPhd.university).toBe('University of Birmingham');
    expect(birminghamPhd.tuitionText).toContain('30,780');
    expect(birminghamPhd.requirements.english?.[0]?.minimum).toBe(6);
    expect(birminghamPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_qhsx82')).toHaveLength(3);
    const yorkPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1t26yf')!;
    expect(yorkPhd.kind).toBe('phd');
    expect(yorkPhd.university).toBe('University of York');
    expect(yorkPhd.tuitionText).toContain('32,030');
    expect(yorkPhd.requirements.english?.[0]?.minimum).toBe(6);
    expect(yorkPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(7);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1t26yf')).toHaveLength(2);
    const exeterPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1wulvji')!;
    expect(exeterPhd.kind).toBe('phd');
    expect(exeterPhd.university).toBe('University of Exeter');
    expect(exeterPhd.tuitionText).toContain('29,700');
    expect(exeterPhd.requirements.english?.[0]?.minimum).toBe(6);
    expect(exeterPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(6);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1wulvji')).toHaveLength(2);
    const liverpoolPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_18rrz92')!;
    expect(liverpoolPhd.kind).toBe('phd');
    expect(liverpoolPhd.university).toBe('University of Liverpool');
    expect(liverpoolPhd.tuitionText).toContain('待公布');
    expect(liverpoolPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(liverpoolPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(6);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_18rrz92')).toHaveLength(2);
    const leedsPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1uas2u7')!;
    expect(leedsPhd.kind).toBe('phd');
    expect(leedsPhd.university).toBe('University of Leeds');
    expect(leedsPhd.programme).toBe('PhD Computer Science');
    expect(leedsPhd.studyMode).toContain('全日制 3 年');
    expect(leedsPhd.tuitionText).toContain('33,000');
    expect(leedsPhd.tuitionText).toContain('待公布');
    expect(leedsPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(leedsPhd.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(6);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1uas2u7')).toHaveLength(1);
    const qmulResearchMsc = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1jv5svy')!;
    expect(qmulResearchMsc.kind).toBe('masters');
    expect(qmulResearchMsc.university).toBe('Queen Mary University of London');
    expect(qmulResearchMsc.programme).toBe('Computer Science by Research MSc');
    expect(qmulResearchMsc.studyType).toBe('research');
    expect(qmulResearchMsc.studyMode).toContain('全日制 1 年');
    expect(qmulResearchMsc.tuitionText).toContain('33,150');
    expect(qmulResearchMsc.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(qmulResearchMsc.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(6);
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'masters' && item.programmeKey === 'p_uk_1jv5svy')).toHaveLength(6);
    const qmulPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1n3jr0z')!;
    expect(qmulPhd.kind).toBe('phd');
    expect(qmulPhd.university).toBe('Queen Mary University of London');
    expect(qmulPhd.programme).toBe('PhD Computer Science');
    expect(qmulPhd.studyMode).toContain('3–4 年');
    expect(qmulPhd.tuitionText).toContain('待官网公布');
    expect(qmulPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(qmulPhd.requirements.manualHardRequirements?.join(' ')).toContain('全年接受申请');
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_1n3jr0z')).toHaveLength(3);
    expect(programmeKeyFor('uk', qmulPhd.university, qmulPhd.programme, qmulPhd.studyType)).toBe(qmulPhd.key);
    const qmulCatalogueEntry = mastersCatalogue.find(item => item.university === 'Queen Mary University of London' && item.programme === 'Computer Science by Research MSc')!;
    expect(qmulCatalogueEntry.key).toBe(qmulResearchMsc.key);

    const nusPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_singapore_6j4ajd')!;
    expect(nusPhd.kind).toBe('phd');
    expect(nusPhd.university).toBe('National University of Singapore');
    expect(nusPhd.programme).toBe('PhD in Computer Science');
    expect(nusPhd.studyMode).toContain('最长 5 年');
    expect(nusPhd.tuitionText).toContain('待 NUS 公布');
    expect(nusPhd.requirements.english?.map(item => item.minimum)).toEqual([6.0, 90]);
    expect(nusPhd.requirements.manualHardRequirements?.join(' ')).toContain('2026-12-15');
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_singapore_6j4ajd')).toHaveLength(4);
    expect(programmeKeyFor('singapore', nusPhd.university, nusPhd.programme, nusPhd.studyType)).toBe(nusPhd.key);

    const ntuPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_singapore_msmhfv')!;
    expect(ntuPhd.kind).toBe('phd');
    expect(ntuPhd.university).toBe('Nanyang Technological University');
    expect(ntuPhd.programme).toBe('Doctor of Philosophy (Computing and Data Science)');
    expect(ntuPhd.studyMode).toContain('全日制 2–5 年');
    expect(ntuPhd.tuitionText).toContain('待 NTU 公布');
    expect(ntuPhd.requirements.manualHardRequirements?.join(' ')).toContain('2027-01-31');
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_singapore_msmhfv')).toHaveLength(3);
    expect(programmeKeyFor('singapore', ntuPhd.university, ntuPhd.programme, ntuPhd.studyType)).toBe(ntuPhd.key);

    const imperialPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_16iso7n')!;
    expect(imperialPhd.kind).toBe('phd');
    expect(imperialPhd.university).toBe('Imperial College London');
    expect(imperialPhd.programme).toBe('Computing Research PhD');
    expect(imperialPhd.studyMode).toContain('3–4 年');
    expect(imperialPhd.tuitionText).toContain('待 Imperial 公布');
    expect(imperialPhd.requirements.english?.map(item => item.minimum)).toEqual([6.5, 92, 62]);
    expect(imperialPhd.requirements.manualHardRequirements?.join(' ')).toContain('申请费为 0');
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_16iso7n')).toHaveLength(2);
    expect(programmeKeyFor('uk', imperialPhd.university, imperialPhd.programme, imperialPhd.studyType)).toBe(imperialPhd.key);

    const uclPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_sa62rv')!;
    expect(uclPhd.kind).toBe('phd');
    expect(uclPhd.university).toBe('University College London');
    expect(uclPhd.programme).toBe('Computer Science (4 Year Programme) MPhil/PhD');
    expect(uclPhd.studyMode).toContain('全日制 4 年');
    expect(uclPhd.tuitionText).toContain('待 UCL 公布');
    expect(uclPhd.requirements.english?.[0]?.minimum).toBe(6.5);
    expect(uclPhd.requirements.manualHardRequirements?.join(' ')).toContain('2027-01-08');
    expect(verifiedAdmissionsSupervisors.filter(item => item.kind === 'phd' && item.programmeKey === 'p_uk_sa62rv')).toHaveLength(5);
    expect(programmeKeyFor('uk', uclPhd.university, uclPhd.programme, uclPhd.studyType)).toBe(uclPhd.key);
    expect(new Set(verifiedAdmissionsSupervisors.map(item => item.university))).toEqual(new Set([
      '香港大学',
      '香港中文大学',
      '香港科技大学',
      '香港理工大学',
      '香港城市大学',
      '香港浸会大学',
      'Singapore Management University',
      '澳门科技大学',
      'Griffith University',
      'University of Oxford',
      'University of Cambridge',
      'Imperial College London',
      'University College London',
      'London School of Economics and Political Science',
      'The University of Edinburgh',
      'The University of Manchester',
      "King's College London",
      'University of Bristol',
      'The University of Warwick',
      'University of Glasgow',
      'University of Nottingham',
      'The University of Sheffield',
      'University of St Andrews',
      'University of Bath',
      'University of Birmingham',
      'University of York',
      'University of Exeter',
      'University of Liverpool',
      'University of Leeds',
      'Queen Mary University of London',
      'The University of Melbourne',
      'UNSW Sydney',
      'The University of Sydney',
      'Monash University',
      'Australian National University',
      'The University of Western Australia',
      'Adelaide University',
      'University of Technology Sydney',
      'National University of Singapore',
      'Nanyang Technological University',
      'Singapore University of Technology and Design',
      '新加坡理工大学',
    ]));
  });

  it('keeps Macau and Sydney P1 checklists and closes manual requirement coverage', () => {
    const sources: Record<string, string> = {
      p_macau_1b4ur72: 'https://fof.cityu.edu.mo/en/masterofscienceinfintech',
      p_macau_bajd9a: 'https://grs.um.edu.mo/index.php/prospective-students/master-postgraduate-certificate-diploma-programmes/',
      p_macau_1k1ysbd: 'https://grs.um.edu.mo/index.php/prospective-students/master-postgraduate-certificate-diploma-programmes/',
      p_macau_nzoxpb: 'https://sgs.must.edu.mo/masters/faculty/view/388.html?locale=en_US',
      p_macau_147cg4j: 'https://www.must.edu.mo/cn/sgs/admission/doctoral',
      p_australia_dadzxc: 'https://www.sydney.edu.au/courses/courses/pc/master-of-computer-science.html?student=international',
    };
    for (const [key, sourceUrl] of Object.entries(sources)) {
      const programme = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(programme.requirements.sourceUrl).toBe(sourceUrl);
      expect(programme.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(programme.requirements.verifiedOn).toBe('2026-12-11');
    }
    for (const programme of verifiedAdmissionsProgrammes) {
      expect(programme.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(1);
    }
    const umCs = verifiedAdmissionsProgrammes.find(item => item.key === 'p_macau_bajd9a')!;
    expect((umCs.requirements.manualHardRequirements ?? []).join(' ')).toContain('CET-6 430');
    const cityuMacau = verifiedAdmissionsProgrammes.find(item => item.key === 'p_macau_1b4ur72')!;
    expect(cityuMacau.tuitionText).toContain('120,000');
    const mustPhd = verifiedAdmissionsProgrammes.find(item => item.key === 'p_macau_147cg4j')!;
    expect(mustPhd.kind).toBe('phd');
    expect((mustPhd.requirements.manualHardRequirements ?? []).join(' ')).toContain('硕士学位');
  });

  it('keeps five Hong Kong research masters on official admission pages', () => {
    const sources: Record<string, string> = {
      p_hong_kong_10rtpnz: 'https://www.cse.cuhk.edu.hk/admission/mphil-phd/regular-admission/',
      p_hong_kong_1oujxs1: 'https://gradsch.hku.hk/prospective_students/application/admission_requirement',
      p_hong_kong_hz1ie7: 'https://gs.hkbu.edu.hk/sc/admission/research-postgraduate-programmes/application/admission-requirements',
      p_hong_kong_1fs3quh: 'https://www.polyu.edu.hk/study/pg/research-postgraduate/2023/admission-requirements-rpg',
      p_hong_kong_1in336: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/mphil-phd-cse',
    };
    for (const [key, sourceUrl] of Object.entries(sources)) {
      const programme = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(programme.kind).toBe('masters');
      expect(programme.studyType).toBe('research');
      expect(programme.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(programme.requirements.sourceUrl).toBe(sourceUrl);
    }
  });

  it('keeps six Hong Kong taught computing programmes on official requirement pages', () => {
    const sources: Record<string, string> = {
      p_hong_kong_930lae: 'https://www.msc-cs.hku.hk/Admission/Requirements',
      p_hong_kong_v7jvui: 'https://msc.cse.cuhk.edu.hk/?page_id=136&lang=en',
      p_hong_kong_sgh9i6: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-bdt',
      p_hong_kong_h78obc: 'https://prog-crs.hkust.edu.hk/pgprog/2027-28/msc-it',
      p_hong_kong_vwx260: 'https://www.polyu.edu.hk/comp/study/taught-postgraduate-programme/mscit/entrance-requirements/',
      p_hong_kong_1pe0bby: 'https://www.cs.cityu.edu.hk/academic-programmes/msc-computer-science/admissions',
    };
    for (const [key, sourceUrl] of Object.entries(sources)) {
      const programme = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(programme.kind).toBe('masters');
      expect(programme.studyType).toBe('taught');
      expect(programme.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(programme.requirements.sourceUrl).toBe(sourceUrl);
    }
  });

  it('keeps six Hong Kong DS/BA/IT checklists on 2027 official pages', () => {
    const sources: Record<string, string> = {
      p_hong_kong_1vmem6k: 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/college-of-business/p84',
      p_hong_kong_1kxnqs9: 'https://www.ds.cityu.edu.hk/programmes/postgraduate-programmes/msds',
      p_hong_kong_1sb96s3: 'https://ar.hkbu.edu.hk/tpg-admissions/programmes/master-of-science-msc-in-data-analytics-and-artificial-intelligence',
      p_hong_kong_8f3guw: 'https://ar.hkbu.edu.hk/tpg-admissions/programmes/master-of-science-msc-in-information-technology-management',
      p_hong_kong_dpjkay: 'https://www.polyu.edu.hk/mm/study/tpg/ba/admissions/',
      p_hong_kong_1i9cf89: 'https://www.polyu.edu.hk/dsai/study/tpg/mscdsa/entrance-requirements/',
    };
    for (const [key, sourceUrl] of Object.entries(sources)) {
      const programme = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(programme.kind).toBe('masters');
      expect(programme.studyType).toBe('taught');
      expect(programme.requirements.sourceUrl).toBe(sourceUrl);
      expect(programme.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(programme.requirements.verifiedOn).toBe(key === 'p_hong_kong_1vmem6k' ? '2026-12-12' : '2026-12-11');
    }
    const daai = verifiedAdmissionsProgrammes.find(item => item.key === 'p_hong_kong_1sb96s3')!;
    expect(daai.tuitionText).toContain('300,000');
    expect((daai.requirements.manualHardRequirements ?? []).join(' ')).toContain('IELTS 6.0');
  });

  it('keeps G5, NTU and Australia P1 checklists on official requirement pages', () => {
    const sources: Record<string, string> = {
      p_uk_14qi6ab: 'https://www.postgraduate.study.cam.ac.uk/courses/directory/cscsmpacs/requirements',
      p_uk_1pnslay: 'https://www.ox.ac.uk/admissions/graduate/courses/msc-advanced-computer-science',
      p_uk_1y9uug1: 'https://www.imperial.ac.uk/study/courses/postgraduate-taught/artificial-intelligence-machine-learning/',
      p_singapore_v1zq3z: 'https://www.ntu.edu.sg/computing/admissions/graduate-programmes/detail/master-of-science-in-artificial-intelligence',
      p_australia_1ajqj79: 'https://handbook.unimelb.edu.au/2027/courses/mc-cs/entry-participation-requirements',
      p_australia_1ikf1l5: 'https://study.uq.edu.au/study-options/programs/master-computer-science-5522',
    };
    for (const [key, sourceUrl] of Object.entries(sources)) {
      const programme = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(programme.requirements.sourceUrl).toBe(sourceUrl);
      expect(programme.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(programme.requirements.verifiedOn).toBe('2026-12-11');
    }
    const cambridge = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_14qi6ab')!;
    expect((cambridge.requirements.manualHardRequirements ?? []).join(' ')).toContain('一等荣誉');
    expect((cambridge.requirements.manualHardRequirements ?? []).join(' ')).not.toContain('研究型');
    const imperial = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1y9uug1')!;
    expect((imperial.requirements.manualHardRequirements ?? []).join(' ')).toContain('TOEFL 92');
    const melbourne = verifiedAdmissionsProgrammes.find(item => item.key === 'p_australia_1ajqj79')!;
    expect((melbourne.requirements.manualHardRequirements ?? []).join(' ')).toContain('TOEFL 81');
  });

  it('keeps fee-prone records pointing at official requirement pages', () => {
    const sources: Record<string, string> = {
      p_hong_kong_1vlrjxv: 'https://mimt.hkust.edu.hk/admission/admission-requirements',
      p_singapore_19vbtev: 'https://www.comp.nus.edu.sg/programmes/pg/mcs/admissions/',
      p_singapore_rktnsy: 'https://www.comp.nus.edu.sg/programmes/pg/misc/admissions/',
      p_singapore_9s35kl: 'https://www.sutd.edu.sg/programme-listing/mtd-artificial-intelligence/application/',
      p_uk_1qx1rd7: 'https://www.sheffield.ac.uk/cs/phd-study/apply',
    };
    for (const [key, sourceUrl] of Object.entries(sources)) {
      const programme = verifiedAdmissionsProgrammes.find(item => item.key === key)!;
      expect(programme.requirements.sourceUrl).toBe(sourceUrl);
      expect(programme.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(1);
    }
    const mimt = verifiedAdmissionsProgrammes.find(item => item.key === 'p_hong_kong_1vlrjxv')!;
    expect(mimt.requirements.manualHardRequirements?.length ?? 0).toBeGreaterThanOrEqual(4);
    const sheffield = verifiedAdmissionsProgrammes.find(item => item.key === 'p_uk_1qx1rd7')!;
    expect((sheffield.requirements.manualHardRequirements ?? []).join(' ')).not.toContain('学费');
  });

  it('parses every row and keeps programme keys aligned with the merge key', () => {
    for (const row of verifiedAdmissionsProgrammes) {
      const parsed = AdmissionsProgrammeSchema.parse(row);
      expect(parsed.key).toBe(programmeKeyFor(parsed.region, parsed.university, parsed.programme, parsed.studyType));
      expect(['2026-12-06', '2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14']).toContain(parsed.verifiedOn);
      expect(parsed.isDemo).toBe(false);
      expect(parsed.requirements.isDemo).toBe(false);
      expect(parsed.requirements.sourceUrl.startsWith('https://')).toBe(true);
      expect(parsed.requirements.sourceNote.length).toBeGreaterThan(10);
      expect(parsed.officialUrl.startsWith('https://')).toBe(true);
    }
    expect(new Set(verifiedAdmissionsProgrammes.map(item => item.key)).size).toBe(verifiedAdmissionsProgrammes.length);
  });

  it('links every supervisor to a known programme and keeps provenance', () => {
    const programmeKeys = new Set(verifiedAdmissionsProgrammes.map(item => item.key));
    for (const row of verifiedAdmissionsSupervisors) {
      const parsed = AdmissionsSupervisorSchema.parse(row);
      expect(parsed.isDemo).toBe(false);
      expect(parsed.status).toBe('published');
      expect(['2026-12-06', '2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-15']).toContain(parsed.verifiedOn);
      expect(parsed.officialUrl.startsWith('https://')).toBe(true);
      expect(parsed.programmeKey === null || programmeKeys.has(parsed.programmeKey)).toBe(true);
      expect(parsed.contactNote.length).toBeGreaterThan(8);
    }
    expect(new Set(verifiedAdmissionsSupervisors.map(item => item.id)).size).toBe(verifiedAdmissionsSupervisors.length);
  });

  it('does not ship demo wording in production content', () => {
    const serialized = JSON.stringify({ verifiedAdmissionsProgrammes, verifiedAdmissionsSupervisors });
    expect(serialized).not.toContain('演示');
    expect(serialized).not.toContain('示例导师');
  });
});
