import { getSession } from '@/lib/auth';
import { isAdminSession } from '@/lib/admin';
import { getUserEntitlementSummary } from '@/lib/entitlements';
import { MAC_DESKTOP_BUNDLE_ID, MAC_DESKTOP_BUNDLE_PRODUCT_IDS } from '@/data/mac-desktop-bundle';
import { PASS_PRODUCT_ID } from '@/data/pass';

/** 同一份会员摘要核对四种买断资格。访客可以使用原有邮箱结账，查询失败则停止购买。 */
export async function lifetimeOwnership(): Promise<string[] | null> {
  try {
    const session = await getSession({ throwOnLookupError: true });
    if (!session) return [];
    const { activePass, entitlements } = await getUserEntitlementSummary(session.userId, session.email);
    if (activePass && !activePass.planId) return null;

    // 管理员默认放行的产品不能伪装成已购买的授权。限期授权仍可升级为买断。
    const admin = isAdminSession(session);
    const owned: string[] = MAC_DESKTOP_BUNDLE_PRODUCT_IDS.filter(id =>
      activePass?.planId === 'lifetime' || (!admin
        && entitlements.some(item => item.productId === id && item.expiresAt === null)));
    if (owned.length === MAC_DESKTOP_BUNDLE_PRODUCT_IDS.length) owned.push(MAC_DESKTOP_BUNDLE_ID);
    if (activePass?.planId === 'lifetime') owned.push(PASS_PRODUCT_ID);
    return owned;
  } catch {
    return null;
  }
}
