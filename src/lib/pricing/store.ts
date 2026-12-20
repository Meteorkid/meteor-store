import { asc, and, desc, eq, gte, inArray, sql } from 'drizzle-orm';
import { db } from '@/lib/db';
import { adminAuditLogs, siteSettings } from '@/lib/db/schema';
import { SITE_FREE_LICENSE_KEY } from '@/lib/free-license';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import { activeAmount, isFreeProduct, type CnyPrices, type PriceDashboard, type PriceEntry, type PriceHistory, type PriceSlot, type PriceTerms, type UsdPrice } from './model';
import { canDeliverCreem } from './availability';
import { allowedLink, PRICE_SLOTS, PriceError, readEntry, readPublishedTerms, usdOffer } from './catalog';

const keys = PRICE_SLOTS.map(slot => slot.key);
const published = 'pricing.publish';

export async function readPrices() {
  const rows = await db.select().from(siteSettings)
    .where(inArray(siteSettings.key, [...keys, SITE_FREE_LICENSE_KEY])).limit(keys.length + 1);
  const byKey = new Map(rows.map(row => [row.key, row.value]));
  return {
    siteFree: byKey.get(SITE_FREE_LICENSE_KEY)?.enabled === true,
    entries: PRICE_SLOTS.map(slot => ({ ...slot, ...readEntry(slot, byKey.get(slot.key)) })),
  };
}

export function resolvePrices(book: Awaited<ReturnType<typeof readPrices>>, now = Date.now()) {
  const cny: CnyPrices = {};
  const usd: Record<string, UsdPrice> = {};
  const freeIds: string[] = [];
  for (const entry of book.entries) {
    const { key, currency, productId, terms } = entry;
    if (currency === 'USD') {
      usd[productId] = usdOffer(entry, entry, now);
    } else {
      const amount = activeAmount(terms, now);
      cny[key] = { price: amount / 100, originalPrice: amount < terms.regular ? terms.regular / 100 : undefined };
      if (terms.free) freeIds.push(productId);
    }
  }
  const unavailable = isSoftwareLicensingEnabled() ? []
    : Object.keys(usd).filter(id => isFreeProduct(id, book.siteFree, freeIds));
  return { cny, usd, freeIds, siteFree: book.siteFree, unavailable };
}

/** 读取异常时保留目录和下载，关闭购买及免费领码，不能回退到写在代码里的旧价。 */
export async function storefrontPrices() {
  try {
    return resolvePrices(await readPrices());
  } catch {
    console.error('Storefront pricing unavailable');
    return null;
  }
}

export async function readPriceEntry(slot: PriceSlot) {
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.key, slot.key)).limit(1);
  return readEntry(slot, row?.value);
}

export async function loadDashboard(): Promise<PriceDashboard> {
  const [book, logs] = await Promise.all([
    readPrices(),
    db.select().from(adminAuditLogs).where(eq(adminAuditLogs.targetType, 'store_price'))
      .orderBy(desc(adminAuditLogs.createdAt)).limit(30),
  ]);
  return {
    asOf: Date.now(),
    siteFree: book.siteFree,
    licensing: isSoftwareLicensingEnabled(),
    canSync: !!process.env.CREEM_API_KEY?.trim(),
    canDeliver: canDeliverCreem(),
    entries: book.entries.map(entry => ({ ...entry, linkAllowed: !!allowedLink(entry) })),
    history: logs.map((row): PriceHistory => {
      const { before, after } = JSON.parse(row.detail!);
      return { id: row.id, at: row.createdAt, by: row.adminEmail, key: row.targetId!, action: row.action, before, after };
    }),
  };
}

export type Actor = { adminId: string; adminEmail: string; ip: string };

/** 价格、版本号和操作人快照原子写入。锁按币种和档位划分，绝不跨网络请求持有。 */
export async function writeEntry(slot: PriceSlot, revision: string, actor: Actor,
  build: (current: PriceEntry, now: string) => Pick<PriceEntry, 'terms' | 'pending'>,
) {
  return db.transaction(async tx => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtextextended(${slot.key}, 0))`);
    const [row] = await tx.select().from(siteSettings).where(eq(siteSettings.key, slot.key)).limit(1);
    const current = readEntry(slot, row?.value);
    if (current.revision !== revision) throw new PriceError('conflict', 409);
    const now = new Date().toISOString();
    const next = readEntry(slot, { ...build(current, now), revision: crypto.randomUUID() });
    const value = { value: { ...next }, updatedAt: now, updatedBy: actor.adminEmail };
    await tx.insert(siteSettings).values({ key: slot.key, ...value })
      .onConflictDoUpdate({ target: siteSettings.key, set: value });
    await tx.insert(adminAuditLogs).values({
      id: crypto.randomUUID(), ...actor,
      action: next.pending ? 'pricing.sync' : published, targetType: 'store_price', targetId: slot.key,
      detail: JSON.stringify({
        before: current.terms, after: next.pending?.terms ?? next.terms,
        syncStartedAt: current.pending?.startedAt,
      }),
      createdAt: now,
    });
    return next;
  });
}

// 仅在签名事件的订单时间早于改价、且当前价不匹配时查询。不能把全部历史价永久加入白名单。
export async function termsAt(slot: PriceSlot, createdAt: string): Promise<PriceTerms[]> {
  const [change] = await db.select({ detail: adminAuditLogs.detail }).from(adminAuditLogs).where(and(
    eq(adminAuditLogs.targetType, 'store_price'), eq(adminAuditLogs.targetId, slot.key),
    eq(adminAuditLogs.action, published), gte(adminAuditLogs.createdAt, createdAt),
  )).orderBy(asc(adminAuditLogs.createdAt)).limit(1);
  if (!change?.detail) return [];
  const { before, after, syncStartedAt } = JSON.parse(change.detail);
  const valid = [readPublishedTerms(slot, before)];
  // 远端已生效而本地回读尚未完成的窗口中，两次最终核实过的标价都可能成交。
  if (syncStartedAt && Date.parse(syncStartedAt) <= Date.parse(createdAt)) {
    valid.push(readPublishedTerms(slot, after));
  }
  return valid;
}
