import { describe, expect, it } from 'vitest';
import { tem8Papers } from '@/data/tem8';
import {
  countAnsweredTem8, gradeTem8Paper, isTem8AnswerAccepted, normalizeTem8Answer, TEM8_OBJECTIVE_MAX,
} from '@/lib/tem8/scoring';
import type { Tem8AnswerMap, Tem8Paper } from '@/lib/tem8/types';

const paper = tem8Papers[0];

function numberRange(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

/** 按标准答案填满整卷，用来验证满分口径。 */
function fullMarkAnswers(target: Tem8Paper): Tem8AnswerMap {
  const answers: Tem8AnswerMap = {};
  target.listening.sectionA.blanks.forEach(blank => { answers[String(blank.number)] = blank.answers[0]; });
  target.listening.sectionB.questions.forEach(question => { answers[String(question.number)] = question.answer; });
  target.reading.sectionA.flatMap(passage => passage.questions).forEach(question => { answers[String(question.number)] = question.answer; });
  target.reading.sectionB.questions.forEach(question => { answers[String(question.number)] = question.answers[0]; });
  target.languageUsage.lines.forEach(line => { answers[String(line.number)] = line.answers[0]; });
  return answers;
}

describe('专八整卷数据', () => {
  it('至少有一套卷子，slug 不重复', () => {
    expect(tem8Papers.length).toBeGreaterThanOrEqual(1);
    expect(new Set(tem8Papers.map(item => item.slug)).size).toBe(tem8Papers.length);
    expect(new Set(tem8Papers.map(item => item.code)).size).toBe(tem8Papers.length);
  });

  it('卷面参数与正式考试一致', () => {
    expect(paper.durationMinutes).toBe(150);
    expect(paper.totalScore).toBe(100);
    expect(TEM8_OBJECTIVE_MAX).toBe(65);
  });

  it('听力讲座有 15 个空，题号 1–15，每个空在提纲里出现且只出现一次', () => {
    const blanks = paper.listening.sectionA.blanks;
    expect(blanks.map(blank => blank.number)).toEqual(numberRange(1, 15));
    blanks.forEach(blank => {
      expect(blank.answers.length).toBeGreaterThan(0);
      blank.answers.forEach(answer => expect(answer.trim().split(/\s+/)).toHaveLength(1));
    });

    const referenced: number[] = [];
    paper.listening.sectionA.rows.forEach(row => {
      row.cells.forEach(cell => {
        if (typeof cell !== 'string') referenced.push(cell.blank);
      });
    });
    expect(referenced.sort((a, b) => a - b)).toEqual(numberRange(1, 15));
  });

  it('听力会话有 10 道单选，题号 16–25', () => {
    const questions = paper.listening.sectionB.questions;
    expect(questions.map(question => question.number)).toEqual(numberRange(16, 25));
    questions.forEach(question => {
      expect(question.options.map(option => option.key)).toEqual(['A', 'B', 'C', 'D']);
      expect(question.options.map(option => option.key)).toContain(question.answer);
    });
  });

  it('阅读 Section A 共 14 题，题号 26–39；Section B 共 8 题，题号 40–47', () => {
    const questions = paper.reading.sectionA.flatMap(passage => passage.questions);
    expect(paper.reading.sectionA).toHaveLength(3);
    expect(questions.map(question => question.number)).toEqual(numberRange(26, 39));
    questions.forEach(question => {
      expect(question.options).toHaveLength(4);
      expect(question.options.map(option => option.key)).toContain(question.answer);
    });

    expect(paper.reading.sectionB.questions.map(question => question.number)).toEqual(numberRange(40, 47));
    paper.reading.sectionB.questions.forEach(question => {
      expect(question.maxWords).toBe(10);
      expect(question.answers.length).toBeGreaterThan(0);
      question.answers.forEach(answer => {
        expect(answer.trim().split(/\s+/).length).toBeLessThanOrEqual(10);
      });
    });
  });

  it('语言知识 10 行，题号 48–57，每行都有改正答案', () => {
    expect(paper.languageUsage.lines.map(line => line.number)).toEqual(numberRange(48, 57));
    paper.languageUsage.lines.forEach(line => {
      expect(line.answers.length).toBeGreaterThan(0);
      expect(['replace', 'insert', 'delete']).toContain(line.fix);
    });
  });

  it('翻译原文 100–200 字，写作范文不少于 300 词', () => {
    const characters = Array.from(paper.translation.source).filter(char => /[\u4e00-\u9fff]/.test(char)).length;
    expect(characters).toBeGreaterThanOrEqual(100);
    expect(characters).toBeLessThanOrEqual(200);
    expect(paper.writing.minWords).toBe(300);
    expect(paper.writing.sample.trim().split(/\s+/).length).toBeGreaterThanOrEqual(300);
  });

  it('空卷 0 分，标准答案满分 65', () => {
    const empty = gradeTem8Paper(paper, {});
    expect(empty.objectiveScore).toBe(0);
    expect(empty.parts.map(part => part.total)).toEqual([15, 10, 14, 8, 10]);

    const full = gradeTem8Paper(paper, fullMarkAnswers(paper));
    expect(full.objectiveScore).toBe(TEM8_OBJECTIVE_MAX);
    expect(full.parts.map(part => part.score)).toEqual([15, 10, 14, 16, 10]);
  });

  it('大小写、首尾标点与多余空格不影响判断', () => {
    expect(normalizeTem8Answer('  Rapidly. ')).toBe('rapidly');
    expect(isTem8AnswerAccepted(['rapidly'], 'RAPIDLY')).toBe(true);
    expect(isTem8AnswerAccepted(['the'], ' the ')).toBe(true);
    expect(isTem8AnswerAccepted(['the'], 'a')).toBe(false);
  });

  it('已答题数统计只算客观题 57 题', () => {
    expect(countAnsweredTem8(paper, {}).total).toBe(57);
    expect(countAnsweredTem8(paper, { 1: 'accommodation' }).answered).toBe(1);
  });
});
