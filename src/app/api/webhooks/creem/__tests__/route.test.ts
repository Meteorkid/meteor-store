import { createHmac, randomUUID } from 'node:crypto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const SECRET = randomUUID();
const state = vi.hoisted(() => ({
  orders: [] as Array<Record<string, unknown>>,
  updates: [] as Array<Record<string, unknown>>,
}));
const fulfill = vi.fn<() => Promise<{ status: 'emailed' | 'failed' | 'skipped' }>>();
const alert = vi.fn(async () => undefined);
const revoke = vi.fn(async () => undefined);

vi.mock('@/lib/software-licenses/service', () => ({ revokeUncoveredOrderDevices: () => revoke() }));
vi.mock('@/lib/order-fulfillment', () => ({ fulfillOrder: (...a: unknown[]) => fulfill(...(a as [])) }));
vi.mock('@/lib/email', () => ({ sendAdminAlert: (...a: unknown[]) => alert(...(a as [])) }));
vi.mock('@/lib/db', () => ({
  db: {
    insert: () => ({
      values: (v: Record<string, unknown>) => ({
        onConflictDoNothing: () => ({
          returning: async () => {
            if (state.orders.some((o) => o.externalOrderId === v.externalOrderId)) return [];
            state.orders.push(v);
            return [{ id: v.id }];
          },
        }),
      }),
    }),
    select: () => ({
      from: () => ({
        where: () => ({
          limit: async () => state.orders.slice(0, 1),
          then: (resolve: (v: unknown) => unknown) => Promise.resolve([]).then(resolve),
        }),
        innerJoin: () => ({ where: async () => [] }),
      }),
    }),
    transaction: async (fn: (tx: unknown) => Promise<void>) => fn({
      update: () => ({
        set: (v: Record<string, unknown>) => ({
          where: () => {
            state.updates.push(v);
            return { returning: async () => [{ id: state.orders[0]?.id }] };
          },
        }),
      }),
      select: () => ({
        from: () => ({ innerJoin: () => ({ where: async () => [] }) }),
      }),
    }),
  },
}));

function request(body: unknown, secret = SECRET) {
  const raw = JSON.stringify(body);
  return new Request('http://localhost/api/webhooks/creem', {
    method: 'POST',
    headers: { 'creem-signature': createHmac('sha256', secret).update(raw).digest('hex') },
    body: raw,
  }) as never;
}

const checkout = (amount = 599, productId = 'prod_4dxMFOdEesfuv45Lb4Rczu') => ({
  id: 'evt_1', eventType: 'checkout.completed',
  object: {
    mode: 'prod', status: 'completed', units: 1,
    order: { id: 'ord_1', status: 'paid', amount, amount_paid: amount, amount_due: amount, currency: 'USD' },
    product: { id: productId },
    customer: { email: 'buyer@example.com' },
  },
});

describe('POST /api/webhooks/creem', () => {
  beforeEach(() => {
    vi.stubEnv('CREEM_WEBHOOK_SECRET', SECRET);
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    state.orders = []; state.updates = [];
    fulfill.mockReset().mockImplementation(async () => {
      state.orders[0].deliveryStatus = 'emailed';
      return { status: 'emailed' };
    });
    alert.mockClear(); revoke.mockClear();
  });
  afterEach(() => vi.unstubAllEnvs());

  it('missing configuration is unavailable, invalid signed JSON is rejected', async () => {
    const { POST } = await import('../route');
    vi.stubEnv('CREEM_WEBHOOK_SECRET', '');
    expect((await POST(request(checkout()))).status).toBe(503);
    vi.stubEnv('CREEM_WEBHOOK_SECRET', SECRET);
    expect((await POST(request(null))).status).toBe(400);
    expect(state.orders).toHaveLength(0);
  });

  it.each([
    { status: 'pending' }, { amount_paid: 0 }, { amount_paid: 598 }, { amount_paid: 600 },
    { amount_paid: 599.5 }, { amount_paid: '599' }, { amount_paid: null }, { currency: 'EUR' },
    { amount_due: 598 }, { discount_amount: 20 }, { product: 'prod_other' },
  ])('rejects unpaid, conflicting or invalid order fields %j', async patch => {
    const { POST } = await import('../route');
    const data = checkout();
    Object.assign(data.object.order, patch);
    expect((await POST(request(data))).status).toBe(400);
    expect(state.orders).toHaveLength(0);
    expect(fulfill).not.toHaveBeenCalled();
  });

  it('uses USD actual paid including tax, never the FX total, and retries delivery failure', async () => {
    const { POST } = await import('../route');
    const data = checkout();
    Object.assign(data.object.order, { tax_amount: 120, amount_paid: 719, amount_due: 719, fx_amount_paid: 688, fx_currency: 'EUR' });
    fulfill.mockResolvedValueOnce({ status: 'failed' });
    expect((await POST(request(data))).status).toBe(503);
    expect((await POST(request({ ...data, id: 'evt_resend' }))).status).toBe(200);
    expect(state.orders).toHaveLength(1);
    expect(state.orders[0]).toMatchObject({ currency: 'USD', amountMinor: 719, amountCny: null });
  });

  it('retries an incomplete claim but accepts another worker’s completed delivery', async () => {
    const { POST } = await import('../route');
    fulfill.mockImplementationOnce(async () => {
      state.orders[0].deliveryStatus = 'processing';
      return { status: 'skipped' };
    });
    expect((await POST(request(checkout()))).status).toBe(503);
    fulfill.mockImplementationOnce(async () => {
      state.orders[0].deliveryStatus = 'emailed';
      return { status: 'skipped' };
    });
    expect((await POST(request(checkout()))).status).toBe(200);
    expect(state.orders).toHaveLength(1);
  });

  it('rejects forged signature', async () => {
    const { POST } = await import('../route');
    const res = await POST(request(checkout(), randomUUID()));
    expect(res.status).toBe(401);
    expect(fulfill).not.toHaveBeenCalled();
  });

  it.each([{ mode: 'sandbox' }, { mode: 'test' }, { units: 2 }, { status: 'pending' }, { subscription: { id: 'sub_1' } }])('rejects non-live or non-single checkout %j', async patch => {
    const { POST } = await import('../route');
    const data = checkout();
    Object.assign(data.object, patch);
    expect((await POST(request(data))).status).toBe(400);
    expect(fulfill).not.toHaveBeenCalled();
  });

  it('rejects a changed buyer on replay without sending a second code', async () => {
    const { POST } = await import('../route');
    const event = checkout();
    await POST(request(event));
    event.object.customer.email = 'different@example.com';
    expect((await POST(request(event))).status).toBe(409);
    expect(fulfill).toHaveBeenCalledOnce();
  });

  it('creates USD order (amountCny null) and fulfills once across redelivery', async () => {
    const { POST } = await import('../route');
    expect((await POST(request(checkout()))).status).toBe(200);
    expect((await POST(request(checkout()))).status).toBe(200);
    expect(state.orders).toHaveLength(1);
    expect(state.orders[0]).toMatchObject({
      productId: 'xisland', amountCny: null, currency: 'USD', amountMinor: 599,
      paymentProvider: 'creem', externalOrderId: 'ord_1', status: 'paid', billingPeriod: 'lifetime',
    });
    expect(fulfill).toHaveBeenCalledOnce();
  });

  it('rejects non-whitelist product and amount mismatch', async () => {
    const { POST } = await import('../route');
    expect((await POST(request(checkout(599, 'prod_unknown')))).status).toBe(400);
    expect((await POST(request(checkout(1)))).status).toBe(400);
    expect(state.orders).toHaveLength(0);
    expect(fulfill).not.toHaveBeenCalled();
  });

  it('full refund revokes; partial refund only alerts', async () => {
    const { POST } = await import('../route');
    await POST(request(checkout()));
    const partial = await POST(request({
      eventType: 'refund.created',
      object: { order: { id: 'ord_1' }, status: 'succeeded', refund_amount: 100, refund_currency: 'USD', transaction: { amount_paid: 599, currency: 'USD' } },
    }));
    expect(await partial.json()).toMatchObject({ manualReview: true });
    expect(state.updates).toHaveLength(0);
    expect(revoke).not.toHaveBeenCalled();

    const full = await POST(request({
      eventType: 'refund.created',
      object: { order: { id: 'ord_1' }, status: 'succeeded', refund_amount: 599, refund_currency: 'USD', transaction: { amount_paid: 599, currency: 'USD' } },
    }));
    expect(await full.json()).toMatchObject({ refunded: true });
    expect(state.updates).toContainEqual({ status: 'refunded' });
    expect(state.updates).toContainEqual({ status: 'revoked' });
    expect(revoke).toHaveBeenCalledOnce();
  });

  it.each([
    { refund_currency: 'EUR' }, { status: 'pending' }, { status: 'failed' }, { status: null },
    { refund_amount: 0 }, { refund_amount: 600 }, { refund_amount: 12.5 },
    { transaction: { amount_paid: 0, currency: 'USD' } }, { transaction: { amount_paid: 599 } },
    { transaction: { currency: 'USD' } }, { transaction: { amount_paid: 599, currency: 'USD', refunded_amount: 199 } },
  ])('alerts without revoking on ambiguous refund %j', async patch => {
    const { POST } = await import('../route');
    await POST(request(checkout()));
    const res = await POST(request({ eventType: 'refund.created', object: {
      status: 'succeeded', order: { id: 'ord_1', amount_paid: 599, currency: 'USD' },
      refund_amount: 599, refund_currency: 'USD', transaction: { amount_paid: 599, currency: 'USD' }, ...patch,
    } }));
    expect(await res.json()).toMatchObject({ manualReview: true });
    expect(state.updates).toHaveLength(0);
    expect(alert).toHaveBeenCalledOnce();
  });

  it('only compares refund and transaction in the charge currency', async () => {
    const { POST } = await import('../route');
    await POST(request(checkout()));
    const refund = (refund_amount: number) => request({ eventType: 'refund.created', object: {
      status: 'succeeded', refund_amount, refund_currency: 'JPY',
      order: { id: 'ord_1', currency: 'USD', amount_paid: 599, fx_currency: 'JPY', fx_amount_paid: 860 },
      transaction: { order: 'ord_1', currency: 'JPY', amount_paid: 860 },
    } });
    expect(await (await POST(refund(650))).json()).toMatchObject({ manualReview: true });
    expect(state.updates).toHaveLength(0);
    expect(await (await POST(refund(860))).json()).toMatchObject({ refunded: true });
  });

  it('dispute needs a confirmed full chargeback; early refund requests a retry', async () => {
    const { POST } = await import('../route');
    const transaction = { order: 'ord_1', amount_paid: 599, currency: 'USD', status: 'chargeback' };
    const reversal = (amount: number) => request({ eventType: 'dispute.created', object: { amount, currency: 'USD', transaction } });
    expect((await POST(reversal(599))).status).toBe(503);
    await POST(request(checkout()));
    expect(await (await POST(reversal(100))).json()).toMatchObject({ manualReview: true });
    expect(revoke).not.toHaveBeenCalled();
    expect(await (await POST(reversal(599))).json()).toMatchObject({ refunded: true });
    expect(revoke).toHaveBeenCalledOnce();
  });
});
