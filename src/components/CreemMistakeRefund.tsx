'use client';

import { useState, type FormEvent } from 'react';
import type { MistakeRefundView } from '@/lib/creem-refunds/service';
import { formatMinor, netRefund, parseMinor } from '@/lib/creem-refunds/money';
import CreemRefundAmounts from './CreemRefundAmounts';

interface Props {
  orderId: string;
  view: MistakeRefundView;
  paid: boolean;
  hasReceipt: boolean;
  en: boolean;
  onUpdated(): Promise<void>;
}

export default function CreemMistakeRefund({ orderId, view, paid, hasReceipt, en, onUpdated }: Props) {
  const { country, currency, paidMinor, quote } = view;
  const [fee, setFee] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const tr = (zh: string, english: string) => en ? english : zh;
  const canOffer = paid && !hasReceipt && view.canOffer;
  const current = quote && !['cancelled', 'declined'].includes(quote.status) ? quote : null;
  const feeMinor = current?.feeMinor ?? parseMinor(fee, currency);
  const refundMinor = feeMinor && netRefund(paidMinor, feeMinor);
  const label = formatMinor(paidMinor, currency);
  const primary = 'min-h-11 rounded-xl bg-white/90 px-4 font-medium text-black disabled:opacity-40';
  const field = 'mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-white/15 bg-black/25 px-3 text-base text-white';
  const treatment = {
    pending: tr('等待买家确认', 'Waiting for buyer'),
    approved: tr('买家已同意，尚未退款', 'Accepted, refund not yet sent'),
    declined: tr('买家已拒绝', 'Declined by buyer'),
    cancelled: tr('明细已作废', 'Offer cancelled'),
    processing: tr('正在核对 Creem 退款', 'Reconciling Creem refund'),
    settled: tr('已按确认金额退款并撤销授权', 'Agreed refund confirmed and license revoked'),
  };
  async function refresh() {
    setBusy(true);
    setNotice('');
    try { await onUpdated(); }
    catch { setNotice(tr('读取最新状态失败，请稍后重试。', 'Could not refresh. Try again later.')); }
    finally { setBusy(false); }
  }

  async function act(action: string, data: Record<string, unknown> = {}) {
    if (busy) return;
    setBusy(true);
    setNotice('');
    try {
      const response = await fetch('/api/admin/creem-refunds', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, orderId, ...(action === 'offer' ? {} : { quoteId: quote?.id }), ...data }),
        signal: AbortSignal.timeout(30000),
      });
      const result = await response.json();
      if (!response.ok) {
        const errors: Record<string, string> = {
          'wrong-transaction': tr('交易号与本订单不符，请核对原始账单。', 'The transaction ID does not match this order.'),
          'invalid-amount': tr('请核对扣款币种、实付金额及账单费用。', 'Check the currency, amount paid and fee.'),
          'email-failed': tr('邮件未能送达，请刷新后重新发送。', 'Email failed. Refresh to send a new offer.'),
          mismatch: tr('退款回执不匹配，请人工核对，勿重复退款。', 'Receipt mismatch. Check Creem before taking further action.'),
          'existing-quote': tr('已有待处理的退款明细，请刷新。', 'An offer already exists. Refresh the order.'),
        };
        setNotice(errors[result.error] ?? tr('当前无法执行，请刷新并核对订单及退款记录。', 'Check the current order and refund history, then refresh.'));
        return;
      }
      setFee('');
      await onUpdated();
    } catch {
      setNotice(tr('暂时无法确认操作结果。请刷新订单，切勿重复退款。', 'Status unknown. Refresh the order. Do not issue another refund.'));
    } finally { setBusy(false); }
  }

  function offer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!refundMinor) return;
    void act('offer', {
      requestedAt: view.requestedAt ?? new Date(String(data.get('requestedAt'))).toISOString(),
      reason: 'mistake', fee, paid: data.get('paid'), currency, billReference: data.get('billReference'),
      verifiedFee: data.has('verifiedFee'), eligibleOverseas: data.has('eligibleOverseas'), voluntaryOnly: data.has('voluntaryOnly'),
    });
  }

  if (current?.needsReview && current.status === 'settled') return <p role="alert" className="mt-3 text-sm text-amber-200">
    {tr('结案后收到新的退款或争议，原净额已隐藏。请核对 Creem 账单。', 'A further refund or dispute needs review. Verify the final amount in Creem.')}
  </p>;
  if (!paid && current?.status !== 'settled') return null;
  if (!canOffer && !quote) return <p className="mt-3 text-sm text-white/65">{tr('此订单不可发起扣费误购退款。', 'This order is not eligible for a fee deduction.')}</p>;
  return <details className="mt-4 scroll-mt-24 rounded-2xl border border-white/10 bg-black/10 px-4 text-sm text-white/85" open={!!current}>
    <summary className="cursor-pointer py-3 font-medium">{tr('Creem 误购退款', 'Creem mistaken purchase')} · {quote ? treatment[quote.status] : label}</summary>
    <div className="space-y-4 pb-4">
      <p className="text-white/65">{tr('账单地区', 'Billing country')} {country} · {tr('原币实付', 'Amount paid')} {label}</p>
      {feeMinor && refundMinor ? <CreemRefundAmounts amounts={{ currency, paidMinor, feeMinor, refundMinor }} en={en} /> : null}
      {canOffer && <form onSubmit={offer} className="space-y-3">
        <p>{tr('只录入这笔账单中明确不退的手续费。无法核实、币种不同或费用会返还时，请勿扣费。', 'Use only the actual fee Creem retains. Do not deduct an unknown, refundable or cross-currency fee.')}</p>
        {view.requestedAt ? <p>{tr('首次申请时间', 'First request')} · {view.requestedAt}</p> :
          <label className="block">{tr('买家首次申请时间（按邮件时间，当前时区）', 'First request received (email timestamp, your local time)')}
            <input type="datetime-local" name="requestedAt" step="1" className={field} required />
            <span className="mt-1 block text-xs text-white/65">{tr('支付时间', 'Purchase time')} · {new Date(view.purchasedAt).toLocaleString(en ? 'en-US' : 'zh-CN', { timeZone: 'UTC', dateStyle: 'medium', timeStyle: 'long' })}</span>
          </label>}
        <div className="grid gap-3 sm:grid-cols-3">
          <label>{tr('复核实付', 'Verify payment')} ({currency})<input className={field} name="paid" inputMode="decimal" required maxLength={16} /></label>
          <label>{tr('实际不退费用', 'Retained fee')} ({currency})<input className={field} name="fee" inputMode="decimal" required maxLength={16} value={fee} onChange={e => setFee(e.target.value)} /></label>
          <label>{tr('账单原交易号', 'Creem transaction ID')}<input className={field} name="billReference" required maxLength={128} placeholder="tran_…" /></label>
        </div>
        {fee && !refundMinor && <p role="alert">{tr('费用应大于零且低于原币实付，按币种精度输入。', 'The fee must be positive and below the amount paid, in the original currency.')}</p>}
        {[
          ['voluntaryOnly', tr('已核实是 7 天内未激活的自愿误购，不涉及法定退款、未交付、重大缺陷或重复扣款。', 'Verified unused purchase by mistake within 7 days, not a statutory refund, non-delivery, qualifying defect or duplicate charge.')],
          ['eligibleOverseas', tr('已核实买家在境外，当地规则及 Creem 允许本次扣费。', 'Verified international buyer and permission under applicable law and Creem terms.')],
          ['verifiedFee', tr('已核对原交易、币种和账单。本笔费用由 Creem 实际扣留，没有加收其他费用。', 'The original charge, currency and actual retained fee match Creem’s statement. No markup.')],
        ].map(([name, title]) => <label key={name} className="flex min-h-11 cursor-pointer items-start gap-3 leading-6">
          <input name={name} type="checkbox" required className="mt-0.5 size-5 shrink-0" />{title}
        </label>)}
        <button disabled={busy || !refundMinor} className={primary}>{tr('发送明细给买家确认', 'Email offer to buyer')}</button>
      </form>}
      {current && ['pending', 'approved'].includes(current.status) && <>
        <p className="text-white/65">{tr('明细有效期至', 'Offer expires')} {new Date(current.expiresAt).toLocaleString(en ? 'en-US' : 'zh-CN', { timeZone: 'UTC', dateStyle: 'medium', timeStyle: 'long' })}</p>
        {current.status === 'approved' && (!current.canStart || hasReceipt) && <p>{tr('已激活、已过期或存在其他回执，请人工核对。','Activation, expiry or another receipt requires manual review.')}</p>}
        <div className="flex flex-wrap gap-3">
          {current.canStart && !hasReceipt && <button type="button" disabled={busy} className={primary}
            onClick={() => { if (window.confirm(tr('确认由你接手在 Creem 办理？本按钮不会划款。', 'Take responsibility for issuing this refund in Creem? This button does not move funds.'))) void act('start'); }}>
            {tr('领取办理，准备在 Creem 退款', 'Prepare manual refund in Creem')}
          </button>}
          <button type="button" disabled={busy} className="min-h-11 rounded-xl border border-white/20 px-4" onClick={() => {
            if (window.confirm(tr('作废后原确认链接将失效。', 'Cancel this offer and invalidate its link?'))) void act('cancel');
          }}>{tr('作废明细', 'Cancel offer')}</button>
        </div>
      </>}
      {current?.status === 'processing' && !current.handling && <p>
        {tr('其他管理员已领取，当前只读。请勿重复退款。', 'Another administrator is handling this refund. Do not issue it again.')}
      </p>}
      {current?.status === 'processing' && current.handling && <>
        {current.needsReview && <p role="alert" className="font-medium text-amber-200">
          {tr('回执不符，已保留原授权并转人工核对。仅可更正退款编号，禁止重复退款。', 'Receipt mismatch. Access remains active pending review. Only correct the refund ID. Do not refund again.')}
        </p>}
        {!current.needsReview && <p className="leading-6 text-amber-200">{hasReceipt
          ? tr('已收到回执，请核对实际退款金额和退款编号。切勿再次退款。', 'A receipt arrived. Verify the amount and refund ID. Do not refund again.')
          : current.refundId
            ? tr('已登记退款编号，等待核对成功回执。切勿重复退款。', 'Refund ID registered. Awaiting a matching receipt. Do not refund again.')
            : tr('先核查 Creem 账单和已有退款。仅在未退款时按上方金额办理一次部分退款，再登记退款编号。', 'Check Creem for existing refunds first. If no refund exists, issue one partial refund for the agreed amount, then register its ID.')}</p>}
        {current.refundId && <p className="break-all font-mono">{current.refundId}</p>}
        {(!current.refundId || hasReceipt) && <form className="space-y-3" onSubmit={event => {
          event.preventDefault();
          const refundId = new FormData(event.currentTarget).get('refundId');
          void act('register', { refundId });
        }}>
          <label>{tr('Creem 退款编号', 'Creem refund ID')}<input className={field} placeholder="ref_…" name="refundId" required maxLength={128} /></label>
          <button disabled={busy} className={primary}>{tr('登记并核对回执', 'Register and reconcile')}</button>
        </form>}
        {!current.refundId && !hasReceipt && <button type="button" disabled={busy} className="min-h-11 rounded-xl border border-white/20 px-4"
          onClick={() => {
            if (window.confirm(tr('请先在 Creem 确认从未申请退款，且没有在途退款。确定后作废明细，恢复新激活。', 'Confirm in Creem that no refund was issued or is pending. Cancel this offer and restore activation?'))) {
              void act('release', { noRefundIssued: true });
            }
          }}>{tr('核实未退款，撤销办理', 'Cancel after verifying no refund')}</button>}
      </>}
      {current && current.status !== 'settled' && <button type="button" disabled={busy} onClick={refresh}
        className="min-h-11 text-white/75 underline underline-offset-4">{tr('刷新处理进度', 'Refresh status')}</button>}
      {notice && <p role="alert" className="text-amber-200">{notice}</p>}
    </div>
  </details>;
}
