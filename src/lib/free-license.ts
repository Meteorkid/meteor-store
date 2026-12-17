import { eq, sql } from 'drizzle-orm';
import { db } from './db';
import { adminAuditLogs, announcements, siteSettings } from './db/schema';

export const SITE_FREE_LICENSE_KEY = 'site_free_license';

export interface SiteFreeLicenseState {
  enabled: boolean;
  changedAt: string | null;
  changedBy: string | null;
}

const DEFAULT_STATE: SiteFreeLicenseState = { enabled: false, changedAt: null, changedBy: null };

function parseState(value: Record<string, unknown> | undefined, updatedAt?: string, updatedBy?: string | null): SiteFreeLicenseState {
  return {
    enabled: value?.enabled === true,
    changedAt: typeof value?.changedAt === 'string' ? value.changedAt : updatedAt ?? null,
    changedBy: typeof value?.changedBy === 'string' ? value.changedBy : updatedBy ?? null,
  };
}

/** 读取全站限免状态。表未迁移/DB 不可用时 fail-closed，避免误开免费领取。 */
export async function getSiteFreeLicenseState(): Promise<SiteFreeLicenseState> {
  try {
    const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, SITE_FREE_LICENSE_KEY)).limit(1);
    return row ? parseState(row.value, row.updatedAt, row.updatedBy) : DEFAULT_STATE;
  } catch (error) {
    console.error('site free license state read failed:', error);
    return DEFAULT_STATE;
  }
}

export async function isSiteFreeLicenseEnabled(): Promise<boolean> {
  return (await getSiteFreeLicenseState()).enabled;
}

function announcementText(enabled: boolean) {
  return enabled ? {
    titleZh: '全站限免开启',
    titleEn: 'Site-wide free licenses are now available',
    bodyZh: '全站限免已开启：XIsland、XNook 与 Mac 桌面效率包可免费领取永久激活码，激活码直接在对应软件内激活。实验室与开源产品本来免费；SelectWrite 为 Apache-2.0 免费开源附赠。结束时间以公告与页面状态为准，已领取的权益不会回收。',
    bodyEn: 'Site-wide free licensing is on: claim lifetime activation codes for XIsland, XNook, and the Mac Desktop Bundle, then activate directly in each app. Lab and open-source products were already free; SelectWrite is included free under Apache-2.0. The end time follows announcements and page status, and claimed licenses will not be revoked.',
  } : {
    titleZh: '全站限免结束',
    titleEn: 'Site-wide free licenses have ended',
    bodyZh: '全站限免已结束，XIsland、XNook 与 Mac 桌面效率包恢复付费价格。限免期间已领取的永久激活码继续有效，不会回收；实验室与开源产品仍按原说明免费。',
    bodyEn: 'Site-wide free licensing has ended and paid pricing for XIsland, XNook, and the Mac Desktop Bundle has resumed. Lifetime codes claimed during the promotion remain valid and will not be revoked. Lab and open-source products remain free as described.',
  };
}

/**
 * 原子切换限免状态、公告与审计。状态未变化时不重复公告。
 * 任一步失败整笔事务回滚，避免“公告已发但限免没开”。
 */
export async function setSiteFreeLicenseEnabled(input: {
  enabled: boolean;
  adminId: string;
  adminEmail: string;
  ip?: string;
}): Promise<{ state: SiteFreeLicenseState; changed: boolean; announcementId: string | null }> {
  return db.transaction(async (tx) => {
    await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtextextended(${SITE_FREE_LICENSE_KEY}, 0))`);
    const [row] = await tx.select().from(siteSettings).where(eq(siteSettings.key, SITE_FREE_LICENSE_KEY)).limit(1);
    const current = row ? parseState(row.value, row.updatedAt, row.updatedBy) : DEFAULT_STATE;
    if (current.enabled === input.enabled) return { state: current, changed: false, announcementId: null };

    const now = new Date().toISOString();
    const state: SiteFreeLicenseState = { enabled: input.enabled, changedAt: now, changedBy: input.adminEmail };
    await tx.insert(siteSettings).values({
      key: SITE_FREE_LICENSE_KEY,
      value: { ...state },
      updatedBy: input.adminEmail,
      updatedAt: now,
    }).onConflictDoUpdate({
      target: siteSettings.key,
      set: { value: { ...state }, updatedBy: input.adminEmail, updatedAt: now },
    });

    const announcementId = crypto.randomUUID();
    await tx.insert(announcements).values({
      id: announcementId,
      sourceKey: `site-free-license:${input.enabled ? 'on' : 'off'}:${now}:${announcementId}`,
      ...announcementText(input.enabled),
      published: true,
      publishedAt: now,
      createdAt: now,
      updatedAt: now,
    });
    await tx.insert(adminAuditLogs).values({
      id: crypto.randomUUID(),
      adminId: input.adminId,
      adminEmail: input.adminEmail,
      action: input.enabled ? 'commerce.free-license.enable' : 'commerce.free-license.disable',
      targetType: 'site_setting',
      targetId: SITE_FREE_LICENSE_KEY,
      detail: JSON.stringify({ enabled: input.enabled, announcementId }),
      ip: input.ip ?? null,
      createdAt: now,
    });
    return { state, changed: true, announcementId };
  });
}
