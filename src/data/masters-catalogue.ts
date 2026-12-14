import { programmeKeyFor } from '@/lib/admissions/programme';
import type { MastersRegion } from '@/lib/masters/types';
import { standardChineseProgrammeName } from './masters-programme-names';

/**
 * 2027 入学硕士项目目录。
 *
 * 轮次只负责截止日期；本文件负责“这所学校今年有哪些专业”。
 * 目录条目与轮次通过 programmeKey 合并：有轮次就显示截止，没有轮次就明确显示“截止待公布”。
 * 这不是“所有学校所有项目”的官方全量库；每个学校都保留官网研究生目录链接，
 * 避免把未核验的截止日期或硬性要求伪装成事实。
 */
export interface MastersCatalogueEntry {
  key: string;
  intakeYear: number;
  region: MastersRegion;
  university: string;
  universityEn: string;
  programme: string;
  /** 面向中文读者的标准学位名称；英文原名仍保留在 programme。 */
  programmeZh: string;
  subject: string;
  studyType: 'taught' | 'research';
  studyMode: string;
  intakeLabel: string;
  officialUrl: string;
  sourceNote: string;
  verifiedOn: string;
}

type Row = readonly [programme: string, subject: string, studyMode?: string, studyType?: 'taught' | 'research', officialUrl?: string];

const VERIFIED_ON = '2026-12-05';
const HONG_KONG_INTAKE = '2027/28 秋季';
const MACAU_INTAKE = '2027/2028 学年';
const SINGAPORE_INTAKE = '2027 年 8 月入学';
const UK_INTAKE = '2027/28 秋季';
const AUSTRALIA_INTAKE = '2027 学年';

function school(
  region: MastersRegion,
  university: string,
  universityEn: string,
  officialUrl: string,
  intakeLabel: string,
  defaultMode: string,
  rows: readonly Row[],
): MastersCatalogueEntry[] {
  return rows.map(([programme, subject, studyMode = defaultMode, studyType = 'taught', entryOfficialUrl]) => ({
    key: programmeKeyFor(region, university, programme, studyType),
    intakeYear: 2027,
    region,
    university,
    universityEn,
    programme,
    programmeZh: standardChineseProgrammeName(programme, subject),
    subject,
    studyType,
    studyMode,
    intakeLabel,
    officialUrl: entryOfficialUrl ?? officialUrl,
    sourceNote: '目录条目：专业名称按学校研究生课程官网整理；截止日期与硬性要求仅对已核验项目展示。',
    verifiedOn: VERIFIED_ON,
  }));
}

function researchSchool(
  region: MastersRegion,
  university: string,
  universityEn: string,
  officialUrl: string,
  intakeLabel: string,
  rows: readonly Row[],
): MastersCatalogueEntry[] {
  return school(region, university, universityEn, officialUrl, intakeLabel, '全日制 2 年', rows)
    .map(entry => ({ ...entry, sourceNote: '研究型学位目录：具体研究方向、导师接收情况和截止日期以学校研究生院官网为准。' }));
}

const researchCatalogue: MastersCatalogueEntry[] = [
  ...researchSchool('hong-kong', '香港大学', 'The University of Hong Kong', 'https://www.hku.hk/programmes/postgraduate-research', HONG_KONG_INTAKE, [
    ['MPhil in Computer Science', '计算机科学', '全日制 2 年', 'research'],
    ['MPhil in Economics', '经济学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('hong-kong', '香港中文大学', 'The Chinese University of Hong Kong', 'https://www.gs.cuhk.edu.hk/admissions/programme/postgraduate-research', HONG_KONG_INTAKE, [
    ['MPhil in Computer Science and Engineering', '计算机科学与工程', '全日制 2 年', 'research'],
    ['MPhil in Economics', '经济学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('hong-kong', '香港科技大学', 'The Hong Kong University of Science and Technology', 'https://pg.ust.hk/programs', HONG_KONG_INTAKE, [
    ['MPhil in Computer Science', '计算机科学', '全日制 2 年', 'research'],
    ['MPhil in Economics', '经济学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('hong-kong', '香港理工大学', 'The Hong Kong Polytechnic University', 'https://www.polyu.edu.hk/study/pg/research-postgraduate', HONG_KONG_INTAKE, [
    ['MPhil in Computing', '计算机科学', '全日制 2 年', 'research', 'https://www.polyu.edu.hk/study/pg/rpg/2027/comp'],
    ['MPhil in Design', '设计', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('hong-kong', '香港城市大学', 'City University of Hong Kong', 'https://www.cityu.edu.hk/pg/research-degree-programmes', HONG_KONG_INTAKE, [
    ['MPhil in Computer Science', '计算机科学', '全日制 2 年', 'research'],
    // CityU 数据科学系官方页面明确写“Applications for the MPhil programme are not considered”，
    // 因此不能保留 MPhil in Data Science；只列计算机系可核验的 MPhil。
  ]),
  ...researchSchool('hong-kong', '香港浸会大学', 'Hong Kong Baptist University', 'https://gs.hkbu.edu.hk/programmes/research-postgraduate', HONG_KONG_INTAKE, [
    ['MPhil in Computer Science', '计算机科学', '全日制 2 年', 'research'],
    ['MPhil in Communication', '传播学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('hong-kong', '岭南大学', 'Lingnan University', 'https://www.ln.edu.hk/sgs/research-postgraduate', HONG_KONG_INTAKE, [
    ['MPhil in Economics', '经济学', '全日制 2 年', 'research'],
    ['MPhil in Psychology', '心理学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('hong-kong', '香港教育大学', 'The Education University of Hong Kong', 'https://www.eduhk.hk/gradsch/', HONG_KONG_INTAKE, [
    ['MPhil in Education', '教育学', '全日制 2 年', 'research'],
    ['MPhil in Psychology', '心理学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('macau', '澳门大学', 'University of Macau', 'https://grs.um.edu.mo/', MACAU_INTAKE, [
    ['Master of Philosophy in Education', '教育学', '全日制 2 年', 'research'],
    ['Master of Philosophy in Microelectronics', '微电子学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('singapore', '南洋理工大学', 'Nanyang Technological University', 'https://www.ntu.edu.sg/education/graduate-programme/scse-master-of-engineering', SINGAPORE_INTAKE, [
    ['Master of Engineering (by Research)', '计算机科学与工程', '全日制 1–3 年', 'research'],
  ]),
  ...researchSchool('uk', 'University of Oxford', 'University of Oxford', 'https://www.ox.ac.uk/admissions/graduate/courses/mphil-economics', UK_INTAKE, [
    ['MPhil in Economics', '经济学', '全日制 2 年', 'research'],
  ]),
  ...researchSchool('uk', 'Imperial College London', 'Imperial College London', 'https://www.imperial.ac.uk/computing/prospective-students/pg/mres-artificial-intelligence-and-machine-learning/', UK_INTAKE, [
    ['MRes in Artificial Intelligence and Machine Learning', '人工智能', '全日制 1 年', 'research'],
  ]),
  // LSE 经济系没有独立 MPhil in Economics：官方研究型入口是
  // MRes/PhD Economics（先 2 年 MRes，再 3–4 年 PhD），已放在博士工作台，
  // 不能把 MPhil 当成另一个硕士项目继续展示。
  ...researchSchool('australia', 'The University of Melbourne', 'The University of Melbourne', 'https://study.unimelb.edu.au/find/courses/graduate/', AUSTRALIA_INTAKE, [
    ['Master of Philosophy (MPhil)', '研究型硕士（自选方向）', '全日制 1.5–2 年', 'research'],
  ]),
  ...researchSchool('australia', 'The University of Sydney', 'The University of Sydney', 'https://www.sydney.edu.au/courses/postgraduate.html', AUSTRALIA_INTAKE, [
    ['Master of Philosophy (Engineering)', '计算机科学', '全日制 1–2 年', 'research', 'https://www.sydney.edu.au/courses/courses/pr/master-of-philosophy-engineering.html'],
  ]),
  ...researchSchool('australia', 'UNSW Sydney', 'UNSW Sydney', 'https://www.unsw.edu.au/study/postgraduate', AUSTRALIA_INTAKE, [
    ['Master of Philosophy (Engineering)', '计算机科学', '全日制 1.5–2 年', 'research', 'https://www.handbook.unsw.edu.au/research/programs/2027/2645'],
  ]),
  ...researchSchool('australia', 'The Australian National University', 'The Australian National University', 'https://www.anu.edu.au/study/apply/postgraduate', AUSTRALIA_INTAKE, [
    ['MPhil in Computer Science', '计算机科学', '全日制 2 年', 'research', 'https://programsandcourses.anu.edu.au/program/8714xmphil'],
  ]),
  ...researchSchool('australia', 'Monash University', 'Monash University', 'https://www.monash.edu/study/courses/postgraduate', AUSTRALIA_INTAKE, [
    ['Master of Philosophy (MPhil)', '研究型硕士（自选方向）', '全日制 1.5–2 年', 'research'],
  ]),
  ...researchSchool('australia', 'The University of Queensland', 'The University of Queensland', 'https://study.uq.edu.au/study-options/programs?level=postgraduate', AUSTRALIA_INTAKE, [
    ['Master of Philosophy (MPhil)', '研究型硕士（自选方向）', '全日制 1.5–2 年', 'research', 'https://study.uq.edu.au/study-options/programs/master-philosophy-7500'],
  ]),
  ...researchSchool('australia', 'Adelaide University', 'Adelaide University', 'https://adelaide.edu.au/study/degrees/', AUSTRALIA_INTAKE, [
    ['Master of Philosophy', '计算机科学', '全日制 2 年', 'research', 'https://adelaide.edu.au/study/degrees/master-of-philosophy/'],
  ]),
  ...researchSchool('australia', 'The University of Western Australia', 'The University of Western Australia', 'https://www.uwa.edu.au/study/postgraduate', AUSTRALIA_INTAKE, [
    ['MPhil in Computer Science', '计算机科学', '全日制 2 年', 'research', 'https://www.uwa.edu.au/study/courses/master-of-philosophy'],
  ]),
  ...researchSchool('australia', 'RMIT University', 'RMIT University', 'https://www.rmit.edu.au/study-with-us/levels-of-study/research-programs/masters-by-research', AUSTRALIA_INTAKE, [
    ['Master of Science (Computer Science)', '计算机科学', '全日制 2 年；兼读 4 年', 'research', 'https://www.rmit.edu.au/study-with-us/levels-of-study/research-programs/masters-by-research/master-of-science-computer-science-mr221'],
  ]),
  ...researchSchool('australia', 'Queensland University of Technology', 'Queensland University of Technology', 'https://www.qut.edu.au/courses/master-of-philosophy?international', AUSTRALIA_INTAKE, [
    ['Master of Philosophy (Information Technology)', '信息技术', '全日制 2 年', 'research', 'https://www.qut.edu.au/courses/master-of-philosophy?international'],
    ['Master of Philosophy (Data Science)', '数据科学', '全日制 2 年', 'research', 'https://www.qut.edu.au/courses/master-of-philosophy?international'],
  ]),
  ...researchSchool('australia', 'University of Wollongong', 'University of Wollongong', 'https://www.uow.edu.au/study/courses/master-of-philosophy---eis/', AUSTRALIA_INTAKE, [
    ['Master of Philosophy - Faculty of Engineering and Information Sciences (Computer Science)', '计算机科学', '全日制 2 年；可兼读', 'research', 'https://www.uow.edu.au/study/courses/master-of-philosophy---eis/?major=44179&students=international&year=2027'],
    ['Master of Philosophy - Faculty of Engineering and Information Sciences (Information Technology)', '信息技术', '全日制 2 年；可兼读', 'research', 'https://www.uow.edu.au/study/courses/master-of-philosophy---eis/?major=44226&students=international&year=2027'],
  ]),
];

export const mastersCatalogue: readonly MastersCatalogueEntry[] = [
  // 中国香港：8 所
  ...school('hong-kong', '香港大学', 'The University of Hong Kong', 'https://www.hku.hk/programmes/taught-postgraduate', HONG_KONG_INTAKE, '全日制 1 年', [
    ['MSc in Computer Science（General Stream，无 Delta X Fellowship）', '计算机科学'],
    ['Master of Business Administration', '工商管理', '全日制 1–2 年'],
    ['MSc in Data Science', '数据科学', '全日制 1 年', 'taught', 'https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-data-science-(msds)'],
    ['Master of Finance', '金融', '全日制 2 年'],
    ['Master of Economics', '经济学', '全日制 2 年'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['MSc in Business Analytics', '商业分析', '全日制 2 年'],
    ['Master of Accounting', '会计学', '全日制 2 年'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Architecture', '建筑学', '全日制 2 年'],
  ]),
  ...school('hong-kong', '香港中文大学', 'The Chinese University of Hong Kong', 'https://www.gs.cuhk.edu.hk/admissions/programme/taught-postgraduate', HONG_KONG_INTAKE, '全日制 1 年', [
    ['MSc in Computer Science', '计算机科学'],
    ['MSc in Data Science and Business Statistics', '数据科学'],
    ['MSc in Business Analytics', '商业分析'],
    ['Master of Accountancy', '会计学'],
    ['MSc in Finance', '金融'],
    ['Master of Business Administration', '工商管理', '全日制 2 年'],
    ['Master of Laws', '法学'],
    ['MA in Translation', '翻译'],
    ['MSc in Economics', '经济学'],
    ['Master of Education', '教育学'],
    ['MSc in Biomedical Engineering', '生物医学工程'],
    ['MSc in Marketing', '市场营销'],
  ]),
  ...school('hong-kong', '香港科技大学', 'The Hong Kong University of Science and Technology', 'https://pg.ust.hk/programs', HONG_KONG_INTAKE, '全日制 1 年', [
    ['MSc in International Management（MIMT）', '国际管理'],
    ['MSc in Information Technology', '计算机科学'],
    ['MSc in Big Data Technology', '数据科学'],
    ['MSc in Finance', '金融'],
    ['Master of Business Administration', '工商管理', '全日制 1–2 年'],
    ['MSc in Economics', '经济学'],
    ['MSc in Business Analytics', '商业分析'],
    ['MSc in Accounting', '会计学'],
    ['MSc in Financial Technology', '金融科技'],
    ['MSc in Environmental Science and Management', '环境科学'],
    ['MA in Humanities', '人文学'],
  ]),
  ...school('hong-kong', '香港城市大学', 'City University of Hong Kong', 'https://www.cityu.edu.hk/pg/taught-postgraduate', HONG_KONG_INTAKE, '全日制 1 年', [
    ['MSc in Computer Science', '计算机科学'],
    ['MSc in Data Science', '数据科学'],
    ['MSc in Artificial Intelligence', '人工智能', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/pg/programme/p75'],
    ['MSc in Cybersecurity', '网络安全', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-computing/department-of-computer-science/p91'],
    ['MSc in Artificial Intelligence for Sciences', '人工智能', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-computing/department-of-data-science/p79'],
    ['MSc in AI-Driven Innovation', '人工智能', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-engineering/department-of-systems-engineering/p89'],
    ['MSc in Artificial Intelligence in Business', '商业人工智能', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/department-of-information-systems/p85'],
    ['MSc in Digital Commerce and Computing', '数字商务', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-computing/department-of-computer-science/p17'],
    ['MSc in Computer and Information Engineering', '计算机与信息工程', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-engineering/department-of-electrical-engineering/p59'],
    ['MSc in Brain Computing and Artificial Intelligence', '脑计算与人工智能', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-biomedicine/department-of-neuroscience/p100'],
    ['MSc in FinTech and Digital Assets', '金融科技', '全日制 1 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/college-of-business/p94'],
    ['MSc in Biostatistics', '生物统计', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-computing/department-of-biostatistics/p97'],
    ['Master of Digital Health', '数字健康', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-biomedicine/college-of-biomedicine/p87'],
    ['MSc in Business Information Systems (Management of Intelligent Systems Stream)', '商务信息系统', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/department-of-information-systems/p05a'],
    ['MSc in Business Information Systems (Financial and Intelligent Technology Stream)', '商务信息系统', '全日制 1 年；兼读 2 年', 'taught', 'https://www.cityu.edu.hk/en/pg/programme/program-list/2027/college-of-business/department-of-information-systems/p05b'],
    ['MSc in Finance', '金融'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Laws', '法学'],
    ['MA in English Studies', '英语研究'],
    ['MSc in Electronic Information Engineering', '电子信息工程'],
    ['MSc in Business and Data Analytics', '商业与数据分析', '全日制 1 年；兼读 2 年'],
    ['MFA in Creative Media', '创意媒体', '全日制 2 年'],
    ['MSc in Energy and Environment', '能源与环境'],
  ]),
  ...school('hong-kong', '香港理工大学', 'The Hong Kong Polytechnic University', 'https://www.polyu.edu.hk/study/pg/taught-postgraduate', HONG_KONG_INTAKE, '全日制 1 年', [
    ['MSc in Information Technology', '计算机科学'],
    ['MSc in Data Science and Analytics', '数据科学'],
    ['MSc in Business Analytics', '商业分析', '全日制 1.5 年'],
    ['MSc in Finance（Investment Management）', '金融'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Design', '设计'],
    ['MSc in Civil Engineering', '土木工程'],
    ['MSc in Mechanical Engineering', '机械工程'],
    ['MSc in Nursing', '护理学'],
    ['MSc in Marketing Management', '市场营销'],
    ['MSc in Accountancy', '会计学'],
  ]),
  ...school('hong-kong', '香港浸会大学', 'Hong Kong Baptist University', 'https://gs.hkbu.edu.hk/programmes', HONG_KONG_INTAKE, '全日制 1 年', [
    ['MSc in Information Technology Management', '计算机科学'],
    ['MSc in Data Analytics and Artificial Intelligence', '数据科学'],
    ['MSc in Finance', '金融'],
    ['Master of Business Administration', '工商管理'],
    ['MA in Communication', '传播学'],
    ['MA in Translation and Bilingual Communication', '翻译'],
    ['Master of Chinese Medicine', '中医学', '全日制 2 年'],
    ['MSc in Environmental and Public Health Management', '环境与公共卫生'],
    ['MSocSc in Psychology', '心理学'],
    ['MFA in Film and Media Arts', '影视制作', '全日制 2 年'],
  ]),
  ...school('hong-kong', '岭南大学', 'Lingnan University', 'https://www.ln.edu.hk/sgs/taught-postgraduate', HONG_KONG_INTAKE, '全日制 1 年', [
    ['MSc in Finance', '金融'],
    ['MSc in Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['MA in Cultural Studies', '文化研究'],
    ['MSocSc in Psychology', '心理学'],
    ['MA in Translation', '翻译'],
    ['MSc in Environmental Science', '环境科学'],
    ['MA in Chinese', '中文'],
  ]),
  ...school('hong-kong', '香港教育大学', 'The Education University of Hong Kong', 'https://www.eduhk.hk/gradsch/', HONG_KONG_INTAKE, '全日制 1 年', [
    ['Master of Education', '教育学'],
    ['MA in Teaching English to Speakers of Other Languages', '英语教育'],
    ['MSc in Artificial Intelligence and Educational Technology', '人工智能与教育'],
    ['MSocSc in Psychology', '心理学'],
    ['MA in Chinese Studies', '中国研究'],
    ['MEd in Educational Leadership', '教育领导'],
    ['MSc in Applied Data Science', '数据科学'],
    ['MA in Visual Arts Education', '视觉艺术教育'],
  ]),

  // 中国澳门：8 所
  ...school('macau', '澳门大学', 'University of Macau', 'https://www.um.edu.mo/study/prospective-student/postgraduate/', MACAU_INTAKE, '全日制 2 年', [
    ['MSc in Computer Science', '计算机科学'],
    ['MSc in Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['Master of Laws', '法学'],
    ['MA in English Studies', '英语研究'],
    ['Master of Education', '教育学'],
    ['MSc in Civil Engineering', '土木工程'],
    ['MSocSc in Psychology', '心理学'],
    ['MSc in Biomedical Sciences', '生物医学'],
  ]),
  ...school('macau', '澳门科技大学', 'Macau University of Science and Technology', 'https://www.must.edu.mo/en/admission/postgraduate', MACAU_INTAKE, '全日制 2 年', [
    ['MSc in Information Technology', '计算机科学', '全日制 2 年', 'taught', 'https://fie.must.edu.mo/id-1439/program/view/id-210.html?locale=zh_CN'],
    ['MSc in Applied Mathematics and Data Science', '数据科学', '全日制 2 年', 'taught', 'https://fie.must.edu.mo/id-1439/program/view/id-215.html'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['Master of Laws', '法学'],
    ['MSc in Chinese Medicine', '中医学', '全日制 3 年'],
    ['MSc in Hotel Management', '酒店管理'],
    ['MA in Communication', '传播学'],
    ['MSc in Civil Engineering', '土木工程'],
    ['MSc in Artificial Intelligence', '人工智能', '全日制 2 年', 'taught', 'https://fie.must.edu.mo/id-1439/program/view/id-328.html?locale=zh_CN'],
  ]),
  ...school('macau', '澳门城市大学', 'City University of Macau', 'https://ado.cityu.edu.mo/list-26/257', MACAU_INTAKE, '全日制 2 年', [
    ['Master of Science in Financial Technology', '金融科技'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Data Science', '数据科学', '全日制 2 年', 'taught', 'https://fds.cityu.edu.mo/MastersProgramme'],
    ['Master of Computer Science', '计算机科学', '全日制 2 年', 'taught', 'https://fds.cityu.edu.mo/page-136'],
    ['Master of Artificial Intelligence', '人工智能', '全日制 2 年', 'taught', 'https://fds.cityu.edu.mo/page-248'],
    ['Master of Management Analytics', '数据科学'],
    ['Master of Design', '设计'],
    ['Master of Applied Psychology', '心理学'],
    ['Master of Education', '教育学'],
  ]),
  ...school('macau', '澳门理工大学', 'Macao Polytechnic University', 'https://www.mpu.edu.mo/admission_overseas/en/pg_admission_routes.html', MACAU_INTAKE, '全日制 2 年', [
    ['Master of Science in Big Data and Internet of Things', '计算机科学', '全日制 2 年', 'taught', 'https://fca.mpu.edu.mo/zh-hant/study/master-degree-programmes/master-of-science-in-big-data-and-internet-of-things-applicable-to-20232024-intake-and-onwards'],
    ['Master of Science in Environmental Intelligence', '人工智能', '全日制 2 年', 'taught', 'https://fca.mpu.edu.mo/zh-hant/study/master-degree-programmes/master-of-science-in-environmental-intelligence'],
    ['Master of Science in Finance with Data Analytics', '数据科学', '全日制 2 年', 'taught', 'https://fcg.mpu.edu.mo/zh-hant/study/master-degree-programmes/master-of-science-in-finance-with-data-analytics'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Business Administration in Gaming Management', '工商管理'],
    ['Master of Chinese-Portuguese Translation and Interpreting', '翻译'],
    ['Master of Education (Cultural Communication and Education)', '教育学'],
    ['Master of Public Administration', '公共管理'],
  ]),
  ...school('macau', '澳门旅游大学', 'Macao University of Tourism', 'https://www.utm.edu.mo/admission/en/postgraduate_programmes/index.html', '2027 年 8 月下旬入学', '全日制 2 年', [
    ['MSc in Innovative Hospitality Management', '酒店管理', '全日制 2 年（英文授课，晚间）'],
    ['MSc in International Tourism Management', '旅游管理', '全日制 2 年（中文/英文班，日间）'],
    ['MSc in International Events Management', '会展管理', '全日制 2 年（中文班日间；英文班晚间）'],
    ['MSc in Heritage Management', '遗产管理', '全日制 2 年（英文授课，日间）'],
    ['MSc in International Food and Beverage Management', '餐饮管理', '全日制 2 年（中文授课，日间）'],
    ['MSc in Digital Marketing and Analytics', '数据分析', '全日制 2 年（中文授课，日间）', 'taught', 'https://www.utm.edu.mo/stm/filemanager/common/MSc%20DMA%20(Eng).pdf'],
    ['MSc in Cultural and Creative Industries Management', '文化创意产业', '全日制 2 年（中文授课，日间）'],
    ['MSc in Luxury Hospitality and Health Service Management', '酒店管理', '全日制 2 年（中文授课，日间）'],
  ]),
  ...school('macau', '澳门圣若瑟大学', 'University of Saint Joseph', 'https://www.usj.edu.mo/en/admissions/graduate-admissions/', MACAU_INTAKE, '全日制 2 年', [
    ['Master of Business Administration', '工商管理'],
    ['Master of Business Analytics', '数据科学', '非全日制 2 年（晚间）', 'taught', 'https://www.usj.edu.mo/en/course/master-of-business-analytics/'],
    ['Master of Environmental Sciences and Management', '环境科学'],
    ['Master of Organisational Psychology', '心理学'],
    ['Master of Education', '教育学'],
    ['Master of Design (Specialisation in Interactive Design)', '设计'],
    ['Master of Communication and Media', '传播学'],
    ['Master of Social Work', '社会工作'],
  ]),
  ...school('macau', '镜湖护理学院', 'Kiang Wu Nursing College of Macau', 'https://www.kwnc.edu.mo/en/admission', MACAU_INTAKE, '全日制 2 年', [
    ['MSc in Nursing', '护理学'],
    ['MSc in Health Management', '健康管理'],
    ['MSc in Community Health Nursing', '社区护理'],
    ['MSc in Gerontological Nursing', '老年护理'],
    ['MSc in Nursing Education', '护理教育'],
    ['MSc in Clinical Nursing', '临床护理'],
  ]),
  ...school('macau', '澳门管理学院', 'Macau Management Institute', 'https://www.mmi.edu.mo/en/', MACAU_INTAKE, '全日制 2 年', [
    ['Master of Business Administration', '工商管理'],
    ['MSc in Management', '管理学'],
    ['MSc in Finance', '金融'],
    ['MSc in Marketing', '市场营销'],
    ['MSc in Human Resource Management', '人力资源管理'],
    ['MSc in Accounting', '会计学'],
  ]),

  // 新加坡：8 所
  ...school('singapore', '新加坡国立大学', 'National University of Singapore', 'https://www.comp.nus.edu.sg/programmes/pg/', SINGAPORE_INTAKE, '全日制 1–1.5 年', [
    ['Master of Computing（Infocomm Security Specialisation）', '计算机与信息安全'],
    ['Master of Computing（Computer Science）', '计算机科学'],
    ['MSc in Data Science and Machine Learning', '数据科学'],
    ['Master of Business Administration', '工商管理', '全日制 2 年'],
    ['MSc in Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Public Policy', '公共政策', '全日制 2 年'],
    ['MSc in Statistics', '统计学'],
    ['MSc in Biomedical Engineering', '生物医学工程'],
    ['MA in Southeast Asian Studies', '东南亚研究'],
  ]),
  ...school('singapore', '南洋理工大学', 'Nanyang Technological University', 'https://www.ntu.edu.sg/education/graduate-programme', SINGAPORE_INTAKE, '全日制 1 年', [
    ['MSc in Cybersecurity (Applied Cybersecurity)', '网络安全', '全日制 1 年', 'taught', 'https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-cybersecurity-(applied-cybersecurity'],
    ['MSc in Blockchain', '金融科技', '全日制 1 年', 'taught', 'https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-blockchain'],
    ['Master of Computing in Applied AI (MCAAI)', '应用人工智能', '全日制 1 年；兼读 2 年', 'taught', 'https://www.ntu.edu.sg/admissions/graduate/programme/master-of-computing-in-applied-ai-mcaai'],
    ['MSc in Artificial Intelligence', '人工智能', '全日制 1 年；兼读 2 年', 'taught', 'https://www.ntu.edu.sg/computing/admissions/graduate-programmes/detail/master-of-science-in-artificial-intelligence'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['MSc in Data Science', '数据科学', '全日制 1 年', 'taught', 'https://www.ntu.edu.sg/education/graduate-programme/master-of-science-in-data-science-(msds)'],
    ['MA in Communication', '传播学'],
    ['MSc in Civil Engineering', '土木工程'],
    ['MSc in Materials Science and Engineering', '材料科学'],
    ['MSc in Economics', '经济学'],
    ['Master of Education', '教育学'],
  ]),
  ...school('singapore', '新加坡管理大学', 'Singapore Management University', 'https://www.smu.edu.sg/programmes/postgraduate', SINGAPORE_INTAKE, '全日制 1 年', [
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['Master of Science in Computing', '计算机科学', '全日制 1 年', 'taught', 'https://computing.smu.edu.sg/mscomputing'],
    ['Master of Laws', '法学'],
    ['MA in Economics', '经济学'],
    ['MSc in Accounting', '会计学'],
    ['MSc in Innovation', '创新管理'],
    ['MSocSc in Psychology', '心理学'],
  ]),
  ...school('singapore', '新加坡科技设计大学', 'Singapore University of Technology and Design', 'https://www.sutd.edu.sg/Education/Graduate-Programmes', SINGAPORE_INTAKE, '全日制 1–2 年', [
    ['MSc in Architecture', '建筑学', '全日制 2 年'],
    ['MSc in Engineering', '工程学'],
    ['MSc in Artificial Intelligence', '人工智能'],
    ['MSc in Design', '设计'],
    ['MSc in Technology Entrepreneurship', '科技创业'],
    ['MSc in Urban Science', '城市科学'],
    ['MSc in Systems Engineering', '系统工程'],
    ['MSc in Digital Manufacturing', '数字制造'],
  ]),
  ...school('singapore', '新加坡理工大学', 'Singapore Institute of Technology', 'https://www.singaporetech.edu.sg/postgraduate', '2027/2028 学年（1/5/9 月入学）', '全日制 1–2 年', [
    ['Master of Health Sciences', '健康科学'],
    ['Master of Science in Civil Engineering', '土木工程'],
    ['Master of Science in Electrical and Electronic Engineering', '电子电气工程'],
    ['Master of Science in Mechanical Engineering', '机械工程'],
    ['Master of Engineering (Computer Science and Information Systems)', '计算机科学', '研究型 2–4 年', 'research', 'https://www.singaporetech.edu.sg/postgraduate/master-engineering'],
    ['Master of Clinical Research in Health Sciences', '临床研究', '研究型 2–4 年', 'research'],
  ]),
  ...school('singapore', '新加坡社科大学', 'Singapore University of Social Sciences', 'https://www.suss.edu.sg/programmes/graduate', SINGAPORE_INTAKE, '全日制 1–2 年', [
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['MSocSc in Psychology', '心理学'],
    ['Master of Education', '教育学'],
    ['MA in Chinese', '中文'],
    ['Master of Science in Data Analytics and Visualisation', '数据科学', '全日制 1 年（最长 1.5 年）', 'taught', 'https://www.suss.edu.sg/programmes/detail/master-of-science-in-data-analytics-and-visualisation-chinese'],
    ['MA in Counselling', '心理咨询'],
    ['MSc in Management', '管理学'],
  ]),
  ...school('singapore', '拉萨尔艺术学院', 'LASALLE College of the Arts', 'https://www.lasalle.edu.sg/programmes/postgraduate', SINGAPORE_INTAKE, '全日制 1–2 年', [
    ['MA in Fine Arts', '美术'],
    ['MA in Design', '设计'],
    ['MA in Film', '电影'],
    ['MA in Arts Management', '艺术管理'],
    ['MA in Creative Writing', '创意写作'],
    ['MA in Fashion', '时尚'],
    ['MA in Animation', '动画'],
    ['MA in Music', '音乐'],
  ]),
  ...school('singapore', '南洋艺术学院', 'Nanyang Academy of Fine Arts', 'https://www.nafa.edu.sg/programmes/postgraduate', SINGAPORE_INTAKE, '全日制 1–2 年', [
    ['MA in Fine Arts', '美术'],
    ['MA in Design', '设计'],
    ['MA in Music', '音乐'],
    ['MA in Arts Management', '艺术管理'],
    ['MA in Arts Education', '艺术教育'],
    ['MA in Contemporary Art', '当代艺术'],
    ['MA in Visual Communication', '视觉传达'],
    ['MA in Performance', '表演'],
  ]),

  // 英国：9 所
  ...school('uk', 'University of Oxford', 'University of Oxford', 'https://www.ox.ac.uk/admissions/graduate/courses', UK_INTAKE, '全日制 1 年', [
    ['MSc in Advanced Computer Science', '计算机科学'],
    ['Master of Business Administration', '工商管理', '全日制 1 年'],
    ['MSc in Financial Economics', '金融', '全日制 9 个月'],
    ['MSc in Social Data Science', '数据科学', '全日制 10 个月'],
    ['Master of Laws', '法学'],
    ['Master of Public Policy', '公共政策'],
    ['MPhil in Education', '教育学', '全日制 2 年', 'research'],
    ['MSc in Biomedical Engineering', '生物医学工程'],
    ['MSt in History', '历史学'],
  ]),
  ...school('uk', 'University of Cambridge', 'University of Cambridge', 'https://www.postgraduate.study.cam.ac.uk/courses', UK_INTAKE, '全日制 1 年', [
    ['MPhil in Advanced Computer Science', '计算机科学', '全日制 9 个月', 'research'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['MPhil in Economics', '经济学', '全日制 1 年', 'research'],
    ['Master of Laws', '法学'],
    ['MPhil in Education', '教育学', '全日制 1 年', 'research'],
    ['MPhil in Engineering', '工程学', '全日制 1 年', 'research', 'https://www.postgraduate.study.cam.ac.uk/courses/directory/egegmpmeg'],
    ['MPhil in Public Health', '公共卫生', '全日制 1 年', 'research'],
    ['MPhil in History', '历史学', '全日制 1 年', 'research'],
    ['MPhil in Data Intensive Science', '数据科学', '全日制 10 个月'],
    ['MPhil in Machine Learning and Machine Intelligence', '人工智能', '全日制 11 个月'],
  ]),
  ...school('uk', 'Imperial College London', 'Imperial College London', 'https://www.imperial.ac.uk/study/courses/postgraduate-taught/', UK_INTAKE, '全日制 1 年', [
    ['MSc in Computing', '计算机科学'],
    ['MSc in Artificial Intelligence', '人工智能'],
    ['MSc Finance', '金融'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Statistics (Data Science and Machine Learning)', '数据科学'],
    ['MSc in Engineering', '工程学'],
    ['MSc in Public Health', '公共卫生'],
    ['MSc in Design Engineering', '设计工程'],
    ['MSc Economics & Strategy for Business', '经济学', '全日制 12 个月'],
    ['MSc in Biomedical Engineering', '生物医学工程'],
  ]),
  ...school('uk', 'University College London', 'University College London', 'https://www.ucl.ac.uk/prospective-students/graduate/taught-degrees', UK_INTAKE, '全日制 1 年', [
    ['MSc in Computer Science', '计算机科学'],
    ['MSc in Data Science', '数据科学'],
    ['MSc in Artificial Intelligence and Data Engineering', '人工智能', '全日制 1 年', 'taught', 'https://www.ucl.ac.uk/prospective-students/graduate/taught-degrees/artificial-intelligence-and-data-engineering-msc'],
    ['Master of Business Administration', '工商管理'],
    ['MSc Finance', '金融', '全日制 11 个月'],
    ['Master of Laws', '法学'],
    ['MA in Education', '教育学'],
    ['MSc in Psychology', '心理学'],
    ['MSc in Architecture', '建筑学'],
    ['MSc in Public Health', '公共卫生'],
    ['MSc Economics', '经济学'],
  ]),
  ...school('uk', 'London School of Economics and Political Science', 'London School of Economics and Political Science', 'https://www.lse.ac.uk/study-at-lse/graduate', UK_INTAKE, '全日制 1 年', [
    ['MSc Finance', '金融', '全日制 10 个月'],
    ['MSc Economics', '经济学', '全日制 10 个月'],
    ['MSc in Data Science', '数据科学'],
    ['Master of Laws', '法学'],
    ['MSc Management, Strategy and Economic Analysis', '管理学', '全日制 12 个月'],
    ['MSc Accounting and Finance', '会计学', '全日制 10 个月'],
    ['Master of Public Policy', '公共政策'],
    ['MSc in Psychology', '心理学'],
    ['MSc in Media and Communications', '媒体与传播'],
    ['MSc in International Relations', '国际关系'],
  ]),
  ...school('uk', 'The University of Edinburgh', 'The University of Edinburgh', 'https://www.ed.ac.uk/studying/postgraduate', UK_INTAKE, '全日制 1 年', [
    ['MSc in Computer Science', '计算机科学'],
    ['MSc in Artificial Intelligence', '人工智能'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['Master of Laws', '法学'],
    ['MSc in Data Science', '数据科学'],
    ['MSc in Education', '教育学'],
    ['MSc in Psychology', '心理学'],
    ['MSc in Public Health', '公共卫生'],
    ['MSc in Design Informatics', '设计信息学'],
  ]),
  ...school('uk', 'The University of Manchester', 'The University of Manchester', 'https://www.manchester.ac.uk/study/masters/', UK_INTAKE, '全日制 1 年', [
    ['MSc in Advanced Computer Science', '计算机科学', '全日制 1 年', 'taught', 'https://www.manchester.ac.uk/study/masters/courses/list/21573/msc-advanced-computer-science/'],
    ['MSc in Artificial Intelligence', '人工智能'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['Master of Laws', '法学'],
    ['MSc in Data Science', '数据科学'],
    ['MSc in Education', '教育学'],
    ['MSc in Psychology', '心理学'],
    ['MSc in Engineering', '工程学'],
    ['MSc in Public Health', '公共卫生'],
  ]),
  ...school('uk', "King's College London", "King's College London", 'https://www.kcl.ac.uk/study/postgraduate-taught', UK_INTAKE, '全日制 1 年', [
    ['MSc in Advanced Computing', '计算机科学', '全日制 1 年', 'taught', 'https://www.kcl.ac.uk/study/postgraduate-taught/courses/advanced-computing-msc'],
    ['MSc in Artificial Intelligence', '人工智能'],
    ['Master of Business Administration', '工商管理'],
    ['MSc in Finance', '金融'],
    ['Master of Laws', '法学'],
    ['MSc in Data Science', '数据科学'],
    ['MSc in Education', '教育学'],
    ['MSc in Psychology', '心理学'],
    ['MSc in Public Health', '公共卫生'],
    ['MA in Digital Culture', '数字文化'],
  ]),
  ...researchSchool('uk', 'Queen Mary University of London', 'Queen Mary University of London', 'https://www.qmul.ac.uk/postgraduate/taught/coursefinder/courses/computer-science-by-research-msc/', UK_INTAKE, [
    ['Computer Science by Research MSc', '计算机科学', '全日制 1 年；非全日制 2 年', 'research'],
  ]),

  // 澳大利亚：8 所
  ...school('australia', 'The University of Melbourne', 'The University of Melbourne', 'https://study.unimelb.edu.au/find/courses/graduate/', AUSTRALIA_INTAKE, '全日制 1.5–2 年', [
    ['Master of Computer Science', '计算机科学'],
    ['Master of Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Architecture', '建筑学'],
  ]),
  ...school('australia', 'The University of Sydney', 'The University of Sydney', 'https://www.sydney.edu.au/courses/postgraduate.html', AUSTRALIA_INTAKE, '全日制 1.5–2 年', [
    ['Master of Computer Science', '计算机科学'],
    ['Master of Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Architecture', '建筑学'],
  ]),
  ...school('australia', 'UNSW Sydney', 'UNSW Sydney', 'https://www.unsw.edu.au/study/postgraduate', AUSTRALIA_INTAKE, '全日制 1.5–2 年', [
    ['Master of Information Technology', '信息技术', '全日制 2 年', 'taught', 'https://www.unsw.edu.au/study/postgraduate/master-of-information-technology'],
    ['Master of Data Science', '数据科学', '100% 在线 1.7 年', 'taught', 'https://www.handbook.unsw.edu.au/postgraduate/programs/2027/8646'],
    ['Master of Data Science and Decisions', '数据科学', '全日制 2 年', 'taught', 'https://www.unsw.edu.au/study/postgraduate/master-of-data-science-and-decisions'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Architecture', '建筑学'],
  ]),
  ...school('australia', 'The Australian National University', 'The Australian National University', 'https://www.anu.edu.au/study/apply/postgraduate', AUSTRALIA_INTAKE, '全日制 1–2 年', [
    ['Master of Computing', '计算机科学'],
    ['Master of Computing (Advanced)', '计算机科学', '全日制 2 年', 'taught', 'https://programsandcourses.anu.edu.au/2027/program/7722XVCOMP'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Policy', '公共政策'],
    ['Master of Science', '理学'],
  ]),
  ...school('australia', 'Monash University', 'Monash University', 'https://www.monash.edu/study/courses/postgraduate', AUSTRALIA_INTAKE, '全日制 1.5–2 年', [
    ['Master of Artificial Intelligence', '人工智能', '全日制 1.5–2 年', 'taught', 'https://www.monash.edu/study/courses/find-a-course/artificial-intelligence-c6007'],
    ['Master of Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Design', '设计'],
  ]),
  ...school('australia', 'The University of Queensland', 'The University of Queensland', 'https://study.uq.edu.au/study-options/programs?level=postgraduate', AUSTRALIA_INTAKE, '全日制 1–2 年', [
    ['Master of Computer Science（5522）', '计算机科学'],
    ['Master of Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Architecture', '建筑学'],
  ]),
  ...school('australia', 'Adelaide University', 'Adelaide University', 'https://adelaide.edu.au/study/degrees/', AUSTRALIA_INTAKE, '全日制 1.5–2 年', [
    ['Master of Computer Science', '计算机科学'],
    ['Master of Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Wine Business', '葡萄酒商业'],
  ]),
  ...school('australia', 'The University of Western Australia', 'The University of Western Australia', 'https://www.uwa.edu.au/study/postgraduate', AUSTRALIA_INTAKE, '全日制 1.5–2 年', [
    ['Master of Information Technology', '信息技术', '全日制 1.5–2 年', 'taught', 'https://www.uwa.edu.au/study/courses/master-of-information-technology'],
    ['Master of Data Science', '数据科学'],
    ['Master of Business Administration', '工商管理'],
    ['Master of Finance', '金融'],
    ['Master of Laws', '法学'],
    ['Master of Education', '教育学'],
    ['Master of Psychology', '心理学'],
    ['Master of Engineering', '工程学'],
    ['Master of Public Health', '公共卫生'],
    ['Master of Architecture', '建筑学'],
  ]),
  ...researchCatalogue,
];

export const mastersCatalogueByYear = new Map<number, readonly MastersCatalogueEntry[]>([
  [2027, mastersCatalogue],
]);
