export type MusicCategory = 'christmas' | 'classical' | 'film' | 'pop';

export type MusicFormat = 'PDF' | 'MusicXML' | 'MIDI';

export type MusicScore = {
  slug: string;
  episode: string;
  title: string;
  titleZh: string;
  composer: string;
  category: MusicCategory;
  bars: number;
  notes: number;
  durationSec: number;
  keySignature: { zh: string; en: string };
  timeSignature: string;
  difficulty: { zh: string; en: string };
  status: 'published';
  pages: number;
  videoUrl?: string;
  /** 可用下载格式；缺省为 PDF / MusicXML / MIDI 全套（EP46–EP65 目前仅提供 PDF） */
  formats?: readonly MusicFormat[];
  /** 搜索别名（中文俗称、电影/游戏名、作曲家中文名等），供音乐专区与全站搜索共用 */
  aliases?: string[];
};

export const ALL_SCORES_BUNDLE_FILENAME = 'yuan-piano-scores-ep01-65.zip';

export function allScoresBundleUrl(assetBase = '/music-scores'): string {
  const base = assetBase.trim().replace(/\/+$/, '') || '/music-scores';
  return `${base}/${ALL_SCORES_BUNDLE_FILENAME}`;
}

export const musicCategories: ReadonlyArray<{
  id: MusicCategory;
  label: { zh: string; en: string };
}> = [
  { id: 'classical', label: { zh: '古典名曲', en: 'Classical' } },
  { id: 'film', label: { zh: '影视与游戏', en: 'Film & Game' } },
  { id: 'pop', label: { zh: '流行与现代', en: 'Modern & Pop' } },
  { id: 'christmas', label: { zh: '圣诞颂歌', en: 'Christmas' } },
];

/**
 * 音乐专区曲谱的唯一数据源。
 * 全部 65 期曲目（ep01–ep65）均开放完整谱面在线演奏预览与下载。
 */
export const musicScores: MusicScore[] = [
  // —— 古典名曲 ——
  {
    slug: 'ep01-moonlight', episode: 'ep01', title: 'Moonlight Sonata, 1st mov. (Op.27 No.2)', titleZh: '月光奏鸣曲第一乐章',
    composer: 'Ludwig van Beethoven (1801)', category: 'classical', bars: 69, notes: 1018, durationSec: 138.0,
    keySignature: { zh: '升 C 小调', en: 'C♯ minor' }, timeSignature: '2/2',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 6,
    aliases: ['贝多芬', '月光', '月光奏鸣曲', 'Op.27', 'Moonlight'],
  },
  {
    slug: 'ep02-gymnopedie', episode: 'ep02', title: 'Gymnopédie No.1', titleZh: '吉姆诺佩迪 No.1',
    composer: 'Erik Satie (1888)', category: 'classical', bars: 78, notes: 455, durationSec: 117.0,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '3/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 3,
    aliases: ['萨蒂', '埃里克萨蒂', 'Satie', '裸体歌舞', '吉姆诺佩蒂'],
  },
  {
    slug: 'ep03-clair-de-lune', episode: 'ep03', title: 'Clair de lune', titleZh: '月光（德彪西）',
    composer: 'Claude Debussy (1905)', category: 'classical', bars: 72, notes: 1255, durationSec: 162.0,
    keySignature: { zh: '降 D 大调', en: 'D♭ major' }, timeSignature: '9/8',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 5,
    aliases: ['德彪西', '月光', '贝加马斯克组曲', 'Debussy'],
  },
  {
    slug: 'ep05-canon', episode: 'ep05', title: 'Canon in D', titleZh: '卡农（D 大调）',
    composer: 'Johann Pachelbel (c. 1680s)', category: 'classical', bars: 44, notes: 413, durationSec: 147.8,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '4/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    aliases: ['帕赫贝尔', '卡农', 'D大调卡农', 'Pachelbel'],
  },
  {
    slug: 'ep06-fur-elise', episode: 'ep06', title: 'Für Elise', titleZh: '致爱丽丝',
    composer: 'Ludwig van Beethoven (WoO 59)', category: 'classical', bars: 62, notes: 304, durationSec: 79.0,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '3/8',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    aliases: ['贝多芬', '给爱丽丝', 'Fur Elise', 'WoO59'],
  },
  {
    slug: 'ep07-turkish-march', episode: 'ep07', title: 'Rondo alla Turca', titleZh: '土耳其进行曲',
    composer: 'W. A. Mozart (K.331)', category: 'classical', bars: 65, notes: 379, durationSec: 110.5,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '2/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['莫扎特', '土耳其回旋曲', 'Turkish March', 'K.331', 'Mozart'],
  },
  {
    slug: 'ep08-nocturne', episode: 'ep08', title: 'Nocturne Op.9 No.2', titleZh: '夜曲 Op.9 No.2',
    composer: 'Frédéric Chopin (Op.9 No.2)', category: 'classical', bars: 34, notes: 508, durationSec: 173.4,
    keySignature: { zh: '降 E 大调', en: 'E♭ major' }, timeSignature: '12/8',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 3,
    aliases: ['肖邦', '降E大调夜曲', 'Chopin', 'Op.9', '夜曲'],
  },
  {
    slug: 'ep14-flight-of-the-bumblebee', episode: 'ep14', title: 'Flight of the Bumblebee', titleZh: '野蜂飞舞',
    composer: 'Nikolai Rimsky-Korsakov (1900)', category: 'classical', bars: 56, notes: 992, durationSec: 190.4,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '4/4',
    difficulty: { zh: '高级', en: 'Advanced' }, status: 'published', pages: 5,
    aliases: ['里姆斯基科萨科夫', '野蜂', '大黄蜂', 'Rimsky-Korsakov'],
  },
  {
    slug: 'ep43-bach-prelude-bwv846', episode: 'ep43', title: 'Prelude in C major, BWV 846', titleZh: 'C 大调前奏曲',
    composer: 'J. S. Bach (1722)', category: 'classical', bars: 70, notes: 820, durationSec: 114.6,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 4,
    aliases: ['巴赫', '平均律', 'BWV846', 'C大调前奏曲', 'Johann Sebastian Bach'],
  },
  {
    slug: 'ep44-pathetique-2nd', episode: 'ep44', title: 'Pathétique Sonata, 2nd mov.', titleZh: '悲怆奏鸣曲第二乐章',
    composer: 'Ludwig van Beethoven (1798)', category: 'classical', bars: 36, notes: 316, durationSec: 110.4,
    keySignature: { zh: '降 A 大调', en: 'A♭ major' }, timeSignature: '3/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['贝多芬', '悲怆', 'pathetique', '第8号钢琴奏鸣曲', 'Op.13'],
  },

  // —— 影视与游戏 ——
  {
    slug: 'ep04-merry-christmas-mr-lawrence', episode: 'ep04', title: 'Merry Christmas Mr. Lawrence', titleZh: '圣诞快乐，劳伦斯先生',
    composer: 'Ryuichi Sakamoto (1983)', category: 'film', bars: 96, notes: 925, durationSec: 250.2,
    keySignature: { zh: '降 D 大调', en: 'D♭ major' }, timeSignature: '12/8',
    difficulty: { zh: '高级', en: 'Advanced' }, status: 'published', pages: 5,
    videoUrl: 'https://www.bilibili.com/video/BV1RkSWzvEEH',
    aliases: ['坂本龙一', '战场上的快乐圣诞', '教授', 'MCML'],
  },
  {
    slug: 'ep09-summer', episode: 'ep09', title: 'Summer', titleZh: '菊次郎的夏天',
    composer: 'Joe Hisaishi', category: 'film', bars: 46, notes: 500, durationSec: 156.4,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 3,
    aliases: ['久石让', '北野武', '夏天', 'Kikujiro'],
  },
  {
    slug: 'ep25-mia-sebastian-theme', episode: 'ep25', title: "Mia & Sebastian's Theme", titleZh: '爱乐之城主题',
    composer: 'Justin Hurwitz (2016)', category: 'film', bars: 40, notes: 396, durationSec: 136.0,
    keySignature: { zh: 'D 小调', en: 'D minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['爱乐之城', 'La La Land', '米娅与塞巴斯蒂安', '贾斯汀赫尔维茨'],
  },
  {
    slug: 'ep26-merry-go-round-of-life', episode: 'ep26', title: 'Merry-Go-Round of Life', titleZh: '哈尔的移动城堡',
    composer: 'Joe Hisaishi (2004)', category: 'film', bars: 48, notes: 294, durationSec: 122.4,
    keySignature: { zh: 'G 小调', en: 'G minor' }, timeSignature: '3/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['久石让', '人生的旋转木马', '宫崎骏', '吉卜力', 'Howl'],
  },
  {
    slug: 'ep27-comptine', episode: 'ep27', title: "Comptine d'un autre été", titleZh: '天使爱美丽',
    composer: 'Yann Tiersen (2001)', category: 'film', bars: 40, notes: 425, durationSec: 136.0,
    keySignature: { zh: 'E 小调', en: 'E minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 3,
    aliases: ['Amelie', '另一个夏天的童谣', '扬提尔森', '阿梅莉'],
  },
  {
    slug: 'ep28-city-of-stars', episode: 'ep28', title: 'City of Stars', titleZh: '星星之城',
    composer: 'Justin Hurwitz (2016)', category: 'film', bars: 32, notes: 356, durationSec: 108.8,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    aliases: ['爱乐之城', 'La La Land', '繁星之城', '星光之城'],
  },
  {
    slug: 'ep29-one-summers-day', episode: 'ep29', title: "One Summer's Day", titleZh: '千与千寻',
    composer: 'Joe Hisaishi (2001)', category: 'film', bars: 32, notes: 314, durationSec: 108.8,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['久石让', '那个夏天', '宫崎骏', '吉卜力', 'Spirited Away', 'Ano Natsu e'],
  },
  {
    slug: 'ep31-cornfield-chase', episode: 'ep31', title: 'Cornfield Chase', titleZh: '星际穿越',
    composer: 'Hans Zimmer (2014)', category: 'film', bars: 40, notes: 396, durationSec: 136.0,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['汉斯季默', 'Interstellar', '麦田追逐', '诺兰'],
  },
  {
    slug: 'ep32-hedwigs-theme', episode: 'ep32', title: "Hedwig's Theme", titleZh: '哈利·波特',
    composer: 'John Williams (2001)', category: 'film', bars: 36, notes: 246, durationSec: 91.8,
    keySignature: { zh: 'E 小调', en: 'E minor' }, timeSignature: '3/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['哈利波特', 'Harry Potter', '海德薇主题', '约翰威廉姆斯'],
  },
  {
    slug: 'ep35-hes-a-pirate', episode: 'ep35', title: "He's a Pirate", titleZh: '加勒比海盗',
    composer: 'Klaus Badelt / Hans Zimmer (2003)', category: 'film', bars: 48, notes: 438, durationSec: 122.4,
    keySignature: { zh: 'D 小调', en: 'D minor' }, timeSignature: '6/8',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 2,
    aliases: ['汉斯季默', 'Pirates of the Caribbean', '他是个海盗', '杰克船长'],
  },
  {
    slug: 'ep37-to-zanarkand', episode: 'ep37', title: 'To Zanarkand', titleZh: '最终幻想 X',
    composer: 'Nobuo Uematsu (2001)', category: 'film', bars: 40, notes: 400, durationSec: 136.0,
    keySignature: { zh: 'E 小调', en: 'E minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['最终幻想10', 'FFX', 'FF10', 'Final Fantasy X', '植松伸夫', '前往扎纳尔坎德'],
  },
  {
    slug: 'ep39-time-inception', episode: 'ep39', title: 'Time', titleZh: '盗梦空间',
    composer: 'Hans Zimmer (2010)', category: 'film', bars: 56, notes: 518, durationSec: 190.4,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 3,
    aliases: ['汉斯季默', 'Inception', '时间', '诺兰'],
  },
  {
    slug: 'ep40-aeriths-theme', episode: 'ep40', title: "Aerith's Theme", titleZh: '最终幻想 VII',
    composer: 'Nobuo Uematsu (1997)', category: 'film', bars: 40, notes: 393, durationSec: 136.0,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['最终幻想7', 'FFVII', 'FF7', 'Final Fantasy VII', '爱丽丝', '植松伸夫'],
  },
  {
    slug: 'ep45-carrying-you', episode: 'ep45', title: 'Carrying You', titleZh: '天空之城',
    composer: 'Joe Hisaishi (1986)', category: 'film', bars: 38, notes: 437, durationSec: 112.6,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['久石让', '伴随着你', '宫崎骏', '吉卜力', 'Castle in the Sky', 'Laputa', 'Kimi o Nosete'],
  },

  // —— 流行与现代 ——
  {
    slug: 'ep10-river-flows-in-you', episode: 'ep10', title: 'River Flows in You', titleZh: 'River Flows in You',
    composer: 'Yiruma', category: 'pop', bars: 46, notes: 492, durationSec: 156.4,
    keySignature: { zh: 'A 大调', en: 'A major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 3,
    aliases: ['李闰珉', '你的心河', '暮光之城', 'Yiruma'],
  },
  {
    slug: 'ep11-wedding-dream', episode: 'ep11', title: "Mariage d'amour", titleZh: '梦中的婚礼',
    composer: 'Paul de Senneville / Olivier Toussaint', category: 'pop', bars: 36, notes: 429, durationSec: 122.4,
    keySignature: { zh: 'G 小调', en: 'G minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['理查德克莱德曼', '克莱德曼', 'Richard Clayderman', '爱的婚礼'],
  },
  {
    slug: 'ep12-autumn-whisper', episode: 'ep12', title: 'A Comme Amour', titleZh: '秋日私语',
    composer: 'Paul de Senneville / Olivier Toussaint', category: 'pop', bars: 36, notes: 416, durationSec: 122.4,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '4/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    aliases: ['理查德克莱德曼', '克莱德曼', 'Richard Clayderman', '秋日'],
  },
  {
    slug: 'ep13-croatian-rhapsody', episode: 'ep13', title: 'Croatian Rhapsody', titleZh: '克罗地亚狂想曲',
    composer: 'Tonči Huljić', category: 'pop', bars: 64, notes: 765, durationSec: 217.6,
    keySignature: { zh: 'D 小调', en: 'D minor' }, timeSignature: '4/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 3,
    aliases: ['马克西姆', 'Maksim', '狂想曲'],
  },
  {
    slug: 'ep30-experience', episode: 'ep30', title: 'Experience', titleZh: 'Experience',
    composer: 'Ludovico Einaudi (2013)', category: 'pop', bars: 48, notes: 510, durationSec: 163.2,
    keySignature: { zh: '升 F 小调', en: 'F♯ minor' }, timeSignature: '4/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 3,
    aliases: ['鲁多维科艾奥迪', '艾奥迪', 'Einaudi', '体验'],
  },
  {
    slug: 'ep33-flower-dance', episode: 'ep33', title: 'Flower Dance', titleZh: '花之舞',
    composer: 'DJ Okawari', category: 'pop', bars: 40, notes: 415, durationSec: 136.0,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '4/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 2,
    aliases: ['花舞', 'DJOkawari', '大川'],
  },
  {
    slug: 'ep34-nuvole-bianche', episode: 'ep34', title: 'Nuvole Bianche', titleZh: '白云',
    composer: 'Ludovico Einaudi (2004)', category: 'pop', bars: 40, notes: 340, durationSec: 136.0,
    keySignature: { zh: 'F 小调', en: 'F minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['鲁多维科艾奥迪', '艾奥迪', 'Einaudi', '白色云朵'],
  },
  {
    slug: 'ep36-kiss-the-rain', episode: 'ep36', title: 'Kiss the Rain', titleZh: '雨的印记',
    composer: 'Yiruma (2001)', category: 'pop', bars: 40, notes: 405, durationSec: 136.0,
    keySignature: { zh: '降 A 大调', en: 'A♭ major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['李闰珉', '吻雨', '雨印', 'Yiruma'],
  },
  {
    slug: 'ep38-una-mattina', episode: 'ep38', title: 'Una Mattina', titleZh: '清晨',
    composer: 'Ludovico Einaudi (2004)', category: 'pop', bars: 40, notes: 379, durationSec: 136.0,
    keySignature: { zh: 'F 小调', en: 'F minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['鲁多维科艾奥迪', '艾奥迪', 'Einaudi', '触不可及', 'Intouchables'],
  },
  {
    slug: 'ep41-hallelujah', episode: 'ep41', title: 'Hallelujah', titleZh: '哈利路亚',
    composer: 'Leonard Cohen (1984)', category: 'pop', bars: 54, notes: 526, durationSec: 137.7,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '6/8',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 3,
    aliases: ['莱昂纳德科恩', '科恩', '赞美诗'],
  },
  {
    slug: 'ep42-someone-like-you', episode: 'ep42', title: 'Someone Like You', titleZh: 'Someone Like You',
    composer: 'Adele Adkins / Dan Wilson (2011)', category: 'pop', bars: 48, notes: 563, durationSec: 132.1,
    keySignature: { zh: 'A 大调', en: 'A major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 3,
    aliases: ['阿黛尔', 'Adele', '像你一样的人'],
  },

  // —— 圣诞颂歌 ——
  {
    slug: 'ep15-carol-of-the-bells', episode: 'ep15', title: 'Carol of the Bells', titleZh: '钟声颂歌',
    composer: 'Mykola Leontovych (1914)', category: 'christmas', bars: 68, notes: 590, durationSec: 120.9,
    keySignature: { zh: 'G 小调', en: 'G minor' }, timeSignature: '3/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 3,
    videoUrl: 'https://www.bilibili.com/video/BV1TzSsz4ETU',
    aliases: ['铃声颂歌', '圣诞铃声', '钟声'],
  },
  {
    slug: 'ep16-silent-night', episode: 'ep16', title: 'Silent Night', titleZh: '平安夜',
    composer: 'Franz Gruber (1818)', category: 'christmas', bars: 36, notes: 278, durationSec: 98.5,
    keySignature: { zh: '降 B 大调', en: 'B♭ major' }, timeSignature: '6/8',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    videoUrl: 'https://www.bilibili.com/video/BV1rYSxzJEpR',
    aliases: ['静夜', 'Stille Nacht', '圣诞夜'],
  },
  {
    slug: 'ep17-jingle-bells', episode: 'ep17', title: 'Jingle Bells', titleZh: '铃儿响叮当',
    composer: 'James Pierpont (1857)', category: 'christmas', bars: 48, notes: 554, durationSec: 102.8,
    keySignature: { zh: 'G 大调', en: 'G major' }, timeSignature: '4/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 3,
    videoUrl: 'https://www.bilibili.com/video/BV1RjSazsEY6',
    aliases: ['圣诞快乐', '叮叮当'],
  },
  {
    slug: 'ep18-we-wish-you-a-merry-christmas', episode: 'ep18', title: 'We Wish You a Merry Christmas', titleZh: '圣诞祝福',
    composer: 'Traditional English carol', category: 'christmas', bars: 32, notes: 242, durationSec: 61.5,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '3/4',
    difficulty: { zh: '初级', en: 'Easy' }, status: 'published', pages: 1,
    aliases: ['祝你圣诞快乐', '圣诞快乐'],
  },
  {
    slug: 'ep19-deck-the-halls', episode: 'ep19', title: 'Deck the Halls', titleZh: '装点大厅',
    composer: 'Traditional Welsh melody', category: 'christmas', bars: 36, notes: 405, durationSec: 72.5,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['装饰大厅', '圣诞歌'],
  },
  {
    slug: 'ep20-o-christmas-tree', episode: 'ep20', title: 'O Christmas Tree', titleZh: '圣诞树',
    composer: 'Traditional German carol', category: 'christmas', bars: 32, notes: 280, durationSec: 68.0,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '3/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    aliases: ['O Tannenbaum', '啊圣诞树'],
  },
  {
    slug: 'ep21-joy-to-the-world', episode: 'ep21', title: 'Joy to the World', titleZh: '普世欢腾',
    composer: 'Lowell Mason / G. F. Handel (attrib.)', category: 'christmas', bars: 30, notes: 331, durationSec: 102.0,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['亨德尔', 'Handel', '世界欢腾'],
  },
  {
    slug: 'ep22-the-first-noel', episode: 'ep22', title: 'The First Noel', titleZh: '首个圣诞夜',
    composer: 'Traditional English carol', category: 'christmas', bars: 50, notes: 371, durationSec: 127.5,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '3/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    aliases: ['天使歌唱在高天', '第一个圣诞夜'],
  },
  {
    slug: 'ep23-o-holy-night', episode: 'ep23', title: 'O Holy Night', titleZh: '圣洁之夜',
    composer: 'Adolphe Adam (1847)', category: 'christmas', bars: 32, notes: 290, durationSec: 81.6,
    keySignature: { zh: '降 E 大调', en: 'E♭ major' }, timeSignature: '6/8',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['圣善夜', '亚当'],
  },
  {
    slug: 'ep24-hark-the-herald-angels-sing', episode: 'ep24', title: 'Hark! The Herald Angels Sing', titleZh: '听啊天使高声唱',
    composer: 'Felix Mendelssohn (1840)', category: 'christmas', bars: 40, notes: 394, durationSec: 136.0,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
    aliases: ['门德尔松', 'Mendelssohn', '听啊天使在歌唱'],
  },

  // —— EP46–EP65（经典影视 / 动画 / 游戏 / 浪漫钢琴） ——
  {
    slug: 'ep46-my-heart-will-go-on', episode: 'ep46', title: 'My Heart Will Go On', titleZh: '我心永恒（泰坦尼克号）',
    composer: 'James Horner / Will Jennings (1997)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['泰坦尼克号', 'Titanic', '席琳迪翁', 'Celine Dion'],
  },
  {
    slug: 'ep47-schindlers-list', episode: 'ep47', title: "Theme from Schindler's List", titleZh: '辛德勒的名单主题曲',
    composer: 'John Williams (1993)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['辛德勒的名单', '约翰威廉姆斯', 'Schindler'],
  },
  {
    slug: 'ep48-gabriels-oboe', episode: 'ep48', title: "Gabriel's Oboe", titleZh: '教会（加布里埃尔的双簧管）',
    composer: 'Ennio Morricone (1986)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['教会', 'The Mission', '莫里康内', 'Ennio Morricone'],
  },
  {
    slug: 'ep49-forrest-gump-feather-theme', episode: 'ep49', title: 'Forrest Gump Feather Theme', titleZh: '阿甘正传（羽毛主题）',
    composer: 'Alan Silvestri (1994)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['阿甘正传', 'Forrest Gump', 'Feather Theme', '羽毛'],
  },
  {
    slug: 'ep50-concerning-hobbits', episode: 'ep50', title: 'Concerning Hobbits', titleZh: '指环王（关于霍比特人）',
    composer: 'Howard Shore (2001)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['指环王', '魔戒', 'Lord of the Rings', '霍比特人', '夏尔'],
  },
  {
    slug: 'ep51-game-of-thrones', episode: 'ep51', title: 'Game of Thrones Main Theme', titleZh: '权力的游戏主题曲',
    composer: 'Ramin Djawadi', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['权力的游戏', '权游', 'Game of Thrones', '冰与火之歌'],
  },
  {
    slug: 'ep52-jurassic-park', episode: 'ep52', title: 'Jurassic Park Theme', titleZh: '侏罗纪公园主题曲',
    composer: 'John Williams (1993)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['侏罗纪公园', 'Jurassic Park', '约翰威廉姆斯'],
  },
  {
    slug: 'ep53-across-the-stars', episode: 'ep53', title: 'Across the Stars', titleZh: '星球大战（穿越星际）',
    composer: 'John Williams (2002)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['星球大战', '星战', 'Star Wars', '约翰威廉姆斯'],
  },
  {
    slug: 'ep54-godfather-waltz', episode: 'ep54', title: 'Godfather Waltz', titleZh: '教父华尔兹',
    composer: 'Nino Rota (1972)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['教父', 'The Godfather', '尼诺罗塔'],
  },
  {
    slug: 'ep55-cinema-paradiso', episode: 'ep55', title: 'Cinema Paradiso Love Theme', titleZh: '天堂电影院（爱之主题）',
    composer: 'Ennio Morricone (1988)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['天堂电影院', 'Cinema Paradiso', '莫里康内'],
  },
  {
    slug: 'ep56-always-with-me', episode: 'ep56', title: 'Always With Me', titleZh: '千与千寻（永远同在）',
    composer: 'Yumi Kimura (2001)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['千与千寻', '永远同在', '宫崎骏', '吉卜力', 'Itsumo Nando Demo'],
  },
  {
    slug: 'ep57-path-of-the-wind', episode: 'ep57', title: 'Path of the Wind', titleZh: '龙猫（风之甬道）',
    composer: 'Joe Hisaishi (1988)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['龙猫', '风之甬道', '久石让', '宫崎骏', '吉卜力', 'Totoro'],
  },
  {
    slug: 'ep58-ashitaka-and-san', episode: 'ep58', title: 'Ashitaka and San', titleZh: '幽灵公主（阿席达卡与珊）',
    composer: 'Joe Hisaishi (1997)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['幽灵公主', '久石让', '宫崎骏', '吉卜力', 'Princess Mononoke'],
  },
  {
    slug: 'ep59-sparkle', episode: 'ep59', title: 'Sparkle', titleZh: '你的名字（Sparkle）',
    composer: 'Yojiro Noda (2016)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['你的名字', '新海诚', 'RADWIMPS', '火花', 'Your Name'],
  },
  {
    slug: 'ep60-suzume', episode: 'ep60', title: 'Suzume', titleZh: '铃芽之旅（Suzume）',
    composer: 'Yojiro Noda (2022)', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['铃芽之旅', '铃芽户缔', '新海诚', 'RADWIMPS'],
  },
  {
    slug: 'ep61-sadness-and-sorrow', episode: 'ep61', title: 'Sadness and Sorrow', titleZh: '火影忍者（哀与愁）',
    composer: 'Toshio Masuda', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['火影忍者', '火影', 'Naruto', '哀与愁', '増田俊郎'],
  },
  {
    slug: 'ep62-vogel-im-kafig', episode: 'ep62', title: 'Vogel im Käfig', titleZh: '进击的巨人（笼中鸟）',
    composer: 'Hiroyuki Sawano', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['进击的巨人', '泽野弘之', 'Attack on Titan', '笼中鸟'],
  },
  {
    slug: 'ep63-kamado-tanjiro-no-uta', episode: 'ep63', title: 'Kamado Tanjiro no Uta', titleZh: '鬼灭之刃（灶门炭治郎之歌）',
    composer: 'Go Shiina', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['鬼灭之刃', '炭治郎之歌', '椎名豪', 'Demon Slayer'],
  },
  {
    slug: 'ep64-zeldas-lullaby', episode: 'ep64', title: "Zelda's Lullaby", titleZh: '塞尔达传说（塞尔达摇篮曲）',
    composer: 'Koji Kondo', category: 'film', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['塞尔达', '塞尔达传说', 'Zelda', '近藤浩治', '任天堂'],
  },
  {
    slug: 'ep65-ballade-pour-adeline', episode: 'ep65', title: 'Ballade pour Adeline', titleZh: '水边的阿狄丽娜',
    composer: 'Paul de Senneville / Olivier Toussaint', category: 'pop', bars: 0, notes: 0, durationSec: 0,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2, formats: ['PDF'],
    aliases: ['理查德克莱德曼', '克莱德曼', 'Richard Clayderman', '阿狄丽娜', '致爱德琳'],
  },
];

export function findMusicScore(slug: string): MusicScore | undefined {
  return musicScores.find((s) => s.slug === slug);
}

export function getPublishedMusicScores(): MusicScore[] {
  return musicScores;
}

export function scoreDownloads(score: MusicScore, assetBase = '/music-scores') {
  const base = assetBase.trim().replace(/\/+$/, '') || '/music-scores';
  const available = new Set<MusicFormat>(score.formats ?? ['PDF', 'MusicXML', 'MIDI']);
  const all = [
    {
      kind: 'PDF' as const,
      href: `${base}/${score.slug}-score.pdf`,
      hint: { zh: '适合打印与平板阅读', en: 'Best for printing & tablets' },
    },
    {
      kind: 'MusicXML' as const,
      href: `${base}/${score.slug}.musicxml`,
      hint: { zh: 'MuseScore / Dorico 可编辑', en: 'Editable in MuseScore / Dorico' },
    },
    {
      kind: 'MIDI' as const,
      href: `${base}/${score.slug}.mid`,
      hint: { zh: 'Synthesia / DAW 跟练', en: 'Practice in Synthesia / DAW' },
    },
  ];
  return all.filter((item) => available.has(item.kind));
}

export function formatScoreDuration(durationSec: number): string | null {
  if (!durationSec || durationSec <= 0) return null;
  const mins = Math.floor(durationSec / 60);
  const secs = Math.round(durationSec % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function categoryLabel(category: MusicCategory, zh: boolean): string {
  const entry = musicCategories.find((item) => item.id === category);
  return entry ? (zh ? entry.label.zh : entry.label.en) : category;
}
