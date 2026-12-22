import { describe, expect, it } from 'vitest';
import { AdmissionsProfileSchema, AdmissionsProgrammeSchema } from '../workspace-types';
import { evaluateFit, fitAdviceKey, summarizeFitGaps } from '../fit';

const profile = AdmissionsProfileSchema.parse({
  degreeLevel: 'bachelor', institution: 'Example University', degreeField: 'Computer Science',
  gpa: 3.4, gpaScale: 4, englishTest: 'ielts', englishScore: 6.5, englishValidUntil: '2027-06-30',
  completedCoursework: 'Data Structures, Algorithms, Databases', researchInterests: 'AI systems',
  publications: '', workExperience: 'One internship', budgetCny: 300000, targetIntake: '2027 Fall', careerGoal: 'Engineer',
});

function programme(overrides: Record<string, unknown> = {}) {
  return AdmissionsProgrammeSchema.parse({
    key: 'p_hong_kong_demo1', kind: 'masters', region: 'hong-kong', university: 'Example University',
    programme: 'MSc Computer Science', subject: 'Computer Science', studyType: 'taught', studyMode: 'Full-time',
    durationMonths: 12, tuitionText: '', currency: '',
    requirements: {
      minimumGpa: 3, gpaScale: 4,
      english: [{ test: 'ielts', minimum: 6.5, note: '' }],
      requiredBackground: ['Computer Science'], prerequisites: [], experience: '', portfolio: '', other: [],
      sourceUrl: 'https://example.edu/admissions', sourceNote: 'Official page', verifiedOn: '2026-10-01', isDemo: false,
    },
    officialUrl: 'https://example.edu/admissions', sourceNote: '', verifiedOn: '2026-10-01', isDemo: false,
    ...overrides,
  });
}

describe('硬性要求匹配', () => {
  it('没有个人条件时返回待确认，不猜测', () => {
    const result = evaluateFit(null, programme());
    expect(result.status).toBe('unknown');
    expect(result.checks[0].note).toBe('profile-missing');
  });

  it('GPA 与语言都达到门槛时返回 meets', () => {
    const result = evaluateFit(profile, programme());
    expect(result.status).toBe('meets');
    expect(result.knownMeets).toBeGreaterThanOrEqual(3);
    expect(result.checks.find(check => check.key === 'gpa')?.status).toBe('meets');
  });

  it('低于语言门槛时返回 gap，并保留实际值与要求', () => {
    const result = evaluateFit({ ...profile, englishScore: 6 }, programme());
    expect(result.status).toBe('gap');
    const english = result.checks.find(check => check.key === 'english');
    expect(english?.status).toBe('gap');
    expect(english?.actual).toContain('6');
    expect(english?.required).toContain('6.5');
  });

  it('语言成绩超过填写的有效期时返回 gap，不把过期分数算作达标', () => {
    const result = evaluateFit(profile, programme(), new Date('2028-01-01T00:00:00+08:00'));
    const english = result.checks.find(check => check.key === 'english');
    expect(english?.status).toBe('gap');
    expect(english?.note).toBe('english-expired');
  });


  it('其他要求需要人工确认，但不阻断已满足的 GPA / 语言 / 背景', () => {
    const withManualNote = programme({ requirements: {
      minimumGpa: 3, gpaScale: 4,
      english: [{ test: 'ielts', minimum: 6.5, note: '' }],
      requiredBackground: ['Computer Science'], prerequisites: [], experience: '', portfolio: '',
      other: ['可能安排面试', '需提交两封推荐信'], sourceUrl: 'https://example.edu/admissions',
      sourceNote: '', verifiedOn: '2026-12-06', isDemo: false,
    } });
    const result = evaluateFit(profile, withManualNote);
    expect(result.status).toBe('meets');
    expect(result.checks.find(check => check.key === 'requirements')?.status).toBe('unknown');
  });

  it('官网明确的额外硬条件会阻断“符合”，而不是被忽略', () => {
    const withManualHard = programme({ requirements: {
      minimumGpa: 3, gpaScale: 4,
      english: [{ test: 'ielts', minimum: 6.5, note: '' }],
      requiredBackground: ['Computer Science'], prerequisites: [],
      manualHardRequirements: ['GRE 320 或 GMAT 650'], experience: '', portfolio: '',
      other: [], sourceUrl: 'https://example.edu/admissions',
      sourceNote: '', verifiedOn: '2026-12-06', isDemo: false,
    } });
    const result = evaluateFit(profile, withManualHard);
    expect(result.status).toBe('unknown');
    expect(result.checks.find(check => check.key === 'manual')?.status).toBe('unknown');
  });

  it('TOEFL 旧制与新制同时存在时按分数选择正确门槛', () => {
    const toefl = programme({ requirements: {
      minimumGpa: null, gpaScale: null,
      english: [
        { test: 'toefl', minimum: 90, note: '2026-01-21 前考试' },
        { test: 'toefl', minimum: 4.5, note: '2026-01-21 起考试（新分制）' },
      ],
      requiredBackground: [], prerequisites: [], experience: '', portfolio: '',
      other: [], sourceUrl: 'https://example.edu/admissions',
      sourceNote: '', verifiedOn: '2026-12-06', isDemo: false,
    } });
    const oldScale = evaluateFit({ ...profile, englishTest: 'toefl', englishScore: 95 }, toefl);
    expect(oldScale.checks.find(check => check.key === 'english')?.status).toBe('meets');
    expect(oldScale.checks.find(check => check.key === 'english')?.required).toContain('90');
    const newScale = evaluateFit({ ...profile, englishTest: 'toefl', englishScore: 5 }, toefl);
    expect(newScale.checks.find(check => check.key === 'english')?.status).toBe('meets');
    expect(newScale.checks.find(check => check.key === 'english')?.required).toContain('4.5');
    const belowNew = evaluateFit({ ...profile, englishTest: 'toefl', englishScore: 4 }, toefl);
    expect(belowNew.checks.find(check => check.key === 'english')?.status).toBe('gap');
  });

  it('只有 other 类要求时也会显示，而不是误报没有要求', () => {
    const otherOnly = programme({ requirements: {
      minimumGpa: null, gpaScale: null, english: [], requiredBackground: [], prerequisites: [],
      experience: '', portfolio: '', other: ['Writing sample'], sourceUrl: 'https://example.edu/admissions',
      sourceNote: '', verifiedOn: null, isDemo: false,
    } });
    const result = evaluateFit(profile, otherOnly);
    expect(result.status).toBe('unknown');
    expect(result.checks.some(check => check.required.includes('Writing sample'))).toBe(true);
  });

  it('GPA 标尺不同或项目没有要求时返回 unknown，不跨标尺比较', () => {
    const scaleMismatch = evaluateFit({ ...profile, gpaScale: 5 }, programme());
    expect(scaleMismatch.checks.find(check => check.key === 'gpa')?.status).toBe('unknown');
    expect(scaleMismatch.status).toBe('unknown');

    const noRequirements = programme({ requirements: {
      minimumGpa: null, gpaScale: null, english: [], requiredBackground: [], prerequisites: [],
      experience: '', portfolio: '', other: [], sourceUrl: 'https://example.edu/admissions',
      sourceNote: '', verifiedOn: null, isDemo: true,
    } });
    expect(evaluateFit(profile, noRequirements).status).toBe('unknown');
    expect(evaluateFit(profile, noRequirements).checks[0].note).toBe('requirements-missing');
  });
});

describe('学科背景的双语与边界匹配', () => {
  const base = programme({
    requirements: {
      minimumGpa: null, gpaScale: null, english: [], requiredBackground: ['计算机科学或软件工程学士学位'],
      prerequisites: [], experience: '', portfolio: '', other: [],
      sourceUrl: 'https://example.edu/admissions', sourceNote: '', verifiedOn: '2026-12-06', isDemo: false,
    },
  });

  it('英文 Computer Science 能匹配中文“计算机科学”要求', () => {
    const result = evaluateFit({ ...profile, degreeField: 'Computer Science' }, base);
    expect(result.checks.find(check => check.key === 'background')?.status).toBe('meets');
  });

  it('中文“计算机科学”能匹配英文 Computer Science 要求', () => {
    const englishRequirement = programme({
      requirements: {
        minimumGpa: null, gpaScale: null, english: [], requiredBackground: ['Computer Science'],
        prerequisites: [], experience: '', portfolio: '', other: [],
        sourceUrl: 'https://example.edu/admissions', sourceNote: '', verifiedOn: '2026-12-06', isDemo: false,
      },
    });
    const result = evaluateFit({ ...profile, degreeField: '计算机科学' }, englishRequirement);
    expect(result.checks.find(check => check.key === 'background')?.status).toBe('meets');
  });

  it('短词 IT 不会误命中 Probability 等单词内部', () => {
    const itRequirement = programme({
      requirements: {
        minimumGpa: null, gpaScale: null, english: [], requiredBackground: ['IT 行业经验'],
        prerequisites: [], experience: '', portfolio: '', other: [],
        sourceUrl: 'https://example.edu/admissions', sourceNote: '', verifiedOn: '2026-12-06', isDemo: false,
      },
    });
    const result = evaluateFit({ ...profile, degreeField: 'Probability', completedCoursework: 'Probability and Statistics' }, itRequirement);
    expect(result.checks.find(check => check.key === 'background')?.status).toBe('gap');
  });
});

describe('7 分制 GPA', () => {
  it('同一 7 分制下可以比较并给出 meets / gap', () => {
    const seven = programme({
      requirements: {
        minimumGpa: 5, gpaScale: 7, english: [], requiredBackground: [], prerequisites: [],
        experience: '', portfolio: '', other: [], sourceUrl: 'https://example.edu/admissions',
        sourceNote: '', verifiedOn: '2026-12-06', isDemo: false,
      },
    });
    expect(evaluateFit({ ...profile, gpa: 5.2, gpaScale: 7 }, seven).checks.find(check => check.key === 'gpa')?.status).toBe('meets');
    expect(evaluateFit({ ...profile, gpa: 4.8, gpaScale: 7 }, seven).checks.find(check => check.key === 'gpa')?.status).toBe('gap');
    expect(evaluateFit({ ...profile, gpa: 3.4, gpaScale: 4 }, seven).checks.find(check => check.key === 'gpa')?.status).toBe('unknown');
  });
});


describe('差距动作与汇总', () => {
  it('语言过期和分数不足给出不同建议键', () => {
    const expired = evaluateFit(profile, programme(), new Date('2028-01-01T00:00:00+08:00'));
    const expiredEnglish = expired.checks.find(check => check.key === 'english')!;
    expect(fitAdviceKey(expiredEnglish)).toBe('englishExpired');
    const low = evaluateFit({ ...profile, englishScore: 6 }, programme());
    expect(fitAdviceKey(low.checks.find(check => check.key === 'english')!)).toBe('english');
    expect(fitAdviceKey(low.checks.find(check => check.key === 'gpa')!)).toBeNull();
  });

  it('多个项目同一差距合并计数并按影响面排序', () => {
    const low = { ...profile, englishScore: 6, gpa: 2.5 };
    const summaries = summarizeFitGaps([
      { key: 'a', fit: evaluateFit(low, programme()) },
      { key: 'b', fit: evaluateFit(low, programme()) },
    ]);
    const english = summaries.find(item => item.checkKey === 'english');
    expect(english?.required).toContain('IELTS 6.5');
    expect(english?.count).toBe(2);
    expect(summaries.find(item => item.checkKey === 'gpa')?.count).toBe(2);
    expect(summaries.every(item => item.count === 2)).toBe(true);
  });
});