import type { MastersRound, MastersRoundDetails } from './types';
import { programmeKey } from '@/lib/admissions/programme';
import {
  APPLICANT_GROUP_EN_EXTRA,
  DEADLINE_TEXT_EN_EXTRA,
  INTAKE_EN_EXTRA,
  OPENING_NOTE_EN_EXTRA,
  ROUND_NAME_EN_EXTRA,
  STUDY_MODE_EN_EXTRA,
  SUBJECT_EN_EXTRA,
  UNIVERSITY_EN_EXTRA,
} from './localize-labels';

/**
 * The admissions database keeps official Chinese source labels for accuracy.
 * English pages translate only the structured facets (university, programme,
 * subject, round and intake) and leave quoted source notes in their original
 * language, where SourceLanguageNote explains why.
 */
const UNIVERSITY_EN: Record<string, string> = {
  新加坡国立大学: 'National University of Singapore',
  澳门城市大学: 'City University of Macau',
  澳门科技大学: 'Macau University of Science and Technology',
  香港大学: 'The University of Hong Kong',
  香港科技大学: 'The Hong Kong University of Science and Technology',
};

const PROGRAMME_EN: Record<string, string> = {
  'MSc in Computer Science（General Stream，无 Delta X Fellowship）':
    'MSc in Computer Science (General Stream, without Delta X Fellowship)',
  校级博士普通申请: 'University-wide PhD general application',
  'PhD（International Griffith Pathway研究奖学金）':
    'PhD (International Griffith Pathway Research Scholarship)',
};

const SUBJECT_EN: Record<string, string> = {
  国际管理: 'International Management',
  '计算机与信息安全': 'Computing and Information Security',
  计算机科学: 'Computer Science',
  '计算机科学与人工智能': 'Computer Science and Artificial Intelligence',
  金融科技: 'Financial Technology',
  信息系统: 'Information Systems',
  研究学位: 'Research degree',
  信息技术: 'Information Technology',
};

const INTAKE_EN: Record<string, string> = {
  '2027 Semester 1': 'Semester 1, 2027',
  '2027 Semester 2': 'Semester 2, 2027',
  '2027/2028 入学季': '2027/28 intake',
  '2027/28 入学季': '2027/28 intake',
  '2027/28 学年（研究学期 1/2 入学）': '2027/28 academic year (Research Sessions 1 and 2)',
  '2027 年研究学期 1/2 入学': 'Research Sessions 1 and 2, 2027',
  '2027 年全年（视导师名额）': 'Year-round 2027 (subject to supervisor availability)',
  '2027 年 2–3 月入学（国际生奖学金轮）': 'February–March 2027 entry (international scholarship round)',
  '2027 年全年（12 月/1 月除外）': 'Year-round 2027 (excluding December and January)',
  '2027 年 9 月入学': 'September 2027 entry',
  '2027/28 秋季（2027年9月）': 'Fall 2027 (September 2027)',
  '2027年4月或7月入学': 'April or July 2027 entry',
  '2027年8月入学': 'August 2027 intake',
  '2027年9月入学（2027/28学年）': 'September 2027 entry (2027/28 academic year)',
};

const STUDY_MODE_EN: Record<string, string> = {
  '全日制，1年': 'Full-time, 1 year',
  '全日制，标准学制1年': 'Full-time, standard duration 1 year',
  '国际学生全日制，1年或1.5年（依入学资格）': 'Full-time for international students, 1 or 1.5 years (depending on qualifications)',
  '全日制，通常2年（最长4年）': 'Full-time, normally 2 years (maximum 4 years)',
  '全日制，通常3至4年': 'Full-time, normally 3–4 years',
  '全日制 4 年；兼读 8 年': 'Full-time 4 years; part-time 8 years',
  '全日制 3–4 年；兼读 6–8 年': 'Full-time 3–4 years; part-time 6–8 years',
  '全日制 3–4 年；兼读 3–5 年': 'Full-time 3–4 years; part-time 3–5 years',
  '3年制/4年制博士项目，均提供全日制及非全日制模式（修读年限依模式）':
    '3-year / 4-year PhD programmes, offered full-time and part-time (duration depends on mode)',
  '以所选博士课程要求为准': 'Depends on the chosen PhD programme requirements',
  '以所选博士项目及奖学金规则为准': 'Depends on the chosen PhD programme and scholarship rules',
  全日制: 'Full-time',
  '待核验（本申请页未注明修读模式及学制）': 'Not verified (study mode and duration are not stated on this application page)',
};

const APPLICANT_GROUP_EN: Record<string, string> = {
  '计算机科学博士常规申请者，含非本地申请者；HKPFS初始申请另有要求':
    'Regular PhD in Computer Science applicants, including non-local applicants; HKPFS initial applications have separate requirements',
  'SMU计算机科学博士全日制申请者，含国际申请者':
    'Full-time SMU PhD in Computer Science applicants, including international applicants',
  '适用校级普通入学日程的博士申请者；推免、保荐、本科直博及另列特殊课程不适用':
    'PhD applicants under the university-wide general admission schedule; exempted, recommended, direct bachelor-to-PhD and separately listed special programmes do not apply',
  '该DPhil项目申请者，含海外申请者；部分奖学金另需单独申请':
    'Applicants to this DPhil programme, including overseas applicants; some scholarships require a separate application',
  '仅International Griffith Pathway：近十年在Griffith完成或正在完成Honours、Masters或Graduate Diploma，含至少40学分研究内容':
    'International Griffith Pathway only: completed or currently completing Honours, Masters or Graduate Diploma at Griffith within the last ten years, including at least 40 credit points of research',
  '一般申请，含国际申请者；CEMS选项另有交换安排':
    'General applicants, including international applicants; the CEMS option has a separate exchange arrangement',
  '国际申请者，含拟持学生签证赴澳者；非本地学生截止':
    'International applicants, including those intending to study in Australia on a student visa; deadline for non-local students',
  '申请 General Stream 且不选择 Delta X Fellowship 的申请者，含非本地申请者':
    'Applicants to the General Stream who do not choose the Delta X Fellowship, including non-local applicants',
  '2027 年入学的 UTS 计算机科学博士申请者':
    'UTS Computer Science PhD applicants for 2027 entry',
  '2027 年入学的 Monash 信息技术博士申请者':
    'Monash Information Technology PhD applicants for 2027 entry',
  '2027 年入学的 UWA 计算机科学博士国际生':
    'International UWA Computer Science PhD applicants for 2027 entry',
  '2027 年 9 月入学的 SUTD ISTD 博士申请者':
    'SUTD ISTD PhD applicants for September 2027 entry',
  '申请者，含国际申请者；本记录为信息安全方向':
    'Applicants, including international applicants; this record covers the Information Security stream',
  '该项目一般申请者；具体身份资格与入学考试按招生处要求':
    'General applicants for this programme; specific eligibility and entrance exam requirements follow the admissions office',
  'MIMT一般申请，含国际申请者；CEMS选项另有交换安排':
    'MIMT general applicants, including international applicants; the CEMS option has a separate exchange arrangement',
  'MComp with Specialisations申请者，含国际申请者；本记录为信息安全方向':
    'MComp with Specialisations applicants, including international applicants; this record covers the Information Security stream',
};

const OPENING_NOTE_EN: Record<string, string> = {
  '等待官网重新核验申请期。': 'Waiting for the official site to reconfirm the application window.',
  '官方当期申请说明明确开放日：2026-08-01。':
    'The current official application notice confirms the opening date: 2026-08-01.',
  '研究生院明确本轮申请开放日：2026-09-01。补录须有剩余名额。':
    'The graduate school confirms this round opened on 2026-09-01. Supplementary rounds require places to remain.',
  '官方项目页明确当前入学季申请已开放。':
    'The official programme page confirms applications for the current intake are open.',
  '官方项目页未披露具体申请开放日。':
    'The official programme page does not disclose a specific opening date.',
  '官方项目页未披露具体开放日。':
    'The official programme page does not disclose a specific opening date.',
  '本次官方项目页未给出具体开放日。':
    'The official programme page did not give a specific opening date this time.',
  '官方申请表开放日：2026-10-01。':
    'The official application form opened on 2026-10-01.',
  'UTS 官方课程页写明研究学位全年接受申请；如申请奖学金，须按 UTS Scholarship and application deadlines 页的轮次截止提交。':
    'UTS states that research degree applications are accepted year-round; scholarship applicants must submit by the closing dates published on the UTS Scholarship and application deadlines page.',
  'Monash 官方课程页写明全年可申请，但需先取得导师同意与院系邀请。':
    'Monash states that applications are accepted year-round, but applicants must first secure supervisor agreement and a faculty invitation.',
  'UWA 2027 国际生奖学金轮于 2026-08-01 开放，2026-09-15 截止。':
    'The UWA 2027 international scholarship round opened on 1 August 2026 and closed on 15 September 2026.',
  'UWA 官方课程页写明全年可提交课程申请，但 12 月和 1 月不能入学。':
    'UWA states that course applications are accepted year-round, but study cannot commence in December or January.',
  'SUTD 官方 application 页写明 2027 年 9 月入学申请于 2026-11-23 开放。':
    'SUTD states that applications for September 2027 entry opened on 23 November 2026.',
};

const DEADLINE_TEXT_EN: Record<string, string> = {
  等待本年度官网同步核验: 'Waiting for the current official site to be verified',
  国际申请截止: 'International application deadline',
  项目申请截止: 'Programme application deadline',
  国际学生截止: 'International student deadline',
  '无统一申请截止；全年可申请，奖学金另按 UTS 公布轮次截止':
    'No single application deadline; applications are accepted year-round, while scholarships have separate UTS closing dates',
  '无统一课程截止；全年可申请，需先取得导师同意与院系邀请；奖学金另按 Monash 轮次':
    'No single course deadline; applications are accepted year-round, subject to supervisor agreement and a faculty invitation; scholarships follow separate Monash rounds',
  '2026-09-15（2027 国际生奖学金轮，已截止）':
    '15 September 2026 (2027 international scholarship round, closed)',
  '无统一课程截止；全年可提交，12 月和 1 月不能入学；奖学金另按 UWA 轮次':
    'No single course deadline; applications are accepted year-round, but study cannot commence in December or January; scholarships follow separate UWA rounds',
  '2027-03-31（2027 年 9 月入学申请截止）':
    '31 March 2027 (September 2027 entry application deadline)',
};

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function englishIntake(value: string): string {
  const known = INTAKE_EN[value] ?? INTAKE_EN_EXTRA[value];
  if (known) return known;
  const single = /^(\d{4})年(\d{1,2})月入学(?:（(\d{4}\/\d{2})学年）)?$/.exec(value);
  if (single) {
    const month = MONTHS_EN[Number(single[2]) - 1];
    if (month) {
      return `${month} ${single[1]} entry${single[3] ? ` (${single[3]} academic year)` : ''}`;
    }
  }
  const range = /^(\d{4})年(\d{1,2})月或(\d{1,2})月入学$/.exec(value);
  if (range) {
    const first = MONTHS_EN[Number(range[2]) - 1];
    const second = MONTHS_EN[Number(range[3]) - 1];
    if (first && second) return `${first} or ${second} ${range[1]} entry`;
  }
  return value;
}

const CHINESE_NUMBERS: Record<string, number> = {
  一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
};

function englishRoundName(name: string): string {
  const known = ROUND_NAME_EN_EXTRA[name];
  if (known) return known;
  if (name === '主轮') return 'Main round';
  if (name === '补录' || name === '补录轮') return 'Supplementary round';
  if (name === '提前批') return 'Early round';
  if (name === '常规轮') return 'Regular round';
  if (name === '国际申请截止') return 'International application deadline';
  if (name === '项目申请截止') return 'Programme application deadline';
  if (name === '国际学生截止') return 'International student deadline';
  if (name === '第一补录轮') return 'First supplementary round';
  if (name === '第二补录轮') return 'Second supplementary round';
  if (name === '普通入学第一轮') return 'General admission round 1';
  if (name === '奖学金考虑截止') return 'Scholarship consideration deadline';
  if (name === '预计最终申请截止') return 'Expected final application deadline';
  if (name === '国际生奖学金第二轮') return 'International scholarship round 2';
  if (name === '全年申请（奖学金另按截止日）') {
    return 'Year-round applications (scholarships have separate closing dates)';
  }
  if (name === '全年申请（需导师同意）') {
    return 'Year-round applications (supervisor agreement required)';
  }
  if (name === '全年课程申请（12 月/1 月除外）') {
    return 'Year-round course applications (excluding December and January)';
  }
  if (name === '2027 年 9 月入学申请') {
    return 'September 2027 entry application';
  }
  const monthMatch = /^(\d{1,2})月入学申请期$/.exec(name);
  if (monthMatch) {
    const month = MONTHS_EN[Number(monthMatch[1]) - 1];
    if (month) return `${month} intake application period`;
  }
  const match = /^第([0-9]+|[一二三四五六七八九十]+)轮$/.exec(name);
  if (!match) return name;
  const value = /^[0-9]+$/.test(match[1])
    ? Number(match[1])
    : match[1].split('').reduce((total, char) => total + (CHINESE_NUMBERS[char] ?? 0), 0);
  return `Round ${value}`;
}

function englishProgramme(value: string): string {
  return (PROGRAMME_EN[value] ?? value)
    .replace(/（/g, ' (')
    .replace(/）/g, ')')
    .replace(/，/g, ', ');
}

export function localizeMastersDetails(details: MastersRoundDetails, locale: string): MastersRoundDetails {
  if (locale !== 'en') return details;
  return {
    ...details,
    university: UNIVERSITY_EN[details.university] ?? UNIVERSITY_EN_EXTRA[details.university] ?? details.university,
    programme: englishProgramme(details.programme),
    subject: SUBJECT_EN[details.subject] ?? SUBJECT_EN_EXTRA[details.subject] ?? details.subject,
    intakeLabel: englishIntake(details.intakeLabel),
    studyMode: STUDY_MODE_EN[details.studyMode] ?? STUDY_MODE_EN_EXTRA[details.studyMode] ?? details.studyMode,
    applicantGroup: APPLICANT_GROUP_EN[details.applicantGroup] ?? APPLICANT_GROUP_EN_EXTRA[details.applicantGroup] ?? details.applicantGroup,
    openingNote: OPENING_NOTE_EN[details.openingNote] ?? OPENING_NOTE_EN_EXTRA[details.openingNote] ?? details.openingNote,
    roundName: englishRoundName(details.roundName),
    deadlineText: DEADLINE_TEXT_EN[details.deadlineText] ?? DEADLINE_TEXT_EN_EXTRA[details.deadlineText] ?? details.deadlineText,
  };
}

export function localizeMastersRound(round: MastersRound, locale: string): MastersRound {
  if (locale !== 'en') return round;
  return {
    ...round,
    // 项目键必须由本地化前的官方字段生成，否则中文页加入的选校在英文页会变成另一个项目。
    programmeKey: programmeKey(round),
    details: localizeMastersDetails(round.details, locale),
  };
}

export function localizeMastersRounds(rounds: readonly MastersRound[], locale: string): MastersRound[] {
  return rounds.map((round) => localizeMastersRound(round, locale));
}
