import type { Tem8Locale } from '@/lib/tem8/types';

/**
 * 专八栏目的中英文案。题面本身是英文；界面说明、解析与自评提示按语言切换。
 */

type Copy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  englishTitle: string;
  description: string;
  disclaimer: string;
  libraryCount: (count: number) => string;
  start: string;
  openPaper: string;
  original: string;
  minutes: (minutes: number) => string;
  questions: (count: number) => string;
  points: (marks: number) => string;
  words: (count: number) => string;
  structureTitle: string;
  structureNote: string;
  structureHead: { part: string; content: string; format: string; questions: string; score: string; time: string };
  structure: { part: string; content: string; format: string; questions: number; score: number; time: string }[];
  howTitle: string;
  howPoints: string[];
  backToLibrary: string;
  paperBadge: string;
  objectiveBadge: string;
  timer: string;
  pause: string;
  resume: string;
  submit: string;
  submitConfirm: string;
  reset: string;
  resetConfirm: string;
  answered: string;
  answeredCount: (answered: number, total: number) => string;
  submittedLabel: string;
  objectiveScore: string;
  objectiveHint: string;
  selfScore: string;
  selfHint: string;
  translationScore: string;
  writingScore: string;
  total: string;
  notScored: string;
  partTabs: { listeningA: string; listeningB: string; readingA: string; readingB: string; languageUsage: string; translation: string; writing: string };
  partHeadings: { listeningA: string; listeningB: string; readingA: string; readingB: string; languageUsage: string; translation: string; writing: string };
  listeningAPrompt: string;
  listeningBPrompt: string;
  readingAPrompt: string;
  readingBPrompt: string;
  languagePrompt: string;
  translationPrompt: string;
  writingPrompt: string;
  showScript: string;
  hideScript: string;
  scriptLocked: string;
  playAudio: string;
  stopAudio: string;
  audioUnsupported: string;
  blankLabel: (number: number) => string;
  correctAnswer: string;
  yourAnswer: string;
  explanation: string;
  correct: string;
  wrong: string;
  unanswered: string;
  referenceTranslation: string;
  sampleEssay: string;
  outline: string;
  bandGuide: string;
  translationNotes: string;
  wordCount: (count: number, min: number) => string;
  charCount: (count: number) => string;
  timeUp: string;
  savedLocally: string;
  gradingNote: string;
  provenanceTitle: string;
  paperMeta: (year: number, code: string) => string;
  scoreOutOf: (score: number, max: number) => string;
  scaleNote: string;
  nextStep: string;
};

const zh: Copy = {
  metaTitle: '英语专业八级整卷 · 学习工作台',
  metaDescription: '按 2016 年改革后正式题型编写的 TEM-8 整卷练习：听力、阅读、语言知识、翻译与写作，150 分钟在线作答，客观题自动判分。',
  eyebrow: 'TEM-8 · 英语专业八级',
  title: '专八整卷',
  englishTitle: 'TEM-8 Full Papers',
  description: '一套卷子就是一次完整考试：150 分钟、59 题、100 分。按 Part 作答，交卷后客观题自动判分，主观题对照参考译文与范文自评。',
  disclaimer: '题目为原创模拟题，按考试大纲的题型、题量与分值编写；不含历年真题原文。',
  libraryCount: count => `共 ${count} 套整卷`,
  start: '开始整卷',
  openPaper: '打开整卷',
  original: '原创模拟卷',
  minutes: minutes => `${minutes} 分钟`,
  questions: count => `${count} 题`,
  points: marks => `${marks} 分`,
  words: count => `约 ${count.toLocaleString('en-US')} 词`,
  structureTitle: '卷面结构',
  structureNote: '与 2016 年改革后的正式试卷一致：客观题 65 分，主观题 35 分。',
  structureHead: { part: '部分', content: '内容', format: '题型', questions: '题数', score: '分值', time: '时间' },
  structure: [
    { part: 'I', content: '听力理解', format: '讲座填空 15 + 会话选择 10', questions: 25, score: 25, time: '约 25 分钟' },
    { part: 'II', content: '阅读理解', format: '多项选择 14 + 简答 8', questions: 22, score: 30, time: '45 分钟' },
    { part: 'III', content: '语言知识', format: '改错 10', questions: 10, score: 10, time: '15 分钟' },
    { part: 'IV', content: '汉译英', format: '段落翻译 1', questions: 1, score: 15, time: '20 分钟' },
    { part: 'V', content: '写作', format: '议论文 1（不少于 300 词）', questions: 1, score: 20, time: '45 分钟' },
  ],
  howTitle: '怎么用这套卷子',
  howPoints: [
    '先按 150 分钟完整做一遍，中途不要查词典；计时会自动保存，刷新页面不会清零。',
    '听力部分默认收起原文，可用浏览器朗读；交卷后才能展开完整听力稿。',
    '交卷后 57 道客观题自动判分（65 分），翻译与写作各选一个自评分，得到 100 分制总分。',
    '每一题都附解析或参考答案；写作另给思路提纲与四档评分标准。',
  ],
  backToLibrary: '← 返回专八整卷',
  paperBadge: 'TEM-8 整卷',
  objectiveBadge: '客观题 65 分 · 自动判分',
  timer: '剩余时间',
  pause: '暂停计时',
  resume: '继续计时',
  submit: '交卷判分',
  submitConfirm: '交卷后客观题立即判分，并解锁参考答案与解析。确定交卷吗？',
  reset: '重新作答',
  resetConfirm: '将清空本机保存的作答与计时，重新开始。确定吗？',
  answered: '已答',
  answeredCount: (answered, total) => `已答 ${answered}/${total}`,
  submittedLabel: '已交卷',
  objectiveScore: '客观题得分',
  objectiveHint: '听力 25 + 阅读 30 + 语言知识 10',
  selfScore: '主观题自评',
  selfHint: '对照参考译文与范文，按评分档给自己一个分数。',
  translationScore: '翻译（0–15）',
  writingScore: '写作（0–20）',
  total: '总分',
  notScored: '未自评',
  partTabs: {
    listeningA: 'I · 听力 A',
    listeningB: 'I · 听力 B',
    readingA: 'II · 阅读 A',
    readingB: 'II · 阅读 B',
    languageUsage: 'III · 改错',
    translation: 'IV · 翻译',
    writing: 'V · 写作',
  },
  partHeadings: {
    listeningA: 'Part I · Listening Comprehension, Section A',
    listeningB: 'Part I · Listening Comprehension, Section B',
    readingA: 'Part II · Reading Comprehension, Section A',
    readingB: 'Part II · Reading Comprehension, Section B',
    languageUsage: 'Part III · Language Usage',
    translation: 'Part IV · Translation',
    writing: 'Part V · Writing',
  },
  listeningAPrompt: 'Mini-lecture · 听讲座，完成 15 个填空，每空一个词。',
  listeningBPrompt: 'Interview · 听会话，完成 10 道单项选择。',
  readingAPrompt: '三篇文章，14 道单项选择。',
  readingBPrompt: '阅读文章，用不超过 10 个词回答 8 个问题。',
  languagePrompt: '短文改错：每行一处错误，增加、删去或改变一个词。',
  translationPrompt: '将中文段落译成英文。',
  writingPrompt: '按题目写一篇不少于 300 词的议论文。',
  showScript: '显示听力原文',
  hideScript: '收起听力原文',
  scriptLocked: '交卷后可查看听力原文',
  playAudio: '朗读听力材料',
  stopAudio: '停止朗读',
  audioUnsupported: '当前浏览器不支持语音朗读，可交卷后阅读原文。',
  blankLabel: number => `第 ${number} 空`,
  correctAnswer: '参考答案',
  yourAnswer: '你的答案',
  explanation: '解析',
  correct: '正确',
  wrong: '错误',
  unanswered: '未作答',
  referenceTranslation: '参考译文',
  sampleEssay: '参考范文',
  outline: '写作思路',
  bandGuide: '评分档',
  translationNotes: '翻译要点',
  wordCount: (count, min) => `${count} 词${count < min ? ` · 还差 ${min - count} 词` : ' · 已达标'}`,
  charCount: count => `${count} 字`,
  timeUp: '时间到，已自动交卷。',
  savedLocally: '作答与计时自动保存在本机',
  gradingNote: '选择题与填空题按标准答案判分；简答题接受列出的同义写法，拼写错误不计分。',
  provenanceTitle: '关于题目',
  paperMeta: (year, code) => `${year} · ${code}`,
  scoreOutOf: (score, max) => `${score} / ${max}`,
  scaleNote: '60–69 合格，70–79 良好，80 以上优秀（按正式考试的成绩等级换算）。',
  nextStep: '做完一套后，回到专八栏目可以继续下一套；目前先上线第一套，后续按同一工厂批量扩充。',
};

const en: Copy = {
  metaTitle: 'TEM-8 Full Papers · Study workbench',
  metaDescription: 'Full-length TEM-8 practice papers built to the post-2016 format: listening, reading, language usage, translation and writing, with a 150-minute timer and automatic objective marking.',
  eyebrow: 'TEM-8 · Test for English Majors, Band 8',
  title: 'TEM-8 Full Papers',
  englishTitle: '英语专业八级整卷',
  description: 'One paper, one complete exam: 150 minutes, 59 questions, 100 marks. Work part by part; objective answers are marked automatically, and the translation and essay come with reference answers and self-assessment bands.',
  disclaimer: 'All papers are original mocks written to the official format and weighting. They contain no past-paper text.',
  libraryCount: count => `${count} full paper${count === 1 ? '' : 's'}`,
  start: 'Start paper',
  openPaper: 'Open paper',
  original: 'Original mock',
  minutes: minutes => `${minutes} min`,
  questions: count => `${count} questions`,
  points: marks => `${marks} marks`,
  words: count => `c. ${count.toLocaleString('en-US')} words`,
  structureTitle: 'Paper structure',
  structureNote: 'Matches the post-2016 official paper: 65 marks objective, 35 marks subjective.',
  structureHead: { part: 'Part', content: 'Section', format: 'Format', questions: 'Items', score: 'Marks', time: 'Time' },
  structure: [
    { part: 'I', content: 'Listening', format: 'Mini-lecture 15 + interview 10', questions: 25, score: 25, time: 'c. 25 min' },
    { part: 'II', content: 'Reading', format: 'Multiple choice 14 + short answer 8', questions: 22, score: 30, time: '45 min' },
    { part: 'III', content: 'Language usage', format: 'Proofreading 10', questions: 10, score: 10, time: '15 min' },
    { part: 'IV', content: 'Translation', format: 'One Chinese passage into English', questions: 1, score: 15, time: '20 min' },
    { part: 'V', content: 'Writing', format: 'One essay, at least 300 words', questions: 1, score: 20, time: '45 min' },
  ],
  howTitle: 'How to use a paper',
  howPoints: [
    'Sit the whole paper in one 150-minute block without a dictionary. The timer and your answers are saved locally, so a refresh will not reset them.',
    'Listening transcripts are hidden by default. You can use browser speech to play the script; the full transcript unlocks after you submit.',
    'After submitting, the 57 objective questions are marked out of 65. Choose a self-assessment score for translation and writing to get a total out of 100.',
    'Every question has an answer or explanation; the essay also comes with an outline and four scoring bands.',
  ],
  backToLibrary: '← Back to TEM-8 papers',
  paperBadge: 'TEM-8 full paper',
  objectiveBadge: '65 objective marks · auto-marked',
  timer: 'Time left',
  pause: 'Pause timer',
  resume: 'Resume timer',
  submit: 'Submit paper',
  submitConfirm: 'Submitting marks the objective questions immediately and unlocks all answers and explanations. Continue?',
  reset: 'Start over',
  resetConfirm: 'This clears the answers and timer saved on this device and starts from the beginning. Continue?',
  answered: 'Answered',
  answeredCount: (answered, total) => `${answered}/${total} answered`,
  submittedLabel: 'Submitted',
  objectiveScore: 'Objective score',
  objectiveHint: 'Listening 25 + reading 30 + language usage 10',
  selfScore: 'Subjective self-assessment',
  selfHint: 'Compare your work with the reference translation and sample essay, then choose a band.',
  translationScore: 'Translation (0–15)',
  writingScore: 'Writing (0–20)',
  total: 'Total',
  notScored: 'Not scored',
  partTabs: {
    listeningA: 'I · Listening A',
    listeningB: 'I · Listening B',
    readingA: 'II · Reading A',
    readingB: 'II · Reading B',
    languageUsage: 'III · Proofreading',
    translation: 'IV · Translation',
    writing: 'V · Writing',
  },
  partHeadings: {
    listeningA: 'Part I · Listening Comprehension, Section A',
    listeningB: 'Part I · Listening Comprehension, Section B',
    readingA: 'Part II · Reading Comprehension, Section A',
    readingB: 'Part II · Reading Comprehension, Section B',
    languageUsage: 'Part III · Language Usage',
    translation: 'Part IV · Translation',
    writing: 'Part V · Writing',
  },
  listeningAPrompt: 'Mini-lecture · listen and complete 15 gaps, one word each.',
  listeningBPrompt: 'Interview · listen and answer 10 multiple-choice questions.',
  readingAPrompt: 'Three passages, 14 multiple-choice questions.',
  readingBPrompt: 'Read the passage and answer eight questions in no more than ten words.',
  languagePrompt: 'Proofreading: one error per line; add, delete or change one word.',
  translationPrompt: 'Translate the Chinese passage into English.',
  writingPrompt: 'Write an essay of at least 300 words on the topic.',
  showScript: 'Show transcript',
  hideScript: 'Hide transcript',
  scriptLocked: 'The transcript unlocks after you submit',
  playAudio: 'Play listening passage',
  stopAudio: 'Stop',
  audioUnsupported: 'This browser does not support speech synthesis; read the transcript after submitting.',
  blankLabel: number => `Blank ${number}`,
  correctAnswer: 'Answer',
  yourAnswer: 'Your answer',
  explanation: 'Explanation',
  correct: 'Correct',
  wrong: 'Incorrect',
  unanswered: 'Not answered',
  referenceTranslation: 'Reference translation',
  sampleEssay: 'Sample essay',
  outline: 'Essay outline',
  bandGuide: 'Scoring bands',
  translationNotes: 'Translation notes',
  wordCount: (count, min) => `${count} words${count < min ? ` · ${min - count} to go` : ' · minimum met'}`,
  charCount: count => `${count} characters`,
  timeUp: 'Time is up. The paper has been submitted automatically.',
  savedLocally: 'Answers and timer saved on this device',
  gradingNote: 'Multiple choice and gap-fill items are marked against the key; short answers accept the listed paraphrases. Spelling must be correct.',
  provenanceTitle: 'About this paper',
  paperMeta: (year, code) => `${year} · ${code}`,
  scoreOutOf: (score, max) => `${score} / ${max}`,
  scaleNote: '60–69 pass, 70–79 merit, 80+ distinction, following the official grade bands.',
  nextStep: 'More papers will follow the same format; the first one is live now.',
};

export const tem8Text: Record<Tem8Locale, Copy> = { zh, en };

export type Tem8Copy = Copy;
