# Meteor 学习 · Android 外壳

把站点的学习区（工作台、雅思、词汇、课程、算法、发现、硕博申请）装进一个 Android 应用。
壳只承载线上页面，登录态与学习进度全部走站点原有接口，因此天然同步。

## 它怎么工作

- Capacitor 7 的 WebView 直接加载 `https://www.imagentx.top/zh/study?shell=app`。
- `shell=app` 让网页端进入外壳模式：收起站点页头页脚、底部五个标签栏、给状态栏与手势条让位。
- `/app-sw.js` 只在壳里注册，缓存看过的页面与静态资源，断网还能读；登录/登出会清空缓存。
- 学习区之外的页面（博客、商店、后台）由点击拦截交给系统浏览器，不在 App 内打开。

## 构建

前置：JDK 21、Android SDK（platform 35 / build-tools 35）。

```bash
cd mobile
npm install
npx cap sync android
npm run build:apk        # 产物：android/app/build/outputs/apk/release/app-release.apk
```

签名配置在仓库外，避免密钥进公开仓库：

- `~/Library/Application Support/MeteorApp/meteor-learn.keystore`
- `~/Library/Application Support/MeteorApp/signing.properties`

没有这份配置时 Gradle 会退回 debug 签名，仍能编译，但不能覆盖安装已签名的正式包。

改了 `capacitor.config.ts` 或换了图标素材（`assets/`）后，先 `npx cap sync android`，
图标用 `npx capacitor-assets generate --android` 重新生成。
