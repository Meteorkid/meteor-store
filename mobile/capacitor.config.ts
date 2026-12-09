import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Meteor 学习 App（Android）。
 *
 * 站点是 Next.js 服务端渲染 + Cookie 登录，无法静态导出，所以壳只负责承载线上页面：
 * 登录态、学习进度、词汇复习记录全部走站点原有接口，天然同步。
 * `shell=app` 让网页端切到手机外壳布局（底部五栏、隐藏站点页头页脚）。
 */
const config: CapacitorConfig = {
  appId: 'top.imagentx.meteorlearn',
  appName: 'Meteor 学习',
  webDir: 'www',
  // 网页层用 UA 里的标记兜底识别「这是装在手机上的壳」：桥接万一没注入，
  // 「我的 → 客户端更新」也不会整块消失。
  appendUserAgent: 'MeteorLearnApp/1.0.1',
  server: {
    // 首屏直接落到学习工作台；未登录会被站点带到登录页，登录后回到 /study。
    url: 'https://www.imagentx.top/zh/study?shell=app',
    cleartext: false,
    allowNavigation: ['www.imagentx.top', 'imagentx.top'],
    // 冷启动就没网时 WebView 原本只给一张系统错误页；换成自己那张黑底离线页。
    errorPath: 'app-offline.html',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#000000',
    // Android 15 起强制全面屏；交给 Capacitor 统一给 WebView 让出状态栏和手势条，
    // 比在网页层猜 env(safe-area-inset-*) 在各家 ROM 上稳。
    adjustMarginsForEdgeToEdge: 'force',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 600,
      backgroundColor: '#000000',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#000000',
    },
  },
};

export default config;
