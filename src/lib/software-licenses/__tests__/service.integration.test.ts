import { execFileSync } from 'node:child_process';
import { createHash, createHmac, generateKeyPairSync, randomUUID, verify } from 'node:crypto';
import { NextRequest } from 'next/server';
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Pool } from 'pg';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import * as service from '../service';
import { redeemInviteCode, revokeInviteCode } from '@/lib/invite';
import { getUserEntitlements, getUserEntitlementSummary } from '@/lib/entitlements';
import { grantAdminPass } from '@/lib/admin-pass-gifts';
import { getCommerceInsights, listCommerceOperations, setLicenseStatus } from '@/lib/admin-commerce';
import { fulfillOrder } from '@/lib/order-fulfillment';
import { createDisclosure } from '@/lib/creem-refunds/terms';
import { answerMistakeRefund, manageMistakeRefund } from '@/lib/creem-refunds/service';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { POST as handleCreem } from '@/app/api/webhooks/creem/route';
import type { SoftwareLeasePayload } from '../types';

const sendQuote = vi.hoisted(() => vi.fn());
const sendOrder = vi.hoisted(() => vi.fn());
const testPools = vi.hoisted(() => [] as Array<{ end(): Promise<void> }>);
vi.mock('pg', async () => {
  const actual = await vi.importActual<typeof import('pg')>('pg');
  return { ...actual, Pool: class extends actual.Pool {
    constructor(...args: ConstructorParameters<typeof actual.Pool>) { super(...args); testPools.push(this); }
  } };
});
const sendAlert = vi.hoisted(() => vi.fn());
vi.mock('@/lib/email', () => ({ sendOrderConfirmation: sendOrder, sendAdminAlert: sendAlert, sendCreemRefundQuote: sendQuote }));

// 明确启用才启动隔离数据库，绝不使用已有 DATABASE_URL 或生产连接。
describe.skipIf(process.env.SOFTWARE_LICENSE_INTEGRATION !== '1')('软件授权真实 PostgreSQL', () => {
  let root: string;
  let pool: Pool;
  let started = false;
  const keys = generateKeyPairSync('ed25519');
  const device = (name: string) => ({ productId: 'xnook' as const, deviceId: createHash('sha256').update(name).digest('hex'), deviceName: name });
  const decode = (lease: string): SoftwareLeasePayload => JSON.parse(Buffer.from(lease.split('.')[1], 'base64url').toString());

  beforeAll(async () => {
    root = mkdtempSync(join(tmpdir(), 'meteor-software-license-'));
    const data = join(root, 'data');
    const sockets = join(root, 'sockets');
    mkdirSync(sockets);
    execFileSync('initdb', ['-D', data, '-A', 'trust', '-U', 'software_test', '--no-locale'], { stdio: 'pipe' });
    execFileSync('pg_ctl', ['-D', data, '-l', join(root, 'postgres.log'), '-o', `-F -h '' -k ${sockets}`, '-w', 'start'], { stdio: 'pipe' });
    started = true;
    const url = `postgresql://software_test@localhost/postgres?host=${encodeURIComponent(sockets)}`;
    pool = new Pool({ connectionString: url });
    vi.stubEnv('DATABASE_URL', url);
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    vi.stubEnv('SOFTWARE_LICENSE_PRIVATE_KEY', keys.privateKey.export({ format: 'pem', type: 'pkcs8' }).toString());
    await pool.query(`CREATE TABLE users (id text PRIMARY KEY, email text NOT NULL UNIQUE, email_verified boolean NOT NULL);
      CREATE TABLE license_keys (id text PRIMARY KEY, order_id text NOT NULL UNIQUE, product_id text NOT NULL, plan_name text NOT NULL, email text NOT NULL, key text NOT NULL UNIQUE, status text NOT NULL DEFAULT 'active', created_at text NOT NULL);
      CREATE TABLE orders (id text PRIMARY KEY,product_id text NOT NULL,plan_name text NOT NULL,plan_id text,email text NOT NULL,user_id text,amount_cny integer NOT NULL,payment_method text NOT NULL,status text NOT NULL,alipay_trade_no text,paid_at text,billing_period text NOT NULL,delivery_status text NOT NULL,delivery_claimed_at text,access_token text NOT NULL,created_at text NOT NULL);
      CREATE TABLE invite_codes (id text PRIMARY KEY,code text,product_id text,plan_id text,plan_name text,max_uses integer,used_count integer,memo text,expires_at text,created_by text,status text,created_at text);
      CREATE TABLE invite_redemptions (id text PRIMARY KEY,invite_code_id text,user_id text,license_key text,redeemed_at text);`);
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0051_software_licenses.sql'), 'utf8'));
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0052_payment_refund_attempts.sql'), 'utf8'));
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0065_commerce_pricing_free_toggle.sql'), 'utf8'));
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0032_add_admin_audit_logs_and_totp.sql'), 'utf8').split('--> statement-breakpoint')[0]);
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0066_creem_orders.sql'), 'utf8'));
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0067_creem_reversals.sql'), 'utf8'));
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0068_creem_mistake_quotes.sql'), 'utf8'));
    await pool.query(readFileSync(join(process.cwd(), 'drizzle/0070_software_license_trial_kinds.sql'), 'utf8'));
  }, 30_000);

  beforeEach(async () => {
    sendQuote.mockReset().mockResolvedValue(undefined);
    vi.stubEnv('JWT_SECRET', randomUUID());
    sendOrder.mockReset();
    sendAlert.mockClear();
    vi.stubEnv('CREEM_WEBHOOK_SECRET', randomUUID());
    sendOrder.mockResolvedValue(undefined);
    await pool.query('TRUNCATE creem_reversals, site_settings, admin_audit_logs, software_license_devices, software_license_trials, software_license_codes, invite_redemptions, invite_codes, license_keys, orders, users CASCADE');
  });
  afterAll(async () => {
    await Promise.all(testPools.map(connectionPool => connectionPool.end()));
    if (started) execFileSync('pg_ctl', ['-D', join(root, 'data'), '-m', 'immediate', '-w', 'stop'], { stdio: 'pipe' });
    if (root) rmSync(root, { recursive: true, force: true });
    vi.unstubAllEnvs();
  });

  const gift = (email = 'buyer@example.com', kind: 'trial_7d' | 'trial_14d' | 'monthly' | 'annual' | 'lifetime' = 'lifetime', requestId = randomUUID()) => service.grantSoftwareLicenses({ email, productIds: ['xnook', 'xisland'], kind, requestId, createdBy: 'admin@example.com' });
  it('经营统计与筛选只计算原币正金额，零元领取、赠送和交付失败可独立排查', async () => {
    const fixtures = [
      ['alipay', null, 13, null, 'paid', 'emailed'],
      ['alipay', 'CNY', 0, null, 'paid', 'emailed'],
      ['free', null, 0, null, 'paid', 'failed'],
      ['gift', null, 0, null, 'paid', 'not_required'],
      ['creem', 'USD', null, 499, 'paid', 'emailed'],
      ['creem', 'USD', null, 0, 'paid', 'emailed'],
      ['creem', 'USD', null, 599, 'refunded', 'emailed'],
      ['alipay', 'CNY', 17, null, 'refunded', 'failed'],
      ['alipay', 'CNY', 17, null, 'pending', 'pending'],
    ];
    for (const row of fixtures) {
      await pool.query(`INSERT INTO orders(id, product_id, plan_name, email, billing_period, access_token, created_at,
        payment_method, currency, amount_cny, amount_minor, status, delivery_status)
        VALUES ($1, 'xnook', 'test', 'buyer@example.com', 'lifetime', $2, $3, $4, $5, $6, $7, $8, $9)`,
      [randomUUID(), randomUUID(), new Date().toISOString(), ...row]);
    }
    expect((await getCommerceInsights()).summary).toMatchObject({
      cnyPaidTotal: 13, cnyPaidCount: 1, cnyRefundedTotal: 17,
      usdPaidMinorTotal: 499, usdPaidCount: 1, internationalRefunds: [{ currency: 'USD', minor: 599 }],
      giftCount: 1, freeCount: 1, deliveryFailedCount: 1,
    });
    const sales = await listCommerceOperations(undefined, undefined, { status: 'positive' });
    expect(sales.orderTotal).toBe(2);
    const failed = await listCommerceOperations(undefined, undefined, { status: 'delivery-failed', method: 'free' });
    expect(failed.orders).toHaveLength(1);
    expect(failed.orders[0]).toMatchObject({ status: 'paid', paymentMethod: 'free', deliveryStatus: 'failed' });
  });

  async function order(productId: string, period: string, paidAt = new Date().toISOString(), email = 'buyer@example.com') {
    const id = randomUUID();
    await pool.query(`INSERT INTO orders(id,product_id,plan_name,email,amount_cny,payment_method,status,paid_at,billing_period,delivery_status,access_token,created_at) VALUES ($1,$2,$3,$4,9,'alipay','paid',$5,$3,'pending','test',$5)`, [id, productId, period, email, paidAt]);
    return id;
  }

  // 按官方字段构造事件，使用隔离数据库与模拟发件箱，不访问 Creem。
  const deliver = (eventType: string, object: object) => {
    const body = JSON.stringify({ id: randomUUID(), eventType, object });
    const signature = createHmac('sha256', process.env.CREEM_WEBHOOK_SECRET!).update(body).digest('hex');
    return handleCreem(new NextRequest('http://localhost/api/webhooks/creem', { method: 'POST', headers: { 'creem-signature': signature }, body }));
  };
  const paid = (product: typeof CREEM_PRODUCTS[number], id: string) => ({
    object: 'checkout', mode: 'prod', status: 'completed', units: 1,
    product: { id: product.creemProductId, currency: 'USD', billing_type: 'onetime', tax_mode: 'exclusive' },
    order: { id, product: product.creemProductId, currency: 'USD', status: 'paid', amount: product.amountMinor,
      amount_due: product.amountMinor + 100, amount_paid: product.amountMinor + 100, tax_amount: 100 },
    customer: { email: 'Buyer@example.com' },
  });

  const reversal = (data: ReturnType<typeof paid>, amount = data.order.amount_paid) => ({
    id: 'ref_' + data.order.id, status: 'succeeded', order: data.order, refund_amount: amount, refund_currency: 'USD',
    transaction: { order: data.order.id, amount_paid: data.order.amount_paid, currency: 'USD', refunded_amount: amount },
  });

  function international(id: string, country = 'US', days = 0) {
    const data = paid(CREEM_PRODUCTS[0], id);
    const at = Date.now() - days * 86400000;
    const proof = createDisclosure({ product: data.product.id, amount: data.order.amount, email: data.customer.email }, at - 1000);
    return { ...data, metadata: { meteor_refund: proof }, customer: { ...data.customer, country },
      order: { ...data.order, transaction: 'tran_' + id, created_at: new Date(at).toISOString() } };
  }

  async function purchase(data: ReturnType<typeof paid>) {
    const res = await deliver('checkout.completed', data);
    expect(res.status).toBe(200);
    return (await pool.query('SELECT id FROM orders WHERE external_order_id=$1', [data.order.id])).rows[0].id as string;
  }

  const offer = async (orderId: string, patch = {}) => manageMistakeRefund({
    action: 'offer', orderId, requestedAt: new Date().toISOString(), paid: '5.99', currency: 'USD', fee: '0.59',
    billReference: (await pool.query('SELECT alipay_trade_no FROM orders WHERE id=$1', [orderId])).rows[0].alipay_trade_no ?? 'unused',
    reason: 'mistake', voluntaryOnly: true, eligibleOverseas: true, verifiedFee: true, ...patch,
  }, 'staff');

  async function buyerChoice() {
    const { token } = sendQuote.mock.calls.at(-1)![0];
    const { details } = await answerMistakeRefund({ action: 'review', token });
    const { quoteId, feeMinor, paidMinor, refundMinor, currency } = details;
    return { action: 'approve', quoteId, token, feeMinor, paidMinor, refundMinor, currency, confirmed: true };
  }

  const staff = (orderId: string, quoteId: string, action: string, extra = {}) =>
    manageMistakeRefund({ action, orderId, quoteId, ...extra }, 'staff');

  function netReceipt(data: ReturnType<typeof international>, amount = 540) {
    return { ...reversal(data, amount), created_at: Date.now(), id: 'ref_case',
      transaction: { ...reversal(data, amount).transaction, id: data.order.transaction, status: 'partially_refunded' } };
  }

  it.each(['callback-first', 'staff-first'])('海外新单扣费退款 %s：核对原始凭据和实付后才结束授权', async sequence => {
    const data = international('ord_mistake');
    const orderId = await purchase(data);
    const { quoteId } = await offer(orderId);
    const approval = await buyerChoice();
    expect(approval).toMatchObject({ paidMinor: 599, feeMinor: 59, refundMinor: 540, currency: 'USD' });
    expect(sendQuote).toHaveBeenCalledWith(expect.objectContaining({ email: 'buyer@example.com' }));
    expect(JSON.stringify(await listCommerceOperations())).not.toContain(approval.token);
    await expect(staff(orderId, quoteId, 'start')).rejects.toThrow('unavailable');
    await expect(answerMistakeRefund({ ...approval, refundMinor: 541 })).rejects.toThrow('mismatch');
    expect((await answerMistakeRefund(approval)).status).toBe('approved');
    await expect(answerMistakeRefund(approval)).rejects.toThrow('unavailable');
    const starts = await Promise.allSettled([staff(orderId, quoteId, 'start'), staff(orderId, quoteId, 'start')]);
    expect(starts.filter(x => x.status === 'fulfilled')).toHaveLength(1);
    const receipt = netReceipt(data);
    const register = () => staff(orderId, quoteId, 'register', { refundId: receipt.id });
    if (sequence === 'staff-first') expect((await register()).status).toBe('waiting');
    else expect(await (await deliver('refund.created', receipt)).json()).toMatchObject({ manualReview: true });
    expect((await pool.query('SELECT status FROM orders')).rows[0].status).toBe('paid');
    if (sequence === 'staff-first') {
      expect(await (await deliver('refund.created', receipt)).json()).toMatchObject({ agreedDeduction: true });
    } else {
      await expect(staff(orderId, quoteId, 'register', { refundId: 'ref_wrong' })).rejects.toThrow('mismatch');
      expect((await register()).status).toBe('settled');
    }
    expect((await pool.query('SELECT status FROM orders')).rows[0].status).toBe('refunded');
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('revoked');
    expect((await listCommerceOperations()).orders[0].mistake?.quote?.status).toBe('settled');
    expect((await getCommerceInsights()).summary.internationalRefunds).toEqual([{ currency: 'USD', minor: 540 }]);
    await deliver('refund.created', receipt);
    await deliver('checkout.completed', data);
    expect(sendOrder).toHaveBeenCalledOnce();
    await expect(offer(orderId)).rejects.toThrow();
  });

  it('无新告知、国内、身份不符、期限外和重放的旧单均不可扣费', async () => {
    const old = await purchase(paid(CREEM_PRODUCTS[0], 'ord_legacy'));
    await purchase(international('ord_legacy'));
    const wrong = international('ord_wrong');
    wrong.customer.email = 'different@example.com';
    for (const id of [old, await purchase(international('ord_cn', 'CN')), await purchase(wrong),
      await purchase(international('ord_overdue', 'CA', 8)), await order('xnook', 'lifetime')]) {
      await expect(offer(id)).rejects.toThrow('unavailable');
    }
    expect(sendQuote).not.toHaveBeenCalled();
  });

  it('同一告知凭证只适用一单，缺少核验、账单金额不符或多扣均不可发送', async () => {
    const data = international('ord_bound');
    const id = await purchase(data);
    const other = await purchase({ ...data, order: { ...data.order, id: 'ord_reused' } });
    await expect(offer(other)).rejects.toThrow('unavailable');
    for (const patch of [{ verifiedFee: false }, { eligibleOverseas: false }, { voluntaryOnly: false },
      { reason: 'defect' }, { billReference: 'tran_another' }, { fee: '5.99' }, { fee: '0' }, { currency: 'EUR' }, { paid: '4.99' }]) {
      await expect(offer(id, patch)).rejects.toThrow();
    }
    expect(sendQuote).not.toHaveBeenCalled();
  });

  it('报价并发、拒绝、作废、邮件失败与确认链接过期都不能触发撤权', async () => {
    const id = await purchase(international('ord_offer'));
    sendQuote.mockRejectedValueOnce(new Error('fixture'));
    await expect(offer(id)).rejects.toThrow('email-failed');
    const offers = await Promise.allSettled([offer(id), offer(id)]);
    expect(offers.filter(x => x.status === 'fulfilled')).toHaveLength(1);
    const first = await buyerChoice();
    expect((await answerMistakeRefund({ action: 'decline', token: first.token, quoteId: first.quoteId })).status).toBe('declined');
    await expect(staff(id, first.quoteId, 'start')).rejects.toThrow();
    await offer(id);
    const second = await buyerChoice();
    await staff(id, second.quoteId, 'cancel');
    await expect(answerMistakeRefund(second)).rejects.toThrow('unavailable');
    await offer(id);
    const last = await buyerChoice();
    await pool.query("UPDATE creem_refund_quotes SET expires_at='2020-01-01T00:00:00.000Z'");
    await expect(answerMistakeRefund(last)).rejects.toThrow('unavailable');
    expect((await pool.query('SELECT status FROM orders')).rows[0].status).toBe('paid');
  });

  it('已激活或买家同意后激活不能继续办理误购扣费', async () => {
    const id = await purchase(international('ord_used'));
    await offer(id);
    const approval = await buyerChoice();
    await answerMistakeRefund(approval);
    await service.activateSoftwareLicense({ ...device('used'), code: sendOrder.mock.calls[0][0].softwareLicenses[0].code });
    await expect(staff(id, approval.quoteId, 'start')).rejects.toThrow('unavailable');
    await staff(id, approval.quoteId, 'cancel');
    await expect(offer(id)).rejects.toThrow('unavailable');
  });

  it('扣款币种与订单币种不同时按真实外币最小单位核对，不用美元标价代算', async () => {
    const data = international('ord_jpy', 'JP');
    Object.assign(data.order, { fx_amount_paid: 900, fx_currency: 'JPY' });
    const id = await purchase(data);
    await expect(offer(id)).rejects.toThrow('invalid-amount');
    await offer(id, { paid: '900', fee: '90', currency: 'JPY' });
    const approval = await buyerChoice();
    expect(approval.refundMinor).toBe(810);
    await answerMistakeRefund(approval);
    await staff(id, approval.quoteId, 'start');
    const receipt = netReceipt(data, 810);
    Object.assign(receipt, { refund_currency: 'JPY' });
    Object.assign(receipt.transaction, { amount_paid: 900, currency: 'JPY' });
    await deliver('refund.created', receipt);
    expect((await staff(id, approval.quoteId, 'register', { refundId: receipt.id })).status).toBe('settled');
    expect((await getCommerceInsights()).summary.internationalRefunds).toEqual([{ currency: 'JPY', minor: 810 }]);
  });

  it('只有核实真实回执后才可修正录错的退款号，绝不发起第二笔退款', async () => {
    const data = international('ord_typo');
    const id = await purchase(data);
    await offer(id);
    const approval = await buyerChoice();
    await answerMistakeRefund(approval);
    await staff(id, approval.quoteId, 'start');
    const register = (refundId: string) => staff(id, approval.quoteId, 'register', { refundId });
    expect((await register('ref_typo')).status).toBe('waiting');
    await expect(register('ref_other')).rejects.toThrow('unavailable');
    await deliver('refund.created', netReceipt(data));
    const activate = () => service.activateSoftwareLicense({ ...device('during-correction'), code: sendOrder.mock.calls[0][0].softwareLicenses[0].code });
    await expect(activate()).rejects.toMatchObject({ code: 'refund_processing' });
    await expect(register('ref_other')).rejects.toThrow('mismatch');
    expect((await register('ref_case')).status).toBe('settled');
    await expect(activate()).rejects.toMatchObject({ code: 'revoked' });
    expect(sendQuote).toHaveBeenCalledOnce();
  });

  it('七天以实际来信时间为准，重发沿用原始申请时间，精确查询可找到旧单', async () => {
    const id = await purchase(international('ord_on_time', 'US', 9));
    const received = new Date(Date.now() - 3 * 86400000).toISOString();
    const first = await offer(id, { requestedAt: received });
    await staff(id, first.quoteId, 'cancel');
    await offer(id);
    expect((await listCommerceOperations('staff', 'ord_on_time')).orders[0].mistake?.requestedAt).toBe(received);
    expect((await listCommerceOperations('staff', id)).orders[0].id).toBe(id);
    expect((await listCommerceOperations('staff', 'ord_other')).orders).toEqual([]);
  });

  it('办理期间保护新激活，只有领取人核实未退款才能解除，未撤销原授权', async () => {
    const data = international('ord_claim');
    const id = await purchase(data);
    await offer(id);
    const approval = await buyerChoice();
    await answerMistakeRefund(approval);
    const { quoteId } = approval;
    await staff(id, quoteId, 'start');
    const activate = () => service.activateSoftwareLicense({ ...device('processing'), code: sendOrder.mock.calls[0][0].softwareLicenses[0].code });
    await expect(activate()).rejects.toMatchObject({ code: 'refund_processing' });
    expect((await pool.query('SELECT activated_at FROM creem_mistake_terms')).rows[0].activated_at).toBeNull();
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('active');
    expect((await listCommerceOperations('other')).orders[0].mistake?.quote?.handling).toBe(false);
    await expect(manageMistakeRefund({ orderId: id, quoteId, action: 'register', refundId: 'ref_case' }, 'other')).rejects.toThrow('unavailable');
    await expect(manageMistakeRefund({ orderId: id, quoteId, action: 'release', noRefundIssued: true }, 'other')).rejects.toThrow('unavailable');
    await expect(staff(id, quoteId, 'release', { noRefundIssued: false })).rejects.toThrow();
    await staff(id, quoteId, 'release', { noRefundIssued: true });
    await expect(activate()).resolves.toHaveProperty('lease');
    await expect(offer(id)).rejects.toThrow('unavailable');
  });

  it('已收到回执不得手工作废，结案后新增补退须留痕并只提醒一次', async () => {
    const data = international('ord_followup');
    const id = await purchase(data);
    await offer(id);
    const approval = await buyerChoice();
    await answerMistakeRefund(approval);
    await staff(id, approval.quoteId, 'start');
    const receipt = netReceipt(data);
    await deliver('refund.created', receipt);
    await expect(staff(id, approval.quoteId, 'release', { noRefundIssued: true })).rejects.toThrow('unavailable');
    await staff(id, approval.quoteId, 'register', { refundId: receipt.id });
    sendAlert.mockClear();
    await deliver('refund.created', receipt);
    expect(sendAlert).not.toHaveBeenCalled();
    const next = { ...netReceipt(data, 59), id: 'ref_followup' };
    await deliver('refund.created', next);
    await deliver('refund.created', next);
    expect(sendAlert).toHaveBeenCalledOnce();
    expect((await pool.query('SELECT * FROM creem_reversals')).rowCount).toBe(2);
    const row = (await listCommerceOperations('staff')).orders[0];
    expect(row.mistake?.quote?.needsReview).toBe(true);
    expect(row.refundStatus).toBe('MANUAL_REVIEW');
    expect(row.status).toBe('refunded');
  });

  it('领取后不借其他激活码签出本单永久权益，其他月度来源可正常续签', async () => {
    const gifts = await gift('buyer@example.com', 'monthly');
    const other = gifts.find(item => item.productId === 'xnook')!;
    const active = await service.activateSoftwareLicense({ ...device('monthly-device'), code: other.code });
    const id = await purchase(international('ord_temporary_hold'));
    await offer(id);
    const approval = await buyerChoice();
    await answerMistakeRefund(approval);
    await staff(id, approval.quoteId, 'start');
    const refresh = () => service.refreshSoftwareLicense({ ...device('monthly-device'), deviceToken: active.deviceToken });
    expect(decode((await refresh()).lease).kind).toBe('monthly');
    const newlyActivated = await service.activateSoftwareLicense({ ...device('monthly-new'), code: other.code });
    expect(decode(newlyActivated.lease).kind).toBe('monthly');
    await staff(id, approval.quoteId, 'release', { noRefundIssued: true });
    expect(decode((await refresh()).lease).kind).toBe('lifetime');
  });

  it('实际退回金额不等于买家确认金额时保持授权并转人工核验', async () => {
    const data = international('ord_mismatch');
    const id = await purchase(data);
    await offer(id);
    const approved = await buyerChoice();
    await answerMistakeRefund(approved);
    await staff(id, approved.quoteId, 'start');
    await staff(id, approved.quoteId, 'register', { refundId: 'ref_case' });
    expect(await (await deliver('refund.created', netReceipt(data, 500))).json()).toMatchObject({ manualReview: true });
    await expect(service.activateSoftwareLicense({ ...device('partial'), code: sendOrder.mock.calls[0][0].softwareLicenses[0].code })).resolves.toHaveProperty('lease');
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('active');
  });

  it('Creem 先全退再付款，哪怕平台不再重试，也不能发码或补发', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_early');
    await deliver('refund.created', reversal(data));
    expect((await deliver('checkout.completed', data)).status).toBe(200);
    expect((await deliver('checkout.completed', data)).status).toBe(200);
    expect(sendOrder).not.toHaveBeenCalled();
    expect((await pool.query('SELECT status FROM orders')).rows).toEqual([{ status: 'refunded' }]);
    expect((await pool.query('SELECT id FROM license_keys')).rowCount).toBe(0);
    expect(await service.listSoftwareLicensesByEmail(data.customer.email)).toEqual([]);
  });

  it('Creem 全退后后台不能恢复父码，重复支付通知不发码', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_restore');
    await deliver('checkout.completed', data);
    const { id } = (await pool.query('SELECT id FROM license_keys')).rows[0];
    await deliver('refund.created', reversal(data));
    expect(await setLicenseStatus(id, 'active')).toBe(false);
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('revoked');
    await deliver('checkout.completed', data);
    expect(sendOrder).toHaveBeenCalledOnce();
  });

  it('旧 Creem 退单有残留授权，仅匹配的全额通知可补撤销', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_legacy');
    await deliver('checkout.completed', data);
    await pool.query("UPDATE orders SET status='refunded'");
    await deliver('refund.created', reversal(data, 1));
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('active');
    await deliver('refund.created', reversal(data));
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('revoked');
  });

  it('Creem 先到的部分退款只提醒一次，保留正常交付', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_partial');
    await deliver('refund.created', reversal(data, 100));
    await deliver('refund.created', reversal(data, 100));
    expect((await deliver('checkout.completed', data)).status).toBe(200);
    expect(sendOrder).toHaveBeenCalledOnce();
    expect(sendAlert).toHaveBeenCalledOnce();
    expect((await pool.query('SELECT status FROM orders')).rows[0].status).toBe('paid');
  });

  it('Creem 同金额但不同交易号不撤权，后台只将涉及的订单标记为待核对', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_identity');
    Object.assign(data.order, { transaction: 'txn_bound' });
    const other = paid(CREEM_PRODUCTS[0], 'ord_other');
    await deliver('checkout.completed', data);
    await deliver('checkout.completed', other);
    const receipt = reversal(data);
    const result = await deliver('refund.created', { ...receipt, order: data.order.id, transaction: { ...receipt.transaction, id: 'txn_other' } });
    expect(await result.json()).toMatchObject({ manualReview: true });
    const summary = async () => (await listCommerceOperations()).orders.map(o => [o.externalOrderId, o.refundStatus]).sort();
    expect(await summary()).toEqual([['ord_identity', 'MANUAL_REVIEW'], ['ord_other', null]]);
    expect((await pool.query("SELECT count(*) FROM license_keys WHERE status = 'active'")).rows[0].count).toBe('2');
    expect(await (await deliver('refund.created', { ...receipt, transaction: { ...receipt.transaction, id: 'txn_bound' } })).json()).toMatchObject({ refunded: true });
    expect(await summary()).toEqual([['ord_identity', 'SUCCESS'], ['ord_other', null]]);
  });

  it.each([true, false])('Creem 发信途中退款，邮件成功与否都不覆盖退单，发信成功=%s', async accepted => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_mid_delivery');
    sendOrder.mockImplementationOnce(async () => {
      const result = await deliver('refund.created', reversal(data));
      expect(await result.json()).toMatchObject({ refunded: true });
      if (!accepted) throw new Error('test delivery declined');
    });
    expect((await deliver('checkout.completed', data)).status).toBe(200);
    const { id, status, delivery_status, delivery_claimed_at } = (await pool.query('SELECT * FROM orders')).rows[0];
    expect([status, delivery_status, delivery_claimed_at]).toEqual(['refunded', 'not_required', null]);
    expect(await fulfillOrder(id)).toEqual({ status: 'skipped' });
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('revoked');
    expect((await deliver('checkout.completed', data)).status).toBe(200);
    expect(sendOrder).toHaveBeenCalledOnce();
    expect(sendAlert).not.toHaveBeenCalled();
  });

  it('设备撤销失败时整笔回滚，重投后只核销一次', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_rollback');
    await deliver('checkout.completed', data);
    await service.activateSoftwareLicense({ ...device('rollback'), code: sendOrder.mock.calls[0][0].softwareLicenses[0].code });
    await pool.query(`CREATE FUNCTION fail_device_revoke() RETURNS trigger LANGUAGE plpgsql AS $$
      BEGIN RAISE EXCEPTION 'device rollback fixture'; END $$;
      CREATE TRIGGER fail_device_revoke BEFORE UPDATE ON software_license_devices FOR EACH ROW EXECUTE FUNCTION fail_device_revoke();`);
    try {
      expect((await deliver('refund.created', reversal(data))).status).toBe(503);
      expect((await pool.query('SELECT status FROM orders')).rows[0].status).toBe('paid');
      expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('active');
      expect((await pool.query('SELECT * FROM creem_reversals')).rowCount).toBe(0);
    } finally {
      await pool.query('DROP TRIGGER fail_device_revoke ON software_license_devices; DROP FUNCTION fail_device_revoke();');
    }
    const messages = await Promise.all([deliver('refund.created', reversal(data)), deliver('refund.created', reversal(data))]);
    expect(messages.map(m => m.status)).toEqual([200, 200]);
    expect((await pool.query('SELECT * FROM creem_reversals')).rowCount).toBe(1);
    expect((await pool.query('SELECT status FROM software_license_devices')).rows[0].status).toBe('revoked');
  });

  it.each(CREEM_PRODUCTS)('Creem $productId 并发重放只交付一次，部分退款保留、全退停用', async product => {
    const checkout = paid(product, 'ord_isolated');
    const sends = await Promise.all([deliver('checkout.completed', checkout), deliver('checkout.completed', checkout)]);
    // 另一条并发请求可能在首个事务交付尚未结束时返回，请求平台稍后再确认。
    expect(sends.some(r => r.status === 200)).toBe(true);
    expect(sends.every(r => r.status === 200 || r.status === 503)).toBe(true);
    expect((await deliver('checkout.completed', checkout)).status).toBe(200);
    const payment = (await pool.query('SELECT amount_cny,amount_minor,currency,payment_provider,delivery_status FROM orders')).rows;
    expect(payment).toEqual([{ amount_cny: null, amount_minor: checkout.order.amount_paid, currency: 'USD', payment_provider: 'creem', delivery_status: 'emailed' }]);
    expect((await pool.query('SELECT id FROM license_keys')).rowCount).toBe(1);
    const apps = ['xnook', 'xisland'].includes(product.productId) ? [product.productId] : ['xisland', 'xnook'];
    const codes = await service.listSoftwareLicensesByEmail('buyer@example.com');
    expect(codes.map(c => c.productId).sort()).toEqual(apps);
    expect(sendOrder).toHaveBeenCalledOnce();
    expect(sendOrder.mock.calls[0][0].softwareLicenses).toHaveLength(apps.length);
    const code = codes[0];
    const activate = (index: number) => service.activateSoftwareLicense({ ...device('unit-' + index), productId: code.productId, code: code.code });
    const credentials = await activate(1);
    await activate(2);
    await activate(3);
    await expect(activate(4)).rejects.toMatchObject({ code: 'device_limit' });
    const refresh = () => service.refreshSoftwareLicense({ ...device('unit-1'), productId: code.productId, deviceToken: credentials.deviceToken });
    const refund = (amount: number) => deliver('refund.created', {
      object: 'refund', status: 'succeeded', order: checkout.order, refund_currency: 'USD', refund_amount: amount,
      transaction: { order: checkout.order.id, amount_paid: checkout.order.amount_paid, currency: 'USD', refunded_amount: amount },
    });
    expect(await (await refund(100)).json()).toMatchObject({ manualReview: true });
    expect(sendAlert).toHaveBeenCalledOnce();
    await expect(refresh()).resolves.toHaveProperty('lease');
    expect(await (await refund(checkout.order.amount_paid)).json()).toMatchObject({ refunded: true });
    expect(await (await refund(checkout.order.amount_paid)).json()).toMatchObject({ alreadyRefunded: true });
    expect((await pool.query('SELECT status FROM orders')).rows[0].status).toBe('refunded');
    expect((await pool.query('SELECT status FROM license_keys')).rows[0].status).toBe('revoked');
    expect((await pool.query("SELECT id FROM software_license_devices WHERE status='revoked'")).rowCount).toBe(3);
    await expect(refresh()).rejects.toMatchObject({ code: 'device_revoked' });
    await expect(activate(4)).rejects.toMatchObject({ code: 'revoked' });
    await deliver('checkout.completed', checkout);
    expect(sendOrder).toHaveBeenCalledOnce();
  });

  it('调价后旧订单重试沿用旧金额和原码，未登记的旧价新单拒绝，已核对的折扣按实付退款', async () => {
    const { writeEntry } = await import('@/lib/pricing/store');
    const { slotByKey } = await import('@/lib/pricing/catalog');
    const slot = slotByKey.get('price:USD:xnook:lifetime')!;
    const old = paid(CREEM_PRODUCTS[0], 'ord_old');
    sendOrder.mockRejectedValueOnce(new Error('fixture'));
    expect((await deliver('checkout.completed', old)).status).toBe(503);
    const at = new Date(Date.now() - 1000).toISOString();
    const actor = { adminId: 'operator', adminEmail: 'admin@example.invalid', ip: '127.0.0.1' };
    const published = await writeEntry(slot, 'initial', actor, current => ({
      terms: { ...current.terms, regular: 699, sale: 599, discount: { id: 'dis_promo', code: 'MSPROMO' } },
    }));
    const pending = await writeEntry(slot, published.revision, actor, (current, startedAt) => ({
      terms: current.terms,
      pending: { terms: { regular: 719, enabled: true, link: current.terms.link }, startedAt, lastAttempt: startedAt, operationId: randomUUID() },
    }));
    expect((await deliver('checkout.completed', old)).status).toBe(200);
    await writeEntry(slot, pending.revision, actor, current => ({ terms: current.terms }));
    expect(sendOrder.mock.calls[1][0].softwareLicenses[0].code === sendOrder.mock.calls[0][0].softwareLicenses[0].code).toBe(true);
    expect((await deliver('checkout.completed', paid(CREEM_PRODUCTS[0], 'ord_late_wrong'))).status).toBe(400);
    const late = paid(CREEM_PRODUCTS[0], 'ord_late');
    Object.assign(late.order, { created_at: at });
    expect((await deliver('checkout.completed', late)).status).toBe(200);
    const sale = paid(CREEM_PRODUCTS[0], 'ord_sale');
    Object.assign(sale.order, { amount: 699, amount_paid: 699, amount_due: 699, discount_amount: 100, discount: 'dis_wrong' });
    expect((await deliver('checkout.completed', sale)).status).toBe(400);
    Object.assign(sale.order, { discount: 'dis_promo' });
    expect((await deliver('checkout.completed', sale)).status).toBe(200);
    const result = await deliver('refund.created', { status: 'succeeded', order: sale.order, refund_amount: 699, refund_currency: 'USD',
      transaction: { amount_paid: 699, currency: 'USD', order: sale.order.id } });
    expect(await result.json()).toMatchObject({ refunded: true });
    const saved = (await pool.query('SELECT external_order_id,amount_minor,status FROM orders ORDER BY external_order_id')).rows;
    expect(saved).toEqual([
      { external_order_id: 'ord_late', amount_minor: 599, status: 'paid' },
      { external_order_id: 'ord_old', amount_minor: 599, status: 'paid' },
      { external_order_id: 'ord_sale', amount_minor: 699, status: 'refunded' },
    ]);
  });

  it('Creem 正在处理的订单要求重投，超时后可重新认领', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_interrupted');
    const stamp = new Date().toISOString();
    await pool.query(`INSERT INTO orders
      (id,product_id,plan_name,email,amount_cny,payment_provider,payment_method,external_order_id,currency,amount_minor,
       status,paid_at,billing_period,delivery_status,delivery_claimed_at,access_token,created_at)
      VALUES ($1,'xnook','Lifetime',$2,NULL,'creem','creem',$3,'USD',$4,'paid',$5,'lifetime','processing',$5,'fixture',$5)`,
      [randomUUID(), data.customer.email.toLowerCase(), data.order.id, data.order.amount_paid, stamp]);
    expect((await deliver('checkout.completed', data)).status).toBe(503);
    expect(sendOrder).not.toHaveBeenCalled();
    await pool.query('UPDATE orders SET delivery_claimed_at=$1 WHERE external_order_id=$2', [new Date(Date.now() - 660_000).toISOString(), data.order.id]);
    expect((await deliver('checkout.completed', data)).status).toBe(200);
    expect(sendOrder).toHaveBeenCalledOnce();
  });

  it('Creem 邮件重试复用同一码，退款时不踢仍有其它有效授权的设备', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_retry');
    sendOrder.mockRejectedValueOnce(new Error('fixture'));
    expect((await deliver('checkout.completed', data)).status).toBe(503);
    expect((await deliver('checkout.completed', data)).status).toBe(200);
    expect(sendOrder).toHaveBeenCalledTimes(2);
    const code = sendOrder.mock.calls[0][0].softwareLicenses[0].code;
    expect(sendOrder.mock.calls[1][0].softwareLicenses[0].code === code).toBe(true);
    const first = await service.activateSoftwareLicense({ ...device('same-app'), code });
    await gift();
    const amount = data.order.amount_paid;
    const result = await deliver('refund.created', { status: 'succeeded', order: data.order, refund_amount: amount, refund_currency: 'USD',
      transaction: { amount_paid: amount, currency: 'USD', order: data.order.id } });
    expect(await result.json()).toMatchObject({ refunded: true });
    await expect(service.refreshSoftwareLicense({ ...device('same-app'), deviceToken: first.deviceToken })).resolves.toHaveProperty('lease');
    await expect(service.activateSoftwareLicense({ ...device('other'), code })).rejects.toMatchObject({ code: 'revoked' });
  });

  it('退款时保留赠送后尚未生成子码的 Pass，但原单激活码不可用', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_before_gift');
    await deliver('checkout.completed', data);
    const code = sendOrder.mock.calls[0][0].softwareLicenses[0].code;
    const active = await service.activateSoftwareLicense({ ...device('gift-holder'), code });
    await pool.query("INSERT INTO users VALUES ('holder', 'buyer@example.com', true)");
    await grantAdminPass({ userId: 'holder', planId: 'lifetime', requestId: randomUUID() });
    expect((await pool.query('SELECT id FROM software_license_codes')).rowCount).toBe(1);
    await deliver('refund.created', reversal(data));
    await expect(service.refreshSoftwareLicense({ ...device('gift-holder'), deviceToken: active.deviceToken })).resolves.toHaveProperty('lease');
    await expect(service.activateSoftwareLicense({ ...device('other'), code })).rejects.toMatchObject({ code: 'revoked' });
  });

  it('设备刷新等候退款持有的账号锁，重新认证时已经撤销就不签发租约', async () => {
    const data = paid(CREEM_PRODUCTS[0], 'ord_refresh');
    await deliver('checkout.completed', data);
    const code = sendOrder.mock.calls[0][0].softwareLicenses[0].code;
    const active = await service.activateSoftwareLicense({ ...device('late-refresh'), code });
    const holder = await pool.connect();
    try {
      await holder.query('BEGIN');
      await holder.query("SELECT pg_advisory_xact_lock(hashtextextended('software-owner:buyer@example.com:xnook',0))");
      await holder.query("UPDATE software_license_devices SET status='revoked'");
      const refresh = service.refreshSoftwareLicense({ ...device('late-refresh'), deviceToken: active.deviceToken });
      const deadline = Date.now() + 3000;
      let blocked = false;
      while (Date.now() < deadline) {
        const waiting = await holder.query(`SELECT 1 FROM pg_stat_activity
          WHERE pg_backend_pid() = ANY(pg_blocking_pids(pid))`);
        if (waiting.rowCount) { blocked = true; break; }
        await new Promise(resolve => setTimeout(resolve, 20));
      }
      await holder.query('COMMIT');
      await expect(refresh).rejects.toMatchObject({ code: 'device_revoked' });
      expect(blocked).toBe(true);
    } finally {
      await holder.query('ROLLBACK');
      holder.release();
    }
  });

  it.each(['monthly', 'annual', 'lifetime'] as const)('后台赠送 Pass %s 为真实权益且重试不重复', async (planId) => {
    const email = 'recipient@example.test';
    await pool.query('INSERT INTO users VALUES ($1, $2, true)', ['recipient', email]);
    const input = { userId: 'recipient', planId, requestId: randomUUID() };
    const results = await Promise.all([grantAdminPass(input), grantAdminPass(input)]);
    expect(results.map((result) => result.status).sort()).toEqual(['created', 'existing']);
    expect(await grantAdminPass({ ...input, planId: planId === 'monthly' ? 'annual' : 'monthly' })).toEqual({ status: 'conflict' });
    const ledger = await pool.query('SELECT payment_method, amount_cny, delivery_status FROM orders');
    expect(ledger.rows).toEqual([{ payment_method: 'gift', amount_cny: '0.00', delivery_status: 'not_required' }]);

    const entitlement = await getUserEntitlementSummary('recipient', email);
    expect(entitlement.activePass).toMatchObject({ planId });
    expect(entitlement.activePass?.expiresAt === null).toBe(planId === 'lifetime');
    expect((await service.listSoftwareLicensesByEmail(email)).map((row) => row.productId).sort()).toEqual(['xisland', 'xnook']);
    expect(sendOrder).not.toHaveBeenCalled();
  });

  it('礼赠叠加购买期限，同邮箱另建账号只保留购买权益', async () => {
    const email = 'recipient@example.test';
    await pool.query('INSERT INTO users VALUES ($1, $2, true)', ['recipient', email]);
    await order('meteor-pass', 'annual', undefined, email);
    const before = await getUserEntitlementSummary('recipient', email);
    expect(before.activePass?.planId).toBe('annual');
    await grantAdminPass({ userId: 'recipient', planId: 'monthly', requestId: randomUUID() });
    const extended = await getUserEntitlementSummary('recipient', email);
    expect(Date.parse(extended.activePass?.expiresAt ?? '')).toBeGreaterThan(Date.parse(before.activePass?.expiresAt ?? ''));
    expect(await service.listSoftwareLicensesByEmail(email)).toHaveLength(4);

    await pool.query('DELETE FROM users WHERE id = $1', ['recipient']);
    await pool.query('INSERT INTO users VALUES ($1, $2, true)', ['new-account', email]);
    expect((await getUserEntitlementSummary('new-account', email)).activePass).toEqual(before.activePass);
    expect(await service.listSoftwareLicensesByEmail(email)).toHaveLength(2);
  });

  it('Pass 每软件一张码，重复并发交付不多发或重复累计', async () => {
    const id = await order('meteor-pass', 'monthly', '2027-01-31T00:00:00.000Z');
    const results = await Promise.all([service.ensureSoftwareCodesForOrder(id), service.ensureSoftwareCodesForOrder(id)]);
    expect(results[0].map((row) => row.code).sort()).toEqual(results[1].map((row) => row.code).sort());
    expect(results[0]).toHaveLength(2);
    expect(results[0].every((row) => row.expiresAt === '2027-02-28T00:00:00.000Z')).toBe(true);
    expect(Number((await pool.query('SELECT count(*) FROM license_keys')).rows[0].count)).toBe(1);
  });

  it('付款发码查空后与页面补码确定性交错，交付仍成功且只保留一个父码', async () => {
    const id = await order('meteor-pass', 'monthly');
    const barrier = 183476;
    const holder = await pool.connect();
    let delivery: ReturnType<typeof fulfillOrder> | undefined;
    try {
      await holder.query('SELECT pg_advisory_lock($1)', [barrier]);
      // 只暂停旧付款发码的分组MC格式；页面补码的MC紧凑格式可越过并先提交。
      await pool.query(`CREATE FUNCTION pause_payment_license_insert() RETURNS trigger LANGUAGE plpgsql AS $$
        BEGIN IF NEW.order_id='${id}' AND NEW.key ~ '^MC-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$' THEN
          PERFORM pg_advisory_xact_lock(${barrier}); END IF; RETURN NEW; END $$;
        CREATE TRIGGER pause_payment_license_insert BEFORE INSERT ON license_keys FOR EACH ROW EXECUTE FUNCTION pause_payment_license_insert();`);
      delivery = fulfillOrder(id);
      const deadline = Date.now() + 5000;
      let blocked = false;
      while (Date.now() < deadline) {
        blocked = Number((await pool.query("SELECT count(*) n FROM pg_locks WHERE locktype='advisory' AND objid=$1 AND NOT granted", [barrier])).rows[0].n) > 0;
        if (blocked) break;
        await new Promise(resolve => setTimeout(resolve, 20));
      }
      expect(blocked).toBe(true);
      const codes = await service.ensureSoftwareCodesForOrder(id);
      expect(codes).toHaveLength(2);
      await holder.query('SELECT pg_advisory_unlock($1)', [barrier]);
      expect(await delivery).toEqual({ status: 'emailed' });
      expect(sendOrder).toHaveBeenCalledOnce();
      const parents = (await pool.query('SELECT key FROM license_keys WHERE order_id=$1', [id])).rows;
      expect(parents).toHaveLength(1);
      expect(sendOrder).toHaveBeenCalledWith(expect.objectContaining({ licenseKey: parents[0].key }));
      expect((await pool.query('SELECT count(*) FROM software_license_codes')).rows[0].count).toBe('2');
    } finally {
      await holder.query('SELECT pg_advisory_unlock($1)', [barrier]);
      if (delivery) await delivery;
      await pool.query('DROP TRIGGER IF EXISTS pause_payment_license_insert ON license_keys; DROP FUNCTION IF EXISTS pause_payment_license_insert();');
      holder.release();
    }
  }, 15000);

  it('续费补齐历史来源、保留余期，永久单品不被历史 monthly 字段缩短', async () => {
    await order('meteor-pass', 'monthly', '2027-01-01T00:00:00.000Z');
    const renewal = await order('meteor-pass', 'annual', '2027-01-15T00:00:00.000Z');
    const codes = await service.ensureSoftwareCodesForOrder(renewal);
    expect(codes.every((row) => row.expiresAt === '2028-02-01T00:00:00.000Z')).toBe(true);
    const legacy = await order('xnook', 'monthly', '2020-01-01T00:00:00.000Z');
    expect((await service.ensureSoftwareCodesForOrder(legacy))[0]).toMatchObject({ kind: 'lifetime', expiresAt: null, status: 'active' });
  });

  it('历史未用INV仍可换MS，重复兑换不增加次数，撤销旧入口不收回已兑换权益', async () => {
    const inviteId = randomUUID();
    const code = 'INV-HISTORY-AAAA-BBBB';
    const userId = 'legacy-buyer';
    const email = 'legacy-buyer@example.invalid';
    await pool.query(`INSERT INTO invite_codes(id,code,product_id,plan_id,plan_name,max_uses,used_count,expires_at,created_by,status,created_at)
      VALUES($1,$2,'meteor-pass','annual','年度授权',2,0,'2099-01-01T00:00:00.000Z','legacy-admin','active','2020-01-01T00:00:00.000Z')`, [inviteId, code]);
    const result = await redeemInviteCode(code, userId, email);
    expect(result.success).toBe(true);
    expect(result.softwareLicenses).toHaveLength(2);
    expect(result.softwareLicenses!.map(row => row.productId).sort()).toEqual(['xisland', 'xnook']);
    expect(result.softwareLicenses!.every(row => row.code.startsWith('MS-') && row.kind === 'annual')).toBe(true);
    const retry = await redeemInviteCode(code, userId, email);
    expect(retry.success).toBe(false);
    expect((await pool.query('SELECT used_count,max_uses,expires_at FROM invite_codes WHERE id=$1', [inviteId])).rows[0]).toEqual({ used_count: 1, max_uses: 2, expires_at: '2099-01-01T00:00:00.000Z' });
    expect((await pool.query('SELECT count(*) FROM invite_redemptions')).rows[0].count).toBe('1');
    await revokeInviteCode(inviteId);
    const entitlements = await getUserEntitlements(userId, email);
    expect(entitlements.map(row => row.productId)).toEqual(expect.arrayContaining(['xnook', 'xisland']));
    const delivered = await service.listSoftwareLicensesByEmail(email);
    expect(delivered.every(row => row.status === 'active')).toBe(true);
    expect(delivered.map(row => row.code).sort()).toEqual(result.softwareLicenses!.map(row => row.code).sort());
    await expect(service.activateSoftwareLicense({ ...device('historical-invite'), code: delivered.find(row => row.productId === 'xnook')!.code })).resolves.toHaveProperty('lease');
  });

  it('无法证明期限的历史来源不授予权益，也不阻断有效买断', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      const invalid = await order('meteor-pass', 'unknown-plan');
      await expect(service.ensureSoftwareCodesForOrder(invalid)).rejects.toMatchObject({ code: 'invalid_source' });
      const valid = await order('xnook', 'lifetime');
      const codes = await service.ensureSoftwareCodesForOrder(valid);
      expect(codes).toHaveLength(1);
      expect(codes[0]).toMatchObject({ kind: 'lifetime', expiresAt: null, status: 'active' });
      await expect(service.activateSoftwareLicense({ ...device('legacy-dirty'), code: codes[0].code })).resolves.toHaveProperty('lease');
      expect((await pool.query('SELECT count(*) FROM software_license_codes')).rows[0].count).toBe('1');
    } finally { warning.mockRestore(); }
  });

  it('4 台设备并发最多 3 台成功，续费新码仍共享同一组名额', async () => {
    const codes = await gift();
    const code = codes.find((row) => row.productId === 'xnook')!.code;
    const inputs = ['a', 'b', 'c', 'd'].map((name) => ({ ...device(name), code }));
    const attempts = await Promise.allSettled(inputs.map(service.activateSoftwareLicense));
    expect(attempts.filter((result) => result.status === 'fulfilled')).toHaveLength(3);
    expect(attempts.filter((result) => result.status === 'rejected')).toHaveLength(1);
    const more = await gift('buyer@example.com', 'monthly');
    await expect(service.activateSoftwareLicense({ ...device('new'), code: more.find((row) => row.productId === 'xnook')!.code })).rejects.toMatchObject({ code: 'device_limit' });
    const devices = await service.listSoftwareDevicesByEmail('buyer@example.com');
    expect(devices).toHaveLength(3);
    expect(JSON.stringify(devices)).not.toMatch(/tokenHash|deviceToken|deviceId/);
  });

  it('解绑旧凭证立即不能刷新，新设备可以占用释放名额', async () => {
    const code = (await gift()).find((row) => row.productId === 'xnook')!.code;
    const first = await service.activateSoftwareLicense({ ...device('old'), code });
    await service.activateSoftwareLicense({ ...device('b'), code });
    await service.activateSoftwareLicense({ ...device('c'), code });
    const [binding] = (await service.listSoftwareDevicesByEmail('buyer@example.com')).filter((row) => row.deviceName === 'old');
    expect(await service.revokeSoftwareDevice('attacker@example.com', binding.id)).toBe(false);
    expect(await service.revokeSoftwareDevice('buyer@example.com', binding.id)).toBe(true);
    await expect(service.refreshSoftwareLicense({ ...device('old'), deviceToken: first.deviceToken })).rejects.toMatchObject({ code: 'device_revoked' });
    await expect(service.activateSoftwareLicense({ ...device('new'), code })).resolves.toHaveProperty('lease');
  });

  it('试用保留原始起点，6 天多仍可用，7 天后锁定', async () => {
    const input = device('trial');
    const initial = await service.startSoftwareTrial(input);
    const first = decode(initial.lease);
    expect(first.expiresAt - first.issuedAt).toBe(7 * 86400);
    expect(first.entitlementExpiresAt! - first.issuedAt).toBe(7 * 86400);
    await pool.query('UPDATE software_license_trials SET started_at=$1', [new Date(Date.now() - (6 * 86400 + 3600) * 1000).toISOString()]);
    const later = decode((await service.startSoftwareTrial(input)).lease);
    expect(later.entitlementExpiresAt! - later.issuedAt).toBeLessThan(86400);
    expect(later.expiresAt).toBe(later.entitlementExpiresAt);
    await pool.query('UPDATE software_license_trials SET started_at=$1', [new Date(Date.now() - 7 * 86400 * 1000 - 1000).toISOString()]);
    await expect(service.startSoftwareTrial(input)).rejects.toMatchObject({ code: 'expired', status: 403 });
  });

  it('退款或撤销父授权会阻止刷新，不能用其他软件的码激活', async () => {
    const id = await order('meteor-pass', 'lifetime');
    const codes = await service.ensureSoftwareCodesForOrder(id);
    const code = codes.find((row) => row.productId === 'xnook')!.code;
    await expect(service.activateSoftwareLicense({ ...device('wrong'), productId: 'xisland', code })).rejects.toMatchObject({ code: 'invalid_code' });
    const active = await service.activateSoftwareLicense({ ...device('paid'), code });
    await pool.query("UPDATE orders SET status='refunded' WHERE id=$1", [id]);
    await expect(service.refreshSoftwareLicense({ ...device('paid'), deviceToken: active.deviceToken })).rejects.toMatchObject({ code: 'revoked' });
    await pool.query("UPDATE orders SET status='paid' WHERE id=$1", [id]);
    await pool.query("UPDATE license_keys SET status='revoked' WHERE order_id=$1", [id]);
    await expect(service.refreshSoftwareLicense({ ...device('paid'), deviceToken: active.deviceToken })).rejects.toMatchObject({ code: 'revoked' });
  });

  it('管理员赠送请求幂等，签名有效且租约不含激活码或设备密钥', async () => {
    const requestId = randomUUID();
    const [first, repeat] = await Promise.all([gift('gift@example.com', 'annual', requestId), gift('gift@example.com', 'annual', requestId)]);
    expect(first.map((row) => row.code).sort()).toEqual(repeat.map((row) => row.code).sort());
    await expect(gift('other@example.com', 'annual', requestId)).rejects.toMatchObject({ code: 'idempotency_conflict' });
    const active = await service.activateSoftwareLicense({ ...device('gift'), code: first.find((row) => row.productId === 'xnook')!.code });
    const [prefix, encoded, signature] = active.lease.split('.');
    expect(verify(null, Buffer.from(`${prefix}.${encoded}`), keys.publicKey, Buffer.from(signature, 'base64url'))).toBe(true);
    expect(Object.keys(decode(active.lease)).sort()).toEqual(['version','productId','deviceId','licenseId','kind','issuedAt','expiresAt','entitlementExpiresAt'].sort());
    const stored = (await pool.query('SELECT token_hash FROM software_license_devices')).rows[0].token_hash;
    expect(stored).not.toBe(active.deviceToken);
  });

  it('管理员赠送 7 天与 14 天体验码写入真实库，签发兼容老客户端的 monthly 租约', async () => {
    const t7 = await gift('trial7@example.com', 'trial_7d');
    const nook7 = t7.find((row) => row.productId === 'xnook')!;
    expect(nook7.kind).toBe('trial_7d');
    const active7 = await service.activateSoftwareLicense({ ...device('trial7-mac'), code: nook7.code });
    const lease7 = decode(active7.lease);
    expect(lease7.kind).toBe('monthly');
    expect(lease7.entitlementExpiresAt).not.toBeNull();
    const diff7 = lease7.entitlementExpiresAt! - lease7.issuedAt;
    expect(diff7).toBeGreaterThan(6 * 86_400);
    expect(diff7).toBeLessThanOrEqual(7 * 86_400);
    expect(lease7.expiresAt).toBeLessThanOrEqual(lease7.entitlementExpiresAt!);

    const t14 = await gift('trial14@example.com', 'trial_14d');
    const nook14 = t14.find((row) => row.productId === 'xnook')!;
    expect(nook14.kind).toBe('trial_14d');
    const active14 = await service.activateSoftwareLicense({ ...device('trial14-mac'), code: nook14.code });
    const lease14 = decode(active14.lease);
    expect(lease14.kind).toBe('monthly');
    expect(lease14.entitlementExpiresAt).not.toBeNull();
    const diff14 = lease14.entitlementExpiresAt! - lease14.issuedAt;
    expect(diff14).toBeGreaterThan(13 * 86_400);
    expect(diff14).toBeLessThanOrEqual(14 * 86_400);
    // 离线租约仍封顶 7 天
    expect(lease14.expiresAt - lease14.issuedAt).toBe(7 * 86_400);
  });

  it('注销清除设备关联但不删除试用起点', async () => {
    const input = device('deleting');
    await service.startSoftwareTrial(input);
    const code = (await gift()).find((row) => row.productId === 'xnook')!.code;
    await service.activateSoftwareLicense({ ...input, code });
    await service.deleteSoftwareDeviceData('buyer@example.com');
    expect((await pool.query('SELECT count(*) FROM software_license_devices')).rows[0].count).toBe('0');
    expect((await pool.query('SELECT count(*) FROM software_license_trials')).rows[0].count).toBe('1');
  });

  it('关闭销售开关回滚后仍导出和清理已存在的设备资料', async () => {
    const code = (await gift()).find((row) => row.productId === 'xnook')!.code;
    await service.activateSoftwareLicense({ ...device('privacy'), code });
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'false');
    try {
      expect(await service.listSoftwareDevicesByEmail('buyer@example.com')).toEqual([]);
      const exported = await service.exportSoftwareLicenseData('buyer@example.com');
      expect(exported.licenses).toHaveLength(2);
      expect(exported.devices).toHaveLength(1);
      expect(JSON.stringify(exported.devices)).not.toMatch(/tokenHash|deviceToken|deviceId/);
      await service.deleteSoftwareDeviceData('buyer@example.com');
      expect((await pool.query('SELECT count(*) FROM software_license_devices')).rows[0].count).toBe('0');
    } finally { vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true'); }
  });
});
