import type { LocalizedText } from './blog-sections';

/**
 * Meteor TV 的“电影台”与“电视直播”目录。
 *
 * 电影台按站内片库线性排片。电视直播使用电视台官方入口，支持的频道可嵌入官方播放器。
 */

export type TvChannelId = 'classics' | 'noir' | 'silent';

export type TvChannel = {
  id: TvChannelId;
  /** 电视遥控器上的频道号，显示为 CH.01。 */
  number: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  filmIds: string[];
  accent: string;
};

export const tvChannels: TvChannel[] = [
  {
    id: 'classics',
    number: '01',
    name: { zh: 'Meteor 经典台', en: 'Meteor Classics' },
    tagline: { zh: '高分经典，24 小时轮播', en: 'High-rated classics, around the clock' },
    description: {
      zh: '从片库里挑出的高口碑作品，按片长循环排片。打开就是半场，也可以从下一场开始等。',
      en: 'The best-reviewed films in the library, looped by runtime. Join mid-film or wait for the next show.',
    },
    filmIds: [
      'metropolis',
      'nosferatu',
      'the-general',
      'the-stranger',
      'scarlet-street',
      'detour',
      'd-o-a',
      'the-hitch-hiker',
      'night-of-the-living-dead',
      'carnival-of-souls',
      'the-last-man-on-earth',
      'dementia-13',
      'beat-the-devil',
    ],
    accent: '#c8a45c',
  },
  {
    id: 'noir',
    number: '02',
    name: { zh: '午夜黑色台', en: 'Noir After Dark' },
    tagline: { zh: '雨夜、谎言、没有出口的公路', en: 'Rain, lies and roads with no exit' },
    description: {
      zh: '黑色电影连轴转。适合关灯以后，从任何一部的中段接入。',
      en: 'Film noir on a loop. Best after lights out, preferably joined mid-film.',
    },
    filmIds: ['detour', 'scarlet-street', 'the-stranger', 'd-o-a', 'the-hitch-hiker'],
    accent: '#7481a8',
  },
  {
    id: 'silent',
    number: '03',
    name: { zh: '默片星期日', en: 'Silent Sunday' },
    tagline: { zh: '没有对白，只有脸、光和火车', en: 'No dialogue, just faces, light and trains' },
    description: {
      zh: '默片三连放。更适合周末白天，让画面自己说话。',
      en: 'Three silents in a row. Better on a slow weekend, with the sound off.',
    },
    filmIds: ['metropolis', 'nosferatu', 'the-general'],
    accent: '#8d8a7a',
  },
];

export type TvLiveGroup = 'cctv' | 'satellite';
export const TV_LIVE_EMBED_ORIGIN = 'https://www.youtube-nocookie.com';

export type TvLiveChannel = {
  id: string;
  group: TvLiveGroup;
  /** 卡片上的短名，避免长名字在电视上换行。 */
  shortName: string;
  name: LocalizedText;
  officialUrl: string;
  youtubeLiveId?: string;
  accent: string;
  note: LocalizedText;
};

const cctvNote: LocalizedText = {
  zh: '央视网官方直播页',
  en: 'Official CCTV live page',
};
const satelliteNote: LocalizedText = {
  zh: '卫视官方直播/节目页',
  en: 'Official broadcaster page',
};

export const tvLiveChannels: TvLiveChannel[] = [
  {
    id: 'cctv1',
    group: 'cctv',
    shortName: 'CCTV-1',
    name: { zh: 'CCTV-1 综合', en: 'CCTV-1' },
    officialUrl: 'https://tv.cctv.com/live/cctv1/',
    accent: '#c43b35',
    note: cctvNote,
  },
  {
    id: 'cctv2',
    group: 'cctv',
    shortName: 'CCTV-2',
    name: { zh: 'CCTV-2 财经', en: 'CCTV-2 Finance' },
    officialUrl: 'https://tv.cctv.com/live/cctv2/',
    accent: '#c48b32',
    note: cctvNote,
  },
  {
    id: 'cctv5',
    group: 'cctv',
    shortName: 'CCTV-5',
    name: { zh: 'CCTV-5 体育', en: 'CCTV-5 Sports' },
    officialUrl: 'https://tv.cctv.com/live/cctv5/',
    accent: '#2e7d64',
    note: cctvNote,
  },
  {
    id: 'cctv6',
    group: 'cctv',
    shortName: 'CCTV-6',
    name: { zh: 'CCTV-6 电影', en: 'CCTV-6 Movies' },
    officialUrl: 'https://tv.cctv.com/live/cctv6/',
    accent: '#8e4b5f',
    note: cctvNote,
  },
  {
    id: 'cctv8',
    group: 'cctv',
    shortName: 'CCTV-8',
    name: { zh: 'CCTV-8 电视剧', en: 'CCTV-8 Drama' },
    officialUrl: 'https://tv.cctv.com/live/cctv8/',
    accent: '#6d5d9a',
    note: cctvNote,
  },
  {
    id: 'cctv13',
    group: 'cctv',
    shortName: 'CCTV-13',
    name: { zh: 'CCTV-13 新闻', en: 'CCTV-13 News' },
    officialUrl: 'https://tv.cctv.com/live/cctv13/',
    accent: '#3f6e9e',
    note: cctvNote,
  },
  {
    id: 'cctv14',
    group: 'cctv',
    shortName: 'CCTV-14',
    name: { zh: 'CCTV-14 少儿', en: 'CCTV-14 Kids' },
    officialUrl: 'https://tv.cctv.com/live/cctv14/',
    accent: '#d07b38',
    note: cctvNote,
  },
  {
    id: 'cctv17',
    group: 'cctv',
    shortName: 'CCTV-17',
    name: { zh: 'CCTV-17 农业农村', en: 'CCTV-17 Agriculture' },
    officialUrl: 'https://tv.cctv.com/live/cctv17/',
    accent: '#5b8a4a',
    note: cctvNote,
  },
  {
    id: 'cgtn-english',
    group: 'cctv',
    shortName: 'CGTN',
    name: { zh: 'CGTN 英语频道', en: 'CGTN English' },
    officialUrl: 'https://www.cgtn.com/tv',
    // 由 CGTN 官方频道发布，通过 YouTube 的公开嵌入功能播放。
    youtubeLiveId: '0i7n3r01L2U',
    accent: '#397bb9',
    note: { zh: '官方 24 小时直播 · YouTube 播放器', en: 'Official 24/7 live stream · YouTube player' },
  },
  {
    id: 'hunan',
    group: 'satellite',
    shortName: '湖南',
    name: { zh: '湖南卫视', en: 'Hunan TV' },
    officialUrl: 'https://live.mgtv.com/',
    accent: '#d36b2f',
    note: satelliteNote,
  },
  {
    id: 'zhejiang',
    group: 'satellite',
    shortName: '浙江',
    name: { zh: '浙江卫视', en: 'Zhejiang TV' },
    officialUrl: 'https://www.cztv.com/live/',
    accent: '#3e75b8',
    note: satelliteNote,
  },
  {
    id: 'dongfang',
    group: 'satellite',
    shortName: '东方',
    name: { zh: '东方卫视', en: 'Dragon TV' },
    officialUrl: 'https://live.kankanews.com/',
    accent: '#b94037',
    note: satelliteNote,
  },
  {
    id: 'jiangsu',
    group: 'satellite',
    shortName: '江苏',
    name: { zh: '江苏卫视', en: 'Jiangsu TV' },
    officialUrl: 'https://www.jstv.com/',
    accent: '#b14b62',
    note: satelliteNote,
  },
];

export const tvLiveGroupLabels: Record<TvLiveGroup, LocalizedText> = {
  cctv: { zh: '中央广播电视总台', en: 'CCTV' },
  satellite: { zh: '卫视', en: 'Satellite' },
};
