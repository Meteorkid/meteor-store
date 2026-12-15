// 仅用于有权限的影院页面和搜索。外部作品页不参与站内播放、推荐或观看进度。
const films: readonly [number, number, string, string, string, string?][] = [
  [1, 1997, '计时引爆摩天楼', 'The Time-Bombed Skyscraper', 'https://www.bilibili.com/bangumi/media/md28228964', '引爆摩天楼'],
  [2, 1998, '第十四个目标', 'The Fourteenth Target', 'https://www.bilibili.com/bangumi/media/md28228965', '第14个目标'],
  [3, 1999, '世纪末的魔术师', 'The Last Wizard of the Century', 'https://www.bilibili.com/bangumi/media/md28228943/'],
  [4, 2000, '瞳孔中的暗杀者', 'Captured in Her Eyes', 'https://www.bilibili.com/bangumi/play/ep325884'],
  [5, 2001, '通往天国的倒计时', 'Countdown to Heaven', 'https://www.bilibili.com/bangumi/media/md28228945/', '通向天国的倒计时'],
  [6, 2002, '贝克街的亡灵', 'The Phantom of Baker Street', 'https://www.bilibili.com/bangumi/play/ss5234'],
  [7, 2003, '迷宫的十字路口', 'Crossroad in the Ancient Capital', 'https://www.bilibili.com/bangumi/play/ss5156'],
  [8, 2004, '银翼的魔术师', 'Magician of the Silver Sky', 'https://www.bilibili.com/bangumi/media/md28228949/'],
  [9, 2005, '水平线上的阴谋', 'Strategy Above the Depths', 'https://www.bilibili.com/bangumi/media/md28228950/'],
  [10, 2006, '侦探们的镇魂歌', 'The Private Eyes’ Requiem', 'https://www.bilibili.com/bangumi/media/md28228951/'],
  [11, 2007, '绀碧之棺', 'Jolly Roger in the Deep Azure', 'https://www.bilibili.com/bangumi/media/md28228953/'],
  [12, 2008, '战栗的乐谱', 'Full Score of Fear', 'https://www.bilibili.com/bangumi/media/md28228954/'],
  [13, 2009, '漆黑的追踪者', 'The Raven Chaser', 'https://www.bilibili.com/bangumi/media/md28228955'],
  [14, 2010, '天空的遇难船', 'The Lost Ship in the Sky', 'https://www.bilibili.com/bangumi/play/ep325904', '天空的劫难船'],
  [15, 2011, '沉默的15分钟', 'Quarter of Silence', 'https://www.bilibili.com/bangumi/media/md28228957', '沉默的十五分钟'],
  [16, 2012, '第十一名前锋', 'The Eleventh Striker', 'https://www.bilibili.com/bangumi/play/ss4548', '第11个前锋 第十一位前锋'],
  [17, 2013, '绝海的侦探', 'Private Eye in the Distant Sea', 'https://www.bilibili.com/bangumi/play/ep325909', '远海的侦探'],
  [18, 2014, '异次元的狙击手', 'Dimensional Sniper', 'https://www.bilibili.com/bangumi/media/md28228960/'],
  [19, 2015, '业火的向日葵', 'Sunflowers of Inferno', 'https://www.bilibili.com/bangumi/play/ep325961'],
  [20, 2016, '纯黑的噩梦', 'The Darkest Nightmare', 'https://www.bilibili.com/bangumi/play/ss6365', '纯黑的恶梦'],
  [21, 2017, '唐红的恋歌', 'The Crimson Love Letter', 'https://www.bilibili.com/bangumi/play/ss24694/'],
  [22, 2018, '零的执行人', 'Zero the Enforcer', 'https://www.bilibili.com/bangumi/play/ss47265'],
  [23, 2019, '绀青之拳', 'The Fist of Blue Sapphire', 'https://www.myvideo.net.tw/details/0/218307'],
  [24, 2021, '绯色的子弹', 'The Scarlet Bullet', 'https://www.iqiyi.com/v_1w9dte9s9u4.html'],
  [25, 2022, '万圣节的新娘', 'The Bride of Halloween', 'https://www.bilibili.com/bangumi/play/ss44141?theme=movie'],
  [26, 2023, '黑铁的鱼影', 'Black Iron Submarine', 'https://www.bilibili.com/bangumi/play/ep819638'],
  [27, 2024, '百万美元的五棱星', 'The Million-Dollar Pentagram', 'https://www.bilibili.com/bangumi/play/ep1377259?theme=movie', '100万美元的五棱星'],
  [28, 2025, '独眼的残像', 'One-Eyed Flashback', 'https://www.myvideo.net.tw/details/0/446676'],
  [29, 2026, '高速公路的堕天使', 'Fallen Angel of the Highway', 'https://www.conan-movie.jp/2026/'],
];

export type OfficialTitle = {
  id: string;
  title: { zh: string; en: string };
  code: string;
  year: number;
  href: string;
  platform: { zh: string; en: string };
  keywords: string;
  kind: 'movie' | 'site' | 'episode';
  genres: readonly { zh: string; en: string }[];
};

const platforms: Record<string, { zh: string; en: string }> = {
  'www.bilibili.com': { zh: '哔哩哔哩', en: 'Bilibili' },
  'www.myvideo.net.tw': { zh: 'MyVideo', en: 'MyVideo' },
  'www.iqiyi.com': { zh: '爱奇艺', en: 'iQIYI' },
  'www.conan-movie.jp': { zh: '电影官网', en: 'Film website' },
};

const genres = [{ zh: '动画', en: 'Animation' }, { zh: '悬疑', en: 'Mystery' }];
const seriesName = '名侦探柯南 Detective Conan Case Closed mztkn mingzhentankenan kenan';

const movies: OfficialTitle[] = films.map(([number, year, zh, en, href, aliases = '']) => {
  const code = 'M' + String(number).padStart(2, '0');
  const { hostname } = new URL(href);
  const platform = platforms[hostname];
  if (!platform) throw new Error('Unknown TV platform');
  return {
    id: 'conan-' + code.toLowerCase(),
    kind: hostname === 'www.conan-movie.jp' ? 'site' : 'movie',
    title: { zh, en }, code, year, href, genres,
    platform,
    keywords: `${seriesName} 名侦探柯南剧场版 Conan Movies 柯南电影 剧场版 mztknjcb 第${number}部 ${aliases}`,
  };
});

const latestEpisode: OfficialTitle = {
  id: 'conan-zh-1283',
  kind: 'episode',
  title: { zh: '普通话版 · 第1283集', en: 'Episode 1283 · Mandarin' },
  code: 'TV',
  year: 2026,
  href: 'https://www.iqiyi.com/v_1z4mjauluvs.html',
  platform: platforms['www.iqiyi.com'],
  keywords: `${seriesName} 名侦探柯南普通话 电视版 中配`,
  genres,
};

export const officialTitles = [...movies, latestEpisode];
