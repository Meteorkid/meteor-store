import RefundDecision from './RefundDecision';

export const metadata = {
  title: 'Refund review · Meteor Store',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

export default async function RefundConfirmation({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <main className="mx-auto max-w-xl px-5 py-16 text-white">
    <div className="mb-8 text-sm font-semibold uppercase tracking-widest text-white/60">Meteor Store</div>
    <RefundDecision en={locale === 'en'} />
  </main>;
}
