import type { LocalizedText } from './blog-sections';
import type { Locale } from '@/i18n/routing';
import { openProjects } from './open-projects.ts';
import { SITE_URL } from '../lib/constants.ts';

export interface DownloadLink {
  /** 同一产品内唯一的稳定 id，作为下载接口的 file 参数 */
  id: string;
  label: LocalizedText;
  icon: 'gitee' | 'pypi' | 'npm' | 'dmg' | 'zip' | 'apk' | 'github';
  note?: LocalizedText;
  /** 外链下载（GitHub / Gitee / PyPI 等）。与 r2Key 二选一 */
  url?: string;
  /**
   * 安装包在 R2 里的对象 key（见 releaseObjectKey）。与 url 二选一。
   * 客户端拿不到 R2_PUBLIC_BASE（不是 NEXT_PUBLIC_ 变量），
   * 所以公开地址一律由服务端组件解析，别在客户端组件里拼。
   */
  r2Key?: string;
  /**
   * 需要授权才能下载：下载接口校验 entitlement 后签发短时效链接。
   * 为真时必须配 r2Key——挂在 GitHub/Gitee 上的公开链接门控不了，那是自欺欺人。
   */
  gated?: boolean;
  /** 版本号与 SHA-256 校验和，展示给用户核对（`shasum -a 256`） */
  version?: string;
  sha256?: string;
}

/**
 * 产品级检索关键词，双语分列（沿用 `help-articles.ts` 的既有形状）。
 *
 * **用途**：产品页 `<meta name="keywords">`、JSON-LD 的 `keywords` 字段，
 * 以及给 AI 检索/站内搜索的召回线索。
 *
 * **诚实边界**：Google 自 2009 年起公开表示不使用 meta keywords 排序，
 * Bing 亦然。所以这组词的定位**不是**提升 Google 排名，而是：
 * ① 让读取 JSON-LD 的 AI 抽取链路拿到显式的实体标签；
 * ② 让站内搜索与未来的向量召回有稳定的同义词表。
 *
 * **写法约束**：只准写产品真实具备的能力、真实支持的客户端名、
 * 真实采用的机制名（如 `settings hooks`、`hooks.json`）。塞竞品名或
 * 未支持的技术名，属于关键词堆砌，既可能招致人工惩罚，也会让 AI 抽取出错误实体关系。
 */
export type ProductKeywords = { zh: string[]; en: string[] };

interface ProductMedia<AltText> {
  /** 静态封面（1280×800），列表与分享兜底用 */
  cover: string;
  /** 详情页完整演示片，使用 H.264。不要从 GIF 或目录封面短片转码。 */
  demo?: string;
  /** 与完整演示片同一剪辑的 VP9 备用源 */
  demoWebm?: string;
  /** 仅在小屏使用，按浏览器可解码的顺序选择首个匹配源。 */
  mobileSources?: { src: string; type: string }[];
  /** 与完整演示片配套的海报帧 */
  demoPoster?: string;
  screenshots: {
    src: string;
    alt: AltText;
  }[];
}

export interface Product {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  features: LocalizedText[];
  /** 产品级检索关键词，见 `ProductKeywords` 的说明。省略即该产品不下发关键词。 */
  keywords?: ProductKeywords;
  pricing: {
    id: string;
    name: LocalizedText;
    price: number;
    /**
     * 限免前的原价。有值时定价卡把它划掉、旁边显示当前价，
     * 用于「先免费开放、以后再收费」的产品。判断能不能免费拿只看 price，不看它。
     */
    originalPrice?: number;
    /** 逻辑字段（'月'/'年'/'买断'），被 `=== '月'` 等判断消费，保持 string 不双语化 */
    period?: string;
    features: LocalizedText[];
  }[];
  /**
   * GitHub 仓库地址。**产品页会渲染成「在 GitHub 查看」按钮。**
   *
   * 2026-11 改回对外暴露：开发者靠 GitHub 发现这类工具，藏起来等于主动放弃
   * 唯一的免费流量来源（当时 star 只有 1）。
   *
   * 注意：一旦恢复收费并重新门控下载，这里必须确认 GitHub Releases 里没有
   * 挂同一个 DMG —— 公开挂在 GitHub 上的包是门控不住的。
   */
  github?: string;
  /** 尚处于源码预览阶段的平台构建说明。 */
  sourcePreview?: { url: string; label: LocalizedText };
  /** 已核实的开源许可证，用于 /open-source 展示。 */
  license?: 'mit' | 'apache-2.0';
  demo?: string;
  /** 独立的站内在线体验页；与产品官网 demo、付费站内应用 appUrl 分开。 */
  experienceUrl?: string;
  /** 站内集成的在线应用地址（如 /apps/tollow）。有该字段说明产品是纯 Web 应用，
     产品页会渲染「免费试用」内嵌区块，购买入口对应 /apps/{id} 付费门控 */
  appUrl?: string;
  /** 产品状态。'coming_soon' 表示暂不出售，不渲染定价/购买入口；已有 experienceUrl 时仍可在线试用 */
  status?: 'coming_soon';
  /** 快速上手：终端安装命令（可复制）或应用下载页 */
  quickstart?: {
    command?: string;
    download?: string;
    note?: LocalizedText;
  };
  /** 国内下载源 */
  downloads?: DownloadLink[];
  category: 'ai' | 'developer' | 'design' | 'utility' | 'game';
  icon: string;
  logo?: string;
  gradient: string;
  platforms: string[];
  /**
   * DMG 安装后的 .app 包名（含 .app 后缀，可能带空格）。
   * 下载区用它拼出 `xattr -cr "/Applications/<包名>"` 这句开箱提示 —— 
   * 占位符清理路径写错一个字符，用户就永远装不上，所以必须与实际包一致。
   * 取值方式：挂载 DMG 后 `ls /Volumes/<卷名>`。
   */
  macBundleName?: string;
  media?: ProductMedia<LocalizedText>;
}

/** 拍平后的单语产品（按 locale 取值后的形状，供组件消费） */
export interface LocalizedDownloadLink {
  id: string;
  label: string;
  icon: 'gitee' | 'pypi' | 'npm' | 'dmg' | 'zip' | 'apk' | 'github';
  note?: string;
  url?: string;
  r2Key?: string;
  gated?: boolean;
  version?: string;
  sha256?: string;
}

export interface LocalizedProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  /** 拍平后的检索关键词，空数组表示该产品没有配置关键词 */
  keywords: string[];
  pricing: {
    id: string;
    name: string;
    price: number;
    /** 限免前的原价，见 Product.pricing.originalPrice */
    originalPrice?: number;
    period?: string;
    features: string[];
  }[];
  /**
   * GitHub 仓库地址。**产品页会渲染成「在 GitHub 查看」按钮。**
   *
   * 2026-11 改回对外暴露：开发者靠 GitHub 发现这类工具，藏起来等于主动放弃
   * 唯一的免费流量来源（当时 star 只有 1）。
   *
   * 注意：一旦恢复收费并重新门控下载，这里必须确认 GitHub Releases 里没有
   * 挂同一个 DMG —— 公开挂在 GitHub 上的包是门控不住的。
   */
  github?: string;
  sourcePreview?: { url: string; label: string };
  /** 已核实的开源许可证，用于 /open-source 展示。 */
  license?: 'mit' | 'apache-2.0';
  demo?: string;
  experienceUrl?: string;
  /** 站内集成的在线应用地址（如 /apps/tollow）。有该字段说明产品是纯 Web 应用 */
  appUrl?: string;
  /** 产品状态。'coming_soon' 表示暂不出售，不渲染定价/购买入口；已有 experienceUrl 时仍可在线试用 */
  status?: 'coming_soon';
  quickstart?: {
    command?: string;
    download?: string;
    note?: string;
  };
  downloads?: LocalizedDownloadLink[];
  category: Product['category'];
  icon: string;
  logo?: string;
  gradient: string;
  platforms: string[];
  /**
   * DMG 安装后的 .app 包名（含 .app 后缀，可能带空格）。
   * 下载区用它拼出 `xattr -cr "/Applications/<包名>"` 这句开箱提示 —— 
   * 占位符清理路径写错一个字符，用户就永远装不上，所以必须与实际包一致。
   * 取值方式：挂载 DMG 后 `ls /Volumes/<卷名>`。
   */
  macBundleName?: string;
  media?: ProductMedia<string>;
}

export const products: Product[] = [
  {
    id: 'omnicrawl',
    name: { zh: 'OmniCrawl', en: 'OmniCrawl' },
    tagline: { zh: '把获准采集的网页整理成文本和 Markdown', en: 'Turn permitted pages into clean text and Markdown' },
    description: {
      zh: '这个 Python 爬虫框架支持命令行和代码调用。读取获准访问的页面，比较原文、纯文本与 Markdown。先在一个小样本上核对提取结果，再处理同类页面。',
      en: 'This Python web crawler offers a command line and a client library. Read only pages you have permission to collect. Compare the response, extracted text and Markdown on one small sample before processing similar pages.',
    },
    features: [
      { zh: '用统一接口选择适合静态页或动态页的引擎', en: 'Choose an engine for static or rendered pages' },
      { zh: '通过 Python 或命令行处理同一个样本', en: 'Use a Python client or the command line' },
      { zh: '比较响应状态、纯文本与 Markdown', en: 'Compare status, text and Markdown' },
      { zh: '用本地文件检查格式转换效果', en: 'Check conversion on a local file' },
      { zh: '按需求设置批次和请求间隔', en: 'Set a batch size and request interval' },
      { zh: '把提取结果交给后续整理流程', en: 'Pass extracted content to your own workflow' },
    ],
    pricing: [
      {
        id: 'starter',
        name: { zh: 'Starter', en: 'Starter' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 29,
        period: '月',
        features: [
          { zh: '1,000 次 API 调用/月', en: '1,000 API calls/month' },
          { zh: '基础抓取功能', en: 'Basic crawling features' },
          { zh: '社区支持', en: 'Community support' },
          { zh: '单用户', en: 'Single user' },
        ],
      },
      {
        id: 'pro',
        name: { zh: 'Pro', en: 'Pro' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 79,
        period: '月',
        features: [
          { zh: '10,000 次 API 调用/月', en: '10,000 API calls/month' },
          { zh: '高级抓取功能', en: 'Advanced crawling features' },
          { zh: '优先支持', en: 'Priority support' },
          { zh: '5 用户', en: '5 users' },
          { zh: 'API 文档', en: 'API documentation' },
        ],
      },
      {
        id: 'enterprise',
        name: { zh: 'Enterprise', en: 'Enterprise' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 199,
        period: '月',
        features: [
          { zh: '无限 API 调用', en: 'Unlimited API calls' },
          { zh: '定制化抓取策略', en: 'Custom crawling strategies' },
          { zh: '专属技术支持', en: 'Dedicated technical support' },
          { zh: '无限用户', en: 'Unlimited users' },
          { zh: 'SLA 保障', en: 'SLA guarantee' },
          { zh: '私有部署', en: 'Private deployment' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/omnicrawl',
    license: 'mit',
    quickstart: {
      command: 'pip install omnicrawl-core',
      note: {
        zh: '国内可用清华镜像：pip install omnicrawl-core -i https://pypi.tuna.tsinghua.edu.cn/simple',
        en: 'In China, use the Tsinghua mirror: pip install omnicrawl-core -i https://pypi.tuna.tsinghua.edu.cn/simple',
      },
    },
    downloads: [
      { id: 'pypi', label: { zh: 'PyPI 安装', en: 'PyPI Install' }, url: 'https://pypi.org/project/omnicrawl-core/', icon: 'pypi', note: { zh: 'Python 3.10 及以上', en: 'Python 3.10 or later' } },
    ],
    category: 'developer',
    icon: '🕷️',
    logo: '/products/omnicrawl/logo.webp',
    gradient: 'from-purple-500 to-pink-500',
    platforms: ['Python', 'CLI', 'API'],
    media: {
      cover: '/products/omnicrawl/showcase.webp',
      demo: '/products/omnicrawl/demo-convert.mp4',
      demoWebm: '/products/omnicrawl/demo-convert.webm',
      demoPoster: '/products/omnicrawl/demo-convert.webp',
      screenshots: [
        { src: '/products/omnicrawl/screenshot-1-v2.webp', alt: { zh: 'OmniCrawl 命令行 — 子命令与参数一览', en: 'OmniCrawl CLI — commands and options' } },
        { src: '/products/omnicrawl/screenshot-2-v2.webp', alt: { zh: 'OmniCrawl 核心特性与引擎对比表', en: 'OmniCrawl core features and engine comparison' } },
        { src: '/products/omnicrawl/screenshot-3-v2.webp', alt: { zh: 'OmniCrawl 安装与快速开始', en: 'OmniCrawl installation and quick start' } },
      ],
    },
  },
  {
    id: 'ex-memory',
    status: 'coming_soon',
    experienceUrl: '/apps/ex-memory',
    name: { zh: 'Ex-Memory', en: 'Ex-Memory' },
    tagline: { zh: '从获准使用的聊天记录，建立可纠正的记忆镜像', en: 'Build an editable memory from authorized chat exports' },
    description: {
      zh: '导入本人或已获授权的聊天记录，整理人物记忆，参考记录中的表达方式进行 AI 模拟对话，并通过纠正逐步调整镜像。生成的回复可能出错，不代表本人说过的话或真实想法。',
      en: "Import your own or authorized chat records to organize personal memories, simulate conversations using patterns in those records, and refine the mirror with corrections. AI replies can be wrong and do not represent the person's actual words or thoughts.",
    },
    features: [
      { zh: '导入聊天文件，建立人物记忆镜像', en: 'Import chat files to create a personal memory mirror' },
      { zh: '检索聊天片段，为回复提供上下文', en: 'Retrieve chat excerpts as context for replies' },
      { zh: '参考表达方式生成 AI 模拟对话', en: 'Simulate conversations using speaking patterns in the records' },
      { zh: '纠正人物信息与记忆', en: 'Correct persona details and memories' },
      { zh: '使用自己的对话与文本向量 API Key，按账号保存模型设置', en: 'Use your own chat and embedding API keys with model settings saved to your account' },
      { zh: '配置模型后，先用虚构示例了解导入流程', en: 'Configure your models, then try importing a fictional example' },
    ],
    pricing: [
      {
        id: 'basic',
        name: { zh: 'Basic', en: 'Basic' },
        // 限时免费：原价保留在 originalPrice 供定价卡划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 9,
        period: '月',
        features: [
          { zh: '方案尚未开放；在线试用无需购买', en: 'Plans are not available; no purchase is needed for the online trial' },
        ],
      },
      {
        id: 'premium',
        name: { zh: 'Premium', en: 'Premium' },
        // 限时免费：原价保留在 originalPrice 供定价卡划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 19,
        period: '月',
        features: [
          { zh: '方案尚未开放；在线试用无需购买', en: 'Plans are not available; no purchase is needed for the online trial' },
        ],
      },
      {
        id: 'ultimate',
        name: { zh: 'Ultimate', en: 'Ultimate' },
        // 限时免费：原价保留在 originalPrice 供定价卡划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 39,
        period: '月',
        features: [
          { zh: '方案尚未开放；在线试用无需购买', en: 'Plans are not available; no purchase is needed for the online trial' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/ex-memory',
    category: 'ai',
    icon: '🪞',
    logo: '/products/ex-memory/logo.webp',
    gradient: 'from-red-500 to-orange-500',
    platforms: ['Web'],
    media: {
      cover: '/products/ex-memory/showcase.webp',
      demo: '/products/ex-memory/walkthrough-20261227.mp4',
      demoWebm: '/products/ex-memory/walkthrough-20261227.webm',
      demoPoster: '/products/ex-memory/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/ex-memory/screenshot-1-v2.webp', alt: { zh: 'Ex-Memory 导入表单 — 从自己导出的聊天记录开始', en: 'Ex-Memory import form — start from your own chat export' } },
        { src: '/products/ex-memory/screenshot-2-v2.webp', alt: { zh: 'Ex-Memory 对话界面 — 左侧镜像资料，右侧聊天', en: 'Ex-Memory chat — mirror profile on the left, conversation on the right' } },
        { src: '/products/ex-memory/screenshot-3-v2.webp', alt: { zh: 'Ex-Memory 原话出处 — 每条回复都能追到原始聊天', en: 'Ex-Memory provenance — every reply traces back to the original chat' } },
        { src: '/products/ex-memory/screenshot-4-v2.webp', alt: { zh: 'Ex-Memory 记忆衰减 — 不常提的事会慢慢模糊', en: 'Ex-Memory decay — details fade when they are not recalled' } },
      ],
    },
  },
  {
    id: 'skeleton-anatomy',
    appUrl: '/apps/skeleton-anatomy',
    name: { zh: 'Skeleton Anatomy', en: 'Skeleton Anatomy' },
    tagline: { zh: '旋转骨骼模型，从不同角度认识一块骨头', en: 'Turn a 3D skeleton and study a bone from every angle' },
    description: {
      zh: '在浏览器中拖动模型、放大关节，或者从目录里选中一块骨头。对着高亮位置读说明，再换一个角度确认它和周围骨骼的关系。',
      en: 'Drag the model, zoom into a joint or pick a bone from the list. Read its description and rotate the skeleton to see how it sits alongside nearby bones.',
    },
    features: [
      { zh: '拖动模型切换观察角度', en: 'Orbit the skeleton by dragging' },
      { zh: '放大关节，观察相邻结构', en: 'Zoom into a joint to compare nearby structures' },
      { zh: '用名称搜索骨骼', en: 'Look up a bone by name' },
      { zh: '选择骨骼后同步高亮模型', en: 'Highlight a selection on the model' },
      { zh: '对照名称和结构说明', en: 'Match labels with descriptions' },
      { zh: '用测验检查是否记住位置', en: 'Check recall with a quiz' },
    ],
    pricing: [
      {
        id: 'student',
        name: { zh: 'Student', en: 'Student' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 19,
        period: '年',
        features: [
          { zh: '完整骨骼模型', en: 'Full skeleton model' },
          { zh: '基础标注', en: 'Basic annotations' },
          { zh: 'Web 访问', en: 'Web access' },
          { zh: '个人使用', en: 'Personal use' },
        ],
      },
      {
        id: 'professional',
        name: { zh: 'Professional', en: 'Professional' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 49,
        period: '年',
        features: [
          { zh: '完整骨骼模型', en: 'Full skeleton model' },
          { zh: '高级标注', en: 'Advanced annotations' },
          { zh: 'Web + 移动端', en: 'Web + mobile' },
          { zh: '教学使用', en: 'Teaching use' },
          { zh: '导出功能', en: 'Export feature' },
        ],
      },
      {
        id: 'institution',
        name: { zh: 'Institution', en: 'Institution' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 199,
        period: '年',
        features: [
          { zh: '完整骨骼模型', en: 'Full skeleton model' },
          { zh: '自定义标注', en: 'Custom annotations' },
          { zh: '多用户', en: 'Multi-user' },
          { zh: 'API 接入', en: 'API access' },
          { zh: '定制化服务', en: 'Custom services' },
          { zh: '优先支持', en: 'Priority support' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/skeleton-anatomy',
    category: 'design',
    icon: '🦴',
    logo: '/products/skeleton-anatomy/logo.webp',
    gradient: 'from-gray-500 to-blue-500',
    platforms: ['Web', '3D', 'Mobile'],
    media: {
      cover: '/products/skeleton-anatomy/showcase.webp',
      demo: '/products/skeleton-anatomy/walkthrough-20261227.mp4',
      demoWebm: '/products/skeleton-anatomy/walkthrough-20261227.webm',
      demoPoster: '/products/skeleton-anatomy/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/skeleton-anatomy/screenshot-1-v2.webp', alt: { zh: 'Skeleton Anatomy 全身骨骼 — 206 块骨头整体视图', en: 'Skeleton Anatomy full body — all 206 bones' } },
        { src: '/products/skeleton-anatomy/screenshot-2-v2.webp', alt: { zh: 'Skeleton Anatomy 扫描定位 — 逐块高亮选中骨骼', en: 'Skeleton Anatomy scan — bones highlighted one by one' } },
        { src: '/products/skeleton-anatomy/screenshot-3-v2.webp', alt: { zh: 'Skeleton Anatomy 颅骨特写 — 旋转观察骨缝', en: 'Skeleton Anatomy skull close-up — rotate to inspect sutures' } },
        { src: '/products/skeleton-anatomy/screenshot-4-v2.webp', alt: { zh: 'Skeleton Anatomy 骨骼测验 — 看图选骨的练习模式', en: 'Skeleton Anatomy quiz — name that bone' } },
      ],
    },
  },
  {
    id: 'ui-design-system',
    status: 'coming_soon',
    name: { zh: 'UI Design System', en: 'UI Design System' },
    tagline: { zh: '给编程助手一份可以核对的界面设计规范', en: 'Give your coding agent a design brief it can check' },
    description: {
      zh: '先选界面风格，再明确字体、颜色和交互规则。把这些约束交给编程助手，最后检查真实页面的可读性、键盘操作和手机布局。',
      en: 'Pick a visual direction, specify type, color and interaction rules, then give them to your coding agent. Review the resulting page for legibility, keyboard access and mobile layout.',
    },
    features: [
      { zh: '从设计锚点选择界面方向', en: 'Choose a visual direction using design anchors' },
      { zh: '参考风格示例确定颜色和字体搭配', en: 'Pair colors and type from style examples' },
      { zh: '用交互规则检查表单和反馈状态', en: 'Review forms and feedback states' },
      { zh: '按检查结果的严重程度安排修复', en: 'Prioritize fixes by audit severity' },
      { zh: '按各自的技能目录接入编码助手', en: 'Install in the skill directory for your coding agent' },
      { zh: '用屏幕截图记录修复前后的差异', en: 'Compare before and after screenshots' },
    ],
    pricing: [
      {
        id: 'solo',
        name: { zh: 'Solo', en: 'Solo' },
        // 限时免费：原价保留在 originalPrice 供定价卡划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 9,
        period: '月',
        features: [
          { zh: '基础设计规则', en: 'Basic design rules' },
          { zh: '单一 Agent', en: 'Single agent' },
          { zh: '社区支持', en: 'Community support' },
          { zh: '月度更新', en: 'Monthly updates' },
        ],
      },
      {
        id: 'team',
        name: { zh: 'Team', en: 'Team' },
        // 限时免费：原价保留在 originalPrice 供定价卡划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 29,
        period: '月',
        features: [
          { zh: '完整设计系统', en: 'Full design system' },
          { zh: '5 Agent', en: '5 agents' },
          { zh: '优先支持', en: 'Priority support' },
          { zh: '周更新', en: 'Weekly updates' },
          { zh: '自定义规则', en: 'Custom rules' },
        ],
      },
      {
        id: 'enterprise',
        name: { zh: 'Enterprise', en: 'Enterprise' },
        // 限时免费：原价保留在 originalPrice 供定价卡划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 99,
        period: '月',
        features: [
          { zh: '完整设计系统', en: 'Full design system' },
          { zh: '无限 Agent', en: 'Unlimited agents' },
          { zh: '专属支持', en: 'Dedicated support' },
          { zh: '实时更新', en: 'Real-time updates' },
          { zh: '定制化', en: 'Customization' },
          { zh: 'API 接入', en: 'API access' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/ui-design-system',
    category: 'design',
    icon: '🎨',
    logo: '/products/ui-design-system/logo.webp',
    gradient: 'from-blue-500 to-cyan-500',
    platforms: ['AI Agent', 'Design', 'CLI'],
    media: {
      cover: '/products/ui-design-system/showcase.webp',
      demo: '/products/ui-design-system/walkthrough-20261227.mp4',
      demoWebm: '/products/ui-design-system/walkthrough-20261227.webm',
      demoPoster: '/products/ui-design-system/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/ui-design-system/screenshot-1-v2.webp', alt: { zh: 'UI Design System 首页 — 三层 token 与核心特性', en: 'UI Design System home — token layers and core features' } },
        { src: '/products/ui-design-system/screenshot-2-v2.webp', alt: { zh: 'UI Design System 组件浏览 — 五百个变量与十七个组件', en: 'UI Design System component browser — 500 variables, 17 components' } },
      ],
    },
  },
  {
    id: 'statux',
    name: { zh: 'Statux', en: 'Statux' },
    tagline: { zh: '在终端状态行看模型、用量和上下文余量', en: 'Track model and context usage in your terminal' },
    description: {
      zh: '为 Claude Code、Codex 和 iTerm2 配置状态行。把模型和用量等常看信息放在一行，遇到空白字段时可在本机运行诊断。',
      en: 'Configure a compact status line for Claude Code, Codex or iTerm2. Choose the model and usage signals to keep in view, then use local diagnostics to check missing fields.',
    },
    features: [
      { zh: '按终端环境选择接入方式', en: 'Choose an integration for your terminal' },
      { zh: '查看当前模型和上下文占用', en: 'See the active model and context usage' },
      { zh: '在终端配置界面选择要显示的字段', en: 'Pick visible widgets in the terminal editor' },
      { zh: '按使用习惯调整字段顺序和样式', en: 'Arrange and style the status line' },
      { zh: '查看已配置来源提供的用量数据', en: 'Inspect usage from configured sources' },
      { zh: '用 statux doctor 检查依赖与配置', en: 'Run statux doctor to inspect the setup' },
    ],
    // 公开免费：安装包不走门控，直接挂 R2 公开地址，不登录也能下
    pricing: [
      {
        id: 'free',
        name: { zh: 'Free', en: 'Free' },
        price: 0,
        features: [
          { zh: '全部功能', en: 'All features' },
          { zh: '实时状态显示', en: 'Real-time status display' },
          { zh: 'iTerm2 集成', en: 'iTerm2 integration' },
          { zh: '社区支持', en: 'Community support' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/statux',
    downloads: [
      { id: 'macos-arm64', label: { zh: 'macOS 二进制 (Apple 芯片)', en: 'macOS Binary (Apple Silicon)' }, r2Key: 'releases/statux/0.4.3/statux-darwin-arm64', icon: 'zip', version: '0.4.3', sha256: '1178a59f6a7463c7f4613b172f8e24858a3051ce98091969dc43dd19a7055cbe' },
      { id: 'macos-x64', label: { zh: 'macOS 二进制 (Intel)', en: 'macOS Binary (Intel)' }, r2Key: 'releases/statux/0.4.3/statux-darwin-x64', icon: 'zip', version: '0.4.3', sha256: 'b2090041350bd9d75b138d562ae414187389b093c194bafa6dd3dcadb5b60914' },
    ],
    category: 'developer',
    icon: '📊',
    logo: '/products/statux/logo.webp',
    gradient: 'from-green-500 to-emerald-500',
    platforms: ['macOS', 'iTerm2', 'CLI'],
    media: {
      cover: '/products/statux/showcase.webp',
      demo: '/products/statux/walkthrough-20261227.mp4',
      demoWebm: '/products/statux/walkthrough-20261227.webm',
      demoPoster: '/products/statux/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/statux/screenshot-1-v2.webp', alt: { zh: 'Statux 终端状态行 — 模型、token、成本、耗时一次显示', en: 'Statux status line — model, tokens, cost and elapsed time' } },
        { src: '/products/statux/screenshot-2-v2.webp', alt: { zh: 'Statux TUI 配置界面 — 自己拼要显示的字段', en: 'Statux TUI config — choose which fields to show' } },
      ],
    },
  },
  {
    id: 'xisland',
    name: { zh: 'XIsland', en: 'XIsland' },
    tagline: { zh: '在屏幕顶边看进度，回到需要你的那个会话', en: 'See which coding session needs you at the top of your screen' },
    description: {
      zh: '在 Mac 顶边查看多个编程助手的运行状态。出现权限请求时，先读清它准备做什么，再决定是否允许。下方列出每种接入方式的验证情况。Windows x64 版提供源码和构建说明。',
      en: 'Track coding agents along the top of your Mac. When a permission request arrives, review the proposed action before responding. Check the integration list below for tested capabilities. Windows x64 source and build instructions are available on GitHub.',
    },
    features: [
      { zh: '区分正在运行、等待确认和已结束的会话', en: 'Tell active, waiting and finished sessions apart' },
      { zh: '在支持审批的接入方式中查看请求并选择允许或拒绝', en: 'Review and accept or deny requests on supported integrations' },
      { zh: '点开会话，跳回对应的终端或编辑器窗口', en: 'Return to the matching terminal or editor window' },
      { zh: '收起面板后，屏幕顶边仍能提示状态变化', en: 'Follow activity on the compact top-edge display' },
      { zh: '按工作时间设置静音时段，减少提醒打扰', en: 'Schedule quiet hours for uninterrupted work' },
      { zh: '按代理查看接入方法和验证状态', en: 'Check the setup method and test status for each agent' },
    ],
    /**
     * 关键词覆盖的重点是**机制词**而不是形容词：用户（和 AI）搜的是
     * 「claude code hooks 怎么看状态」，不是「好看的 macOS 应用」。
     * 每个词都能在 README 的集成表或「How It Works」里找到对应事实，
     * 没有一个是硬塞的。
     */
    keywords: {
      zh: [
        'XIsland',
        'X Island',
        'macOS 灵动岛',
        '刘海面板',
        '菜单栏应用',
        'AI 编程代理',
        'AI 编码代理',
        'Claude Code',
        'Codex CLI',
        'Gemini CLI',
        'Cursor',
        'Windsurf',
        'GitHub Copilot CLI',
        'Qwen Code',
        'Kimi Code',
        'CodeBuddy',
        'Claude Code hooks',
        'PreToolUse hook',
        'hooks.json',
        'settings hooks',
        '代理状态监控',
        '多代理管理',
        '权限审批',
        '配额追踪',
        'SSH 远程管理',
      ],
      en: [
        'XIsland',
        'X Island',
        'macOS Dynamic Island',
        'notch app',
        'menu bar app',
        'AI coding agents',
        'AI agent monitor',
        'Claude Code',
        'Codex CLI',
        'Gemini CLI',
        'Cursor',
        'Windsurf',
        'GitHub Copilot CLI',
        'Qwen Code',
        'Kimi Code',
        'CodeBuddy',
        'Claude Code hooks',
        'PreToolUse hook',
        'hooks.json',
        'settings hooks',
        'agent status',
        'multi-agent management',
        'permission approval',
        'quota tracking',
        'SSH remote manager',
      ],
    },
    pricing: [
      {
        id: 'lifetime',
        name: { zh: '永久买断', en: 'Lifetime' },
        price: 12.9,
        period: '买断',
        features: [
          { zh: '永久激活，最多 3 台设备', en: 'Lifetime activation, up to 3 devices' },
          { zh: '后续版本更新', en: 'Future version updates' },
          { zh: '优先支持', en: 'Priority support' },
          { zh: '支持这款工具继续做下去', en: 'Keeps this tool alive' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/XIsland',
    sourcePreview: {
      url: 'https://github.com/Meteorkid/XIsland/blob/main/windows/README.md',
      label: { zh: 'Windows 版 · 构建说明', en: 'Windows version · Build guide' },
    },
    macBundleName: 'X Island.app',
    downloads: [
      {
        id: 'dmg',
        label: { zh: '下载 DMG', en: 'Download DMG' },
        /**
         * **兜底默认值，必须与线上 `data/product-updates/catalog.json` 一致。**
         *
         * 线上版本由目录文件覆盖（当前 2.0.15）；这里只在目录文件缺失或损坏时生效。
         * 曾经这里是 1.13.0（2026-08-15 构建，早于 MSL1 授权协议），一旦目录读失败就会
         * 静默回退到那个没有任何授权校验的旧包 —— 页面写着"7 天试用"，下发的却是永久版。
         */
        r2Key: 'releases/xisland/2.0.15/XIsland-2.0.15.dmg',
        icon: 'dmg',
        /**
         * 默认门控：付费产品的安装包理应只给已授权用户。
         * `SOFTWARE_LICENSE_ENABLED=true` 时 `catalog.withDownloads()` 会在运行时
         * 把 XIsland/XNook 改成 `gated: false` 并换成 7 天试用说明 —— 线上正是这个状态，
         * 所以「免费下载 + 到期锁功能」由开关表达，不在这里写死。
         */
        gated: true,
        note: { zh: '免费下载，完整试用 7 天', en: 'Free download, 7-day full trial' },
        version: '2.0.15',
        sha256: '860baa66321a225f272f7d87b41fa65b57e78cfb3764f524b45c0e065371d61d',
      },
      {
        id: 'android-apk',
        label: { zh: 'Android 伴侣版', en: 'Android Companion' },
        icon: 'apk',
        gated: false,
        url: `${SITE_URL}/downloads/xisland/android/XIsland-Companion-1.0.0-debug.8.apk`,
        note: { zh: 'Android 8.0+ 预览 APK · 扫码直连 Mac', en: 'Android 8.0+ preview APK · pair via QR' },
        version: '1.0.0-debug.8',
        sha256: 'd35b6b9ec1daf30228523b57ff2d3c7fbcb884648d8f299765ade0d40f0bf7ed',
      },
    ],
    category: 'developer',
    icon: '🏝️',
    logo: '/products/xisland/logo.webp',
    gradient: 'from-indigo-500 to-purple-500',
    platforms: ['macOS', 'Android', 'Menu Bar', 'AI Agent'],
    media: {
      cover: '/products/xisland/showcase.webp',
      demo: '/products/xisland/walkthrough-20261227.mp4',
      demoWebm: '/products/xisland/walkthrough-20261227.webm',
      demoPoster: '/products/xisland/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/xisland/screenshot-1-v2.webp', alt: { zh: 'XIsland 展开总表 — 31 个代理的模型、任务与剩余配额', en: 'XIsland expanded table — 31 agents with model, task and quota' } },
        { src: '/products/xisland/screenshot-2-v2.webp', alt: { zh: 'XIsland 审批面板 — 危险命令先问再执行', en: 'XIsland approval panel — risky commands ask first' } },
        { src: '/products/xisland/screenshot-3-v2.webp', alt: { zh: 'XIsland 方案确认 — 改代码前先看它打算怎么做', en: 'XIsland plan review — see the plan before the diff' } },
        { src: '/products/xisland/screenshot-4-v2.webp', alt: { zh: 'XIsland 收起状态 — 一颗胶囊显示 12 个代理在运行', en: 'XIsland collapsed pill — 12 agents running' } },
        { src: '/products/xisland/external-question.webp', alt: { zh: '外接显示器上的 Claude 选项确认面板', en: 'Claude asking for a choice on an external display' } },
      ],
    },
  },
  {
    id: 'tollow',
    appUrl: '/apps/tollow',
    name: { zh: 'Tollow', en: 'Tollow' },
    tagline: { zh: '把正在读的一页书，变成一段打字练习', en: 'Practice typing one page of a book at a time' },
    description: {
      zh: '从书库选一章，或者导入自己的文本。逐字跟打，回看速度、准确率和练习记录，再收藏一段想重练的文字。',
      en: 'Choose a chapter or import your own text. Type alongside it, review your speed, accuracy and practice history, then save passages you want to revisit.',
    },
    features: [
      { zh: '从书库选择章节，按自己的节奏练习', en: 'Choose a chapter from the library' },
      { zh: '导入自己有权使用的练习文本', en: 'Bring a text you have permission to use' },
      { zh: '跟随光标输入，及时看见错字位置', en: 'Follow the caret and spot mistakes as you type' },
      { zh: '用速度和准确率对照每次练习', en: 'Compare speed and accuracy across sessions' },
      { zh: '登录后查看练习记录', en: 'Sign in to review past sessions' },
      { zh: '收藏值得反复练习的段落', en: 'Save passages to practice again' },
    ],
    pricing: [
      {
        id: 'free',
        name: { zh: 'Free', en: 'Free' },
        price: 0,
        features: [
          { zh: '完整打字练习与内置书库', en: 'Complete typing practice and built-in library' },
          { zh: '上传个人文档', en: 'Upload personal documents' },
          { zh: '本地进度与基础统计', en: 'Local progress and basic stats' },
          { zh: '本地收藏、笔记与标签', en: 'Local favorites, notes, and tags' },
        ],
      },
      {
        id: 'pro',
        name: { zh: 'Pro', en: 'Pro' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 29,
        period: '买断',
        features: [
          { zh: 'Free 全部功能', en: 'Everything in Free' },
          { zh: '账号云同步与跨设备进度', en: 'Cloud sync and cross-device progress' },
          { zh: '完整历史趋势与高级统计', en: 'Complete history and advanced analytics' },
          { zh: '收藏、笔记与标签云同步', en: 'Cloud-synced favorites, notes, and tags' },
          { zh: 'CSV 导出与打印学习报告', en: 'CSV export and printable learning reports' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/Tollow',
    category: 'utility',
    icon: '📈',
    logo: '/products/tollow/logo.webp',
    gradient: 'from-yellow-500 to-orange-500',
    platforms: ['Web', 'Typing', 'Analytics'],
    media: {
      cover: '/products/tollow/showcase.webp',
      demo: '/products/tollow/walkthrough-20261227.mp4',
      demoWebm: '/products/tollow/walkthrough-20261227.webm',
      demoPoster: '/products/tollow/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/tollow/library-current.webp', alt: { zh: 'Tollow 书库，浏览每日推荐和书目', en: 'Current Tollow library with a featured reading and book list' } },
        { src: '/products/tollow/screenshot-2-v2.webp', alt: { zh: 'Tollow 论语卡 — 章节与篇目', en: 'Tollow Analects card — chapters and sections' } },
        { src: '/products/tollow/screenshot-3-v2.webp', alt: { zh: 'Tollow 正文打字 — 打错的字用朱红标出', en: 'Tollow typing — mistakes marked in vermilion' } },
        { src: '/products/tollow/screenshot-4-v2.webp', alt: { zh: 'Tollow 四格统计 — 速度、准确率、进度、错字', en: 'Tollow stats — speed, accuracy, progress, mistakes' } },
        { src: '/products/tollow/composer-current.webp', alt: { zh: '在《论语》练习中收藏原文，补充笔记和标签', en: 'Saving an Analects excerpt with a note and tags during practice' } },
        { src: '/products/tollow/favorites-mobile-current.webp', alt: { zh: '手机视图，在我的收藏里查找已保存在本机的原文', en: 'Mobile view of a locally saved passage in Favorites' } },
      ],
    },
  },
  {
    id: 'xnook',
    name: { zh: 'XNook', en: 'XNook' },
    tagline: { zh: '把音乐、日程和临时文件放到触手可及的地方', en: 'Keep music, plans and files within reach' },
    description: {
      zh: 'Mac 上，把指针移到屏幕顶边，就能切歌、看日历和暂存文件。Windows 版使用可编辑的桌面画布，可以把常用组件排在一起。两端的界面和功能有所不同。',
      en: 'On Mac, move to the top edge to change tracks, check your calendar or park a file. The Windows edition uses a customizable dashboard. The two editions have different layouts and feature sets.',
    },
    features: [
      { zh: '在 Mac 上展开顶边面板，控制当前媒体播放', en: 'Control playback from the top edge of your Mac' },
      { zh: '从日历查看日程，把当天要做的事放在手边', en: 'Keep the day’s calendar and tasks close at hand' },
      { zh: '用 Mac 文件托盘暂存待拖放的文件', en: 'Park files in the Mac shelf for your next drag and drop' },
      { zh: '在 Windows 画布上排列常用组件', en: 'Arrange widgets on the Windows dashboard' },
      { zh: '在 Windows 上查看当前任务和近期任务记录', en: 'Check current and recent tasks on Windows' },
      { zh: '在 Windows 版的便签里记下临时想法', en: 'Capture quick thoughts in Windows Notes' },
    ],
    pricing: [
      {
        id: 'lifetime',
        name: { zh: '永久买断', en: 'Lifetime' },
        price: 9.9,
        period: '买断',
        features: [
          { zh: '永久激活，最多 3 台设备', en: 'Lifetime activation, up to 3 devices' },
          { zh: '后续版本更新', en: 'Future version updates' },
          { zh: '优先支持', en: 'Priority support' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/XNook',
    macBundleName: 'X Nook.app',
    downloads: [
      {
        id: 'dmg',
        label: { zh: '下载 DMG', en: 'Download DMG' },
        // 兜底默认值：线上真实版本由 data/product-updates/catalog.json 覆盖为 1.3.30。
        r2Key: 'releases/xnook/1.3.30/XNook-1.3.30.dmg',
        icon: 'dmg',
        // 同 XIsland：默认门控，线上由 SOFTWARE_LICENSE_ENABLED 放开为 7 天试用；
        // 这里同时是兜底默认值，线上真实版本由 catalog.json 覆盖为 1.3.30。
        // 1.3.30（2026-10-30）已把真实 Ed25519 公钥注入 Info.plist，
        // 源码里的占位符只影响未经 build.sh 注入的调试构建。
        gated: true,
        note: { zh: '免费下载，完整试用 7 天', en: 'Free download, 7-day full trial' },
        version: '1.3.30',
        sha256: 'febcd0db52a56a48f416aed3e99f9630cffcdb5416751487f0f20e01e27fa84e',
      },
      {
        id: 'windows-x64-preview',
        label: { zh: 'Windows x64 预览版', en: 'Windows x64 preview' },
        icon: 'zip',
        url: 'https://github.com/Meteorkid/XNook/releases/download/windows-v0.5.1/XNook_0.5.1_x64-setup.exe',
        version: '0.5.1',
        sha256: '0b37bdd5f08bb421c239990534b7c3b98bbff26770349975a973a27146558ebc',
        note: {
          zh: 'Windows 10 1809 及以上，需 WebView2。安装包自签名，使用 XNook 服务端试用与激活。',
          en: 'Windows 10 1809 or later with WebView2. The installer is self-signed and uses XNook server-side trial and activation.',
        },
      },
    ],
    category: 'utility',
    icon: '📱',
    logo: '/products/xnook/logo.webp',
    gradient: 'from-pink-500 to-rose-500',
    platforms: ['macOS', 'Windows', 'Utility'],
    media: {
      cover: '/products/xnook/showcase.webp',
      demo: '/products/xnook/walkthrough-20261227.mp4',
      demoWebm: '/products/xnook/walkthrough-20261227.webm',
      demoPoster: '/products/xnook/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/xnook/screenshot-1-v2.webp', alt: { zh: 'XNook 整体面板 — 媒体、日历、文件托盘三栏', en: 'XNook full panel — media, calendar and file tray' } },
        { src: '/products/xnook/screenshot-2-v2.webp', alt: { zh: 'XNook 媒体控制 — 顶边直接切歌', en: 'XNook media controls — switch tracks from the menu bar' } },
        { src: '/products/xnook/screenshot-3-v2.webp', alt: { zh: 'XNook 日历 — 今天的日程和待办', en: 'XNook calendar — today’s schedule and reminders' } },
        { src: '/products/xnook/screenshot-4-v2.webp', alt: { zh: 'XNook 文件托盘 — 拖进来暂存，随时取走', en: 'XNook file tray — drop files in, grab them later' } },
        { src: '/products/xnook/windows-overview.webp', alt: { zh: 'Windows 主面板，查看任务与近期记录', en: 'Windows dashboard with current and recent tasks' } },
        { src: '/products/xnook/windows-canvas.webp', alt: { zh: 'Windows 画布编辑器，调整组件位置', en: 'Rearranging widgets in the Windows canvas editor' } },
      ],
    },
  },
  {
    id: 'chakra-visualizer',
    appUrl: '/apps/chakra-visualizer',
    name: { zh: 'Chakra Visualizer', en: 'Chakra Visualizer' },
    tagline: { zh: '跟着手势提示，在镜头前完成一次施法', en: 'Follow the hand signs and trigger a live effect' },
    description: {
      zh: '从教学卡片挑一个招式，主动开启摄像头，再按顺序做出手势。画面会标出识别到的关节，让你知道哪一步需要调整。',
      en: 'Choose an effect from the tutorial, turn on your camera and follow the sequence. Watch the hand landmarks to see what the camera recognizes and where to adjust.',
    },
    features: [
      { zh: '按教学卡片查看每种效果的动作顺序', en: 'Learn each effect from its sequence card' },
      { zh: '点击启用后再请求摄像头权限', en: 'Request camera access only on activation' },
      { zh: '根据手部关键点调整手势', en: 'Use hand landmarks to adjust your pose' },
      { zh: '对照进度确认已经识别的动作', en: 'Track which signs have been recognized' },
      { zh: '完成组合后在浏览器里查看实时特效', en: 'Complete a sequence to trigger the live effect' },
      { zh: '切换招式，按新的提示重试', en: 'Choose a new sequence and try again' },
    ],
    pricing: [
      {
        id: 'free',
        name: { zh: 'Free', en: 'Free' },
        price: 0,
        features: [
          { zh: '基础忍术', en: 'Basic jutsu' },
          { zh: 'Web 访问', en: 'Web access' },
          { zh: '社区支持', en: 'Community support' },
        ],
      },
      {
        id: 'premium',
        name: { zh: 'Premium', en: 'Premium' },
        // 实验室免费：原价保留在 originalPrice 划线展示，恢复收费时把它挪回 price
        price: 0,
        originalPrice: 5,
        period: '月',
        features: [
          { zh: '全部忍术', en: 'All jutsu' },
          { zh: '高清特效', en: 'HD effects' },
          { zh: '优先更新', en: 'Priority updates' },
          { zh: '无广告', en: 'Ad-free' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/Chakra-Visualizer',
    license: 'mit',
    category: 'utility',
    icon: '🌀',
    logo: '/products/chakra-visualizer/logo.webp',
    gradient: 'from-cyan-500 to-blue-500',
    platforms: ['Web', 'WebGL', 'Camera'],
    media: {
      cover: '/products/chakra-visualizer/showcase.webp',
      demo: '/products/chakra-visualizer/walkthrough-20261227.mp4',
      demoWebm: '/products/chakra-visualizer/walkthrough-20261227.webm',
      demoPoster: '/products/chakra-visualizer/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/chakra-visualizer/screenshot-1-v2.webp', alt: { zh: 'Chakra Visualizer 手势识别 — 取景框内 21 个关键点连线', en: 'Chakra Visualizer hand tracking — 21 landmarks in the camera frame' } },
        { src: '/products/chakra-visualizer/screenshot-2-v2.webp', alt: { zh: 'Chakra Visualizer 八个结印 — 当前手势高亮', en: 'Chakra Visualizer eight hand seals — current seal highlighted' } },
        { src: '/products/chakra-visualizer/screenshot-3-v2.webp', alt: { zh: 'Chakra Visualizer 螺旋手里剑 — 结完印后的风遁特效', en: 'Chakra Visualizer Rasenshuriken — wind release effect after the seals' } },
        { src: '/products/chakra-visualizer/screenshot-4-v2.webp', alt: { zh: 'Chakra Visualizer 忍术卡片墙 — 21 个忍术一览', en: 'Chakra Visualizer jutsu card wall — 21 jutsu at a glance' } },
      ],
    },
  },
  {
    id: 'webgl-fluid-sim',
    appUrl: '/apps/webgl-fluid-sim',
    name: { zh: 'Floatlight', en: 'Floatlight' },
    tagline: { zh: '拖出一缕颜色，看它卷成发光的涡流', en: 'Draw with light and watch the currents curl' },
    description: {
      zh: '用指针或手指在画布上画一条弧线，染料会随着流场扩散。可以调节画质、切换水纹，也可以按需开启摄像头手势控制。',
      en: 'Draw an arc with your mouse or finger and watch the dye move with the current. Adjust quality, switch to ripples or opt into camera gestures.',
    },
    features: [
      { zh: 'GPU 加速 Navier-Stokes 流体求解', en: 'GPU-accelerated Navier-Stokes fluid solver' },
      { zh: '手势控制：触摸/鼠标拖动产生流体扰动', en: 'Gesture control: touch/mouse drag creates fluid disturbance' },
      { zh: '摄像头背景叠加模式', en: 'Camera background overlay mode' },
      { zh: '多种流体预设与水纹效果', en: 'Multiple fluid presets and ripple effects' },
      { zh: '中英双语界面', en: 'Bilingual interface (CN/EN)' },
      { zh: '移动端完整支持', en: 'Full mobile support' },
    ],
    pricing: [
      {
        id: 'free',
        name: { zh: 'Free', en: 'Free' },
        price: 0,
        features: [
          { zh: '完整功能', en: 'Full features' },
          { zh: '浏览器直接运行', en: 'Runs in your browser' },
          { zh: '社区支持', en: 'Community support' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/floatlight',
    category: 'utility',
    icon: '🌊',
    logo: '/products/webgl-fluid-sim/logo.webp',
    gradient: 'from-sky-500 to-indigo-500',
    platforms: ['Web', 'WebGL', 'Mobile'],
    media: {
      cover: '/products/webgl-fluid-sim/showcase.webp',
      demo: '/products/webgl-fluid-sim/walkthrough-20261227.mp4',
      mobileSources: [
        { src: '/products/webgl-fluid-sim/walkthrough-20261227-mobile-hevc.mp4', type: 'video/mp4; codecs="hvc1.1.6.L93.90"' },
        { src: '/products/webgl-fluid-sim/walkthrough-20261227-mobile.mp4', type: 'video/mp4; codecs="avc1.640028"' },
      ],
      demoWebm: '/products/webgl-fluid-sim/walkthrough-20261227.webm',
      demoPoster: '/products/webgl-fluid-sim/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/webgl-fluid-sim/screenshot-1-v2.webp', alt: { zh: 'Floatlight 启动溅射 — 指针划过的第一片流体', en: 'Floatlight startup splash — the first fluid trail' } },
        { src: '/products/webgl-fluid-sim/screenshot-2-v2.webp', alt: { zh: 'Floatlight 水纹模式 — 实时求解的涟漪', en: 'Floatlight ripple mode — real-time solved ripples' } },
        { src: '/products/webgl-fluid-sim/screenshot-3-v2.webp', alt: { zh: 'Floatlight 涡旋爆发 — 卷起的染料涡流', en: 'Floatlight vortex burst — rolling dye vortices' } },
        { src: '/products/webgl-fluid-sim/screenshot-4-v2.webp', alt: { zh: 'Floatlight 手势控制 — 五个指尖同时拖动流体', en: 'Floatlight gesture control — five fingertips stirring' } },
      ],
    },
  },
  {
    id: 'claude-phone-control',
    name: { zh: 'Claude Phone Control', en: 'Claude Phone Control' },
    tagline: { zh: '用手机查看自己电脑上的 Claude Code 会话', en: 'Check your Claude Code session from your phone' },
    description: {
      zh: '在自己的 Mac 或 Windows 电脑启动服务，用手机浏览器接入正在运行的会话。需要先配置 AoE 和 Tailscale。只在自己的设备间使用，用完及时停止服务。',
      en: 'Start the service on your Mac or Windows PC and open a running session in your phone browser. Set up AoE and Tailscale first. Use only your own devices and stop the service when finished.',
    },
    features: [
      { zh: '在电脑上查看服务启动和依赖检查结果', en: 'Check service startup and dependencies on the host' },
      { zh: '按平台选择 macOS 或 Windows 脚本', en: 'Choose the macOS or Windows script' },
      { zh: '用手机浏览器打开电脑提供的入口', en: 'Open the host-provided link in your mobile browser' },
      { zh: '完成身份验证后查看指定会话', en: 'Authenticate before opening your session' },
      { zh: '在小屏幕上查看终端输出并输入指令', en: 'Read output and type commands on a smaller screen' },
      { zh: '在电脑端检查状态并停止服务', en: 'Check status and stop access from the host' },
    ],
    pricing: [
      {
        id: 'free',
        name: { zh: 'Free', en: 'Free' },
        price: 0,
        features: [
          { zh: '完整功能', en: 'Full features' },
          { zh: '开源', en: 'Open source' },
          { zh: '社区支持', en: 'Community support' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/claude-phone-control',
    license: 'mit',
    category: 'developer',
    icon: '📲',
    logo: '/products/claude-phone-control/logo.webp',
    gradient: 'from-emerald-500 to-teal-500',
    platforms: ['macOS', 'Windows', 'Mobile'],
    media: {
      cover: '/products/claude-phone-control/showcase.webp',
      demo: '/products/claude-phone-control/walkthrough-20261227.mp4',
      demoWebm: '/products/claude-phone-control/walkthrough-20261227.webm',
      demoPoster: '/products/claude-phone-control/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/claude-phone-control/scene-setup.webp', alt: { zh: '操作示意，先在电脑端检查环境', en: 'Illustration of the setup check on the host' } },
        { src: '/products/claude-phone-control/scene-phone.webp', alt: { zh: '操作示意，在自己的手机上配对', en: 'Illustration of pairing your own phone' } },
        { src: '/products/claude-phone-control/scene-end.webp', alt: { zh: '操作示意，用完后在电脑上停止服务', en: 'Illustration of stopping the service on the host' } },
      ],
    },
  },
  {
    id: 'cursor-source-analyzer',
    name: { zh: 'Cursor Source Analyzer', en: 'Cursor Source Analyzer' },
    tagline: { zh: '沿着架构图，读懂编辑器如何组织代码上下文', en: 'Trace code context through an interactive architecture map' },
    description: {
      zh: '从编辑器入口开始，沿着关系图查看索引、上下文和模型之间的联系。适合边读边查的学习场景，具体实现以各版本提供的公开资料为准。',
      en: 'Explore how the editor, index, context and model fit together. Use search and diagrams side by side. The analysis reflects the public material available for each version.',
    },
    features: [
      { zh: '9 大分析维度覆盖 Cursor 核心架构', en: "9 analysis dimensions covering Cursor's core architecture" },
      { zh: 'ReactFlow 交互式架构图（dagre 自动布局）', en: 'ReactFlow interactive architecture diagram (dagre auto-layout)' },
      { zh: '全局搜索 Cmd+K，跨页面加权评分', en: 'Global search Cmd+K with cross-page weighted scoring' },
      { zh: '深色/浅色主题切换', en: 'Dark/light theme toggle' },
      { zh: 'Cursor vs Claude Code vs Copilot 对比', en: 'Cursor vs Claude Code vs Copilot comparison' },
      { zh: '所有数据标注来源与置信度', en: 'All data annotated with sources and confidence' },
    ],
    pricing: [
      {
        id: 'free',
        name: { zh: 'Free', en: 'Free' },
        price: 0,
        features: [
          { zh: '完整功能', en: 'Full features' },
          { zh: '开源', en: 'Open source' },
          { zh: '社区支持', en: 'Community support' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/cursor-source-analyzer',
    license: 'mit',
    category: 'developer',
    icon: '🔬',
    logo: '/products/cursor-source-analyzer/logo.webp',
    gradient: 'from-amber-500 to-orange-500',
    platforms: ['Web', 'React', 'TypeScript'],
    media: {
      cover: '/products/cursor-source-analyzer/showcase.webp',
      demo: '/products/cursor-source-analyzer/walkthrough-20261227.mp4',
      demoWebm: '/products/cursor-source-analyzer/walkthrough-20261227.webm',
      demoPoster: '/products/cursor-source-analyzer/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/cursor-source-analyzer/screenshot-1-v2.webp', alt: { zh: 'Cursor Source Analyzer 主界面 — 一个编辑器拆成四层', en: 'Cursor Source Analyzer main view — an editor split into four layers' } },
        { src: '/products/cursor-source-analyzer/screenshot-2-v2.webp', alt: { zh: 'Cursor Source Analyzer 四层架构图 — VS Code 基座、AI 集成层、索引检索层、Agent 编排层', en: 'Cursor Source Analyzer four-layer map — VS Code core, AI layer, index layer, agent orchestration' } },
      ],
    },
  },
  {
    id: 'duocast',
    name: { zh: 'DuoCast', en: 'DuoCast' },
    tagline: { zh: '一段声音，分别调好每个输出设备', en: 'One audio source, separate controls for each output' },
    description: {
      zh: '将系统声音或本地音频分发到最多 3 路输出，每路独立调节音量、延迟与 10 段 EQ。提供 Apple Silicon Mac 版和 Windows 10/11 x64 便携版。不保证两副蓝牙耳机同时播放。',
      en: 'Route system audio or a local file to up to three outputs, with independent volume, delay and 10-band EQ for each. Available for Apple Silicon Mac and as a portable Windows 10/11 x64 build. Simultaneous playback on two Bluetooth headsets is not guaranteed.',
    },
    features: [
      { zh: '最多 3 路音频输出，每路独立控制', en: 'Up to three audio outputs with independent controls' },
      { zh: '每路独立音量、延迟补偿与 10 段 EQ', en: 'Independent volume, delay compensation and 10-band EQ per output' },
      { zh: '采集系统声音或本地音频文件，无需安装虚拟声卡', en: 'Capture system audio or play a local file without a virtual audio driver' },
      { zh: 'macOS 支持按 App 选择系统声音采集范围', en: 'Choose which apps to capture system audio from on macOS' },
      { zh: '设备热插拔：接入新设备，断开时仅停止对应输出', en: 'Hot-plug devices; disconnecting one stops only its output' },
      { zh: '按设备记住音量、延迟和 EQ 设置', en: 'Remember volume, delay and EQ settings for each device' },
    ],
    pricing: [
      {
        id: 'free',
        name: { zh: '免费', en: 'Free' },
        price: 0,
        features: [
          { zh: 'macOS 与 Windows 版下载', en: 'macOS and Windows downloads' },
          { zh: '最多 3 路输出与独立参数调节', en: 'Up to three outputs with independent settings' },
          { zh: 'macOS 按 App 采集与设备参数记忆', en: 'Per-app audio capture on macOS and saved device settings' },
        ],
      },
    ],
    github: 'https://github.com/Meteorkid/duocast',
    quickstart: {
      download: '/api/download/duocast?file=macos-arm64',
      note: {
        zh: '适用于 macOS 14.2+、Apple Silicon。安装包采用 ad-hoc 签名，未经 Apple 公证；采集系统声音需授予「录屏与系统录音」权限。',
        en: 'Requires macOS 14.2+ on Apple Silicon. The app is ad-hoc signed and not notarized by Apple; capturing system audio requires Screen & System Audio Recording permission.',
      },
    },
    downloads: [
      {
        id: 'macos-arm64',
        label: { zh: 'macOS 安装包（Apple 芯片）', en: 'macOS app (Apple Silicon)' },
        icon: 'zip',
        r2Key: 'releases/duocast/0.1.1/DuoCast-0.1.1-macOS-arm64.zip',
        version: '0.1.1',
        sha256: '92efeae754d2da37459047d936bcca9855c9a5ec9b3fc74d19b4b3c9755eae28',
        note: { zh: 'macOS 14.2 及以上；ad-hoc 签名，未经 Apple 公证', en: 'macOS 14.2 or later; ad-hoc signed, not notarized by Apple' },
      },
      {
        id: 'windows-x64',
        label: { zh: 'Windows x64 便携版', en: 'Windows x64 portable' },
        icon: 'zip',
        url: 'https://github.com/Meteorkid/duocast/releases/download/v0.1.18-windows/DuoCast-v0.1.18-win-x64-portable.zip',
        version: '0.1.18',
        sha256: 'e2adcb1ec1e31b102251f2a8670c23ddc2173409d90236e12e24b455ccc611d9',
        note: {
          zh: 'Windows 10/11 x64，解压后运行 DuoCast.exe。内置 .NET 运行时，未签名。',
          en: 'Windows 10/11 x64. Extract and run DuoCast.exe. Bundles the .NET runtime and is unsigned.',
        },
      },
    ],
    category: 'utility',
    icon: '🎧',
    logo: '/products/duocast/logo.webp',
    gradient: 'from-cyan-500 to-blue-500',
    platforms: ['macOS 14.2+', 'Apple Silicon', 'Windows'],
    macBundleName: 'DuoCast.app',
    media: {
      cover: '/products/duocast/showcase.webp',
      demo: '/products/duocast/walkthrough-20261227.mp4',
      demoWebm: '/products/duocast/walkthrough-20261227.webm',
      demoPoster: '/products/duocast/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/duocast/screenshot-1-v2.webp', alt: { zh: 'DuoCast 分路输出 — 同一首歌送到三副耳机', en: 'DuoCast split output — one song to three pairs of headphones' } },
        { src: '/products/duocast/screenshot-2-v2.webp', alt: { zh: 'DuoCast 通道控制 — 每路独立音量、延迟与 EQ', en: 'DuoCast channel controls — per-route volume, delay and EQ' } },
        { src: '/products/duocast/screenshot-3-v2.webp', alt: { zh: 'DuoCast 延迟补偿 — 把有线那几路拖到与蓝牙对齐', en: 'DuoCast delay compensation — align wired routes with Bluetooth' } },
        { src: '/products/duocast/screenshot-4-v2.webp', alt: { zh: 'DuoCast 热插拔 — 拔掉一副只断那一路', en: 'DuoCast hot-swap — unplug one route, the rest keep playing' } },
        { src: '/products/duocast/windows-main.webp', alt: { zh: 'Windows 双路输出的音量与延迟设置', en: 'Volume and delay for two outputs on Windows' } },
        { src: '/products/duocast/windows-equalizer.webp', alt: { zh: 'Windows 单独调整一路输出的十段均衡器', en: 'Ten-band equalizer for a single Windows output' } },
      ],
    },
  },
  {
    id: 'maclike',
    name: { zh: 'MacLike', en: 'MacLike' },
    tagline: { zh: '给 Windows 换一套桌面布局，保留回退的余地', en: 'Restyle your Windows desktop with a way back' },
    description: {
      zh: '用一份主题配置管理 Windows 上的 macOS 风格组件。支持冲突检查、系统体检、快照回滚和主题包交换，提供图形界面与命令行。',
      en: 'Manage macOS-style Windows components with a single theme configuration. Check conflicts, assess system health, roll back snapshots, and share theme packs from the desktop app or CLI.',
    },
    features: [
      { zh: '统一配置 11 个第三方组件', en: 'Manage settings for 11 third-party components' },
      { zh: '组件冲突检查与快照回滚', en: 'Component conflict checks and snapshot rollback' },
      { zh: '主题包导入导出', en: 'Theme pack import and export' },
    ],
    pricing: [{ id: 'free', name: { zh: '免费', en: 'Free' }, price: 0, features: [] }],
    github: 'https://github.com/Meteorkid/MacLike',
    license: 'mit',
    downloads: [{
      id: 'windows-x64',
      label: { zh: 'Windows x64 运行包', en: 'Windows x64 build' },
      icon: 'zip',
      url: 'https://github.com/Meteorkid/MacLike/releases/download/v1.20.0/MacLike-Core-v1.20.0.zip',
      version: '1.20.0',
      sha256: 'e1a5d1d8e29c578123a07425e430aef7530e167a3ff9fd57bac4b49ad53265a1',
      note: { zh: 'Windows 10/11 x64，需 .NET 9 Desktop Runtime。未签名。', en: 'Windows 10/11 x64. Requires .NET 9 Desktop Runtime. Unsigned.' },
    }],
    category: 'utility',
    icon: '🪟',
    logo: '/products/maclike/logo.webp',
    gradient: 'from-blue-500 to-cyan-500',
    platforms: ['Windows'],
    media: {
      cover: '/products/maclike/showcase.webp',
      demo: '/products/maclike/walkthrough-20261227.mp4',
      demoWebm: '/products/maclike/walkthrough-20261227.webm',
      demoPoster: '/products/maclike/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/maclike/screenshot-1-v3.webp', alt: { zh: '主题设置：调整强调色', en: 'Theme settings: changing the accent color' } },
        { src: '/products/maclike/screenshot-2-v3.webp', alt: { zh: '组件页：查看 AltSnap 的运行状态', en: 'Components: checking whether AltSnap is running' } },
        { src: '/products/maclike/screenshot-3-v3.webp', alt: { zh: '体检结果与待处理建议', en: 'Health check results and suggested actions' } },
        { src: '/products/maclike/screenshot-4-v3.webp', alt: { zh: '保存和恢复主题快照', en: 'Saving and restoring theme snapshots' } },
      ],
    },
  },
  {
    id: 'selection-translator',
    name: { zh: 'SelectWrite', en: 'SelectWrite' },
    tagline: { zh: '划词翻译、截图识别，把生词留在手边', en: 'Translate a selection, capture text and save new words' },
    description: {
      zh: '在 Mac 上选中文字，按语境翻译、精读或改写；写代码时输入一句需求并选择项目目录，就能在本机整理出可交给 Codex 的任务稿。本机规则生成不需要模型或 API Key，也支持 Ollama、DeepSeek、OpenAI 等兼容服务。',
      en: 'Select text on your Mac to translate, read closely, or rewrite with context. When coding, describe a task and pick a project folder; SelectWrite builds a Codex-ready brief locally. Local drafting needs no model or API key, with optional Ollama, DeepSeek, OpenAI, and compatible services.',
    },
    features: [
      { zh: '划词操作栏：翻译、精读、改写、编程与自定义动作', en: 'Selection actions for translation, close reading, rewriting, coding, and custom prompts' },
      { zh: '本机生成 Codex 任务稿，候选文件与验收条件可逐项核对', en: 'Locally drafted Codex briefs with candidate files and acceptance criteria to review' },
      { zh: '悬停取词、截图 OCR、历史与生词本，支持原生与液态玻璃外观', en: 'Hover lookup, screenshot OCR, history, vocabulary, and native or Liquid Glass themes' },
    ],
    pricing: [{ id: 'free', name: { zh: '免费', en: 'Free' }, price: 0, features: [] }],
    github: 'https://github.com/Meteorkid/SelectWrite',
    license: 'apache-2.0',
    downloads: [{
      id: 'macos-arm64',
      label: { zh: 'macOS 安装包（Apple 芯片）', en: 'macOS app (Apple Silicon)' },
      icon: 'zip',
      url: 'https://github.com/Meteorkid/SelectWrite/releases/download/v1.0.2/SelectWrite-1.0.2.zip',
      version: '1.0.2',
      sha256: '213fa6036e813dbdb523c76c04bfc2d075e2c4dd1c833f3a1784d1d253ff8d9d',
      note: { zh: 'macOS 14 及以上；本地 ad hoc 签名，未经 Apple 公证。首次打开被拦截时，请在「系统设置 → 隐私与安全性」选择「仍要打开」。', en: 'macOS 14 or later; locally ad-hoc signed and not notarized. If macOS blocks the first launch, choose Open Anyway in System Settings → Privacy & Security.' },
    }],
    category: 'utility',
    icon: '✍️',
    logo: '/products/selection-translator/logo.webp',
    gradient: 'from-blue-600 to-cyan-400',
    platforms: ['macOS 14+', 'Apple Silicon'],
    media: {
      cover: '/products/selection-translator/showcase.webp',
      demo: '/products/selection-translator/walkthrough-20261227.mp4',
      demoWebm: '/products/selection-translator/walkthrough-20261227.webm',
      demoPoster: '/products/selection-translator/walkthrough-20261227.webp',
      screenshots: [
        { src: '/products/selection-translator/cover-selectwrite-2bea1ba6.webp', alt: { zh: '选中 river bank，浮窗按语境显示「河岸」', en: 'Selecting river bank shows its meaning in context in the translation panel' } },
        { src: '/products/selection-translator/screenshot-2-v3.webp', alt: { zh: '截图 OCR：原始英文表格与识别结果', en: 'Screenshot OCR: the original English table and its recognized text' } },
        { src: '/products/selection-translator/screenshot-3-v3.webp', alt: { zh: '生词本里已收藏的 river bank 与释义「河岸」', en: 'Saved river bank entry and its meaning in the vocabulary list' } },
        { src: '/products/selection-translator/screenshot-4-native-v3.webp', alt: { zh: '原生主题的翻译浮窗', en: 'Translation panel in the native theme' } },
        { src: '/products/selection-translator/screenshot-4-liquid-v3.webp', alt: { zh: '液态玻璃主题的翻译浮窗', en: 'Translation panel in the Liquid Glass theme' } },
      ],
    },
  },
  ...openProjects,
];


/** 按 locale 把单个产品拍平成单语对象，供客户端组件直接消费 */
export function localizeProduct(product: Product, locale: Locale): LocalizedProduct {
  return {
    id: product.id,
    name: product.name[locale],
    tagline: product.tagline[locale],
    description: product.description[locale],
    features: product.features.map((f) => f[locale]),
    keywords: product.keywords?.[locale] ?? [],
    pricing: product.pricing.map((p) => ({
      id: p.id,
      name: p.name[locale],
      price: p.price,
      originalPrice: p.originalPrice,
      period: p.period,
      features: p.features.map((f) => f[locale]),
    })),
    github: product.github,
    sourcePreview: product.sourcePreview
      ? { url: product.sourcePreview.url, label: product.sourcePreview.label[locale] }
      : undefined,
    license: product.license,
    demo: product.demo,
    experienceUrl: product.experienceUrl,
    appUrl: product.appUrl,
    status: product.status,
    quickstart: product.quickstart
      ? {
          command: product.quickstart.command,
          download: product.quickstart.download,
          note: product.quickstart.note ? product.quickstart.note[locale] : undefined,
        }
      : undefined,
    downloads: product.downloads?.map((d) => ({
      id: d.id,
      label: d.label[locale],
      icon: d.icon,
      note: d.note ? d.note[locale] : undefined,
      url: d.url,
      r2Key: d.r2Key,
      gated: d.gated,
      version: d.version,
      sha256: d.sha256,
    })),
    category: product.category,
    icon: product.icon,
    logo: product.logo,
    gradient: product.gradient,
    platforms: product.platforms,
    macBundleName: product.macBundleName,
    media: product.media
      ? {
          cover: product.media.cover,
          demo: product.media.demo,
          demoWebm: product.media.demoWebm,
          mobileSources: product.media.mobileSources,
          demoPoster: product.media.demoPoster,
          screenshots: product.media.screenshots.map((s) => ({ src: s.src, alt: s.alt[locale] })),
        }
      : undefined,
  };
}

/** 按 locale 拍平所有产品 */
export function localizeProducts(locale: Locale): LocalizedProduct[] {
  return products.map((p) => localizeProduct(p, locale));
}
