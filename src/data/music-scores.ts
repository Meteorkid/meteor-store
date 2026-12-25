export type MusicScore = {
  slug: string;
  episode: string;
  title: string;
  titleZh: string;
  composer: string;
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

/** 音乐专区曲谱的唯一数据源。只公开公版曲目的完整谱下载；
 * 非公版曲目（如 ep04 坂本龙一）只列视频介绍，不放谱面/MIDI/MusicXML。 */
export const musicScores: MusicScore[] = [
  {
    slug: 'ep15-carol-of-the-bells', episode: 'ep15', title: 'Carol of the Bells', titleZh: '钟声颂歌',
    composer: 'Mykola Leontovych (1914)', bars: 68, notes: 590, durationSec: 120.9,
    keySignature: { zh: 'G 小调', en: 'G minor' }, timeSignature: '3/4',
    difficulty: { zh: '中高级', en: 'Intermediate–Advanced' }, status: 'published', pages: 3,
    videoUrl: 'https://www.bilibili.com/video/BV1TzSsz4ETU',
  },
  {
    slug: 'ep16-silent-night', episode: 'ep16', title: 'Silent Night', titleZh: '平安夜',
    composer: 'Franz Gruber (1818)', bars: 36, notes: 278, durationSec: 98.5,
    keySignature: { zh: '降 B 大调', en: 'B♭ major' }, timeSignature: '6/8',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
    videoUrl: 'https://www.bilibili.com/video/BV1rYSxzJEpR',
  },
  {
    slug: 'ep17-jingle-bells', episode: 'ep17', title: 'Jingle Bells', titleZh: '铃儿响叮当',
    composer: 'James Pierpont (1857)', bars: 48, notes: 554, durationSec: 102.8,
    keySignature: { zh: 'G 大调', en: 'G major' }, timeSignature: '4/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 3,
    videoUrl: 'https://www.bilibili.com/video/BV1RjSazsEY6',
  },
  {
    slug: 'ep18-we-wish-you-a-merry-christmas', episode: 'ep18', title: 'We Wish You a Merry Christmas', titleZh: '圣诞祝福',
    composer: 'Traditional English carol', bars: 32, notes: 242, durationSec: 61.5,
    keySignature: { zh: 'C 大调', en: 'C major' }, timeSignature: '3/4',
    difficulty: { zh: '初级', en: 'Easy' }, status: 'published', pages: 1,
  },
  {
    slug: 'ep19-deck-the-halls', episode: 'ep19', title: 'Deck the Halls', titleZh: '装点大厅',
    composer: 'Traditional Welsh melody', bars: 36, notes: 405, durationSec: 72.5,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep20-o-christmas-tree', episode: 'ep20', title: 'O Christmas Tree', titleZh: '圣诞树',
    composer: 'Traditional German carol', bars: 32, notes: 280, durationSec: 68.0,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '3/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'published', pages: 2,
  },
  {
    slug: 'ep21-joy-to-the-world', episode: 'ep21', title: 'Joy to the World', titleZh: '普世欢腾',
    composer: 'Lowell Mason / G. F. Handel (attrib.)', bars: 30, notes: 331, durationSec: 74.7,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'coming-soon',
  },
  {
    slug: 'ep22-the-first-noel', episode: 'ep22', title: 'The First Noel', titleZh: '天使歌唱在高天',
    composer: 'Traditional English carol', bars: 50, notes: 371, durationSec: 91.8,
    keySignature: { zh: 'D 大调', en: 'D major' }, timeSignature: '3/4',
    difficulty: { zh: '初级至中级', en: 'Easy–Intermediate' }, status: 'coming-soon',
  },
  {
    slug: 'ep23-o-holy-night', episode: 'ep23', title: 'O Holy Night', titleZh: '圣洁之夜',
    composer: 'Adolphe Adam (1847)', bars: 32, notes: 290, durationSec: 86.0,
    keySignature: { zh: '降 E 大调', en: 'E♭ major' }, timeSignature: '6/8',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'coming-soon',
  },
  {
    slug: 'ep24-hark-the-herald-angels-sing', episode: 'ep24', title: 'Hark! The Herald Angels Sing', titleZh: '听啊天使高声唱',
    composer: 'Felix Mendelssohn (1840)', bars: 40, notes: 394, durationSec: 86.2,
    keySignature: { zh: 'F 大调', en: 'F major' }, timeSignature: '4/4',
    difficulty: { zh: '中级', en: 'Intermediate' }, status: 'coming-soon',
  },
  {
    slug: 'ep04-merry-christmas-mr-lawrence', episode: 'ep04', title: 'Merry Christmas Mr. Lawrence', titleZh: '圣诞快乐，劳伦斯先生',
    composer: 'Ryuichi Sakamoto', bars: 0, notes: 0, durationSec: 254.7,
    keySignature: { zh: '—', en: '—' }, timeSignature: '—',
    difficulty: { zh: '高级', en: 'Advanced' }, status: 'video-only',
    videoUrl: 'https://www.bilibili.com/video/BV1RkSWzvEEH',
  },
];

export function findMusicScore(slug: string): MusicScore | undefined {
  return musicScores.find((s) => s.slug === slug);
}

export function scoreDownloads(score: MusicScore) {
  if (score.status !== 'published') return [];
  return [
    { kind: 'PDF', href: `/music-scores/${score.slug}-score.pdf` },
    { kind: 'MusicXML', href: `/music-scores/${score.slug}.musicxml` },
    { kind: 'MIDI', href: `/music-scores/${score.slug}.mid` },
  ];
}
