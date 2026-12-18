import { createHmac } from 'node:crypto';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const SECRET = 'whsec_test';
const state = vi.hoisted(() => ({
  orders: [] as Array<Record<string, unknown>>,
  updates: [] as Array<Record<string, unknown>>,
}));
const fulfill = vi.fn(async () => ({ status: 'emailed' as const }));
const alert = vi.fn(async () => undefined);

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
          where: async () => { state.updates.push(v); },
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
    order: { id: 'ord_1', amount, currency: 'USD' },
    product: { id: productId },
    customer: { email: 'buyer@example.com' },
  },
});

describe('POST /api/webhooks/creem', () => {
  beforeEach(() => {
    process.env.CREEM_WEBHOOK_SECRET = SECRET;
    state.orders = []; state.updates = [];
    fulfill.mockClear(); alert.mockClear();
  });

  it('rejects forged signature', async () => {
    const { POST } = await import('../route');
    const res = await POST(request(checkout(), 'wrong-secret'));
    expect(res.status).toBe(401);
    expect(fulfill).not.toHaveBeenCalled();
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
    // fulfillOrder 自带原子认领去重，重复投递仍调用但不会重发（见 order-fulfillment 测试）
    expect(fulfill).toHaveBeenCalledTimes(2);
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
      object: { order: { id: 'ord_1' }, refund_amount: 100, refund_currency: 'USD', transaction: { amount_paid: 599 } },
    }));
    expect(await partial.json()).toMatchObject({ manualReview: true });
    expect(state.updates).toHaveLength(0);

    const full = await POST(request({
      eventType: 'refund.created',
      object: { order: { id: 'ord_1' }, refund_amount: 599, refund_currency: 'USD', transaction: { amount_paid: 599 } },
    }));
    expect(await full.json()).toMatchObject({ refunded: true });
    expect(state.updates).toContainEqual({ status: 'refunded' });
    expect(state.updates).toContainEqual({ status: 'revoked' });
  });
});
