export type LearnPrimaryKey =
  | 'discover'
  | 'opportunities'
  | 'directions'
  | 'workbench'
  | 'applications'
  | 'saved';
export type LearnScope = 'all' | 'mine';
export type LearnSecondaryKey =
  | 'overview'
  | 'weekly'
  | 'opportunities'
  | 'topics'
  | 'directionAi'
  | 'directionFrontend'
  | 'directionBackend'
  | 'directionData'
  | 'plan'
  | 'courses'
  | 'algorithms'
  | 'listening'
  | 'writing'
  | 'tem8'
  | 'debate'
  | 'vocabulary'
  | 'masters'
  | 'phd';

/**
 * 一级是六个真正不同的使用场景。机会库、学习方向从原来的「发现」里拆出来，
 * 让顶部胶囊栏有足够宽度，也不必把所有东西都塞进一个下拉。
 * 学习计划虽然挂在 /pathfinder 路径下，功能属于学习工作台。
 */
export const LEARN_PRIMARY: readonly { key: LearnPrimaryKey; href: string }[] = [
  { key: 'discover', href: '/pathfinder' },
  { key: 'opportunities', href: '/pathfinder/opportunities' },
  { key: 'directions', href: '/pathfinder/directions/ai' },
  { key: 'workbench', href: '/study' },
  { key: 'applications', href: '/masters' },
  { key: 'saved', href: '/pathfinder/saved' },
];

export function learnPrimaryForPath(pathname: string): LearnPrimaryKey | null {
  if (/^\/pathfinder\/saved(?:\/|$)/.test(pathname)) return 'saved';
  if (/^\/(?:masters|phd)(?:\/|$)/.test(pathname)) return 'applications';
  if (/^\/pathfinder\/plan(?:\/|$)/.test(pathname)) return 'workbench';
  if (/^\/study(?:\/|$)/.test(pathname)) return 'workbench';
  if (/^\/pathfinder\/directions(?:\/|$)/.test(pathname)) return 'directions';
  if (/^\/pathfinder\/(?:opportunities|items|topics|organizations)(?:\/|$)/.test(pathname)) return 'opportunities';
  if (/^\/pathfinder(?:\/|$)/.test(pathname)) return 'discover';
  return null;
}

const SECONDARY: Record<LearnPrimaryKey, readonly { key: LearnSecondaryKey; href: string }[]> = {
  discover: [
    { key: 'overview', href: '/pathfinder' },
    { key: 'weekly', href: '/pathfinder/weekly' },
  ],
  opportunities: [
    { key: 'opportunities', href: '/pathfinder/opportunities' },
    { key: 'topics', href: '/pathfinder/topics' },
  ],
  directions: [
    { key: 'directionAi', href: '/pathfinder/directions/ai' },
    { key: 'directionFrontend', href: '/pathfinder/directions/frontend' },
    { key: 'directionBackend', href: '/pathfinder/directions/backend' },
    { key: 'directionData', href: '/pathfinder/directions/data' },
  ],
  workbench: [
    { key: 'overview', href: '/study' },
    { key: 'plan', href: '/pathfinder/plan' },
    { key: 'courses', href: '/study/courses' },
    { key: 'algorithms', href: '/study/algorithms' },
    { key: 'listening', href: '/study/ielts/listening' },
    { key: 'writing', href: '/study/ielts' },
    { key: 'tem8', href: '/study/tem8' },
    { key: 'debate', href: '/study/debate' },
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
    case 'weekly':
      return /^\/pathfinder\/weekly(?:\/|$)/.test(pathname);
    case 'opportunities':
      return /^\/pathfinder\/(?:opportunities|items)(?:\/|$)/.test(pathname);
    case 'topics':
      return /^\/pathfinder\/(?:topics|organizations)(?:\/|$)/.test(pathname);
    case 'directionAi':
      return /^\/pathfinder\/directions\/ai(?:\/|$)/.test(pathname);
    case 'directionFrontend':
      return /^\/pathfinder\/directions\/frontend(?:\/|$)/.test(pathname);
    case 'directionBackend':
      return /^\/pathfinder\/directions\/backend(?:\/|$)/.test(pathname);
    case 'directionData':
      return /^\/pathfinder\/directions\/data(?:\/|$)/.test(pathname);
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
    case 'tem8':
      return /^\/study\/tem8(?:\/|$)/.test(pathname);
    case 'debate':
      return /^\/study\/debate(?:\/|$)/.test(pathname);
    case 'vocabulary':
      return /^\/study\/vocabulary(?:\/|$)/.test(pathname);
    case 'masters':
      return /^\/masters(?:\/|$)/.test(pathname);
    case 'phd':
      return /^\/phd(?:\/|$)/.test(pathname);
  }
}
