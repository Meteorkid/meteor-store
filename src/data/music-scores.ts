export type MusicCategory = 'christmas' | 'classical' | 'film' | 'pop';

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
  status: 'published' | 'coming-soon' | 'video-only';
  pages?: number;
  videoUrl?: string;
};

export const musicCategories: ReadonlyArray<{
  id: MusicCategory;
  label: { zh: string; en: string };
}> = [
  { id: 'christmas', label: { zh: '圣诞颂歌', en: 'Christmas' } },
  { id: 'classical', label: { zh: '古典名曲', en: 'Classical' } },
  { id: 'film', label: { zh: '影视与游戏', en: 'Film & Game' } },
  { id: 'pop', label: { zh: '流行与现代', en: 'Modern & Pop' } },
];

/**
 * 音乐专区曲谱的唯一数据源。
 * 只公开公版曲目的完整谱面、PDF、MusicXML 与 MIDI 下载；
 * 非公版曲目仅展示曲目信息与视频入口，不放谱面或音频源文件。
 */
export const musicScores: MusicScore[] = [
  // —— 公版曲目（完整谱面开放下载） ——
  {
    slug: 'ep43-bach-prelude-bwv846', episode: 'ep43', title: 'Prelude in C major, BWV 846', titleZh: 'C 大调前奏曲',
    composer: 'J. S. Bach (1722)', category: 'classical', bars: 70, notes: 820, durationSec: 114.6,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 4,
  },
  {
    slug: 'ep44-pathetique-2nd', episode: 'ep44', title: 'Pathétique Sonata, 2nd mov.', titleZh: '悲怆奏鸣曲第二乐章',
    composer: 'Ludwig van Beethoven (1798)', category: 'classical', bars: 36, notes: 316, durationSec: 110.4,
    keySignature: { zh: '降 A 大调', en: 'A♭ major' }, timeSignature: '3/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep15-carol-of-the-bells', episode: 'ep15', title: 'Carol of the Bells', titleZh: '钟声颂歌',
    composer: 'Mykola Leontovych (1914)', category: 'christmas', bars: 68, notes: 590, durationSec: 120.9,
    keySignature: { zh: 'G 小调', en: 'G minor' }, timeSignature: '3/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 3,
    videoUrl: 'https://www.bilibili.com/video/BV1TzSsz4ETU',
  },
  {
    slug: 'ep16-silent-night', episode: 'ep16', title: 'Silent Night', titleZh: '平安夜',
    composer: 'Franz Gruber (1818)', category: 'christmas', bars: 36, notes: 278, durationSec: 98.5,
    keySignature: { zh: '降 B 大调', en: 'B♭ major' }, timeSignature: '6/8',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    videoUrl: 'https://www.bilibili.com/video/BV1rYSxzJEpR',
  },
  {
    slug: 'ep17-jingle-bells', episode: 'ep17', title: 'Jingle Bells', titleZh: '铃儿响叮当',
    composer: 'James Pierpont (1857)', category: 'christmas', bars: 48, notes: 554, durationSec: 102.8,
    keySignature: { zh: 'G 大调', en: 'G major' }, timeSignature: '4/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 3,
    videoUrl: 'https://www.bilibili.com/video/BV1RjSazsEY6',
  },
  {
    slug: 'ep18-we-wish-you-a-merry-christmas', episode: 'ep18', title: 'We Wish You a Merry Christmas', titleZh: '圣诞祝福',
    composer: 'Traditional English carol', category: 'christmas', bars: 32, notes: 242, durationSec: 61.5,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '3/4',
    difficulty: { zh: '初级', en: 'Easy' }, status: 'published', pages: 1,
  },
  {
    slug: 'ep19-deck-the-halls', episode: 'ep19', title: 'Deck the Halls', titleZh: '装点大厅',
    composer: 'Traditional Welsh melody', category: 'christmas', bars: 36, notes: 405, durationSec: 72.5,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep20-o-christmas-tree', episode: 'ep20', title: 'O Christmas Tree', titleZh: '圣诞树',
    composer: 'Traditional German carol', category: 'christmas', bars: 32, notes: 280, durationSec: 68.0,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '3/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep21-joy-to-the-world', episode: 'ep21', title: 'Joy to the World', titleZh: '普世欢腾',
    composer: 'Lowell Mason / G. F. Handel (attrib.)', category: 'christmas', bars: 30, notes: 331, durationSec: 102.0,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep22-the-first-noel', episode: 'ep22', title: 'The First Noel', titleZh: '首个圣诞夜',
    composer: 'Traditional English carol', category: 'christmas', bars: 50, notes: 371, durationSec: 127.5,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '3/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep23-o-holy-night', episode: 'ep23', title: 'O Holy Night', titleZh: '圣洁之夜',
    composer: 'Adolphe Adam (1847)', category: 'christmas', bars: 32, notes: 290, durationSec: 81.6,
    keySignature: { zh: '降 E 大调', en: 'E♭ major' }, timeSignature: '6/8',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep24-hark-the-herald-angels-sing', episode: 'ep24', title: 'Hark! The Herald Angels Sing', titleZh: '听啊天使高声唱',
    composer: 'Felix Mendelssohn (1840)', category: 'christmas', bars: 40, notes: 394, durationSec: 136.0,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
  },

  // —— 非公版曲目（仅展示曲目信息 / 视频入口，不公开下载） ——
  {
    slug: 'ep04-merry-christmas-mr-lawrence', episode: 'ep04', title: 'Merry Christmas Mr. Lawrence', titleZh: '圣诞快乐，劳伦斯先生',
    composer: 'Ryuichi Sakamoto', category: 'film', bars: 0, notes: 0, durationSec: 254.7,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '高级', en: 'Advanced' }, status: 'video-only',
    videoUrl: 'https://www.bilibili.com/video/BV1RkSWzvEEH',
  },
  {
    slug: 'ep25-mia-sebastian-theme', episode: 'ep25', title: "Mia & Sebastian's Theme", titleZh: '爱乐之城主题',
    composer: 'Justin Hurwitz (2016)', category: 'film', bars: 40, notes: 396, durationSec: 0,
    keySignature: { zh: 'D 小调', en: 'D minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep26-merry-go-round-of-life', episode: 'ep26', title: 'Merry-Go-Round of Life', titleZh: '哈尔的移动城堡',
    composer: 'Joe Hisaishi (2004)', category: 'film', bars: 48, notes: 294, durationSec: 0,
    keySignature: { zh: 'G 小调', en: 'G minor' }, timeSignature: '3/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep27-comptine', episode: 'ep27', title: "Comptine d'un autre été", titleZh: '天使爱美丽',
    composer: 'Yann Tiersen (2001)', category: 'film', bars: 40, notes: 425, durationSec: 0,
    keySignature: { zh: 'E 小调', en: 'E minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep28-city-of-stars', episode: 'ep28', title: 'City of Stars', titleZh: '星星之城',
    composer: 'Justin Hurwitz (2016)', category: 'film', bars: 32, notes: 356, durationSec: 0,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep29-one-summers-day', episode: 'ep29', title: "One Summer's Day", titleZh: '千与千寻',
    composer: 'Joe Hisaishi (2001)', category: 'film', bars: 32, notes: 314, durationSec: 0,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep30-experience', episode: 'ep30', title: 'Experience', titleZh: 'Experience',
    composer: 'Ludovico Einaudi (2013)', category: 'pop', bars: 48, notes: 510, durationSec: 0,
    keySignature: { zh: '升 F 小调', en: 'F♯ minor' }, timeSignature: '4/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'video-only',
  },
  {
    slug: 'ep31-cornfield-chase', episode: 'ep31', title: 'Cornfield Chase', titleZh: '星际穿越',
    composer: 'Hans Zimmer (2014)', category: 'film', bars: 40, notes: 396, durationSec: 0,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep32-hedwigs-theme', episode: 'ep32', title: "Hedwig's Theme", titleZh: '哈利·波特',
    composer: 'John Williams (2001)', category: 'film', bars: 36, notes: 246, durationSec: 0,
    keySignature: { zh: 'E 小调', en: 'E minor' }, timeSignature: '3/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep33-flower-dance', episode: 'ep33', title: 'Flower Dance', titleZh: '花之舞',
    composer: 'DJ Okawari', category: 'pop', bars: 40, notes: 415, durationSec: 0,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '4/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'video-only',
  },
  {
    slug: 'ep34-nuvole-bianche', episode: 'ep34', title: 'Nuvole Bianche', titleZh: '白云',
    composer: 'Ludovico Einaudi (2004)', category: 'pop', bars: 40, notes: 340, durationSec: 0,
    keySignature: { zh: 'F 小调', en: 'F minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep35-hes-a-pirate', episode: 'ep35', title: "He's a Pirate", titleZh: '加勒比海盗',
    composer: 'Klaus Badelt / Hans Zimmer (2003)', category: 'film', bars: 48, notes: 438, durationSec: 0,
    keySignature: { zh: 'D 小调', en: 'D minor' }, timeSignature: '6/8',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'video-only',
  },
  {
    slug: 'ep36-kiss-the-rain', episode: 'ep36', title: 'Kiss the Rain', titleZh: '雨的印记',
    composer: 'Yiruma (2001)', category: 'pop', bars: 40, notes: 405, durationSec: 0,
    keySignature: { zh: '降 A 大调', en: 'A♭ major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep37-to-zanarkand', episode: 'ep37', title: 'To Zanarkand', titleZh: '最终幻想 X',
    composer: 'Nobuo Uematsu (2001)', category: 'film', bars: 40, notes: 400, durationSec: 0,
    keySignature: { zh: 'E 小调', en: 'E minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep38-una-mattina', episode: 'ep38', title: 'Una Mattina', titleZh: '清晨',
    composer: 'Ludovico Einaudi (2004)', category: 'pop', bars: 40, notes: 379, durationSec: 0,
    keySignature: { zh: 'F 小调', en: 'F minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep39-time-inception', episode: 'ep39', title: 'Time', titleZh: '盗梦空间',
    composer: 'Hans Zimmer (2010)', category: 'film', bars: 56, notes: 518, durationSec: 0,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep40-aeriths-theme', episode: 'ep40', title: "Aerith's Theme", titleZh: '最终幻想 VII',
    composer: 'Nobuo Uematsu (1997)', category: 'film', bars: 40, notes: 393, durationSec: 0,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep41-hallelujah', episode: 'ep41', title: 'Hallelujah', titleZh: '哈利路亚',
    composer: 'Leonard Cohen (1984)', category: 'pop', bars: 54, notes: 526, durationSec: 0,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '6/8',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep42-someone-like-you', episode: 'ep42', title: 'Someone Like You', titleZh: 'Someone Like You',
    composer: 'Adele Adkins / Dan Wilson (2011)', category: 'pop', bars: 48, notes: 563, durationSec: 0,
    keySignature: { zh: 'A 大调', en: 'A major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
  {
    slug: 'ep45-carrying-you', episode: 'ep45', title: 'Carrying You', titleZh: '天空之城',
    composer: 'Joe Hisaishi (1986)', category: 'film', bars: 38, notes: 437, durationSec: 0,
    keySignature: { zh: 'A 小调', en: 'A minor' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'video-only',
  },
];

export function findMusicScore(slug: string): MusicScore | undefined {
  return musicScores.find((s) => s.slug === slug);
}

export function getPublishedMusicScores(): MusicScore[] {
  return musicScores.filter((s) => s.status === 'published');
}

export function scoreDownloads(score: MusicScore) {
  if (score.status !== 'published') return [];
  return [
    {
      kind: 'PDF',
      href: `/music-scores/${score.slug}-score.pdf`,
      hint: { zh: '适合打印与平板阅读', en: 'Best for printing & tablets' },
    },
    {
      kind: 'MusicXML',
      href: `/music-scores/${score.slug}.musicxml`,
      hint: { zh: 'MuseScore / Dorico 可编辑', en: 'Editable in MuseScore / Dorico' },
    },
    {
      kind: 'MIDI',
      href: `/music-scores/${score.slug}.mid`,
      hint: { zh: 'Synthesia / DAW 跟练', en: 'Practice in Synthesia / DAW' },
    },
  ];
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
