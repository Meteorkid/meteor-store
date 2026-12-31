// Spotlight 聚焦搜索 · 索引与匹配
// 纯函数实现，不依赖 DOM，便于单元测试

import { localizeProducts } from '@/data/products';
import { getBrowserExperience } from '@/data/app-manifest';
import { localizeFaqs } from '@/data/faqs';
import { SHOW_PRICING, categoryLabels } from '@/lib/constants';
import { blogSections, type LocalizedText } from '@/data/blog-sections';
import { getHeaderNavigation } from '@/data/header-navigation';
import { localizeHelpArticles } from '@/data/help-articles';
import { categoryLabel, musicScores } from '@/data/music-scores';
import type { Locale } from '@/i18n/routing';
import { pinyin } from 'pinyin-pro';
import { latinSearchPatternSource } from './search-patterns';

export const MAX_SEARCH_QUERY_LENGTH = 160;

export type SearchGroup =
  | '产品' | '页面' | '帮助' | '博客' | '音乐' | '彩蛋'
  | '每日一新' | '硕士申请' | '竞赛规划' | '机会库' | '学习资料' | '影视';

export interface SearchEntry {
  id: string;
  title: string;
  subtitle?: string;
  logo?: string;
  group: SearchGroup;
  href: string;
  /** 参与匹配的全部文本（小写） */
  keywords: string;
  /**
   * 服务端全文匹配用，绝不下发到客户端。
   *
   * 帮助正文是真实 Markdown；博客正文在 SQL 里确认命中后只放查询词本身，
   * 不把全文搬出数据库。API 返回前会剥掉这个字段，否则一篇长文会跟着
   * 每条搜索结果穿过网络。
   */
  bodyText?: string;
  /** 完整查询与任务词一致时，优先显示能直接完成操作的入口。 */
  directQueries?: readonly string[];
  /** 标题拼音首字母，如 "首页" → "sy" */
  initials: string;
  /** 标题全拼（无声调、无空格），如 "首页" → "shouye" */
  fullPinyin: string;
  /** 副标题拼音，避免每次打分重复转换 */
  subtitleInitials?: string;
  subtitleFullPinyin?: string;
  /** 用于时效性加权；没有日期的新增内容不参与 */
  date?: string;
}

function toPinyinInitials(str: string): string {
  return pinyin(str, { pattern: 'first', toneType: 'none', type: 'array' })
    .join('')
    .toLowerCase();
}

function toFullPinyin(str: string): string {
  return pinyin(str, { toneType: 'none', type: 'array' })
    .join('')
    .toLowerCase();
}

const STATIC_PAGES: Array<Omit<SearchEntry, 'keywords' | 'initials' | 'fullPinyin'> & { extra?: string }> = [
  { id: 'page-home', title: '首页', group: '页面', href: '/', extra: 'home index 主页' },
  { id: 'page-products', title: '全部产品', group: '页面', href: '/products', extra: 'products 工具 列表' },
  { id: 'anchor-lab', title: '实验室', subtitle: '产品页 · 做过的东西，全部免费', group: '页面', href: '/products#lab', extra: 'lab 实验室 免费 作品 试玩 流体 解剖 爬虫 打字' },
  { id: 'page-docs', title: '帮助中心', group: '页面', href: '/docs', extra: 'help docs 帮助 问题 解答 安装 授权' },
  { id: 'page-blog', title: '博客', group: '页面', href: '/blog', extra: 'blog 文章' },
  { id: 'page-story', title: '一封来自店主的信', subtitle: '作者小序 · 一个大学生和他的学费', group: '页面', href: '/story', extra: 'story 关于 作者 店主 店主信 小序 学费 流星雨', directQueries: ['店主信', '店主的信'] },
  { id: 'page-feedback', title: '反馈建议', subtitle: '深夜也有树洞', group: '页面', href: '/feedback', extra: 'feedback bug 建议 树洞' },
  { id: 'page-contact', title: '联系我们', group: '页面', href: '/contact', extra: 'contact 邮箱 email' },
  { id: 'page-student', title: '学生免费计划', subtitle: '用教育邮箱验证，按产品页标注免费访问', group: '页面', href: '/student', extra: 'student 学生 edu 教育 免费 优惠 大学' },
  { id: 'page-open-source', title: '开源项目', subtitle: 'MIT 协议的真开源项目', group: '页面', href: '/open-source', extra: 'open source 开源 github MIT', directQueries: ['开源项目', '开源', 'open source'] },
  { id: 'page-login', title: '登录 / 注册', subtitle: '邮箱登录或创建账户', group: '页面', href: '/login', extra: 'login register 登录 注册 账户 sign in sign up' },
  { id: 'anchor-products', title: '产品展示', subtitle: '首页 · 产品矩阵', group: '页面', href: '/#products', extra: '产品 矩阵 展示' },
  { id: 'anchor-faq', title: '常见问题', subtitle: '首页 · FAQ', group: '页面', href: '/#faq', extra: 'faq 常见 问题 疑问' },
  { id: 'anchor-terminal', title: '店主的终端', subtitle: '首页 · 会用的人自然会用', group: '页面', href: '/#terminal', extra: 'terminal 终端 命令 彩蛋' },
  ...(SHOW_PRICING
    ? [{ id: 'anchor-pricing', title: '定价', subtitle: 'Meteor Pass · 产品线通行证', group: '页面' as const, href: '/pricing', extra: 'pricing 价格 定价 价格页 方案 多少钱', directQueries: ['价格页', '价格'] }]
    : []),
];

const PAGE_ENGLISH: Record<string, { title: string; subtitle?: string }> = {
  'page-home': { title: 'Home' },
  'page-products': { title: 'All products' },
  'anchor-lab': { title: 'The lab', subtitle: 'Products · Free projects to explore' },
  'page-docs': { title: 'Help Center' },
  'page-blog': { title: 'Blog' },
  'page-story': { title: 'A letter from the creator', subtitle: 'A student, a small store and tuition' },
  'page-feedback': { title: 'Send feedback', subtitle: 'Ideas, questions and bug reports' },
  'page-contact': { title: 'Contact' },
  'page-student': { title: 'Free student plan', subtitle: 'Verify your education email for access to marked products' },
  'page-open-source': { title: 'Open-source projects', subtitle: 'Projects released under the MIT license' },
  'page-tv': { title: 'Meteor TV', subtitle: 'Big-screen playback for your TV' },
  'page-login': { title: 'Sign in / Register', subtitle: 'Sign in with email or create an account' },
  'anchor-products': { title: 'Product showcase', subtitle: 'Home · Explore the products' },
  'anchor-faq': { title: 'Frequently asked questions', subtitle: 'Home · FAQ' },
  'anchor-terminal': { title: 'Creator’s terminal', subtitle: 'Home · Explore the available commands' },
  'anchor-pricing': { title: 'Pricing', subtitle: 'Meteor Pass · XIsland product line' },
};

// 导航也含私人入口；只将已确认公开的路径纳入索引，新增私人页不会意外被收录。
const PUBLIC_NAV_PATHS = new Set([
  '/daily', '/masters', '/phd', '/pathfinder', '/pathfinder/directions/ai', '/pathfinder/plan',
  '/pathfinder/opportunities', '/competitions', '/pathfinder/topics', '/pathfinder/weekly',
  '/blog/tags', '/blog/api-guide', '/support', '/study/ielts', '/study/ielts/listening', '/study/tem8',
]);
const NAV_SEARCH_ALIASES: Record<string, string> = {
  'daily-overview': '每日一新 日刊 日报 daily reading digest',
  masters: '硕士 研究生 申请 日历 留学 masters master graduate admissions calendar',
  phd: '博士 博士生 研究型 计算机 人工智能 申请 日历 留学 phd doctorate doctoral research admissions calendar CS AI',
  pathfinder: '学习路径 学习工具 学习机会 learning path tools opportunities',
  directions: '学习路径 学习方向 learning path roadmap directions',
  plan: '学习路径 学习计划 规划 learning path study planner plan',
  opportunities: '实习 应届 开源 比赛 竞赛 internship graduate open source competition opportunities',
  competitions: '国家 学科竞赛 比赛 国A 国B 报名 时间 日历 national competition contest planner register',
  'study-ielts': '雅思 IELTS 雅思写作 作文 范文 写作对照 ielts writing essays',
  'study-listening': '雅思听力 听力 听力题库 原文 精听 点词查词 listening IELTS listening transcript dictation',
  'study-tem8': '专八 英语专业八级 TEM8 TEM-8 整卷 真题 模拟卷 听力 阅读 改错 翻译 写作 full paper mock exam',
  music: '音乐 钢琴 曲谱 五线谱 琴谱 PDF MusicXML MIDI 予安 piano sheet music scores classical christmas',
};

function navigationPageEntries(locale: Locale): SearchEntry[] {
  const grouped = getHeaderNavigation(SHOW_PRICING).flatMap(group =>
    [group.overview, ...group.sections.flatMap(section => section.links)]
      .filter(link => PUBLIC_NAV_PATHS.has(link.href.split(/[?#]/)[0]))
      .map(link => withPinyin(link.id === 'daily-overview' ? group.label[locale] : link.label[locale], {
        id: `page-${link.id}`,
        title: link.id === 'daily-overview' ? group.label[locale] : link.label[locale],
        subtitle: link.description?.[locale] ?? group.description[locale],
        group: '页面',
        href: link.href,
        ...(link.id === 'study-ielts' && { directQueries: ['雅思', 'ielts'] }),
        ...(link.id === 'daily-overview' && { directQueries: ['每日一新', '日刊', 'daily', 'daily digest'] }),
        ...(link.id === 'masters' && { directQueries: ['硕士日历', '硕士申请日历', 'masters calendar', 'master', 'masters'] }),
        ...(link.id === 'competitions' && link.href === '/competitions' && { directQueries: ['竞赛规划表', '竞赛日历', '比赛日历', 'competition', 'competitions'] }),
        ...(link.id === 'study-listening' && { directQueries: ['雅思听力', '听力', 'ielts listening'] }),
        keywords: [link.label.zh, link.label.en, link.description?.[locale], group.label.zh, group.label.en,
          link.href, NAV_SEARCH_ALIASES[link.id] ?? ''].join(' ').toLowerCase(),
      })),
  );
  const musicTitle = locale === 'en' ? 'Music · Piano Scores' : '音乐专区 · 钢琴曲谱';
  const musicEntry = withPinyin(musicTitle, {
    id: 'page-music',
    title: musicTitle,
    subtitle: locale === 'en'
      ? 'Public-domain piano scores with free PDF, MusicXML and MIDI downloads.'
      : '公版钢琴曲完整谱面，免费下载 PDF、MusicXML 与 MIDI。',
    group: '页面',
    href: '/music',
    directQueries: ['音乐', '钢琴', '曲谱', 'music', 'piano', 'scores'],
    keywords: `音乐 钢琴 曲谱 予安 music piano scores /music ${NAV_SEARCH_ALIASES.music}`.toLowerCase(),
  });
  return [...grouped, musicEntry];
}

/** 值得被"发现"的终端彩蛋命令（搜索也是彩蛋地图） */
const EGG_COMMANDS: Array<{ cmd: string; titleEn?: string; hint: LocalizedText; extra?: string }> = [
  { cmd: 'story', hint: { zh: '打开店主的一封信', en: 'Read a letter from the creator' } },
  { cmd: '白嫖', titleEn: 'Free access', hint: { zh: '真的可以，但求个星星', en: 'Free access, with a GitHub star welcome' }, extra: 'free star 免费 github 星星' },
  { cmd: 'meteor', hint: { zh: '召唤一场流星雨', en: 'Summon a meteor shower' }, extra: '流星 流星雨' },
  { cmd: 'hug', hint: { zh: '需要的时候用', en: 'A hug when you need one' }, extra: '抱抱 拥抱' },
  { cmd: '晚安', titleEn: 'Good night', hint: { zh: '深夜专用', en: 'For late nights' }, extra: 'goodnight' },
  { cmd: 'emo', hint: { zh: '也是给你的', en: 'A little encouragement for you' }, extra: '难受 迷茫 emo' },
  { cmd: 'coffee', hint: { zh: '本店动力来源', en: 'What keeps the store running' }, extra: '奶茶 咖啡' },
];

export function createSearchEntry(
  title: string,
  entry: Omit<SearchEntry, 'initials' | 'fullPinyin' | 'subtitleInitials' | 'subtitleFullPinyin'>,
): SearchEntry {
  const subtitle = entry.subtitle?.trim();
  const { bodyText, ...rest } = entry;
  return {
    ...rest,
    ...(bodyText?.trim() ? { bodyText: normalizeSearchText(bodyText) } : {}),
    initials: toPinyinInitials(title),
    fullPinyin: toFullPinyin(title),
    ...(subtitle ? {
      subtitleInitials: toPinyinInitials(subtitle),
      subtitleFullPinyin: toFullPinyin(subtitle),
    } : {}),
  };
}

function withPinyin(
  title: string,
  entry: Omit<SearchEntry, 'initials' | 'fullPinyin' | 'subtitleInitials' | 'subtitleFullPinyin'>,
): SearchEntry {
  return createSearchEntry(title, entry);
}

/** 构建全站搜索索引（按 locale 构建并缓存） */


/** 博客文章最小数据：标题、摘要、路径、标签；正文只在服务端按需补入 */
export interface BlogPostSearchData {
  title: string;
  excerpt: string;
  href: string;
  tags: string[];
  /** 服务端搜索索引专用，API 返回前会剥离 */
  bodyText?: string;
}

/** 将博客文章转为搜索条目 */
export function blogPostsToEntries(posts: BlogPostSearchData[]): SearchEntry[] {
  return posts.map((post, i) =>
    withPinyin(post.title, {
      id: `blog-post-${i}`,
      title: post.title,
      subtitle: post.excerpt,
      group: '博客',
      href: post.href,
      keywords: [post.title, post.excerpt, ...post.tags, '博客 文章'].join(' ').toLowerCase(),
      ...(post.bodyText ? { bodyText: post.bodyText } : {}),
    }),
  );
}
export function buildIndex(locale: Locale): SearchEntry[] {
  const products = localizeProducts(locale);
  const appEntries = products.flatMap(product => {
    const app = getBrowserExperience(product);
    if (!app) return [];
    const title = locale === 'zh' ? `打开 ${product.name}` : `Open ${product.name}`;
    const directQueries = ['在线体验', '在线试玩', 'try online', 'browser apps'];
    if (product.id === 'tollow') directQueries.push('打字', '打字练习', 'typing', 'typing practice');
    return [withPinyin(title, {
      id: `open-app-${product.id}`,
      title,
      subtitle: app.requiresLogin
        ? (locale === 'zh' ? '全屏应用 · 需要登录' : 'Full-screen app · Sign-in required')
        : (locale === 'zh' ? '全屏应用 · 直接使用' : 'Full-screen app · No sign-in required'),
      group: '产品',
      href: app.href,
      logo: product.logo,
      directQueries,
      keywords: [product.id, product.name, product.tagline, ...product.keywords, ...directQueries].join(' ').toLowerCase(),
    })];
  });
  const productEntries: SearchEntry[] = products.map(p =>
    withPinyin(p.name, {
      id: `product-${p.id}`,
      title: p.name,
      subtitle: p.tagline,
      group: '产品',
      href: `/products/${p.id}`,
      logo: p.logo,
      // `p.keywords` 是产品数据里的检索词（如 XIsland 的 `Claude Code hooks`）。
      // 不并进来，用户搜「hooks」在站内搜不到这款产品 —— 名称、标语和特性列表
      // 里都没有这个词，只有集成表里有，而那张表不进索引。
      keywords: [p.id, p.name, p.tagline, p.description, categoryLabels[p.category] || p.category, ...p.features, ...p.keywords]
        .join(' ')
        .toLowerCase(),
    }),
  );

  const storefrontEntries: SearchEntry[] = SHOW_PRICING ? [
    {
      id: 'plan-mac-bundle', title: locale === 'en' ? 'Mac Desktop Efficiency Bundle' : 'Mac 桌面效率包',
      subtitle: locale === 'en' ? 'XIsland + XNook · Lifetime' : 'XIsland + XNook · 年付或买断',
      href: '/pricing#bundle',
      directQueries: ['效率包', '桌面效率包', 'Mac 桌面效率包', 'Mac 效率包', 'Mac Desktop Efficiency Bundle', 'Mac Desktop Bundle', 'bundle'],
    },
    {
      id: 'plan-meteor-pass', title: 'Meteor Pass',
      subtitle: locale === 'en' ? 'Desktop apps and future tools' : '产品线通行证 · 月付、年付与永久',
      href: '/pricing#pass',
      directQueries: ['Meteor Pass', 'MeteorPass', '通行证', '产品线通行证', '会员价格'],
    },
  ].map(offer => withPinyin(offer.title, {
    ...offer, group: '产品',
    keywords: [offer.title, ...offer.directQueries].join(' ').toLowerCase(),
  })) : [];

  const pageEntries: SearchEntry[] = STATIC_PAGES.map(({ extra, ...page }) => {
    const localized = locale === 'en' ? PAGE_ENGLISH[page.id] : page;
    return withPinyin(localized.title, {
      ...page,
      ...localized,
      keywords: [page.title, localized.title, localized.subtitle || '', extra || ''].join(' ').toLowerCase(),
    });
  });

  const faqEntries: SearchEntry[] = localizeFaqs(locale, SHOW_PRICING)
    .map((f, i) =>
      withPinyin(f.question, {
        id: `faq-${i}`,
        title: f.question,
        subtitle: locale === 'zh' ? '常见问题' : 'Frequently asked questions',
        group: '帮助',
        href: '/#faq',
        keywords: `${f.question} ${f.answer}`.toLowerCase(),
      }),
    );

  const helpArticleEntries: SearchEntry[] = localizeHelpArticles(locale).map(article =>
    withPinyin(article.title, {
      id: `help-article-${article.slug}`,
      title: article.title,
      subtitle: article.excerpt,
      group: '帮助',
      href: `/docs/${article.slug}`,
      keywords: [article.title, article.excerpt, ...article.keywords].join(' ').toLowerCase(),
    }),
  );

  const sectionEntries: SearchEntry[] = blogSections.map(s =>
    withPinyin(s.label[locale], {
      id: `blog-section-${s.id}`,
      title: s.label[locale],
      subtitle: `${locale === 'zh' ? '博客分区' : 'Blog section'} · ${s.description[locale]}`,
      group: '页面',
      href: `/blog/section/${s.slug}`,
      keywords: [s.id, s.slug, s.label[locale], s.description[locale], '博客 分区 blog'].join(' ').toLowerCase(),
    }),
  );

  const eggEntries: SearchEntry[] = EGG_COMMANDS.map(e =>
    withPinyin(locale === 'en' ? e.titleEn ?? e.cmd : e.cmd, {
      id: `egg-${e.cmd}`,
      title: locale === 'en' ? e.titleEn ?? e.cmd : e.cmd,
      subtitle: `${locale === 'zh' ? '终端命令' : 'Terminal command'} · ${e.hint[locale]}`,
      group: '彩蛋',
      href: '/#terminal',
      keywords: `${e.cmd} ${e.hint[locale]} ${e.extra || ''} 命令 彩蛋`.toLowerCase(),
    }),
  );

  const musicEntries: SearchEntry[] = musicScores.map(score => {
    const zh = locale === 'zh';
    const title = zh ? score.titleZh : score.title;
    const epNum = score.episode.replace(/^ep0*/i, '') || '0';
    const subtitleParts = [
      score.episode.toUpperCase(),
      categoryLabel(score.category, zh),
      score.composer,
      score.status === 'published'
        ? (zh ? 'PDF · MusicXML · MIDI' : 'PDF · MusicXML · MIDI')
        : (zh ? '演奏视频' : 'Video'),
    ];
    return withPinyin(title, {
      id: `music-${score.slug}`,
      title,
      subtitle: subtitleParts.join(' · '),
      group: '音乐',
      href: score.status === 'published' ? `/music/${score.slug}` : '/music',
      keywords: [
        score.episode,
        `ep${epNum}`,
        `第${epNum}期`,
        score.titleZh,
        score.title,
        score.composer,
        score.keySignature.zh,
        score.keySignature.en,
        score.timeSignature,
        score.difficulty.zh,
        score.difficulty.en,
        categoryLabel(score.category, true),
        categoryLabel(score.category, false),
        '钢琴 曲谱 五线谱 音乐 piano sheet music score',
        ...(score.aliases ?? []),
      ].join(' ').toLowerCase(),
    });
  });

  return [
    ...productEntries,
    ...storefrontEntries,
    ...appEntries,
    ...pageEntries,
    ...navigationPageEntries(locale),
    ...sectionEntries,
    ...musicEntries,
    ...helpArticleEntries,
    ...faqEntries,
    ...eggEntries,
  ];
}

const cachedIndexes: Partial<Record<Locale, SearchEntry[]>> = {};
export function getIndex(locale: Locale): SearchEntry[] {
  if (!cachedIndexes[locale]) cachedIndexes[locale] = buildIndex(locale);
  return cachedIndexes[locale]!;
}

/**
 * 合并多个索引进同一份结果，后出现的同 id 条目覆盖前面的。
 *
 * 帮助中心的基础条目在客户端索引里只有标题和摘要；服务端读到正文后
 * 用同 id 再交一份带 bodyText 的版本，靠这个函数替换而不会出现两条重复结果。
 */
export function mergeSearchEntries(...groups: readonly SearchEntry[][]): SearchEntry[] {
  const merged = new Map<string, SearchEntry>();
  for (const group of groups) {
    for (const entry of group) merged.set(entry.id, entry);
  }
  return [...merged.values()];
}

/** 判断 term 是否全由 ASCII 字母组成（即可能是拼音输入） */
const isLatin = (s: string) => /^[a-z]+$/.test(s);
const hasCjk = (s: string) => /[\u3400-\u9fff]/.test(s);
const CJK_OR_WORD = /[^\p{L}\p{N}+#._-]+/u;

function normalizeSearchText(value: string): string {
  return value
    .normalize('NFKC')
    // café / Zürich / résumé 这类带重音的输入与无重音写法视为同一个词。
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .trim();
}

/** 查询分词：中文保持连续，英文按空格/标点拆开；C++、C# 等保留。 */
const QUERY_STOP_WORDS = new Set([
  'a', 'an', 'and', 'at', 'by', 'for', 'in', 'of', 'on', 'the', 'to', 'with',
  '的', '了', '和', '与', '及',
]);

export function tokenizeSearchQuery(query: string): string[] {
  const terms = normalizeSearchText(query)
    .split(CJK_OR_WORD)
    .map(term => term.replace(/^[._-]+|[._-]+$/g, ''))
    .filter(Boolean);
  // 多词查询里去掉虚词，master of finance / 香港大学 的 金融 都能落到实体词。
  return terms.length > 1 ? terms.filter(term => !QUERY_STOP_WORDS.has(term)) : terms;
}

const compact = (value: string) => value.replace(/\s+/g, '');

/** 常见中英切换与缩写。查询词会展开成同义词组，任一命中即可。 */
const SEARCH_SYNONYMS: Record<string, readonly string[]> = {
  ai: ['人工智能', '机器学习', 'artificial intelligence', 'machine learning', 'ml'],
  人工智能: ['ai', 'artificial intelligence', '机器学习'],
  机器学习: ['machine learning', 'ml', 'ai', '人工智能'],
  硕士: ['研究生', 'master', 'masters', 'postgraduate'],
  研究生: ['硕士', 'master', 'masters', 'postgraduate'],
  博士: ['phd', 'doctorate', 'doctoral', '博士研究生'],
  phd: ['博士', 'doctorate', 'doctoral'],
  实习: ['internship', 'intern', 'internships'],
  internship: ['实习', 'intern'],
  竞赛: ['比赛', 'competition', 'contest', 'competitions'],
  competition: ['竞赛', '比赛', 'contest'],
  开源: ['open source', 'github', 'oss'],
  香港: ['hong kong', 'hku', 'cuhk', 'hkust', 'polyu', 'cityu'],
  港大: ['香港大学', 'hku'], 中大: ['香港中文大学', 'cuhk'], 科大: ['香港科技大学', 'hkust'],
  城大: ['香港城市大学', 'cityu'], 理大: ['香港理工大学', 'polyu'], 澳大: ['澳门大学'],
  国大: ['新加坡国立大学', 'nus'], 南洋理工: ['南洋理工大学', 'ntu'],
  hku: ['香港大学', '港大'], cuhk: ['香港中文大学', '中大'], hkust: ['香港科技大学', '科大'],
  cityu: ['香港城市大学', '城大'], polyu: ['香港理工大学', '理大'], nus: ['新加坡国立大学', '国大'],

  hongkong: ['香港', 'hong kong'],
  英国: ['uk', 'united kingdom', 'britain'],
  uk: ['英国', 'united kingdom'],
  雅思: ['ielts'],
  ielts: ['雅思'],
  专八: ['tem8', 'tem-8', '英语专业八级'],
  tem8: ['专八', 'tem-8'],
  辩论: ['debate', '辩论稿'],
  debate: ['辩论', '辩论稿'],
  简历: ['cv', 'resume'],
  截止: ['deadline', 'ddl', 'due'],
  deadline: ['截止', 'ddl'],
  奖学金: ['scholarship', 'funding', 'funded'],
  机会: ['opportunity', 'opportunities'],
  opportunity: ['机会', 'opportunities'],
};

/** 高频学科/方向的拼音反查，避免 shuxue 被「艺术学」这种跨词拼音抢走。 */
const PINYIN_ALIASES: Record<string, string> = {
  shuxue: '数学', jisuanji: '计算机', jinrong: '金融', jingjixue: '经济学',
  shujukexue: '数据科学', rengongzhineng: '人工智能', tongjixue: '统计学',
  wulixue: '物理学', huaxue: '化学', shengwuxue: '生物学', jiaoyuxue: '教育学',
  chuanmei: '传媒', falv: '法律', xinlixue: '心理学', jianzhuxue: '建筑学',
  yishu: '艺术', yingyu: '英语', fanyi: '翻译', gongshang: '工商管理',
  gongcheng: '工程', yiyao: '医药', huanjing: '环境', cailiao: '材料',
  jixie: '机械', dianzi: '电子', tongxin: '通信', zidonghua: '自动化',
  xianggang: '香港', yingguo: '英国', xinjiapo: '新加坡', aozhou: '澳洲',
  shuoshi: '硕士', boshi: '博士', jingji: '经济', guanli: '管理',
};

function latinVariants(term: string): string[] {
  if (!isLatin(term)) return [];
  const out = new Set<string>();
  if (term.endsWith('ies') && term.length > 4) out.add(`${term.slice(0, -3)}y`);
  if (/(?:ses|xes|zes|ches|shes)$/.test(term)) out.add(term.slice(0, -2));
  if (term.endsWith('s') && !term.endsWith('ss')) out.add(term.slice(0, -1));
  if (term.endsWith('ing') && term.length > 5) out.add(term.slice(0, -3));
  if (term.endsWith('ed') && term.length > 4) out.add(term.slice(0, -2));
  return [...out].filter(Boolean);
}

/** 查询词展开：原词 + 同义词 + 英文单复数/词形变化。 */
function termVariants(term: string): string[] {
  const variants = new Set<string>([term]);
  for (const synonym of SEARCH_SYNONYMS[term] ?? []) variants.add(normalizeSearchText(synonym));
  if (PINYIN_ALIASES[term]) variants.add(PINYIN_ALIASES[term]);
  // 港大金融 / hku金融：把学校缩写展开成「香港大学 金融」，中文连写也能命中。
  for (const [abbr, synonyms] of Object.entries(SEARCH_SYNONYMS)) {
    if ((abbr.length >= 2 && /[\u3400-\u9fff]/.test(abbr) || abbr.length >= 3)
      && term.startsWith(abbr) && term.length > abbr.length) {
      const rest = term.slice(abbr.length);
      for (const synonym of synonyms) variants.add(`${normalizeSearchText(synonym)} ${rest}`);
    }
  }
  for (const variant of latinVariants(term)) variants.add(variant);
  return [...variants].filter(Boolean);
}

function keywordIncludes(haystack: string, term: string): boolean {
  if (!isLatin(term)) return haystack.includes(term);
  return new RegExp(latinSearchPatternSource(term), 'i').test(haystack);
}

function textIncludes(text: string, term: string): boolean {
  if (!isLatin(term)) return text.includes(term);
  return keywordIncludes(text, term);
}

function textStartsWith(text: string, term: string): boolean {
  return text.startsWith(term) && (!isLatin(term) || textIncludes(text, term));
}

/**
 * 正文里的英文按词首匹配，而不是任意子串。
 *
 * 否则搜 `scope` 会命中每一篇出现 `telescope` 的听力原文，把真正讲
 * API scope 的帮助文章挤到后面。允许词尾变化（scope → scopes / networking），
 * 但不允许词中间开始（telescope）。规则与 SQL 共用 search-patterns.ts。
 */
function bodyIncludes(text: string, term: string): boolean {
  if (!isLatin(term)) return text.includes(term);
  return new RegExp(latinSearchPatternSource(term), 'i').test(text);
}

function scoreVariant(entry: SearchEntry, term: string): number {
  const title = normalizeSearchText(entry.title);
  if (textStartsWith(title, term)) return 150;
  if (textIncludes(title, term)) return 95;
  if (hasCjk(term) && compact(title).includes(compact(term))) return 88;

  if (isLatin(term)) {
    if (entry.initials.startsWith(term)) return 105;
    if (term.length >= 3 && entry.initials.includes(term)) return 68;
    if (term.length >= 3 && entry.fullPinyin.startsWith(term)) return 72;
    if (term.length >= 3 && entry.fullPinyin.includes(term)) return 48;
  }

  if (entry.subtitle) {
    const subtitle = normalizeSearchText(entry.subtitle);
    if (textIncludes(subtitle, term)) return 52;
    if (hasCjk(term) && compact(subtitle).includes(compact(term))) return 48;
    if (isLatin(term)) {
      if (term.length >= 3 && entry.subtitleInitials?.includes(term)) return 42;
      if (term.length >= 3 && entry.subtitleFullPinyin?.includes(term)) return 34;
    }
  }

  if (keywordIncludes(entry.keywords, term)) return 30;
  if (hasCjk(term) && compact(entry.keywords).includes(compact(term))) return 28;

  // 正文按完整词命中，权重高于普通关键词：一篇文章真正讲到 query 时，
  // 不该被另一条只在关键词里偶然包含相同子串的结果压下去（scope/telescope）。
  // 单字查询不进正文：一篇文章里几乎必然出现“的/是/a”，否则会淹没精确结果。
  // bodyText 在服务端创建条目时已经归一化，查询时不再重复处理整篇正文。
  if (entry.bodyText && term.length >= 2) {
    if (bodyIncludes(entry.bodyText, term)) return 60;
    if (hasCjk(term) && compact(entry.bodyText).includes(compact(term))) return 58;
  }
  return 0;
}

/** 单条目对单词项打分：标题 > 拼音首字母 > 全拼 > 副标题 > 关键词 */
function scoreTerm(entry: SearchEntry, term: string): number {
  let best = 0;
  for (const variant of termVariants(term)) {
    best = Math.max(best, scoreVariant(entry, variant));
    if (best >= 150) break;
  }
  return best;
}

function freshnessBonus(entry: SearchEntry): number {
  if (!entry.date) return 0;
  const timestamp = Date.parse(entry.date);
  if (!Number.isFinite(timestamp)) return 0;
  const ageDays = (Date.now() - timestamp) / 86_400_000;
  if (ageDays < 0) return 18;
  return Math.max(0, 22 - ageDays * 0.08);
}

/** 内部搜索实现：对给定索引执行搜索，不依赖 locale 缓存 */
// ── 分组过滤前缀 ──────────────────────────────────────

export interface ParsedQuery {
  /** 去掉前缀后的实际搜索词 */
  query: string;
  /** 限定分组（null = 不限） */
  groupFilter: SearchGroup | null;
}

const FILTER_PREFIXES: Array<{ prefix: string; group: SearchGroup }> = [
  { prefix: 'blog:', group: '博客' },
  { prefix: 'music:', group: '音乐' },
  { prefix: '音乐:', group: '音乐' },
  { prefix: '曲谱:', group: '音乐' },
  { prefix: 'help:', group: '帮助' },
  { prefix: '产品:', group: '产品' },
  { prefix: 'page:', group: '页面' },
  { prefix: 'daily:', group: '每日一新' },
  { prefix: 'masters:', group: '硕士申请' },
  { prefix: '硕士:', group: '硕士申请' },
  { prefix: 'competition:', group: '竞赛规划' },
  { prefix: '竞赛:', group: '竞赛规划' },
  { prefix: 'opportunity:', group: '机会库' },
  { prefix: '机会:', group: '机会库' },
  { prefix: 'study:', group: '学习资料' },
  { prefix: '学习:', group: '学习资料' },
  { prefix: 'tv:', group: '影视' },
  { prefix: '影视:', group: '影视' },
];

/** 解析搜索输入中的分组过滤前缀 */
export function parseSearchQuery(input: string): ParsedQuery {
  const trimmed = input.trim();
  // @前缀 → 产品
  if (trimmed.startsWith('@')) {
    return { query: trimmed.slice(1).trim(), groupFilter: '产品' };
  }
  for (const { prefix, group } of FILTER_PREFIXES) {
    if (trimmed.toLowerCase().startsWith(prefix)) {
      return { query: trimmed.slice(prefix.length).trim(), groupFilter: group };
    }
  }
  return { query: trimmed, groupFilter: null };
}

interface SearchResult {
  entry: SearchEntry;
  /** 是否由模糊匹配兜底命中 */
  fuzzy: boolean;
}

function searchInIndex(
  index: SearchEntry[],
  query: string,
  limit: number,
  groupFilter: SearchGroup | null = null,
): SearchResult[] {
  const terms = tokenizeSearchQuery(query);
  if (terms.length === 0) return [];

  // 分组过滤
  const candidates = groupFilter ? index.filter(e => e.group === groupFilter) : index;
  if (candidates.length === 0) return [];

  const normalizedQuery = normalizeSearchText(query);
  const exact: SearchResult[] = candidates
    .map(entry => {
      const direct = entry.directQueries?.some(item => normalizeSearchText(item) === normalizedQuery);
      if (direct) return { entry, total: terms.length * 250 + 20 + freshnessBonus(entry) };
      let total = 0;
      for (const term of terms) {
        const s = scoreTerm(entry, term);
        if (s === 0) return null;
        total += s;
      }
      return { entry, total: total + freshnessBonus(entry) };
    })
    .filter((r): r is { entry: SearchEntry; total: number } => r !== null)
    .sort((a, b) => b.total - a.total || a.entry.title.length - b.entry.title.length)
    .slice(0, Math.max(0, limit))
    .map(r => ({ entry: r.entry, fuzzy: false }));

  // 模糊匹配兜底：精确结果不足 3 条时补几个；逐词匹配，支持标题中任意单词打错。
  if (exact.length < 3 && limit > exact.length) {
    const exactIds = new Set(exact.map(e => e.entry.id));
    const fuzzy = fuzzySearch(candidates, terms, limit - exact.length, exactIds);
    for (const f of fuzzy) exact.push({ entry: f, fuzzy: true });
  }

  return exact;
}

/**
 * 搜索：多词项须全部命中（AND），得分求和排序。
 * 中文靠子串匹配天然可用；拉丁字母自动匹配拼音首字母与全拼。
 */
export function searchEntries(query: string, locale: Locale, limit = 8): SearchEntry[] {
  const parsed = parseSearchQuery(query);
  const results = searchInIndex(getIndex(locale), parsed.query, limit, parsed.groupFilter);
  return results.map(r => r.entry);
}

/** 返回带模糊标记的搜索结果 */
export function searchEntriesWithMeta(query: string, locale: Locale, limit = 8): { results: SearchEntry[]; hasFuzzy: boolean } {
  return searchIndexEntries(query, getIndex(locale), limit);
}

/** 对任意合并索引执行搜索；API 用它在基础索引上叠加动态内容。 */
export function searchIndexEntries(
  query: string,
  index: SearchEntry[],
  limit = 30,
): { results: SearchEntry[]; hasFuzzy: boolean } {
  const parsed = parseSearchQuery(query);
  const results = searchInIndex(index, parsed.query, limit, parsed.groupFilter);
  return {
    results: results.map(r => r.entry),
    hasFuzzy: results.some(r => r.fuzzy),
  };
}

/**
 * 搜索（含博客文章）：服务端用，比 searchEntries 多索引了博客文章。
 * blogPosts 来自 getFeedPosts()，因异步读取数据库而不能进客户端同步索引。
 */
export function searchEntriesWithBlogPosts(
  query: string,
  locale: Locale,
  blogPosts: BlogPostSearchData[],
  limit = 8,
): SearchEntry[] {
  return searchEntriesWithBlogPostsMeta(query, locale, blogPosts, limit).results;
}

/** 搜索（含博客文章 + 模糊标记），供 API 端点使用 */
export function searchEntriesWithBlogPostsMeta(
  query: string,
  locale: Locale,
  blogPosts: BlogPostSearchData[],
  limit = 8,
): { results: SearchEntry[]; hasFuzzy: boolean } {
  const blogEntries = blogPostsToEntries(blogPosts);
  return searchIndexEntries(query, [...getIndex(locale), ...blogEntries], limit);
}


// ── 快速计算 ──────────────────────────────────────────

/** 快速计算结果，客户端即时求值不依赖 API */
export interface QuickMathResult {
  expression: string;
  result: string;
}

const MATH_SAFE = /^[\d\s+\-*/.%()^]*$/;
const MATH_HAS_NUMBER = /\d/;

export function tryQuickMath(query: string): QuickMathResult | null {
  const trimmed = query.trim();
  if (!MATH_HAS_NUMBER.test(trimmed) || !MATH_SAFE.test(trimmed)) return null;
  if (!/[+\-*/%^]/.test(trimmed.replace(/\s/g, ''))) return null;
  try {
    const expr = trimmed.replace(/\^/g, '**');
    const result = Function('"use strict"; return (' + expr + ')')();
    if (result === undefined || result === null || !Number.isFinite(result)) return null;
    return { expression: trimmed, result: String(Math.round(result * 1e10) / 1e10) };
  } catch {
    return null;
  }
}

// ── 模糊匹配 ──────────────────────────────────────────

/** Levenshtein 编辑距离 */
export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  let curr = new Array<number>(n + 1);
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      curr[j] = a[i - 1] === b[j - 1]
        ? prev[j - 1]
        : 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

function fuzzyDistanceFor(term: string): number {
  if (term.length >= 7) return 2;
  if (term.length >= 4) return 1;
  // 中文三字词允许一个字错位：計算機→计算机 这类繁简/形近输入只差一个码位。
  // 两字词不启用：火山→金山、考研→考试 这种一字之差在中文里常常是另一个实体。
  if (hasCjk(term) && term.length >= 3) return 1;
  return 0;
}

function camelWords(value: string): string[] {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(CJK_OR_WORD)
    .filter(Boolean);
}

function fuzzyFieldScore(value: string, term: string): number {
  if (!value) return 0;
  const maxDistance = fuzzyDistanceFor(term);
  if (maxDistance === 0) return 0;
  const fields = new Set([...value.toLowerCase().split(CJK_OR_WORD), ...camelWords(value)]);
  let best = 0;
  for (const field of fields) {
    if (Math.abs(field.length - term.length) > maxDistance) continue;
    const distance = levenshtein(term, field);
    if (distance <= maxDistance) best = Math.max(best, 12 - distance * 3);
  }
  return best;
}

/**
 * 中文长标题的模糊兜底。
 *
 * 上面的 fuzzyFieldScore 把连续中文当成一个整字段："硕士申请日历" 与
 * "硕土申请" 长度差 2，直接被长度阈值挡掉。中文标题没有空格，整字段比较
 * 等于永远只对长度相同的标题生效。这里按查询词长度在标题/副标题上滑动，
 * 允许一次替换或增删，才能真的纠正常见错字与繁简差异。
 */
function cjkWindowScore(value: string, term: string): number {
  const maxDistance = fuzzyDistanceFor(term);
  if (maxDistance === 0 || !hasCjk(term) || !hasCjk(value)) return 0;
  const haystack = [...value.toLowerCase()];
  const needle = [...term];
  if (haystack.length < needle.length - maxDistance) return 0;

  let best = 0;
  for (let length = Math.max(1, needle.length - maxDistance); length <= needle.length + maxDistance; length++) {
    for (let start = 0; start + length <= haystack.length; start++) {
      const window = haystack.slice(start, start + length).join('');
      if (!hasCjk(window)) continue;
      const distance = levenshtein(term, window);
      if (distance <= maxDistance) best = Math.max(best, 14 - distance * 4);
    }
  }
  return best;
}

/** 有序子序列检查：用于拼写漏字母的模糊兜底（如 bchprld → bachprelude）。 */
function isOrderedSubsequence(needle: string, haystack: string): boolean {
  if (!needle || needle.length > haystack.length) return false;
  let i = 0;
  for (let j = 0; j < haystack.length && i < needle.length; j++) {
    if (needle[i] === haystack[j]) i++;
  }
  return i === needle.length;
}

/** 逐词模糊：标题/副标题/关键词里任意字段接近即可，多个查询词仍须全部命中。 */
function fuzzyEntryScore(entry: SearchEntry, terms: string[]): number {
  let total = 0;
  for (const term of terms) {
    let best = Math.max(
      fuzzyFieldScore(entry.title, term),
      cjkWindowScore(entry.title, term),
      fuzzyFieldScore(entry.subtitle ?? '', term) - 1,
      cjkWindowScore(entry.subtitle ?? '', term) - 1,
      fuzzyFieldScore(entry.keywords, term) - 2,
      Math.min(30, scoreTerm(entry, term)),
    );
    // 全拼整体或前缀打错（如 xianggangdaxu / beichuan）也给一次机会。
    if (isLatin(term) && term.length >= 5) {
      if (Math.abs(entry.fullPinyin.length - term.length) <= 2 && levenshtein(term, entry.fullPinyin) <= 1) {
        best = Math.max(best, 8);
      } else if (entry.fullPinyin.length >= term.length - 1 && levenshtein(term, entry.fullPinyin.slice(0, term.length)) <= 1) {
        best = Math.max(best, 7);
      }
      // 有序子序列兜底（漏打元音/字母，如 xislnd → xisland、interstlr → interstellar）。
      if (best <= 0) {
        const compactTitle = entry.title.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (compactTitle.length >= term.length && isOrderedSubsequence(term, compactTitle)) {
          best = Math.max(best, 6);
        } else if (entry.fullPinyin.length >= term.length && isOrderedSubsequence(term, entry.fullPinyin)) {
          best = Math.max(best, 5);
        } else {
          for (const token of entry.keywords.split(CJK_OR_WORD)) {
            // 精确子串已经过单词边界检查，避免漏字匹配再次接受 microscope 中的 scope。
            if (token.includes(term)) continue;
            if (token.length >= term.length && token.length <= term.length * 2 + 2 && isLatin(token) && isOrderedSubsequence(term, token)) {
              best = Math.max(best, 5);
              break;
            }
          }
        }
      }
    }
    if (best <= 0) return 0;
    total += best;
  }
  return total;
}

/** 在索引中用模糊匹配兜底，返回低优先级的备选结果 */
function fuzzySearch(
  index: SearchEntry[],
  terms: string[],
  limit: number,
  excludeIds: ReadonlySet<string>,
): SearchEntry[] {
  if (limit <= 0) return [];
  const scored = index
    .map(entry => {
      if (excludeIds.has(entry.id)) return null;
      const total = fuzzyEntryScore(entry, terms);
      if (total <= 0) return null;
      return { entry, total };
    })
    .filter((r): r is { entry: SearchEntry; total: number } => r !== null)
    .sort((a, b) => b.total - a.total || a.entry.title.length - b.entry.title.length)
    .slice(0, Math.min(8, limit));
  return scored.map(r => r.entry);
}

// ── 路径面包屑 ────────────────────────────────────────

const GROUP_BREADCRUMB: Record<SearchGroup, LocalizedText> = {
  '产品': { zh: '全部产品', en: 'All products' },
  '页面': { zh: '', en: '' },
  '帮助': { zh: '帮助中心', en: 'Help Center' },
  '博客': { zh: '博客', en: 'Blog' },
  '音乐': { zh: '音乐专区', en: 'Music' },
  '彩蛋': { zh: '店主的终端', en: 'Creator’s terminal' },
  '每日一新': { zh: '每日一新', en: 'Daily' },
  '硕士申请': { zh: '硕士申请', en: 'Master’s applications' },
  '竞赛规划': { zh: '竞赛规划', en: 'Competition planner' },
  '机会库': { zh: '机会库', en: 'Opportunities' },
  '学习资料': { zh: '学习资料', en: 'Study library' },
  '影视': { zh: 'Meteor TV', en: 'Meteor TV' },
};

const GROUP_ROOT: Record<SearchGroup, string> = {
  '产品': '/products',
  '页面': '/',
  '帮助': '/docs',
  '博客': '/blog',
  '音乐': '/music',
  '彩蛋': '/',
  '每日一新': '/daily',
  '硕士申请': '/masters',
  '竞赛规划': '/competitions',
  '机会库': '/pathfinder/opportunities',
  '学习资料': '/study',
  '影视': '/tv',
};

/** 获取条目的路径面包屑，用于显示"所属分类 > 条目名" */
export function getBreadcrumb(entry: SearchEntry, locale: Locale = 'zh'): { label: string; href: string } | null {
  const rootLabel = GROUP_BREADCRUMB[entry.group]?.[locale];
  if (rootLabel == null) return null;
  return { label: rootLabel, href: GROUP_ROOT[entry.group] };
}

// ── 高亮 ──────────────────────────────────────────────

export interface HighlightRange {
  start: number;
  end: number;
}

function mergeRanges(ranges: HighlightRange[]): HighlightRange[] {
  if (ranges.length <= 1) return ranges;
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const merged: HighlightRange[] = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const prev = merged[merged.length - 1];
    if (sorted[i].start <= prev.end) {
      prev.end = Math.max(prev.end, sorted[i].end);
    } else {
      merged.push({ ...sorted[i] });
    }
  }
  return merged;
}

export function getHighlightRanges(text: string, query: string): HighlightRange[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];


  const chars = Array.from(text);
  const textLower = chars.map(c => c.toLowerCase()).join('');
  const ranges: HighlightRange[] = [];

  for (const term of terms) {
    const directIdx = textLower.indexOf(term);
    if (directIdx >= 0) {
      ranges.push({ start: directIdx, end: directIdx + term.length });
      continue;
    }

    if (!isLatin(term)) continue;

    const charInitials = chars.map(ch => {
      const code = ch.codePointAt(0) || 0;
      if (code < 0x4E00 || code > 0x9FFF) return ch.toLowerCase();
      return (pinyin(ch, { pattern: 'first', toneType: 'none' }) || ch).toLowerCase().charAt(0);
    });
    const initIdx = charInitials.join('').indexOf(term);
    if (initIdx >= 0) {
      ranges.push({ start: initIdx, end: initIdx + term.length });
      continue;
    }

    const charPys = chars.map(ch => {
      const code = ch.codePointAt(0) || 0;
      if (code < 0x4E00 || code > 0x9FFF) return ch.toLowerCase();
      return (pinyin(ch, { toneType: 'none' }) || ch).toLowerCase();
    });
    const cum: number[] = [0];
    for (const py of charPys) cum.push(cum[cum.length - 1] + py.length);
    const pyIdx = charPys.join('').indexOf(term);
    if (pyIdx >= 0) {
      const pyEnd = pyIdx + term.length;
      let sc = 0;
      while (sc < chars.length && cum[sc + 1] <= pyIdx) sc++;
      let ec = sc + 1;
      while (ec < chars.length && cum[ec] < pyEnd) ec++;
      ranges.push({ start: sc, end: ec });
      continue;
    }
  }

  return mergeRanges(ranges);
}
