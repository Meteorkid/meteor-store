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

// 优先通过 Creem Checkout API 创建预填邮箱的会话，避免买家重复输入导致邮件与确认凭证不一致；
// API 不可用或未配密钥时回退到受校验的静态 Payment Link，保证结账不中断。
async function createCreemCheckoutUrl(params: {
  productId: string;
  email: string;
  disclosure: string;
  discountCode?: string;
}): Promise<string | null> {
  const apiKey = process.env.CREEM_API_KEY?.trim();
  if (!apiKey) return null;
  try {
    const response = await fetch('https://api.creem.io/v1/checkouts', {
      method: 'POST',
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
      headers: { 'x-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        product_id: params.productId,
        customer: { email: params.email },
        metadata: { [DISCLOSURE_FIELD]: params.disclosure },
        ...(params.discountCode ? { discount_code: params.discountCode } : {}),
      }),
    });
    if (!response.ok) {
      console.warn('Creem checkout session creation failed', { status: response.status });
      return null;
    }
    const data = await response.json() as { checkout_url?: unknown };
    if (typeof data.checkout_url !== 'string') return null;
    const checkoutUrl = new URL(data.checkout_url);
    if (checkoutUrl.protocol !== 'https:' || (checkoutUrl.hostname !== 'www.creem.io' && checkoutUrl.hostname !== 'creem.io')) {
      console.warn('Creem checkout session returned unexpected host');
      return null;
    }
    return checkoutUrl.toString();
  } catch {
    console.warn('Creem checkout session request failed; falling back to payment link');
    return null;
  }
}

// 本站确认条款后优先创建预填邮箱的 Creem 会话；降级时仍使用受校验的 Creem Share 链接。
export async function POST(request: NextRequest) {
  const forbidden = assertMatchingOrigin(request);
  if (forbidden) return forbidden;
  const { limited } = await rateLimit(`creem-confirm:${getClientIp(request)}`, 20, 60_000, { fallback: 'memory' });
  if (limited) return new NextResponse(null, { status: 429, headers });
  const form = await request.formData().catch(() => null);
  const parsed = formSchema.safeParse(form && Object.fromEntries(form));
  if (!parsed.success) return new NextResponse('Confirm the refund terms and checkout email.', { status: 400, headers });
  const { product, amount } = parsed.data;
  const email = parsed.data.email.toLowerCase();
  const offer = await currentCreemOffer(product, amount);
  if (!offer) return updated();
  if (!process.env.JWT_SECRET?.trim()) return new NextResponse('Checkout unavailable', { status: 503, headers });
  const disclosure = createDisclosure({
    product: offer.product.creemProductId, amount: offer.amount, email,
  });
  const link = new URL(offer.url);
  const discountCode = link.searchParams.get('discount_code') || undefined;
  const checkoutUrl = await createCreemCheckoutUrl({
    productId: offer.product.creemProductId,
    email,
    disclosure,
    discountCode,
  });
  if (checkoutUrl) return NextResponse.redirect(checkoutUrl, { status: 303, headers });
  link.searchParams.set(`metadata[${DISCLOSURE_FIELD}]`, disclosure);
  return NextResponse.redirect(link, { status: 303, headers });
}
