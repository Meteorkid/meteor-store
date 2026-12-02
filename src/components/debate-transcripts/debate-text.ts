/**
 * 辩论双语文稿的界面文案。
 *
 * 和雅思写作对照一样，页面公开可读，所以措辞要对陌生访客说清楚：
 * 这不是新闻摘要，也不是翻译练习，而是「按现场视频逐段转写 + 逐段英译」。
 */

export type DebateLocale = 'zh' | 'en';

export const debateText = {
  zh: {
    metaTitle: '辩论双语文稿 · 华语辩手完整发言',
    metaDescription:
      '收录詹青云、席瑞、熊浩、庞颖、黄执中、肖骁的辩论结辩、决赛发言与完整单段发言，按现场视频逐句校订并逐段译成英文，附译注、重点表达与学习提示。',
    eyebrow: 'BILINGUAL DEBATE TRANSCRIPTS',
    title: '辩论双语文稿',
    description:
      '收录詹青云、席瑞、熊浩、庞颖、黄执中、肖骁的辩论结辩、决赛发言与完整单段发言，按现场视频逐句校订，再逐段译成英文。删去口头填充与重复，保留论证原意与语气；中文以画面字幕校对，英文以意译为主，典故与译法另附说明。',
    library: '文稿库',
    libraryCount: (count: number) => `${count} 篇 · 按年份升序`,
    collectionNote: '按辩手收录 2014–2026 完整发言，覆盖华语辩论世界杯、华语辩坛老友赛、国际华语辩论邀请赛与《奇葩说》；可按辩手、年份筛选，也可搜索标题、辩题与赛事。',
    filterSpeaker: '辩手',
    allSpeakers: '全部辩手',
    filterYear: '年份',
    allYears: '全部',
    searchLabel: '搜索文稿',
    searchPlaceholder: '搜索标题、辩题或赛事',
    searchCount: (shown: number, total: number) => `找到 ${total} 篇，已展示 ${shown} 篇`,
    empty: '这个筛选下还没有文稿，换一个条件看看。',
    emptyLibrary: '文稿库暂时为空。',
    open: '开始阅读',
    openHint: '中文原声 + 英文对照',
    segments: (count: number) => `${count} 段`,
    minutes: (duration: string) => `发言 ${duration}`,
    backToLibrary: '← 返回文稿库',
    infoEvent: '场合',
    infoTopic: '辩题',
    infoSide: '立场',
    infoSpeaker: '辩手',
    infoTeam: '队伍',
    infoDuration: '发言时长',
    infoVideo: '视频',
    transcriptTitle: '转写说明',
    transcriptNote:
      '中文据现场音轨逐段识别，再对照硬字幕与公开记录校订；无字幕处按上下文校订，听不清的虚词从略，不补写新观点。英文按段翻译，保留停顿与语气。时间码只标段首，方便回看。',
    readingMode: '阅读模式',
    modeBilingual: '中英对照',
    modeZh: '仅中文',
    modeEn: '仅 English',
    timeLabel: '时间码',
    jumpToVideo: '在视频中打开这一秒',
    lookupHint: '点选英文段落中的任意单词，查看它在当前语境里的中文释义；登录后可加入生词本。',
    lookupWordLabel: '查词',
    notesTitle: '译注',
    keyPhrasesTitle: '重点表达',
    takeawaysTitle: '可以带走的写法',
    quotesEyebrow: 'LINES WORTH KEEPING',
    quotesTitle: '金句赏析',
    quotesIntro: '从现场发言里摘出几句，看看它们为什么能被记住。',
    quotesCount: (count: number) => `${count} 句`,
    prev: '上一篇',
    next: '下一篇',
    relatedTitle: '按年份继续读',
    copyright:
      '文本据公开视频校订整理，仅供学习与研究；著作权归原作者及赛事主办方所有。',
  },
  en: {
    metaTitle: 'Bilingual Debate Transcripts · Complete Speeches by Chinese Debaters',
    metaDescription:
      'Complete closing and final-round speeches by Zhan Qingyun, Xi Rui, Xiong Hao, Pang Ying, Huang Zhizhong and Xiao Xiao, edited from the recordings and translated paragraph by paragraph into English, with notes on allusions, key phrases and rhetorical moves.',
    eyebrow: 'BILINGUAL DEBATE TRANSCRIPTS',
    title: 'Bilingual Debate Transcripts',
    description:
      'Complete closing and final-round speeches by Zhan Qingyun, Xi Rui, Xiong Hao, Pang Ying, Huang Zhizhong and Xiao Xiao, edited from the recordings and translated paragraph by paragraph into English. Verbal fillers and repetitions are removed; the argument and tone are kept. The Chinese is checked against the broadcast subtitles; the English translates for sense, with notes on allusions and phrasing.',
    library: 'Library',
    libraryCount: (count: number) => `${count} speeches · chronological`,
    collectionNote: 'Complete speeches from 2014 to 2026, organized by speaker and drawn from the Chinese Debate World Cup, the Chinese Debate Friends Tournament, the International Chinese Debate Invitational and I Can I BB. Filter by speaker or year, or search by title, motion and tournament.',
    filterSpeaker: 'Speaker',
    allSpeakers: 'All speakers',
    filterYear: 'Year',
    allYears: 'All',
    searchLabel: 'Search transcripts',
    searchPlaceholder: 'Search title, motion or tournament',
    searchCount: (shown: number, total: number) => `${total} found, showing ${shown}`,
    empty: 'No transcript matches this filter. Try another one.',
    emptyLibrary: 'The library is empty for now.',
    open: 'Read',
    openHint: 'Chinese original + English translation',
    segments: (count: number) => `${count} sections`,
    minutes: (duration: string) => `Speech ${duration}`,
    backToLibrary: '← Back to the library',
    infoEvent: 'Occasion',
    infoTopic: 'Motion',
    infoSide: 'Side',
    infoSpeaker: 'Speaker',
    infoTeam: 'Team',
    infoDuration: 'Speech length',
    infoVideo: 'Video',
    transcriptTitle: 'How this transcript was made',
    transcriptNote:
      'The Chinese is transcribed from the recording and checked against the subtitles and public records; where there are no subtitles, wording is checked against context, and inaudible filler is omitted rather than invented. The English is translated paragraph by paragraph, keeping the pauses and tone. Timecodes mark the start of each section.',
    readingMode: 'Reading mode',
    modeBilingual: 'Bilingual',
    modeZh: 'Chinese only',
    modeEn: 'English only',
    timeLabel: 'Timecode',
    jumpToVideo: 'Open this moment in the video',
    lookupHint: 'Select any word in the English text to see its meaning in context; sign in to save it to your vocabulary.',
    lookupWordLabel: 'Look up',
    notesTitle: 'Translation notes',
    keyPhrasesTitle: 'Key phrases',
    takeawaysTitle: 'What to take away',
    quotesEyebrow: 'LINES WORTH KEEPING',
    quotesTitle: 'Lines Worth Keeping',
    quotesIntro: 'A few lines from the speech, and what makes them stay.',
    quotesCount: (count: number) => `${count} lines`,
    prev: 'Previous',
    next: 'Next',
    relatedTitle: 'Continue by year',
    copyright:
      'Edited from publicly available video for study and research. Copyright remains with the speaker and the tournament organizers.',
  },
} as const;

export function debateCopy(locale: string) {
  return debateText[locale === 'en' ? 'en' : 'zh'];
}
