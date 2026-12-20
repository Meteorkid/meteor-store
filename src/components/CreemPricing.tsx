import { Link } from '@/i18n/navigation';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { isEmailDeliveryConfigured } from '@/lib/email';
import { isSoftwareLicensingEnabled } from '@/lib/software-licenses/config';
import { getSoftwareSigningKey } from '@/lib/software-licenses/lease';
import ProductLogo from './ProductLogo';

type Offer = typeof CREEM_PRODUCTS[number];

const details = {
  xnook: { title: 'XNook', summary: 'Quick access to files, media and everyday Mac tools.' },
  xisland: { title: 'XIsland', summary: 'Monitor coding agents and respond to approval requests on your Mac.' },
  'mac-desktop-bundle': { title: 'Mac Desktop Efficiency Bundle', summary: 'Both XNook and XIsland, with a separate activation code for each app.' },
  'meteor-pass': { title: 'Meteor Pass', summary: 'Both desktop apps plus future personal tools in the XIsland line.' },
} satisfies Record<Offer['productId'], { title: string; summary: string }>;

// 只接受店铺实际提供的 Share 地址，不用产品 ID 生成兜底链接。
function paymentLink(offer: Offer): string | undefined {
  const key = offer.productId.toUpperCase().replaceAll('-', '_');
  const value = process.env[`CREEM_PAYMENT_LINK_${key}`]?.trim();
  if (!value || !/^https:\/\/(?:www\.)?creem\.io\/payment\/prod_[a-zA-Z0-9]+\/?$/.test(value)) return;
  if (new URL(value).pathname.replace(/\/$/, '') === `/payment/${offer.creemProductId}`) return value;
}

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

function canDeliver(): boolean {
  if (!process.env.CREEM_WEBHOOK_SECRET?.trim() || !isSoftwareLicensingEnabled() || !isEmailDeliveryConfigured()) return false;
  try {
    getSoftwareSigningKey();
    return true;
  } catch {
    return false;
  }
}

/** 服务端渲染：配置缺失、串产品或授权服务关闭时不下发付款链接。 */
export default function CreemPricing({ freeLicensing }: { freeLicensing: boolean }) {
  const ready = canDeliver();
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
          const { title, summary } = details[offer.productId];
          const free = freeLicensing && offer.productId !== 'meteor-pass';
          const link = ready && !free ? paymentLink(offer) : undefined;
          return (
            <article key={offer.productId} className="flex min-w-0 flex-col rounded-3xl border border-[var(--site-border)] bg-[var(--site-panel)] p-5">
              <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                <OfferMark id={offer.productId} />
                <h3 className="t-title-4 text-balance">{title}</h3>
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-white/70">{summary}</p>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="t-title-2 tabular-nums">${(offer.amountMinor / 100).toFixed(2)}</span>
                <span className="t-footnote text-white/70">Lifetime</span>
              </p>
              {free ? (
                <a href="#compare" className={`${button} bg-[var(--site-choice)] text-white`}>View free licenses</a>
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
        <Link href="/student" className="inline-flex min-h-11 items-center text-[color:var(--site-accent)] underline underline-offset-4">Free Student Plan →</Link>
      </div>
    </section>
  );
}
