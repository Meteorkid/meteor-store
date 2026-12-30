import { Link } from '@/i18n/navigation';
import { usdLabel, usdOfferView, type UsdOfferView } from '@/lib/pricing/display';
import { priceLabels, type UsdPrice } from '@/lib/pricing/model';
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

/** 卡片购买只提交站内商品标识和当前美分报价，不经过人民币支付弹窗。 */
export function CreemOfferCard({ id, offer, features }: {
  id: Offer['productId'];
  offer: UsdOfferView;
  features?: string[];
}) {
  const title = priceLabels[id].en;
  const button = 'mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full px-4 text-sm font-semibold';
  const { status, href } = offer;
  const anchor = id === 'mac-desktop-bundle' ? 'bundle' : id === 'meteor-pass' ? 'pass' : undefined;
  return <article id={anchor} data-usd-offer={id} className="flex scroll-mt-24 min-w-0 flex-col rounded-3xl border border-[var(--site-border)] bg-[var(--site-panel)] p-5">
    <div className="flex items-center gap-3 sm:flex-col sm:items-start">
      <OfferMark id={id} />
      <h3 className="t-title-4 text-balance">{title}</h3>
    </div>
    {features
      ? <ul className="mt-4 flex-1 space-y-2 text-sm leading-6 text-white/75">
          {features.map(feature => <li key={feature} className="flex gap-2">
            <span aria-hidden="true" className="text-[color:var(--site-accent)]">✓</span>{feature}
          </li>)}
        </ul>
      : <p className="mt-3 flex-1 text-sm leading-6 text-white/70">{summaries[id]}</p>}
    <p className="mt-5 flex flex-wrap items-baseline gap-2">
      {offer.original && <s className="text-white/65">{usdLabel(offer.original)}</s>}
      <span className="t-title-2 tabular-nums">{status === 'unavailable' ? 'Unavailable' : status === 'free' ? 'Free' : status === 'updating' ? 'Updating…' : usdLabel(offer.amount)}</span>
      <span className="t-footnote text-white/70">{features ? 'USD · Lifetime' : 'Lifetime'}</span>
    </p>
    {offer.owned ? (
      <Link href="/account#software-licenses" className={`${button} bg-[var(--site-choice)] text-white`}>View your license</Link>
    ) : status === 'free' ? (
      <Link href={id === 'mac-desktop-bundle' ? '/pricing?currency=CNY#bundle' : `/products/${id}#pricing`} className={`${button} bg-[var(--site-choice)] text-white`}>View free licenses</Link>
    ) : offer.verificationFailed ? (
      <p role="status" className="mt-5 text-sm leading-6 text-amber-200">Could not verify your licenses. Refresh this page to retry.</p>
    ) : href ? (
      <a href={href} rel="noreferrer" aria-label={`Buy ${title}`} className={`${button} bg-[var(--site-accent)] text-black hover:brightness-110`}>Buy now</a>
    ) : (
      <button type="button" disabled aria-label={`Buy ${title} — card checkout unavailable`} className={`${button} cursor-not-allowed border border-white/15 bg-white/5 text-white/70`}>Card checkout unavailable</button>
    )}
  </article>;
}

export function CreemTerms() {
  return <p className="text-sm leading-6 text-white/75">
    One-time payment via Creem. Taxes may apply. Your activation code will be emailed to you.
    {' '}For eligible international purchases made by mistake, a refund may exclude Creem’s actual non-refundable fee. You’ll review and approve the exact amount first. <Link className="underline underline-offset-4" href="/refund#international">Refund policy</Link>
  </p>;
}

/** 服务端渲染：配置缺失、串产品或授权服务关闭时不下发付款链接。 */
export default function CreemPricing({ freeLicensing, freeIds = [], prices, unavailable = [], owned = [] }: {
  owned?: string[] | null;
  freeLicensing: boolean;
  freeIds?: string[];
  unavailable?: string[];
  prices: Record<string, UsdPrice>;
}) {
  const ready = canDeliverCreem();
  const book = { usd: prices, siteFree: freeLicensing, freeIds, unavailable };
  return (
    <section id="international" aria-labelledby="international-title" className="mx-auto mb-12 max-w-6xl scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id="international-title" className="t-title-2">Lifetime licenses in USD</h2>
        <Link href="/pricing?currency=CNY" className="inline-flex min-h-11 items-center text-sm text-[color:var(--site-accent)] underline underline-offset-4">View CNY plans →</Link>
      </div>
      <p className="mt-2 text-sm leading-6 text-white/80">7-day free trial · Up to 3 devices per app · 180 days of support</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CREEM_PRODUCTS.map(({ productId }) => (
          <CreemOfferCard key={productId} id={productId} offer={usdOfferView(productId, book, ready, owned)} />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-white/75">
        <div className="max-w-3xl"><CreemTerms /></div>
        <Link href="/student" className="inline-flex min-h-11 items-center text-[color:var(--site-accent)] underline underline-offset-4">Free Student Plan →</Link>
      </div>
    </section>
  );
}
