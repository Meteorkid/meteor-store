export const SOFTWARE_PRODUCT_IDS = [
  'omnicrawl', 'ex-memory', 'skeleton-anatomy', 'ui-design-system', 'statux',
  'xisland', 'tollow', 'xnook', 'chakra-visualizer', 'webgl-fluid-sim',
  'claude-phone-control', 'cursor-source-analyzer', 'duocast', 'maclike',
  'selection-translator',
] as const;
/** 付费主线：全站限免只覆盖这两款，实验室/开源产品本来免费。 */
export const PAID_SOFTWARE_PRODUCT_IDS = ['xisland', 'xnook'] as const;
export type SoftwareProductId = typeof SOFTWARE_PRODUCT_IDS[number];
export function isSoftwareProductId(value: string): value is SoftwareProductId {
  return (SOFTWARE_PRODUCT_IDS as readonly string[]).includes(value);
}
export const SOFTWARE_LICENSE_KINDS = ['trial_7d', 'trial_14d', 'monthly', 'annual', 'lifetime'] as const;
export type SoftwareLicenseKind = typeof SOFTWARE_LICENSE_KINDS[number];
/** MSL1 离线租约协议只识别这 4 种枚举，老版本桌面客户端不能收到内部体验档位名。 */
export type SoftwareLeaseKind = 'trial' | 'monthly' | 'annual' | 'lifetime';

export function toSoftwareLeaseKind(kind: SoftwareLicenseKind): Exclude<SoftwareLeaseKind, 'trial'> {
  return kind === 'trial_7d' || kind === 'trial_14d' ? 'monthly' : kind;
}

export function softwareLicenseKindLabel(kind: SoftwareLicenseKind, locale: string): string {
  const en = locale === 'en';
  const labels: Record<SoftwareLicenseKind, string> = en
    ? {
        trial_7d: '7-day trial activation code',
        trial_14d: '14-day trial activation code',
        monthly: '1-month activation code',
        annual: '1-year activation code',
        lifetime: 'Lifetime activation code',
      }
    : {
        trial_7d: '7 天体验激活码',
        trial_14d: '14 天体验激活码',
        monthly: '一个月激活码',
        annual: '一年激活码',
        lifetime: '永久激活码',
      };
  return labels[kind];
}

export interface SoftwareLicenseCodeView {
  id: string;
  sourceLicenseId: string;
  productId: SoftwareProductId;
  productName: string;
  code: string;
  kind: SoftwareLicenseKind;
  expiresAt: string | null;
  status: 'active' | 'revoked' | 'expired';
  createdAt: string;
}

export interface SoftwareLicenseDeviceView {
  id: string;
  productId: SoftwareProductId;
  productName: string;
  deviceName: string;
  status: 'active' | 'revoked';
  activatedAt: string;
  lastSeenAt: string;
  revokedAt: string | null;
}

export interface SoftwareLeasePayload {
  version: 1;
  productId: SoftwareProductId;
  deviceId: string;
  licenseId: string;
  kind: SoftwareLeaseKind;
  issuedAt: number;
  expiresAt: number;
  entitlementExpiresAt: number | null;
}

export interface SoftwareLeaseResponse { lease: string; deviceToken: string }

export class SoftwareLicenseError extends Error {
  constructor(public readonly code: string, message: string, public readonly status = 400) {
    super(message);
    this.name = 'SoftwareLicenseError';
  }
}
