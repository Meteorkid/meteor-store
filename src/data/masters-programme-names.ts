/**
 * 硕博项目标准中文名。
 *
 * 英文项目名保留学校官网写法；这里只负责生成面向中文读者的标准学位名称。
 * 常见学位用精确映射，带方向的用“基础学位 + 方向”规则；无法判断时回退到
 * 学科名 + 学位类型，绝不把英文原名直接当中文名展示。
 */
const EXACT: Record<string, string> = {
  'Master of Business Administration': '工商管理硕士（MBA）',
  'Master of Economics': '经济学硕士',
  'MSc Economics': '经济学硕士',
  'MSc Economics & Strategy for Business': '经济学与商业战略硕士',
  'MSc Management, Strategy and Economic Analysis': '管理、战略与经济分析硕士',
  'MSc Accounting and Finance': '会计与金融硕士',
  'MRes/PhD Economics': '经济学研究硕士/博士（MRes/PhD）',
  'Master of Laws': '法学硕士（LLM）',
  'Master of Finance': '金融硕士',
  'MSc Finance': '金融硕士',
  'MSc in Financial Economics': '金融经济学硕士',
  'Master of Accounting': '会计学硕士',
  'Master of Accountancy': '会计学硕士',
  'MSc in Accounting': '会计学硕士',
  'Master of Data Science': '数据科学硕士',
  'Master of Data Science and Decisions': '数据科学与决策硕士',
  'Master of Psychology': '心理学硕士',
  'Master of Engineering': '工程硕士',
  'Master of Architecture': '建筑学硕士',
  'Master of Education': '教育学硕士',
  'Master of Public Health': '公共卫生硕士（MPH）',
  'Master of Public Policy': '公共政策硕士',
  'Master of Computer Science': '计算机科学硕士',
  'MPhil/PhD Computer Science': '计算机科学哲学硕士/博士（MPhil/PhD）',
  'MPhil in Computer Science': '计算机科学哲学硕士（MPhil）',
  'Doctor of Philosophy': '哲学博士（PhD）',
  'Doctor of Philosophy, School of Computing': '计算机科学博士',
  'Doctor of Philosophy (Engineering)': '工程学博士',
  'Doctor of Philosophy - Engineering and IT': '工程与信息技术博士',
  'Doctor of Philosophy (Engineering and IT)': '工程与信息技术博士',
  'Doctor of Philosophy (Computer Science and Engineering)': '计算机科学与工程博士',
  'Doctor of Philosophy (Computing and Data Science)': '计算机科学与数据科学博士',
  'Doctor of Philosophy (PhD Thesis: Computer Science)': '计算机科学博士（PhD Thesis）',
  'Doctor of Philosophy (Computer Science)': '计算机科学博士',
  'Doctor of Philosophy (Information Systems Technology and Design)': '信息系统技术与设计博士',
  'Doctor of Philosophy (Faculty of Information Technology)': '信息技术博士（Faculty of Information Technology）',
  'Computing Research PhD': '计算机科学博士（Computing Research）',
  'Computer Science (4 Year Programme) MPhil/PhD': '计算机科学博士（4 年制 MPhil/PhD）',
  'Master of Computing': '计算硕士',
  'Master of Computing (Advanced)': '高级计算硕士',
  'Master of Information Technology': '信息技术硕士',
  'Master of Artificial Intelligence': '人工智能硕士',
  'Master of Science in Computing': '计算科学理学硕士',
  'Master of Science (Computer Science)': '计算机科学理学硕士（研究型）',
  'Master of Design': '设计硕士',
  'Master of Science': '理学硕士',
  'Master of Chinese Medicine': '中医学硕士',
  'Master of Wine Business': '葡萄酒商业硕士',
  'Master of Philosophy': '哲学硕士（MPhil）',
  'Master of Philosophy (Engineering)': '工程哲学硕士（MPhil）',
  'Master of Philosophy (Information Technology)': '信息技术哲学硕士（MPhil）',
  'Master of Philosophy (Data Science)': '数据科学哲学硕士（MPhil）',
  'Master of Philosophy - Faculty of Engineering and Information Sciences (Computer Science)': '计算机科学哲学硕士（MPhil）',
  'Master of Philosophy - Faculty of Engineering and Information Sciences (Information Technology)': '信息技术哲学硕士（MPhil）',
  'Master of Philosophy in Education': '教育学哲学硕士（MPhil）',
  'Master of Philosophy in Microelectronics': '微电子学哲学硕士（MPhil）',
  'Master of Engineering (by Research)': '工程硕士（研究型，MEng）',
  'Master of Philosophy (MPhil)': '哲学硕士（MPhil）',
  'Master of Science in Financial Technology': '金融科技理学硕士',
  'Master of Computer Science（5522）': '计算机科学硕士（5522）',
  'MSc in Computer Science（General Stream，无 Delta X Fellowship）': '计算机科学理学硕士（通用方向）',
  'MSc in International Management（MIMT）': '国际管理理学硕士（MIMT）',
  'MSc in Finance（Investment Management）': '金融理学硕士（投资管理）',
  'Master of Computing（Infocomm Security Specialisation）': '计算硕士（信息通信安全方向）',
  'Master of Computing（Computer Science）': '计算硕士（计算机科学方向）',
  'MSt in History': '历史学硕士（MSt）',
  'MBA in Hospitality': '酒店管理工商管理硕士（MBA）',
  'MFA in Creative Media': '创意媒体艺术硕士（MFA）',
  'MFA in Film and Media Arts': '电影与媒体艺术硕士（MFA）',
  'MEd in Educational Leadership': '教育领导学硕士（MEd）',
  'MA in Humanities': '人文学硕士',
  'MA in Teaching English to Speakers of Other Languages': '对外英语教学文学硕士（TESOL）',
  'MSc in Chinese Medicine': '中医学硕士（MSc）',
  'MSc in Biomedical Sciences': '生物医学科学理学硕士',
  'MSc in Data Analytics and Artificial Intelligence': '数据分析与人工智能理学硕士',
  'MSc in Innovative Hospitality Management': '创新酒店管理理学硕士',
  'MSc in International Tourism Management': '国际旅游管理理学硕士',
  'MSc in International Events Management': '国际会展及盛事管理理学硕士',
  'MSc in Heritage Management': '文化遗产管理理学硕士',
  'MSc in International Food and Beverage Management': '国际餐饮管理理学硕士',
  'MSc in Digital Marketing and Analytics': '数码营销与分析理学硕士',
  'MSc in Cultural and Creative Industries Management': '文化创意产业管理理学硕士',
  'MSc in Luxury Hospitality and Health Service Management': '高端款待与健康服务管理理学硕士',
  'MSc in Data Science and Business Statistics': '数据科学与商业统计理学硕士',
  'MSc in Data Science and Education': '数据科学与教育理学硕士',
  'MSc in Applied Data Science': '应用数据科学理学硕士',
  'MSc in Social Data Science': '社会数据科学理学硕士',
  'MPhil in Data Intensive Science': '数据密集型科学哲学硕士（MPhil）',
  'MSc in Statistics (Data Science and Machine Learning)': '统计学理学硕士（数据科学与机器学习方向）',
  'MSc in Environmental Science and Management': '环境科学与管理理学硕士',
  'MSc in Environmental and Public Health Management': '环境与公共卫生管理理学硕士',
  'MSc in Data Science and Analytics': '数据科学与分析理学硕士',
  'MSc in Applied Mathematics and Data Science': '应用数学与数据科学硕士',
  'Master of Science in Data Analytics and Visualisation': '数据分析与可视化硕士',
  'MSc in Data Science and Machine Learning': '数据科学与机器学习理学硕士',
  'MSc in Artificial Intelligence': '人工智能理学硕士',
  'MSc in Cybersecurity': '网络安全理学硕士',
  'MSc in Artificial Intelligence for Sciences': '人工智能与科学理学硕士',
  'MSc in AI-Driven Innovation': '人工智能驱动创新理学硕士',
  'MSc in Artificial Intelligence in Business': '商业人工智能理学硕士',
  'MSc in Digital Commerce and Computing': '数字商务与计算理学硕士',
  'MSc in Computer and Information Engineering': '计算机与信息工程理学硕士',
  'MSc in Brain Computing and Artificial Intelligence': '脑计算与人工智能理学硕士',
  'MSc in FinTech and Digital Assets': '金融科技与数字资产理学硕士',
  'MSc in Business Information Systems (Management of Intelligent Systems Stream)': '商务资讯系统理学硕士（智能系统管理方向）',
  'MSc in Business Information Systems (Financial and Intelligent Technology Stream)': '商务资讯系统理学硕士（金融与智能科技方向）',
  'MSc in Biostatistics': '生物统计学理学硕士',
  'Master of Digital Health': '数字健康硕士',
  'MSc in Artificial Intelligence and Educational Technology': '人工智能与教育技术理学硕士',
  'MSc in Translation and Bilingual Communication': '翻译与双语传播理学硕士',
  'MA in Translation and Bilingual Communication': '翻译与双语传播文学硕士',
  'MSc in Education': '教育学理学硕士',
  'MSc in Nursing': '护理学理学硕士',
  'MSc in Innovation': '创新管理理学硕士',
  'MSc in Allied Health': '联合健康理学硕士',
  'MSc in Business Analytics': '商业分析理学硕士',
  'MSc in Advanced Computer Science': '高级计算机科学理学硕士',
  'MSc in Artificial Intelligence and Data Engineering': '人工智能与数据工程理学硕士',
  'MSc in Advanced Computing': '高级计算理学硕士',
  'MSc in Cybersecurity (Applied Cybersecurity)': '网络安全理学硕士（应用网络安全方向）',
  'MSc in Blockchain': '区块链理学硕士',
  'Master of Computing in Applied AI (MCAAI)': '应用人工智能计算硕士（MCAAI）',
  'MSc in Information Technology': '信息技术理学硕士',
  'MSc in Big Data Technology': '大数据技术理学硕士',
  'MSc in Business and Data Analytics': '商业与数据分析理学硕士',
  'MSc in Information Technology Management': '信息技术管理理学硕士',
  'MPhil in Advanced Computer Science': '高级计算机科学哲学硕士（MPhil）',
  'Master of Applied Psychology': '应用心理学硕士',
  'Master of Management Analytics': '管理分析硕士',
  'Master of Science in Big Data and Internet of Things': '大数据与物联网理学硕士',
  'Master of Science in Environmental Intelligence': '环境智能理学硕士',
  'Master of Science in Finance with Data Analytics': '金融与数据分析理学硕士',
  'Master of Engineering (Computer Science and Information Systems)': '工程硕士（计算机科学与信息系统）',
  'Master of Business Analytics': '商业分析硕士',
  'Master of Public Administration': '公共管理硕士',
  'Master of Business Administration in Gaming Management': '博彩管理工商管理硕士（MBA）',
  'Master of Chinese-Portuguese Translation and Interpreting': '中葡笔译暨传译硕士',
  'Master of Education (Cultural Communication and Education)': '教育硕士（文化传播与教育）',
  'Master of Environmental Sciences and Management': '环境科学与管理硕士',
  'Master of Organisational Psychology': '组织心理学硕士',
  'Master of Design (Specialisation in Interactive Design)': '设计硕士（交互设计）',
  'Master of Communication and Media': '传播与媒体硕士',
  'Master of Social Work': '社会工作硕士',
};

const NOTE: Record<string, string> = {
  MIMT: 'MIMT',
  '5522': '5522',
  'Infocomm Security Specialisation': '信息通信安全方向',
  'Computer Science': '计算机科学方向',
  'Investment Management': '投资管理',
  'General Stream，无 Delta X Fellowship': '通用方向，无 Delta X 奖学金',
};

function translateBase(base: string, subject: string): string {
  if (base.startsWith('MSc in ')) return `${subject}理学硕士`;
  if (base.startsWith('MA in ')) return `${subject}文学硕士`;
  if (base.startsWith('MSocSc in ')) return `${subject}社会科学硕士`;
  if (base.startsWith('MEd in ')) return `${subject}教育硕士（MEd）`;
  if (base.startsWith('MFA in ')) return `${subject}艺术硕士（MFA）`;
  if (base.startsWith('MPhil in ')) return `${subject}哲学硕士（MPhil）`;
  if (base.startsWith('MRes in ')) return `${subject}研究硕士（MRes）`;
  if (base.startsWith('MEng in ')) return `${subject}工程硕士（MEng）`;
  if (base.startsWith('MSt in ')) return `${subject}硕士（MSt）`;
  if (base.startsWith('MBA in ')) return `${subject}工商管理硕士（MBA）`;
  if (base.startsWith('PhD in ') || base.startsWith('PhD ')) return `${subject}博士`;
  if (base.startsWith('DPhil in ') || base.startsWith('DPhil ')) return `${subject}博士（DPhil）`;
  if (base.startsWith('MSc ')) return `${subject}理学硕士`;
  if (base.startsWith('MA ')) return `${subject}文学硕士`;
  if (base.startsWith('Master of Philosophy in ')) return `${subject}哲学硕士（MPhil）`;
  if (base.startsWith('Master of ')) return `${subject}硕士`;
  if (base === 'PhD') return '博士';
  return `${subject}硕士`;
}

export function standardChineseProgrammeName(programme: string, subject: string): string {
  const trimmed = programme.trim();
  const exact = EXACT[trimmed];
  if (exact) return exact;

  // 研究型学位常把学位后缀写在项目名末尾（如 Computer Science PhD）。
  // 必须在通用回退之前识别，否则会被误标成“硕士”。
  if (/\bMPhil\/PhD$/i.test(trimmed)) {
    const isResearch = /\bResearch\s+MPhil\/PhD$/i.test(trimmed);
    return `${subject}${isResearch ? '研究' : ''}哲学硕士/博士（MPhil/PhD）`;
  }
  if (/\bPhD$/i.test(trimmed) && !/^PhD\b/i.test(trimmed)) {
    return `${subject}博士`;
  }
  if (/\bby\s+Research\s+MSc$/i.test(trimmed)) {
    return `${subject}研究硕士（MSc by Research）`;
  }

  // 带方向的项目名：先翻译括号前的基础学位，再翻译括号里的方向。
  const parenthetical = trimmed.match(/^(.*?)（([^）]+)）$/);
  if (parenthetical) {
    const base = EXACT[parenthetical[1].trim()] ?? translateBase(parenthetical[1].trim(), subject);
    const note = NOTE[parenthetical[2].trim()] ?? parenthetical[2].trim();
    return `${base}（${note}）`;
  }

  // 已经是中文的项目名（例如“校级博士普通申请”）原样保留。
  if (/[\u3400-\u9fff]/.test(trimmed) && !/^(MSc|MA|MBA|MEd|MFA|MPhil|MRes|MEng|MSt|MSocSc|PhD|DPhil|Master|Postgraduate)\b/.test(trimmed)) {
    return trimmed;
  }

  return translateBase(trimmed, subject);
}
