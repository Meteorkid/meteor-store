import { renderToStaticMarkup } from 'react-dom/server';
import { generateKeyPairSync } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CREEM_PRODUCTS } from '@/lib/creem';
import CreemPricing from '../CreemPricing';
import PricingPage from '@/app/[locale]/pricing/page';

vi.mock('@/i18n/navigation', () => ({ Link: 'a' }));
vi.mock('@/components/Header', () => ({ default: () => null }));
vi.mock('@/components/Footer', () => ({ default: () => null }));
vi.mock('@/components/PricingSection', () => ({ default: () => <div id="pricing" /> }));
vi.mock('@/lib/software-licenses/offers', () => ({ currentFreeLicenseOffers: async () => [] }));
vi.mock('@/lib/constants', async original => ({
  ...await original<typeof import('@/lib/constants')>(), SHOW_PRICING: true,
}));
vi.mock('next-intl/server', () => ({ getTranslations: async () => (key: string) => key }));

const keys = ['XNOOK', 'XISLAND', 'MAC_DESKTOP_BUNDLE', 'METEOR_PASS'];
const links = keys.map(key => `CREEM_PAYMENT_LINK_${key}`);
const render = (free = false) => renderToStaticMarkup(<CreemPricing freeLicensing={free} />);

afterEach(() => vi.unstubAllEnvs());

describe('英文定价页的 Creem 卡支付', () => {
  it('仅英文独立定价页有美元入口，中文保留原定价区', async () => {
    const page = async (locale: string) => renderToStaticMarkup(await PricingPage({ params: Promise.resolve({ locale }) }));
    const english = await page('en');
    const chinese = await page('zh');
    expect(english).toContain('id="international"');
    expect(chinese).not.toMatch(/id="international"|creem\.io|Pay by card|\$4\.99/);
    for (const html of [english, chinese]) expect(html).toContain('id="pricing"');
  });

  it('未配置时展示四种价格和禁用按钮，不生成付款链接', () => {
    for (const key of links) vi.stubEnv(key, '');
    const html = render();
    for (const text of ['$4.99', '$5.99', '$7.99', '$9.99', '7-day', '3 devices', '180 days', 'Mac Desktop Efficiency Bundle']) {
      expect(html).toContain(text);
    }
    expect(html.match(/<button[^>]* disabled=""/g)).toHaveLength(4);
    expect(html).not.toContain('creem.io/payment/');
  });

  it('只允许已配置且与白名单逐项匹配的正式分享链接，运行条件不满足时保持关闭', () => {
    vi.stubEnv('CREEM_WEBHOOK_SECRET', '');
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'true');
    vi.stubEnv('RESEND_API_KEY', 'fixture');
    vi.stubEnv('SOFTWARE_LICENSE_PRIVATE_KEY', 'fixture');
    // 只在隔离渲染中模拟配置，不请求付款页。
    const urls = CREEM_PRODUCTS.map(p => `https://www.creem.io/payment/${p.creemProductId}`);
    urls.forEach((url, i) => vi.stubEnv(links[i], url));
    expect(render()).not.toContain('creem.io/payment/');
    vi.stubEnv('CREEM_WEBHOOK_SECRET', 'fixture');
    expect(render()).not.toContain('creem.io/payment/');
    const signingKey = generateKeyPairSync('ed25519').privateKey.export({ format: 'pem', type: 'pkcs8' }).toString();
    vi.stubEnv('SOFTWARE_LICENSE_PRIVATE_KEY', signingKey);
    const html = render();
    for (const [i, url] of urls.entries()) {
      expect(html.split('<article')[i + 1].split('</article>')[0]).toContain(`href="${url}"`);
    }
    expect(html).not.toContain('fixture');
    expect(html).not.toContain('PRIVATE KEY');
    for (const wrong of [urls[1], urls[0] + '?units=2', urls[0] + '#other', urls[0].replace('www.', 'test.'), urls[0].replace('https:', 'http:'), urls[0].replace('creem.io', 'creem.io.invalid')]) {
      vi.stubEnv(links[0], wrong);
      expect(render().match(/href="https:\/\/www\.creem\.io\/payment\//g)).toHaveLength(3);
    }
    vi.stubEnv(links[0], urls[0]);
    expect(render(true)).not.toContain(urls[0]);
    expect(render(true)).not.toContain(urls[2]);
    vi.stubEnv('SOFTWARE_LICENSE_PRIVATE_KEY', '');
    expect(render()).not.toContain('creem.io/payment/');
    vi.stubEnv('SOFTWARE_LICENSE_PRIVATE_KEY', signingKey);
    vi.stubEnv('SOFTWARE_LICENSE_ENABLED', 'false');
    expect(render()).not.toContain('creem.io/payment/');
  });
});
