/**
 * 英语专业八级（TEM-8）整卷的数据形状。
 *
 * 结构按 2016 年改革后的正式试卷：听力 25 题（讲座 15 + 会话 10）、
 * 阅读 22 题（选择 14 + 简答 8）、语言知识 10 题、汉译英 1 题、写作 1 题，
 * 共 59 题、150 分钟、100 分。
 *
 * 内容全部随代码上线，不依赖数据库；题面的语言是英语，说明与解析区分中英。
 */

export type Tem8Locale = 'zh' | 'en';

export type Tem8Text = { zh: string; en: string };

export type Tem8OptionKey = 'A' | 'B' | 'C' | 'D';

export type Tem8Option = {
  key: Tem8OptionKey;
  text: string;
};

export type Tem8Mcq = {
  number: number;
  stem: string;
  options: Tem8Option[];
  answer: Tem8OptionKey;
  explanation: Tem8Text;
};

export type Tem8Blank = {
  number: number;
  /** 第一个是标准答案，其余是同样算对的写法。 */
  answers: string[];
  explanation: Tem8Text;
};

export type Tem8NoteCell = string | { blank: number };

export type Tem8NoteRow = {
  lead?: string;
  cells: Tem8NoteCell[];
  /** 1 表示再缩进一级。 */
  depth?: 0 | 1;
};

export type Tem8ScriptLine = {
  speaker?: string;
  text: string;
};

export type Tem8ListeningA = {
  title: string;
  wordCount: number;
  instruction: Tem8Text;
  noteTitle: string;
  rows: Tem8NoteRow[];
  blanks: Tem8Blank[];
  script: Tem8ScriptLine[];
  audioUrl?: string;
};

export type Tem8ListeningB = {
  title: string;
  wordCount: number;
  instruction: Tem8Text;
  questions: Tem8Mcq[];
  script: Tem8ScriptLine[];
  audioUrl?: string;
};

export type Tem8ReadingPassage = {
  id: string;
  title: string;
  genre: Tem8Text;
  paragraphs: string[];
  questions: Tem8Mcq[];
};

export type Tem8ShortAnswer = {
  number: number;
  question: string;
  /** 作答上限，正式考试为 10 个词。 */
  maxWords: number;
  answers: string[];
  explanation: Tem8Text;
};

export type Tem8ReadingB = {
  title: string;
  instruction: Tem8Text;
  paragraphs: string[];
  questions: Tem8ShortAnswer[];
};

export type Tem8ProofFix = 'replace' | 'insert' | 'delete';

export type Tem8ProofLine = {
  number: number;
  text: string;
  fix: Tem8ProofFix;
  /** 第一个是标准答案；删除题接受 delete / 删除 / -。 */
  answers: string[];
  explanation: Tem8Text;
};

export type Tem8LanguageUsage = {
  title: string;
  instruction: Tem8Text;
  intro: string;
  lines: Tem8ProofLine[];
  closing?: string;
};

export type Tem8Translation = {
  source: string;
  instruction: Tem8Text;
  reference: string;
  notes: Tem8Text[];
};

export type Tem8SelfAssessmentBand = {
  score: string;
  description: Tem8Text;
};

export type Tem8Writing = {
  prompt: string;
  instruction: Tem8Text;
  minWords: number;
  sample: string;
  outline: Tem8Text[];
  bandGuide: Tem8SelfAssessmentBand[];
};

export type Tem8Paper = {
  slug: string;
  code: string;
  title: Tem8Text;
  subtitle: Tem8Text;
  year: number;
  /** 目前只放原创模拟卷；将来有授权真题时再加 authentic。 */
  series: 'mock' | 'authentic';
  durationMinutes: number;
  totalScore: number;
  description: Tem8Text;
  listening: { sectionA: Tem8ListeningA; sectionB: Tem8ListeningB };
  reading: { sectionA: Tem8ReadingPassage[]; sectionB: Tem8ReadingB };
  languageUsage: Tem8LanguageUsage;
  translation: Tem8Translation;
  writing: Tem8Writing;
  provenance: Tem8Text;
};

export type Tem8AnswerMap = Record<string, string>;

export type Tem8PartKey = 'listeningA' | 'listeningB' | 'readingA' | 'readingB' | 'languageUsage';

export type Tem8PartResult = {
  key: Tem8PartKey;
  score: number;
  maxScore: number;
  correct: number;
  total: number;
};

export type Tem8Grade = {
  parts: Tem8PartResult[];
  results: Record<number, boolean>;
  objectiveScore: number;
  objectiveMax: number;
};
