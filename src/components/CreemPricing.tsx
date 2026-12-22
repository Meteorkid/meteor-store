import { Link } from '@/i18n/navigation';
import { isFreeProduct, priceLabels, type UsdPrice } from '@/lib/pricing/model';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { canDeliverCreem } from '@/lib/pricing/availability';
import ProductLogo from './ProductLogo';

type Offer = typeof CREEM_PRODUCTS[number];

const summaries: Record<Offer['productId'], string> = {
  xnook: 'Quick access to files, media and everyday Mac tools.',
  xisland: 'Monitor coding agents and respond to approval requests on your Mac.',
  'mac-desktop-bundle': 'Both XNook and XIsland, with a separate activation code for each app.',
  'meteor-pass': 'Both desktop apps plus future personal tools in the XIsland line.',
};

function OfferMark({ id }: { id: Offer['productId'] }) {
  if (id === 'meteor-pass') return (
    <svg aria-hidden="true" className="size-10 text-[color:var(--site-accent)]" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="20" cy="20" r="17" /><path d="M20 7c1 9 4 12 13 13-9 1-12 4-13 13-1-9-4-12-13-13 9-1 12-4 13-13Z" fill="currentColor" />
    </svg>
  );
  const apps = id === 'mac-desktop-bundle' ? ['xnook', 'xisland'] : [id];
  return <div className="flex items-center -space-x-2">
    {apps.map(app => <ProductLogo key={app} src={`/products/${app}/logo.webp`} size={40} />)}
  </div>;
}

/** 服务端渲染：配置缺失、串产品或授权服务关闭时不下发付款链接。 */
export default function CreemPricing({ freeLicensing, freeIds = [], prices, unavailable = [] }: {
  freeLicensing: boolean;
  freeIds?: string[];
  unavailable?: string[];
  prices: Record<string, UsdPrice>;
}) {
  const ready = canDeliverCreem();
  const button = 'mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full px-4 text-sm font-semibold';
  return (
    <section id="international" aria-labelledby="international-title" className="mx-auto mb-12 max-w-6xl scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="international-title" className="t-title-2">Lifetime licenses in USD</h2>
        <a href="#pricing" className="inline-flex min-h-11 items-center text-sm text-[color:var(--site-accent)] underline underline-offset-4">View CNY plans ↓</a>
      </div>
      <p className="mt-2 text-sm leading-6 text-white/80">7-day free trial · Up to 3 devices per app · 180 days of support</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CREEM_PRODUCTS.map(offer => {
          const title = priceLabels[offer.productId].en;
          const price = prices[offer.productId];
          if (!price) return null;
          const blocked = unavailable.includes(offer.productId);
          const free = !blocked && isFreeProduct(offer.productId, freeLicensing, freeIds);
          // 点击时再核对报价，避免已打开的旧标签页跳向涨价或已停用的收银台。
          const link = ready && !blocked && !free && price.url
            ? `/api/payment/creem?product=${offer.productId}&amount=${price.amount}`
            : undefined;
          return (
            <article key={offer.productId} className="flex min-w-0 flex-col rounded-3xl border border-[var(--site-border)] bg-[var(--site-panel)] p-5">
              <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                <OfferMark id={offer.productId} />
                <h3 className="t-title-4 text-balance">{title}</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-white/70">{summaries[offer.productId]}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-2">
                {!blocked && !free && !price.pending && price.original && <s className="text-white/65">${(price.original / 100).toFixed(2)}</s>}
                <span className="t-title-2 tabular-nums">{blocked ? 'Unavailable' : free ? 'Free' : price.pending ? 'Updating…' : `$${(price.amount / 100).toFixed(2)}`}</span>
                <span className="t-footnote text-white/70">Lifetime</span>
              </p>
              {free ? (
                <a href={offer.productId === 'mac-desktop-bundle' ? '#bundle' : `/en/products/${offer.productId}#pricing`} className={`${button} bg-[var(--site-choice)] text-white`}>View free licenses</a>
              ) : link ? (
                <a href={link} rel="noreferrer" aria-label={`Buy ${title}`} className={`${button} bg-[var(--site-accent)] text-black hover:brightness-110`}>Buy now</a>
              ) : (
                <button type="button" disabled aria-label={`Buy ${title} — card checkout unavailable`} className={`${button} cursor-not-allowed border border-white/15 bg-white/5 text-white/70`}>Buy · Coming soon</button>
              )}
            </article>
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-white/75">
        <p className="max-w-3xl leading-6">Card payments use Creem. Taxes may apply. We’ll send your activation codes to your checkout email.</p>
        <p className="basis-full">For eligible international purchases made by mistake, a refund may exclude Creem’s actual non-refundable fee. You’ll review and approve the exact amount first. <Link className="underline underline-offset-4" href="/refund">Refund policy</Link></p>
        <Link href="/student" className="inline-flex min-h-11 items-center text-[color:var(--site-accent)] underline underline-offset-4">Free Student Plan →</Link>
      </div>
    </section>
  );
}
