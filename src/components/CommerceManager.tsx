'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import CreemMistakeRefund from './CreemMistakeRefund';
import type { MistakeRefundView } from '@/lib/creem-refunds/service';
import { formatAdminTimestamp } from '@/lib/admin-date';
import { PASS_GIFT_PAYMENT_METHOD } from '@/data/pass';
import { formatOrderAmount, isDomesticPaymentOrder } from '@/lib/order-amount';

interface CommerceOrder {
  id: string;
  productId: string;
  planName: string;
  email: string;
  amountCny: number | null;
  currency?: string | null;
  amountMinor?: number | null;
  paymentMethod: string;
  paymentProvider?: string | null;
  status: string;
  deliveryStatus: string;
  alipayTradeNo: string | null;
  externalOrderId?: string | null;
  paidAt: string | null;
  createdAt: string;
  refundStatus?: string | null;
  mistake?: MistakeRefundView;
  hasReversal?: boolean;
  outRefundNo?: string | null;
}

interface CommerceLicense {
  id: string;
  orderId: string;
  orderStatus?: string | null;
  productId: string;
  planName: string;
  email: string;
  key: string;
  status: string;
  createdAt: string;
}

export default function CommerceManager({
  initialOrders,
  initialLicenses,
}: {
  initialOrders: CommerceOrder[];
  initialLicenses: CommerceLicense[];
}) {
  const locale = useLocale();
  const t = useTranslations('AdminCommercePage');
  const [orders, setOrders] = useState(initialOrders);
  const [licenses, setLicenses] = useState(initialLicenses);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const unresolvedRefund = (status?: string | null) => Boolean(status && ['REQUESTING', 'PROCESSING', 'ABNORMAL', 'UNKNOWN', 'MANUAL_REVIEW'].includes(status));
  const paymentLabels: Record<string, string> = {
    paid: t('status_paid'),
    pending: t('status_pending'),
    failed: t('status_failed'),
    refunded: t('status_refunded'),
    revoked: t('status_revoked'),
  };
  const deliveryLabels: Record<string, string> = {
    emailed: t('delivery_emailed'),
    not_required: t('delivery_not_required'),
    processing: t('delivery_processing'),
    pending: t('delivery_pending'),
    failed: t('delivery_failed'),
  };
  const licenseLabels: Record<string, string> = {
    active: t('license_active'),
    revoked: t('license_revoked'),
  };
  const refundLabels: Record<string, string> = {
    REQUESTING: t('refund_REQUESTING'), PROCESSING: t('refund_PROCESSING'), UNKNOWN: t('refund_UNKNOWN'),
    ABNORMAL: t('refund_ABNORMAL'), SUCCESS: t('refund_SUCCESS'), CLOSED: t('refund_CLOSED'),
    REJECTED: t('refund_REJECTED'), MANUAL_REVIEW: t('refund_MANUAL_REVIEW'),
  };

  const patch = async (body: Record<string, unknown>) => {
    const response = await fetch('/api/admin/commerce', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(30_000),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || t('operationFailed'));
    return data;
  };

  async function refreshOrders(query = filter) {
    const url = query ? `/api/admin/commerce?creemOrder=${encodeURIComponent(query)}` : '/api/admin/commerce';
    const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(15_000) });
    if (!response.ok) throw new Error(t('operationFailed'));
    const data = await response.json();
    setOrders(data.orders);
    setLicenses(data.licenses);
    return data.orders as CommerceOrder[];
  }

  async function lookupOrder(value: string) {
    setBusy('search');
    setError('');
    setNotice('');
    try {
      await refreshOrders(value);
      setSearch(value);
      setFilter(value);
    } catch { setError(t('operationFailed')); }
    finally { setBusy(''); }
  }

  const retryDelivery = async (orderId: string) => {
    setBusy(`order:${orderId}`);
    setError('');
    try {
      await patch({ action: 'retry-delivery', orderId });
      setOrders((current) => current.map((order) => (
        order.id === orderId ? { ...order, deliveryStatus: 'emailed' } : order
      )));
    } catch (operationError) {
      setError(operationError instanceof Error ? operationError.message : t('operationFailed'));
    } finally {
      setBusy('');
    }
  };

  const changeLicenseStatus = async (licenseId: string, status: 'active' | 'revoked') => {
    setBusy(`license:${licenseId}`);
    setError('');
    try {
      await patch({ action: 'set-license-status', licenseId, status });
      setLicenses((current) => current.map((license) => (
        license.id === licenseId ? { ...license, status } : license
      )));
    } catch (operationError) {
      setError(operationError instanceof Error ? operationError.message : t('operationFailed'));
    } finally {
      setBusy('');
    }
  };

  const refundOrder = async (order: CommerceOrder, checkOnly = false) => {
    const orderId = order.id;
    if (!checkOnly && !window.confirm(`${t('refundConfirm')}\n${order.productId} · ${formatOrderAmount(order)}\n${orderId}`)) return;
    setBusy(`refund:${orderId}`);
    setError('');
    setNotice('');
    try {
      const result = await patch({ action: checkOnly ? 'check-refund' : 'refund-order', orderId });
      setOrders((current) => current.map((order) => (
        order.id === orderId ? { ...order, status: result.status === 'refunded' ? 'refunded' : order.status,
          refundStatus: result.status === 'refunded' ? 'SUCCESS' : 'PROCESSING' } : order
      )));
      if (result.status === 'refunded') setLicenses(current => current.map(license => license.orderId === orderId ? { ...license, status: 'revoked', orderStatus: 'refunded' } : license));
      else setNotice(t('refundProcessingNotice'));
      const refreshed = await refreshOrders();
      if (refreshed.some(order => order.id === orderId && order.refundStatus === 'MANUAL_REVIEW')) setNotice(t('refundManualNotice'));
    } catch (operationError) {
      setError(operationError instanceof Error ? operationError.message : t('operationFailed'));
    } finally {
      setBusy('');
    }
  };

  const licenseOrderIds = new Set(licenses.map((license) => license.orderId));
  const orderIds = new Set(orders.map((order) => order.id));

  return (
    <div className="space-y-10">
      {error && (
        <p className="sticky top-20 z-10 rounded-xl border border-red-400/25 bg-[#231015]/95 px-4 py-3 text-sm text-red-200 backdrop-blur-md" role="alert">{error}</p>
      )}
      {notice && <p role="status" className="sticky top-20 z-10 rounded-xl border border-white/15 bg-[#12121a]/95 px-4 py-3 text-sm text-white/80 backdrop-blur-md">{notice}</p>}

      <section id="orders" className="scroll-mt-24">
        <h2 className="t-title-3 mb-4">{t('ordersTitle')}</h2>
        <form className="mb-4 flex flex-wrap items-center gap-2" onSubmit={event => {
          event.preventDefault(); void lookupOrder(search.trim());
        }}>
          <input aria-label={locale === 'en' ? 'Creem order lookup' : '查找 Creem 订单'} value={search}
            onChange={event => setSearch(event.target.value)} maxLength={128}
            placeholder={locale === 'en' ? 'Store or Creem order ID' : '输入商城订单号或 Creem 订单号'}
            className="min-h-11 min-w-0 flex-auto rounded-xl border border-white/15 bg-white/5 px-3 text-base" />
          <button type="submit" disabled={!!busy || !search.trim()} className="min-h-11 rounded-xl border border-white/15 px-4 text-sm disabled:opacity-50">
            {locale === 'en' ? 'Find Creem order' : '查找 Creem 订单'}
          </button>
          {filter && <button type="button" disabled={!!busy} onClick={() => lookupOrder('')} className="min-h-11 px-2 text-sm">
            {locale === 'en' ? 'Show recent' : '返回最近订单'}
          </button>}
        </form>
        {orders.length === 0 ? (
          <p className="py-8 text-center text-sm text-white/45">{t('ordersEmpty')}</p>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => {
              const isGift = order.paymentMethod === PASS_GIFT_PAYMENT_METHOD;
              const isFree = order.paymentMethod === 'free';
              const orderValue = isGift ? t('method_gift') : isFree ? t('method_free') : formatOrderAmount(order);
              const canRetry = order.status === 'paid' && ['pending', 'failed'].includes(order.deliveryStatus);
              const refundPending = unresolvedRefund(order.refundStatus);
              const canRefund = isDomesticPaymentOrder(order) && (order.status === 'paid' || refundPending);
              return (
                <article key={order.id} id={`order-${order.id}`} className="scroll-mt-24 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-white/90">{order.productId} · {order.planName}</p>
                      <p className="t-footnote mt-1 break-all sm:truncate text-white/45">{order.email}</p>
                      <p className="t-footnote mt-1 break-all sm:truncate font-mono text-white/30">{order.id}</p>
                    </div>
                    <span className="font-medium text-white/80">{orderValue}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/50">
                    {!isGift && <>
                      <span>{t('payment')}: {order.status === 'paid' && isFree ? t('completed') : paymentLabels[order.status] ?? order.status}</span>
                      <span>{t('delivery')}: {deliveryLabels[order.deliveryStatus] ?? order.deliveryStatus}</span>
                    </>}
                    <span>{formatAdminTimestamp(order.createdAt, locale)}</span>
                    {order.refundStatus && <span className="text-amber-200">{t('refundState')}: {refundLabels[order.refundStatus] ?? order.refundStatus}</span>}
                    {order.outRefundNo && <span className="break-all font-mono">{order.outRefundNo}</span>}
                    {licenseOrderIds.has(order.id) && (
                      <a href={`#license-order-${encodeURIComponent(order.id)}`} className="text-violet-200 underline decoration-violet-300/30 underline-offset-4 hover:text-violet-100">
                        {t('viewLicense')} →
                      </a>
                    )}
                    {order.paymentMethod === 'creem' && (
                      <div className="basis-full break-all text-white/70">
                        <span className="select-all font-mono">Creem · {order.externalOrderId}</span>
                        {order.status === 'paid' && !order.mistake?.quote && <p className="mt-1">{t(refundPending ? 'creemReviewHint' : 'creemRefundHint')}</p>}
                      </div>
                    )}
                    {canRetry && (
                      <button
                        type="button"
                        disabled={busy === `order:${order.id}`}
                        onClick={() => retryDelivery(order.id)}
                        className="ml-auto min-h-11 rounded-lg bg-violet-600 px-3 py-1.5 font-medium text-white transition-colors hover:bg-violet-500 disabled:opacity-50"
                      >
                        {busy === `order:${order.id}` ? t('retrying') : t('retryDelivery')}
                      </button>
                    )}
                    {canRefund && (
                      <div className="ml-auto flex flex-wrap justify-end gap-3">
                        <button
                          type="button"
                          disabled={busy === `refund:${order.id}`}
                          onClick={() => refundOrder(order, refundPending)}
                          className={`min-h-11 rounded-lg border px-3 py-1.5 font-medium transition-colors disabled:opacity-50 ${
                            refundPending ? 'border-white/15 text-white/80 hover:bg-white/10' : 'border-red-500/30 text-red-300 hover:bg-red-500/10'
                          }`}
                        >
                          {busy === `refund:${order.id}` ? t('updating') : refundPending ? t('checkRefund') : t('refundOrder')}
                        </button>
                        {['UNKNOWN', 'REQUESTING'].includes(order.refundStatus ?? '') && (
                          <button
                            type="button"
                            disabled={busy === `refund:${order.id}`}
                            onClick={() => refundOrder(order)}
                            className="min-h-11 rounded-lg border border-red-500/30 px-3 py-1.5 font-medium text-red-300 disabled:opacity-50"
                          >
                            {t('retryRefund')}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  {order.paymentMethod === 'creem' && order.mistake && (
                    <CreemMistakeRefund orderId={order.id} view={order.mistake} en={locale === 'en'}
                      paid={order.status === 'paid'} hasReceipt={!!order.hasReversal} onUpdated={async () => { await refreshOrders(); }} />
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section id="licenses" className="scroll-mt-24">
        <h2 className="t-title-3 mb-4">{t('licensesTitle')}</h2>
        {licenses.length === 0 ? (
          <p className="py-8 text-center text-sm text-white/45">{t('licensesEmpty')}</p>
        ) : (
          <div className="space-y-3">
            {licenses.map((license) => {
              const nextStatus = license.status === 'active' ? 'revoked' : 'active';
              return (
                <article key={license.id} id={`license-order-${license.orderId}`} className="scroll-mt-24 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-white/90">{license.productId} · {license.planName}</p>
                      <p className="t-footnote mt-1 break-all sm:truncate text-white/45">{license.email}</p>
                      <p className="t-footnote mt-1 break-all sm:truncate font-mono text-emerald-400/70 select-all">{license.key}</p>
                    </div>
                    <span className={license.status === 'active' ? 'text-emerald-400' : 'text-red-400'}>
                      {licenseLabels[license.status] ?? license.status}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    {orderIds.has(license.orderId) ? (
                      <a href={`#order-${encodeURIComponent(license.orderId)}`} className="text-xs text-violet-200 underline decoration-violet-300/30 underline-offset-4 hover:text-violet-100">
                        ← {t('viewOrder')}
                      </a>
                    ) : <span />}
                    {license.orderStatus === 'refunded' && nextStatus === 'active' ? (
                      <span className="text-xs text-white/60">{t('refundLicenseLocked')}</span>
                    ) : (
                      <button
                        type="button"
                        disabled={busy === `license:${license.id}`}
                        onClick={() => changeLicenseStatus(license.id, nextStatus)}
                        className="min-h-11 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.06] disabled:opacity-50"
                      >
                        {busy === `license:${license.id}`
                          ? t('updating')
                          : nextStatus === 'active' ? t('activate') : t('revoke')}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
