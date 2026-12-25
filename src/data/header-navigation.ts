import { blogChannels, blogSections, type LocalizedText } from './blog-sections';
import { flagshipProductIds, funnelProductIds, type productLineIds } from './product-tracks';
import { dailyEditionChannels } from '@/lib/daily/channels';

export type HeaderNavLink = {
  id: string;
  href: string;
  label: LocalizedText;
  description?: LocalizedText;
};

export type HeaderNavGroup = {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  overview: HeaderNavLink;
  sections: { id: string; label: LocalizedText; links: HeaderNavLink[] }[];
};

const productLabels: Record<(typeof productLineIds)[number], LocalizedText> = {
  xisland: { zh: 'XIsland', en: 'XIsland' },
  xnook: { zh: 'XNook', en: 'XNook' },
  statux: { zh: 'Statux', en: 'Statux' },
  'claude-phone-control': { zh: 'Claude 手机控制', en: 'Claude Phone Control' },
  'cursor-source-analyzer': { zh: 'Cursor 源码分析器', en: 'Cursor Source Analyzer' },
};

/** 栏目与分区沿用各自的唯一配置，Header 不加载产品详情或协议校验库。 */
export function getHeaderNavigation(showPricing: boolean): HeaderNavGroup[] {
  const dailyLinks = dailyEditionChannels.map(channel => ({
    id: channel.id,
    href: `/daily?view=all#${channel.id}`,
    label: { zh: channel.zh, en: channel.en },
    description: { zh: channel.descriptionZh, en: channel.descriptionEn },
  }));

  return [
    {
      id: 'products', label: { zh: '产品', en: 'Products' },
      description: { zh: '桌面工具、免费项目与在线体验。', en: 'Desktop tools, free projects and browser experiences.' },
      overview: { id: 'all-products', href: '/products', label: { zh: '查看全部产品', en: 'Explore all products' } },
      sections: [
        {
          id: 'flagship', label: { zh: '主线产品', en: 'Featured products' },
          links: [
            ...flagshipProductIds.map(id => ({ id, href: `/products/${id}`, label: productLabels[id] })),
            ...(showPricing ? [{ id: 'pricing', href: '/pricing', label: { zh: 'Meteor Pass 与定价', en: 'Meteor Pass & pricing' } }] : []),
          ],
        },
        {
          id: 'free-tools', label: { zh: '免费工具', en: 'Free tools' },
          links: funnelProductIds.map(id => ({ id, href: `/products/${id}`, label: productLabels[id] })),
        },
        {
          id: 'explore', label: { zh: '探索更多', en: 'Explore more' },
          links: [
            { id: 'lab', href: '/products#lab', label: { zh: '实验室', en: 'The lab' } },
            { id: 'open-source', href: '/open-source', label: { zh: '开源作品', en: 'Open-source projects' } },
          ],
        },
      ],
    },
    {
      id: 'daily', label: { zh: '每日一新', en: 'Daily' },
      description: { zh: '七个日刊栏目，另有全年硕士申请日历。', en: 'Seven daily channels, plus a year-round master’s calendar.' },
      overview: { id: 'daily-overview', href: '/daily', label: { zh: '打开今日阅读', en: 'Open today’s reading' } },
      sections: [
        { id: 'reading', label: { zh: '每天读一点', en: 'Read a little' }, links: dailyLinks.slice(0, 2) },
        { id: 'updates', label: { zh: '关注新动态', en: 'Stay informed' }, links: dailyLinks.slice(2, 4) },
        { id: 'opportunities', label: { zh: '发现新机会', en: 'Find opportunities' }, links: dailyLinks.slice(4) },
      ],
    },
    {
      id: 'learn', label: { zh: '学习与机会', en: 'Learn & explore' },
      description: { zh: '从学习工作台出发：记录课程与算法练习，按方向学习，跟进申请。', en: 'Start from your study workbench: courses, algorithm practice, learning paths and applications.' },
      overview: { id: 'pathfinder', href: '/pathfinder', label: { zh: '探索 Pathfinder', en: 'Explore Pathfinder' } },
      sections: [
        {
          id: 'my-study', label: { zh: '我的学习', en: 'My study' },
          links: [
            { id: 'study', href: '/study', label: { zh: '学习工作台', en: 'Study workbench' }, description: { zh: '今天要交的、要复习的，一页看完', en: 'Deadlines, reviews and today at a glance' } },
            { id: 'study-courses', href: '/study/courses', label: { zh: '课程与 GPA', en: 'Courses & GPA' }, description: { zh: '作业考试截止与成绩核算', en: 'Assignments, exams and grade tracking' } },
            { id: 'study-algorithms', href: '/study/algorithms', label: { zh: '算法训练', en: 'Algorithm practice' }, description: { zh: '按间隔复习刷过的题', en: 'Spaced review for solved problems' } },
            { id: 'study-ielts', href: '/study/ielts', label: { zh: '雅思写作对照', en: 'IELTS writing side by side' }, description: { zh: '同一篇作文的 5 分档与 8 分档逐句对照', en: 'One essay at band 5 and band 8, line by line' } },
            { id: 'study-tem8', href: '/study/tem8', label: { zh: '英语专八整卷', en: 'TEM-8 full papers' }, description: { zh: '按正式题型编排的 150 分钟整卷，客观题自动判分', en: 'Full 150-minute papers in the official format, with automatic objective marking' } },
            { id: 'study-debate', href: '/study/debate', label: { zh: '辩论双语文稿', en: 'Bilingual debate transcripts' }, description: { zh: '现场发言逐字转写，另有经典辩题完整全场', en: 'Transcribed speeches plus classic motions debated in full' } },
            { id: 'study-listening', href: '/study/ielts/listening', label: { zh: '雅思听力题库', en: 'IELTS listening library' }, description: { zh: '按 Part 练习，逐句原文与点词查词', en: 'Practise by part with a sentence-level transcript and word lookup' } },
            { id: 'study-vocabulary', href: '/study/vocabulary', label: { zh: '生词本与复习', en: 'Vocabulary & review' }, description: { zh: '收藏原句与释义，按到期计划巩固', en: 'Save words in context and review when due' } },
          ],
        },
        {
          id: 'learning', label: { zh: '找到学习方向', en: 'Build a learning path' },
          links: [
            { id: 'directions', href: '/pathfinder/directions/ai', label: { zh: '学习方向', en: 'Learning directions' } },
            { id: 'plan', href: '/pathfinder/plan', label: { zh: '学习计划', en: 'Study planner' } },
            { id: 'topics', href: '/pathfinder/topics', label: { zh: '按主题浏览', en: 'Browse topics' } },
            { id: 'weekly', href: '/pathfinder/weekly', label: { zh: '本周精选', en: 'Weekly picks' } },
          ],
        },
        {
          id: 'opportunities', label: { zh: '机会与申请', en: 'Opportunities & applications' },
          links: [
            { id: 'opportunities', href: '/pathfinder/opportunities', label: { zh: '机会库', en: 'Opportunity catalog' }, description: { zh: '实习、开源项目与竞赛机会，按方向和截止日期筛选。', en: 'Internships, open-source projects and competitions, filtered by direction and deadline.' } },
            { id: 'competitions', href: '/competitions', label: { zh: '国家学科竞赛表', en: 'National competition planner' }, description: { zh: '国家级学科竞赛与报名时间，按月份查看。', en: 'National academic competitions and registration windows, by month.' } },
            { id: 'masters', href: '/masters', label: { zh: '硕士申请日历', en: 'Master’s application calendar' }, description: { zh: '2027 入学硕士项目、截止日期与申请要求。', en: '2027 master’s programmes, deadlines and entry requirements.' } },
            { id: 'phd', href: '/phd', label: { zh: '博士申请', en: 'PhD applications' }, description: { zh: '博士项目、导师方向与申请截止日期。', en: 'PhD programmes, supervisor areas and application deadlines.' } },
            { id: 'saved', href: '/pathfinder/saved', label: { zh: '我的收藏', en: 'Saved opportunities' } },
          ],
        },
      ],
    },
    {
      id: 'content', label: { zh: '博客', en: 'Blog' },
      description: { zh: '产品与技术，也聊代码之外的生活。', en: 'Products, technology and life beyond code.' },
      overview: { id: 'blog', href: '/blog', label: { zh: '阅读全部文章', en: 'Read all articles' } },
      sections: [
        ...blogChannels.map(channel => ({
          id: channel.id,
          label: channel.label,
          links: blogSections.filter(section => section.channelId === channel.id).map(section => ({
            id: section.id, href: `/blog/section/${section.slug}`, label: section.label, description: section.description,
          })),
        })),
        {
          id: 'browse-write', label: { zh: '浏览与创作', en: 'Browse & contribute' },
          links: [
            { id: 'music', href: '/music', label: { zh: '音乐专区 · 曲谱', en: 'Music · Piano scores' }, description: { zh: '钢琴视频的完整谱面，免费下载练习。', en: 'Complete scores from the piano videos, free to download.' } },
            { id: 'tags', href: '/blog/tags', label: { zh: '文章标签', en: 'Article tags' } },
            { id: 'api-guide', href: '/blog/api-guide', label: { zh: '投稿 API 指南', en: 'Publishing API guide' } },
          ],
        },
      ],
    },
    {
      id: 'help', label: { zh: '帮助', en: 'Help' },
      description: { zh: '了解这个小站，找到答案，或告诉我你的想法。', en: 'Get to know the site, find answers or share your feedback.' },
      overview: { id: 'docs', href: '/docs', label: { zh: '打开帮助中心', en: 'Visit the help center' } },
      sections: [
        {
          id: 'about', label: { zh: '认识这里', en: 'About this place' },
          links: [
            { id: 'story', href: '/story', label: { zh: '小站故事', en: 'Our story' } },
            { id: 'support', href: '/support', label: { zh: '支持作者', en: 'Support the creator' } },
          ],
        },
        {
          id: 'contact', label: { zh: '联系与反馈', en: 'Get in touch' },
          links: [
            { id: 'contact', href: '/contact', label: { zh: '联系我', en: 'Contact' } },
            { id: 'feedback', href: '/feedback', label: { zh: '问题反馈', en: 'Send feedback' } },
          ],
        },
      ],
    },
  ];
}

/** pathname 无法区分同页的栏目与筛选，不把多个深链同时标成当前页。 */
export function isHeaderLinkActive(href: string, pathname: string): boolean {
  return !/[?#]/.test(href) && href === pathname;
}
