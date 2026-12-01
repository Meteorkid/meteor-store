import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { canAccessTv } from '@/lib/tv-access';
import { getSession } from '@/lib/auth';
import { getSiteUrl } from '@/lib/constants';
import TvLiteView from '@/components/tv/TvLiteView';
import { loadPreviewSource, previewMp4Origins } from '@/lib/tv-preview';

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

  // 不用 getTvPageSession 的 React cache：Route Handler 不在组件渲染树里，
  // 直接读一次会话，避免跨请求缓存住登录态。
  const session = await getSession();
  if (session && !canAccessTv(session)) {
    return new Response('Forbidden', { status: 403 });
  }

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
    <TvLiteView lang={locale} session={session} errorCode={errorCode} previewEnabled={previewEnabled} inlineAssets />,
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
