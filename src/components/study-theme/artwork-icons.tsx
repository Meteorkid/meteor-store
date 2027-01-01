'use client';

import { useId } from 'react';
import type { WorkbenchIconName } from './icons';

/**
 * 学习工作台 v10 专属液态金属单色图标系统（Apple #F5F5F7 / #1D1D1F + Grok #050505 / #FCFCFC）。
 * 彻底移除彩虹配色：统一为「银白/石墨液态金属 + 单一 Apple Blue #0071E3 强调细节」，
 * 仅在 `daily` 日轮中心保留 1 枚极小的 Grok Orange #FF6B35 光点作为唯一暖色信号（面积 <2%）。
 */

interface CoreAppArtworkProps {
  id: string;
  size?: number;
}

export function CoreAppArtwork({ id, size = 38 }: CoreAppArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const p = `ca-${id}-${uid}`;

  if (id === 'study') {
    // 层叠银灰玻璃书页 / 桌面窗口 + Apple Blue 书签
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="8" y1="6" x2="38" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#636366" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="12" y1="10" x2="40" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e5e5ea" />
          </linearGradient>
          <linearGradient id={`${p}-c`} x1="31" y1="8" x2="36" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2997ff" />
            <stop offset="100%" stopColor="#0071e3" />
          </linearGradient>
        </defs>
        <rect x="6" y="10" width="29" height="31" rx="7" transform="rotate(-7 6 10)" fill={`url(#${p}-a)`} opacity="0.34" />
        <rect x="10" y="9" width="30" height="31" rx="7.5" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.52)" strokeWidth="1.1" />
        <rect x="14" y="13.5" width="22" height="22" rx="4.5" fill={`url(#${p}-b)`} />
        <path d="M18 19.5h12.5M18 24.5h9.5M18 29.5h6.5" stroke="#1d1d1f" strokeWidth="2.1" strokeLinecap="round" opacity="0.78" />
        <path d="M30 8.5h6v10.5l-3-2.2-3 2.2V8.5Z" fill={`url(#${p}-c)`} stroke="rgba(255,255,255,0.65)" strokeWidth="0.9" />
        <path d="M12.5 14c3.5-3.2 14.5-3.6 25-2" stroke="rgba(255,255,255,0.55)" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'algorithms') {
    // 石墨金属尖括号 + Apple Blue 发光节点光标
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="8" y1="8" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#48484a" />
            <stop offset="100%" stopColor="#141416" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="16" y1="10" x2="34" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#c7c7cc" />
          </linearGradient>
        </defs>
        <rect x="7" y="9" width="34" height="30" rx="9" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.34)" strokeWidth="1.1" />
        <path d="M19.5 17.5 12.8 24l6.7 6.5" stroke={`url(#${p}-b)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28.5 17.5 35.2 24l-6.7 6.5" stroke={`url(#${p}-b)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M26.2 15.2 21.8 32.8" stroke="#2997ff" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="34.5" cy="14" r="2.6" fill="#0071e3" stroke="rgba(255,255,255,0.75)" strokeWidth="0.9" />
        <path d="M11 12.5c6-2.2 20-2.2 26 0" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'listening') {
    // 银灰液态金属耳机 + Apple Blue 声波拱
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="10" y1="8" x2="38" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#727278" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="8" y1="22" x2="18" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d2d2d7" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="25" r="15.5" fill="#86868b" opacity="0.14" />
        <path d="M11 26v-2c0-7.2 5.8-13 13-13s13 5.8 13 13v2" stroke={`url(#${p}-a)`} strokeWidth="4.2" strokeLinecap="round" />
        <path d="M13.5 21.5c1.8-5.4 5.8-8.2 10.5-8.2s8.7 2.8 10.5 8.2" stroke="rgba(255,255,255,0.52)" strokeWidth="1.1" strokeLinecap="round" />
        <rect x="8.5" y="23.5" width="8.5" height="14.5" rx="4.2" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.48)" strokeWidth="1" />
        <rect x="31" y="23.5" width="8.5" height="14.5" rx="4.2" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.48)" strokeWidth="1" />
        <rect x="10.8" y="25.8" width="3.8" height="9.8" rx="1.9" fill={`url(#${p}-b)`} opacity="0.6" />
        <rect x="33.4" y="25.8" width="3.8" height="9.8" rx="1.9" fill={`url(#${p}-b)`} opacity="0.6" />
        <path d="M21 26.5c1.8-1.4 4.2-1.4 6 0M19.5 30.8c2.7-2 6.3-2 9 0" stroke="#0071e3" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="24" cy="34.2" r="1.7" fill="#2997ff" />
      </svg>
    );
  }

  if (id === 'daily') {
    // 银白玻璃日轮 + 单点 Grok Orange #FF6B35 微暖光核
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id={`${p}-s`} cx="36%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="56%" stopColor="#d2d2d7" />
            <stop offset="100%" stopColor="#6e6e73" />
          </radialGradient>
          <linearGradient id={`${p}-h`} x1="8" y1="28" x2="40" y2="41" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#e5e5ea" stopOpacity="0.82" />
          </linearGradient>
        </defs>
        <path d="M24 6.5v4.2M11.6 11.6l3 3M36.4 11.6l-3 3M7 24h4M37 24h4" stroke="#6e6e73" strokeWidth="2.3" strokeLinecap="round" opacity="0.8" />
        <circle cx="24" cy="24.5" r="10.2" fill={`url(#${p}-s)`} stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" />
        <circle cx="24" cy="23.5" r="3.4" fill="#ff6b35" />
        <ellipse cx="21" cy="19.5" rx="3.4" ry="1.6" transform="rotate(-24 21 19.5)" fill="rgba(255,255,255,0.72)" />
        <path d="M7.5 32.5c5.2-3.4 27.8-3.4 33 0v3.5a5 5 0 0 1-5 5h-23a5 5 0 0 1-5-5v-3.5Z" fill={`url(#${p}-h)`} stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        <path d="M13 34.5h22" stroke="rgba(29,29,31,0.18)" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'products') {
    // 银灰石墨等轴测玻璃立方体（三面明暗分层）
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-top`} x1="12" y1="8" x2="36" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d2d2d7" />
          </linearGradient>
          <linearGradient id={`${p}-left`} x1="8" y1="18" x2="24" y2="41" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#48484a" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-right`} x1="24" y1="18" x2="40" y2="41" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a1a1a6" />
            <stop offset="100%" stopColor="#636366" />
          </linearGradient>
        </defs>
        <path d="M24 8.5 37.5 16 24 23.5 10.5 16 24 8.5Z" fill={`url(#${p}-top)`} stroke="rgba(255,255,255,0.85)" strokeWidth="1" strokeLinejoin="round" />
        <path d="M10.5 16 24 23.5V39L10.5 31.5V16Z" fill={`url(#${p}-left)`} stroke="rgba(255,255,255,0.32)" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M37.5 16 24 23.5V39l13.5-7.5V16Z" fill={`url(#${p}-right)`} stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M24 23.5V39" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
        <path d="M15.5 15.8 24 11l8.5 4.8" stroke="#0071e3" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      </svg>
    );
  }

  if (id === 'masters') {
    // 银灰石墨学位帽 + Apple Blue 流苏
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="6" y1="12" x2="42" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#636366" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="14" y1="24" x2="34" y2="39" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8e8e93" />
            <stop offset="100%" stopColor="#2c2c2e" />
          </linearGradient>
        </defs>
        <path d="M13.5 23.5V32c0 3.6 4.8 6.5 10.5 6.5S34.5 35.6 34.5 32v-8.5" fill={`url(#${p}-b)`} stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
        <path d="M24 9 43 18.2 24 27.4 5 18.2 24 9Z" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.56)" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M11 18.2 24 11.8l13 6.4" stroke="rgba(255,255,255,0.52)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M38.5 20.4v10.8" stroke="#0071e3" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="38.5" cy="32.8" r="2.8" fill="#2997ff" stroke="rgba(255,255,255,0.75)" strokeWidth="0.9" />
        <circle cx="24" cy="18.2" r="2.1" fill="#ffffff" />
      </svg>
    );
  }

  if (id === 'blog') {
    // 液态石墨钢笔尖 + Apple Blue 墨滴
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="12" y1="8" x2="36" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8e8e93" />
            <stop offset="52%" stopColor="#2c2c2e" />
            <stop offset="100%" stopColor="#141416" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="18" y1="10" x2="28" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#d2d2d7" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <path d="M24 6.5 36.5 21 30.5 36.5h-13L11.5 21 24 6.5Z" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.56)" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M24 6.5v16" stroke="rgba(255,255,255,0.82)" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M15.5 20.8 24 9.5l3 14.5" fill={`url(#${p}-b)`} />
        <circle cx="24" cy="24.2" r="3.2" fill="#f5f5f7" stroke="#1d1d1f" strokeWidth="1.1" />
        <rect x="16" y="36.2" width="16" height="4.8" rx="2.4" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.48)" strokeWidth="1" />
        <circle cx="37.5" cy="12" r="2.5" fill="#0071e3" stroke="rgba(255,255,255,0.8)" strokeWidth="0.9" />
      </svg>
    );
  }

  if (id === 'courses') {
    // 层叠课表日历卡 + Apple Blue 重点节次点
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#636366" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="10" y1="16" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e5e5ea" />
          </linearGradient>
        </defs>
        <rect x="8" y="10" width="32" height="30" rx="7.5" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.48)" strokeWidth="1.1" />
        <rect x="11.5" y="17.5" width="25" height="19" rx="4.5" fill={`url(#${p}-b)`} />
        <path d="M16 7.5v5M32 7.5v5" stroke="#d2d2d7" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="15.5" y="21.5" width="4.8" height="4.4" rx="1.4" fill="#1d1d1f" opacity="0.22" />
        <rect x="22" y="21.5" width="4.8" height="4.4" rx="1.4" fill="#0071e3" />
        <rect x="28.5" y="21.5" width="4.8" height="4.4" rx="1.4" fill="#1d1d1f" opacity="0.22" />
        <rect x="15.5" y="28.2" width="11.2" height="4.2" rx="1.4" fill="#1d1d1f" opacity="0.16" />
        <rect x="28.5" y="28.2" width="4.8" height="4.2" rx="1.4" fill="#2997ff" opacity="0.72" />
      </svg>
    );
  }

  if (id === 'ielts') {
    // 双页对照作文稿 + Apple Blue 评分划线
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="8" y1="8" x2="26" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#636366" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="22" y1="10" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d2d2d7" />
          </linearGradient>
        </defs>
        <rect x="7" y="10" width="18" height="28" rx="4.5" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.44)" strokeWidth="1" />
        <path d="M11 17h10M11 22h8M11 27h9M11 32h6" stroke="rgba(255,255,255,0.72)" strokeWidth="1.9" strokeLinecap="round" />
        <rect x="23" y="8" width="18" height="30" rx="4.5" fill={`url(#${p}-b)`} stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
        <path d="M27 15h10M27 20h10M27 25h7" stroke="#1d1d1f" strokeWidth="1.9" strokeLinecap="round" opacity="0.68" />
        <path d="M27 30.5h9.5" stroke="#0071e3" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="37.5" cy="12" r="2.2" fill="#2997ff" />
      </svg>
    );
  }

  if (id === 'tem8') {
    // 折叠全真试卷 + Apple Blue 「8」徽章印记
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f5f5f7" />
            <stop offset="100%" stopColor="#c7c7cc" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="25" y1="22" x2="41" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2997ff" />
            <stop offset="100%" stopColor="#0071e3" />
          </linearGradient>
        </defs>
        <rect x="8" y="10" width="26" height="31" rx="5.5" fill="#3a3a3c" opacity="0.32" transform="rotate(-5 8 10)" />
        <rect x="11" y="7" width="26" height="32" rx="5.5" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.85)" strokeWidth="1.1" />
        <path d="M16 14h16M16 19h12M16 24h9" stroke="#1d1d1f" strokeWidth="2" strokeLinecap="round" opacity="0.62" />
        <circle cx="32.5" cy="31.5" r="8.8" fill={`url(#${p}-b)`} stroke="rgba(255,255,255,0.82)" strokeWidth="1.1" />
        <text x="32.5" y="35.3" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700" fontFamily="-apple-system, 'SF Pro Display', sans-serif">8</text>
      </svg>
    );
  }

  if (id === 'debate') {
    // 交叠双语气泡（石墨 + 银白）+ Apple Blue 焦点条
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="6" y1="8" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#58585c" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="18" y1="18" x2="42" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#d2d2d7" />
          </linearGradient>
        </defs>
        <path d="M9 12a5 5 0 0 1 5-5h17a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H17l-6 5v-5.3A5 5 0 0 1 9 22V12Z" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
        <path d="M14.5 14h15M14.5 19h10" stroke="rgba(255,255,255,0.72)" strokeWidth="2" strokeLinecap="round" />
        <path d="M19 23a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-2v5l-6-5h-6a5 5 0 0 1-5-5v-9Z" fill={`url(#${p}-b)`} stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
        <path d="M24.5 25.5h12" stroke="#0071e3" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M24.5 30.5h8.5" stroke="#1d1d1f" strokeWidth="1.9" strokeLinecap="round" opacity="0.55" />
      </svg>
    );
  }

  if (id === 'vocabulary') {
    // 叠层记忆闪卡 + Apple Blue 书签角标
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="10" y1="8" x2="38" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e5e5ea" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="6" y1="14" x2="34" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#48484a" />
            <stop offset="100%" stopColor="#141416" />
          </linearGradient>
        </defs>
        <rect x="13" y="7" width="27" height="22" rx="5.5" transform="rotate(6 13 7)" fill={`url(#${p}-a)`} stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
        <rect x="8" y="15" width="31" height="24" rx="6" fill={`url(#${p}-b)`} stroke="rgba(255,255,255,0.42)" strokeWidth="1.1" />
        <text x="19" y="31.5" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="600" fontFamily="-apple-system, 'SF Pro Display', sans-serif">Aa</text>
        <path d="M29.5 23h5.5M29.5 28h4M29.5 33h5" stroke="rgba(255,255,255,0.58)" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="35.5" cy="14" r="3.4" fill="#0071e3" stroke="rgba(255,255,255,0.88)" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'pathfinder') {
    // 路径规划曲线与航点 + Apple Blue 终点针
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-bg`} x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#48484a" />
            <stop offset="100%" stopColor="#141416" />
          </linearGradient>
        </defs>
        <rect x="7" y="7" width="34" height="34" rx="9" fill={`url(#${p}-bg)`} stroke="rgba(255,255,255,0.38)" strokeWidth="1.1" />
        <path d="M14.5 33.5c0-7.5 19-6 19-14.5 0-2.8-2-4.5-4.5-4.5" stroke="rgba(255,255,255,0.82)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.1 4.8" />
        <path d="M14.5 33.5c0-7.5 19-6 19-14.5" stroke="rgba(255,255,255,0.3)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="14.5" cy="33.5" r="3.2" fill="#f5f5f7" stroke="#1d1d1f" strokeWidth="1" />
        <circle cx="24" cy="25" r="2.6" fill="#d2d2d7" />
        <circle cx="32.5" cy="15.5" r="4.8" fill="#0071e3" stroke="rgba(255,255,255,0.88)" strokeWidth="1.1" />
        <circle cx="32.5" cy="15.5" r="1.8" fill="#ffffff" />
      </svg>
    );
  }

  if (id === 'competitions') {
    // 雕塑旗杆与金属锦旗 + Apple Blue 旗尖标识
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="14" y1="10" x2="38" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#636366" />
            <stop offset="100%" stopColor="#1d1d1f" />
          </linearGradient>
          <linearGradient id={`${p}-b`} x1="28" y1="10" x2="40" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2997ff" />
            <stop offset="100%" stopColor="#0071e3" />
          </linearGradient>
        </defs>
        <rect x="11" y="36" width="26" height="5" rx="2.5" fill="rgba(29,29,31,0.22)" />
        <path d="M14.5 9v29" stroke="#1d1d1f" strokeWidth="2.9" strokeLinecap="round" />
        <path d="M15.5 10.5h22.5l-5.2 7.8 5.2 7.8H15.5V10.5Z" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.52)" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M29.5 10.5h8.5l-5.2 7.8 5.2 7.8h-8.5l-5-7.8 5-7.8Z" fill={`url(#${p}-b)`} opacity="0.92" />
        <path d="M18.5 14h6.5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="14.5" cy="9" r="2.2" fill="#f5f5f7" stroke="#1d1d1f" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'phd') {
    // 博士帽 + 轨道学术环 + Apple Blue 流苏/节点
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${p}-a`} x1="8" y1="12" x2="40" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#48484a" />
            <stop offset="100%" stopColor="#0a0a0c" />
          </linearGradient>
        </defs>
        <ellipse cx="24" cy="27" rx="18" ry="8.5" transform="rotate(-14 24 27)" stroke="#86868b" strokeWidth="1.6" strokeOpacity="0.65" />
        <path d="M15 22.5v8.2c0 3.2 4 5.8 9 5.8s9-2.6 9-5.8v-8.2" fill="#2c2c2e" stroke="rgba(255,255,255,0.34)" strokeWidth="1" />
        <path d="M24 9.5 41 18 24 26.5 7 18 24 9.5Z" fill={`url(#${p}-a)`} stroke="rgba(255,255,255,0.58)" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M37 20v9.5" stroke="#0071e3" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="37" cy="31" r="2.4" fill="#2997ff" stroke="#ffffff" strokeWidth="0.8" />
        <circle cx="10.2" cy="31.2" r="2.6" fill="#0071e3" stroke="#ffffff" strokeWidth="0.85" />
      </svg>
    );
  }

  // docs — 银白石墨罗盘 + Apple Blue 北向指针
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={`${p}-bg`} cx="35%" cy="25%" r="75%">
          <stop offset="0%" stopColor="#8e8e93" />
          <stop offset="60%" stopColor="#2c2c2e" />
          <stop offset="100%" stopColor="#141416" />
        </radialGradient>
        <linearGradient id={`${p}-n`} x1="20" y1="12" x2="32" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2997ff" />
          <stop offset="100%" stopColor="#0071e3" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="16.5" fill={`url(#${p}-bg)`} stroke="rgba(255,255,255,0.6)" strokeWidth="1.3" />
      <circle cx="24" cy="24" r="12.6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.9" />
      <path d="M24 9.5v2.4M24 36.1v2.4M9.5 24h2.4M36.1 24h2.4" stroke="rgba(255,255,255,0.72)" strokeWidth="1.7" strokeLinecap="round" />
      <path d="m32.2 15.8-4.8 11.6L15.8 32.2l4.8-11.6 11.6-4.8Z" fill="#f5f5f7" stroke="rgba(0,0,0,0.22)" strokeWidth="0.7" />
      <path d="m32.2 15.8-4.8 11.6-6.8-6.8 11.6-4.8Z" fill={`url(#${p}-n)`} />
      <circle cx="24" cy="24" r="2.4" fill="#fff" stroke="#1d1d1f" strokeWidth="1" />
    </svg>
  );
}

/**
 * 2.5D 单色雕塑图标（继承 currentColor，配合中性银灰与单一 Apple Blue 焦点）。
 */
export function SculptIcon({ name, size = 18 }: { name: WorkbenchIconName; size?: number }) {
  const fill = 'currentColor';
  switch (name) {
    case 'grid':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7.2" height="7.2" rx="2.2" fill={fill} fillOpacity="0.22" stroke={fill} strokeWidth="1.4" />
          <rect x="13.3" y="3.5" width="7.2" height="7.2" rx="2.2" fill={fill} fillOpacity="0.88" />
          <rect x="3.5" y="13.3" width="7.2" height="7.2" rx="2.2" fill={fill} fillOpacity="0.52" />
          <rect x="13.3" y="13.3" width="7.2" height="7.2" rx="2.2" fill={fill} fillOpacity="0.2" stroke={fill} strokeWidth="1.4" />
        </svg>
      );
    case 'box':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.8 20.2 7v9.8L12 21.2 3.8 16.8V7L12 2.8Z" fill={fill} fillOpacity="0.16" stroke={fill} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M12 2.8 20.2 7 12 11.4 3.8 7 12 2.8Z" fill={fill} fillOpacity="0.4" />
          <path d="M12 11.4v9.8L20.2 16.8V7L12 11.4Z" fill={fill} fillOpacity="0.72" />
        </svg>
      );
    case 'sun':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" fill={fill} fillOpacity="0.14" />
          <circle cx="12" cy="12" r="4.6" fill={fill} fillOpacity="0.9" />
          <path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M18.6 5.4l-1.4 1.4M6.8 17.2l-1.4 1.4" stroke={fill} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'cap':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6.5 12v4c0 1.8 2.5 3.3 5.5 3.3s5.5-1.5 5.5-3.3v-4" fill={fill} fillOpacity="0.3" />
          <path d="M2.5 9.6 12 5l9.5 4.6L12 14.2 2.5 9.6Z" fill={fill} fillOpacity="0.9" stroke={fill} strokeWidth="0.9" strokeLinejoin="round" />
          <path d="M20.2 11v4.4" stroke={fill} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="20.2" cy="16.2" r="1.2" fill={fill} />
        </svg>
      );
    case 'pen':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 20c.8-3.4 2.4-5.4 5-7L17.8 4.2l2 2L11 15c-1.6 2.6-3.6 4.2-7 5Z" fill={fill} fillOpacity="0.24" stroke={fill} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="m14.2 6.4 3.4 3.4" stroke={fill} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17.8" cy="4.2" r="1.4" fill={fill} />
        </svg>
      );
    case 'compass':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.6" fill={fill} fillOpacity="0.14" stroke={fill} strokeWidth="1.4" />
          <path d="m16 8-2.3 5.7L8 16l2.3-5.7L16 8Z" fill={fill} fillOpacity="0.88" />
          <circle cx="12" cy="12" r="1.2" fill="#fff" />
        </svg>
      );
    case 'user':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="8.2" r="3.8" fill={fill} fillOpacity="0.85" />
          <path d="M4.6 19.6c.8-3.6 3.7-5.6 7.4-5.6s6.6 2 7.4 5.6a.9.9 0 0 1-.9 1.1H5.5a.9.9 0 0 1-.9-1.1Z" fill={fill} fillOpacity="0.3" stroke={fill} strokeWidth="1.2" />
        </svg>
      );
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.2 5.4A2.4 2.4 0 0 1 6.6 3h13v14.8h-13a2.4 2.4 0 0 0-2.4 2.4V5.4Z" fill={fill} fillOpacity="0.24" stroke={fill} strokeWidth="1.4" />
          <path d="M8.5 7.4h7.2M8.5 11h4.6" stroke={fill} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M4.2 18.4A2.2 2.2 0 0 1 6.4 16.2h13.2v3.6H6.4a2.2 2.2 0 0 1-2.2-1.4Z" fill={fill} fillOpacity="0.54" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15.5" rx="3" fill={fill} fillOpacity="0.16" stroke={fill} strokeWidth="1.4" />
          <rect x="3.5" y="5" width="17" height="4.8" rx="2.4" fill={fill} fillOpacity="0.72" />
          <circle cx="8.5" cy="14" r="1.4" fill={fill} />
          <circle cx="12" cy="14" r="1.2" fill={fill} fillOpacity="0.5" />
          <circle cx="15.5" cy="14" r="1.2" fill={fill} fillOpacity="0.3" />
        </svg>
      );
    case 'flag':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 21V4" stroke={fill} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M6 4.8h11.5l-2.6 4 2.6 4.2H6V4.8Z" fill={fill} fillOpacity="0.38" stroke={fill} strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case 'spark':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m11.5 3 2 5.8L19.2 10.6l-5.7 1.8-2 5.8-2-5.8-5.7-1.8 5.7-1.8L11.5 3Z" fill={fill} fillOpacity="0.78" />
          <path d="m18.5 15.2.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" fill={fill} fillOpacity="0.36" />
        </svg>
      );
    case 'layers':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m12 3.2 8.4 4.3L12 11.8 3.6 7.5 12 3.2Z" fill={fill} fillOpacity="0.82" />
          <path d="m4.2 12 7.8 4 7.8-4" stroke={fill} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.58" />
          <path d="m4.2 16.2 7.8 4 7.8-4" stroke={fill} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.34" />
        </svg>
      );
    case 'doc':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 3h7.8l4.2 4.2V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" fill={fill} fillOpacity="0.18" stroke={fill} strokeWidth="1.4" />
          <path d="M13.5 3v4.5H18" fill={fill} fillOpacity="0.5" />
          <path d="M8.8 12.2h6.4M8.8 16h4.4" stroke={fill} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'message':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 5.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8.8a2 2 0 0 1-2 2H9.6L5 20.2a.6.6 0 0 1-1-.45V5.5Z" fill={fill} fillOpacity="0.22" stroke={fill} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8.2 8.8h7.6M8.2 12.2h4.8" stroke={fill} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'music':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M10 17.5V6.2l9-2v11.3" fill={fill} fillOpacity="0.16" stroke={fill} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 9.6l9-2" stroke={fill} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="7.4" cy="17.8" r="2.7" fill={fill} fillOpacity="0.88" />
          <circle cx="16.4" cy="15.8" r="2.7" fill={fill} fillOpacity="0.62" />
        </svg>
      );
    case 'shield':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3 4.8 6v5.6c0 4.6 3.1 8.4 7.2 9.4 4.1-1 7.2-4.8 7.2-9.4V6L12 3Z" fill={fill} fillOpacity="0.22" stroke={fill} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="m9.2 12 1.9 1.9 3.8-4" stroke={fill} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tv':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="12.5" rx="2.6" fill={fill} fillOpacity="0.2" stroke={fill} strokeWidth="1.4" />
          <path d="M10.4 9.2 14.8 11.3l-4.4 2.1V9.2Z" fill={fill} fillOpacity="0.88" />
          <path d="M8.5 20h7" stroke={fill} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" fill={fill} fillOpacity="0.2" stroke={fill} strokeWidth="1.4" />
          <circle cx="12" cy="12" r="2.6" fill={fill} fillOpacity="0.82" />
        </svg>
      );
  }
}
