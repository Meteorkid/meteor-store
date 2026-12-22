import { formatMinor, type RefundBreakdown } from '@/lib/creem-refunds/money';

export default function CreemRefundAmounts({ amounts, en }: { amounts: RefundBreakdown; en: boolean }) {
  const { currency, paidMinor, feeMinor, refundMinor } = amounts;
  return <dl className="divide-y divide-white/10 rounded-2xl border border-white/15 bg-white/[0.04] px-4 text-sm text-white/80">
    <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
      <dt>{en ? 'Amount paid' : '原币实付'}</dt>
      <dd className="tabular-nums">{formatMinor(paidMinor, currency)}</dd>
    </div>
    <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
      <dt>{en ? 'Non-refundable Creem fee' : 'Creem 实际不退手续费'}</dt>
      <dd className="tabular-nums">− {formatMinor(feeMinor, currency)}</dd>
    </div>
    <div className="flex flex-wrap items-baseline justify-between gap-2 py-4 font-semibold text-white">
      <dt>{en ? 'Refund to original payment method' : '原路退回金额'}</dt>
      <dd className="text-xl tabular-nums">{formatMinor(refundMinor, currency)}</dd>
    </div>
  </dl>;
}
