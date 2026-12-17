import type { LocalizedText } from './blog-sections';

/**
 * 全站限免的静态文案与参与产品。是否开启以数据库 site_settings 为准，
 * 见 src/lib/free-license.ts；这里不再写死截止日期。
 */
export const FREE_LICENSE_OFFER = {
  endsAt: null as string | null,
  productIds: ['xisland', 'xnook'] as const,
};

export const offerDeadlineLabel: LocalizedText = { zh: '', en: '' };
export const freeLicenseClaimLabel: LocalizedText = {
  zh: '全站限免中：免费领取永久激活码',
  en: 'Site-wide free: claim a lifetime activation code',
};
export const freeLicenseBadgeLabel: LocalizedText = { zh: '全站限免', en: 'Site-wide free' };
export const freeLicenseBannerTitle: LocalizedText = {
  zh: '全站限免开启：免费领取永久激活码，无需付款。',
  en: 'Site-wide free licensing is on: claim a lifetime activation code — no payment needed.',
};
export const freeLicenseTrialHint: LocalizedText = {
  zh: '登录即可领取这款软件的永久激活码。',
  en: 'Sign in to claim a free lifetime code for this app.',
};
