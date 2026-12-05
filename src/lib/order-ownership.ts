import { and, eq, ne, or, sql } from 'drizzle-orm';
import { PASS_GIFT_PAYMENT_METHOD } from '@/data/pass';
import { licenseKeys, orders, users } from './db/schema';

/** 购买记录沿用邮箱找回，管理员礼赠只随原账号。 */
export function purchasedOrderEmailMatch(email: string) {
  return and(ne(orders.paymentMethod, PASS_GIFT_PAYMENT_METHOD), eq(orders.email, email));
}

export function accountOrderHistoryCondition(userId: string, email: string) {
  return or(
    purchasedOrderEmailMatch(email),
    and(eq(orders.paymentMethod, PASS_GIFT_PAYMENT_METHOD), eq(orders.userId, userId)),
  );
}

export function accountLicenseCondition(userId: string, email: string) {
  return and(eq(licenseKeys.email, email), sql`not exists (
    select 1 from ${orders}
    where ${orders.id} = ${licenseKeys.orderId}
      and ${orders.paymentMethod} = ${PASS_GIFT_PAYMENT_METHOD}
      and ${orders.userId} is distinct from ${userId}
  )`);
}

/** 邮箱级后台任务与软件激活须核对礼赠账号仍存在且已验证。 */
export function activeGiftRecipientConstraint() {
  return or(ne(orders.paymentMethod, PASS_GIFT_PAYMENT_METHOD), sql`exists (
    select 1 from ${users}
    where ${users.id} = ${orders.userId} and ${users.email} = ${orders.email} and ${users.emailVerified} = true
  )`);
}
