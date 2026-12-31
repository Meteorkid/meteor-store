'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { ANNUAL_DISCOUNT } from '@/lib/constants';
import { CheckIconSm } from './CheckIcon';
import PaymentModal from './PaymentModal';
import { useAuth } from './AuthProvider';
import { checkoutChoice, checkoutPath } from '@/lib/pricing/return';
import { buildLoginHref } from '@/lib/login-return';
import { SOFTWARE_PRODUCT_IDS } from '@/lib/software-licenses/types';

import { PASS_PRODUCT_ID, type PassPlanId } from '@/data/pass';
import { freeLicenseBadgeLabel } from '@/data/free-license-offer';

interface PricingCardProps {
  name: string;
  subtitle?: string;
  price: number;
  basePrice?: number;
  /** 限免前的原价：有值时划掉展示，说明当前 ¥0 是折扣价而不是产品本身不值钱 */
  originalPrice?: number;
  period?: string;
  features: string[];
  isPopular?: boolean;
  productId?: string;
  productName?: string;
  planId?: string;
  href?: string;
  isAnnual?: boolean;
  /** 用户当前持有的 Pass 档位，用于智能 CTA 文案 */
  currentPassPlan?: PassPlanId | null;
  passStatusState?: 'ready' | 'loading' | 'error';
  /**
   * 免费档领取成功后跳转的地址。
   *
   * 桌面软件（XIsland / XNook）领取的是**永久激活码**，跳账户页的激活码面板；
   * 站内应用没有码，留空则沿用 `/apps/{id}`。
   */
  claimDoneHref?: string;
  /**
   * 无需领取、直接可下载时的锚点（如 `#download`）。
   *
   * 只给「免费且不需要激活码」的桌面软件用（如 statux）：
   * 这类产品走领取会先要求登录，登录后又跳到不存在的 `/apps/{id}`。
   */
  freeDownloadHref?: string;
}

export default function PricingCard({
  name,
  subtitle,
  price,
  basePrice,
  originalPrice,
  period,
  features,
  isPopular,
  productId,
  productName,
  planId,
  href,
  isAnnual,
  currentPassPlan,
  passStatusState = 'ready',
  claimDoneHref,
  freeDownloadHref,
}: PricingCardProps) {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [claiming, setClaiming] = useState(false);
  const [claimError, setClaimError] = useState('');
  const t = useTranslations('PricingCard');
  const passText = useTranslations('PassStatus');
  const locale = useLocale();
  const router = useRouter();
  const { user } = useAuth();
  const choice = checkoutChoice(productId, planId);
  const anchor = choice?.anchor === 'pricing' ? undefined : choice?.anchor;

  /**
   * 免费入库：把产品记进当前账号，之后 /apps 能打开、订单记录里也查得到。
   * 以前这里是跳 /products/{id}#download，但多数产品没有下载区，
   * 站内应用又要 entitlement 才放行，免费档等于拿不到也用不了。
   */
  const handleClaim = async () => {
    if (!productId) return;
    if (!user) {
      router.push(buildLoginHref(productId === 'mac-desktop-bundle' ? (locale === 'en' ? '/pricing?currency=CNY#bundle' : '/pricing#bundle') : `/products/${productId}#pricing`));
      return;
    }
    setClaiming(true);
    setClaimError('');
    try {
      const res = await fetch('/api/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      // 完整导航重新读取授权，避免返回同一产品页时沿用领取前的客户端状态。
      window.location.assign(claimDoneHref ?? `/${locale}/apps/${productId}`);
    } catch (err) {
      setClaimError(err instanceof Error ? err.message : t('claimFailed'));
      setClaiming(false);
    }
  };

  const handlePurchase = () => {
    if (price === 0) {
      // 不需要激活码的桌面软件：直接带用户去下载区，不逼他先登录。
      // 需要发码的产品（xisland / xnook）不能走这条，否则领不到激活码。
      if (freeDownloadHref) {
        const target = document.querySelector(freeDownloadHref);
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      handleClaim();
      return;
    }

    if (passStatusState !== 'ready') return;

    const isSoftwareProduct = productId === PASS_PRODUCT_ID || productId === 'mac-desktop-bundle' || SOFTWARE_PRODUCT_IDS.some(id => id === productId);
    const isLifetimePlan = planId === 'lifetime' && !isAnnual;
    if (isSoftwareProduct && !isLifetimePlan) {
      if (!user?.id) {
        const currency = locale === 'en' ? '?currency=CNY' : '';
        const fallback = productId === PASS_PRODUCT_ID || productId === 'mac-desktop-bundle'
          ? `/pricing${currency}` : `/products/${productId}${currency}#pricing`;
        const next = choice ? checkoutPath(choice, locale) : fallback;
        router.push(buildLoginHref(next));
        return;
      }
      if (!user.emailVerified) {
        router.push('/account');
        return;
      }
    }

    if (href) {
      const url = isAnnual ? `${href}?annual=true` : href;
      window.location.href = url;
      return;
    }

    setShowPaymentModal(true);
  };

  return (
    <>
      <div
        id={anchor}
        className={`glass-card glass-card-badge-safe group relative scroll-mt-24 rounded-2xl p-6 target:outline-2 target:outline-offset-4 target:outline-[var(--site-accent)] transition-all duration-300 ${
          isPopular
            ? 'pricing-featured-glow !bg-gradient-to-b !from-primary/10 !via-primary/5 !to-transparent !border-t-purple-400/40 !border-l-purple-400/20 !border-r-purple-400/10 !border-b-purple-400/5 scale-[1.02]'
            : ''
        }`}
      >
        {/* Popular Badge */}
        {isPopular && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <span className="pricing-popular-badge px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-[11px] font-semibold text-white tracking-wide uppercase">
              {t('popular')}
            </span>
          </div>
        )}

        {/* Plan Name */}
        <div className="mb-4">
          <h3 className={`text-sm font-medium ${isPopular ? 'text-primary' : 'text-muted-foreground'}`}>
            {name}
          </h3>
          {subtitle && (
            <p className={`t-footnote mt-1 ${isPopular ? 'text-purple-300/55' : 'text-white/35'}`}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Price */}
        <div className="mb-6">
          {price === 0 ? (
            <div className="flex flex-wrap items-baseline gap-2">
              {originalPrice ? (
                <span className="text-lg text-white/65 line-through">¥{originalPrice}</span>
              ) : null}
              <span className="text-3xl font-bold text-emerald-400">{t('free')}</span>
              {originalPrice ? (
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  {freeLicenseBadgeLabel[locale as 'zh' | 'en']}
                </span>
              ) : null}
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-baseline gap-2">
                {originalPrice ? (
                  <span className="text-lg text-white/65 line-through">¥{originalPrice}</span>
                ) : null}
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white">¥{price}</span>
                  {period && (
                    <span className="text-sm text-white/40">
                      {period === '买断' || period === 'lifetime' ? ` · ${period}` : `/${period}`}
                    </span>
                  )}
                </div>
                {originalPrice ? (
                  <span className="pricing-discount-badge rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    {t('discount')}
                  </span>
                ) : null}
              </div>
              {isAnnual && basePrice && (
                <p className="text-sm text-emerald-400 mt-1">
                  {t('perYear', { amount: Math.round(basePrice * ANNUAL_DISCOUNT * 12 * 100) / 100 })}
                </p>
              )}
            </>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm">
              <CheckIconSm className={isPopular ? 'text-primary' : 'text-emerald-400'} />
              <span className="text-white/60">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        {(() => {
          const cardPlan = productId === PASS_PRODUCT_ID && ['monthly', 'annual', 'lifetime'].includes(planId ?? '') ? planId : null;
          const isOwned = !!cardPlan && currentPassPlan === 'lifetime';
          // 智能 CTA：根据用户当前 Pass 档位显示不同文案
          const getCtaText = () => {
            if (price === 0) {
              if (freeDownloadHref) return t('downloadFree');
              if (claimDoneHref) return claiming ? t('claimingLicense') : t('claimLicense');
              return claiming ? t('claiming') : t('claimFree');
            }
            if (passStatusState !== 'ready') return passText(passStatusState === 'loading' ? 'checking' : 'unavailable');
            if (!currentPassPlan) return t('buyNow');
            
            if (!cardPlan) return t('buyNow');
            if (isOwned) return t('lifetimeOwned');
            // 月/年购买是增加期限，已有该档也必须允许提前续费。
            return t(cardPlan === 'lifetime' ? 'upgrade' : 'renew');
          };

          const ctaText = getCtaText();

          return (
            <button
              onClick={handlePurchase}
              disabled={claiming || !!isOwned || (price > 0 && passStatusState !== 'ready')}
              className={`w-full py-3 rounded-xl text-sm font-medium transition-all duration-300 disabled:opacity-50 ${
                isPopular
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 shadow-lg shadow-primary/20'
                  : 'bg-white/[0.06] text-white hover:bg-white/[0.1] border border-white/[0.06]'
              }`}
            >
              {ctaText}
            </button>
          );
        })()}

        {claimError && (
          <p className="mt-3 text-center text-sm text-red-400">{claimError}</p>
        )}
      </div>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        productId={productId || ''}
        productName={productName || ''}
        planId={planId}
        planName={name}
        price={price}
        basePrice={basePrice ?? price}
        period={period}
        isAnnual={isAnnual}
      />
    </>
  );
}
