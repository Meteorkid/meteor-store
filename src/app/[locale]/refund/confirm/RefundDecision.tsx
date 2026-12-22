'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import CreemRefundAmounts from '@/components/CreemRefundAmounts';
import type { RefundReview } from '@/lib/creem-refunds/money';
import { priceLabels } from '@/lib/pricing/model';

type State = 'loading' | 'pending' | 'approved' | 'declined' | 'unavailable' | 'failed';

async function respond(body: object) {
  const response = await fetch('/api/refund/creem', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(15000),
  });
  if (response.status === 400 || response.status === 409) return { status: 'unavailable' as const };
  if (!response.ok) throw new Error('Request failed');
  return response.json() as Promise<{ status: 'pending' | 'approved' | 'declined'; details: RefundReview }>;
}

export default function RefundDecision({ en }: { en: boolean }) {
  const secret = useRef('');
  const [state, setState] = useState<State>('loading');
  const [details, setDetails] = useState<RefundReview | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    // 在同一标签页再次打开邮件链接时，浏览器可能只改变片段。重新读取，不能沿用上一笔的确认状态。
    const reopen = () => {
      if (new URLSearchParams(window.location.hash.slice(1)).has('token')) window.location.reload();
    };
    window.addEventListener('hashchange', reopen);
    return () => window.removeEventListener('hashchange', reopen);
  }, []);

  useEffect(() => {
    let active = true;
    if (!secret.current) {
      secret.current = new URLSearchParams(window.location.hash.slice(1)).get('token') ?? '';
      if (window.location.hash) history.replaceState(history.state, '', window.location.pathname);
    }
    // 读取明细不代表确认，邮件预览器或重复打开不会改变退款状态。
    respond({ action: 'review', token: secret.current }).then(result => {
      if (!active) return;
      if (result.status === 'pending') setDetails(result.details);
      setState(result.status);
    }).catch(() => { if (active) setState('failed'); });
    return () => { active = false; };
  }, [retry]);

  async function choose(approve: boolean) {
    if (busy || state !== 'pending' || !details || (approve && !confirmed)) return;
    setBusy(true);
    const { quoteId, paidMinor, feeMinor, refundMinor, currency } = details;
    try {
      const token = secret.current;
      const result = await respond(approve
        ? { action: 'approve', token, quoteId, confirmed, paidMinor, feeMinor, refundMinor, currency }
        : { action: 'decline', token, quoteId });
      setState(result.status);
      secret.current = '';
    } catch {
      setState('failed');
      setConfirmed(false);
    } finally { setBusy(false); }
  }

  const button = 'min-h-12 rounded-xl px-5 font-medium disabled:opacity-40';
  const message = {
    loading: en ? 'Loading refund details…' : '正在读取退款明细…',
    unavailable: en ? 'This link has expired, has been used or is no longer available. Contact support to check your request.' : '确认链接已过期、已使用或已失效，请联系支持核对退款进度。',
    failed: en ? 'Could not check the latest status. Please try again.' : '暂时无法核对最新状态，请重试。',
    approved: en ? 'You accepted the refund amount. Your request is awaiting processing in Creem. No funds have moved as a result of this click.' : '你已确认退款金额，等待商家在 Creem 办理。本次确认不会直接划款。',
    declined: en ? 'You declined the offer. No refund has been initiated and your license remains unchanged.' : '你已拒绝本次方案。未发起退款，原授权不变。',
    pending: '',
  };

  return <div className="space-y-5">
    <h1 className="text-3xl font-semibold">{en ? 'Review your refund' : '核对退款明细'}</h1>
    {state !== 'pending' && <p role="status" className="leading-7 text-white/80">{message[state]}</p>}
    {state === 'failed' && <button className={`${button} border border-white/20`} onClick={() => {
      setState('loading'); setRetry(n => n + 1);
    }}>{en ? 'Check again' : '重新核对'}</button>}
    {details && ['pending', 'approved'].includes(state) && <>
      <div>
        <p className="font-medium">{priceLabels[details.productId]?.[en ? 'en' : 'zh'] ?? details.productId}</p>
        <p className="mt-1 break-all font-mono text-xs text-white/55">{details.orderId}</p>
      </div>
      <CreemRefundAmounts amounts={details} en={en} />
    </>}
    {state === 'pending' && details && <>
      <p className="text-sm leading-6 text-white/75">{en
        ? 'This offer is for a mistaken purchase. The fee is what Creem retains on this transaction. Declining leaves your order unchanged. Your statutory rights are unaffected.'
        : '本方案仅针对误购，列出的费用为 Creem 对本笔交易实际不退还的手续费。拒绝不会影响原订单，你的法定权利不受影响。'}</p>
      <p className="text-sm text-white/70">{en ? 'Offer expires ' : '确认有效期至 '}{new Date(details.expiresAt).toLocaleString(en ? 'en-US' : 'zh-CN', { dateStyle: 'medium', timeStyle: 'long' })}</p>
      <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6">
        <input type="checkbox" checked={confirmed} disabled={busy} onChange={e => setConfirmed(e.target.checked)} className="mt-1 size-5 shrink-0" />
        {en ? 'I agree to this fee and refund amount. New activations will pause during processing. The license ends when the refund succeeds.'
          : '我接受以上手续费和退款金额，并知悉商家办理期间将暂停本单新激活，退款成功后本单授权终止。'}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className={`${button} flex-1 bg-[var(--site-accent)] text-black`} disabled={!confirmed || busy} onClick={() => choose(true)}>
          {en ? 'Accept refund amount' : '确认退款金额'}
        </button>
        <button type="button" disabled={busy} className={`${button} border border-white/20`} onClick={() => choose(false)}>
          {en ? 'Decline offer' : '拒绝本次方案'}
        </button>
      </div>
    </>}
    <Link href={en ? '/en/refund' : '/zh/refund'} className="inline-block text-sm text-white/70 underline underline-offset-4">{en ? 'Refund policy and support' : '退款政策与联系方式'}</Link>
  </div>;
}
