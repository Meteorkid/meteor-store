import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import QRCode from 'qrcode';
import { NextResponse } from 'next/server';
import { canAccessTv } from '@/lib/tv-access';
import { getSession, SESSION_COOKIE_NAME, signSession, TV_SESSION_MAX_AGE, validateSession } from '@/lib/auth';
import { getSiteUrl } from '@/lib/constants';
import TvLiteView from '@/components/tv/TvLiteView';
import { loadPreviewSource, previewMp4Origins } from '@/lib/tv-preview';
import { createTvPairing, getTvPairing, takeApprovedTvPairing } from '@/lib/tv/pairing';

/**
 * 电视端的纯 HTML 出口。
 *
 * 为什么绕过 Next 的页面渲染：
 *   - `[locale]/loading.tsx` 会给所有页面套一层 PageSkeleton（带站点顶栏）；
 *     电视 WebView 脚本一慢/一挂，这层骨架就永远停在屏幕上，看起来就是
 *     “网站导航栏 + 一片空白”。
 *   - React 的流式替换需要前端运行时；老内核跑不动时，服务端已经把正文
 *     发过来了，浏览器也不会把它显示出来。
 *
 * 这里直接拼一份完整 HTML：内联 CSS、内联 ES5 脚本、没有 hydration、
 * 没有 loading 边界、没有站点 layout。浏览器只要会解析 HTML/CSS 就能显示，
 * 脚本挂了也不影响首屏内容和登录表单。
 */
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// 通过 createRequire 取 ReactDOMServer：Next 的 App Route 静态分析会拒绝
// 直接 import 'react-dom/server'，但电视页需要把同步组件压成纯 HTML。
const nodeRequire = createRequire(import.meta.url);
const { renderToStaticMarkup } = nodeRequire('react-dom/server') as typeof import('react-dom/server');

function readPublic(file: string): string {
  try {
    return readFileSync(path.join(process.cwd(), 'public', file), 'utf8');
  } catch {
    return '';
  }
}

function escapeScript(source: string): string {
  return source.replace(/<\/script/gi, '<\\/script');
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const url = new URL(request.url);
  const { locale: rawLocale } = await params;
  const locale = rawLocale === 'en' ? 'en' : 'zh';
  const errorCode = url.searchParams.get('e') ?? undefined;
  const pairParam = url.searchParams.get('pair');
  const next = url.searchParams.get('next') === 'tv' ? 'tv' : undefined;
  const destination = new URL(`${getSiteUrl()}/${locale}/${next ? 'tv?tv=1' : 'tv-lite'}`);

  // 轮询只判断页面是否需要刷新。正式导航才消费配对码并写入会话。
  if (request.headers.get('X-Meteor-TV-Pairing') === 'poll') {
    const pairing = getTvPairing(pairParam);
    return new Response(null, {
      status: 204,
      headers: {
        'Cache-Control': 'private, no-store',
        'X-Meteor-TV-Pairing': !pairing ? 'expired' : pairing.approvedBy ? 'approved' : 'waiting',
      },
    });
  }

  // 手机已经批准了这台电视：在这里换一次正式会话，然后回到干净的登录页。
  // 先于 getSession 执行，因为电视此时还没有 cookie。
  const approved = takeApprovedTvPairing(pairParam);
  if (approved) {
    const current = await validateSession(approved);
    if (!current || !canAccessTv(current)) {
      return NextResponse.redirect(new URL(`${getSiteUrl()}/${locale}/tv-lite?e=2${next ? `&next=${next}` : ''}`), 303);
    }
    const token = await signSession(current, TV_SESSION_MAX_AGE);
    const response = NextResponse.redirect(destination, 303);
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: TV_SESSION_MAX_AGE,
      path: '/',
    });
    return response;
  }

  // 不用 getTvPageSession 的 React cache：Route Handler 不在组件渲染树里，
  // 直接读一次会话，避免跨请求缓存住登录态。
  const session = await getSession();
  if (session && !canAccessTv(session)) {
    return new Response('Forbidden', { status: 403 });
  }
  if (session && next === 'tv') {
    return NextResponse.redirect(destination, 303);
  }

  let pairCode: string | undefined;
  if (!session) {
    // 没有 pair 参数时先生成一个码，再 303 到带码的地址；后续刷新都复用
    // 同一个码，直到手机批准或 5 分钟过期。
    const pairing = getTvPairing(pairParam) ?? createTvPairing();
    if (pairing.code !== pairParam) {
      const target = new URL(`${getSiteUrl()}/${locale}/tv-lite`);
      target.searchParams.set('pair', pairing.code);
      if (errorCode) target.searchParams.set('e', errorCode);
      if (next) target.searchParams.set('next', next);
      return NextResponse.redirect(target, 303);
    }
    pairCode = pairing.code;
  }

  const pairUrl = pairCode
    ? `${getSiteUrl()}/${locale}/tv-pair?code=${encodeURIComponent(pairCode)}`
    : undefined;
  const pairQr = pairUrl
    ? await QRCode.toDataURL(pairUrl, {
        margin: 1,
        width: 320,
        color: { dark: '#05060a', light: '#ffffff' },
      }).catch(() => undefined)
    : undefined;

  const previewEnabled = Boolean(session && loadPreviewSource('endgame'));
  let playerLib = '';
  if (previewEnabled) {
    try {
      const videoRequire = createRequire(nodeRequire.resolve('@react-three/drei/package.json'));
      playerLib = escapeScript(readFileSync(videoRequire.resolve('hls.js/dist/hls.light.min.js'), 'utf8'));
    } catch {
      // 旧 WebView 仍可播放原有 MP4，支持原生 HLS 的设备可直接加载试播清单。
    }
  }
  const body = renderToStaticMarkup(
    <TvLiteView
      lang={locale}
      session={session}
      errorCode={errorCode}
      previewEnabled={previewEnabled}
      inlineAssets
      pairCode={pairCode}
      pairUrl={pairUrl}
      pairQr={pairQr}
      next={next}
    />,
  );
  const css = readPublic('tv-lite/tv.css');
  const js = escapeScript(readPublic('tv-lite/tv.js'));

  const html = [
    '<!doctype html>',
    `<html lang="${locale === 'zh' ? 'zh-CN' : 'en'}">`,
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="theme-color" content="#05060a">',
    '<meta name="color-scheme" content="dark">',
    '<meta name="robots" content="noindex,nofollow">',
    '<title>Meteor TV</title>',
    pairCode && !errorCode ? '<noscript><meta http-equiv="refresh" content="4"></noscript>' : '',
    `<style>${css}</style>`,
    '</head>',
    '<body>',
    body,
    previewEnabled ? `<script>${playerLib}</script>` : '',
    `<script>${js}</script>`,
    '</body>',
    '</html>',
  ].join('');

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'same-origin',
      'Content-Security-Policy': [
        "default-src 'self'",
        "style-src 'unsafe-inline'",
        "script-src 'unsafe-inline'",
        `img-src 'self' data: blob: ${getSiteUrl()} https://archive.org https://*.archive.org`,
        `media-src 'self' https://archive.org https://*.archive.org${previewEnabled ? ' blob: ' + previewMp4Origins.join(' ') : ''}`,
        "connect-src 'self'",
        "frame-ancestors 'none'",
        'upgrade-insecure-requests',
      ].join('; '),
    },
  });
}
