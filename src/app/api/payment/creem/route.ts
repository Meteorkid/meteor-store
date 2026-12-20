import { NextRequest, NextResponse } from 'next/server';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { SHOW_PRICING, getSiteUrl } from '@/lib/constants';
import { canDeliverCreem } from '@/lib/pricing/availability';
import { isFreeProduct } from '@/lib/pricing/model';
import { storefrontPrices } from '@/lib/pricing/store';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const headers = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer' };

// 这里只核对页面报价并跳转至已验证的 Share 链接，不创建订单、不接受外部传入的跳转地址。
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const product = CREEM_PRODUCTS.find(p => p.productId === params.get('product'));
  if (!product || !SHOW_PRICING) return new NextResponse(null, { status: 404, headers });
  const { limited } = await rateLimit(`creem-link:${getClientIp(request)}`, 30, 60_000, { fallback: 'memory' });
  if (limited) return new NextResponse(null, { status: 429, headers });
  const prices = await storefrontPrices();
  const offer = prices?.usd[product.productId];
  if (!prices || !offer?.url || offer.pending || !canDeliverCreem() ||
      isFreeProduct(product.productId, prices.siteFree, prices.freeIds) ||
      String(offer.amount) !== params.get('amount')) {
    return NextResponse.redirect(new URL('/en/pricing?updated=1', getSiteUrl()), { status: 303, headers });
  }
  return NextResponse.redirect(offer.url, { status: 303, headers });
}
