import { sql, type SQL } from 'drizzle-orm';
import { PASS_GIFT_PAYMENT_METHOD } from '@/data/pass';
import { orders } from './db/schema';

// paid 也标记已完成的免费领取和赠送。收入只按订单原币字段计算，旧人民币订单没有币种。
export function orderAmounts(table: SQL = sql`${orders}`) {
  const billable = sql`${table}.payment_method not in ('free', ${PASS_GIFT_PAYMENT_METHOD})`;
  const cny = sql`${billable} and (${table}.currency is null or ${table}.currency = 'CNY') and ${table}.amount_cny > 0`;
  const usd = sql`${billable} and ${table}.currency = 'USD' and ${table}.amount_minor > 0`;
  const paid = sql`${table}.status = 'paid' and ((${cny}) or (${usd}))`;
  return { cny, usd, paid };
}
