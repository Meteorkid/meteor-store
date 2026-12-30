import { describe, expect, it } from 'vitest';
import { mastersCatalogue } from '@/data/masters-catalogue';
import { buildCatalogueFacets, compareCatalogueText, EMPTY_CATALOGUE_FILTERS, filterCatalogue, groupCatalogueSchools, latestVerifiedOn, mergeCatalogue } from '../catalogue';

const now = new Date('2026-12-05T09:00:00+08:00');

describe('2027 硕士目录', () => {
  it('每个地区至少 8 所学校，项目键唯一且官网可追溯', () => {
    expect(mastersCatalogue.length).toBeGreaterThanOrEqual(360);
    const regions = new Map<string, Set<string>>();
    for (const entry of mastersCatalogue) {
      const schools = regions.get(entry.region) ?? new Set<string>();
      schools.add(entry.university);
      regions.set(entry.region, schools);
      expect(entry.intakeYear).toBe(2027);
      expect(entry.officialUrl).toMatch(/^https:\/\//);
      expect(entry.sourceNote.length).toBeGreaterThan(10);
    }
    expect([...regions.keys()].sort()).toEqual(['australia', 'hong-kong', 'macau', 'singapore', 'uk']);
    for (const schools of regions.values()) expect(schools.size).toBeGreaterThanOrEqual(8);
    expect(new Set(mastersCatalogue.map(entry => entry.key)).size).toBe(mastersCatalogue.length);
  });


  it('每个项目都有标准中文名，研究型覆盖每个地区', () => {
    expect(mastersCatalogue.every(entry => entry.programmeZh.length > 0 && /[\u3400-\u9fff]/.test(entry.programmeZh))).toBe(true);
    expect(mastersCatalogue.filter(entry => entry.studyType === 'research').length).toBeGreaterThanOrEqual(30);
    for (const region of ['hong-kong', 'macau', 'singapore', 'uk', 'australia']) {
      expect(mastersCatalogue.some(entry => entry.region === region && entry.studyType === 'research')).toBe(true);
    }
    expect(mastersCatalogue.some(entry => entry.programmeZh === '计算机科学理学硕士')).toBe(true);
    expect(mastersCatalogue.some(entry => entry.programmeZh.includes('哲学硕士（MPhil）'))).toBe(true);
  });

  it('同名专业不同学校不会串键', () => {
    const finance = mastersCatalogue.filter(entry => entry.programme === 'MSc in Finance');
    expect(finance.length).toBeGreaterThan(5);
    expect(new Set(finance.map(entry => entry.key)).size).toBe(finance.length);
  });

  it('不把 LSE 的 MRes/PhD 误写成独立 MPhil 硕士项目', () => {
    expect(mastersCatalogue.some(entry => entry.university === 'London School of Economics and Political Science' && entry.programme === 'MPhil in Economics')).toBe(false);
  });

  it('不保留官网明确不招 MPhil 的 CityU 数据科学行，并列出 UNSW 线下数据科学硕士', () => {
    expect(mastersCatalogue.some(entry => entry.university === '香港城市大学' && entry.programme === 'MPhil in Data Science')).toBe(false);
    const unswDataScience = mastersCatalogue.find(entry => entry.programme === 'Master of Data Science and Decisions');
    expect(unswDataScience?.studyMode).toBe('全日制 2 年');
    expect(unswDataScience?.programmeZh).toBe('数据科学与决策硕士');
    expect(mastersCatalogue.some(entry => entry.programme === 'Master of Data Science' && entry.studyMode.includes('在线'))).toBe(true);
  });

  it('已有 P1 与轮次的剑桥 MLMI、QMUL 研究型硕士必须在目录中可见', () => {
    const mlmi = mastersCatalogue.find(entry => entry.university === 'University of Cambridge' && entry.programme === 'MPhil in Machine Learning and Machine Intelligence');
    expect(mlmi?.studyType).toBe('taught');
    expect(mlmi?.studyMode).toBe('全日制 11 个月');
    const qmul = mastersCatalogue.find(entry => entry.university === 'Queen Mary University of London' && entry.programme === 'Computer Science by Research MSc');
    expect(qmul?.studyType).toBe('research');
    expect(qmul?.officialUrl).toContain('qmul.ac.uk');
  });

  it('澳科大与 SUSS 使用 2027 官方项目名，不保留占位名', () => {
    expect(mastersCatalogue.some(entry => entry.university === '澳门科技大学' && entry.programme === 'MSc in Computer Science')).toBe(false);
    expect(mastersCatalogue.some(entry => entry.university === '澳门科技大学' && entry.programme === 'MSc in Data Science')).toBe(false);
    expect(mastersCatalogue.some(entry => entry.university === '澳门科技大学' && entry.programme === 'MSc in Information Technology')).toBe(true);
    expect(mastersCatalogue.some(entry => entry.university === '澳门科技大学' && entry.programme === 'MSc in Applied Mathematics and Data Science')).toBe(true);
    expect(mastersCatalogue.some(entry => entry.university === '新加坡社科大学' && entry.programme === 'MSc in Data Science')).toBe(false);
    expect(mastersCatalogue.some(entry => entry.programme === 'Master of Science in Data Analytics and Visualisation' && entry.programmeZh === '数据分析与可视化硕士')).toBe(true);
  });

  it('澳门旅游大学使用 2027/28 官方硕士名称，不保留旧项目名', () => {
    const utm = mastersCatalogue.filter(entry => entry.university === '澳门旅游大学');
    expect(utm).toHaveLength(8);
    for (const programme of [
      'MSc in Innovative Hospitality Management',
      'MSc in International Tourism Management',
      'MSc in International Events Management',
      'MSc in Heritage Management',
      'MSc in International Food and Beverage Management',
      'MSc in Digital Marketing and Analytics',
      'MSc in Cultural and Creative Industries Management',
      'MSc in Luxury Hospitality and Health Service Management',
    ]) {
      expect(utm.some(entry => entry.programme === programme), programme).toBe(true);
    }
    for (const programme of [
      'MSc in Hospitality Management',
      'MSc in Tourism Management',
      'MSc in Event Management',
      'MSc in Gaming Management',
      'MSc in Data Analytics',
      'MBA in Hospitality',
      'MSc in Food and Beverage Management',
    ]) {
      expect(utm.some(entry => entry.programme === programme), programme).toBe(false);
    }
    const dma = utm.find(entry => entry.programme === 'MSc in Digital Marketing and Analytics');
    expect(dma?.programmeZh).toBe('数码营销与分析理学硕士');
    expect(dma?.studyMode).toContain('中文授课');
  });

  it('澳门城大、澳理工、圣若瑟与 SIT 使用 2027/28 官网正式名称', () => {
    for (const [university, programme] of [
      ['澳门城市大学', 'Master of Computer Science'],
      ['澳门城市大学', 'Master of Data Science'],
      ['澳门城市大学', 'Master of Artificial Intelligence'],
      ['澳门理工大学', 'Master of Science in Big Data and Internet of Things'],
      ['澳门理工大学', 'Master of Science in Environmental Intelligence'],
      ['澳门理工大学', 'Master of Science in Finance with Data Analytics'],
      ['澳门圣若瑟大学', 'Master of Business Analytics'],
      ['新加坡理工大学', 'Master of Engineering (Computer Science and Information Systems)'],
    ] as const) {
      expect(mastersCatalogue.some(entry => entry.university === university && entry.programme === programme), `${university} / ${programme}`).toBe(true);
    }
    for (const [university, programme] of [
      ['澳门城市大学', 'MSc in Computer Science'],
      ['澳门城市大学', 'MSc in Data Science'],
      ['澳门理工大学', 'MSc in Computer Science'],
      ['澳门理工大学', 'MSc in Data Science'],
      ['澳门理工大学', 'MSc in Artificial Intelligence'],
      ['澳门圣若瑟大学', 'MSc in Information Technology'],
      ['新加坡理工大学', 'MSc in Computing'],
    ] as const) {
      expect(mastersCatalogue.some(entry => entry.university === university && entry.programme === programme), `${university} / ${programme}`).toBe(false);
    }
    expect(mastersCatalogue.find(entry => entry.programme === 'Master of Engineering (Computer Science and Information Systems)')?.studyType).toBe('research');
    expect(mastersCatalogue.find(entry => entry.programme === 'Master of Business Analytics')?.studyMode).toContain('晚间');
  });
});

describe('多级筛选', () => {
  const merged = mergeCatalogue(mastersCatalogue, [], now);

  it('最后核验取目录与轮次中较晚的日期', () => {
    expect(latestVerifiedOn({
      verifiedOn: '2026-12-05',
      rounds: [{ verifiedOn: '2026-12-10' } as never],
    })).toBe('2026-12-10');
    expect(latestVerifiedOn({ verifiedOn: '2026-12-05', rounds: [] })).toBe('2026-12-05');
    expect(latestVerifiedOn({ verifiedOn: '', rounds: [] })).toBe('');
  });

  it('同组多选取并集，不同组取交集', () => {
    const hongKongOnly = filterCatalogue(merged, { ...EMPTY_CATALOGUE_FILTERS, regions: ['hong-kong'] }, now);
    const twoRegions = filterCatalogue(merged, { ...EMPTY_CATALOGUE_FILTERS, regions: ['hong-kong', 'macau'] }, now);
    expect(hongKongOnly.length).toBeGreaterThan(0);
    expect(twoRegions.length).toBe(hongKongOnly.length + filterCatalogue(merged, { ...EMPTY_CATALOGUE_FILTERS, regions: ['macau'] }, now).length);

    const hongKongComputing = filterCatalogue(merged, {
      ...EMPTY_CATALOGUE_FILTERS,
      regions: ['hong-kong'],
      subjects: ['计算机科学'],
    }, now);
    expect(hongKongComputing.length).toBeGreaterThan(0);
    expect(hongKongComputing.every(entry => entry.region === 'hong-kong' && entry.subject === '计算机科学')).toBe(true);
  });

  it('分面计数忽略自身维度，选中地区后其他地区仍可切换', () => {
    const filters = { ...EMPTY_CATALOGUE_FILTERS, regions: ['hong-kong'] };
    const facets = buildCatalogueFacets(merged, filters, now);
    expect(facets.regions.find(option => option.value === 'hong-kong')?.count).toBeGreaterThan(0);
    expect(facets.regions.find(option => option.value === 'macau')?.count).toBeGreaterThan(0);
    expect(facets.universities.every(option => option.value !== 'University of Oxford')).toBe(true);
  });

  it('学校按目标优先级排序，港大在香港组第一', () => {
    const groups = groupCatalogueSchools(filterCatalogue(merged, { ...EMPTY_CATALOGUE_FILTERS, regions: ['hong-kong'] }, now), now);
    expect(groups[0].schools[0].university).toBe('香港大学');
    expect(groups[0].schools).toHaveLength(8);
  });
});

it('硕博同分筛选项不依赖浏览器的中文分词与 ICU 版本', () => {
  const terms = ['2027 年 8 月入学', '2027 学年', '2027 年 9 月入学'];
  expect([...terms].sort(compareCatalogueText)).toEqual(['2027 学年', '2027 年 8 月入学', '2027 年 9 月入学']);
  expect(compareCatalogueText('2027 学年', '2027 学年')).toBe(0);
});
