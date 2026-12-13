import type { LocalizedText } from './blog-sections';

/**
 * 免费领取永久授权活动 —— 全站唯一配置源。
 *
 * **截止日期只改这一处**：把 `endsAt` 填成 'YYYY-MM-DD' 后，
 * 卡片、产品页、定价对比表等所有引用本文件的文案会自动带上截止日期；
 * 为 null 时文案只说「当前免费领取」，不制造没有依据的紧迫感
 * （此前全站写「限时」却没有任何截止日期，用户无从核实）。
 *
 * 活动结束时除了改这里，还要同步处理发放逻辑：
 * `src/lib/software-licenses/` 的开关与 products.ts 里对应档位的 price。
 */
export const FREE_LICENSE_OFFER = {
  /** 活动截止日期（YYYY-MM-DD，含当天）；null = 尚未设定，不宣称限时 */
  endsAt: '2026-12-31' as string | null,
  /** 参与活动的产品 id，与 software-licenses 的 SOFTWARE_PRODUCT_IDS 保持一致 */
  productIds: ['xisland', 'xnook'] as const,
};

function deadlineZh(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y} 年 ${m} 月 ${d} 日`;
}

function withDeadline(zh: string, en: string): LocalizedText {
  if (!FREE_LICENSE_OFFER.endsAt) return { zh, en };
  return {
    zh: `${zh}（至 ${deadlineZh(FREE_LICENSE_OFFER.endsAt)}）`,
    en: `${en} (until ${FREE_LICENSE_OFFER.endsAt})`,
  };
}

/** 活动截止日期的展示文案，Pass 折扣期限默认跟随同一日期 */
export const offerDeadlineLabel: LocalizedText = FREE_LICENSE_OFFER.endsAt
  ? { zh: deadlineZh(FREE_LICENSE_OFFER.endsAt), en: FREE_LICENSE_OFFER.endsAt }
  : { zh: '', en: '' };

/** 卡片/列表上的领取标签，如「当前免费领取永久授权」 */
export const freeLicenseClaimLabel: LocalizedText = FREE_LICENSE_OFFER.endsAt
  ? {
      zh: `${deadlineZh(FREE_LICENSE_OFFER.endsAt)}前免费领取永久授权`,
      en: `Free lifetime license until ${FREE_LICENSE_OFFER.endsAt}`,
    }
  : { zh: '当前免费领取永久授权', en: 'Free lifetime license — currently available' };

/** 定价卡上的小徽标 */
export const freeLicenseBadgeLabel: LocalizedText = withDeadline('限时免费', 'Limited-time free');

/** 产品页横幅标题 */
export const freeLicenseBannerTitle: LocalizedText = withDeadline(
  '限时免费：领取永久激活码，无需付款。',
  'Limited-time free: claim a lifetime activation code — no payment needed.',
);

/** 试用提示里提及活动的那半句 */
export const freeLicenseTrialHint: LocalizedText = withDeadline(
  '登录即可领取这款软件的永久激活码。',
  'Sign in to claim a free lifetime code for this app.',
);
