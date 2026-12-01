import type { Tem8Paper } from '@/lib/tem8/types';
import { sectionA, sectionB } from './listening';
import { passageOne, passageTwo, passageThree, sectionB as readingSectionB } from './reading';
import { languageUsage } from './language-usage';
import { translation, writing } from './translation-writing';

/**
 * Mock Paper 01。
 *
 * 全部语料为原创，按 2016 年改革后的 TEM-8 题型与分值编排：
 * 听力 25 题 25 分、阅读 22 题 30 分、语言知识 10 题 10 分、
 * 汉译英 15 分、写作 20 分；150 分钟，满分 100。
 */
export const mockPaperOne: Tem8Paper = {
  slug: 'mock-01',
  code: 'TEM8-MOCK-01',
  title: { zh: '英语专业八级全真模拟卷（一）', en: 'TEM-8 Mock Paper One' },
  subtitle: { zh: '按 2016 年改革后正式题型编写', en: 'Built to the post-2016 official format' },
  year: 2026,
  series: 'mock',
  durationMinutes: 150,
  totalScore: 100,
  description: {
    zh: '一套完整的 150 分钟整卷：讲座填空、会话选择、三篇阅读、八道简答、十处改错、一段汉译英与一篇不少于 300 词的作文。客观题自动判分，主观题提供参考译文、范文与自评标准。',
    en: 'A complete 150-minute paper: a lecture gap-fill, an interview, three reading passages, eight short answers, ten proofreading items, a Chinese-to-English translation and a 300-word essay. Objective sections are marked automatically; reference answers and self-assessment bands are provided for the rest.',
  },
  listening: { sectionA, sectionB },
  reading: {
    sectionA: [passageOne, passageTwo, passageThree],
    sectionB: readingSectionB,
  },
  languageUsage,
  translation,
  writing,
  provenance: {
    zh: '本卷为原创模拟题，依照英语专业八级考试大纲的题型、题量与分值编写；不含任何历年真题原文。真题版权归考试机构所有。',
    en: 'This is an original mock paper written to the TEM-8 syllabus and format. It contains no past-paper text; copyright in past papers belongs to the examining body.',
  },
};
