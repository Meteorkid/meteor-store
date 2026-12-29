import { getHeaderNavigation, type HeaderNavGroup } from '@/data/header-navigation';
import type { WorkbenchIconName } from './icons';

export type QuickTone = 'blue' | 'green' | 'amber' | 'violet';

export interface WorkbenchCoreEntry {
  id: string;
  href: string;
  zh: string;
  en: string;
  zhSub: string;
  enSub: string;
  icon: WorkbenchIconName;
  /** 核心入口图标主题色（Apple 系统色）。 */
  accent: string;
}

export interface WorkbenchQuickAction {
  id: string;
  href: string;
  zh: string;
  en: string;
  zhDesc: string;
  enDesc: string;
  icon: WorkbenchIconName;
  zhTag: string;
  enTag: string;
  tone: QuickTone;
}

export const GROUP_ICONS: Record<string, WorkbenchIconName> = {
  products: 'box',
  daily: 'sun',
  learn: 'cap',
  content: 'pen',
  help: 'compass',
  account: 'user',
};

/** 左侧竖栏的短标签：对齐参考站的窄图标栏，同时装得下全站六个分区。 */
export const RAIL_LABELS: Record<string, { zh: string; en: string }> = {
  overview: { zh: '概览', en: 'Home' },
  products: { zh: '产品', en: 'Products' },
  daily: { zh: '日刊', en: 'Daily' },
  learn: { zh: '学习', en: 'Learn' },
  content: { zh: '博客', en: 'Blog' },
  help: { zh: '帮助', en: 'Help' },
  account: { zh: '我的', en: 'Me' },
};

/** 站点导航之外、工作台里常被找的入口：账户、学生计划、创作与更多。 */
export const EXTRA_GROUP: HeaderNavGroup = {
  id: 'account',
  label: { zh: '个人与创作', en: 'Account & making' },
  description: {
    zh: '账户、学生免费计划、订单，以及写文章、收藏与反馈的入口。',
    en: 'Your account, student plan, orders, writing, saved posts and feedback in one place.',
  },
  overview: { id: 'account', href: '/account', label: { zh: '进入个人中心', en: 'Open your account' } },
  sections: [
    {
      id: 'account-home',
      label: { zh: '账户', en: 'Account' },
      links: [
        { id: 'login', href: '/login', label: { zh: '登录', en: 'Sign in' }, description: { zh: '登录后同步学习记录与主题', en: 'Sync study records and theme' } },
        { id: 'register', href: '/register', label: { zh: '注册账号', en: 'Create account' }, description: { zh: '用邮箱创建你的学习账户', en: 'Create your study account' } },
        { id: 'student', href: '/student', label: { zh: '学生免费计划', en: 'Student free plan' }, description: { zh: '用教育邮箱验证，按产品标注免费使用', en: 'Verify with a school email for marked products' } },
        { id: 'apps', href: '/apps', label: { zh: '我的应用', en: 'My apps' }, description: { zh: '已解锁的产品与在线应用', en: 'Unlocked products and browser apps' } },
        { id: 'account', href: '/account', label: { zh: '个人中心', en: 'Account center' }, description: { zh: '资料、安全、外观与授权', en: 'Profile, security, appearance and licenses' } },
        { id: 'orders', href: '/orders', label: { zh: '我的订单', en: 'My orders' }, description: { zh: '查看已购产品与交付状态', en: 'Purchases and delivery status' } },
      ],
    },
    {
      id: 'making',
      label: { zh: '创作与互动', en: 'Write & respond' },
      links: [
        { id: 'submit', href: '/blog/submit', label: { zh: '写一篇文章', en: 'Write a post' }, description: { zh: '投向博客分区，审核后发布', en: 'Submit to a blog section' } },
        { id: 'my-posts', href: '/blog/my-posts', label: { zh: '我的文章', en: 'My posts' }, description: { zh: '草稿、审核进度与已发布', en: 'Drafts, review status and published' } },
        { id: 'favorites', href: '/blog/favorites', label: { zh: '收藏的文章', en: 'Saved posts' }, description: { zh: '把想反复读的文章放在一起', en: 'Posts worth reading again' } },
        { id: 'feedback', href: '/feedback', label: { zh: '问题反馈', en: 'Feedback' }, description: { zh: '报问题、提建议，都会看到', en: 'Report bugs or request features' } },
      ],
    },
    {
      id: 'more',
      label: { zh: '更多入口', en: 'More shortcuts' },
      links: [
        { id: 'tv', href: '/tv', label: { zh: 'Meteor TV', en: 'Meteor TV' }, description: { zh: '私用放映室，需要登录授权', en: 'Private screening room, sign-in required' } },
        { id: 'newsletter', href: '/newsletter', label: { zh: '邮件订阅', en: 'Newsletter' }, description: { zh: '新文章与产品更新发到邮箱', en: 'New posts and product updates by email' } },
      ],
    },
  ],
};

export function getWorkbenchGroups(showPricing: boolean): HeaderNavGroup[] {
  return [...getHeaderNavigation(showPricing), EXTRA_GROUP];
}

export function countWorkbenchLinks(groups: HeaderNavGroup[]): number {
  const hrefs = new Set<string>();
  for (const group of groups) {
    hrefs.add(group.overview.href);
    for (const section of group.sections) for (const link of section.links) hrefs.add(link.href);
  }
  return hrefs.size;
}

/** 中央核心面板的 16 个真实入口（全部来自站点既有路由，v10/v11 单色银白/石墨液态金属 + 单一 Apple Blue 强调）。 */
export const CORE_ENTRIES: WorkbenchCoreEntry[] = [
  // Hero（2）
  { id: 'study', href: '/study', zh: '学习工作台', en: 'Study workbench', zhSub: '课程、进度与每日学习总览', enSub: 'Courses, progress & daily plan', icon: 'book', accent: '#0071e3' },
  { id: 'daily', href: '/daily', zh: '每日一新', en: 'Daily reading', zhSub: 'AI 资讯、论文与机会日刊', enSub: 'Daily AI news, papers & opps', icon: 'sun', accent: '#ff6b35' },
  // Standard（8）
  { id: 'algorithms', href: '/study/algorithms', zh: '算法训练', en: 'Algorithms', zhSub: '题单与刷题复盘', enSub: 'Practice & review', icon: 'code', accent: '#1d1d1f' },
  { id: 'listening', href: '/study/ielts/listening', zh: '雅思听力', en: 'IELTS listening', zhSub: '精听练习与记录', enSub: 'Listening records', icon: 'mic', accent: '#3a3a3c' },
  { id: 'products', href: '/products', zh: '产品目录', en: 'Products', zhSub: '工具与在线应用', enSub: 'Tools & web apps', icon: 'box', accent: '#48484a' },
  { id: 'masters', href: '/masters', zh: '硕士申请', en: 'Master’s calendar', zhSub: '全年申请时间轴', enSub: 'Annual timeline', icon: 'cap', accent: '#0071e3' },
  { id: 'blog', href: '/blog', zh: '博客', en: 'Blog', zhSub: '专栏、笔记与随笔', enSub: 'Essays & notes', icon: 'pen', accent: '#2c2c2e' },
  { id: 'docs', href: '/docs', zh: '帮助中心', en: 'Help center', zhSub: '使用指南与问答', enSub: 'Guides & FAQ', icon: 'compass', accent: '#6e6e73' },
  { id: 'courses', href: '/study/courses', zh: '课程与 GPA', en: 'Courses & GPA', zhSub: '作业截止与绩点核算', enSub: 'Assignments & grades', icon: 'calendar', accent: '#0071e3' },
  { id: 'pathfinder', href: '/pathfinder', zh: 'Pathfinder', en: 'Pathfinder', zhSub: '方向规划与路线', enSub: 'Learning roadmap', icon: 'compass', accent: '#0071e3' },
  // Compact（6）
  { id: 'ielts', href: '/study/ielts', zh: '雅思写作对照', en: 'IELTS writing', zhSub: '5–8 分档范文对照', enSub: 'Band comparison', icon: 'doc', accent: '#3a3a3c' },
  { id: 'tem8', href: '/study/tem8', zh: '英语专八整卷', en: 'TEM-8 practice', zhSub: '150 分钟全真整卷', enSub: 'Full mock papers', icon: 'layers', accent: '#2c2c2e' },
  { id: 'debate', href: '/study/debate', zh: '辩论双语文稿', en: 'Debate transcripts', zhSub: '双语逐字稿与论点', enSub: 'Bilingual speeches', icon: 'message', accent: '#48484a' },
  { id: 'vocabulary', href: '/study/vocabulary', zh: '生词本与复习', en: 'Vocabulary', zhSub: '间隔记忆与收藏词', enSub: 'Spaced repetition', icon: 'book', accent: '#1d1d1f' },
  { id: 'competitions', href: '/competitions', zh: '国家学科竞赛', en: 'Competitions', zhSub: 'A 类清单与月历窗口', enSub: 'National contests', icon: 'flag', accent: '#3a3a3c' },
  { id: 'phd', href: '/phd', zh: '博士申请', en: 'PhD admissions', zhSub: '研究方向与时间轴', enSub: 'Research & timeline', icon: 'cap', accent: '#2c2c2e' },
];

export type CoreCardVariant = 'hero' | 'standard' | 'compact';

/** Bento 布局下每个核心入口的视觉层级（靠尺寸、 span 与排布区分，不靠彩色）。 */
export function getCoreCardVariant(id: string): CoreCardVariant {
  if (id === 'study' || id === 'daily') return 'hero';
  if (
    id === 'ielts' ||
    id === 'tem8' ||
    id === 'debate' ||
    id === 'vocabulary' ||
    id === 'competitions' ||
    id === 'phd'
  ) {
    return 'compact';
  }
  return 'standard';
}

const LEARNER_ACTIONS: WorkbenchQuickAction[] = [
  {
    id: 'courses', href: '/study/courses', zh: '课程与 GPA', en: 'Courses & GPA',
    zhDesc: '作业考试截止与成绩核算', enDesc: 'Assignments, exams and grades',
    icon: 'calendar', zhTag: '学习', enTag: 'Study', tone: 'blue',
  },
  {
    id: 'competitions', href: '/competitions', zh: '国家学科竞赛', en: 'Competition planner',
    zhDesc: 'A 类清单与按月份查看的报名窗口', enDesc: 'National competitions by month',
    icon: 'flag', zhTag: '机会', enTag: 'Opportunity', tone: 'amber',
  },
  {
    id: 'student', href: '/student', zh: '学生免费计划', en: 'Student free plan',
    zhDesc: '教育邮箱验证，按标注免费使用', enDesc: 'Verify with a school email',
    icon: 'spark', zhTag: '福利', enTag: 'Perk', tone: 'green',
  },
  {
    id: 'apps', href: '/apps', zh: '我的应用', en: 'My apps',
    zhDesc: '已解锁的产品与在线应用', enDesc: 'Unlocked products and browser apps',
    icon: 'layers', zhTag: '工具', enTag: 'Tools', tone: 'violet',
  },
  {
    id: 'favorites', href: '/blog/favorites', zh: '收藏的文章', en: 'Saved posts',
    zhDesc: '把想反复读的文章放在一起', enDesc: 'Posts worth reading again',
    icon: 'book', zhTag: '内容', enTag: 'Reading', tone: 'blue',
  },
  {
    id: 'feedback', href: '/feedback', zh: '问题反馈', en: 'Feedback',
    zhDesc: '报问题、提建议，都会看到', enDesc: 'Report bugs or request features',
    icon: 'message', zhTag: '支持', enTag: 'Support', tone: 'green',
  },
];

const CREATOR_ACTIONS: WorkbenchQuickAction[] = [
  {
    id: 'submit', href: '/blog/submit', zh: '写一篇文章', en: 'Write a post',
    zhDesc: '投向博客分区，审核后发布', enDesc: 'Submit a post to a blog section',
    icon: 'pen', zhTag: '创作', enTag: 'Write', tone: 'blue',
  },
  {
    id: 'my-posts', href: '/blog/my-posts', zh: '我的文章', en: 'My posts',
    zhDesc: '草稿、审核进度与已发布', enDesc: 'Drafts, review status and published',
    icon: 'doc', zhTag: '内容', enTag: 'Posts', tone: 'violet',
  },
  {
    id: 'open-source', href: '/open-source', zh: '开源作品', en: 'Open-source projects',
    zhDesc: '可以阅读、运行与复用的源码', enDesc: 'Code you can read, run and reuse',
    icon: 'layers', zhTag: '作品', enTag: 'Code', tone: 'blue',
  },
  {
    id: 'products', href: '/products', zh: '全部产品', en: 'All products',
    zhDesc: '主线产品、免费工具与实验室', enDesc: 'Featured products, free tools and lab',
    icon: 'box', zhTag: '产品', enTag: 'Products', tone: 'green',
  },
  {
    id: 'pricing', href: '/pricing', zh: 'Meteor Pass 与定价', en: 'Meteor Pass & pricing',
    zhDesc: '月付、年付与买断三档通行证', enDesc: 'Monthly, annual and lifetime passes',
    icon: 'spark', zhTag: '会员', enTag: 'Pass', tone: 'amber',
  },
  {
    id: 'feedback', href: '/feedback', zh: '问题反馈', en: 'Feedback',
    zhDesc: '报问题、提建议，都会看到', enDesc: 'Report bugs or request features',
    icon: 'message', zhTag: '支持', enTag: 'Support', tone: 'green',
  },
];

/** 右侧快捷入口列表：按学习者/创作者模式给 6 条最常用的操作。 */
export function getQuickActions(mode: 'learner' | 'creator', showPricing: boolean): WorkbenchQuickAction[] {
  const actions = mode === 'learner'
    ? LEARNER_ACTIONS.map(action => ({ ...action }))
    : CREATOR_ACTIONS.map(action => ({ ...action }));
  if (mode === 'creator' && !showPricing) {
    actions[4] = {
      id: 'student', href: '/student', zh: '学生免费计划', en: 'Student free plan',
      zhDesc: '教育邮箱验证，按标注免费使用', enDesc: 'Verify with a school email',
      icon: 'spark', zhTag: '福利', enTag: 'Perk', tone: 'amber',
    };
  }
  return actions;
}