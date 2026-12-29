import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentCreemOffer } from '@/lib/creem-refunds/checkout';
import { DISCLOSURE_VERSION } from '@/lib/creem-refunds/terms';
import { priceLabels } from '@/lib/pricing/model';
import { formatMinor } from '@/lib/creem-refunds/money';

export const metadata = { title: 'Review your order · Meteor Store', robots: { index: false, follow: false } };

export default async function CheckoutReview({ searchParams }: {
  searchParams: Promise<{ product?: string; amount?: string }>;
}) {
  const params = await searchParams;
  const offer = await currentCreemOffer(params.product ?? null, params.amount ?? null);
  if (!offer) redirect('/en/pricing?updated=1#international');
  const { product, amount } = offer;
  const name = priceLabels[product.productId].en;
  return <main className="mx-auto max-w-xl px-5 py-14 text-white">
    <Link className="text-sm text-white/70 hover:underline" href="/en/pricing#international">← Back to pricing</Link>
    <h1 className="mt-7 text-3xl font-semibold">Review your order</h1>
    <div className="my-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-5">
      <div><h2 className="text-lg font-semibold">{name}</h2><p className="mt-1 text-sm text-white/70">Lifetime license · One-time payment</p></div>
      <strong className="text-xl tabular-nums">{formatMinor(amount, 'USD')}</strong>
    </div>
    <p className="text-sm leading-6 text-white/75">Creem shows your final total, including any taxes or currency conversion, before you pay.</p>
    <form action="/api/payment/creem" method="post" className="mt-6 space-y-5">
      <input type="hidden" name="product" value={product.productId} />
      <input type="hidden" name="amount" value={amount} />
      <label className="block text-sm font-medium">Email for your activation code
        <input name="email" type="email" autoComplete="email" required maxLength={254}
          className="mt-2 block min-h-12 w-full rounded-xl border border-white/20 bg-black/25 px-4 text-base" />
        <span className="mt-2 block text-xs font-normal leading-5 text-white/70">We’ll prefill this email at Creem so you don’t have to type it twice. Later, sign up and verify the same email on Meteor Store anytime to view your code or unbind devices.</span>
      </label>
      <div className="space-y-3 rounded-2xl border border-white/15 p-5 text-sm leading-6 text-white/80">
        <h2 className="font-semibold text-white">If you buy by mistake</h2>
        <p>Contact us within 7 days and leave the license unused. For eligible international purchases, a voluntary refund may be reduced by the actual processing fee Creem keeps. You’ll see the exact fee and refund amount by email and must approve them before we proceed.</p>
        <p>No deduction applies to statutory refunds, failed delivery, qualifying defects or duplicate charges. Your legal rights are unaffected.</p>
        <Link className="inline-block underline underline-offset-4" target="_blank" rel="noopener noreferrer" href="/en/refund#international">Read the refund policy</Link>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-white">
          <input type="checkbox" name="policy" autoComplete="off" value={DISCLOSURE_VERSION} required className="mt-1 size-5 shrink-0" />
          I understand the mistaken-purchase terms and will use this email at checkout.
        </label>
      </div>
      <button type="submit" className="min-h-12 w-full rounded-full bg-[var(--site-accent)] px-5 font-semibold text-black">Continue to Creem →</button>
    </form>
  </main>;
}
