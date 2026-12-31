import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuthForm from '@/components/AuthForm';
import { normalizeLoginReturn } from '@/lib/login-return';
import { SHOW_PRICING } from '@/lib/constants';
import { checkoutFromPath } from '@/lib/pricing/return';
import { storefrontPrices } from '@/lib/pricing/store';
import { isFreeProduct, priceKey, priceLabels } from '@/lib/pricing/model';
import { products } from '@/data/products';
import { getBrowserExperience } from '@/data/app-manifest';

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { next } = await searchParams;
  const isTvLogin = normalizeLoginReturn(next) === '/tv';
  const t = await getTranslations({ locale, namespace: 'LoginPage' });
  const title = locale === 'en' ? 'Sign in to Meteor TV' : '登录 Meteor TV';

  return {
    title: isTvLogin ? { absolute: title } : t('title'),
    description: isTvLogin
      ? (locale === 'en' ? 'Use the TV account to enter the private cinema.' : '使用电视专用账号进入私人影院。')
      : t('description'),
    // 登录页没有可索引的内容，出现在搜索结果里只会让用户点进来再被要求登录。
    robots: { index: false, follow: false },
  };
}

async function checkoutSummary(returnTo: string, locale: 'zh' | 'en') {
  const choice = checkoutFromPath(returnTo);
  if (!SHOW_PRICING || !choice) return;
  const { productId, planId } = choice;
  const prices = await storefrontPrices();
  if (!prices || prices.unavailable.includes(productId)) return;
  const price = prices.cny[priceKey('CNY', productId, planId)]?.price;
  if (!price || isFreeProduct(productId, prices.siteFree, prices.freeIds)) return;
  const term = locale === 'zh'
    ? { lifetime: '买断', annual: '一年', monthly: '一个月' }
    : { lifetime: 'Lifetime', annual: '1 year', monthly: '1 month' };
  return `${priceLabels[productId][locale]} · ${term[planId]} · ¥${price}`;
}

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ verified?: string; wechat?: string; mfa?: string; next?: string; mode?: string }>;
}) {
  const { locale } = await params;
  const { verified, wechat, mfa, next, mode } = await searchParams;
  setRequestLocale(locale);
  const returnTo = normalizeLoginReturn(next);
  const app = products.find(product => getBrowserExperience(product)?.href === returnTo);
  const isTvLogin = returnTo === '/tv';

  return (
    <div className="min-h-screen bg-black text-white">
      {!isTvLogin && <Header />}
      <main
        className={
          isTvLogin
            ? 'flex min-h-screen items-center justify-center px-6 py-10'
            : 'container mx-auto flex items-center justify-center px-4 py-16 md:py-24'
        }
      >
        {/* mfa=1 由微信扫码回调重定向带上：挑战票在 httpOnly cookie 里，URL 只留无害标记 */}
        <AuthForm
          verified={verified === '1'}
          wechatError={wechat ?? null}
          mfaChallenge={mfa === '1'}
          next={returnTo}
          checkout={await checkoutSummary(returnTo, locale === 'en' ? 'en' : 'zh')}
          appName={isTvLogin ? 'Meteor TV' : app?.name[locale === 'en' ? 'en' : 'zh']}
          initialMode={mode === 'register' ? 'register' : 'login'}
        />
      </main>
      {!isTvLogin && <Footer />}
    </div>
  );
}
