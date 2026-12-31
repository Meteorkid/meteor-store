import { NextRequest, NextResponse } from 'next/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next-intl/middleware', () => ({
  default: () => (request: NextRequest) =>
    NextResponse.next({ request: { headers: request.headers } }),
}));

vi.mock('@/data/tv-direct-movies', () => ({
  directMovieOrigins: ['https://media.example.test'],
}));

import { proxy } from '@/proxy';

describe('proxy CSP nonce 传播', () => {
  it('forwards the same nonce to rendering and the response CSP', () => {
    const response = proxy(new NextRequest('https://imagentx.top/zh'));
    const csp = response.headers.get('content-security-policy');
    const nonce = csp?.match(/'nonce-([^']+)'/)?.[1];

    expect(nonce).toBeTruthy();
    expect(response.headers.get('x-middleware-request-x-nonce')).toBe(nonce);
  });

  it('普通商城页面只允许加载同源 iframe，且禁止被嵌入', () => {
    const response = proxy(new NextRequest('https://imagentx.top/zh/apps/ex-memory'));
    const csp = response.headers.get('content-security-policy');

    expect(csp).toContain("frame-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toContain('frame-src *');
  });

  it('现有 trial 页面继续允许被同源产品页嵌入', () => {
    const response = proxy(new NextRequest('https://imagentx.top/zh/apps/tollow/trial'));
    expect(response.headers.get('content-security-policy')).toContain("frame-ancestors 'self'");
  });

  it('仅在网页版私人放映室允许官方直播 iframe', () => {
    for (const path of ['/zh/tv', '/en/tv']) {
      const csp = proxy(new NextRequest(`https://imagentx.top${path}`)).headers.get('content-security-policy');
      expect(csp).toContain("frame-src 'self' https://www.youtube-nocookie.com;");
      expect(csp).toContain("frame-ancestors 'none'");
    }
    for (const path of ['/zh', '/zh/tv-lite', '/zh/apps/tollow/trial']) {
      const csp = proxy(new NextRequest(`https://imagentx.top${path}`)).headers.get('content-security-policy');
      expect(csp).not.toContain('youtube-nocookie.com');
    }
  });

  it('仅在私人影院的媒体和连接策略中加入已验证的直连来源', () => {
    for (const path of ['/zh/tv', '/en/tv']) {
      const csp = proxy(new NextRequest(`https://imagentx.top${path}`)).headers.get('content-security-policy');
      expect(csp).toMatch(/connect-src [^;]*https:\/\/media\.example\.test/);
      expect(csp).toMatch(/media-src [^;]*https:\/\/media\.example\.test/);
    }

    for (const path of ['/zh', '/zh/products/statux', '/zh/tv-lite']) {
      const csp = proxy(new NextRequest(`https://imagentx.top${path}`)).headers.get('content-security-policy');
      expect(csp).not.toContain('https://media.example.test');
    }
  });

  it('仅在配置合法 R2_PUBLIC_BASE 时在 connect-src 放行其 origin（去路径）', () => {
    const prev = process.env.R2_PUBLIC_BASE;
    try {
      delete process.env.R2_PUBLIC_BASE;
      const disabled = proxy(new NextRequest('https://imagentx.top/zh/apps/skeleton-anatomy/trial'))
        .headers.get('content-security-policy');
      expect(disabled).not.toContain('r2.dev');

      process.env.R2_PUBLIC_BASE = 'https://pub-demo.r2.dev/some/path/';
      const enabled = proxy(new NextRequest('https://imagentx.top/zh/apps/skeleton-anatomy/trial'))
        .headers.get('content-security-policy');
      expect(enabled).toMatch(/connect-src [^;]*https:\/\/pub-demo\.r2\.dev(?:\s|;|$)/);
      expect(enabled).not.toContain('/some/path');
    } finally {
      if (prev === undefined) delete process.env.R2_PUBLIC_BASE;
      else process.env.R2_PUBLIC_BASE = prev;
    }
  });

  it('仅在配置合法 Cloudflare Web Analytics Token 时放行对应 CSP 来源', () => {
    const prev = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;
    try {
      delete process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;
      const disabled = proxy(new NextRequest('https://imagentx.top/zh')).headers.get('content-security-policy');
      expect(disabled).not.toContain('cloudflareinsights.com');

      process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN = 'invalid-token!';
      const invalid = proxy(new NextRequest('https://imagentx.top/zh')).headers.get('content-security-policy');
      expect(invalid).not.toContain('cloudflareinsights.com');

      process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN = '0123456789abcdef0123456789abcdef';
      const enabled = proxy(new NextRequest('https://imagentx.top/zh')).headers.get('content-security-policy');
      expect(enabled).toMatch(/script-src [^;]*https:\/\/static\.cloudflareinsights\.com/);
      expect(enabled).toMatch(/connect-src [^;]*https:\/\/cloudflareinsights\.com/);
    } finally {
      if (prev === undefined) delete process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;
      else process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN = prev;
    }
  });
});
