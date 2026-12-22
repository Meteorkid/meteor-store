import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { CREEM_PRODUCTS } from '@/lib/creem';
import { SHOW_PRICING, getSiteUrl } from '@/lib/constants';
import { currentCreemOffer } from '@/lib/creem-refunds/checkout';
import { createDisclosure, DISCLOSURE_FIELD, DISCLOSURE_VERSION } from '@/lib/creem-refunds/terms';
import { assertMatchingOrigin } from '@/lib/csrf';
import { getClientIp, rateLimit } from '@/lib/rate-limit';

const headers = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer' };
const updated = () => NextResponse.redirect(new URL('/en/pricing?updated=1#international', getSiteUrl()), { status: 303, headers });

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const id = params.get('product');
  if (!SHOW_PRICING || !CREEM_PRODUCTS.some(p => p.productId === id)) return new NextResponse(null, { status: 404, headers });
  const { limited } = await rateLimit(`creem-link:${getClientIp(request)}`, 30, 60_000, { fallback: 'memory' });
  if (limited) return new NextResponse(null, { status: 429, headers });
  const offer = await currentCreemOffer(id, params.get('amount'));
  if (!offer) return updated();
  const review = new URL('/en/creem-checkout', getSiteUrl());
  review.searchParams.set('product', offer.product.productId);
  review.searchParams.set('amount', String(offer.amount));
  return NextResponse.redirect(review, { status: 303, headers });
}

const formSchema = z.object({
  product: z.string().max(64), amount: z.string().regex(/^\d{1,10}$/),
  email: z.string().trim().email().max(254), policy: z.literal(DISCLOSURE_VERSION),
});

// 本站确认条款后仍使用原有的 Creem Share 链接，实际扣款及退款只在 Creem 处理。
export async function POST(request: NextRequest) {
  const forbidden = assertMatchingOrigin(request);
  if (forbidden) return forbidden;
  const { limited } = await rateLimit(`creem-confirm:${getClientIp(request)}`, 20, 60_000, { fallback: 'memory' });
  if (limited) return new NextResponse(null, { status: 429, headers });
  const form = await request.formData().catch(() => null);
  const parsed = formSchema.safeParse(form && Object.fromEntries(form));
  if (!parsed.success) return new NextResponse('Confirm the refund terms and checkout email.', { status: 400, headers });
  const { product, amount, email } = parsed.data;
  const offer = await currentCreemOffer(product, amount);
  if (!offer) return updated();
  if (!process.env.JWT_SECRET?.trim()) return new NextResponse('Checkout unavailable', { status: 503, headers });
  const link = new URL(offer.url);
  link.searchParams.set(`metadata[${DISCLOSURE_FIELD}]`, createDisclosure({
    product: offer.product.creemProductId, amount: offer.amount, email,
  }));
  return NextResponse.redirect(link, { status: 303, headers });
}
