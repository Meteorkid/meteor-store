import type { RoastLine } from './types';

/**
 * 季节包：只在对应月份混进牌堆，不替代 1000 条主文案。
 *
 * 这些句子跟着真实日历走（期末、申请季、暑假、开学），所以单独维护；
 * id 用 w/x/u/b 前缀，和主文案 r/e 系列不会撞。中英文各写一套，
 * 不是互译——英文那套按英文站的口吻重写。
 */
const winterZh: RoastLine[] = [
  { id: 'w001', kind: 'content', area: 'global', text: '十二月了，进度条比我的年终总结还短。' },
  { id: 'w002', kind: 'perf', area: 'global', text: '天冷得连服务器都想缩进被窝，页面倒是一点没卡。' },
  { id: 'w003', kind: 'content', area: 'global', text: '年末冲业绩的不止公司，还有我收藏夹里吃灰的教程。' },
  { id: 'w004', kind: 'copy', area: 'global', text: '冬至快乐，今天最短的是白天，其次是我的注意力。' },
  { id: 'w005', kind: 'content', area: 'global', text: '跨年计划写好了，执行计划还在路上堵着。' },
  { id: 'w006', kind: 'design', area: 'global', text: '外面风很大，吹不乱的是我明天一定早睡的 flag。' },
];

const examZh: RoastLine[] = [
  { id: 'x001', kind: 'content', area: 'global', text: '考研人路过，背书的声音比弹幕还密。' },
  { id: 'x002', kind: 'content', area: 'global', text: '出分那天，刷新键比我更紧张。' },
  { id: 'x003', kind: 'content', area: 'global', text: '复试通知没来，先把自我介绍背到能梦见。' },
  { id: 'x004', kind: 'copy', area: 'global', text: '雅思口语 Part 2 讲满两分钟，比这学期任何一节课都长。' },
  { id: 'x005', kind: 'content', area: 'global', text: '申请季的邮箱，刷新一次少一次心跳。' },
  { id: 'x006', kind: 'content', area: 'global', text: '论文致谢写得很真诚，正文还在加载。' },
];

const summerZh: RoastLine[] = [
  { id: 'u001', kind: 'content', area: 'global', text: '暑假计划：学习、健身、早睡。实际：空调、外卖、再刷五分钟。' },
  { id: 'u002', kind: 'perf', area: 'global', text: '天气热到手机降频，只有我的拖延症还在满帧运行。' },
  { id: 'u003', kind: 'content', area: 'global', text: '七月流火，我的学习热情流得更快。' },
  { id: 'u004', kind: 'copy', area: 'global', text: '别人暑假弯道超车，我暑假在服务区吃泡面。' },
  { id: 'u005', kind: 'content', area: 'global', text: '西瓜吃完了，暑假作业还没翻开第一页。' },
  { id: 'u006', kind: 'design', area: 'global', text: '外面四十度，弹幕里的风凉话至少能降两度。' },
];

const backToSchoolZh: RoastLine[] = [
  { id: 'b001', kind: 'content', area: 'global', text: '开学第一周：课表满了，斗志还在快递路上。' },
  { id: 'b002', kind: 'content', area: 'global', text: '新学期新气象，旧作业还在旧文件夹里躺着。' },
  { id: 'b003', kind: 'copy', area: 'global', text: '九月的flag立得比军训站得还直。' },
  { id: 'b004', kind: 'content', area: 'global', text: '抢课系统一开，全校的手速都变成了电竞级别。' },
  { id: 'b005', kind: 'content', area: 'global', text: '开学典礼听得很认真，主要是还没开始上课。' },
  { id: 'b006', kind: 'design', area: 'global', text: '新课本的味道很香，像极了我三分钟的学习热情。' },
];

const winterEn: RoastLine[] = [
  { id: 'ew001', kind: 'content', area: 'global', text: 'December called. My yearly plan is still buffering.' },
  { id: 'ew002', kind: 'perf', area: 'global', text: 'It is so cold the server wants a blanket. The page is fine, though.' },
  { id: 'ew003', kind: 'content', area: 'global', text: 'End-of-year reviews everywhere, except my savings account.' },
  { id: 'ew004', kind: 'copy', area: 'global', text: 'Winter solstice: shortest day, second-shortest attention span.' },
  { id: 'ew005', kind: 'content', area: 'global', text: 'My New Year resolution has already requested an extension.' },
  { id: 'ew006', kind: 'design', area: 'global', text: 'Heating is late, but the danmaku showed up on time.' },
];

const examEn: RoastLine[] = [
  { id: 'ex001', kind: 'content', area: 'global', text: 'Exam season: the only thing denser than the syllabus is the danmaku.' },
  { id: 'ex002', kind: 'content', area: 'global', text: 'Score release day. My refresh key is sweating.' },
  { id: 'ex003', kind: 'content', area: 'global', text: 'No interview invite yet, but I can recite my self-intro in my sleep.' },
  { id: 'ex004', kind: 'copy', area: 'global', text: 'IELTS Speaking Part 2 lasts two minutes. This lecture felt longer.' },
  { id: 'ex005', kind: 'content', area: 'global', text: 'Application season: every inbox refresh costs one heartbeat.' },
  { id: 'ex006', kind: 'content', area: 'global', text: 'The acknowledgements are sincere. The main body is still loading.' },
];

const summerEn: RoastLine[] = [
  { id: 'eu001', kind: 'content', area: 'global', text: 'Summer plan: study, gym, sleep early. Reality: AC, takeout, five more minutes.' },
  { id: 'eu002', kind: 'perf', area: 'global', text: 'It is so hot my phone throttles. My procrastination is still running at full frame rate.' },
  { id: 'eu003', kind: 'content', area: 'global', text: 'July heat melts my study motivation faster than ice cream.' },
  { id: 'eu004', kind: 'copy', area: 'global', text: 'Everyone else is overtaking on the summer curve. I am at the service station eating instant noodles.' },
  { id: 'eu005', kind: 'content', area: 'global', text: 'The watermelon is gone. The summer homework has not been opened.' },
  { id: 'eu006', kind: 'design', area: 'global', text: 'It is forty degrees outside. The sarcasm in the danmaku cools it down by two.' },
];

const backToSchoolEn: RoastLine[] = [
  { id: 'eb001', kind: 'content', area: 'global', text: 'First week back: the timetable is full, the motivation is still in transit.' },
  { id: 'eb002', kind: 'content', area: 'global', text: 'New semester, new vibe. Old assignments are still chilling in the old folder.' },
  { id: 'eb003', kind: 'copy', area: 'global', text: 'September resolutions are standing straighter than the military training line.' },
  { id: 'eb004', kind: 'content', area: 'global', text: 'Course registration opens and the whole campus turns into an esports lobby.' },
  { id: 'eb005', kind: 'content', area: 'global', text: 'I listened carefully to the opening ceremony. Mostly because classes had not started.' },
  { id: 'eb006', kind: 'design', area: 'global', text: 'New textbooks smell great. Almost like my three-minute study streak.' },
];

const PACKS_ZH = [winterZh, examZh, summerZh, backToSchoolZh];
const PACKS_EN = [winterEn, examEn, summerEn, backToSchoolEn];

/** 1–12 月 → 当前季节包；没有季节包的月份返回空数组。 */
export function getSeasonalRoastLines(locale: 'zh' | 'en', month = new Date().getMonth() + 1): readonly RoastLine[] {
  const packs = locale === 'en' ? PACKS_EN : PACKS_ZH;
  const index = month === 12 || month <= 2 ? 0 : month <= 6 ? 1 : month <= 8 ? 2 : month <= 10 ? 3 : 0;
  return packs[index] ?? [];
}

export const seasonalRoastLines = PACKS_ZH.flat();
export const seasonalRoastLinesEn = PACKS_EN.flat();
