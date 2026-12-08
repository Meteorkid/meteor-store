/**
 * 经典辩题「完整全场」的界面文案。
 *
 * 和单篇发言库分开：这里强调「一场完整比赛」，读者先看赛制与双方立场，
 * 再按 stage 读攻防，而不是从一段结辩中间进入。
 */

export type ClassicLocale = 'zh' | 'en';

export const classicText = {
  zh: {
    metaTitle: '经典辩题完整全场 · 中英双语辩论',
    metaDescription:
      '人性本善还是本恶、钱是不是万恶之源、美是客观还是主观、温饱是不是谈道德的必要条件：四道经典辩题，按立论、质询、自由辩论、结辩完整展开，正反双方逐回合中英对照。',
    eyebrow: 'CLASSIC MOTIONS · FULL DEBATES',
    title: '经典辩题完整全场',
    description:
      '四道经典辩题，正反双方从立论到结辩完整展开，中英逐回合对照。',
    count: (count: number) => `${count} 场完整比赛`,
    note: '题目取自经典赛事；辩词为按赛制重写的完整示范，不是赛事逐字记录，也不代表原参赛队观点。',
    shortNote: '经典赛制重写的完整示范 · 非赛事逐字记录',
    backToDebate: '← 返回辩论双语文稿',
    backToClassics: '← 返回经典全场',
    infoOrigin: '题源',
    infoMotion: '辩题',
    infoAff: '正方',
    infoNeg: '反方',
    infoFormat: '赛制',
    formatValue: '立论 3:00 · 质询 2:30 · 自由辩论 4:00 · 结辩 3:00',
    formatItems: ['立论 3:00', '质询 2:30', '自由辩论 4:00', '结辩 3:00'],
    readingMode: '阅读模式',
    modeBilingual: '中英对照',
    modeZh: '仅中文',
    modeEn: '仅 English',
    pairHint: '点带下划点的中文或英文词，只高亮它在另一侧真正对应的词；再点一次取消。没有下划点的词没有建立可靠对应，不强行连线。',
    stageNav: '赛程',
    stageCount: (count: number) => `${count} 个阶段`,
    clashesTitle: '三个交锋点',
    clashesIntro: '读完全场，再回看这三处，攻防的骨架会更清楚。',
    judgeTitle: '看这场，学什么',
    sourceTitle: '关于这份稿子',
    sourceLink: '查看题源',
    open: '读全场',
    enterClassics: '进入经典全场',
    minutes: (minutes: number) => `约 ${minutes} 分钟`,
    turnAff: '正方',
    turnNeg: '反方',
    turnHost: '主席',
    prev: '上一场',
    next: '下一场',
    relatedTitle: '继续读经典全场',
    copyright:
      '题目取自公开赛事资料；辩词为学习用途的完整示范重写，著作权归原赛事主办方及相关权利人所有。',
  },
  en: {
    metaTitle: 'Classic Motions, Full Debates · Bilingual',
    metaDescription:
      'Human nature, money as the root of evil, beauty as objective or subjective, and whether sufficiency is necessary for morality: four classic motions debated in full—openings, cross-examination, free debate and closings, with both sides in Chinese and English.',
    eyebrow: 'CLASSIC MOTIONS · FULL DEBATES',
    title: 'Classic Motions, Full Debates',
    description:
      'Four classic motions, argued in full from opening to closing, with both sides in Chinese and English.',
    count: (count: number) => `${count} complete debates`,
    note: 'The motions are drawn from classic tournaments. The speeches are complete demonstration rewrites for the classic format, not verbatim records, and do not represent the views of the original teams.',
    shortNote: 'A complete demonstration rewrite for the classic format, not a verbatim record',
    backToDebate: '← Back to the debate library',
    backToClassics: '← Back to classic debates',
    infoOrigin: 'Motion source',
    infoMotion: 'Motion',
    infoAff: 'Affirmative',
    infoNeg: 'Negative',
    infoFormat: 'Format',
    formatValue: 'Opening 3:00 · Cross-exam 2:30 · Free debate 4:00 · Closing 3:00',
    formatItems: ['Opening 3:00', 'Cross-exam 2:30', 'Free debate 4:00', 'Closing 3:00'],
    readingMode: 'Reading mode',
    modeBilingual: 'Bilingual',
    modeZh: 'Chinese only',
    modeEn: 'English only',
    pairHint: 'Click an underlined Chinese or English word to highlight only its verified counterpart on the other side; click again to clear. Words without an underline have no reliable word-level match.',
    stageNav: 'Running order',
    stageCount: (count: number) => `${count} stages`,
    clashesTitle: 'Three points of clash',
    clashesIntro: 'Read the whole debate, then come back to these three hinges.',
    judgeTitle: 'What to watch for',
    sourceTitle: 'About this script',
    sourceLink: 'View the motion source',
    open: 'Read the debate',
    enterClassics: 'Explore classic debates',
    minutes: (minutes: number) => `About ${minutes} min`,
    turnAff: 'Affirmative',
    turnNeg: 'Negative',
    turnHost: 'Host',
    prev: 'Previous debate',
    next: 'Next debate',
    relatedTitle: 'Keep reading',
    copyright:
      'Motions are drawn from publicly available tournament records. The speeches are complete demonstration rewrites for study; copyright remains with the original organizers and rights holders.',
  },
} as const;

export function classicCopy(locale: string) {
  return classicText[locale === 'en' ? 'en' : 'zh'];
}
