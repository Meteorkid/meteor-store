import type { ProductPrice } from '@/lib/pricing/display';

export default function ProductPriceLabel({ price }: { price: ProductPrice }) {
  const free = price.kind === 'claim' || price.kind === 'free';
  return <span className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-1" data-product-price={price.kind}>
    {price.original && <s className="text-sm tabular-nums text-white/60">{price.original}</s>}
    <span className={free ? 'text-sm font-semibold text-emerald-400'
      : price.kind === 'paid' ? 'text-xl font-bold tabular-nums text-white' : 'text-sm text-white/70'}>
      {price.label}
    </span>
  </span>;
}
