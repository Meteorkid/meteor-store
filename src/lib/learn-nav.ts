export type LearnPrimaryKey = 'discover' | 'workbench' | 'applications' | 'saved';
export type LearnScope = 'all' | 'mine';
export type LearnSecondaryKey =
  | 'overview'
  | 'opportunities'
  | 'directions'
  | 'topics'
  | 'weekly'
  | 'plan'
  | 'courses'
  | 'algorithms'
  | 'listening'
  | 'writing'
  | 'vocabulary'
  | 'masters'
  | 'phd';

/**
 * 一级只保留真正不同的目的地。
 * 机会库、学习方向、主题与机构、本周都属于「发现」；课程、算法、雅思、生词本、
 * 学习计划都属于「学习工作台」。它们的下一级放在左侧竖栏，不再横向叠加第三层。
 * 硕士/博士下面的「全部项目 / 我的申请」是第三级，也放在同一竖栏里。
 */
export const LEARN_PRIMARY: readonly { key: LearnPrimaryKey; href: string }[] = [
  { key: 'discover', href: '/pathfinder' },
  { key: 'workbench', href: '/study' },
  { key: 'applications', href: '/masters' },
  { key: 'saved', href: '/pathfinder/saved' },
];

export function learnPrimaryForPath(pathname: string): LearnPrimaryKey | null {
  if (/^\/pathfinder\/saved(?:\/|$)/.test(pathname)) return 'saved';
  if (/^\/(?:masters|phd)(?:\/|$)/.test(pathname)) return 'applications';
  // 学习计划虽然是 /pathfinder 路径，但功能属于学习工作台。
  if (/^\/pathfinder\/plan(?:\/|$)/.test(pathname)) return 'workbench';
  if (/^\/study(?:\/|$)/.test(pathname)) return 'workbench';
  if (/^\/pathfinder(?:\/|$)/.test(pathname)) return 'discover';
  return null;
}

const SECONDARY: Record<LearnPrimaryKey, readonly { key: LearnSecondaryKey; href: string }[]> = {
  discover: [
    { key: 'overview', href: '/pathfinder' },
    { key: 'opportunities', href: '/pathfinder/opportunities' },
    { key: 'directions', href: '/pathfinder/directions/ai' },
    { key: 'topics', href: '/pathfinder/topics' },
    { key: 'weekly', href: '/pathfinder/weekly' },
  ],
  workbench: [
    { key: 'overview', href: '/study' },
    { key: 'plan', href: '/pathfinder/plan' },
    { key: 'courses', href: '/study/courses' },
    { key: 'algorithms', href: '/study/algorithms' },
    { key: 'listening', href: '/study/ielts/listening' },
    { key: 'writing', href: '/study/ielts' },
    { key: 'vocabulary', href: '/study/vocabulary' },
  ],
  applications: [
    { key: 'masters', href: '/masters' },
    { key: 'phd', href: '/phd' },
  ],
  saved: [],
};

export function learnSecondaryFor(primary: LearnPrimaryKey | null) {
  return primary ? SECONDARY[primary] : [];
}

export type LearnChildKey = 'directionAi' | 'directionFrontend' | 'directionBackend' | 'directionData';

export type LearnChild = { key: LearnChildKey; href: string };

/** 学习方向下的四条路线是第三级竖栏，不再在页面里横排一排胶囊。 */
const DIRECTION_CHILDREN: readonly LearnChild[] = [
  { key: 'directionAi', href: '/pathfinder/directions/ai' },
  { key: 'directionFrontend', href: '/pathfinder/directions/frontend' },
  { key: 'directionBackend', href: '/pathfinder/directions/backend' },
  { key: 'directionData', href: '/pathfinder/directions/data' },
];

export function learnChildrenFor(key: LearnSecondaryKey): readonly LearnChild[] {
  return key === 'directions' ? DIRECTION_CHILDREN : [];
}

export function learnChildActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** 第三级只出现在申请日历的两个学位下：全部项目 / 我的申请。 */
export function learnScopesFor(key: LearnSecondaryKey): readonly LearnScope[] {
  return key === 'masters' || key === 'phd' ? ['all', 'mine'] : [];
}

/** URL 里缺省或非法 scope 都按「全部项目」处理。 */
export function normalizeLearnScope(value: string | string[] | null | undefined): LearnScope {
  const text = Array.isArray(value) ? value[0] : value;
  return text === 'mine' ? 'mine' : 'all';
}

/** 左侧竖栏的高亮：详情页也归到对应栏目，写作不能吞掉听力。 */
export function learnSecondaryActive(pathname: string, key: LearnSecondaryKey): boolean {
  switch (key) {
    case 'overview':
      return pathname === '/pathfinder' || pathname === '/study';
    case 'opportunities':
      return /^\/pathfinder\/(?:opportunities|items)(?:\/|$)/.test(pathname);
    case 'directions':
      return /^\/pathfinder\/directions(?:\/|$)/.test(pathname);
    case 'topics':
      return /^\/pathfinder\/(?:topics|organizations)(?:\/|$)/.test(pathname);
    case 'weekly':
      return /^\/pathfinder\/weekly(?:\/|$)/.test(pathname);
    case 'plan':
      return /^\/pathfinder\/plan(?:\/|$)/.test(pathname);
    case 'courses':
      return /^\/study\/courses(?:\/|$)/.test(pathname);
    case 'algorithms':
      return /^\/study\/algorithms(?:\/|$)/.test(pathname);
    case 'listening':
      return /^\/study\/ielts\/listening(?:\/|$)/.test(pathname);
    case 'writing':
      return /^\/study\/ielts(?:\/|$)/.test(pathname) && !/^\/study\/ielts\/listening(?:\/|$)/.test(pathname);
    case 'vocabulary':
      return /^\/study\/vocabulary(?:\/|$)/.test(pathname);
    case 'masters':
      return /^\/masters(?:\/|$)/.test(pathname);
    case 'phd':
      return /^\/phd(?:\/|$)/.test(pathname);
  }
}
