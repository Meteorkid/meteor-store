// 登录和邮箱验证只携带白名单中的商品和期限。价格、下单和支付仍由结账时的服务端决定。
const choices = [
  { productId: 'mac-desktop-bundle', planId: 'annual', anchor: 'bundle-annual' },
  { productId: 'mac-desktop-bundle', planId: 'lifetime', anchor: 'bundle-lifetime' },
  { productId: 'meteor-pass', planId: 'monthly', anchor: 'pass-monthly' },
  { productId: 'meteor-pass', planId: 'annual', anchor: 'pass-annual' },
  { productId: 'meteor-pass', planId: 'lifetime', anchor: 'pass-lifetime' },
  { productId: 'xisland', planId: 'lifetime', anchor: 'pricing' },
  { productId: 'xnook', planId: 'lifetime', anchor: 'pricing' },
] as const;

type Choice = (typeof choices)[number];

export function checkoutChoice(productId?: string, planId?: string) {
  return choices.find(choice => choice.productId === productId && choice.planId === planId);
}

export function checkoutPath(choice: Choice, locale: string) {
  const page = choice.anchor === 'pricing' ? `/products/${choice.productId}` : '/pricing';
  return `${page}${locale === 'en' ? '?currency=CNY' : ''}#${choice.anchor}`;
}

export function checkoutFromPath(value: unknown) {
  if (typeof value !== 'string') return undefined;
  return choices.find(option => value === checkoutPath(option, 'zh') || value === checkoutPath(option, 'en'));
}

export function validatedCheckout(value: unknown): string | undefined {
  return typeof value === 'string' && checkoutFromPath(value) ? value : undefined;
}

export function verificationLoginPath(value: unknown, verified: boolean) {
  const params = new URLSearchParams();
  if (verified) params.set('verified', '1');
  const next = validatedCheckout(value);
  if (next) params.set('next', next);
  return params.size ? `/login?${params}` : '/login';
}
