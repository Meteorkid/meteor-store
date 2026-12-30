import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// CSP 由 src/proxy.ts 动态生成（每请求一个 nonce 注入到 script-src），
// 这里不再静态设置，避免双重 CSP header 让浏览器无所适从。
// 其余安全 header 是静态的，仍然从这里发出。
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/**
 * 从 R2_PUBLIC_BASE 派生 next/image 的 remotePatterns。
 * 构建时求值：R2_PUBLIC_BASE 在 Vercel 项目设置里配了就会读到。
 * 未配置时返回空数组——博客图片改写端点 /_next/image 会拒绝优化外链，但不影响渲染。
 */
function getR2RemotePattern(): URL[] {
  const base = process.env.R2_PUBLIC_BASE;
  if (!base) return [];
  try {
    return [new URL(base)];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  // 每次部署都必须换一个 ID。Next 的 Turbopack chunk 文件名会被复用，而生产静态资源是
  // immutable 长缓存——ID 不变，新构建会继续命中 CDN/浏览器里的旧 chunk，页面源码已更新
  // 但交互逻辑还是旧的（2026-12-12 斩杀线 2D 只在 XZ 切面后丢点位就是这个问题）。
  // 换 ID 会改变所有 `_next/static` 的查询串，强制拿到新产物。
  deploymentId: 'static-20261229-skeleton-v10',
  /*
   * 动态页面的 metadata 默认按流式输出，`meta description` 会落在 </head> 之后，
   * Lighthouse 和只读原始 HTML 的抓取器会当成“没有描述”。Googlebot 虽然执行 JS，
   * 也不保证把流式 meta 搬回头部；把常见抓取器与 Lighthouse 当作 HTML-limited，
   * 让 Next 在发送 shell 前把 title/description 一起写进 head。
   * 只影响这些 UA，普通浏览器仍走流式 metadata。
   */
  htmlLimitedBots: /bot\b|crawler|spider|Lighthouse|HeadlessChrome|facebookexternalhit/i,
  // 单worker内仍会并行生成页面；限制为1页，配合构建池预算给线上PG保留连接余量。
  experimental: { cpus: 1, staticGenerationMaxConcurrency: 1 },
  /*
   * Next 的数据缓存（`unstable_cache` / fetch 缓存）活在服务进程自己的堆里，
   * 默认上限 50MB——那是个要照顾各种规格的保守通用值，对这台机器偏小。
   *
   * Pathfinder 的日报全文是大头：一期渲染后序列化约 0.3MB，180 天公开窗口
   * 全量约 52MB，单它一项就顶穿默认预算，还要和目录快照（catalog.ts）抢。
   * 超出后不会出故障，只是被挤出内存的条目改从 `.next/cache` 读盘，
   * 但没必要为省这几十兆去反复读盘。
   *
   * 128MB 约占这台 1.8G 机器的 7%（PostgreSQL 自己约 93MB），余量足够。
   * **注意这是每进程的**：PM2 现在是 fork 单进程，将来若改 cluster
   * 多开 worker，实际占用要乘以进程数，届时要重新算。
   *
   * 它救不了部署：`deploy-local.sh` 整包替换 `.next`，内存与磁盘缓存一起清空，
   * 上线后那些页面仍要各重算一次。
   */
  cacheMaxMemorySize: 134_217_728,
  turbopack: {
    // 避免被用户主目录里的其它 lockfile 误导，固定以当前项目为解析根目录。
    root: process.cwd(),
  },
  typescript: {
    // 阿里云 2G 服务器部署时跳过 TS 检查（CI 已跑过 tsc --noEmit）
    // Vercel 和本地开发仍然检查（SKIP_TYPE_CHECK 未设）
    ignoreBuildErrors: process.env.SKIP_TYPE_CHECK === '1',
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [375, 768, 1024, 1280, 1536],
    remotePatterns: getR2RemotePattern(),
  },
  headers() {
    return [
      // 静态资源长期缓存（文件名含 content hash）
      {
        source: "/_next/static/(.*)",
        headers: [
          // 开发产物文件名可复用，不能让刷新继续读到改动前的交互代码。
          { key: "Cache-Control", value: process.env.NODE_ENV === 'production' ? "public, max-age=31536000, immutable" : "no-store" },
        ],
      },
      // 公开资源
      {
        source: "/favicon.ico",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800" },
        ],
      },
      // Service Worker 与它的预缓存资源：**绝不能被长期缓存**。
      //
      // Next 默认给 public/ 下的文件发 `public, max-age=0`（已经够安全），
      // 但生产是 nginx 反代，反代层给静态文件统一加长缓存是很常见的配置——
      // 一旦 sw.js 被缓存住，用户就会卡在旧的 Service Worker 上，
      // 连「发一版自注销脚本」这个唯一的补救手段都推不下去。
      // 在应用层显式声明，比依赖上游默认值可靠。
      //
      // 这几个文件的路径是固定的（被 sw.js 和 offline.html 互相硬编码引用），
      // 没法像 _next/static 那样靠内容 hash 做长缓存，只能每次重验证。
      {
        source: "/(sw.js|app-sw.js|offline.html|app-offline.html|meteor-runner.js|manifest.webmanifest)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // 管理接口无论鉴权是否通过（含未登录 404），一律禁缓存，防止反代缓存敏感数据或错误状态。
      {
        source: "/api/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      // trial 路由在独立窗口运行，需要请求同源摄像头供 Chakra/WebGL 手势体验使用；
      // 同时保留历史上的同源 iframe 兼容，其他页面仍保持 DENY 与 camera=()。
      // 注意：规则顺序靠后，且在 Next 中具体 source 优先于通配，因此这里覆盖生效。
      {
        source: "/:locale/apps/:id/trial",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
        ],
      },
      // Ex-Memory 在线页通过同源 iframe 连接用户 Mac 上的微信导出助手。
      // Chrome 142+ 会为 loopback 请求征求本地网络访问权限；只在该页面显式委派。
      {
        source: "/:locale/apps/ex-memory",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), local-network-access=(self)",
          },
        ],
      },
    ];
  },

  async redirects() {
    const slugs: Record<string, string> = {
      // zh
      'baxian-love-is-holding-up': 'rLP5ZNk6CUw',
      'ex-memory-technical-deep-dive': '8mgqUTBA_aE',
      'meteor-store-launch': '6BnBgpSxIYY',
      'meteor-store-literary-imagery-design-philosophy': '6Yqtk5rLvwo',
      'omnicrawl-why-another-crawler': 'jsGpMNYGJHE',
      'skeleton-anatomy-3d-web': '5NBMhcphSpo',
      'spouse-first-in-law': 'IWclJQYnHh8',
      // en (same slugs, different ids)
    };
    const enIds: Record<string, string> = {
      'baxian-love-is-holding-up': 'H2F_SGUPd6Y',
      'ex-memory-technical-deep-dive': 'cb3DqBWjt4c',
      'meteor-store-launch': 'x0lZUuE0mcQ',
      'meteor-store-literary-imagery-design-philosophy': 'MdtXYqdEJS0',
      'omnicrawl-why-another-crawler': 'urxZic77Ldw',
      'skeleton-anatomy-3d-web': '2LefwlrU0Cg',
      'spouse-first-in-law': 'fCkmSkUaQ0E',
    };

    const redirects = [
      // 保留旧书签。分享链接仍进入原有鉴权页面，不直接渲染应用。
      { source: '/blog/feed.xml', destination: '/zh/blog/feed.xml', permanent: true },
      { source: '/:locale(zh|en)/apps/ex-memory/trial', destination: '/:locale/apps/ex-memory', permanent: true },
      // 两个独立 Canvas 游戏不加载商城布局。只允许固定项目跳转到本站静态文件。
      {
        source: '/:locale(zh|en)/play/:game(lantern-vale|meteor-kart-gp)',
        destination: '/game-assets/:game/index.html?lang=:locale',
        permanent: false,
      },
      { source: '/playground', destination: '/products', permanent: true },
      { source: '/:locale(zh|en)/playground', destination: '/:locale/products', permanent: true },
      // 写作对照真实入口在 /study/ielts；承接猜测 /writing 的访客与外链避免 404
      { source: '/:locale(zh|en)/study/ielts/writing', destination: '/:locale/study/ielts', permanent: true },
      {
        source: '/:locale(zh|en)/study/debate/2023-love-necessity-pro',
        destination: '/:locale/study/debate/2023-love-necessity',
        permanent: true,
      },
      {
        source: '/:locale(zh|en)/study/debate/2023-love-necessity-con',
        destination: '/:locale/study/debate/2023-love-necessity',
        permanent: true,
      },
      {
        source: '/:locale(zh|en)/study/debate/2026-zhan-recent-prove-yourself',
        destination: '/:locale/study/debate',
        permanent: true,
      },
      {
        source: '/:locale(zh|en)/study/debate/2026-pang-recent-prove-yourself',
        destination: '/:locale/study/debate',
        permanent: true,
      },
    ];
    for (const [slug, id] of Object.entries(slugs)) {
      redirects.push({
        source: `/zh/blog/${slug}`,
        destination: `/zh/blog/p/${id}`,
        permanent: true,
      });
    }
    for (const [slug, id] of Object.entries(enIds)) {
      redirects.push({
        source: `/en/blog/${slug}`,
        destination: `/en/blog/p/${id}`,
        permanent: true,
      });
    }
    return redirects;
  },
};

const nextConfigWithIntl = withNextIntl(nextConfig);

export default withSentryConfig(nextConfigWithIntl, {
  // 没配 SENTRY_AUTH_TOKEN 时跳过 source map 上传，避免构建噪音；
  // 配上之后 Sentry 里的堆栈才会映射回源码而不是压缩后的产物
  silent: !process.env.CI,
  telemetry: false,
  // 让客户端错误的堆栈能覆盖到 Next 生成的各类 chunk
  widenClientFileUpload: true,
});
