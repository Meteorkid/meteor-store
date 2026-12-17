import type { LocalizedText } from './blog-sections';

/** Mac 桌面效率包：XIsland + XNook 付费授权，SelectWrite 为 Apache-2.0 免费附赠。 */
export const MAC_DESKTOP_BUNDLE_ID = 'mac-desktop-bundle';
export const MAC_DESKTOP_BUNDLE_NAME: LocalizedText = {
  zh: 'Mac 桌面效率包',
  en: 'Mac Desktop Bundle',
};
export const MAC_DESKTOP_BUNDLE_PRODUCT_IDS = ['xisland', 'xnook'] as const;

export type MacDesktopBundlePlanId = 'annual' | 'lifetime';
export interface MacDesktopBundlePlan {
  id: MacDesktopBundlePlanId;
  name: LocalizedText;
  price: number;
  period: '年' | '买断';
  durationMonths: number | null;
  features: LocalizedText[];
  popular?: boolean;
}

export const macDesktopBundlePlans: MacDesktopBundlePlan[] = [
  {
    id: 'annual',
    name: { zh: '年付', en: 'Annual' },
    price: 9.9,
    period: '年',
    durationMonths: 12,
    features: [
      { zh: 'XIsland + XNook 一年激活授权，每款最多 3 台设备', en: 'One year of XIsland + XNook activation, up to 3 devices each' },
      { zh: 'SelectWrite 免费开源附赠（Apache-2.0）', en: 'SelectWrite included free and open source (Apache-2.0)' },
      { zh: '含安装配置、更新与售后答疑', en: 'Setup help, updates, and support included' },
    ],
  },
  {
    id: 'lifetime',
    name: { zh: '买断', en: 'Lifetime' },
    price: 16.9,
    period: '买断',
    durationMonths: null,
    popular: true,
    features: [
      { zh: 'XIsland + XNook 永久激活授权，每款最多 3 台设备', en: 'Lifetime XIsland + XNook activation, up to 3 devices each' },
      { zh: 'SelectWrite 免费开源附赠（Apache-2.0）', en: 'SelectWrite included free and open source (Apache-2.0)' },
      { zh: '含安装配置、更新与售后答疑', en: 'Setup help, updates, and support included' },
    ],
  },
];

export function findMacDesktopBundlePlan(key: string | null | undefined) {
  if (!key) return undefined;
  const needle = key.trim().toLowerCase();
  return macDesktopBundlePlans.find((plan) => plan.id === needle || plan.name.zh === key || plan.name.en.toLowerCase() === needle);
}
