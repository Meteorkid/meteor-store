import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale, getTranslations } from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import ScrollAnimateInit from "@/components/ScrollAnimateInit";
import ServiceWorkerRegistrar from "@/components/ServiceWorkerRegistrar";
import AppShell from "@/components/app/AppShell";
import ExperienceAwareChrome from "@/components/ExperienceAwareChrome";
import { AuthProvider } from "@/components/AuthProvider";
import { HelpPanelProvider } from "@/components/help/HelpPanelContext";
import { SITE_URL } from "@/lib/constants";
import { buildAlternateUrls } from "@/lib/seo";
import { buildFocusModeBootstrapScript } from "@/lib/learning-focus";
import { buildAppShellBootstrapScript } from "@/lib/app-shell";
import RouteAlternateLinks from "@/components/RouteAlternateLinks";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { getInitialSiteTheme } from "@/lib/site-theme-server";
import "../globals.css";

const geistSans = localFont({
  src: "../../fonts/Geist-Latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "../../fonts/GeistMono-Latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  // 等宽字体只用于代码块与少量说明，首屏没有它的位置；不预加载可少一个
  // 53KB 级别的首屏字体请求，滚到代码区时再按 @font-face 按需拉取。
  preload: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * 搜索引擎站长平台的归属验证 meta 标签。
 *
 * 三家都支持「HTML 标签」验证方式，比传验证文件省事：在各自后台拿到 content 值，
 * 填进对应环境变量即可。**没配的那家不输出标签**——挂一个空 content 的
 * 验证标签会让平台判定验证失败，比没有更糟。
 *
 * 值本身不是密钥（本来就要公开在页面源码里），但仍走环境变量而非硬编码，
 * 免得换域名或重新验证时要改代码。
 */
function siteVerification(): Metadata["verification"] | undefined {
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.BING_SITE_VERIFICATION?.trim();
  const baidu = process.env.BAIDU_SITE_VERIFICATION?.trim();

  const other: Record<string, string> = {};
  if (bing) other["msvalidate.01"] = bing;
  if (baidu) other["baidu-site-verification"] = baidu;

  if (!google && Object.keys(other).length === 0) return undefined;

  return {
    ...(google ? { google } : {}),
    ...(Object.keys(other).length > 0 ? { other } : {}),
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }
  const t = await getTranslations({ locale, namespace: "HomePage" });

  // og:url 必须是**当前页面**的地址，不是站点首页。写死首页的话，
  // 每条分享出去的链接在微信/Twitter 的抓取端看来都指向同一个页面，
  // 也会让搜索引擎收到「这些页面其实是一个」的信号。
  const alternates = buildAlternateUrls((await headers()).get("x-pathname"));
  const pageUrl = alternates?.canonical ?? SITE_URL;

  return {
    // 让 metadata 里的相对地址（og:image 等）解析成绝对地址；缺了它 Next 会告警
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("title"),
      template: `%s | Meteor Store`,
    },
    description: t("description"),
    keywords: [
      "developer tools",
      "AI apps",
      "crawler framework",
      "design tools",
      "macOS apps",
      "open source",
      "Next.js",
      "React component library",
      // 下面几个是站点当前的主线（旗舰产品是 XIsland），产品页还会各自下发更精确的词。
      // 这里只放「描述整站」的词，别把单个产品的长尾词堆到根布局 ——
      // 根布局的 keywords 会出现在每一页，包括博客文章。
      "AI coding agents",
      "Claude Code",
      "macOS menu bar app",
      "agent hooks",
    ],
    authors: [{ name: "Meteor Store" }],
    creator: "Meteor Store",
    icons: {
      icon: "/favicon.svg",
      // iOS Safari 不读 manifest 里的 icons，「添加到主屏幕」只认 apple-touch-icon。
      // 缺了它 iOS 会拿页面截图当图标，PWA 在 iPhone 上就是半残的
      apple: "/icon-192.png",
    },
    openGraph: {
      type: "website",
      locale: locale === "zh" ? "zh_CN" : "en_US",
      url: pageUrl,
      siteName: "Meteor Store",
      title: t("title"),
      description: t("description"),
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [`${SITE_URL}/og-image.png`],
      site: "@Meteorkid",
    },
    robots: {
      index: true,
      follow: true,
    },
    verification: siteVerification(),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // 验证 locale 是否有效
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  // 启用静态渲染
  setRequestLocale(locale);

  // 从 proxy 注入的请求头取 nonce（让内联脚本通过 CSP）
  const requestHeaders = await headers();

  // 客户端导航会复用根布局的 provider，不能按当前路径裁剪文案：
  // 从首页点到登录页时，登录页会拿到被裁掉的消息。
  const messages = await getMessages();
  const initialTheme = await getInitialSiteTheme();

  // JSON-LD 结构化数据
  //
  // 两条并列：Organization 描述「谁在经营」，WebSite 描述「这个站叫什么」。
  // 只有 Organization 时，搜索引擎缺少把站点与品牌词绑定的那条声明——
  // 而 "Meteor Store" 要和 Meteor.js 生态、一堆同名商店抢结果，
  // alternateName 让 imagentx 这类别名也能指回来。
  const t = await getTranslations({ locale, namespace: "HomePage" });
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Meteor Store",
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      description: t("description"),
      contactPoint: {
        "@type": "ContactPoint",
        email: "meteor@stu.gpnu.edu.cn",
        contactType: "customer service",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Meteor Store",
      alternateName: "imagentx",
      url: SITE_URL,
      inLanguage: locale === "zh" ? "zh-CN" : "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const rawCfToken = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN?.trim() ?? "";
  const cfAnalyticsToken = /^[a-f0-9]{16,64}$/i.test(rawCfToken) ? rawCfToken : "";
  let r2Host: string | null = null;
  const r2Base = process.env.R2_PUBLIC_BASE?.trim();
  if (r2Base) {
    try {
      r2Host = new URL(r2Base).host;
    } catch {
      r2Host = null;
    }
  }

  return (
    <html
      suppressHydrationWarning
      lang={locale === "zh" ? "zh-CN" : "en"}
      data-scroll-behavior="smooth"
      data-theme={initialTheme}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/*
          通用 canonical 与 hreflang 由客户端路由组件写入 <head>，不走 metadata 的 alternates。
          原因是 Next 的 metadata 按字段浅合并：任何页面只要声明了自己的 `alternates`
          （博客几个页面就用它挂 RSS 的 `types`），就会把布局这一层整个顶掉，
          canonical 会静默消失。路由组件也避免持久布局保留第一次请求的地址。
          文章/标签详情由页面按真实来源输出，不机械复制另一语言的路径。
        */}
        <RouteAlternateLinks initialPathname={requestHeaders.get("x-pathname")} />
        {/* DNS 预解析：从 R2_PUBLIC_BASE 派生，避免写死旧桶域名 */}
        {r2Host && <link rel="dns-prefetch" href={`//${r2Host}`} />}
        {/* Cloudflare Web Analytics（零 Cookie，仅在配置有效 Token 时启用） */}
        {cfAnalyticsToken && (
          <script
            defer
            nonce={nonce}
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: cfAnalyticsToken })}
          />
        )}
        {/* 防闪烁：在 React 渲染前读取本地存储的玻璃透明度偏好 */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `try{var a=localStorage.getItem('glass-alpha');if(a){document.documentElement.style.setProperty('--glass-alpha',a)}}catch(e){}`,
          }}
        />
        {/* 专注模式在首屏绘制前恢复：学习/阅读/写作页本地存储开启时，先关掉粒子再渲染，避免闪一下。 */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: buildFocusModeBootstrapScript(),
          }}
        />
        {/* 手机壳模式同样要在首帧前落到 <html> 上，否则会先闪一下桌面版页头。 */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: buildAppShellBootstrapScript(),
          }}
        />
        {/* 学习工作台深浅模式与侧栏折叠态首帧前 bootstrap：放在 head 里赶在正文绘制前落到 <html>，仅 study 主题生效 */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=document.documentElement.getAttribute('data-theme');if(t!=='study'){var m=document.cookie.match(/(?:^|;\\s*)meteor-theme=([^;]+)/);t=m?m[1]:localStorage.getItem('meteor:theme:guest:v1');}if(t!=='study')return;var r=localStorage.getItem('meteor:study-desktop:prefs:v1');var p=r?JSON.parse(r):null;var s=p&&p.colorScheme?p.colorScheme:'light';var d=s==='dark'||(s==='system'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-study-prepaint',d?'dark':'light');if(localStorage.getItem('meteor:study-sidebar:collapsed:v1')==='1'){document.documentElement.setAttribute('data-study-sidebar','collapsed');}}catch(e){}})();`,
          }}
        />
        {/* JSON-LD 结构化数据 - 数据为硬编码静态内容，安全 */}
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-black text-white">
        <NextIntlClientProvider messages={messages}>
          {/* 屏幕阅读器用户的悄悄话：视觉上不存在，只有读屏软件会朗读 */}
          <aside className="sr-only" aria-label={locale === "zh" ? "店主给屏幕阅读器用户的留言" : "A note from the store owner for screen reader users"}>
            <p>
              {locale === "zh"
                ? "你好呀，正在用屏幕阅读器的朋友。这个网站的每个按钮和图片我都认真标注过，希望你逛得顺畅。有任何不方便的地方，页脚有我的邮箱，说了我就改。—— 店主"
                : "Hey there, friend using a screen reader. I've carefully labeled every button and image on this site. Hope you have a smooth experience. If anything is inconvenient, my email is in the footer — just let me know and I'll fix it. — Store Owner"}
            </p>
          </aside>
          <Suspense>
            <ScrollAnimateInit />
          </Suspense>
          <AuthProvider>
            <ThemeProvider initialTheme={initialTheme}>
              <HelpPanelProvider>
                <ServiceWorkerRegistrar />
                <AppShell />
                <ExperienceAwareChrome>{children}</ExperienceAwareChrome>
              </HelpPanelProvider>
            </ThemeProvider>
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
