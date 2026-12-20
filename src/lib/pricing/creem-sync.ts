import { PriceError } from './catalog';
import { activeAmount, type PriceEntry, type PriceSlot, type PriceTerms } from './model';

async function creem(path: string, method = 'GET', data?: Record<string, unknown>) {
  const key = process.env.CREEM_API_KEY?.trim();
  if (!key) throw new PriceError('missingKey', 503);
  const response = await fetch(`https://api.creem.io/v1/${path}`, {
    method, cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(6000),
    headers: { 'x-api-key': key, 'Content-Type': 'application/json' },
    body: data && JSON.stringify(data),
  });
  if (method === 'DELETE' && (response.ok || response.status === 404)) return {};
  if (method === 'GET' && path.startsWith('discounts?') && response.status === 404) return { status: 'deleted' };
  if (!response.ok) throw new PriceError('syncFailed', 502);
  return await response.json() as Record<string, unknown>;
}

export async function productPrice(id: string) {
  const product = await creem(`products/${id}`);
  if (product.id !== id || product.mode !== 'prod' || product.status !== 'active' ||
      product.currency !== 'USD' || product.billing_type !== 'onetime' || product.pay_what_you_want === true ||
      !Number.isSafeInteger(product.price) || Number(product.price) < 100 || Number(product.price) > 99_999_999) throw new PriceError('wrongProduct', 409);
  return Number(product.price);
}

// 只管理本服务为当前商品签发的定额优惠。到期由 Creem 与本站分别判断，不依赖定时任务。
function codeFor(operationId: string) {
  return `MS${operationId.replaceAll('-', '').slice(0, 16).toUpperCase()}`;
}

async function createDiscount(id: string, terms: PriceTerms, operationId: string) {
  const code = codeFor(operationId);
  const amount = terms.regular - terms.sale!;
  const discount = await creem('discounts', 'POST', {
    name: `Meteor Store ${code}`, external_id: `meteor-price-${operationId}`, code,
    type: 'fixed', amount, currency: 'USD', duration: 'once', applies_to_products: [id],
    expiry_date: terms.until,
  });
  return verifyDiscount(discount, id, code, terms);
}

function verifyDiscount(discount: Record<string, unknown>, id: string, code: string, terms: PriceTerms) {
  const amount = terms.regular - terms.sale!;
  const productIds = discount.applies_to_products;
  if (typeof discount.id !== 'string' || !/^dis_[a-zA-Z0-9_-]+$/.test(discount.id) ||
      discount.mode !== 'prod' || discount.status !== 'active' || discount.code !== code ||
      discount.type !== 'fixed' || discount.amount !== amount || discount.currency !== 'USD' ||
      discount.duration !== 'once' || !Array.isArray(productIds) || productIds.length !== 1 || productIds[0] !== id ||
      (terms.until ? Date.parse(String(discount.expiry_date)) !== Date.parse(terms.until) : discount.expiry_date != null)) {
    throw new PriceError('invalidCoupon', 502);
  }
  return { id: discount.id, code };
}

export function samePricing(a: PriceTerms, b: PriceTerms) {
  return a.regular === b.regular && a.sale === b.sale && a.until === b.until;
}

// 同步可能中断在停旧券之前或建新券之后。恢复时只读核实两种可能，避免已分享链接成交后漏发码。
export async function recoverCreem(slot: PriceSlot, entry: PriceEntry): Promise<PriceTerms> {
  const id = slot.creemProductId!;
  const regular = await productPrice(id);
  const { terms: previous, pending } = entry;
  const result: PriceTerms = { regular, link: previous.link, enabled: false };
  const candidates = [previous];
  if (pending && !samePricing(previous, pending.terms)) candidates.push(pending.terms);
  for (const terms of candidates) {
    if (!terms.sale || activeAmount(terms, Date.now()) === terms.regular) continue;
    const code = terms.discount?.code ?? codeFor(pending!.operationId);
    const query = terms.discount ? `discount_id=${terms.discount.id}` : `discount_code=${code}`;
    const data = await creem(`discounts?${query}`);
    if (data.status === 'deleted' || data.status === 'expired') continue;
    const discount = verifyDiscount(data, id, code, terms);
    if (result.discount || (terms.discount && discount.id !== terms.discount.id)) throw new PriceError('invalidCoupon', 409);
    const sale = regular - (terms.regular - terms.sale);
    if (sale < 100) throw new PriceError('invalidCoupon', 409);
    Object.assign(result, { discount, sale, until: terms.until });
  }
  return result;
}

export async function syncCreem(slot: PriceSlot, entry: PriceEntry): Promise<PriceTerms> {
  const id = slot.creemProductId!;
  const { terms: previous, pending } = entry;
  const { terms, operationId } = pending!;
  const remote = await productPrice(id);
  // 仅允许从已知旧价迁移，或接续回读时中断的同一笔操作。
  if (remote !== previous.regular && remote !== terms.regular) throw new PriceError('remoteDrift', 409);
  const changing = !samePricing(previous, terms);
  if (changing && previous.discount && activeAmount(previous, Date.now()) !== previous.regular) {
    await creem(`discounts/${previous.discount.id}/delete`, 'DELETE');
  }
  if (remote !== terms.regular) {
    await creem(`products/${id}`, 'PATCH', { price: terms.regular });
    if (await productPrice(id) !== terms.regular) throw new PriceError('remoteDrift', 409);
  }
  if (!changing) return { ...terms, discount: previous.discount };
  if (terms.sale && activeAmount(terms, Date.now()) === terms.sale) {
    return { ...terms, discount: await createDiscount(id, terms, operationId) };
  }
  return { regular: terms.regular, link: terms.link, enabled: terms.enabled };
}
