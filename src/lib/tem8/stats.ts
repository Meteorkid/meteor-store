import type { Tem8Paper } from './types';

export function countTem8Words(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

/** 卷面统计：题量、听力词数、阅读词数，用于栏目卡片与页首标签。 */
export function tem8PaperStats(paper: Tem8Paper) {
  const listeningWords = [paper.listening.sectionA.script, paper.listening.sectionB.script]
    .flatMap(lines => lines.map(line => countTem8Words(line.text)))
    .reduce((sum, count) => sum + count, 0);
  const readingWords = [
    ...paper.reading.sectionA.flatMap(passage => passage.paragraphs),
    ...paper.reading.sectionB.paragraphs,
    paper.languageUsage.intro,
    paper.languageUsage.closing ?? '',
  ].reduce((sum, paragraph) => sum + countTem8Words(paragraph), 0);

  return {
    questions: 59,
    objectiveQuestions: 57,
    listeningWords,
    readingWords,
    totalWords: listeningWords + readingWords + countTem8Words(paper.writing.sample),
  };
}
