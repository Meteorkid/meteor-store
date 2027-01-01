# Study 主题 Round 25 报告：全站统一桌面应用壳与内页重设计

- **日期**：2026-12-30
- **工作克隆**：`/Users/meteor/github/meteor-store-study`（基线 `b361ba2e`，未 commit / push / 部署）
- **范围**：仅影响 `study` 主题（`cookie meteor-theme=study` / `data-theme="study"`）；其余 6 套主题经实测与单测确认保持原样

## 核心改动

### 1. 全站统一 `StudyAppShell` 应用壳（消除「首页工作台 → 内页旧横栏」割裂）
- 新增 [study-nav-utils.ts](../../../../src/components/study-theme/study-nav-utils.ts)：直接复用 `src/data/header-navigation.ts` 与 `src/components/study-theme/workbench-data.ts` 的 `EXTRA_GROUP`（零菜单漂移），提供分组激活判定、动态面包屑推导及侧栏折叠态本地存储 helpers。
- 新增 [StudyAppShell.tsx](../../../../src/components/study-theme/StudyAppShell.tsx) 与 [StudyAppShell.module.css](../../../../src/components/study-theme/StudyAppShell.module.css)：
  - **桌面端（`>= 1024px`）**：左侧悬浮液态玻璃竖向导航栏（`248px` 展开 / `68px` 紧凑图标栏折叠态，`localStorage` 键 `meteor:study-sidebar:collapsed:v1`，`<head>` prepaint 同步 `data-study-sidebar="collapsed"` 防首帧跳动）；保留 `桌面工作台` 首页入口、5 大导航组（可独立跳总览并展开子菜单、当前路由自动高亮与自动展开）、`音乐`、`个人与创作`、管理员 `管理后台` 及 `Meteor TV` 权限入口。
  - **顶部 macOS 窗口标题栏**：中性微珠装饰、动态面包屑（如 `桌面 / 产品 / XIsland`、`桌面 / 学习与机会 / 硕士申请日历`、`Desktop / Products / Meteor Pass & pricing`）、Spotlight 搜索（`⌘K`）、通知铃铛、语言切换（`EN` / `中`）、浅/深快速切换、网站主题切换（含浅/深/系统三段开关）及用户账户菜单/登录胶囊。
  - **移动端与平板端（`< 1024px`）**：精简窗口栏 + 左侧滑出液态玻璃抽屉（`role="dialog"`、`aria-modal="true"`、焦点陷阱、Escape 关闭并回焦触发按钮、body 滚动锁，并与 `spotlight:open` 联动释放滚动锁与焦点）。
  - **视觉去重**：移除左侧栏内与顶栏重复的搜索框，收紧子菜单行高并强化子分组标题层级（大写微距 + 700 字重），使展开的分组与底部明暗切换完整舒适落入 900px 视口。
- [Header.tsx](../../../../src/components/Header.tsx)：所有 hooks 执行完毕后按 `siteTheme === 'study'` 分流渲染 `<StudyAppShell />`（SSR 读 cookie 首字节直出，零旧横栏闪烁；非 `study` 主题走原分支，零回归）。
- [layout.tsx](../../../../src/app/[locale]/layout.tsx) & [study-scheme.ts](../../../../src/components/study-theme/study-scheme.ts)：扩展 `study` 首帧脚本恢复 `data-study-sidebar="collapsed"`，切离 `study` 主题时统一清理。
- [icons.tsx](../../../../src/components/study-theme/icons.tsx) & [artwork-icons.tsx](../../../../src/components/study-theme/artwork-icons.tsx)：补齐 `music`、`shield`、`tv`、`sidebar`、`chevronRight` 雕塑/线性单色图标。

### 2. 冗余「跳转到学习工作台」悬浮按钮核查与处理
- **全仓检索结果**：在当前基线 `b361ba2e` 的 `src/`、`messages/`、`public/`、`scripts/`、`git log` 中**未发现**字面文案为「跳转到学习工作台」或固定在右下角的跳转工作台悬浮按钮。
- **相关入口逐项盘点**：
  1. `StudyWorkbenchHome.tsx` 左下角独立胶囊 `.railCta`（文字「学习」，`title="打开我的学习工作台"`，桌面端位于左栏底部、平板/手机位于横向栏右侧）：**已移除**，消除与左侧导航及首页核心卡片重复的独立按钮；`/study` 个人学习面板仍可通过核心入口 #1、快捷入口主按钮 `打开我的学习工作台 →` 与侧栏「学习与机会」正常访问。
  2. `BackToTop.tsx`（`fixed bottom-8 right-8`）：仅在非 `study` 首页与原生 `AppShell` 挂载，语义为「回到顶部」，未删除其他主题能力；`study` 主题内页若出现则收敛为中性玻璃圆形。
  3. `LearningFocusMode.tsx`（左下角 `专注模式`）：专注阅读/写作开关，保留并在专注模式下自动隐藏 `StudyAppShell` 侧栏与顶栏。
  4. `StudyReminderSection.tsx`：仅位于通知铃铛下拉面板内，非悬浮按钮。

### 3. 内页统一视觉与对比度收口
- [globals.css](../../../../src/app/globals.css)：
  - 桌面端 `body:has([data-study-topbar]):not(:has([data-study-home]))` 自动避让左栏（`1024px`: `252px`、`1280px`: `272px`、折叠态: `92px`），专注模式与 `AppShell` 下自动归零。
  - 桌面 `study` 主题下隐藏与全局左栏冲突的 `.blog-scope > main > aside` 及 `[data-learn-sidebar]`（保留 `BlogSectionToolbar` 与 `LearnSubnav` 顶部胶囊条）。
  - 统一内页 `.glass-card` 顶部镜面高光与发丝边；将 [Footer.tsx](../../../../src/components/Footer.tsx) 收纳为底部圆角液态玻璃面板，在 `study` 主题下通过 `data-study-hide` 隐藏宇宙星轨线与琥珀店灯装饰。
  - [NotificationBell.module.css](../../../../src/components/NotificationBell.module.css) 适配浅/深色 `study` 磨砂玻璃浮层。
  - **视觉复核发现并修复**：浅色模式根容器 `div.bg-black.text-white` 向下继承纯白字色（导致 `/pricing` 无价格降级提示近乎白底白字）及 `/newsletter`「退订」链接偏淡，均已补齐高对比 `#1d1d1f` / `#515154`（实测 `rgb(81, 81, 84)`）。

## 验证结果

### 自动化测试、类型与 Lint
- **Vitest**：9 个测试文件 **108/108 全部通过**（新增 [study-app-shell.test.tsx](../../../../src/components/__tests__/study-app-shell.test.tsx) 5 项，覆盖 `study` 分流、`orbit` 隔离、管理员/普通/游客鉴权入口、英文与分组自动展开、面包屑推导；更新 `globals.css` 后复跑核心 5 个测试文件 **65/65 全部通过**，含 `dark-theme.test.ts` 8/8）。
- **TypeScript**：`npx tsc --noEmit` **0 错误**。
- **ESLint**：全部新增/修改 TS/TSX 文件 **0 错误**（仅 `Footer.tsx` 既有 `_props` unused warning，未顺手改动无关代码）。

### Playwright 全站巡检（`report.json`）
- **访问总数**：**52 次**（桌面 1440×900 浅/深色、中/英文、平板 768×1024 浅色、手机 390×844 浅色 + `orbit` 隔离）
- **横向溢出（`overflowX > 0`）**：**0**
- **「跳转到学习工作台」命中**：**0**
- **首页 `.railCta` 命中**：**0**
- **双侧栏冲突命中**：**0**
- **主题隔离（`orbit` 访问 `/zh/products`）**：`theme=orbit sb=false topbar=false padL=0px`，原顶部星象横栏完全保持原样。
- **交互复核**：
  - 桌面侧栏折叠 + 刷新持久化（独立脚本 `recheck-polish.mjs`）：折叠前 `272px` → 折叠后 `localStorage=1, attr=collapsed, pad=92px` → `reload` 后 `localStorage=1, attr=collapsed, pad=92px`。
  - 顶栏浅/深切换：`scheme="dark"`、`bodyBg="rgb(5, 5, 5)"`。
  - 手机端抽屉：打开 `aria-modal="true"`、`body.style.overflow="hidden"`；`Escape` 关闭后恢复滚动且焦点回到菜单按钮。

## 关键截图索引

| 场景 | 文件 |
|------|------|
| 首页浅色 / 深色（1440） | `home-light-1440.png` / `home-dark-1440.png` / `en-home-light-1440.png` |
| 产品列表（展开 / 折叠 / 深色） | `products-light-1440.png` / `products-light-collapsed-1440.png` / `products-dark-1440.png` |
| 产品详情 XIsland（浅 / 深） | `products-xisland-light-1440.png` / `products-xisland-dark-1440.png` |
| 音乐专区 & 曲目详情 | `music-light-1440.png` / `music-dark-1440.png` / `music-detail-light-1440.png` |
| 帮助中心 & 文档详情 | `docs-light-1440.png` / `docs-dark-1440.png` / `docs-detail-light-1440.png` |
| 硕士 / 博士 / Pathfinder / 竞赛 | `masters-light-1440.png` / `masters-dark-1440.png` / `phd-light-1440.png` / `pathfinder-light-1440.png` / `competitions-light-1440.png` |
| 定价 / 博客 / 每日一新 / 开源 | `pricing-light-1440.png` / `pricing-dark-1440.png` / `blog-light-1440.png` / `blog-dark-1440.png` / `daily-light-1440.png` / `open-source-light-1440.png` |
| 故事 / 设计系统 / 学生 / 反馈 / 订阅 / 辩论 / 登录 | `story-light-1440.png` / `story-design-light-1440.png` / `student-light-1440.png` / `feedback-light-1440.png` / `newsletter-light-1440.png` / `study-debate-light-1440.png` / `login-light-1440.png` / `login-dark-1440.png` |
| 英文内页 | `en-products-light-1440.png` / `en-docs-light-1440.png` / `en-pricing-light-1440.png` |
| 平板 768 | `home-light-tablet-768.png` / `products-light-tablet-768.png` / `music-light-tablet-768.png` / `masters-light-tablet-768.png` / `docs-light-tablet-768.png` / `pricing-light-tablet-768.png` |
| 手机 390 + 抽屉 | `home-light-mobile-390.png` / `products-light-mobile-390.png` / `products-drawer-light-mobile-390.png` / `music-light-mobile-390.png` / `docs-light-mobile-390.png` / `masters-light-mobile-390.png` / `pricing-light-mobile-390.png` |
| 非 study 主题隔离 | `isolation-orbit-products-1440.png` |

## 真库 + 真实登录态复核与补修（Round 25.1）

使用隔离临时 PostgreSQL 18（`127.0.0.1:54399`，`drizzle-kit push --force`）与临时 Redis（`127.0.0.1:63899`）灌入合成测试数据，通过真实 `/api/auth/login` 接口（未绕过任何鉴权）与 `R2_PUBLIC_BASE` 实测此前未覆盖的鉴权与数据库页面，验收后已停止并清理临时数据库与 Redis。

### 实测覆盖与权限核验（`db-auth/report.json`）
- **访问总数**：**29 次**（管理员 1440 浅色 16 页 + 1440 深色 7 页 + 普通账号权限验证 2 页 + 手机 390 4 页），**横向溢出 `0`**。
- **鉴权与接口**：`/api/announcements` 返回 `200`（`next dev` 红色 `1 Issue` 浮标随之消失）；管理员访问 `/zh/admin` 返回 `200`，普通学习者账号访问 `/zh/admin` 返回 `404`（权限拦截完整有效）。
- **线上核查**：只读抓取 `https://www.imagentx.top/zh` 与 `/zh/products`（带 `Cookie: meteor-theme=study`），均无字面「跳转到学习工作台」右下角悬浮按钮（线上停留在 `b361ba2e`，仍含本轮已移除的旧 `.railCta`）。
- **R2 音乐封面**：`ep04-merry-christmas-mr-lawrence-page1.png` 返回 `HTTP 200 OK`，`music-r2-light-1440.png` 实测首屏谱面封面正常加载（`report.json` 中 `brokenImg=50` 为首屏外 `loading="lazy"` 图片尚未触发懒加载）。

### 真库复核发现并修复的 5 处问题
1. **`.t-on-glass`（`globals.css`）**：原固定 `rgb(255 255 255 / 0.92)` 导致 `/zh/account` 浅色模式下用户名「QA 管理员」白底不可见，已补 `study` 浅色 `#1d1d1f` / 深色 `#fcfcfc`（实测 `rgb(29, 29, 31)`）。
2. **[PriceManager.module.css](../../../../src/components/admin/PriceManager.module.css)**：补齐 `study` 浅色模式样式，修复 `/zh/admin/pricing` 币种切换按钮（激活 `¥ 人民币` / 未激活 `$ 美元`）与行内「编辑」按钮白底不可读（实测 `rgb(255,255,255)` on `rgb(29,29,31)` 与 `rgb(29,29,31)` on `rgba(255,255,255,0.9)`）。
3. **音乐主按钮（`globals.css`）**：`.music-page-scope button[class*="bg-amber-200"] > span:last-child` 误命中 `PerformanceLaunchButton` 唯一的文案 span，导致黑底「进入演奏模式」文字背后出现淡灰块；改为 `> span:nth-of-type(2)` 仅作用于筛选计数徽标（实测 span 背景 `rgba(0, 0, 0, 0)`）。
4. **后台移动端菜单（`globals.css`）**：`#admin-mobile-navigation` 原硬编码 `#0c0c12/95`，在 `study` 浅色下改为 `rgba(255, 255, 255, 0.94)` 磨砂白玻璃。
5. **博客文章详情面包屑（`study-nav-utils.ts`）**：`/blog/p/[id]` 尾段由 `p` 修正为 `文章` / `Article`。

### 新增截图（`round25/db-auth/`）
- 定价与博客：`pricing-populated-light/dark-1440.png`、`en-pricing-populated-light-1440.png`、`blog-populated-light/dark-1440.png`、`blog-detail-light-1440.png`
- 日刊 / 博士 / 音乐：`daily-populated-light/dark-1440.png`、`phd-populated-light-1440.png`、`music-r2-light-1440.png`
- 学习工作台与账户：`study-dashboard-light/dark-1440.png`、`study-courses-light-1440.png`、`study-algorithms-light-1440.png`、`study-vocab-light-1440.png`、`account-light/dark-1440.png`、`study-dashboard-light-mobile-390.png`、`account-light-mobile-390.png`
- 管理后台：`admin-dashboard-light/dark-1440.png`、`admin-review-light-1440.png`、`admin-pricing-light-1440.png`、`admin-users-light-1440.png`、`admin-dashboard-light-mobile-390.png`、`admin-mobile-menu-light-390.png`

## 遗留与环境提示
1. **本机磁盘空间**：验收清理临时 PG/Redis 后 `/System/Volumes/Data` 可用约 `3.4 GiB`（历史占用主要在 `/tmp/meteor-store-audit.xKiKHfJ5` `3.2G`、`/tmp/XNook-DaozaiGap.0Jti81zG` `1.8G`、`/tmp/XNook-QuotaInstall.feUWEMJN` `703M`、`/tmp/XNook-AgentQuota.fKPL6DHs` `509M` 等非本轮目录；未擅自删除，建议用户确认后按需清理）。
2. **线上旧版悬浮按钮**：线上 `https://www.imagentx.top/zh` 与 `/zh/products` 均未检出右下角「跳转到学习工作台」悬浮按钮（仅在 `b361ba2e` 首页保留旧 `.railCta`，部署本轮改动后即消除）。若浏览器内仍见到该按钮，请提供截图或检查浏览器扩展。
3. **音乐懒加载与本地 `.next`**：本地未运行 `next build`（磁盘余量仅 `3.4 GiB`）；音乐页首屏封面已验证 `200 OK`，列表下方 50 张为原生 `loading="lazy"` 按需加载。
