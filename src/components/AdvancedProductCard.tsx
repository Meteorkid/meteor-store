'use client';

import { useRef, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { LocalizedProduct } from '@/data/products';
import { SHOW_PRICING, categoryColors, categoryLabels, categoryLabelsEn } from '@/lib/constants';
import ProductVisual from './ProductVisual';
import { DARK_COVER_PRODUCT_IDS } from '@/data/product-cover-sources';
import { freeLicenseClaimLabel } from '@/data/free-license-offer';
import ProductLogo from './ProductLogo';
import TransitionLink from './TransitionLink';

interface AdvancedProductCardProps {
  product: LocalizedProduct;
  freeLifetimeClaim?: boolean;
  /** 最新版本发布日期（YYYY-MM-DD），服务端从 release 快照算好传入；无真实数据不传 */
  releaseDate?: string;
}

export default function AdvancedProductCard({ product, freeLifetimeClaim = false, releaseDate }: AdvancedProductCardProps) {
  const locale = useLocale();
  const t = useTranslations('ProductsPage');
  const cardRef = useRef<HTMLDivElement>(null);
  const minPrice = SHOW_PRICING ? Math.min(...product.pricing.map((p) => p.price)) : 0;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <TransitionLink href={`/products/${product.id}`} className="group relative block">
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/10 hover:shadow-2xl hover:shadow-primary/5"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Glow effect */}
        <div className="card-glow" />

        {/* Background gradient on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500`}
        />

        <div className="relative">
          {/* 真实界面封面：与产品页一致的视觉呈现 */}
          <ProductVisual product={product} showDemo caption={DARK_COVER_PRODUCT_IDS.has(product.id)} className="mb-4" transitionName={`product-visual-${product.id}`} />

          {/* Category badge */}
          <div
            className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium mb-3 ${
              categoryColors[product.category] || 'text-white/60 bg-white/5'
            }`}
          >
            {(locale === 'en' ? categoryLabelsEn : categoryLabels)[product.category] || product.category}
          </div>

          {/* Title */}
          <div className="mb-4 flex items-start gap-3">
            <ProductLogo src={product.logo} />
            <div className="min-w-0">
              <h3 className="mb-1.5 break-words text-lg font-semibold text-white transition-colors group-hover:text-primary" style={{ viewTransitionName: `product-title-${product.id}` }}>
                {product.name}
              </h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-white/60">{product.tagline}</p>
            </div>
          </div>

          {/* 决策信息：平台 / 版本 / 更新日期。数据里没有的字段不显示，不编造 */}
          <div className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px] text-white/55">
            {product.platforms.slice(0, 3).map((platform) => (
              <span key={platform} className="rounded-full bg-white/[0.06] px-2 py-0.5">{platform}</span>
            ))}
            {product.downloads?.find((d) => d.version)?.version && (
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5">v{product.downloads.find((d) => d.version)?.version}</span>
            )}
            {releaseDate && (
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5">{locale === 'en' ? `Updated ${releaseDate}` : `${releaseDate} 更新`}</span>
            )}
          </div>

          {/* Price + CTA row */}
          <div className="flex items-center justify-between">
            {SHOW_PRICING && (
              <div className="flex items-baseline gap-1">
                {minPrice === 0 ? (
                  <span className="flex items-baseline gap-1.5">
                    {freeLifetimeClaim && product.pricing.find((plan) => plan.originalPrice)?.originalPrice ? (
                      <span className="text-sm text-white/35 line-through">¥{product.pricing.find((plan) => plan.originalPrice)?.originalPrice}</span>
                    ) : null}
                    <span className="text-emerald-400 font-semibold text-sm">{freeLifetimeClaim ? freeLicenseClaimLabel[locale as 'zh' | 'en'] : t('free')}</span>
                  </span>
                ) : (
                  <>
                    <span className="text-xl font-bold text-white">¥{minPrice}</span>
                    <span className="text-xs text-white/60">{t('from')}</span>
                  </>
                )}
              </div>
            )}

            <span className="text-xs text-white/60 group-hover:text-primary transition-colors flex items-center gap-1">
              {t('details')}
              <svg
                className="w-3 h-3 group-hover:translate-x-0.5 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </TransitionLink>
  );
}
