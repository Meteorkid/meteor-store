import { renderToStaticMarkup } from 'react-dom/server';
import { generateKeyPairSync } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PRICE_SLOTS, readEntry, usdOffer } from '@/lib/pricing/catalog';
import { CREEM_PRODUCTS } from '@/lib/creem';
import CreemPricing from '../CreemPricing';
import PricingPage from '@/app/[locale]/pricing/page';

vi.mock('@/lib/pricing/ownership', () => ({ lifetimeOwnership: async () => [] }));
vi.mock('@/i18n/navigation', () => ({ Link: 'a' }));
vi.mock('@/components/Header', () => ({ default: () => null }));
vi.mock('@/components/Footer', () => ({ default: () => null }));
vi.mock('@/components/PricingSection', () => ({ default: () => <div id="pricing" /> }));
vi.mock('@/lib/software-licenses/offers', () => ({ currentFreeLicenseOffers: () => ({ freeLicenseOffers: [], bundleFree: false }) }));
function defaultUsd() {
  return Object.fromEntries(PRICE_SLOTS.filter(slot => slot.currency === 'USD')
    .map(slot => [slot.productId, usdOffer(slot, readEntry(slot, undefined), 0)]));
}
vi.mock('@/lib/pricing/store', () => ({ storefrontPrices: async () => ({ siteFree: false, freeIds: [], unavailable: [], cny: {}, usd: defaultUsd() }) }));
vi.mock('@/lib/constants', async original => ({
  ...await original<typeof import('@/lib/constants')>(), SHOW_PRICING: true,
}));
vi.mock('next-intl/server', () => ({ getTranslations: async () => (key: string) => key }));

const keys = ['XNOOK', 'XISLAND', 'MAC_DESKTOP_BUNDLE', 'METEOR_PASS'];
const links = keys.map(key => `CREEM_PAYMENT_LINK_${key}`);
const render = (free = false) => renderToStaticMarkup(<CreemPricing prices={defaultUsd()} freeLicensing={free} />);

afterEach(() => vi.unstubAllEnvs());

describe('英文定价页的 Creem 卡支付', () => {
  it('英文默认显示美元，中文保留原人民币定价区', async () => {
    const page = async (locale: string) => renderToStaticMarkup(await PricingPage({ params: Promise.resolve({ locale }) }));
    const english = await page('en');
    const chinese = await page('zh');
    expect(english).toContain('id="international"');
    expect(chinese).not.toMatch(/id="international"|creem\.io|Pay by card|\$4\.99/);
    for (const html of [english, chinese]) expect(html).toContain('id="pricing"');
  });

  it('英文首页和定价页的四个美元入口完全一致，也可主动切换人民币套餐', async () => {
    enableDelivery();
    const { default: StorefrontPricing } = await import('../StorefrontPricing');
    const prices = { siteFree: false, freeIds: [], unavailable: [], cny: {}, usd: defaultUsd() };
    const home = renderToStaticMarkup(<StorefrontPricing prices={prices} locale="en" owned={[]} home />);
    const pricing = renderToStaticMarkup(await PricingPage({ params: Promise.resolve({ locale: 'en' }) }));
    for (const html of [home, pricing]) {
      expect(html.match(/href="\/api\/payment\/creem\?/g)).toHaveLength(4);
      expect(html).toContain('/pricing?currency=CNY');
      expect(html).not.toContain('¥');
      for (const item of CREEM_PRODUCTS) expect(html).toContain(`product=${item.productId}&amp;amount=${item.amountMinor}`);
    }
    const alternate = renderToStaticMarkup(await PricingPage({
      params: Promise.resolve({ locale: 'en' }), searchParams: Promise.resolve({ currency: 'CNY' }),
    }));
    expect(alternate).toContain('Plans in CNY');
    expect(alternate).toContain('/pricing#international');
    expect(alternate).not.toContain('/api/payment/creem?');
  });

  it('未配置回调时展示四种价格和禁用按钮，不下发正式付款链接', () => {
    for (const key of links) vi.stubEnv(key, undefined);
    vi.stubEnv('CREEM_WEBHOOK_SECRET', '');
    const html = render();
    for (const text of ['$4.99', '$5.99', '$7.99', '$9.99', '7-day', '3 devices', '180 days', 'Mac Desktop Efficiency Bundle']) {
      expect(html).toContain(text);
    }
    expect(html.match(/<button[^>]* disabled=""/g)).toHaveLength(4);
    expect(html).not.toContain('creem.io/payment/');
    expect(html).not.toContain('/api/payment/creem?');
  });

  function enableDelivery() {
    for (const key of links) vi.stubEnv(key, undefined);
    vi.stubEnv('CREEM_WEBHOOK_SECRET', 'fixture');
    vi.stubEnv('JWT_SECRET', 'fixture');
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    vi.stubEnv('RESEND_API_KEY', 'fixture');
    const signingKey = generateKeyPairSync('ed25519').privateKey.export({ format: 'pem', type: 'pkcs8' }).toString();
    vi.stubEnv('SOFTWARE_LICENSE_PRIVATE_KEY', signingKey);
  }

  it('英文页四张卡逐项匹配正式店铺的商品、美元金额和分享地址，不依赖环境覆盖', async () => {
    enableDelivery();
    const html = renderToStaticMarkup(await PricingPage({ params: Promise.resolve({ locale: 'en' }) }));
    const cards = html.match(/<article\b[\s\S]*?<\/article>/g) ?? [];
    const offers = [
      ['XNook', '$4.99', 'prod_77EzXudqd58Jt7kPnURIAZ'],
      ['XIsland', '$5.99', 'prod_4dxMFOdEesfuv45Lb4Rczu'],
      ['Mac Desktop Efficiency Bundle', '$7.99', 'prod_1BKh1AqkaoTrbUZOmPX0RP'],
      ['Meteor Pass', '$9.99', 'prod_2a96xb88Kb3VqtnkrhAJar'],
    ];
    expect(cards).toHaveLength(offers.length);
    for (const [title, price, id] of offers) {
      const card = cards.find(item => item.includes(`>${title}</h3>`));
      expect(card).toContain(price);
      expect(card).toContain(`aria-label="Buy ${title}"`);
      const offer = CREEM_PRODUCTS.find(item => item.creemProductId === id)!;
      expect(card).toContain(`href="/api/payment/creem?product=${offer.productId}&amp;amount=${offer.amountMinor}"`);
      expect(defaultUsd()[offer.productId].url).toBe(`https://www.creem.io/payment/${id}`);
    }
    expect(html).not.toContain('fixture');
    expect(html).not.toContain('PRIVATE KEY');
    const chinese = renderToStaticMarkup(await PricingPage({ params: Promise.resolve({ locale: 'zh' }) }));
    expect(chinese).not.toContain('creem.io/payment/');
  });

  it('只对已有的永久授权显示查看入口，身份不明时不允许收费', () => {
    enableDelivery();
    const html = renderToStaticMarkup(<CreemPricing prices={defaultUsd()} freeLicensing={false} owned={['meteor-pass']} />);
    expect(html).not.toContain('product=meteor-pass');
    expect(html).toContain('href="/account#software-licenses"');
    expect(html.match(/href="\/api\/payment\/creem\?/g)).toHaveLength(3);
    const failed = renderToStaticMarkup(<CreemPricing prices={defaultUsd()} freeLicensing={false} owned={null} />);
    expect(failed).not.toContain('href="/api/payment/creem?');
    expect(failed).toContain('Could not verify your licenses');
  });

  it('显式置空或配置错误时只关闭对应链接，不回退到正式地址', () => {
    enableDelivery();
    const urls = CREEM_PRODUCTS.map(p => `https://www.creem.io/payment/${p.creemProductId}`);
    for (const wrong of ['', '   ', urls[1], urls[0] + '?units=2', urls[0] + '#other', urls[0].replace('www.', 'test.'), urls[0].replace('https:', 'http:'), urls[0].replace('creem.io', 'creem.io.invalid')]) {
      vi.stubEnv(links[0], wrong);
      expect(render().match(/href="\/api\/payment\/creem\?/g)).toHaveLength(3);
      expect(render()).not.toContain('product=xnook');
    }
    vi.stubEnv(links[0], urls[0]);
    expect(render()).toContain('product=xnook');
    expect(render(true)).not.toContain('product=xnook');
    expect(render(true)).not.toContain('product=mac-desktop-bundle');
    expect(render(true)).toContain('product=meteor-pass');
  });

  it.each([
    ['SOFTWARE_LICENSE_PRIVATE_KEY', ''], ['SOFTWARE_LICENSE_PRIVATE_KEY', 'invalid'],
    ['SOFTWARE_LICENSE_ENABLED', 'false'], ['RESEND_API_KEY', ''], ['JWT_SECRET', ''],
  ])('交付条件不满足时不下发付款链接 %s', (key, value) => {
    enableDelivery();
    vi.stubEnv(key, value);
    expect(render()).not.toContain('/api/payment/creem?');
  });
});
