import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { CREEM_PRODUCTS, findCreemProduct, parseCreemEvent, verifyCreemSignature } from '../creem';

describe('creem whitelist', () => {
  it('maps 4 products to internal ids and USD prices', () => {
    expect(CREEM_PRODUCTS.map((p) => [p.productId, p.amountMinor])).toEqual([
      ['xnook', 499], ['xisland', 599], ['mac-desktop-bundle', 799], ['meteor-pass', 999],
    ]);
    expect(findCreemProduct('prod_unknown')).toBeUndefined();
    expect(findCreemProduct('prod_4dxMFOdEesfuv45Lb4Rczu')?.productId).toBe('xisland');
    expect(findCreemProduct('prod_4dxMF0dEesfuv45Lb4Rczu')).toBeUndefined();
    expect(findCreemProduct(undefined)).toBeUndefined();
  });
});

describe('verifyCreemSignature', () => {
  const body = '{"eventType":"checkout.completed"}';
  const secret = 'test-secret';
  const sig = createHmac('sha256', secret).update(body).digest('hex');
  it('accepts valid, rejects forged/missing', () => {
    expect(verifyCreemSignature(body, sig, secret)).toBe(true);
    expect(verifyCreemSignature(body, '0'.repeat(64), secret)).toBe(false);
    expect(verifyCreemSignature(body, null, secret)).toBe(false);
    expect(verifyCreemSignature(body, sig, undefined)).toBe(false);
    expect(verifyCreemSignature(body + 'x', sig, secret)).toBe(false);
    expect(verifyCreemSignature(body, 'é'.repeat(64), secret)).toBe(false);
  });
});

describe('parseCreemEvent', () => {
  it('parses checkout.completed', () => {
    expect(parseCreemEvent({
      id: 'evt_1', eventType: 'checkout.completed',
      object: {
        id: 'ch_1',
        status: 'completed', units: 1, mode: 'prod',
        order: { id: 'ord_1', status: 'paid', product: 'prod_4dxMFOdEesfuv45Lb4Rczu',
          amount: 599, currency: 'USD', amount_due: 719, amount_paid: 719, tax_amount: 120,
          fx_currency: 'EUR', fx_amount_paid: 678 },
        product: { id: 'prod_4dxMFOdEesfuv45Lb4Rczu' },
        customer: { email: 'Buyer@Example.com' },
      },
    })).toEqual({
      kind: 'checkout.completed', externalOrderId: 'ord_1',
      creemProductId: 'prod_4dxMFOdEesfuv45Lb4Rczu',
      email: 'buyer@example.com', currency: 'USD', amountMinor: 599, paidAmountMinor: 719,
    });
  });
  it('parses refund and ignores unknown events', () => {
    expect(parseCreemEvent({
      eventType: 'refund.created',
      object: { status: 'succeeded', refund_amount: 599, refund_currency: 'USD', transaction: { order: 'ord_1', amount_paid: 599, currency: 'USD' } },
    })).toMatchObject({ kind: 'refund.created', externalOrderId: 'ord_1', refundAmountMinor: 599, paidAmountMinor: 599 });
    expect(parseCreemEvent({ eventType: 'subscription.active', object: {} }))
      .toEqual({ kind: 'ignored', eventType: 'subscription.active' });
    expect(parseCreemEvent({})).toBeNull();
    expect(parseCreemEvent({ eventType: 'checkout.completed', object: {} })).toBeNull();
  });
});
