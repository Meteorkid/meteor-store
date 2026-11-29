import type { TvFilmLicense } from '@/data/tv-films';

export const tvText = {
  zh: {
    eyebrow: 'METEOR TV · 私人放映室',
    title: 'Meteor TV',
    lede: '公版电影，一块只属于自己的屏幕。没有片头广告，没有会员弹窗，也没有需要跳过的推荐流。',
    adminBadge: '仅限私用',
    sourceBadge: 'Internet Archive 片源',
    featuredEyebrow: '今晚放映',
    featuredLabel: '精选',
    play: '播放',
    resume: '继续观看',
    details: '详情',
    close: '关闭',
    searchPlaceholder: '搜索片名、导演、演员或类型',
    searchLabel: '搜索影片',
    all: '全部',
    continueTitle: '继续观看',
    continueEmpty: '还没有观看记录。挑一部，放映室会记住你停下的位置。',
    recentTitle: '最近播放',
    recentClear: '清除记录',
    recentCleared: '已清除',
    finishedLabel: '已看完',
    navWatch: '观看',
    navRecent: '最近播放',
    navLibrary: '片库',
    navSearch: '搜索',
    navAria: '电视导航',
    picksTitle: '为你精选',
    picksBlurb: '从公版档案里挑出的十四部电影。每一部都能直接播放。',
    resultsTitle: '搜索结果',
    resultsEmpty: '没有找到匹配的影片。试试片名、导演或“黑色电影”。',
    collectionTitle: '按类型浏览',
    collectionEmpty: '这一类还没有影片。',
    filmCount: (count: number) => `${count} 部影片`,
    runtime: (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return hours > 0 ? `${hours} 小时 ${mins} 分` : `${mins} 分钟`;
    },
    director: '导演',
    cast: '主演',
    year: '年份',
    runtimeLabel: '片长',
    synopsis: '简介',
    rights: '片源说明',
    rightsNote: '片源来自 Internet Archive。标记为「公版」的条目按美国版权状态保守判断；「权利状态待核」表示来源页没有明确许可，仅供私人放映，不对外分发。本项目不转载商业片源。',
    licenseLabel: (license: TvFilmLicense) => {
      if (license === 'public-domain') return '公版';
      if (license === 'no-known-copyright') return '权利状态待核';
      return license.toUpperCase();
    },
    openSource: '打开来源页',
    source: '来源',
    progress: '看到',
    playError: '片源暂时无法播放。可以直接打开 Internet Archive 的来源页重试。',
    playerHint: '按 Esc 关闭播放器',
    backToTop: '回到顶部',
    adminOnlyNote: '私人放映室 · 仅限授权账号。不进入公开导航、搜索和 sitemap。',
  },
  en: {
    eyebrow: 'METEOR TV · PRIVATE SCREENING ROOM',
    title: 'Meteor TV',
    lede: 'Public-domain cinema on a screen that belongs only to you. No opening ads, no membership prompts, no recommendation feed to skip.',
    adminBadge: 'Private TV',
    sourceBadge: 'Internet Archive sources',
    featuredEyebrow: 'Tonight’s feature',
    featuredLabel: 'Featured',
    play: 'Play',
    resume: 'Resume',
    details: 'Details',
    close: 'Close',
    searchPlaceholder: 'Search title, director, cast or genre',
    searchLabel: 'Search films',
    all: 'All',
    continueTitle: 'Continue watching',
    continueEmpty: 'Nothing watched yet. Pick a film; the screening room will remember where you stopped.',
    recentTitle: 'Recently played',
    recentClear: 'Clear history',
    recentCleared: 'Cleared',
    finishedLabel: 'Finished',
    navWatch: 'Watch',
    navRecent: 'Recently played',
    navLibrary: 'Library',
    navSearch: 'Search',
    navAria: 'TV navigation',
    picksTitle: 'Curated for you',
    picksBlurb: 'Fourteen films selected from the public-domain archive. Every one plays directly.',
    resultsTitle: 'Search results',
    resultsEmpty: 'No match. Try a title, a director or “film noir”.',
    collectionTitle: 'Browse by collection',
    collectionEmpty: 'Nothing in this collection yet.',
    filmCount: (count: number) => `${count} films`,
    runtime: (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    },
    director: 'Director',
    cast: 'Cast',
    year: 'Year',
    runtimeLabel: 'Runtime',
    synopsis: 'Synopsis',
    rights: 'Source & rights',
    rightsNote: 'Streamed from the Internet Archive. “Public domain” is a conservative US-status call; “rights status to verify” means the item page has no explicit license, so it stays private and is not redistributed. This project does not mirror commercial films.',
    licenseLabel: (license: TvFilmLicense) => {
      if (license === 'public-domain') return 'Public domain';
      if (license === 'no-known-copyright') return 'Rights status to verify';
      return license.toUpperCase();
    },
    openSource: 'Open source page',
    source: 'Source',
    progress: 'Watched',
    playError: 'This source is temporarily unavailable. Open the Internet Archive item page and try again.',
    playerHint: 'Press Esc to close the player',
    backToTop: 'Back to top',
    adminOnlyNote: 'Private screening room · authorised accounts only. Excluded from public navigation, search and the sitemap.',
  },
} as const;

export type TvCopy = (typeof tvText)['zh'];
