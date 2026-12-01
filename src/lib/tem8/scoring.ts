import type {
  Tem8AnswerMap, Tem8Grade, Tem8Paper, Tem8PartKey, Tem8PartResult, Tem8Text,
} from './types';

/** 五个部分的分值与题号，和正式试卷一致；客观题合计 65 分，主观题 35 分。 */
export const TEM8_PART_META: readonly {
  key: Tem8PartKey;
  label: Tem8Text;
  range: string;
  maxScore: number;
  pointsPerQuestion: number;
}[] = [
  { key: 'listeningA', label: { zh: '听力 · 讲座填空', en: 'Listening · Mini-lecture' }, range: '1–15', maxScore: 15, pointsPerQuestion: 1 },
  { key: 'listeningB', label: { zh: '听力 · 会话选择', en: 'Listening · Interview' }, range: '16–25', maxScore: 10, pointsPerQuestion: 1 },
  { key: 'readingA', label: { zh: '阅读 · 多项选择', en: 'Reading · Multiple choice' }, range: '26–39', maxScore: 14, pointsPerQuestion: 1 },
  { key: 'readingB', label: { zh: '阅读 · 简答', en: 'Reading · Short answer' }, range: '40–47', maxScore: 16, pointsPerQuestion: 2 },
  { key: 'languageUsage', label: { zh: '语言知识 · 改错', en: 'Language usage · Proofreading' }, range: '48–57', maxScore: 10, pointsPerQuestion: 1 },
];

export const TEM8_OBJECTIVE_MAX = TEM8_PART_META.reduce((sum, part) => sum + part.maxScore, 0);

/** 大小写、首尾标点、连续空格都不该决定对错；词形与拼写仍然要自己写对。 */
export function normalizeTem8Answer(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[\s.,;:!?"'()[\]-]+|[\s.,;:!?"'()[\]-]+$/g, '');
}

export function isTem8AnswerAccepted(accepted: string[], given: string): boolean {
  const normalized = normalizeTem8Answer(given);
  if (!normalized) return false;
  return accepted.some(answer => normalizeTem8Answer(answer) === normalized);
}

export function gradeTem8Paper(paper: Tem8Paper, answers: Tem8AnswerMap): Tem8Grade {
  const results: Record<number, boolean> = {};
  const parts: Tem8PartResult[] = [];

  const addPart = (
    key: Tem8PartKey,
    items: { number: number; accepted: string[]; points: number }[],
  ) => {
    const meta = TEM8_PART_META.find(part => part.key === key)!;
    let score = 0;
    let correct = 0;
    for (const item of items) {
      const ok = isTem8AnswerAccepted(item.accepted, answers[String(item.number)] ?? '');
      results[item.number] = ok;
      if (ok) {
        correct += 1;
        score += item.points;
      }
    }
    parts.push({ key, score, maxScore: meta.maxScore, correct, total: items.length });
  };

  addPart('listeningA', paper.listening.sectionA.blanks.map(blank => ({
    number: blank.number, accepted: blank.answers, points: 1,
  })));
  addPart('listeningB', paper.listening.sectionB.questions.map(question => ({
    number: question.number, accepted: [question.answer], points: 1,
  })));
  addPart('readingA', paper.reading.sectionA.flatMap(passage => passage.questions).map(question => ({
    number: question.number, accepted: [question.answer], points: 1,
  })));
  addPart('readingB', paper.reading.sectionB.questions.map(question => ({
    number: question.number, accepted: question.answers, points: 2,
  })));
  addPart('languageUsage', paper.languageUsage.lines.map(line => ({
    number: line.number, accepted: line.answers, points: 1,
  })));

  const objectiveScore = parts.reduce((sum, part) => sum + part.score, 0);
  return { parts, results, objectiveScore, objectiveMax: TEM8_OBJECTIVE_MAX };
}

export function countAnsweredTem8(paper: Tem8Paper, answers: Tem8AnswerMap): { answered: number; total: number } {
  const numbers = [
    ...paper.listening.sectionA.blanks.map(blank => blank.number),
    ...paper.listening.sectionB.questions.map(question => question.number),
    ...paper.reading.sectionA.flatMap(passage => passage.questions.map(question => question.number)),
    ...paper.reading.sectionB.questions.map(question => question.number),
    ...paper.languageUsage.lines.map(line => line.number),
  ];
  return {
    answered: numbers.filter(number => (answers[String(number)] ?? '').trim().length > 0).length,
    total: numbers.length,
  };
}

export function formatTem8Clock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const rest = safe % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`
    : `${minutes}:${String(rest).padStart(2, '0')}`;
}
