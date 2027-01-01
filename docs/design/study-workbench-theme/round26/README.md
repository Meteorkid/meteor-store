# Study 主题 Round 26 报告：全站唯一左侧竖向导航栏 + 产品封面与逐页桌面窗口重设计

- **日期**：2027-01-01
- **工作克隆**：`/Users/meteor/github/meteor-store-study`（基线 `b361ba2e`，未 commit / push / 部署）
- **范围**：仅影响 `study` 主题（`cookie meteor-theme=study` / `data-theme="study"`）；其余 6 套主题经单测与 `orbit` Playwright 实拍确认完全隔离

## 核心改动

### 1. 全站唯一左侧悬浮竖向导航栏（彻底统一首页与全部内页，取消桌面顶部横栏）
- [StudyAppShell.tsx](../../../../src/components/study-theme/StudyAppShell.tsx) 与 [StudyAppShell.module.css](../../../../src/components/study-theme/StudyAppShell.module.css)：
  - **桌面端（`>= 1024px`）**：首页与所有内页共享**同一套**左侧悬浮液态玻璃竖向导航栏（`224px` @ 1024、`236px` @ 1280、`68px` 紧凑图标栏折叠态，`localStorage` + `<head>` prepaint 防首帧跳动）。
  - **全部导航与工具收拢至左侧竖栏**：品牌头 + 折叠按钮、Spotlight 搜索（`⌘K`）、主导航树（直接复用 `header-navigation.ts` 与 `workbench-data.ts` `EXTRA_GROUP`）、底部统一工具坞（通知铃铛、语言 `EN`/`中`、浅/深切换、网站主题切换、首页 `编辑桌面` 按钮、账户卡片 / 登录注册）。
  - **向右弹出浮层防裁切与合成穿透修复**：为 [NotificationBell.tsx](../../../../src/components/NotificationBell.tsx)、[ThemeToggle.tsx](../../../../src/components/theme/ThemeToggle.tsx) 与 [UserMenu.tsx](../../../../src/components/UserMenu.tsx) 新增可选 `popoverPlacement="right"`（默认 `'bottom'`，零影响其它主题）；并将 `.sidebar` 的 `backdrop-filter` 毛玻璃层下沉至 `::before`，根治 Chromium 中父容器 `backdrop-filter` 导致的右侧浮层合成穿透。
  - **桌面内页仅保留轻量被动面包屑条**（`[•••] 桌面 / 产品 / XIsland`），不含任何导航/搜索/账户按钮；移动端与平板（`< 1024px`）保留精简粘性顶栏 + 同源滑出抽屉。
- [StudyWorkbenchHome.tsx](../../../../src/components/study-theme/StudyWorkbenchHome.tsx) 与 [StudyWorkbenchHome.module.css](../../../../src/components/study-theme/StudyWorkbenchHome.module.css)：
  - 移除首页独有的 `.topbar` 与 `.rail`（精简删除 231 行重复导航代码），直接挂载 `<StudyAppShell isHome onCustomize={openCustomize} />`，首页与内页切换时左侧竖栏零跳动、零换皮。
  - 优化 `1360px` 以下 `.dashboard` 双列响应断点，修正 `桌面索引` 小组件 4 枚短标签为 crisp 2×2 横排胶囊，扩宽 `站点概览` 中列避免 `款在线应用` 截断。
- [study-nav-utils.ts](../../../../src/components/study-theme/study-nav-utils.ts)：补齐 `/products/[id]` 导航显示名回查与子页中文面包屑（`更新日志` / `同类对比` / `社区`）。

### 2. 产品封面与产品详情页 Study OS 桌面窗口重设计
- [ProductVisual.tsx](../../../../src/components/ProductVisual.tsx) & [cover.module.css](../../../../src/components/product-covers/cover.module.css)：在 `study` 主题下为产品封面封装 macOS 应用预览窗口边框（中性三圆点 + 产品名 + `APP` 徽标 + 中性哑光底衬），消除原本黑底紫橙封面孤立浮在浅色页面上的割裂感；其他主题保持 `display: none` 零改动。
- [ProductCard.tsx](../../../../src/components/ProductCard.tsx)：在 `study` 主题下通过 `data-study-hide` 隐藏彩色悬停渐变层。
- [products/[id]/page.tsx](../../../../src/app/[locale]/products/[id]/page.tsx)、[ProductShowcase.module.css](../../../../src/components/ProductShowcase.module.css)、[InstallCommand.tsx](../../../../src/components/InstallCommand.tsx)、[DownloadSection.tsx](../../../../src/components/DownloadSection.tsx)、[ProductDemoEmbed.tsx](../../../../src/components/ProductDemoEmbed.tsx)、[ProductCommunityPreview.tsx](../../../../src/components/product-community/ProductCommunityPreview.tsx)：
  - 将产品详情页完整重塑为 macOS App Store 桌面应用检视器：顶部 Hero 窗口（导航条/平台胶囊/学生计划/操作按钮/macOS 预览窗）、演示剧场窗、上手步骤 01/02/03 卡片窗、浅/深自适应 macOS 终端窗（消除浅底黑块）、下载中心窗、集成路线窗、功能特点窗、价格降级提示条、社区预览窗与底部下载引导窗。
- [products/page.tsx](../../../../src/app/[locale]/products/page.tsx) 与产品子页（`changelog` / `alternatives` / `community`）：将 `ProductsSubnav` 收纳进统一 rounded 货架窗口页头，子页各区块封装为统一桌面窗口。

### 3. 全站各页面家族专属桌面窗口视觉统一（[globals.css](../../../../src/app/globals.css)）
- 统一全站 `study` 主题画布为与首页同源的珍珠虹彩微光（浅色）/ 深色石墨（深色），为毛玻璃提供克制折射底色。
- [SectionPage.tsx](../../../../src/components/section/SectionPage.tsx)（`/docs`、`/pricing`、`/story/design`）：`SectionMasthead` + `SectionTabs` 收拢为连体圆角桌面窗口页头。
- [docs/page.tsx](../../../../src/app/[locale]/docs/page.tsx) 与 [docs/[slug]/page.tsx](../../../../src/app/[locale]/docs/[slug]/page.tsx)：`study` 主题下用中性 `HELP CENTER · 帮助手册` 替换旧星象 `白虎 · 手册` 眉标（其它主题不变）；正文封装为高可读阅读器窗口。
- [BlogPageShell.tsx](../../../../src/components/blog/BlogPageShell.tsx)、[music/page.tsx](../../../../src/app/[locale]/music/page.tsx)、[open-source/page.tsx](../../../../src/app/[locale]/open-source/page.tsx)、[story/page.tsx](../../../../src/app/[locale]/story/page.tsx)、[student/page.tsx](../../../../src/app/[locale]/student/page.tsx)、[feedback/page.tsx](../../../../src/app/[locale]/feedback/page.tsx)、[daily/page.tsx](../../../../src/app/[locale]/daily/page.tsx)、[competitions/page.tsx](../../../../src/app/[locale]/competitions/page.tsx)：统一封装为专属桌面窗口页头/阅读纸/表单窗，隐藏 `.blog-glow`，并清理手机抽屉语言按钮多余下划线。

## 验证结果

### 自动化测试、类型检查与 ESLint
- **Vitest**：5 个核心测试文件 **66/66 全部通过**（`study-app-shell.test.tsx` 6 项、`study-workbench-theme.test.tsx` 5 项、`dark-theme.test.ts` 8 项、`header-navigation-render.test.tsx` 13 项、`header-navigation-interaction.test.tsx` 34 项）。
- **TypeScript**：`npx tsc --noEmit` **0 错误**。
- **ESLint**：27 个修改/新增 TS/TSX 文件 **0 错误 / 0 警告**。

### Playwright 全站视觉与交互巡检（`report.json`）
- **访问总数**：**40 次**（桌面 1440×900 浅色 23 页 / 深色 7 页、桌面 1280×800 2 页、平板 768×1024 3 页、手机 390×844 4 页 + `orbit` 隔离 1 页）
- **横向溢出（`overflowX > 0`）**：**0**
- **旧桌面顶部栏 `[data-study-topbar]` 命中**：**0**
- **首页重复旧竖栏命中**：**0**
- **桌面端错误显示移动顶栏**：**0**
- **侧栏向右弹出浮层（`ThemeToggle`）**：`{ left: 251, right: 581, top: 110, bottom: 818, vw: 1440, vh: 900 }`，修复 Chromium `backdrop-filter` 合成穿透后目检清晰无透字。
- **折叠与真实刷新持久化**：点击折叠 → `reload` 后 `{"ls":"1","attr":"collapsed","padL":"92px"}`。
- **非 `study` 主题隔离（`orbit` 访问 `/zh/products/xisland`）**：`theme=orbit, hasSidebar=false, coverChromeVisible=false, bodyPadLeft=0px`。

## 关键截图索引（`docs/design/study-workbench-theme/round26/`）
- 首页：`home-light-1440.png`、`home-dark-1440.png`、`en-home-light-1440.png`、`home-light-1280.png`、`home-light-tablet-768.png`、`home-light-mobile-390.png`
- 产品列表与详情：`products-light-1440.png`、`en-products-light-1440.png`、`products-dark-1440.png`、`products-xisland-light-1440.png`、`products-xisland-dark-1440.png`、`products-xisland-full-light-1440.png`、`products-xisland-collapsed-1440.png`、`products-xisland-light-1280.png`、`products-xisland-light-tablet-768.png`、`products-xisland-light-mobile-390.png`、`products-xisland-drawer-mobile-390.png`、`products-xnook-light-1440.png`、`products-xisland-changelog-light-1440.png`、`products-xisland-alternatives-light-1440.png`
- 浮层与隔离：`sidebar-popover-right-light-1440.png`、`isolation-orbit-xisland-1440.png`
- 其他页面：`docs-light-1440.png`、`docs-dark-1440.png`、`docs-detail-light-1440.png`、`music-light-1440.png`、`music-dark-1440.png`、`music-detail-light-1440.png`、`masters-light-1440.png`、`masters-dark-1440.png`、`blog-light-1440.png`、`blog-dark-1440.png`、`pricing-light-1440.png`、`open-source-light-1440.png`、`story-light-1440.png`、`story-design-light-1440.png`、`student-light-1440.png`、`feedback-light-1440.png`、`competitions-light-1440.png`、`daily-light-1440.png`、`login-light-1440.png`

## 说明与遗留提示
- 本轮改动仅位于本地 `/Users/meteor/github/meteor-store-study` 工作区，**尚未 commit / push / 部署到线上**（`https://www.imagentx.top`）。确认效果后告知我即可提交并按需部署。
- 本次截图左下角红色 `N / 1-2 Issues` 浮标为 `next dev` 开发态提示（因本地未连 `DATABASE_URL` 导致 `/api/announcements` 等返回 500），生产构建不会出现。
- `products-xisland-alternatives` 表格首行 `XIsland` 存在既有数据层双 `GitHub` 链接（未擅自改业务数据）。
- 本地磁盘空间目前充足（约 `37 GiB` 可用）。
