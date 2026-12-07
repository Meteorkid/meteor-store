// Spotlight 搜索的扩展内容索引。
//
// 只允许服务端引用：这里会把数据库里的日刊、硕士轮次、机会库和静态的竞赛、
// 辩论、雅思内容折算成 SearchEntry。客户端面板只拿搜索结果，不打包这些数据。

import { and, desc, eq, gte, lte } from 'drizzle-orm';
import { unstable_cache } from 'next/cache';
import { competitionCalendarYears, nationalCompetitions } from '@/data/national-competitions';
import { curatedIeltsPairs } from '@/data/ielts';
import { listeningLessons, listeningTests } from '@/data/ielts-listening';
import { tem8Papers } from '@/data/tem8';
import { localizeHelpArticles } from '@/data/help-articles';
import { getHelpArticle } from '@/data/help';
import { mastersCatalogue } from '@/data/masters-catalogue';
import { mastersRegions } from '@/lib/masters/types';
import { listDebateTranscripts } from '@/lib/debate-transcripts/catalog';
import { listCatalogItems } from '@/lib/pathfinder/catalog';
import { db } from '@/lib/db';
import { dailyEditions } from '@/lib/db/schema';
import { dailyChannels, dailyDate, shiftDailyDate, type DailyContent } from '@/lib/daily/types';
import type { Locale } from '@/i18n/routing';
import { createSearchEntry, type SearchEntry } from './search-index';
import { SPOTLIGHT_CONTENT_CACHE_TAG } from './search-cache';

const MAX_KEYWORDS = 1600;

function keywords(parts: Array<string | null | undefined>): string {
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim().slice(0, MAX_KEYWORDS).toLowerCase();
}

const REGION_LABEL = Object.fromEntries(mastersRegions.map(region => [region.id, region]));
const OPPORTUNITY_TYPE_LABELS: Record<string, string> = {
  'open-source': '开源 项目 open source repository',
  competition: '竞赛 比赛 competition contest',
  internship: '实习 应届 招聘 internship graduate role',
  'ai-update': 'AI 资讯 更新 ai update release',
};

/** 学校英文名里不一定出现缩写，搜索 hku / cuhk / nus 时要能落到项目上。 */
const UNIVERSITY_ALIASES: Array<[RegExp, string]> = [
  [/Hong Kong University of Science/i, 'HKUST 科大'],
  [/University of Hong Kong/i, 'HKU 港大'],
  [/Chinese University of Hong Kong/i, 'CUHK 中大'],
  [/City University of Hong Kong/i, 'CityU 城大'],
  [/Hong Kong Polytechnic/i, 'PolyU 理大'],
  [/Hong Kong Baptist/i, 'HKBU'],
  [/Lingnan University/i, 'Lingnan'],
  [/Education University of Hong Kong/i, 'EdUHK'],
  [/National University of Singapore/i, 'NUS 国大'],
  [/Nanyang Technological/i, 'NTU'],
  [/Singapore Management/i, 'SMU'],
  [/University College London/i, 'UCL'],
  [/Imperial College/i, 'Imperial'],
  [/London School of Economics/i, 'LSE'],
  [/King(?:’|')s College/i, 'KCL'],
  [/University of Edinburgh/i, 'Edinburgh'],
  [/University of Manchester/i, 'Manchester'],
  [/University of Melbourne/i, 'Melbourne'],
  [/University of Sydney/i, 'Sydney'],
  [/UNSW/i, 'UNSW'],
];

function universityAliases(name: string): string[] {
  return UNIVERSITY_ALIASES.filter(([pattern]) => pattern.test(name)).map(([, alias]) => alias);
}


/** 不读数据库也能构建的部分：竞赛、硕士目录、辩论稿、雅思对照。 */
export function buildStaticSearchContentEntries(locale: Locale): SearchEntry[] {
  const entries: SearchEntry[] = [];
  const currentCompetitionYear = competitionCalendarYears[0];

  for (const competition of nationalCompetitions) {
    entries.push(createSearchEntry(competition.name, {
      id: `competition-${competition.id}`,
      title: competition.name,
      subtitle: `${competition.organizer} · ${competition.field}`,
      group: '竞赛规划',
      href: `/competitions?year=${currentCompetitionYear}&q=${encodeURIComponent(competition.name.slice(0, 80))}`,
      keywords: keywords([
        competition.name, competition.organizer, competition.field,
        ...competition.schedules.flatMap(schedule => [String(schedule.year), schedule.startLabel, schedule.endLabel]),
        '竞赛 比赛 国家级 国A 国B competition contest planner',
      ]),
    }));
  }

  for (const programme of mastersCatalogue) {
    const region = REGION_LABEL[programme.region];
    const title = locale === 'zh'
      ? `${programme.university} ${programme.programmeZh}`
      : `${programme.universityEn} ${programme.programme}`;
    entries.push(createSearchEntry(title, {
      id: `masters-${programme.key}`,
      title,
      subtitle: locale === 'zh'
        ? `${programme.programme} · ${programme.subject}`
        : `${programme.programmeZh} · ${programme.subject}`,
      group: '硕士申请',
      href: `/masters?year=${programme.intakeYear}&scope=all&q=${encodeURIComponent(title)}`,
      keywords: keywords([
        programme.university, programme.universityEn, programme.programme, programme.programmeZh,
        programme.subject, programme.studyMode, programme.intakeLabel,
        ...universityAliases(programme.universityEn),
        region?.zh, region?.en, programme.region,
        '硕士 研究生 申请 入学 截止 项目 奖学金 master masters postgraduate admissions deadline scholarship funding',
      ]),
      date: programme.verifiedOn,
    }));
  }

  for (const transcript of listDebateTranscripts()) {
    entries.push(createSearchEntry(transcript.title[locale], {
      id: `debate-${transcript.slug}`,
      title: transcript.title[locale],
      subtitle: `${transcript.topic[locale]} · ${transcript.speaker[locale]}`,
      group: '学习资料',
      href: `/study/debate/${transcript.slug}`,
      keywords: keywords([
        transcript.title.zh, transcript.title.en, transcript.topic.zh, transcript.topic.en,
        transcript.event.zh, transcript.event.en, transcript.speaker.zh, transcript.speaker.en,
        transcript.team?.zh, transcript.team?.en, ...transcript.tags, String(transcript.year),
        '辩论 文稿 中英对照 debate transcript',
      ]),
      date: transcript.date ?? `${transcript.year}-01-01`,
    }));
  }

  for (const pair of curatedIeltsPairs) {
    const title = pair.content.title[locale];
    entries.push(createSearchEntry(title, {
      id: `ielts-${pair.slug}`,
      title,
      subtitle: pair.content.prompt[locale].slice(0, 180),
      group: '学习资料',
      href: `/study/ielts/${pair.slug}`,
      keywords: keywords([
        title, pair.content.prompt.zh, pair.content.prompt.en,
        pair.topic, pair.category, pair.task, `band ${pair.content.bandLow}-${pair.content.bandHigh}`,
        '雅思 写作 作文 范文 对照 IELTS writing essay',
      ]),
    }));
  }

  // 听力题库按 Part 建条目：一套题 4 个 Part，标题/摘要/词汇都能被搜到，
  // 搜「健身房」「火山」「租房」这类场景词时直接落到具体练习，而不是只落到题库首页。
  const testBySlug = new Map(listeningTests.map(test => [test.slug, test]));
  for (const lesson of listeningLessons) {
    if (lesson.status !== 'published') continue;
    const testSlug = lesson.slug.replace(/-part-\d+$/, '');
    const test = testBySlug.get(testSlug);
    const testTitle = test?.title[locale] ?? (locale === 'zh' ? '雅思听力' : 'IELTS Listening');
    const title = `${testTitle} · ${lesson.title[locale]}`;
    entries.push(createSearchEntry(title, {
      id: `ielts-listening-${lesson.slug}`,
      title,
      subtitle: lesson.summary[locale].slice(0, 180),
      group: '学习资料',
      href: `/study/ielts/listening/${lesson.slug}`,
      keywords: keywords([
        title, lesson.title.zh, lesson.title.en, lesson.summary.zh, lesson.summary.en,
        testTitle, lesson.accent?.zh, lesson.accent?.en,
        `part ${lesson.part} 第${lesson.part}部分`,
        ...lesson.vocabulary.flatMap(item => [item.term, item.meaning.zh, item.meaning.en]),
        ...lesson.expressions.flatMap(item => [item.phrase, item.meaning.zh, item.meaning.en]),
        '雅思 听力 题库 原文 精听 点词 IELTS listening transcript dictation',
      ]),
    }));
  }

  // 专八整卷随代码上线，但目前只有导航页的一条入口；把卷子本身也索引进去，
  // 搜「TEM8 模拟卷」「专八 改错」时不至于只剩一个空泛的栏目名。
  for (const paper of tem8Papers) {
    entries.push(createSearchEntry(paper.title[locale], {
      id: `tem8-${paper.slug}`,
      title: paper.title[locale],
      subtitle: paper.subtitle[locale],
      group: '学习资料',
      href: '/study/tem8',
      keywords: keywords([
        paper.code, paper.title.zh, paper.title.en, paper.subtitle.zh, paper.subtitle.en,
        paper.description.zh, paper.description.en,
        '专八 英语专业八级 TEM8 TEM-8 整卷 模拟卷 听力 阅读 改错 翻译 写作 full paper mock exam',
      ]),
      date: `${paper.year}-01-01`,
    }));
  }

  // 帮助中心正文是本地 Markdown，服务端可读；用同 id 覆盖客户端索引里的
  // 标题/摘要版本，让「令牌 scope」「Gatekeeper」这类只出现在正文里的词也能搜到。
  for (const article of localizeHelpArticles(locale)) {
    let full: ReturnType<typeof getHelpArticle>;
    try {
      full = getHelpArticle(locale, article.slug);
    } catch {
      // 单篇正文损坏时帮助页自己会报错，搜索只跳过这一篇，不拖垮其它结果。
      continue;
    }
    if (!full) continue;
    entries.push(createSearchEntry(article.title, {
      id: `help-article-${article.slug}`,
      title: article.title,
      subtitle: article.excerpt,
      group: '帮助',
      href: `/docs/${article.slug}`,
      keywords: keywords([article.title, article.excerpt, ...article.keywords]),
      bodyText: full.content,
    }));
  }

  return entries;
}

function dailyContentKeywords(content: DailyContent | null): string {
  if (!content) return '';
  if ('items' in content) {
    return content.items.flatMap(item => [
      item.title, item.summary, item.organization, item.category, item.sourceName,
      item.location, item.roleType, item.remoteStatus,
    ]).filter(Boolean).join(' ');
  }
  if ('vocabulary' in content) {
    return [
      'passage' in content ? content.passage : '',
      'passageTranslation' in content ? content.passageTranslation : '',
      ...content.vocabulary.flatMap(item => [item.term, item.meaning]),
    ].join(' ');
  }
  return '';
}

function dailyEntryTitle(row: { title: string; content: DailyContent | null }): string {
  if (row.content && 'items' in row.content && row.content.items[0]?.title) {
    return row.content.items[0].title;
  }
  return row.title;
}

/** 最近 30 天的公开日刊；日刊历史本身也只保留 30 天。 */
async function loadDailyEntries(locale: Locale): Promise<SearchEntry[]> {
  const today = dailyDate();
  const cutoff = shiftDailyDate(today, -29);
  const rows = await db.select({
    id: dailyEditions.id,
    date: dailyEditions.date,
    channel: dailyEditions.channel,
    title: dailyEditions.title,
    summary: dailyEditions.summary,
    content: dailyEditions.content,
  }).from(dailyEditions).where(and(
    eq(dailyEditions.status, 'published'),
    gte(dailyEditions.date, cutoff),
    lte(dailyEditions.date, today),
  )).orderBy(desc(dailyEditions.date)).limit(400);

  return rows.map(row => {
    const channel = dailyChannels.find(item => item.id === row.channel);
    const title = dailyEntryTitle(row);
    return createSearchEntry(title, {
      id: `daily-${row.id}`,
      title,
      subtitle: row.summary,
      group: '每日一新',
      href: `/daily?date=${row.date}#${row.channel}`,
      keywords: keywords([
        title, row.title, row.summary, channel?.zh, channel?.en, channel?.descriptionZh,
        channel?.descriptionEn, dailyContentKeywords(row.content),
        '日刊 日报 每日一新 daily digest',
      ]),
      date: row.date,
    });
  });
}

/** 机会库条目；链接直接带 q，点开就是过滤后的列表。 */
async function loadOpportunityEntries(locale: Locale): Promise<SearchEntry[]> {
  // ai-update 是发现页摘要，不进机会库列表；索引它会让搜索结果落到空列表。
  const items = (await listCatalogItems()).filter(item => item.itemType !== 'ai-update');
  return items.map(item => {
    const title = item.title[locale];
    return createSearchEntry(title, {
      id: `opportunity-${item.id}`,
      title,
      subtitle: `${item.organization[locale]} · ${item.summary[locale]}`.slice(0, 240),
      group: '机会库',
      href: `/pathfinder/opportunities?q=${encodeURIComponent(title.slice(0, 80))}`,
      keywords: keywords([
        item.title.zh, item.title.en, item.summary.zh, item.summary.en,
        item.organization.zh, item.organization.en, item.itemType, item.direction,
        ...item.directions, item.difficulty, item.device, item.remoteStatus,
        ...item.tags.topic, ...item.tags.skill, ...item.tags.career, ...item.tags.format,
        OPPORTUNITY_TYPE_LABELS[item.itemType], '机会 opportunity',
      ]),
      date: item.publishedAt ?? item.discoveredAt,
    });
  });
}

/** 扩展索引的真实构建函数；单个数据源失败不影响其他来源。 */
export async function buildSearchContentEntries(locale: Locale): Promise<SearchEntry[]> {
  const [daily, opportunities] = await Promise.allSettled([
    loadDailyEntries(locale),
    loadOpportunityEntries(locale),
  ]);
  if (daily.status === 'rejected') console.error('[spotlight] 日刊索引构建失败', daily.reason);
  if (opportunities.status === 'rejected') console.error('[spotlight] 机会库索引构建失败', opportunities.reason);
  return [
    ...buildStaticSearchContentEntries(locale),
    ...(daily.status === 'fulfilled' ? daily.value : []),
    ...(opportunities.status === 'fulfilled' ? opportunities.value : []),
  ];
}

const cachedContentIndex = unstable_cache(
  buildSearchContentEntries,
  ['spotlight-content-index-v1'],
  { revalidate: 900, tags: [SPOTLIGHT_CONTENT_CACHE_TAG] },
);

/** API 用：生产环境缓存 15 分钟；测试直接构建，避免依赖 Next 缓存上下文。 */
export function getSearchContentEntries(locale: Locale): Promise<SearchEntry[]> {
  if (process.env.NODE_ENV === 'test') return buildSearchContentEntries(locale);
  return cachedContentIndex(locale);
}
