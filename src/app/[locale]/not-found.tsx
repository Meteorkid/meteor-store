'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import KaleidoscopeCanvas from '@/components/KaleidoscopeCanvas';
import MeteorRunnerGame from '@/components/MeteorRunnerGame';

export default function NotFound() {
  const t = useTranslations('NotFoundPage');

  return (
    <main id="main-content" className="not-found-page relative min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-16 overflow-x-hidden">
      {/* 镜面万花筒背景 */}
      <KaleidoscopeCanvas />

      <div className="relative w-full max-w-[680px] text-center">
        {/* 北斗七星：斗柄指向下方的「回首页」，一颗暗淡的星为你指路 */}
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="mx-auto mb-6 h-14 w-14"
          style={{ transform: 'rotate(180deg)' }}
        >
          <path
            d="M36 12 L12 34 L34 62 L58 42 L36 12 M58 42 L76 56 L87 70 L94 85"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx="36" cy="12" r="6" fill="#e8e8f4" style={{ filter: 'drop-shadow(0 0 4px var(--site-accent))' }} />
          <circle cx="12" cy="34" r="4" fill="#cfcfe0" />
          <circle cx="34" cy="62" r="4" fill="#c9c9dc" />
          <circle cx="58" cy="42" r="4" fill="#c9c9dc" />
          <circle cx="76" cy="56" r="4" fill="#dcdce8" />
          <circle cx="87" cy="70" r="4" fill="#dcdce8" />
          <circle cx="94" cy="85" r="4" fill="#cfcfe0" />
        </svg>
        <p className="text-8xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
          404
        </p>
        <h1 className="text-2xl font-bold text-white mb-4">{t('title')}</h1>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          {t('description')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            {t('backHome')}
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/15 text-white/80 rounded-lg hover:bg-white/5 transition-colors font-medium"
          >
            {t('seeProducts')}
          </Link>
        </div>
        <div className="mt-12">
          <p className="t-footnote text-white/60 mb-3">{t('gameIntro')}</p>
          <MeteorRunnerGame />
        </div>

        <p className="text-white/60 text-xs mt-10">
          {t('hint')}
        </p>
      </div>
    </main>
  );
}
