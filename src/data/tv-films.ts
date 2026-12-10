import type { LocalizedText } from './blog-sections';

/**
 * Meteor TV 的片源清单。
 *
 * 只收录 Internet Archive 的 feature_films / 公版电影条目，页面不接任何
 * 商业流媒体或“影视大全”聚合接口。片源状态以 Archive 来源页为准：
 * 这里记录的是条目元数据和播放文件，不替代版权判断。
 *
 * 新增影片时：先确认条目仍可播放、文件路径正确，再把 rights 写清楚。
 * 不要把版权不明的直链塞进来——这个页面是给自己看的，不是公开影视站。
 */
export type TvFilmCollection = 'noir' | 'horror' | 'scifi' | 'silent' | 'comedy';

export type TvFilmLicense = 'public-domain' | 'cc0' | 'cc-by' | 'cc-by-sa' | 'no-known-copyright';

export type TvFilm = {
  id: string;
  /** Internet Archive item identifier. */
  archiveId: string;
  /** MP4 path inside the item, relative to /download/{archiveId}/. */
  file: string;
  /** 备用直连地址：Archive 的下载重定向偶尔会落到不可达的节点。 */
  fallbackUrl?: string;
  title: LocalizedText;
  originalTitle: string;
  year: number;
  runtimeMinutes: number;
  collection: TvFilmCollection;
  genres: { zh: string; en: string }[];
  director: string;
  cast: string[];
  summary: LocalizedText;
  license: TvFilmLicense;
  /** 可选的 16:9 主视觉；没有时退回 2:3 剧照。 */
  hero?: string;
  /** 页面上的主色，用于海报下方的光晕和详情面板。 */
  accent: string;
  featuredOrder?: number;
};

export const tvFilms: TvFilm[] = [
  {
    id: 'night-of-the-living-dead',
    archiveId: 'night-of-the-living-dead-1968_202312',
    file: 'Night of the Living Dead (1968).mp4',
    title: { zh: '活死人之夜', en: 'Night of the Living Dead' },
    originalTitle: 'Night of the Living Dead',
    year: 1968,
    runtimeMinutes: 96,
    collection: 'horror',
    genres: [{ zh: '恐怖', en: 'Horror' }, { zh: '惊悚', en: 'Thriller' }],
    director: 'George A. Romero',
    cast: ['Duane Jones', 'Judith O’Dea', 'Karl Hardman'],
    summary: {
      zh: '一群陌生人被困在荒郊农舍，屋外的死者开始复活。现代僵尸片的原点，也是低成本独立电影最著名的一次越界。',
      en: 'Strangers barricade themselves in a farmhouse as the dead begin to rise outside. The origin point of the modern zombie film.',
    },
    license: 'public-domain',
    hero: '/tv/heroes/night-of-the-living-dead.webp',
    accent: '#b24b3f',
    featuredOrder: 1,
  },
  {
    id: 'metropolis',
    archiveId: 'metropolis-lang',
    file: 'Metropolis (1927) GBR Eureka Bluray.mp4',
    title: { zh: '大都会', en: 'Metropolis' },
    originalTitle: 'Metropolis',
    year: 1927,
    runtimeMinutes: 150,
    collection: 'silent',
    genres: [{ zh: '科幻', en: 'Sci-Fi' }, { zh: '默片', en: 'Silent' }],
    director: 'Fritz Lang',
    cast: ['Brigitte Helm', 'Alfred Abel', 'Gustav Fröhlich'],
    summary: {
      zh: '未来都市被分成花园与深渊，统治者的儿子爱上地下的先知。表现主义布景与阶级寓言，几乎定义了后来的科幻视觉。',
      en: 'A future city split between pleasure gardens and worker underworld. Expressionist spectacle and a class parable that shaped science fiction.',
    },
    license: 'public-domain',
    hero: '/tv/heroes/metropolis.webp',
    accent: '#d0a24c',
    featuredOrder: 2,
  },
  {
    id: 'detour',
    archiveId: 'Detour',
    file: 'Detour_512kb.mp4',
    title: { zh: '绕道', en: 'Detour' },
    originalTitle: 'Detour',
    year: 1945,
    runtimeMinutes: 68,
    collection: 'noir',
    genres: [{ zh: '黑色电影', en: 'Film Noir' }, { zh: '公路', en: 'Road Movie' }],
    director: 'Edgar G. Ulmer',
    cast: ['Tom Neal', 'Ann Savage', 'Claudia Drake'],
    summary: {
      zh: '一个搭便车的钢琴师被卷入两桩命案，越解释越像凶手。B 级片预算拍出的黑色宿命论，短、狠、没有出口。',
      en: 'A hitchhiking pianist stumbles into two deaths and a trap of his own making. A Poverty Row noir with no way out.',
    },
    license: 'public-domain',
    hero: '/tv/heroes/detour.webp',
    accent: '#6d6f8f',
    featuredOrder: 3,
  },
  {
    id: 'nosferatu',
    archiveId: 'nosferatu-1922_202504',
    file: 'Nosferatu (1922).mp4',
    title: { zh: '诺斯费拉图', en: 'Nosferatu' },
    originalTitle: 'Nosferatu, eine Symphonie des Grauens',
    year: 1922,
    runtimeMinutes: 79,
    collection: 'silent',
    genres: [{ zh: '恐怖', en: 'Horror' }, { zh: '默片', en: 'Silent' }],
    director: 'F. W. Murnau',
    cast: ['Max Schreck', 'Gustav von Wangenheim', 'Greta Schröder'],
    summary: {
      zh: '房产中介走进喀尔巴阡山的古堡，把不该带的东西带回了小镇。最早的吸血鬼电影之一，阴影本身就像演员。',
      en: 'An estate agent visits a Carpathian castle and brings something back to town. One of cinema’s first vampire films, where the shadow is a character.',
    },
    license: 'public-domain',
    hero: '/tv/heroes/nosferatu.webp',
    accent: '#6a7b8f',
    featuredOrder: 4,
  },
  {
    id: 'carnival-of-souls',
    archiveId: 'carnival_of_souls',
    file: 'carnival_of_souls_512kb.mp4',
    title: { zh: '灵魂狂欢节', en: 'Carnival of Souls' },
    originalTitle: 'Carnival of Souls',
    year: 1962,
    runtimeMinutes: 83,
    collection: 'horror',
    genres: [{ zh: '恐怖', en: 'Horror' }, { zh: '超现实', en: 'Surreal' }],
    director: 'Herk Harvey',
    cast: ['Candace Hilligoss', 'Frances Feasey', 'Sidney Berger'],
    summary: {
      zh: '车祸唯一的幸存者搬去陌生小镇，耳边不断出现管风琴与惨白的人影。低成本、梦境逻辑，后来被无数恐怖片偷偷借用。',
      en: 'The sole survivor of a crash moves to a strange town, haunted by organ music and pale figures. Low-budget dream logic that later horror kept borrowing.',
    },
    license: 'public-domain',
    accent: '#5aa7a0',
  },
  {
    id: 'plan-9-from-outer-space',
    archiveId: 'plan.-9.-from.-outer.-space.-1957',
    file: 'Plan 9 From Outer Space (1957)/mp4/Plan.9.From.Outer.Space.1957.mp4',
    title: { zh: '外太空九号计划', en: 'Plan 9 from Outer Space' },
    originalTitle: 'Plan 9 from Outer Space',
    year: 1957,
    runtimeMinutes: 79,
    collection: 'scifi',
    genres: [{ zh: '科幻', en: 'Sci-Fi' }, { zh: '邪典', en: 'Cult' }],
    director: 'Ed Wood',
    cast: ['Bela Lugosi', 'Maila Nurmi', 'Tor Johnson'],
    summary: {
      zh: '外星人用复活死者来阻止地球人发明“太阳弹”。纸板布景、错位剪辑和真诚到可爱的野心，让它成了邪典电影的坐标。',
      en: 'Aliens raise the dead to stop Earth from building a doomsday weapon. Cardboard sets and earnest ambition made it a cult landmark.',
    },
    license: 'public-domain',
    accent: '#7c6bc4',
  },
  {
    id: 'scarlet-street',
    archiveId: 'ScarletStreet',
    file: 'Scarlet_Street_512kb.mp4',
    title: { zh: '红街', en: 'Scarlet Street' },
    originalTitle: 'Scarlet Street',
    year: 1945,
    runtimeMinutes: 102,
    collection: 'noir',
    genres: [{ zh: '黑色电影', en: 'Film Noir' }, { zh: '犯罪', en: 'Crime' }],
    director: 'Fritz Lang',
    cast: ['Edward G. Robinson', 'Joan Bennett', 'Dan Duryea'],
    summary: {
      zh: '老实巴交的银行出纳爱上了一个不属于他的女人，谎言一层层叠成谋杀。弗里茨·朗把“被看不起的人”拍成最危险的黑色主角。',
      en: 'A meek cashier falls for the wrong woman and lies his way toward murder. Fritz Lang turns a dismissed man into noir’s most dangerous lead.',
    },
    license: 'public-domain',
    accent: '#8c4a4a',
  },
  {
    id: 'the-stranger',
    archiveId: 'the-stranger-1946',
    file: 'The Stranger (1946).mp4',
    title: { zh: '陌生人', en: 'The Stranger' },
    originalTitle: 'The Stranger',
    year: 1946,
    runtimeMinutes: 94,
    collection: 'noir',
    genres: [{ zh: '黑色电影', en: 'Film Noir' }, { zh: '惊悚', en: 'Thriller' }],
    director: 'Orson Welles',
    cast: ['Orson Welles', 'Edward G. Robinson', 'Loretta Young'],
    summary: {
      zh: '战犯调查员追到新英格兰小镇，发现受人尊敬的教授另有身份。战后阴影、钟楼与一场没有退路的追逐。',
      en: 'A war-crimes investigator follows a Nazi fugitive to a New England town. Post-war shadows, a clock tower and a chase with no way back.',
    },
    license: 'no-known-copyright',
    accent: '#5d6a77',
  },
  {
    id: 'd-o-a',
    archiveId: 'd.-o.-a.-1950',
    file: 'D.O.A. (1949).mp4',
    title: { zh: '死亡讯息', en: 'D.O.A.' },
    originalTitle: 'D.O.A.',
    year: 1949,
    runtimeMinutes: 83,
    collection: 'noir',
    genres: [{ zh: '黑色电影', en: 'Film Noir' }, { zh: '悬疑', en: 'Mystery' }],
    director: 'Rudolph Maté',
    cast: ['Edmond O’Brien', 'Pamela Britton', 'Luther Adler'],
    summary: {
      zh: '一个会计被告知自己已被慢性毒杀，只剩一天时间找到凶手。开场的“我已经死了”把整部片变成倒计时。',
      en: 'An accountant is told he has been poisoned and has one day to find his killer. The opening “I’m already dead” turns the film into a countdown.',
    },
    license: 'no-known-copyright',
    accent: '#8e6a45',
  },
  {
    id: 'the-hitch-hiker',
    archiveId: 'the-hitch-hiker-1953_202307',
    file: 'The Hitch-Hiker (1953).mp4',
    title: { zh: '搭车人', en: 'The Hitch-Hiker' },
    originalTitle: 'The Hitch-Hiker',
    year: 1953,
    runtimeMinutes: 71,
    collection: 'noir',
    genres: [{ zh: '黑色电影', en: 'Film Noir' }, { zh: '公路', en: 'Road Movie' }],
    director: 'Ida Lupino',
    cast: ['Edmond O’Brien', 'Frank Lovejoy', 'William Talman'],
    summary: {
      zh: '两个钓鱼佬在墨西哥公路搭上一个逃犯，枪口从此没离开过后座。艾达·卢皮诺拍出的极简公路惊悚，空间越小越窒息。',
      en: 'Two fishermen pick up a fugitive on a Mexican highway and never lose the gun behind them. Ida Lupino’s minimal road thriller gets tighter by the mile.',
    },
    license: 'no-known-copyright',
    accent: '#7d5b54',
  },
  {
    id: 'the-general',
    archiveId: 'TheGeneral1926',
    file: 'The_General_1926_720p_512kb.mp4',
    title: { zh: '将军号', en: 'The General' },
    originalTitle: 'The General',
    year: 1926,
    runtimeMinutes: 79,
    collection: 'silent',
    genres: [{ zh: '喜剧', en: 'Comedy' }, { zh: '默片', en: 'Silent' }],
    director: 'Buster Keaton',
    cast: ['Buster Keaton', 'Marion Mack', 'Glen Cavender'],
    summary: {
      zh: '火车司机被拒绝入伍，却要独自追回被劫走的机车和爱人。基顿把所有笑点挂在真实的火车特技上，至今没有替代品。',
      en: 'A rejected soldier chases his stolen locomotive and his fiancée across the Civil War. Keaton hangs every gag on real train stunts; nothing has replaced it.',
    },
    license: 'public-domain',
    accent: '#b08a5a',
  },
  {
    id: 'passion-of-joan-of-arc-1928',
    archiveId: 'the-passion-of-joan-of-arc-1928-french',
    file: 'The Passion of Joan of Arc (1928) FRENCH.ia.mp4',
    title: { zh: '圣女贞德蒙难记', en: 'The Passion of Joan of Arc' },
    originalTitle: "La Passion de Jeanne d'Arc",
    year: 1928,
    runtimeMinutes: 79,
    collection: 'silent',
    genres: [{ zh: '历史', en: 'History' }, { zh: '默片', en: 'Silent' }],
    director: 'Carl Theodor Dreyer',
    cast: ['Renée Jeanne Falconetti', 'Eugène Silvain', 'André Berley'],
    summary: {
      zh: '圣女贞德在鲁昂面对审判。卡尔·西奥多·德莱叶用面部特写和审讯记录重构了这场历史事件。',
      en: 'Joan of Arc faces trial in Rouen. Carl Theodor Dreyer uses close-ups and the surviving trial record to tell her story.',
    },
    license: 'public-domain',
    accent: '#887366',
  },
  {
    id: 'sunrise-1927',
    archiveId: 'sunrise_1927',
    file: 'sunrise_1927.ia.mp4',
    title: { zh: '日出', en: 'Sunrise: A Song of Two Humans' },
    originalTitle: 'Sunrise: A Song of Two Humans',
    year: 1927,
    runtimeMinutes: 94,
    collection: 'silent',
    genres: [{ zh: '剧情', en: 'Drama' }, { zh: '默片', en: 'Silent' }],
    director: 'F. W. Murnau',
    cast: ['George O’Brien', 'Janet Gaynor', 'Margaret Livingston'],
    summary: {
      zh: '一位乡村丈夫受到诱惑，几乎伤害妻子。两人在城市里重新面对彼此，试着挽回他们的关系。',
      en: 'After temptation nearly drives a farmer to harm his wife, a trip to the city gives them a chance to reconnect.',
    },
    license: 'public-domain',
    accent: '#a18558',
  },
  {
    id: 'dementia-13',
    archiveId: 'dementia-13-1963_202312',
    file: 'Dementia 13 (1963).mp4',
    // archive.org 会按地理/负载把下载 302 到某个节点，2026-11 实测这条被转到
    // 一个连不上的加拿大节点（Chrome 报 ERR_TUNNEL_CONNECTION_FAILED）。
    // 直连该条目的工作节点作为兜底，文件与主片源是同一份。
    fallbackUrl:
      'https://dn801201.us.archive.org/0/items/dementia-13-1963_202312/Dementia%2013%20(1963).mp4',
    title: { zh: '痴呆十三', en: 'Dementia 13' },
    originalTitle: 'Dementia 13',
    year: 1963,
    runtimeMinutes: 75,
    collection: 'horror',
    genres: [{ zh: '恐怖', en: 'Horror' }, { zh: '悬疑', en: 'Mystery' }],
    director: 'Francis Ford Coppola',
    cast: ['William Campbell', 'Luana Anders', 'Bart Patton'],
    summary: {
      zh: '寡妇回到家族庄园争遗产，湖底和走廊里却不断出现不该出现的东西。科波拉早期为 Corman 拍的哥特恐怖，已经能看见后来的野心。',
      en: 'A widow returns to the family estate for an inheritance while the lake and corridors keep producing the wrong things. Early Coppola gothic horror for Corman.',
    },
    license: 'no-known-copyright',
    accent: '#6d5c78',
  },
  {
    id: 'the-last-man-on-earth',
    archiveId: 'the-last-man-on-earth-1964_202312',
    file: 'The Last Man on Earth (1964).mp4',
    title: { zh: '地球上最后一个人', en: 'The Last Man on Earth' },
    originalTitle: 'The Last Man on Earth',
    year: 1964,
    runtimeMinutes: 87,
    collection: 'scifi',
    genres: [{ zh: '科幻', en: 'Sci-Fi' }, { zh: '恐怖', en: 'Horror' }],
    director: 'Ubaldo Ragona',
    cast: ['Vincent Price', 'Franca Bettoia', 'Emma Danieli'],
    summary: {
      zh: '瘟疫把所有人变成畏光的活死人，文森特·普莱斯白天出门清理街道、晚上把自己关进房子。后来所有吸血鬼末日片都从这里借过空气。',
      en: 'A plague turns everyone into light-shy undead; Vincent Price clears the streets by day and locks himself in by night. Later apocalypse films borrowed its air.',
    },
    license: 'no-known-copyright',
    accent: '#8b5a4b',
  },
  {
    id: 'beat-the-devil',
    archiveId: 'BeatTheDevil1953',
    file: 'BeatTheDevil1954_512kb.mp4',
    title: { zh: '打败恶魔', en: 'Beat the Devil' },
    originalTitle: 'Beat the Devil',
    year: 1953,
    runtimeMinutes: 89,
    collection: 'comedy',
    genres: [{ zh: '喜剧', en: 'Comedy' }, { zh: '冒险', en: 'Adventure' }],
    director: 'John Huston',
    cast: ['Humphrey Bogart', 'Jennifer Jones', 'Gina Lollobrigida'],
    summary: {
      zh: '一群各怀鬼胎的骗子在意大利港口凑成一桌，争抢非洲的铀矿。Bogart 难得演这么不体面的角色，整部片像一场干燥的冷幽默。',
      en: 'A table of liars gathers in an Italian port to chase uranium in Africa. Bogart plays against his usual decency in a dry, deadpan comedy.',
    },
    license: 'public-domain',
    accent: '#b09a5f',
  },
];

export const tvFilmCollections: { id: TvFilmCollection; label: LocalizedText; blurb: LocalizedText }[] = [
  { id: 'noir', label: { zh: '黑色电影', en: 'Film Noir' }, blurb: { zh: '雨夜、谎言和没有出口的公路。', en: 'Rain, lies and roads with no exit.' } },
  { id: 'horror', label: { zh: '恐怖与邪典', en: 'Horror & Cult' }, blurb: { zh: '低成本，高浓度，阴影比怪物更可怕。', en: 'Low budgets, high intensity, shadows scarier than monsters.' } },
  { id: 'scifi', label: { zh: '科幻异想', en: 'Sci-Fi' }, blurb: { zh: '从纸板宇宙到未来都市。', en: 'From cardboard cosmos to future cities.' } },
  { id: 'silent', label: { zh: '默片时代', en: 'Silent Era' }, blurb: { zh: '没有对白，只有脸、光和火车。', en: 'No dialogue, just faces, light and trains.' } },
  { id: 'comedy', label: { zh: '轻喜剧', en: 'Comedy' }, blurb: { zh: '在末日与骗局之间喘口气。', en: 'A breath between apocalypses and cons.' } },
];

export function tvFilmPlaybackUrl(film: TvFilm): string {
  const encodedId = encodeURIComponent(film.archiveId);
  const encodedPath = film.file.split('/').map(encodeURIComponent).join('/');
  return `https://archive.org/download/${encodedId}/${encodedPath}`;
}

export function tvFilmFallbackUrl(film: TvFilm): string | undefined {
  return film.fallbackUrl;
}

export function tvFilmPosterUrl(film: TvFilm): string {
  // 使用从片源里抽出的本地剧照，避免 Archive 默认缩略图把片名卡/字幕卡当成海报。
  return `/tv/posters/${film.id}.webp`;
}

export function tvFilmHeroUrl(film: TvFilm): string {
  return film.hero ?? tvFilmPosterUrl(film);
}

export function tvFilmSourceUrl(film: TvFilm): string {
  return `https://archive.org/details/${encodeURIComponent(film.archiveId)}`;
}

export function tvFilmRuntime(film: TvFilm): string {
  const hours = Math.floor(film.runtimeMinutes / 60);
  const minutes = film.runtimeMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

export function tvFilmCollectionLabel(collection: TvFilmCollection, locale: string): string {
  const item = tvFilmCollections.find(entry => entry.id === collection);
  return locale === 'en' ? item?.label.en ?? collection : item?.label.zh ?? collection;
}
