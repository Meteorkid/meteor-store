import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import HomeBelowHeroParticles from '@/components/home/HomeBelowHeroParticles';
import ProductShowcase from '@/components/ProductShowcase';
import FourRegions from '@/components/home/FourRegions';
import ProductDemo from '@/components/ProductDemo';
import FeaturesSection from '@/components/FeaturesSection';
import NewsletterSection from '@/components/NewsletterSection';
import FAQSection from '@/components/FAQSection';
import TerminalSection from '@/components/TerminalSection';
import PricingSection from '@/components/PricingSection';
import CTASection from '@/components/CTASection';
import BackToTop from '@/components/BackToTop';
import { labProductIds, productLineIds } from '@/data/product-tracks';
import { products } from '@/data/products';
import { storefrontPrices } from '@/lib/pricing/store';
import { priceKey } from '@/lib/pricing/model';
import { currentFreeLicenseOffers } from '@/lib/software-licenses/offers';
import { freeLicenseClaimLabel } from '@/data/free-license-offer';
import { latestSnapshotRelease } from '@/data/product-changelog';
import { webAppCount } from '@/data/app-manifest';
import { localizeHelpArticles } from '@/data/help-articles';
import { SHOW_PRICING } from '@/lib/constants';
import styles from './HomePage.module.css';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });
  return {
    title: t('title'),
    description: t('description'),
  };
}

export const dynamic = 'force-dynamic';

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const language = locale === 'en' ? 'en' : 'zh';
  const prices = SHOW_PRICING ? await storefrontPrices() : null;
  const { freeLicenseOffers, bundleFree } = currentFreeLicenseOffers(language, prices);
  const freeLicenseIds = new Set(freeLicenseOffers.map(offer => offer.id));
  const orbitProducts = products.map((product) => {
    const paidPrice = prices?.cny[priceKey('CNY', product.id, 'lifetime')]?.price ?? Math.min(...product.pricing.map(plan => plan.price));
    const priceLabel = (!prices || prices.unavailable.includes(product.id)) && paidPrice > 0
      ? (language === 'en' ? 'View details' : '查看详情')
      : freeLicenseIds.has(product.id)
      ? `${freeLicenseClaimLabel[language]} · ${language === 'en' ? `was ¥${paidPrice}` : `原价 ¥${paidPrice}`}`
      : product.status === 'coming_soon'
        ? (language === 'en' ? 'Coming soon' : '即将上架')
        : paidPrice > 0 ? `¥${paidPrice}` : (language === 'en' ? 'Free' : '免费');
    return {
      id: product.id,
      name: product.name[language],
      tagline: product.tagline[language],
      logo: product.logo,
      priceLabel,
      platforms: product.platforms,
    };
  });
  const releaseDates = Object.fromEntries(
    products.flatMap((product) => {
      const latest = latestSnapshotRelease(product.id);
      return latest ? [[product.id, latest.published]] : [];
    }),
  );

  return (
    <div className={`${styles.home} min-h-screen text-foreground`}>
      <Header variant="celestial" />

      <main id="main-content">
      {/* Hero Section */}
      {/* Hero 的四个数字由服务端从真实数据算出：产品总数、可在浏览器直接打开的数量、
          完全免费的数量、帮助文档篇数。全部可核实，且随目录自动变化——
          此前是写死的「1K+ 活跃用户 / 4.9 评分 / < 50ms 延迟」，没有任何数据源 */}
      <HeroSection
        productCount={products.length}
        webAppCount={webAppCount}
        freeCount={labProductIds.length}
        helpCount={localizeHelpArticles(language).length}
        orbitProducts={orbitProducts}
      />

      {/* 首屏保持纯净；非经典主题滚过首屏后再开启全站粒子。 */}
      <HomeBelowHeroParticles />

      {/* 四象分野：把站内四个方向做成一张可读的星图，而不是四张营销卡 */}
      <FourRegions locale={language} />

      {/* Products Section */}
      <ProductShowcase prices={prices?.cny ?? null} unavailable={prices?.unavailable} freeLicenseIds={freeLicenseOffers.map(offer => offer.id)} releaseDates={releaseDates} />

      {/* Product Demo */}
      <ProductDemo />

      {/* Features Section（核心能力） */}
      <FeaturesSection layout="grid" featureCount={4} />

      {/* Pricing Section —— 全站唯一的定价区块。
          数量在服务端算，且只数主产品线：Pass 不覆盖实验室那七款（它们本来就免费） */}
      {prices && <PricingSection prices={prices.cny} unavailable={prices.unavailable} bundleFree={bundleFree} productCount={productLineIds.length} freeLicenseOffers={freeLicenseOffers} />}

      {/* Newsletter Section */}
      <NewsletterSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* 店主的终端 — 彩蛋区 & 作者小序入口 */}
      <TerminalSection />

      {/* CTA Section */}
      <CTASection />

      {/* Back to top button */}
      <BackToTop />
      </main>

      <Footer showSocial />
    </div>
  );
}
