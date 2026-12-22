import type { AdmissionsProfile, AdmissionsProgramme, AdmissionsRequirements } from './workspace-types';

export type FitStatus = 'meets' | 'gap' | 'unknown';
export type FitCheckKey = 'profile' | 'gpa' | 'english' | 'background' | 'prerequisites' | 'experience' | 'portfolio' | 'manual' | 'requirements';

export interface FitCheck {
  key: FitCheckKey;
  status: FitStatus;
  actual: string;
  required: string;
  note?: string;
}

export interface FitResult {
  status: FitStatus;
  checks: FitCheck[];
  /** 已完成的硬性项数量 / 可计算项数量；未知项不计入分母。 */
  knownMeets: number;
  knownTotal: number;
}

const TEST_LABEL: Record<string, string> = { ielts: 'IELTS', toefl: 'TOEFL', pte: 'PTE', duolingo: 'Duolingo' };

function hasValue(value: unknown): boolean {
  return value !== null && value !== undefined && String(value).trim() !== '';
}

const FIELD_ALIASES: Array<[string, string[]]> = [
  ['计算机', ['computer', 'computing', 'computer science']],
  ['计算机科学', ['computer science', 'computing', 'computer']],
  ['计算机工程', ['computer engineering']],
  ['软件工程', ['software engineering']],
  ['信息安全', ['information security', 'cybersecurity']],
  ['网络空间安全', ['cybersecurity', 'information security']],
  ['人工智能', ['artificial intelligence', 'ai']],
  ['数据科学', ['data science']],
  ['金融科技', ['financial technology', 'fintech']],
  ['金融', ['finance']],
  ['会计', ['accounting']],
  ['统计', ['statistics']],
  ['数学', ['mathematics']],
  ['电子工程', ['electronic engineering']],
  ['通信工程', ['telecommunications', 'communication engineering']],
  ['信息系统', ['information systems']],
  ['商科', ['business']],
  ['经济学', ['economics']],
];

const FIELD_SYNONYMS = new Map<string, string[]>();
for (const [canonical, aliases] of FIELD_ALIASES) {
  const all = [canonical, ...aliases];
  for (const term of all) FIELD_SYNONYMS.set(term.toLowerCase(), all);
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ').trim();
}

function backgroundTokens(value: string): string[] {
  const tokens = value
    .replace(/[，。；、/|（）()]/g, ' ')
    .split(/[\s或]+/)
    .map(token => token.replace(/相关|专业|背景|本科|学位|或同等|优先|荣誉|学士|硕士|学科/g, '').trim())
    .filter(token => token.length >= 2);
  const expanded = new Set<string>();
  for (const token of tokens) {
    expanded.add(token);
    for (const alias of FIELD_SYNONYMS.get(token.toLowerCase()) ?? []) expanded.add(alias);
  }
  return [...expanded];
}

function tokenMatches(haystack: string, token: string): boolean {
  const normalized = normalizeText(token);
  if (!normalized) return false;
  if (/[\u4e00-\u9fff]/.test(normalized)) return haystack.includes(normalized);
  const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^| )${escaped}( |$)`).test(haystack);
}

function backgroundMatches(profile: AdmissionsProfile, required: string[]): boolean | null {
  if (!required.length) return null;
  const haystack = normalizeText([profile.degreeField, profile.completedCoursework, profile.researchInterests, profile.workExperience].join(' '));
  if (!haystack.trim()) return null;
  return required.some(item => {
    const tokens = backgroundTokens(item);
    return tokens.length === 0 ? haystack.includes(normalizeText(item)) : tokens.some(token => tokenMatches(haystack, token));
  });
}

function englishCheck(profile: AdmissionsProfile, requirements: AdmissionsRequirements, now: Date): FitCheck | null {
  if (!requirements.english.length) return null;
  const formatRequirement = (item: AdmissionsRequirements['english'][number]) =>
    `${TEST_LABEL[item.test] ?? item.test} ${item.minimum}${item.note ? ` · ${item.note}` : ''}`;
  if (!profile.englishTest || profile.englishTest === 'none' || profile.englishScore === null) {
    return {
      key: 'english', status: 'unknown', actual: '',
      required: requirements.english.map(formatRequirement).join(' / '), note: 'profile-missing',
    };
  }
  const exacts = requirements.english.filter(item => item.test === profile.englishTest);
  // TOEFL 在 2026-01-21 改用 1–6 分制，官网会同时给出旧制与新制门槛。
  // 同一个考试出现两条时，按分数所处的量级选择对应门槛；否则会把
  // “新制 4.5”误当成旧制 4.5 分，或把旧制 90 分拿去比新制 4.5。
  const usesNewToeflScale = profile.englishTest === 'toefl' && profile.englishScore <= 10;
  const exact = exacts.length <= 1
    ? exacts[0]
    : exacts.find(item => usesNewToeflScale ? item.minimum <= 10 : item.minimum > 10) ?? exacts[0];
  if (!exact) {
    return {
      key: 'english', status: 'unknown',
      actual: `${TEST_LABEL[profile.englishTest] ?? profile.englishTest} ${profile.englishScore}`,
      required: requirements.english.map(formatRequirement).join(' / '), note: 'test-not-listed',
    };
  }
  const actual = `${TEST_LABEL[profile.englishTest] ?? profile.englishTest} ${profile.englishScore}`;
  const required = formatRequirement(exact);
  if (profile.englishValidUntil) {
    const today = new Date(now).toLocaleDateString('en-CA', { timeZone: 'Asia/Shanghai' });
    if (profile.englishValidUntil < today) {
      return { key: 'english', status: 'gap', actual, required, note: 'english-expired' };
    }
  }
  return {
    key: 'english',
    status: profile.englishScore >= exact.minimum ? 'meets' : 'gap',
    actual,
    required,
  };
}

/**
 * 只核对项目公开的硬性门槛，不输出录取概率。
 * 任何无法用同一标尺确认的项目都返回 unknown，而不是用猜测补成 meets/gap。
 */
export function evaluateFit(profile: AdmissionsProfile | null, programme: AdmissionsProgramme | null, now = new Date()): FitResult {
  if (!profile) {
    return {
      status: 'unknown',
      checks: [{ key: 'profile', status: 'unknown', actual: '', required: '', note: 'profile-missing' }],
      knownMeets: 0,
      knownTotal: 0,
    };
  }
  const requirements = programme?.requirements;
  if (!requirements || (!hasValue(requirements.minimumGpa) && !requirements.english.length && !requirements.requiredBackground.length
    && !requirements.prerequisites.length && !requirements.manualHardRequirements?.length
    && !hasValue(requirements.experience) && !hasValue(requirements.portfolio) && !requirements.other.length)) {
    return {
      status: 'unknown',
      checks: [{ key: 'requirements', status: 'unknown', actual: '', required: '', note: 'requirements-missing' }],
      knownMeets: 0,
      knownTotal: 0,
    };
  }

  const checks: FitCheck[] = [];
  const minimumGpa = requirements.minimumGpa;
  const gpaScale = requirements.gpaScale;
  if (minimumGpa !== null && gpaScale !== null) {
    if (profile.gpa === null || profile.gpaScale === null) {
      checks.push({ key: 'gpa', status: 'unknown', actual: '', required: `${minimumGpa} / ${gpaScale}`, note: 'profile-missing' });
    } else if (profile.gpaScale !== gpaScale) {
      checks.push({
        key: 'gpa', status: 'unknown',
        actual: `${profile.gpa} / ${profile.gpaScale}`,
        required: `${minimumGpa} / ${gpaScale}`,
        note: 'scale-mismatch',
      });
    } else {
      checks.push({
        key: 'gpa',
        status: profile.gpa >= minimumGpa ? 'meets' : 'gap',
        actual: `${profile.gpa} / ${profile.gpaScale}`,
        required: `${minimumGpa} / ${gpaScale}`,
      });
    }
  }

  const english = englishCheck(profile, requirements, now);
  if (english) checks.push(english);

  if (requirements.requiredBackground.length) {
    const matched = backgroundMatches(profile, requirements.requiredBackground);
    checks.push({
      key: 'background',
      status: matched === null ? 'unknown' : matched ? 'meets' : 'gap',
      actual: profile.degreeField || '',
      required: requirements.requiredBackground.join(' / '),
      note: matched === null ? 'profile-missing' : matched ? undefined : 'background-mismatch',
    });
  }

  if (requirements.prerequisites.length) {
    const haystack = normalizeText(`${profile.completedCoursework} ${profile.degreeField}`);
    const covered = requirements.prerequisites.filter(item => backgroundTokens(item).some(token => tokenMatches(haystack, token)));
    checks.push({
      key: 'prerequisites',
      status: covered.length === requirements.prerequisites.length ? 'meets' : 'unknown',
      actual: profile.completedCoursework || '',
      required: requirements.prerequisites.join(' / '),
      note: covered.length === requirements.prerequisites.length ? undefined : 'verify-manually',
    });
  }

  if (hasValue(requirements.experience)) {
    checks.push({
      key: 'experience', status: profile.workExperience.trim() ? 'unknown' : 'unknown',
      actual: profile.workExperience.trim(), required: requirements.experience, note: 'verify-manually',
    });
  }
  if (hasValue(requirements.portfolio)) {
    checks.push({
      key: 'portfolio', status: 'unknown', actual: '', required: requirements.portfolio, note: 'verify-manually',
    });
  }
  if (requirements.manualHardRequirements?.length) {
    checks.push({
      key: 'manual', status: 'unknown', actual: '', required: requirements.manualHardRequirements.join(' / '), note: 'verify-manually',
    });
  }
  if (requirements.other.length) {
    checks.push({
      key: 'requirements', status: 'unknown', actual: '', required: requirements.other.join(' / '), note: 'verify-manually',
    });
  }

  if (!checks.length) {
    checks.push({ key: 'requirements', status: 'unknown', actual: '', required: '', note: 'requirements-missing' });
  }

  const known = checks.filter(check => check.status !== 'unknown');
  // “项目要求 / 经历 / 作品集”里常包含面试、指定材料、CEMS 轨额外条件等
  // 无法从结构化字段自动判断的内容。它们必须继续显示为待确认，但不能因为
  // 永远无法自动满足，就把已经满足的 GPA / 语言 / 专业背景一并判成待确认。
  // 因此总体状态只看可计算的硬条件；只有“other”类要求时仍返回 unknown。
  const machineChecks = checks.filter(check => check.key === 'gpa' || check.key === 'english'
    || check.key === 'background' || check.key === 'prerequisites');
  const status: FitStatus = checks.some(check => check.status === 'gap')
    ? 'gap'
    : machineChecks.length > 0 && machineChecks.every(check => check.status === 'meets')
      && !requirements.manualHardRequirements?.length
      ? 'meets'
      : 'unknown';
  return {
    status,
    checks,
    knownMeets: known.filter(check => check.status === 'meets').length,
    knownTotal: known.length,
  };
}

export type FitAdviceKey = 'english' | 'englishExpired' | 'gpa' | 'background' | 'manual';

/** 有差距时给出下一步动作，而不是只判“未达到”。 */
export function fitAdviceKey(check: FitCheck): FitAdviceKey | null {
  if (check.status !== 'gap') return null;
  if (check.note === 'english-expired') return 'englishExpired';
  if (check.key === 'english') return 'english';
  if (check.key === 'gpa') return 'gpa';
  if (check.key === 'background') return 'background';
  return 'manual';
}

export interface FitGapSummary {
  key: string;
  checkKey: FitCheckKey;
  required: string;
  note?: string;
  count: number;
}

/** 把短名单里重复出现的同一差距合并，按影响项目数排序，避免逐个项目重复读同一句。 */
export function summarizeFitGaps(results: ReadonlyArray<{ key: string; fit: FitResult }>): FitGapSummary[] {
  const groups = new Map<string, FitGapSummary>();
  for (const { fit } of results) {
    for (const check of fit.checks) {
      if (check.status !== 'gap') continue;
      const groupKey = `${check.key}|${check.required}`;
      const existing = groups.get(groupKey);
      if (existing) existing.count += 1;
      else groups.set(groupKey, { key: groupKey, checkKey: check.key, required: check.required, note: check.note, count: 1 });
    }
  }
  return [...groups.values()].sort((first, second) => second.count - first.count || first.required.localeCompare(second.required));
}

export function fitStatusLabel(status: FitStatus, locale: 'zh' | 'en'): string {
  if (status === 'meets') return locale === 'zh' ? '已列硬条件符合' : 'Listed hard requirements met';
  if (status === 'gap') return locale === 'zh' ? '有差距' : 'Below a requirement';
  return locale === 'zh' ? '待确认' : 'Needs confirmation';
}
