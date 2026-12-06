import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-06';

/**
 * P1 收尾批次：UNSW 数据科学、香港城市大学计算机 MPhil、南洋理工 MEng。
 *
 * 这一批只补官网能逐条对上的字段，并明确区分：
 * - UNSW Master of Data Science（8646）是 100% 在线项目，不符合澳洲学生签证；
 *   同一所学校另录 Master of Data Science and Decisions（8959）作为线下目标。
 * - 香港城市大学数据科学系明确写“MPhil applications are not considered”，
 *   因此目录删除 MPhil in Data Science，只保留计算机系可核验的 MPhil in Computer Science。
 * - NTU MEng 是研究型项目；项目页与 research FAQ 的英语口径冲突，未写死最低分。
 */
export const expandedAdmissionsProgrammes7: AdmissionsProgramme[] = [
  {
    key: 'p_australia_jr1fl4',
    kind: 'masters',
    region: 'australia',
    university: 'UNSW Sydney',
    programme: 'Master of Data Science',
    subject: '数据科学',
    studyType: 'taught',
    studyMode: '100% 在线 1.7 年',
    durationMonths: 20,
    tuitionText: '2027 国际生费率以 UNSW Online 官网为准',
    currency: 'AUD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: 'UNSW 研究生通用标准，单项不低于 6.0' },
        { test: 'toefl', minimum: 90, note: '写作 23，阅读/听力/口语 22' },
        { test: 'pte', minimum: 64, note: '单项不低于 54' },
      ],
      requiredBackground: [
        '完成 UNSW Graduate Diploma in Data Science，WAM 至少 65；或',
        '数据科学/计算机/经济/数学/统计等同类本科，且至少 3 门 Level III 数学、统计、计算机或计量经济课程均分 70+',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '两条入学路径二选一：Graduate Diploma WAM 65+，或同类本科 3 门 Level III 课程均分 70+',
        '100% 在线项目，不符合澳洲学生签证资格；不适合作为线下留学目标',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2027 Handbook Program 8646：1.7 年、72 UOC、Fully online',
        '6 个 Hexamester 入学口，8 周一个 study block',
        'UNSW Online 明确说明：线上项目不签发学生签证，不需要也不符合在澳学习签证条件',
        '如目标是赴澳线下读数据科学，应改看同校 Master of Data Science and Decisions（8959）',
      ],
      sourceUrl: 'https://www.handbook.unsw.edu.au/postgraduate/programs/2027/8646',
      sourceNote:
        'UNSW 2027 Handbook Program 8646：1.7 年、72 UOC、Fully online；Minimum Entry 为 Graduate Diploma in Data Science WAM 65+，或同类本科 3 门 Level III 课程均分 70+。UNSW Online 页面明确线上项目不符合澳洲学生签证。英语分数按 UNSW 研究生通用标准标注，项目页未单列更高要求。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.handbook.unsw.edu.au/postgraduate/programs/2027/8646',
    sourceNote: '目录保留该项目但明确标注 100% 在线；不能把它当作可赴澳的线下硕士。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_australia_13xgocy',
    kind: 'masters',
    region: 'australia',
    university: 'UNSW Sydney',
    programme: 'Master of Data Science and Decisions',
    subject: '数据科学',
    studyType: 'taught',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '2026 国际生指示性首年 A$62,000；2027 费率以官网为准',
    currency: 'AUD',
    requirements: {
      minimumGpa: 70,
      gpaScale: 100,
      english: [
        { test: 'ielts', minimum: 6.5, note: 'UNSW 研究生通用标准，单项不低于 6.0' },
        { test: 'toefl', minimum: 90, note: '写作 23，阅读/听力/口语 22' },
        { test: 'pte', minimum: 64, note: '单项不低于 54' },
      ],
      requiredBackground: [
        '认可的本科学位，具备大量定量内容的相关学科（商科、商务、工程、数学、理学、技术、医学、社会科学等）',
      ],
      prerequisites: [
        '大学本科至少 1 门多变量微积分',
        '大学本科至少 1 门线性代数',
      ],
      manualHardRequirements: [
        '整体平均分 70+（按 UNSW Postgraduate Coursework Entry Calculator 换算）',
      ],
      experience: '',
      portfolio: '',
      other: [
        '2 年全日制，96 UOC，悉尼 Kensington 校区，Term 1 / Term 3 入学',
        '4 个 specialisation：Computational、Business、Behavioural、Quantitative Data Science and Decisions',
        '含 12 UOC 的 Data Science and Decisions Project A/B 研究项目',
        '2026 指示性首年国际生 A$62,000；2027 官方费率尚未公布，未写成 2027 已确认金额',
        '2027 国际生截止日期按 UNSW Closing Dates 与项目页；本项目未单列固定日期',
      ],
      sourceUrl: 'https://www.unsw.edu.au/study/postgraduate/master-of-data-science-and-decisions',
      sourceNote:
        'UNSW 2027 Master of Data Science and Decisions（8959）官方课程页与 2027 Handbook：2 年、96 UOC、Face-to-face、Term 1/3、Kensington；相关定量本科且 overall average 70+；先修多变量微积分与线性代数；4 个 specialisation，含 12 UOC research project。2026 指示性首年国际生 A$62,000，2027 费率未公布。英语按 UNSW 研究生通用标准标注。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.unsw.edu.au/study/postgraduate/master-of-data-science-and-decisions',
    sourceNote: '这是 UNSW 线下数据科学硕士；与 100% 在线的 Master of Data Science（8646）分开呈现，避免把线上项目当留学目标。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_hong_kong_le220l',
    kind: 'masters',
    region: 'hong-kong',
    university: '香港城市大学',
    programme: 'MPhil in Computer Science',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 2 年',
    durationMonths: 24,
    tuitionText: '政府资助 HK$3,508/月；自费 HK$7,016/月（2026-07 更新）',
    currency: 'HKD',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        { test: 'ielts', minimum: 6.5, note: '总分 6.5；成绩两年内有效' },
        { test: 'toefl', minimum: 79, note: '2026-01-21 前考试；成绩两年内有效' },
        { test: 'toefl', minimum: 4.5, note: '2026-01-21 起新分制；成绩两年内有效' },
      ],
      requiredBackground: [
        '认可大学的相关学士学位，至少一级或二级荣誉（或同等学历）',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '相关学士学位，至少二级荣誉或同等学历',
        '2 封学术推荐信',
        '申请费 HK$500（不可退）',
      ],
      experience: '',
      portfolio: '',
      other: [
        '计算机系 MPhil / PhD 项目；全日制 MPhil 正常修业 2 年',
        '政府资助学费 HK$3,508/月；自费 HK$7,016/月；延期另收 continuation fee',
        'College of Computing 接受 IELTS 6.5 / TOEFL 79（或新分制 4.5），也接受 CET-6 490（个案审核）',
        '数据科学系明确不接收 MPhil 申请，因此目录不保留 MPhil in Data Science',
      ],
      sourceUrl: 'https://www.cs.cityu.edu.hk/academic-programmes/master-philosophy-doctor-philosophy/admissions',
      sourceNote:
        '香港城市大学计算机系 MPhil/PhD Admissions 页（2026-07-23 更新）：MPhil 需相关学士学位一级/二级荣誉；英语 IELTS 6.5 或 TOEFL 79（2026-01-21 后新分制 4.5）；学费政府资助 HK$3,508/月、自费 HK$7,016/月。申请费与 2 封推荐信取自 CityU 研究学位通用要求页。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.cs.cityu.edu.hk/academic-programmes/master-philosophy-doctor-philosophy/admissions',
    sourceNote: '项目级要求来自 CityU 计算机系官方 MPhil/PhD Admissions 页；数据科学系 MPhil 不开放，已从目录移除。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_singapore_88svtd',
    kind: 'masters',
    region: 'singapore',
    university: '南洋理工大学',
    programme: 'Master of Engineering (by Research)',
    subject: '计算机科学与工程',
    studyType: 'research',
    studyMode: '全日制 1–3 年',
    durationMonths: 12,
    tuitionText: '',
    currency: '',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [],
      requiredBackground: [
        '学士学位，至少 Honours (Distinction) 或同等学历',
        '具备在拟研究领域独立开展研究的能力',
      ],
      prerequisites: [],
      manualHardRequirements: [
        '非新加坡自治大学毕业生需 GRE/GMAT；可申请豁免',
        '印度申请者可提交 GATE 90th percentile 替代 GRE',
        '研究计划、CV、SOP、2 封学术推荐信',
      ],
      experience: '',
      portfolio: '',
      other: [
        'CCDS 研究型硕士，全日制 1–3 年；研究方向含 AI、Data Science、Cyber Security、软件工程等',
        '英语要求：项目页写 TOEFL/IELTS 均可，未公布统一最低分；研究型 FAQ 另写 IELTS 7.0，口径冲突，未写死',
        '申请费 SGD50（不可退）',
        'TOEFL/IELTS 成绩两年内有效；GRE 五年内有效',
      ],
      sourceUrl: 'https://www.ntu.edu.sg/education/graduate-programme/ccds-master-of-engineering',
      sourceNote:
        'NTU CCDS Master of Engineering (by Research) 官方项目页：学士至少 Honours (Distinction)；非新加坡自治大学需 GRE/GMAT（可豁免），印度 GATE 90th percentile；研究计划、CV、SOP、2 封学术推荐；全日制 1–3 年；申请费 SGD50。项目页写 TOEFL/IELTS 均可但未给最低分，研究型 FAQ 另写 IELTS 7.0，未把冲突口径写成硬门槛。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.ntu.edu.sg/education/graduate-programme/ccds-master-of-engineering',
    sourceNote: '项目级要求来自 NTU CCDS 官方 MEng 页面；英语最低分存在口径冲突，保留“待确认”。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
