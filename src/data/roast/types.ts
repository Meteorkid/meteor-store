/**
 * 「锐评弹幕」的数据模型。
 *
 * 这些句子是**站方预置的吐槽样本**，不是真实用户留言：它们负责把用户心里那句
 * 「这里怪怪的」先说出来，降低开口成本。用户点开任意一条，可以补充自己的版本，
 * 提交后走 `/api/feedback` 进意见池。
 *
 * 三条硬约束（由 `src/data/__tests__/roast-danmaku.test.ts` 钉住）：
 * - 恰好 1000 条，id 与文案都不得重复；
 * - 每条都要能指到站内真实存在的页面、组件或视觉细节，禁止「很好很强大」式空话；
 * - 单条不超过 64 字。弹幕是飘过去的一句话，太长没人读完。
 *
 * 内容拆成 10 个文件是为了避免单文件过万行拖慢编辑器与 review；
 * 新增或替换时只动对应批次，别把编号重排——id 会进反馈正文，重排等于丢失上下文。
 */

export type RoastKind =
  | 'design'
  | 'copy'
  | 'feature'
  | 'perf'
  | 'a11y'
  | 'content'
  | 'mobile';

export type RoastArea =
  | 'nav'
  | 'hero'
  | 'home'
  | 'pricing'
  | 'product'
  | 'blog'
  | 'study'
  | 'daily'
  | 'account'
  | 'docs'
  | 'legal'
  | 'tv'
  | 'global';

export interface RoastLine {
  /** 稳定编号 r001–r1000，会随反馈正文一起提交 */
  id: string;
  kind: RoastKind;
  area: RoastArea;
  text: string;
}

/** 卡片上显示的分类标签，不参与检索 */
export const ROAST_KIND_LABEL: Record<RoastKind, { zh: string; en: string }> = {
  design: { zh: '视觉', en: 'Visual' },
  copy: { zh: '文案', en: 'Copy' },
  feature: { zh: '功能', en: 'Feature' },
  perf: { zh: '性能', en: 'Performance' },
  a11y: { zh: '无障碍', en: 'Accessibility' },
  content: { zh: '内容', en: 'Content' },
  mobile: { zh: '移动端', en: 'Mobile' },
};

/** 卡片上显示的位置标签 */
export const ROAST_AREA_LABEL: Record<RoastArea, { zh: string; en: string }> = {
  nav: { zh: '导航', en: 'Navigation' },
  hero: { zh: '首屏', en: 'Hero' },
  home: { zh: '首页', en: 'Home' },
  pricing: { zh: '定价', en: 'Pricing' },
  product: { zh: '产品页', en: 'Products' },
  blog: { zh: '博客', en: 'Blog' },
  study: { zh: '学习与申请', en: 'Study' },
  daily: { zh: '每日一新', en: 'Daily' },
  account: { zh: '账户', en: 'Account' },
  docs: { zh: '帮助与反馈', en: 'Docs' },
  legal: { zh: '法务页', en: 'Legal' },
  tv: { zh: '影视', en: 'TV' },
  global: { zh: '全站', en: 'Site-wide' },
};
