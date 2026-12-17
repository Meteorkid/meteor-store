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
export type SoftwareLicenseKind = 'monthly' | 'annual' | 'lifetime';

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
  kind: SoftwareLicenseKind | 'trial';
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
