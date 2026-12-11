/**
 * English labels for structured admissions facets.
 *
 * The database stores official Chinese labels so the Chinese page can be
 * checked line by line against the source. English pages must not leak those
 * labels: this file translates the finite set of round facets that are
 * actually rendered. Source notes and quoted requirement text stay in their
 * original language and are not displayed as UI labels.
 */

export const UNIVERSITY_EN_EXTRA: Record<string, string> = {
  香港中文大学: 'The Chinese University of Hong Kong',
  香港城市大学: 'City University of Hong Kong',
  香港浸会大学: 'Hong Kong Baptist University',
  香港理工大学: 'The Hong Kong Polytechnic University',
};

export const STUDY_MODE_EN_EXTRA: Record<string, string> = {
  '5–6 年（2 年 MRes + 3–4 年 PhD）': '5–6 years (2-year MRes + 3–4-year PhD)',
  '全日制 2–4 年（兼读 4–6 年）': 'Full-time 2–4 years (part-time 4–6 years)',
  '全日制 2–5 年；兼读 3–5 年': 'Full-time 2–5 years; part-time 3–5 years',
  '全日制 3 年（兼读 6 年）': 'Full-time 3 years (part-time 6 years)',
  '全日制 3 年（兼读 6 年；另可远程）': 'Full-time 3 years (part-time 6 years; remote study also available)',
  '全日制 3 年（持研究型硕士可 2 年）': 'Full-time 3 years (2 years with a research master’s)',
  '全日制 3 年；兼读 5 年': 'Full-time 3 years; part-time 5 years',
  '全日制 3.5 年学费缴纳期（总时限 4 年；兼读 6–8 年）':
    '3.5-year full-time fee liability (4-year maximum; part-time 6–8 years)',
  '全日制 3.5 年（兼读 7 年）': 'Full-time 3.5 years (part-time 7 years)',
  '全日制 3–4 年': 'Full-time 3–4 years',
  '全日制 3–4 年（兼读 6–7 年）': 'Full-time 3–4 years (part-time 6–7 years)',
  '全日制 3–4 年（兼读 6–8 年）': 'Full-time 3–4 years (part-time 6–8 years)',
  '全日制 3–5 年': 'Full-time 3–5 years',
  '全日制 3–4 年（兼读最长 7 年）': 'Full-time 3–4 years (part-time maximum 7 years)',
  '全日制 3–4 年；144 UOC': 'Full-time 3–4 years; 144 UOC',
  '全日制 3–4 年；兼读 5–6 年': 'Full-time 3–4 years; part-time 5–6 years',
  '全日制 3–4 年；兼读 6–7 年': 'Full-time 3–4 years; part-time 6–7 years',
  '全日制 3–4 年；兼读约 7 年（国际学生签证持有者不可兼读）':
    'Full-time 3–4 years; part-time about 7 years (part-time not available to international students holding a student visa)',
  '全日制 4 年': 'Full-time 4 years',
  '全日制 4 年（持 MPhil/研究型学位可 3 年）': 'Full-time 4 years (3 years with an MPhil/research degree)',
  '全日制 4 年（持相关研究型硕士可 3 年）': 'Full-time 4 years (3 years with a relevant research master’s)',
  '全日制 4 年（持研究型硕士可 3 年）': 'Full-time 4 years (3 years with a research master’s)',
  '全日制 4 年（最长 5 年）': 'Full-time 4 years (maximum 5 years)',
  '全日制 4 年；192 units': 'Full-time 4 years; 192 units',
  '全日制 4 年；兼读 5 年': 'Full-time 4 years; part-time 5 years',
  '全日制 4 年；兼读 8 年': 'Full-time 4 years; part-time 8 years',
  '全日制最长 4 年（兼读最长 8 年）': 'Full-time maximum 4 years (part-time maximum 8 years)',
  '全日制最长 4 年（课程页顶部标兼读不开放）':
    'Full-time maximum 4 years (the course page states part-time is not available)',
  '全日制最长 4 年；可兼读': 'Full-time maximum 4 years; part-time available',
  '全日制通常 3 年': 'Full-time, normally 3 years',
  '全日制通常 4 年（最短 2 年，最长 4 年）':
    'Full-time, normally 4 years (minimum 2 years, maximum 4 years)',
};

export const INTAKE_EN_EXTRA: Record<string, string> = {
  '2027 Term 2（本地生）': 'Term 2, 2027 (domestic applicants)',
  '2027 年 1 月 / 7 月': 'January / July 2027',
  '2027 年多个入学时间': 'Multiple 2027 entry points',
  '2027 年 7–12 月入学': 'July–December 2027 entry',
  '2027 年 8 月入学': 'August 2027 entry',
  '2027 年研究期 1–4': 'Research Periods 1–4, 2027',
  '2027 年秋季入学': 'Fall 2027 entry',
  '2027/28 入学': '2027/28 entry',
  '2027/28 入学（2027-10-10 开学）': '2027/28 entry (starts 10 October 2027)',
  '2027/28 学年': '2027/28 academic year',
  '2027/28 学年（2027 年 10 月入学）': '2027/28 academic year (October 2027 entry)',
  '2027/28 学年（2027 年 10 月或之后入学）': '2027/28 academic year (October 2027 or later entry)',
  '2027/28 学年（2027 年 2 月或 9 月开学）': '2027/28 academic year (February or September 2027 start)',
  '2027/28 学年（2027 年 4 月或 10 月入学）': '2027/28 academic year (April or October 2027 entry)',
  '2027/28 学年（2027 年 8 月入学）': '2027/28 academic year (August 2027 entry)',
  '2027/28 学年（2027 年 9 月入学）': '2027/28 academic year (September 2027 entry)',
  '2027/28 学年（2027 年入学）': '2027/28 academic year (2027 entry)',
  '2027/28 学年（2027-10-04 开学）': '2027/28 academic year (starts 4 October 2027)',
  '2027/28 学年（Michaelmas 2027）': '2027/28 academic year (Michaelmas 2027)',
  '2027/28 学年（UCL-RES / UCL-ROS 奖学金轮）':
    '2027/28 academic year (UCL-RES / UCL-ROS scholarship round)',
  '2027/28 学年（全年可入学）': '2027/28 academic year (year-round entry)',
  '2027/28 学年（多数 2027 年 9 月入学）': '2027/28 academic year (most students start in September 2027)',
  '2027/28 学年（多数 9/10 月开学）': '2027/28 academic year (most start in September or October)',
  '2027/28 学年（建议 2027 年 9 月入学）': '2027/28 academic year (September 2027 entry recommended)',
  '2027/28 学年（开学日待 UCL 2027/28 课程页公布）':
    '2027/28 academic year (start date awaiting the UCL 2027/28 course page)',
  '2027/28 学年（通常 9 月入学）': '2027/28 academic year (normally September entry)',
  '2027/28 秋季': 'Fall 2027',
};

export const ROUND_NAME_EN_EXTRA: Record<string, string> = {
  '2027 奖学金轮次 3': '2027 scholarship round 3',
  '2027 奖学金轮次 4': '2027 scholarship round 4',
  '2027 Round 2 国际生奖学金轮次': '2027 Round 2 international scholarship round',
  '2027 Term 2 奖学金轮次（仅限本地申请人）':
    'Term 2, 2027 scholarship round (domestic applicants only)',
  '2027 全年滚动申请': 'Year-round applications, 2027',
  '2027 四个研究期申请': 'Applications for four research periods, 2027',
  '2027 国际生申请截止': 'International applicant deadline, 2027',
  '2027 年 1 月与 7 月入学': 'January and July 2027 entry',
  '2027 年 8 月入学申请': 'August 2027 entry application',
  '2027 年 9 月入学主轮': 'September 2027 entry main round',
  '2027 年 9 月入学国际生截止': 'September 2027 entry international applicant deadline',
  '2027 年 9 月入学建议轮': 'September 2027 entry recommended round',
  '2027 年 9 月国际生轮': 'September 2027 international applicant round',
  '2027 滚动申请': 'Rolling applications, 2027',
  '2027 签证申请人截止': 'Visa applicant deadline, 2027',
  '2027/28 全年滚动申请': 'Year-round applications, 2027/28',
  '2027/28 学生资助轮': '2027/28 student funding round',
  '2027/28 申请（已截止）': '2027/28 application (closed)',
  '2027/28 资助评审轮（2027-02-01）': '2027/28 funding review round (1 February 2027)',
  '2027/28 资助评审轮（2027-04-01）': '2027/28 funding review round (1 April 2027)',
  '2027/28 资助轮': '2027/28 funding round',
  '8月入学申请期': 'August intake application period',
  'HKPFS 奖学金考虑截止': 'HKPFS scholarship consideration deadline',
  '全年滚动申请（含资助轮）': 'Year-round applications (including funding rounds)',
  '全年滚动申请（四个入学点）': 'Year-round applications (four entry points)',
  '全年申请（资助按轮次评审）': 'Year-round applications (funding reviewed in rounds)',
  '奖学金考虑轮': 'Scholarship consideration round',
  '常规滚动申请': 'Regular rolling applications',
  '常规申请（滚动审理）': 'Regular applications (rolling review)',
  '最终申请截止': 'Final application deadline',
  '最终轮（含奖学金考虑）': 'Final round (including scholarship consideration)',
  '课程资助轮': 'Course funding round',
  '预计最终申请轮': 'Expected final application round',
  'UCL-RES / UCL-ROS 奖学金轮': 'UCL-RES / UCL-ROS scholarship round',
};

export const DEADLINE_TEXT_EN_EXTRA: Record<string, string> = {
  '2027-01-31（2027 年 8 月入学申请截止）':
    '31 January 2027 (August 2027 entry application deadline)',
  '2027-01-17（2027 奖学金轮次 3；2027 年 7–12 月入学）':
    '17 January 2027 (2027 scholarship round 3; July–December 2027 entry)',
  '2027-04-25（2027 奖学金轮次 4；2027 年 7–12 月入学）':
    '25 April 2027 (2027 scholarship round 4; July–December 2027 entry)',
  '2026-11-16 18:00 北京时间': '16 November 2026, 18:00 Beijing time',
  '2026-12-01 23:59 香港时间': '1 December 2026, 23:59 Hong Kong time',
  '2026-12-01 HKPFS 截止（香港时间 23:59）':
    '1 December 2026 HKPFS deadline (23:59 Hong Kong time)',
  '2026-12-01 主轮截止': '1 December 2026 main round deadline',
  '2026-12-01 常规轮截止': '1 December 2026 regular round deadline',
  '2026-12-02 12:00 UK 时间，Oxford 奖学金考虑截止':
    '2 December 2026, 12:00 UK time, Oxford scholarship consideration deadline',
  '2026-12-03（已截止；官网未列具体时刻）':
    '3 December 2026 (closed; the official page does not state a time)',
  '2026-12-08（课程资助考虑截止，已过）':
    '8 December 2026 (course funding consideration deadline, passed)',
  '2027 Round 2 国际生奖学金轮次 2027-04-15 截止；2027-08-31 前入学':
    '2027 Round 2 international scholarship round closes 15 April 2027; entry by 31 August 2027',
  '2027 Term 2 本地生奖学金轮次：2027-01-15 截止；国际生常规 Term 2/3 2027 资助轮已于 2026-08-14 截止，不适用此日期':
    'Term 2, 2027 domestic scholarship round closes 15 January 2027; the international Term 2/3 2027 funding round closed on 14 August 2026 and is not covered by this date',
  '2027 年 1 月/7 月开学；官网未列统一申请截止，建议开学前至少 3–4 个月提交；奖学金轮次另计':
    'January / July 2027 start; no single application deadline is published; submit at least 3–4 months before the start date; scholarship rounds are separate',
  '2027 年 8 月入学：2026-12-15 截止；2028 年 1 月入学为另一轮，截止 2027-06-15':
    'August 2027 entry closes 15 December 2026; January 2028 entry is a separate round closing 15 June 2027',
  '2027 年 8 月入学：2027-01-31 截止；2028 年 1 月入学为另一轮，申请期 2027-06-01 至 2027-07-31':
    'August 2027 entry closes 31 January 2027; January 2028 entry is a separate round with applications from 1 June to 31 July 2027',
  '2027 年 9 月入学国际生截止 2027-06-30；英国生 2027-07-31':
    'September 2027 entry: international applicants close 30 June 2027; UK applicants close 31 July 2027',
  '2027-01-08（UCL-RES / UCL-ROS 奖学金申请与推荐信截止；常规博士申请另按滚动受理）':
    '8 January 2027 (UCL-RES / UCL-ROS scholarship application and reference deadline; regular PhD applications are reviewed on a rolling basis)',
  '2027-01-15（2027/28 资助轮；之后视项目与资金余额滚动）':
    '15 January 2027 (2027/28 funding round; afterwards rolling subject to programme and funding availability)',
  '2027-01-26 12:00 英国时间（最终轮，含奖学金考虑）':
    '26 January 2027, 12:00 UK time (final round, including scholarship consideration)',
  '2027-01-31（仅日期，未披露截止时刻和时区）':
    '31 January 2027 (date only; time and time zone not published)',
  '2027-01-31（资助轮）；普通入学可随时申请':
    '31 January 2027 (funding round); general admission applications are accepted at any time',
  '2027-02-01 截止（2027/28 资助评审轮；之后还有 2027-04-01 轮）':
    '1 February 2027 (2027/28 funding review round; a further round follows on 1 April 2027)',
  '2027-02-05（奖学金轮次；仅日期，未披露时刻和时区）':
    '5 February 2027 (scholarship round; date only, time and time zone not published)',
  '2027-03-02 12:00 UK 时间，预计最终申请截止':
    '2 March 2027, 12:00 UK time, expected final application deadline',
  '2027-03-31 补录截止（视名额）': '31 March 2027 supplementary deadline (subject to places)',
  '2027-04-01 截止（2027/28 最后一轮资助评审）':
    '1 April 2027 (final 2027/28 funding review round)',
  '2027-04-15 补录截止（视名额）': '15 April 2027 supplementary deadline (subject to places)',
  '2027-04-30 23:59 香港时间': '30 April 2027, 23:59 Hong Kong time',
  '2027-05-13（最终申请截止）': '13 May 2027 (final application deadline)',
  '2027-05-31 申请截止': '31 May 2027 application deadline',
  '2027-06-30（国际生，拟 2027 年 9 月入学）；其他 start date 按开学前 3 个月倒推':
    '30 June 2027 (international applicants for September 2027 entry); other start dates use three months before the start date',
  '2027-07-31（国际生）；英国生截止 2027-08-16':
    '31 July 2027 (international applicants); UK applicants close 16 August 2027',
  '2027-08-02（需要英国签证者）；逾期可能接收，但不保证签证时间':
    '2 August 2027 (applicants requiring a UK visa); later applications may be accepted but visa timing is not guaranteed',
  '全年可申；国际/Home 资助轮 2026-11-30 23:59 已过；2027 年初第二轮仅 Home、日期待公布':
    'Year-round applications; the international/home funding round closed at 23:59 on 30 November 2026; a second round in early 2027 is home-only and its date is not yet published',
  '全年接受申请；官网未设统一截止，奖学金与项目机会按各自截止':
    'Applications accepted year-round; no single deadline is published; scholarships and programme opportunities have separate closing dates',
  '全年接受申请；官网未设统一截止；奖学金与学生资助按各自截止':
    'Applications accepted year-round; no single deadline is published; scholarships and student funding have separate closing dates',
  '四个研究期（1/3/7/10 月）均可入学；官网未列统一课程截止，建议按研究期提前申请；RTP/国际奖学金轮次另计':
    'Entry is available in four research periods (January, March, July and October); no single course deadline is published; apply ahead of the intended research period; RTP and international scholarship rounds are separate',
  '官网未列 PhD 统一截止；建议秋季入学者在 2027 年 1–2 月提交':
    'No single PhD deadline is published; applicants for autumn entry are advised to apply in January–February 2027',
  '官网未列统一截止日期；2027 年多个入学时间，按所选开始日期申请':
    'No single deadline is published; there are multiple 2027 entry points, so apply for the chosen start date',
  '常规申请持续至名额填满，官网未设统一截止日':
    'Regular applications remain open until places are filled; no single deadline is published',
  '无申请截止，全年可申请、全年可入学':
    'No application deadline; applications and entry are available year-round',
  '无申请截止；全年滚动，1 月/9 月等四个入学点':
    'No application deadline; rolling year-round, with four entry points including January and September',
  '无统一截止；学生资助按各 advertised round 截止，非资助申请按个案处理':
    'No single deadline; student funding follows each advertised round, while non-funded applications are considered case by case',
  '无统一截止；建议至少开学前 3 个月提交，2027 年 2 月/9 月入学':
    'No single deadline; submit at least three months before the February or September 2027 start',
  '无统一截止；滚动受理，建议至少提前 3 个月提交':
    'No single deadline; rolling review, with submission at least three months in advance recommended',
  '无统一申请截止；全年可申请，奖学金另按 UTS 公布轮次截止':
    'No single application deadline; applications are accepted year-round, while scholarships follow separate UTS closing dates',
  '无统一申请截止；全年可申请，资助评审另按轮次截止':
    'No single application deadline; applications are accepted year-round, while funding is reviewed in separate rounds',
  '无统一硬截止；拟 2027 年 9 月入学建议 2027-06-01 前提交，之后仍可申请':
    'No single hard deadline; applicants for September 2027 entry are advised to submit by 1 June 2027, after which applications may still be accepted',
};

export const SUBJECT_EN_EXTRA: Record<string, string> = {
  '人工智能基础与应用、自动推理、智能体与数据密集型研究':
    'Foundations and applications of AI, automated reasoning, agents and data-intensive research',
  '计算机体系结构、编译与系统软件、网络与通信':
    'Computer architecture, compilers and systems software, networks and communications',
  '语言处理、语音技术、信息检索与认知':
    'Language processing, speech technology, information retrieval and cognition',
  '机器学习、计算神经科学与计算生物学':
    'Machine learning, computational neuroscience and computational biology',
  '机器人学、计算机视觉、计算机图形与动画':
    'Robotics, computer vision, computer graphics and animation',
  '计算机科学理论与基础、数据库、软件与系统建模':
    'Computer science theory and foundations, databases, software and systems modelling',
  经济学: 'Economics',
  '计算机科学与数据科学': 'Computer Science and Data Science',
  工程学: 'Engineering',
  '计算机与信息系统': 'Computing and Information Systems',
  计算机科学: 'Computer Science',
  '计算机科学与工程': 'Computer Science and Engineering',
};

export const APPLICANT_GROUP_EN_EXTRA: Record<string, string> = {
  '2027 年 8 月入学的 SMU PhD in Computer Science 申请者':
    'SMU PhD in Computer Science applicants for August 2027 entry',
  '2027 年 7–12 月入学的 DR-PHILEIT 申请者（含 MRS / CIS PhD Scholarship）':
    'DR-PHILEIT applicants for July–December 2027 entry (including MRS / CIS PhD Scholarship consideration)',
  '2027 年入学的计算机科学博士申请者': 'Computer Science PhD applicants for 2027 entry',
  '2027 年入学的 ANU 计算学院博士申请者': 'ANU College of Computing PhD applicants for 2027 entry',
  '拟 2027 年 9 月入学的 Computer Science PhD 国际申请者':
    'International Computer Science PhD applicants intending September 2027 entry',
  '2027/28 Computer Science PhD 申请者': '2027/28 Computer Science PhD applicants',
  '2027 年 9 月入学的 Computer Science PhD 国际申请者':
    'International Computer Science PhD applicants for September 2027 entry',
  '2027 年 10 月入学申请者': 'Applicants for October 2027 entry',
  '希望被纳入课程资助考虑的 2027 入学申请者':
    '2027 entry applicants wishing to be considered for course funding',
  '2027 年入学的 Informatics PhD 申请者': 'Informatics PhD applicants for 2027 entry',
  '2027/28 Computer Science PhD 国际申请者': '2027/28 international Computer Science PhD applicants',
  '申请 2027/28 Computing Science PhD 学生资助的申请者':
    'Applicants for 2027/28 Computing Science PhD student funding',
  '希望获得 Imperial 2027/28 博士资助的申请者': 'Applicants seeking Imperial 2027/28 PhD funding',
  '2027 年 4 月或 10 月入学的 Imperial Computing Research PhD 申请者':
    'Imperial Computing Research PhD applicants for April or October 2027 entry',
  '申请 2027/28 资助型 Computer Science PhD 的申请者':
    'Applicants for the funded 2027/28 Computer Science PhD',
  '2027/28 入学申请者': '2027/28 entry applicants',
  '2027 年入学的 Computer Science PhD 申请者': 'Computer Science PhD applicants for 2027 entry',
  '2027 年 8 月入学的 NTU CCDS PhD 申请者': 'NTU CCDS PhD applicants for August 2027 entry',
  '2027 年 8 月入学的 NUS Computer Science PhD 申请者':
    'NUS Computer Science PhD applicants for August 2027 entry',
  '2027/28 入学申请者；希望获得牛津奖学金者':
    '2027/28 entry applicants; those seeking Oxford scholarships',
  'CityU CS 的 HKPFS 博士奖学金申请者；常规申请轮次另查项目页':
    'CityU CS HKPFS PhD scholarship applicants; check the programme page for regular rounds',
  'CUHK CSE 博士补录申请者；仅剩名额时考虑':
    'CUHK CSE PhD clearing applicants; considered only if places remain',
  'CUHK CSE MPhil-PhD 博士 stream 常规申请者': 'Regular CUHK CSE MPhil-PhD stream applicants',
  'HKBU CS 博士补录申请者；视名额': 'HKBU CS PhD clearing applicants; subject to places',
  'HKBU CS 博士常规申请者': 'HKBU CS PhD regular applicants',
  'CSE 博士常规申请者；HKPFS 申请者另按奖学金轮次':
    'CSE PhD regular applicants; HKPFS applicants follow the separate scholarship round',
  'DPhil in Computer Science 申请者；未赶奖学金轮次的常规申请':
    'DPhil in Computer Science applicants; regular applications that missed the scholarship round',
  'DPhil in Computer Science 申请者；本轮同时作为 Oxford 奖学金考虑截止':
    'DPhil in Computer Science applicants; this round also serves as the Oxford scholarship consideration deadline',
  'PolyU COMP 博士 2027 年 9 月入学申请者': 'PolyU COMP PhD applicants for September 2027 entry',
  '2027 工程学博士申请者': '2027 Engineering PhD applicants',
  '申请 UCL Research Excellence Scholarship 或 Research Opportunity Scholarship 的 2027/28 计算机博士申请人':
    '2027/28 Computer Science PhD applicants for the UCL Research Excellence Scholarship or Research Opportunity Scholarship',
  '2027/28 入学的 UCL Computer Science MPhil/PhD 申请者':
    'UCL Computer Science MPhil/PhD applicants for 2027/28 entry',
  '2027 Term 2 入学的本地申请人（国际生不适用）':
    'Domestic applicants for Term 2, 2027 entry (not applicable to international applicants)',
  '2027 年 10 月入学、需要英国签证的 Computer Science PhD 申请者':
    'Computer Science PhD applicants for October 2027 entry who require a UK visa',
};

export const OPENING_NOTE_EN_EXTRA: Record<string, string> = {
  'SMU SCIS Online Application 页：AY2027-28 Term 1 于 2026-08-01 开放。':
    'SMU SCIS Online Application: AY2027-28 Term 1 opened on 1 August 2026.',
  '官方 2027 奖学金轮次表只列截止日，未列开放日。':
    'The official 2027 scholarship round table lists closing dates only, not opening dates.',
  'Adelaide University 2027 博士申请已开放；官网列 1 月、7 月两个开学节点。':
    'Adelaide University’s 2027 PhD applications are open; the official page lists January and July start points.',
  'ANU 2027 Round 2 已开放；国际生奖学金轮次 2027-04-15 截止，2027-08-31 前入学。':
    'ANU 2027 Round 2 is open; the international scholarship round closes 15 April 2027, with entry by 31 August 2027.',
  'Bath 官方课程页已开放申请，可随时入学，多数学生选择 9 月。':
    'Bath’s official course page is open for applications with year-round entry; most students choose September.',
  'Birmingham 官方课程页已开放 2027 入学申请，自拟课题全年接受。':
    'Birmingham’s official course page is open for 2027 entry; self-proposed projects are accepted year-round.',
  'Bristol 官方课程页已列出 2027 年 9 月入学申请截止。':
    'Bristol’s official course page lists the September 2027 application deadline.',
  '剑桥官方课程页明确 2026-09-09 开放 2027 申请。':
    'Cambridge’s official course page confirms 2027 applications opened on 9 September 2026.',
  '官方项目页写明 applications are now open and can be submitted all year round。':
    'The official programme page states that applications are now open and can be submitted all year round.',
  'Exeter 官方研究学位页已开放 2027/28 申请，9 月、1 月、4 月均有入学点。':
    'Exeter’s official research degree page is open for 2027/28 applications, with September, January and April entry points.',
  'Glasgow School of Computing Science 已开放 2027 年 10 月入学的学生资助申请。':
    'Glasgow School of Computing Science is open for student funding applications for October 2027 entry.',
  'Imperial 官方表列 2027 年 4 月/10 月入学的最后一轮资助评审截止为 2027-04-01。':
    'Imperial’s official table lists 1 April 2027 as the final funding review deadline for April/October 2027 entry.',
  'Imperial 官方表列 2027 年 4 月/10 月入学的第三轮资助评审截止为 2027-02-01；2026-10-01 与 2026-12-01 两轮已过。':
    'Imperial’s official table lists 1 February 2027 as the third funding review deadline for April/October 2027 entry; the 1 October 2026 and 1 December 2026 rounds have passed.',
  'Imperial 计算机系写明全年可提交申请；国际生如需要资助，应按 2026-10-01、2026-12-01、2027-02-01、2027-04-01 的评审轮次提交。':
    'Imperial Computing states that applications are accepted year-round; international applicants seeking funding should submit for the review rounds on 1 October 2026, 1 December 2026, 1 February 2027 and 1 April 2027.',
  'KCL Informatics 官方页写明 2027/28 有多个全额资助 PhD 机会。':
    'KCL Informatics’ official page states that multiple fully funded PhD opportunities are available for 2027/28.',
  'Leeds School of Computer Science 官方申请页已开放 2027/28 研究学位申请。':
    'Leeds School of Computer Science’s official application page is open for 2027/28 research degree applications.',
  'Liverpool 官方课程页标注 Apply by: Year round、Start date: Year round。':
    'Liverpool’s official course page lists “Apply by: Year round” and “Start date: Year round”.',
  'LSE 2027/28 申请已于 2026-12-03 截止；2028/29 页面尚未发布。':
    'LSE’s 2027/28 applications closed on 3 December 2026; the 2028/29 page has not yet been published.',
  'Manchester CS 官方 How to apply 页写明可提前一年申请，并有四个入学点。':
    'Manchester CS’s official How to apply page states that applications can be made a year in advance and that there are four entry points.',
  'Nottingham 2027 课程页已开放申请，并列有多个 start dates。':
    'Nottingham’s 2027 course page is open for applications and lists multiple start dates.',
  'NTU 2027 年 8 月入学申请通道于 2026-10-01 开放。':
    'NTU’s August 2027 application channel opened on 1 October 2026.',
  'NUS 全年接受申请并按最近入学批次审理；2027 年 8 月入学的截止为 2026-12-15。':
    'NUS accepts applications year-round and reviews them for the next intake; the August 2027 deadline is 15 December 2026.',
  '牛津官方 2027/28 课程页当前标注 Open，最终截止 2027-01-26 12:00 UK。':
    'Oxford’s official 2027/28 course page currently shows Open; the final deadline is 26 January 2027, 12:00 UK time.',
  'HKPFS 需先在 RGC 系统登记，再向 CityU 提交完整申请。':
    'HKPFS requires initial registration in the RGC system before submitting the full CityU application.',
  '补录仅在主轮后仍有名额时开放。': 'Clearing opens only if places remain after the main round.',
  'CUHK 研究生院申请系统 2026-09-01 开放。':
    'CUHK’s graduate school application system opened on 1 September 2026.',
  '国际Pathway段写明2 November开放但省略年份，未将国内申请者的开放日期套入本记录。':
    'The international pathway section states 2 November but omits the year; the domestic applicant opening date has not been applied to this record.',
  '补录视名额开放。': 'Clearing opens subject to places.',
  'HKBU 研究生院 2027/28 申请 2026-09-01 开放。':
    'HKBU’s graduate school opened 2027/28 applications on 1 September 2026.',
  '研究生院明确本轮申请开放日：2026-12-02。补录须有剩余名额。':
    'The graduate school confirms this round opened on 2 December 2026. Supplementary places depend on availability.',
  'CSE 提前批 2026-08-15 已截止；常规申请持续处理至名额填满。':
    'CSE’s early round closed on 15 August 2026; regular applications continue until places are filled.',
  '官方普通入学第一轮开放日：2026-09-08；额满可提前截止。':
    'The official general admission round 1 opened on 8 September 2026; it may close early once places are filled.',
  'Oxford 2027/28 申请页当前开放；最终截止后若仍有名额，项目可能继续开放或重新开放。':
    'Oxford’s 2027/28 application page is currently open; after the final deadline the programme may remain or reopen if places are available.',
  'Oxford 2027/28 申请页当前开放；具体系统开放日期以研究生申请系统为准。':
    'Oxford’s 2027/28 application page is currently open; the exact system opening date is subject to the graduate admissions system.',
  'PolyU 2027/28 研究型学位申请期自 2026-09-01 起。':
    'PolyU’s 2027/28 research degree application period starts on 1 September 2026.',
  'QMUL 官方研究学位页明确没有固定截止日期，全年接受申请。':
    'QMUL’s official research degree page states that there is no fixed deadline and applications are accepted year-round.',
  'Sheffield 官方 PGR 页面已开放申请，可与导师商定开始时间。':
    'Sheffield’s official PGR page is open for applications; the start date can be agreed with the supervisor.',
  'St Andrews School of Computer Science 已开放 2027/28 PGR 申请。':
    'St Andrews School of Computer Science is open for 2027/28 PGR applications.',
  '悉尼大学 2027 工程学博士已开放申请；四个研究期分别为 1/3/7/10 月开学。':
    'The University of Sydney’s 2027 Engineering PhD is open for applications; the four research periods start in January, March, July and October.',
  'UCL 计算机系官方页写明：申请 UCL-RES 或 UCL-ROS 的申请人须在 2027-01-08 前提交申请并完成推荐信。':
    'UCL Computer Science’s official page states that UCL-RES or UCL-ROS applicants must submit their application and complete references by 8 January 2027.',
  'UCL 课程页写明博士申请按滚动方式受理，建议至少在拟入学日期前 3 个月提交；核对时 2027/28 课程页尚未替换 2026/27 版本。':
    'UCL’s course page states that PhD applications are reviewed on a rolling basis and recommends submitting at least three months before the intended start date; at the time of checking, the 2027/28 course page had not yet replaced the 2026/27 version.',
  'UNSW 2027 Term 2 本地生奖学金轮次；国际生 Term 2/3 2027 常规资助轮已于 2026-08-14 截止。':
    'UNSW’s Term 2, 2027 domestic scholarship round; the international Term 2/3 2027 regular funding round closed on 14 August 2026.',
  'Warwick 官方 2027 entry 课程页已开放申请。':
    'Warwick’s official 2027 entry course page is open for applications.',
  'York 官方课程页已列 2027 年 2 月与 9 月开学，申请全年开放。':
    'York’s official course page lists February and September 2027 starts, with applications open year-round.',
};

