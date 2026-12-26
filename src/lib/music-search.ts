import { pinyin } from 'pinyin-pro';
import { categoryLabel, type MusicScore } from '@/data/music-scores';

function normalize(value: string): string {
  return value.toLowerCase().replace(/[\s'’.,!?·\-_:;()（）《》/]+/g, '');
}

function toPinyinFull(value: string): string {
  return pinyin(value, { toneType: 'none', type: 'array' }).join('').toLowerCase();
}

function toPinyinInitials(value: string): string {
  return pinyin(value, { pattern: 'first', toneType: 'none', type: 'array' }).join('').toLowerCase();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  let curr = new Array<number>(n + 1);
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      curr[j] =
        a[i - 1] === b[j - 1]
          ? prev[j - 1]
          : 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[n];
}

function isSubsequence(needle: string, haystack: string): boolean {
  if (!needle || needle.length > haystack.length) return false;
  let i = 0;
  for (let j = 0; j < haystack.length && i < needle.length; j++) {
    if (needle[i] === haystack[j]) i++;
  }
  return i === needle.length;
}

function isLatin(term: string): boolean {
  return /^[a-z0-9]+$/.test(term);
}

function hasCjk(term: string): boolean {
  return /[\u4e00-\u9fff]/.test(term);
}

interface IndexedScore {
  score: MusicScore;
  episode: string;
  epNum: string;
  titleZh: string;
  titleEn: string;
  composer: string;
  haystack: string;
  haystackCompact: string;
  tokens: string[];
  pinyinFull: string;
  pinyinInitials: string;
}

const indexCache = new WeakMap<readonly MusicScore[], IndexedScore[]>();

function getIndexedScores(scores: readonly MusicScore[]): IndexedScore[] {
  const cached = indexCache.get(scores);
  if (cached) return cached;

  const built = scores.map((score) => {
    const epNum = score.episode.replace(/^ep0*/i, '') || '0';
    const rawParts = [
      score.episode,
      `ep${epNum}`,
      `第${epNum}期`,
      score.titleZh,
      score.title,
      score.composer,
      score.keySignature.zh,
      score.keySignature.en,
      score.timeSignature,
      score.difficulty.zh,
      score.difficulty.en,
      categoryLabel(score.category, true),
      categoryLabel(score.category, false),
      ...(score.aliases ?? []),
    ];
    const haystack = rawParts.join(' ').toLowerCase();
    const haystackCompact = normalize(haystack);
    const tokens = Array.from(
      new Set(
        haystack
          .split(/[\s'’.,!?·\-_:;()（）《》/]+/)
          .filter(Boolean),
      ),
    );
    const pinyinSource = `${score.titleZh} ${(score.aliases ?? []).join(' ')}`;
    return {
      score,
      episode: score.episode.toLowerCase(),
      epNum,
      titleZh: score.titleZh.toLowerCase(),
      titleEn: score.title.toLowerCase(),
      composer: score.composer.toLowerCase(),
      haystack,
      haystackCompact,
      tokens,
      pinyinFull: normalize(toPinyinFull(pinyinSource)),
      pinyinInitials: normalize(toPinyinInitials(pinyinSource)),
    };
  });

  indexCache.set(scores, built);
  return built;
}

function scoreSingleTerm(item: IndexedScore, rawTerm: string): { score: number; fuzzy: boolean } {
  const term = rawTerm.toLowerCase();
  const compact = normalize(term);
  if (!compact) return { score: 0, fuzzy: false };

  // 1. 期号直达（ep43 / 43 / 第43期）
  if (term === item.episode || compact === item.episode || compact === item.epNum || compact === `ep${item.epNum}`) {
    return { score: 120, fuzzy: false };
  }

  // 2. 精确 / 前缀 / 子串匹配
  if (item.titleZh === term || item.titleEn === term) return { score: 110, fuzzy: false };
  if (item.titleZh.startsWith(term) || item.titleEn.startsWith(term)) return { score: 90, fuzzy: false };
  if (item.titleZh.includes(term) || item.titleEn.includes(term)) return { score: 75, fuzzy: false };
  if (item.composer.includes(term)) return { score: 65, fuzzy: false };
  if (item.haystack.includes(term) || item.haystackCompact.includes(compact)) return { score: 55, fuzzy: false };

  // 3. 拼音全拼 / 首字母匹配
  if (isLatin(compact)) {
    if (item.pinyinInitials.startsWith(compact)) return { score: 60, fuzzy: false };
    if (item.pinyinInitials.includes(compact) && compact.length >= 2) return { score: 48, fuzzy: false };
    if (item.pinyinFull.includes(compact) && compact.length >= 2) return { score: 50, fuzzy: false };
  }

  // 4. 模糊匹配：编辑距离容错（拼写错误 / 繁简异字）
  const maxDist = compact.length >= 7 ? 2 : compact.length >= 4 ? 1 : hasCjk(compact) && compact.length >= 3 ? 1 : 0;
  if (maxDist > 0) {
    let best = 0;
    for (const token of item.tokens) {
      if (Math.abs(token.length - compact.length) > maxDist) continue;
      const d = levenshtein(compact, token);
      if (d <= maxDist) {
        best = Math.max(best, 34 - d * 8);
      }
    }
    // 拼音拼写差 1–2 个字母容错（如 beichuan / qianyv）
    if (isLatin(compact) && compact.length >= 5) {
      const pyLen = item.pinyinFull.length;
      if (pyLen >= compact.length - 1) {
        const d = levenshtein(compact, item.pinyinFull.slice(0, compact.length));
        if (d <= 1) best = Math.max(best, 26);
      }
    }
    // 中文滑动窗口（如 "天宫之城" → "天空之城"）
    if (hasCjk(compact) && hasCjk(item.titleZh)) {
      const hay = [...item.titleZh];
      const needleLen = [...compact].length;
      for (let len = Math.max(2, needleLen - maxDist); len <= needleLen + maxDist; len++) {
        for (let s = 0; s + len <= hay.length; s++) {
          const win = hay.slice(s, s + len).join('');
          const d = levenshtein(compact, win);
          if (d <= maxDist) best = Math.max(best, 32 - d * 8);
        }
      }
    }
    if (best > 0) return { score: best, fuzzy: true };
  }

  // 5. 有序子序列模糊兜底（如 "jnglbl" → "jinglebells"，"bchprld" → "bachprelude"）
  if (isLatin(compact) && compact.length >= 4 && isSubsequence(compact, item.haystackCompact)) {
    return { score: 18, fuzzy: true };
  }
  if (isLatin(compact) && compact.length >= 4 && isSubsequence(compact, item.pinyinFull)) {
    return { score: 16, fuzzy: true };
  }

  return { score: 0, fuzzy: false };
}

export interface MusicSearchResult {
  scores: MusicScore[];
  usedFuzzy: boolean;
}

/**
 * 音乐专区实时搜索：支持中英文曲名、作曲家、期号、调性、别名、拼音/首字母与模糊容错。
 */
export function searchMusicScores(scores: readonly MusicScore[], rawQuery: string): MusicSearchResult {
  const query = rawQuery.trim();
  if (!query) return { scores: [...scores], usedFuzzy: false };

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const indexed = getIndexedScores(scores);
  const matched: Array<{ score: MusicScore; rank: number; fuzzy: boolean }> = [];

  for (const item of indexed) {
    let total = 0;
    let fuzzy = false;
    let allHit = true;

    for (const term of terms) {
      const res = scoreSingleTerm(item, term);
      if (res.score <= 0) {
        allHit = false;
        break;
      }
      total += res.score;
      if (res.fuzzy) fuzzy = true;
    }

    if (allHit) {
      matched.push({ score: item.score, rank: total, fuzzy });
    }
  }

  matched.sort((a, b) => b.rank - a.rank || Number(a.fuzzy) - Number(b.fuzzy));
  return {
    scores: matched.map((m) => m.score),
    usedFuzzy: matched.some((m) => m.fuzzy),
  };
}
