'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { isHomepagePath } from '@/lib/homepage-path';
import { useTranslations } from 'next-intl';
import { createKonamiMatcher, createWordMatcher, isLateNight, useReducedMotion } from '@/lib/motion';

// ---------- 轻量 toast（零依赖，屏幕阅读器可感知） ----------
export function showToast(message: string, duration = 4200) {
  const el = document.createElement('div');
  el.setAttribute('role', 'status');
  // 壳里要靠这个属性把 toast 抬到底栏之上（见 globals.css 的手机外壳一节）
  el.setAttribute('data-app-toast', '');
  el.textContent = message;
  el.style.cssText = [
    'position:fixed', 'bottom:24px', 'left:50%', 'transform:translateX(-50%) translateY(16px)',
    'max-width:min(90vw,420px)', 'padding:12px 20px', 'border-radius:14px',
    // 液态玻璃：模糊+饱和+顶部高光内描边
    'background:var(--site-modal-bg, rgba(24,16,44,0.6))', 'border:1px solid var(--site-border, rgba(255,255,255,0.1))',
    'backdrop-filter:blur(20px) saturate(1.6)', '-webkit-backdrop-filter:blur(20px) saturate(1.6)',
    'color:var(--site-accent-soft, #e9d5ff)', 'font-size:14px', 'line-height:1.6', 'z-index:9999',
    'box-shadow:inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 32px rgba(0,0,0,0.45)',
    'opacity:0', 'transition:opacity .3s cubic-bezier(0.32,0.72,0,1), transform .3s cubic-bezier(0.32,0.72,0,1)',
    'pointer-events:none', 'text-align:center',
  ].join(';');
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-50%) translateY(16px)';
    setTimeout(() => el.remove(), 350);
  }, duration);
}

/** 触发全屏流星雨爆发（MeteorShower 监听此事件） */
export function triggerMeteorBurst() {
  window.dispatchEvent(new CustomEvent('meteor:burst'));
}

/** 从指定位置放出一颗 DOM 流星（不依赖 Hero 画布，任何页面可用） */
function spawnStreakAt(x: number, y: number) {
  const angle = -8 - Math.random() * 24; // 向右下方
  const streak = document.createElement('div');
  streak.setAttribute('aria-hidden', 'true');
  streak.style.cssText = [
    'position:fixed', `top:${y}px`, `left:${x}px`, 'width:90px', 'height:2px',
    'background:linear-gradient(90deg,transparent,var(--site-accent, #c4b5fd),#fff)', 'border-radius:2px',
    'z-index:9998', 'pointer-events:none', `transform:rotate(${angle}deg)`,
    'transition:transform 1.1s cubic-bezier(.2,.6,.3,1), opacity .4s ease .7s', 'opacity:1',
  ].join(';');
  document.body.appendChild(streak);
  const dist = 300 + Math.random() * 260;
  requestAnimationFrame(() => {
    streak.style.transform = `rotate(${angle}deg) translateX(${dist}px)`;
    streak.style.opacity = '0';
  });
  setTimeout(() => streak.remove(), 1300);
}

// ---------- window.meteor 控制台 API ----------
declare global {
  interface Window {
    meteor?: {
      story: () => string;
      hire: () => string;
      secret: () => string;
    };
  }
}

const CONSOLE_BANNER = `
%c☄ Meteor Store

%c你好啊，打开控制台的人。内行。

这个站是一个大学生一行行写出来的——
服务器钱是从奶茶钱里省出来的，
每个 bug 都是陪我熬到天亮的老朋友。

试试在这里输入：
  meteor.story()   → 店主的一封信
  meteor.hire()    → 我真的可以被雇佣
  meteor.secret()  → 触发一点小魔法
`;

const NIGHT_GREETING_KEYS = ['nightGreeting1', 'nightGreeting2', 'nightGreeting3'] as const;

const KONAMI_TOAST_KEYS = {
  normal: 'konamiNormal',
  veteran: 'konamiVeteran',
} as const;

export default function EasterEggs() {
  const router = useRouter();
  const pathname = usePathname();
  const homepage = isHomepagePath(pathname);
  const reducedMotion = useReducedMotion();
  const t = useTranslations('EasterEggs');
  const routerRef = useRef(router);
  const tRef = useRef(t);
  // 渲染期间写 ref 属于副作用，放进 effect 里
  useEffect(() => {
    routerRef.current = router;
    tRef.current = t;
  }, [router, t]);

  // 控制台留言 + window.meteor API（仅一次）
  useEffect(() => {
    console.log(
      CONSOLE_BANNER,
      'color:#a78bfa;font-size:20px;font-weight:bold',
      'color:#9ca3af;font-size:12px;line-height:1.8',
    );
    window.meteor = {
      story() {
        routerRef.current.push('/story');
        return '☄ ' + tRef.current('storyToast');
      },
      hire() {
        return [
          '📮 meteor@stu.gpnu.edu.cn',
          '简历随时奉上，价格公道，童叟无欺。',
          '会写 TypeScript，也会写情书（指 commit message）。',
        ].join('\n');
      },
      secret() {
        triggerMeteorBurst();
        return '☄☄☄ ' + tRef.current('secretToast');
      },
    };
    return () => { delete window.meteor; };
  }, []);

  // reduced-motion 安静模式留言
  useEffect(() => {
    if (reducedMotion) {
      console.log('%c检测到你偏好减少动画，已为你切换到安静模式 🌙', 'color:#a78bfa');
    }
  }, [reducedMotion]);

  // Konami 秘技（键盘）+ "meteor" 咒语 + Logo 连点 7 次（移动端）
  useEffect(() => {
    const matcher = createKonamiMatcher();
    const wordMatcher = createWordMatcher('meteor');
    const fireKonami = () => {
      const count = Number(sessionStorage.getItem('meteor:konami') || '0') + 1;
      sessionStorage.setItem('meteor:konami', String(count));
      triggerMeteorBurst();
      showToast(count >= 3 ? tRef.current(KONAMI_TOAST_KEYS.veteran) : tRef.current(KONAMI_TOAST_KEYS.normal));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      // 输入框里打字不算秘技
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) return;
      if (matcher(e.key)) fireKonami();
      if (wordMatcher(e.key)) {
        triggerMeteorBurst();
        showToast(tRef.current('wordSpellToast'));
      }
    };

    let logoTaps = 0;
    let logoTimer: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      const logo = (e.target as HTMLElement).closest('[data-meteor-logo]');
      if (!logo) return;
      logoTaps++;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoTaps = 0; }, 1500);
      if (logoTaps >= 7) {
        logoTaps = 0;
        fireKonami();
      }
    };

    // 双击页面空白处：从点击点放出几颗小流星
    let lastSpark = 0;
    const onDblClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, input, textarea, select, [role="button"], canvas')) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const now = Date.now();
      if (now - lastSpark < 600) return; // 节流
      lastSpark = now;
      for (let i = 0; i < 3; i++) {
        setTimeout(() => spawnStreakAt(e.clientX + (Math.random() - 0.5) * 40, e.clientY + (Math.random() - 0.5) * 30), i * 90);
      }
      if (!sessionStorage.getItem('meteor:spark-hinted')) {
        sessionStorage.setItem('meteor:spark-hinted', '1');
        showToast(tRef.current('sparkToast'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    document.addEventListener('dblclick', onDblClick);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
      document.removeEventListener('dblclick', onDblClick);
      clearTimeout(logoTimer);
    };
  }, []);

  // 标签页标题挽留
  useEffect(() => {
    const original = document.title;
    let restoreTimer: ReturnType<typeof setTimeout>;
    const onVisibility = () => {
      if (document.hidden) {
        document.title = tRef.current('tabTitleAway');
      } else {
        document.title = tRef.current('tabTitleBack');
        restoreTimer = setTimeout(() => { document.title = original; }, 1800);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      clearTimeout(restoreTimer);
      document.title = original;
    };
  }, []);

  // 深夜问候（每会话一次，随机不重复靠会话内记录已用索引）
  useEffect(() => {
    // 首页首屏的 LCP 由 hero 正文承担；这个 2.5 秒后才出现的 toast
    // 会被 Chrome 记成新的 LCP（实测把 0.3 秒拖到 6 秒）。
    // 深夜彩蛋仍保留在内容页，首页不弹，避免装饰性提示污染首屏指标。
    if (homepage || !isLateNight()) return;
    let pick = 0;
    try {
      if (sessionStorage.getItem('meteor:night-greeted')) return;
      sessionStorage.setItem('meteor:night-greeted', '1');
      // localStorage 里的旧数据可能不是合法 JSON（版本残留/被写坏），解析失败按空处理
      let used: number[] = [];
      try { used = JSON.parse(localStorage.getItem('meteor:night-used') || '[]') as number[]; } catch { used = []; }
      const pool = NIGHT_GREETING_KEYS.map((_, i) => i).filter(i => !used.includes(i));
      pick = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : Math.floor(Math.random() * NIGHT_GREETING_KEYS.length);
      localStorage.setItem('meteor:night-used', JSON.stringify(pool.length > 0 ? [...used, pick] : [pick]));
    } catch {
      // 隐私模式/配额超限时 storage 写入会抛错；问候只是彩蛋，失败静默跳过
      return;
    }
    const timer = setTimeout(() => showToast(`${tRef.current(NIGHT_GREETING_KEYS[pick])} 🌙`, 6000), 2500);
    return () => clearTimeout(timer);
  }, [homepage]);

  // 滚动到底奖励（每会话首次）。
  // 防误报：短页面一进站就贴着底部、路由切换时滚动位置被重置/恢复，
  // 都会让旧逻辑在用户没滚动时触发。所以要求页面明显长于视口、
  // 用户在本页实际向下滚动过足够距离，且路由变化后先冷却 1 秒。
  useEffect(() => {
    if (sessionStorage.getItem('meteor:bottom-rewarded')) return;
    const armedAt = Date.now() + 1000;
    let lastY = window.scrollY;
    let cumulativeDown = 0;
    // 曾明显位于底部之上：从页面中下部被恢复/锚点直达底部不算“滚到底”。
    let sawAboveBottom = false;
    const observe = () => {
      const scrollHeight = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight ?? 0);
      const requiredDown = Math.min(240, window.innerHeight * 0.4);
      if (window.scrollY <= scrollHeight - window.innerHeight - requiredDown) {
        sawAboveBottom = true;
      }
      return { scrollHeight, requiredDown };
    };
    observe();

    const evaluate = () => {
      if (Date.now() < armedAt) return;
      // 冷却计时器与滚动事件可能先后评估，靠会话标记保证只触发一次。
      if (sessionStorage.getItem('meteor:bottom-rewarded')) return;
      const { scrollHeight, requiredDown } = observe();
      // 短页面不触发：整页高度须明显大于视口。
      if (scrollHeight <= window.innerHeight * 1.5) return;
      if (!sawAboveBottom || cumulativeDown < requiredDown) return;
      const nearBottom = window.innerHeight + window.scrollY >= scrollHeight - 8;
      if (!nearBottom) return;
      sessionStorage.setItem('meteor:bottom-rewarded', '1');
      window.removeEventListener('scroll', onScroll);
      showToast(tRef.current('scrollBottomToast'));
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // 一颗小流星横穿页面底部
        const streak = document.createElement('div');
        streak.setAttribute('aria-hidden', 'true');
        streak.style.cssText = [
          'position:fixed', 'bottom:80px', 'left:-120px', 'width:100px', 'height:2px',
          'background:linear-gradient(90deg,transparent,var(--site-accent, #c4b5fd),#fff)', 'border-radius:2px',
          'z-index:9998', 'pointer-events:none', 'transform:rotate(-8deg)',
          'transition:left 1.4s cubic-bezier(.2,.6,.3,1), opacity .4s ease 1s', 'opacity:1',
        ].join(';');
        document.body.appendChild(streak);
        requestAnimationFrame(() => {
          streak.style.left = 'calc(100vw + 120px)';
          streak.style.opacity = '0';
        });
        setTimeout(() => streak.remove(), 1600);
      }
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY) cumulativeDown += y - lastY;
      lastY = y;
      evaluate();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    // 冷却期内就滚到底并停住时，冷却结束补评估一次；
    // 没实际滚动过的话 cumulativeDown 为 0，评估自然不通过。
    const cooldownTimer = setTimeout(evaluate, 1000);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(cooldownTimer);
    };
    // 路由变化后重置累计滚动与冷却，重新评估当前页。
  }, [pathname]);

  return null;
}
