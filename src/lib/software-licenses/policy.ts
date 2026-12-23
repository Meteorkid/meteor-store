import { getPassCoverage } from '@/data/pass';
import { SoftwareLicenseError, type SoftwareLicenseKind, type SoftwareProductId } from './types';

export interface SoftwareGrant { id: string; kind: SoftwareLicenseKind; grantedAt: string }
export interface SoftwareCoverage { kind: SoftwareLicenseKind; expiresAt: string | null }

const TRIAL_DURATION_DAYS: Partial<Record<SoftwareLicenseKind, number>> = {
  trial_7d: 7,
  trial_14d: 14,
};

function isTrialKind(kind: SoftwareLicenseKind): boolean {
  return kind === 'trial_7d' || kind === 'trial_14d';
}

function resolveGrantExpiry(kind: SoftwareLicenseKind, base: string | null): { kind: 'lifetime' } | { kind: 'until'; expiresAt: string } | { kind: 'unknown' } {
  const days = TRIAL_DURATION_DAYS[kind];
  if (days !== undefined) {
    if (!base) return { kind: 'unknown' };
    const start = new Date(base);
    if (Number.isNaN(start.getTime())) return { kind: 'unknown' };
    return { kind: 'until', expiresAt: new Date(start.getTime() + days * 86_400_000).toISOString() };
  }
  return getPassCoverage(kind, base);
}

/** 从有效来源重算，撤销/退款后不会留下先前物化出来的额外期限。 */
export function calculateSoftwareCoverage(grants: SoftwareGrant[]): SoftwareCoverage | null {
  const unique = [...new Map(grants.map((grant) => [grant.id, grant])).values()];
  if (unique.length === 0) return null;

  const sorted = [...unique].sort((a, b) => (a.grantedAt < b.grantedAt ? -1 : a.grantedAt > b.grantedAt ? 1 : 0));
  let expiresAt: string | null = null;
  let lifetime = false;
  let currentKind: SoftwareLicenseKind | null = null;

  for (const grant of sorted) {
    if (lifetime) continue;
    const overlapsActive = expiresAt !== null && grant.grantedAt < expiresAt;
    const base = overlapsActive ? expiresAt : grant.grantedAt;
    const coverage = resolveGrantExpiry(grant.kind, base);

    if (coverage.kind === 'lifetime') {
      lifetime = true;
      expiresAt = null;
      currentKind = 'lifetime';
    } else if (coverage.kind === 'until') {
      expiresAt = coverage.expiresAt;
      // 有效付费授权叠加限时体验奖励时不把展示档位降级成体验档；过期后重新领取则按新档位计算。
      if (!overlapsActive || !isTrialKind(grant.kind) || currentKind === null || isTrialKind(currentKind)) {
        currentKind = grant.kind;
      }
    }
  }

  if (!lifetime && expiresAt === null) return null;
  return { kind: lifetime ? 'lifetime' : (currentKind ?? 'monthly'), expiresAt };
}

export function requireActiveCoverage(coverage: SoftwareCoverage | null, now: Date): SoftwareCoverage {
  if (!coverage) throw new SoftwareLicenseError('revoked', '授权已撤销或不可用', 403);
  if (coverage.expiresAt !== null && new Date(coverage.expiresAt).getTime() <= now.getTime()) {
    throw new SoftwareLicenseError('expired', '授权已到期，请续费后重试', 403);
  }
  return coverage;
}

const SOFTWARE_PRODUCT_NAMES: Record<SoftwareProductId, string> = {
  omnicrawl: 'OmniCrawl', 'ex-memory': 'Ex-Memory', 'skeleton-anatomy': 'Skeleton Anatomy',
  'ui-design-system': 'UI Design System', statux: 'Statux', xisland: 'XIsland', tollow: 'Tollow',
  xnook: 'XNook', 'chakra-visualizer': 'Chakra Visualizer', 'webgl-fluid-sim': 'Floatlight',
  'claude-phone-control': 'Claude Phone Control', 'cursor-source-analyzer': 'Cursor Source Analyzer',
  duocast: 'DuoCast', maclike: 'MacLike', 'selection-translator': 'SelectWrite',
};

export function softwareProductName(productId: SoftwareProductId): string {
  return SOFTWARE_PRODUCT_NAMES[productId];
}
