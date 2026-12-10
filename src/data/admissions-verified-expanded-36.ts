import type { AdmissionsProgramme } from '@/lib/admissions/workspace-types';

const VERIFIED_ON = '2026-12-10';

/**
 * 英国计算机博士第三批：Imperial Computing Research、UCL Computer Science。
 *
 * 两条都只写官网能逐条对上的内容。Imperial 2027/28 学费尚未在课程页
 * 给出，UCL 课程页核对时仍为 2026/27 版本，因此两处都明确写“待公布”，
 * 不拿旧年份金额代替 2027/28 预算。
 */
export const expandedAdmissionsProgrammes36: AdmissionsProgramme[] = [
  {
    key: 'p_uk_16iso7n',
    kind: 'phd',
    region: 'uk',
    university: 'Imperial College London',
    programme: 'Computing Research PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 3–4 年；兼读 5–6 年',
    durationMonths: 36,
    tuitionText: '2027/28 国际生学费待 Imperial 公布；官网当前未列该课程 2027/28 费率',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'Standard：总分 6.5，各单项不低于 6.0',
        },
        {
          test: 'toefl',
          minimum: 92,
          note: 'Standard：总分 92，各单项不低于 20',
        },
        {
          test: 'pte',
          minimum: 62,
          note: 'Standard：总分 62，各单项不低于 56',
        },
      ],
      requiredBackground: [
        '相关科学或技术学科硕士达到 First Class 或 Distinction（如计算机、数学）',
        '只有本科学位通常不被考虑；可先申请本系 MSc 作为过渡',
        '硕士为 Distinction 时，本科通常也需达到英国 2:1 或同等水平',
        '极少数没有硕士但有大量相关产业研究经验的申请人可按例外评估',
      ],
      prerequisites: [
        '在申请中列出 3–4 位潜在导师，并说明研究方向匹配',
        '提交 1–2 页个人陈述，说明读博动机、相关经历与职业目标',
        '提交 3–5 页研究陈述，含研究问题、文献、方法与可行性',
        '提交本科与硕士完整成绩单（逐科成绩）和 CV',
        '至少 2 封推荐信，评价申请人从事研究的能力',
        '通过 Imperial 在线系统提交；Proposed studies 选择 General',
        '申请前无需先获得导师邮件同意，但建议先了解研究组',
      ],
      manualHardRequirements: [
        '相关学科硕士达到 First Class 或 Distinction；只有本科通常不进入主轮评审',
        '硕士为 Distinction 时，本科也通常需达到英国 2:1 或同等水平',
        '英语 Standard：IELTS 6.5（单项 6.0）或 TOEFL 92（单项 20）',
        '提交 CV、1–2 页个人陈述、3–5 页研究陈述、本科与硕士完整成绩单',
        '至少 2 封推荐信，并在申请中列出 3–4 位潜在导师',
        '2027 年 4 月/10 月入学的资助评审截止：2026-10-01、2026-12-01、2027-02-01、2027-04-01',
        '申请费为 0；在系统中选择 Computing Research，Proposed studies 选 General',
        '2027/28 国际生学费待官网公布，不用 2026/27 金额代替',
      ],
      experience:
        '不强制工作经验；没有硕士的申请人需以研究项目、论文、产业研究经历等补偿性证据证明研究能力。',
      portfolio: '',
      other: [
        '全日制 3–4 年，兼读 5–6 年',
        '每年约 50–70 人进入计算机系博士项目；约 80% 博士生获得资助',
        '系里每年最多 30 个全奖 studentship，按学术优秀与研究潜力评审',
        '2027 年 4 月或 10 月入学；国际生需预留 ATAS/签证时间',
        '2027/28 学费未公布，预算需等官网更新',
        '英语 Standard 也接受 TOEFL 92（单项 20）、PTE 62（单项 56）',
      ],
      sourceUrl: 'https://www.imperial.ac.uk/computing/prospective-students/phd/',
      sourceNote:
        '2026-12-10 核对 Imperial Department of Computing 官方 PhD 页与 PhD application guidelines：全日制 3–4 年、兼读 5–6 年；相关硕士 First/Distinction，只有本科通常不考虑；英语 Standard 为 IELTS 6.5（单项 6.0）/TOEFL 92（单项 20）/PTE 62（单项 56）；材料含 CV、1–2 页个人陈述、3–5 页研究陈述、本科与硕士成绩单、至少 2 封推荐信、3–4 位潜在导师；申请费 0；2027 年 4 月/10 月入学资助评审截止为 2026-10-01、2026-12-01、2027-02-01、2027-04-01。2027/28 学费未在课程页公布，故留待公布。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl: 'https://www.imperial.ac.uk/computing/prospective-students/phd/',
    sourceNote:
      '项目名、学制、入学要求、材料、英语与资助轮次来自 Imperial 计算机系官方 PhD 页与 application guidelines；2027/28 学费未公布，不写旧金额。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
  {
    key: 'p_uk_sa62rv',
    kind: 'phd',
    region: 'uk',
    university: 'University College London',
    programme: 'Computer Science (4 Year Programme) MPhil/PhD',
    subject: '计算机科学',
    studyType: 'research',
    studyMode: '全日制 4 年；兼读 5 年',
    durationMonths: 48,
    tuitionText: '2027/28 国际生学费待 UCL 公布；课程页当前仍为 2026/27 版本，未用旧金额代替',
    currency: 'GBP',
    requirements: {
      minimumGpa: null,
      gpaScale: null,
      english: [
        {
          test: 'ielts',
          minimum: 6.5,
          note: 'UCL English Level 1：总分 6.5，各单项不低于 6.0',
        },
      ],
      requiredBackground: [
        '相关学科英国硕士达到 Merit，或英国本科至少 2:1，或国际同等学历',
        '本科或硕士专业需与计算机科学或拟研究领域相关',
        '工作经历可作为补充证据，但不能替代学历门槛',
      ],
      prerequisites: [
        '申请前联系潜在导师，确认其研究方向与可用名额',
        '提交研究计划，并上传到申请表的 personal statement 部分',
        '提交两封学术推荐信；推荐人需在申请完成后收到并提交',
        '成绩单与推荐信如非英文，需附认证翻译及原件认证副本',
        '通过 UCL Select 提交申请；每个申请季最多申请两个研究生项目',
        '入围申请人必须参加面试（线上、电话或面对面）',
        '兼读申请需每周投入 20 小时、雇主书面支持，且课题与工作重叠',
      ],
      manualHardRequirements: [
        '相关硕士 Merit 或英国本科 2:1（或国际同等学历）',
        '英语 Level 1：IELTS 6.5（单项 6.0）',
        '提交研究计划并确定潜在导师',
        '两封学术推荐信；入围者必须面试',
        'UCL-RES / UCL-ROS 奖学金申请与推荐信截止 2027-01-08',
        '常规博士申请滚动受理，建议至少提前 3 个月提交',
        '2027/28 国际生学费待 UCL 公布，不用 2026/27 金额代替',
        'offer 后可能需要 ATAS，处理时间可达 6 个月',
      ],
      experience:
        '不强制工作经验；研究计划、导师匹配度、学位成绩与推荐信是主要评估依据。',
      portfolio: '',
      other: [
        '全日制 4 年，兼读 5 年',
        '课程页当前仍为 2026/27 版本；2027/28 开学日与学费待更新',
        'UCL 计算机系要求先确定导师并提交研究计划，不接收无导师方向的无目标申请',
        '研究组覆盖信息学、人机系统、信息安全、程序验证、视觉与成像等',
        '兼读需每周 20 小时并获雇主书面支持',
        'ATAS 处理可能长达 6 个月',
      ],
      sourceUrl:
        'https://www.ucl.ac.uk/prospective-students/graduate/research-degrees/computer-science-4-year-programme-mphil-phd',
      sourceNote:
        '2026-12-10 核对 UCL 官方 Computer Science (4 Year Programme) MPhil/PhD 课程页与计算机系 MPhil/PhD 页：课程页当前仍为 2026/27 版本，明确全日制 4 年、兼读 5 年；相关硕士 Merit 或英本 2:1；英语 Level 1；研究计划、潜在导师、两封学术推荐信、面试、兼读额外要求、每季最多两个研究生申请；常规申请滚动受理，建议至少提前 3 个月；系页写明 UCL-RES / UCL-ROS 申请与推荐信截止 2027-01-08。2027/28 学费与开学日尚未更新，故不写旧金额或推测日期。',
      verifiedOn: VERIFIED_ON,
      isDemo: false,
    },
    officialUrl:
      'https://www.ucl.ac.uk/prospective-students/graduate/research-degrees/computer-science-4-year-programme-mphil-phd',
    sourceNote:
      '项目名、学制、入学要求、材料与英语来自 UCL 官方课程页；2027-01-08 奖学金截止来自 UCL 计算机系官方 MPhil/PhD 页。2027/28 学费与开学日待官网更新。',
    verifiedOn: VERIFIED_ON,
    isDemo: false,
  },
];
