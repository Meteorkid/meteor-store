import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import HomeBelowHeroParticles from '@/components/home/HomeBelowHeroParticles';
import StudyThemeHomeGate from '@/components/home/StudyThemeHomeGate';
import ProductShowcase from '@/components/ProductShowcase';
import FourRegions from '@/components/home/FourRegions';
import ProductDemo from '@/components/ProductDemo';
import FeaturesSection from '@/components/FeaturesSection';
import NewsletterSection from '@/components/NewsletterSection';
import FAQSection from '@/components/FAQSection';
import TerminalSection from '@/components/TerminalSection';
import StorefrontPricing from '@/components/StorefrontPricing';
import CTASection from '@/components/CTASection';
import BackToTop from '@/components/BackToTop';
import { getProductsWithCurrentDownloads } from '@/lib/product-updates/catalog';
import { storefrontPrices } from '@/lib/pricing/store';
import { lifetimeOwnership } from '@/lib/pricing/ownership';
import { productPrice } from '@/lib/pricing/display';
import { getBrowserExperience } from '@/data/app-manifest';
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
  const [products, prices] = await Promise.all([
    getProductsWithCurrentDownloads(),
    SHOW_PRICING ? storefrontPrices() : null,
  ]);
  const owned = prices && language === 'en' ? await lifetimeOwnership() : undefined;
  const labels = Object.fromEntries(products.map(product => [product.id, productPrice(product, prices, language)]));
  const webAppCount = products.filter(getBrowserExperience).length;
  const freeCount = products.filter(p => labels[p.id].kind === 'free').length;
  const helpCount = localizeHelpArticles(language).length;
  const todayLabel = new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'zh-CN', {
    timeZone: 'Asia/Shanghai',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date());
  const todayParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const todayPart = (type: 'year' | 'month' | 'day') => todayParts.find(part => part.type === type)?.value ?? '';
  const todayIso = `${todayPart('year')}-${todayPart('month')}-${todayPart('day')}`;
  const orbitProducts = products.map((product) => {
    const { label, original } = labels[product.id];
    const priceLabel = original ? `${label} · ${language === 'en' ? 'was' : '原价'} ${original}` : label;
    return {
      id: product.id,
      name: product.name[language],
      tagline: product.tagline[language],
      logo: product.logo,
      priceLabel,
      platforms: product.platforms,
    };
  });

  return (
    <StudyThemeHomeGate
      productCount={products.length}
      webAppCount={webAppCount}
      freeCount={freeCount}
      helpCount={helpCount}
      showPricing={SHOW_PRICING}
      todayLabel={todayLabel}
      todayIso={todayIso}
    >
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
        freeCount={freeCount}
        helpCount={helpCount}
        orbitProducts={orbitProducts}
      />

      {/* 首屏保持纯净；非经典主题滚过首屏后再开启全站粒子。 */}
      <HomeBelowHeroParticles />

      {/* 四象分野：把站内四个方向做成一张可读的星图，而不是四张营销卡 */}
      <FourRegions locale={language} />

      {/* Products Section */}
      <ProductShowcase prices={labels} products={products} locale={language} />

      {/* Product Demo */}
      <ProductDemo />

      {/* Features Section（核心能力） */}
      <FeaturesSection layout="grid" featureCount={4} />

      {SHOW_PRICING && <StorefrontPricing prices={prices} locale={language} owned={owned} home />}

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
    </StudyThemeHomeGate>
  );
}
