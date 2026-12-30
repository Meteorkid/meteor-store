'use client';

import { priceKey, type CnyPrices } from '@/lib/pricing/model';
import { CONTACT_EMAIL } from '@/lib/constants';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import PricingCard from './PricingCard';
import { usePassStatus } from './usePassStatus';
import PassStatusNotice from './PassStatusNotice';
import { PASS_NAME, PASS_PRODUCT_ID, passPlans } from '@/data/pass';
import { MAC_DESKTOP_BUNDLE_ID, MAC_DESKTOP_BUNDLE_NAME, macDesktopBundlePlans } from '@/data/mac-desktop-bundle';
import type { Locale } from '@/i18n/routing';

interface PricingSectionProps {
  /** Pass 覆盖的主产品线工具数（见 product-tracks.ts 的 productLineIds） */
  productCount: number;
  prices?: CnyPrices;
  unavailable?: string[];
  bundleFree?: boolean;
  freeLicenseOffers?: { id: string; name: string }[];
  /**
   * 星座星图模式：三档作为星座的三颗主星，星轨连线横向贯穿卡片。
   * 首页的定价区块保持默认（false）不变，只有独立定价页开启。
   */
  cosmic?: boolean;
  /**
   * 是否渲染区块标题（eyebrow + 标题 + 副标题）。
   * 独立定价页自带 hero 标题，会传 false 避免和页首出现两个「定价」。
   */
  showHeader?: boolean;
}

/**
 * 全站唯一的定价区块：卖 Meteor Pass 的三个档位（月付 / 年付 / 买断）。
 *
 * 这里**不再**拼接不同产品的档位当成方案卖——那样价格没有梯度、
 * 月价和年价还会并排出现。想单买某个应用的人走产品页，这里只给一个入口。
 * 只接收服务端公开报价，不将后台设置和操作人信息发给浏览器。
 *
 * 数量由服务端算好传进来：客户端组件 import products 会把 800 行的
 * 产品目录（含双语描述与 features）整个打进客户端 bundle，只为数个数不划算。
 *
 * **文案只能提主产品线**：实验室那七款本来就免费，而站内能在浏览器直接打开的
 * 四款（app-manifest）如今全在实验室里——Pass 一款都不覆盖。副标题曾写着
 * 「其中 N 款可在浏览器直接打开」，收缩之后那句话对 Pass 已经完全不成立。
 */
export default function PricingSection({
  productCount,
  prices = {},
  unavailable = [],
  bundleFree = false,
  freeLicenseOffers = [],
  cosmic = false,
  showHeader = true,
}: PricingSectionProps) {
  const t = useTranslations('PricingSection');
  const locale = useLocale() as Locale;
  const pass = usePassStatus();
  const plans = passPlans.map(plan => ({ ...plan, ...prices[priceKey('CNY', PASS_PRODUCT_ID, plan.id)] }));
  const bundle = macDesktopBundlePlans.map(plan => ({ ...plan, ...prices[priceKey('CNY', MAC_DESKTOP_BUNDLE_ID, plan.id)] }));
  const monthly = plans.find(plan => plan.id === 'monthly')!.price;
  const annual = plans.find(plan => plan.id === 'annual')!.price;
  const savings = Math.round((1 - annual / (monthly * 12)) * 100);
  const singlePrice = (id: string) => {
    if (unavailable.includes(id)) return locale === 'en' ? 'Unavailable' : '暂不可用';
    if (freeLicenseOffers.some(offer => offer.id === id)) return locale === 'en' ? 'Free' : '免费';
    const price = prices[priceKey('CNY', id, 'lifetime')];
    return price ? `¥${price.price}` : '';
  };

  return (
    <section id="pricing" className={showHeader ? 'py-20' : 'pb-20'} aria-labelledby={showHeader ? undefined : 'pricing-heading'}>
      <div className={showHeader ? 'container mx-auto px-4' : undefined}>
        {!showHeader && <h2 id="pricing-heading" className="sr-only">{t('title')}</h2>}
        {/* Section header —— 独立定价页自带 hero 标题时隐藏，避免「定价」重复 */}
        {showHeader && (
          <div className="text-center mb-16 scroll-animate">
            <p className="t-eyebrow text-primary mb-4">{t('eyebrow')}</p>
            <h2 className="t-title-1 text-foreground mb-4">
              {t('title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('subtitle', { count: productCount })}
            </p>
          </div>
        )}

        {freeLicenseOffers.length > 0 && (
          <table id="compare" className="mx-auto mb-10 w-full max-w-5xl table-fixed scroll-mt-24 border-collapse text-start text-sm leading-relaxed text-white/80">
            <caption className="t-title-3 pb-4 text-start text-white">{t('compareTitle')}</caption>
            <thead className="border-y border-white/15 bg-white/[0.04] text-start text-white">
              <tr>
                <th scope="col" className="w-[22%] p-2 text-start md:p-4">{t('compareFeature')}</th>
                <th scope="col" className="w-[36%] p-2 text-start md:p-4">{t('compareSingle')}</th>
                <th scope="col" className="p-2 text-start md:p-4">{PASS_NAME[locale]}</th>
              </tr>
            </thead>
            <tbody className="[&_tr]:border-b [&_tr]:border-white/10 [&_th]:p-2 [&_th]:text-start [&_th]:align-top [&_td]:p-2 [&_td]:align-top md:[&_th]:p-4 md:[&_td]:p-4">
              <tr>
                <th scope="row">{t('compareCost')}</th>
                <td>{t('compareClaimCost')}</td>
                <td>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1">
                    {plans.map(plan => (
                      <li key={plan.id}>¥{plan.price} · {t(`activation_${plan.id}`)}</li>
                    ))}
                  </ul>
                </td>
              </tr>
              <tr>
                <th scope="row">{t('compareCoverage')}</th>
                <td>
                  {t('comparePerProduct')}
                  <div className="flex flex-wrap gap-x-3">
                    {freeLicenseOffers.map(offer => (
                      <Link key={offer.id} href={`/products/${offer.id}#pricing`} className="inline-flex min-h-11 items-center text-violet-300 underline underline-offset-4">{offer.name}</Link>
                    ))}
                  </div>
                </td>
                <td>{t('comparePassCoverage', { count: productCount })}</td>
              </tr>
              <tr>
                <th scope="row">{t('compareTerm')}</th>
                <td>{t('compareSingleTerm')}</td>
                <td>{t('comparePassTerm')}</td>
              </tr>
              <tr>
                <th scope="row">{t('compareNewTools')}</th>
                <td>{t('compareSingleFuture')}</td>
                <td>{t('comparePassFuture')}</td>
              </tr>
            </tbody>
          </table>
        )}

        <div id="bundle" className="relative mx-auto mb-12 max-w-5xl scroll-mt-24">
          <h3 className="mb-3 text-center text-2xl font-bold text-white">{MAC_DESKTOP_BUNDLE_NAME[locale]}</h3>
          <p className="mx-auto mb-6 max-w-2xl text-center text-sm leading-relaxed text-white/65">
            {locale === 'en' ? 'XIsland + XNook activation codes, with SelectWrite included free (Apache-2.0 open source), setup help, updates, and support. Paid main line; lab and open-source products remain free.' : 'XIsland + XNook 激活码，SelectWrite 免费附赠（Apache-2.0 开源），含安装配置、更新与售后。这是付费主线；实验室与开源产品仍免费。'}
          </p>
          {unavailable.includes(MAC_DESKTOP_BUNDLE_ID) ? (
            <p role="status" className="text-center text-white/70">{locale === 'en' ? 'This offer is temporarily unavailable.' : '此方案暂不可用，请稍后重试。'}</p>
          ) : <div className={bundleFree ? 'mx-auto max-w-sm' : 'grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8'}>
            {bundle.filter(plan => !bundleFree || plan.id === 'lifetime').map(plan => (
              <PricingCard
                key={plan.id} name={plan.name[locale]} price={bundleFree ? 0 : plan.price}
                originalPrice={bundleFree ? plan.price : plan.originalPrice}
                period={plan.id === 'annual' ? t('periodAnnual') : undefined}
                features={plan.features.map(f => f[locale])} isPopular={plan.popular}
                productId={MAC_DESKTOP_BUNDLE_ID} productName={MAC_DESKTOP_BUNDLE_NAME[locale]}
                planId={plan.id} claimDoneHref="/account#software-licenses"
              />
            ))}
          </div>}
          <p className="mt-4 text-center text-sm text-white/70">
            {['xisland', 'xnook'].map(id => (
              <Link key={id} href={`/products/${id}${locale === 'en' ? '?currency=CNY' : ''}#pricing`} className="mr-4 inline-flex min-h-11 items-center gap-1 underline underline-offset-4">
                {id === 'xisland' ? 'XIsland' : 'XNook'} {singlePrice(id)}
              </Link>
            ))}
            {locale === 'en' ? '7-day trial. Activate directly in the app.' : '全部软件 7 天试用，激活码直接在软件内使用。'}
          </p>
        </div>

        {/* Pass 三档 —— cosmic 模式下背景铺一片星座星图：
            三档作为星座的三颗主星，星轨连线横向贯穿，玻璃卡背后透出夜空。
            连线是纯装饰，不承载交互，prefers-reduced-motion 下不播动画。 */}
        <div id="pass" className="relative mx-auto max-w-5xl scroll-mt-24">
          <h3 className="mb-3 text-center text-2xl font-bold text-white">Meteor Pass</h3>
          <p className="mx-auto mb-7 max-w-2xl text-center text-sm text-white/75">
            {locale === 'en'
              ? 'Includes both desktop apps and future personal tools in the XIsland line. Pick a term below.'
              : '包含两款桌面软件，以及 XIsland 产品线未来新增的个人工具。按需要选择期限。'}
          </p>
          {cosmic && <ConstellationField />}
          <PassStatusNotice error={pass.error} onRetry={pass.retry} />

          <div className={`grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 ${cosmic ? 'md:pl-0' : ''}`}>
            {plans.map((plan, index) => (
              <div
                key={plan.id}
                className={cosmic ? 'opacity-100' : 'scroll-animate'}
                style={cosmic ? undefined : { animationDelay: `${index * 0.1}s` }}
              >
                <PricingCard
                  name={t(`activation_${plan.id}`)}
                  subtitle={plan.celestialLabel[locale]}
                  price={plan.price}
                  originalPrice={plan.originalPrice}
                  // 买断没有计费周期，价格后面不缀单位；档位名本身已经写着「买断」
                  period={
                    plan.id === 'monthly'
                      ? t('periodMonthly')
                      : plan.id === 'annual'
                        ? t('periodAnnual')
                        : undefined
                  }
                  features={[
                    ...plan.features.map(feature => feature[locale]),
                    ...(plan.id === 'annual' && savings > 0 ? [locale === 'en'
                      ? `Save about ${savings}% compared with 12 monthly payments`
                      : `比连续月付 12 个月省约 ${savings}%`] : []),
                  ]}
                  isPopular={plan.popular}
                  productId={PASS_PRODUCT_ID}
                  productName={PASS_NAME[locale]}
                  planId={plan.id}
                  currentPassPlan={pass.status?.currentPlan}
                  passStatusState={pass.error ? 'error' : pass.loading ? 'loading' : 'ready'}
                />
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-white/60">
          {freeLicenseOffers.length || bundleFree
            ? (locale === 'en' ? 'Lifetime codes claimed during a free offer remain valid after it ends.' : '限免期间领取的永久激活码在活动结束后继续有效。')
            : (locale === 'en' ? 'Meteor Pass covers the XIsland tool line and future tools on that line; lab and open-source products remain free.' : 'Meteor Pass 覆盖 XIsland 工具线及该线未来工具；实验室与开源产品保持免费。')}
        </p>

        {/* 购买和管理员赠送的激活码统一到账户查看。 */}
        <div className="text-center mt-10 scroll-animate" style={{ animationDelay: '0.3s' }}>
          <Link
            href="/account#software-licenses"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            {t('activationCodesCta')}
          </Link>
          <p className="mt-3 text-sm text-white/70">{t('activationCodesHint')}</p>
        </div>

        {/* 其它获取方式 */}
        <div className="text-center mt-10 scroll-animate space-y-4" style={{ animationDelay: '0.4s' }}>
          <div>
            <Link
              href="/student"
              className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm font-medium text-violet-300 transition-colors hover:bg-violet-500/20"
            >
              {t('studentCta')}
            </Link>
          </div>

          <p className="text-white/60">
            {t('singleAppPrompt')}
            <Link
              href="/products"
              className="ml-2 text-primary transition-colors hover:text-primary/80"
            >
              {t('singleAppCta')}
            </Link>
          </p>

          <p className="text-white/60">
            {t('enterprisePrompt')}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="ml-2 text-primary transition-colors hover:text-primary/80"
            >
              {t('enterpriseCta')}
            </a>
          </p>

          <p className="t-footnote text-white/60 max-w-xl mx-auto">
            {t('scopeNote')}
          </p>
        </div>
      </div>

    </section>
  );
}

/**
 * 定价页专属的星座星图背景：三档价格卡是三颗主星，星轨连线横向贯穿，
 * 背景铺一层弥散星点与紫色光晕，让纯黑背景不再平坦。
 *
 * - 纯装饰，`aria-hidden`，不承载交互、不拦截点击
 * - `id` 用于渐变引用，避免 SSR 下多个实例撞 id
 * - 连线/星点用确定性坐标（写死），不做随机，保证每次渲染一致、无水合抖动
 * - 星点给稳定的小尺寸，避免移动端小屏下糊成一团
 */
function ConstellationField() {
  const SPEC = [
    { x: '16%', y: '34%', r: 2.5, halo: 42 },
    { x: '50%', y: '30%', r: 3, halo: 52 },
    { x: '84%', y: '34%', r: 2.5, halo: 42 },
  ];
  const FIELD_STARS = [
    { x: 8, y: 22, r: 1.2 },
    { x: 15, y: 62, r: 1.6 },
    { x: 24, y: 44, r: 1 },
    { x: 33, y: 70, r: 1.4 },
    { x: 42, y: 55, r: 1.1 },
    { x: 58, y: 66, r: 1.5 },
    { x: 66, y: 45, r: 1 },
    { x: 74, y: 60, r: 1.6 },
    { x: 82, y: 40, r: 1.1 },
    { x: 91, y: 68, r: 1.3 },
  ];

  return (
    <div
      aria-hidden
      data-pricing-constellation
      className="pointer-events-none absolute inset-0"
    >
      <div className="absolute inset-0 hidden md:block">
        {/* 星轨连线：三颗主星之间的贯穿线，两端渐隐 */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="pricing-orbit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--site-accent)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--site-accent)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--site-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* 贯穿三卡的星轨 */}
          <path
            d="M 16 34 C 30 20, 38 42, 50 30 C 60 20, 70 42, 84 34"
            fill="none"
            stroke="url(#pricing-orbit)"
            strokeWidth="0.35"
            strokeLinecap="round"
          />
          {/* 次级伴线，增加层次 */}
          <path
            d="M 16 34 L 50 30 L 84 34"
            fill="none"
            stroke="var(--site-accent)"
            strokeOpacity="0.28"
            strokeWidth="0.2"
            strokeLinecap="round"
            strokeDasharray="1.4 2.4"
          />
        </svg>

        {/* 三颗主星：光晕 + 星核 */}
        {SPEC.map((s, i) => (
          <span
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: s.x, top: s.y }}
          >
            <span
              className="absolute rounded-full blur-[6px]"
              style={{
                width: s.halo,
                height: s.halo,
                left: -s.halo / 2,
                top: -s.halo / 2,
                background: 'radial-gradient(circle, var(--site-accent-soft), transparent 70%)',
              }}
            />
            <span
              className="block rounded-full bg-white"
              style={{ width: s.r * 4, height: s.r * 4, boxShadow: '0 0 8px var(--site-accent)' }}
            />
          </span>
        ))}

        {/* 背景散星 */}
        {FIELD_STARS.map((s, i) => (
          <span
            key={`f${i}`}
            className="absolute rounded-full bg-white/70"
            style={{
              width: s.r * 2,
              height: s.r * 2,
              left: `${s.x}%`,
              top: `${s.y}%`,
            }}
          />
        ))}
      </div>

      {/* 移动端纵向星轨：在卡片左侧保留三档之间的文化联系 */}
      <div className="absolute -left-1 inset-y-2 w-5 md:hidden">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 20 100" preserveAspectRatio="none">
          <path
            d="M10 2 C3 20, 17 34, 10 50 C3 66, 17 80, 10 98"
            fill="none"
            stroke="var(--site-accent)"
            strokeOpacity="0.42"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
          <path
            d="M10 16 L10 50 L10 84"
            fill="none"
            stroke="var(--site-accent)"
            strokeOpacity="0.24"
            strokeWidth="0.35"
            strokeDasharray="1.5 2.5"
          />
        </svg>
        {[16, 50, 84].map((top) => (
          <span
            key={top}
            className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_var(--site-accent)]"
            style={{ top: `${top}%` }}
          />
        ))}
      </div>
    </div>
  );
}
