/**
 * 导师方向匹配只做“同义词归组”，不推断用户背景或录取概率。
 * 导师库的方向以英文为主，用户常用中文填写；不归组会让“人工智能”匹配不到
 * “Artificial Intelligence”，导师筛选看起来像没有结果。
 */
const RESEARCH_GROUPS: Array<{ id: string; terms: string[] }> = [
  { id: 'ai', terms: ['artificial intelligence', '人工智能', 'ai'] },
  { id: 'ml', terms: ['machine learning', '机器学习', 'ml'] },
  { id: 'dl', terms: ['deep learning', '深度学习'] },
  { id: 'rl', terms: ['reinforcement learning', '强化学习'] },
  { id: 'nlp', terms: ['natural language processing', '自然语言处理', 'nlp', 'llm', 'large language model'] },
  { id: 'cv', terms: ['computer vision', '计算机视觉', 'cv', 'image processing', '图像处理'] },
  { id: 'robotics', terms: ['robotics', '机器人', 'robot'] },
  { id: 'data', terms: ['data science', '数据科学', 'data mining', '数据挖掘', 'big data', '大数据'] },
  { id: 'security', terms: ['cybersecurity', 'cyber security', '网络安全', '信息安全', 'security', 'privacy', '隐私'] },
  { id: 'hci', terms: ['human-computer interaction', 'human computer interaction', '人机交互', 'hci'] },
  { id: 'systems', terms: ['distributed systems', '分布式系统', 'operating systems', '操作系统', 'systems'] },
  { id: 'theory', terms: ['algorithms', '算法', 'theory', '理论', 'complexity', '计算复杂性'] },
  { id: 'graphics', terms: ['computer graphics', '计算机图形学', 'graphics', '图形学', 'rendering', '渲染'] },
  { id: 'db', terms: ['database', '数据库', 'data management', '数据管理'] },
  { id: 'se', terms: ['software engineering', '软件工程'] },
  { id: 'network', terms: ['networking', '计算机网络', 'network', '无线网络', 'wireless'] },
  { id: 'bio', terms: ['bioinformatics', '生物信息学', 'computational biology', '计算生物学'] },
  { id: 'quantum', terms: ['quantum computing', '量子计算', 'quantum'] },
];

function normalize(value: string): string {
  return value.toLowerCase().replace(/[，。；、/|（）()]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function includesTerm(text: string, term: string): boolean {
  const needle = normalize(term);
  if (!needle) return false;
  if (/[\u4e00-\u9fff]/.test(needle)) return text.includes(needle);
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(text);
}

export function researchInterestGroups(value: string): Set<string> {
  const text = normalize(value);
  const groups = new Set<string>();
  if (!text) return groups;
  for (const group of RESEARCH_GROUPS) {
    if (group.terms.some(term => includesTerm(text, term))) groups.add(group.id);
  }
  return groups;
}

/** 返回导师方向中与用户研究兴趣命中的原始方向名，保持导师自己的措辞。 */
export function matchResearchAreas(areas: readonly string[], interests: string): string[] {
  const profileGroups = researchInterestGroups(interests);
  const normalizedInterests = normalize(interests);
  if (!normalizedInterests) return [];
  const tokens = normalizedInterests.split(/[\s,;]+/).filter(token => token.length >= 2);
  return areas.filter(area => {
    const areaGroups = researchInterestGroups(area);
    if ([...areaGroups].some(group => profileGroups.has(group))) return true;
    const normalizedArea = normalize(area);
    return tokens.some(token => includesTerm(normalizedArea, token) || (normalizedArea.length >= 2 && token.includes(normalizedArea)));
  });
}
