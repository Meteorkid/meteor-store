# 学习工作台（Study Workbench）首页主题 · v12（Rounds 1–23 · 全站统一设计系统）

站点第七套主题（`study`），严格对标 **Apple 官网**（中性 `#F5F5F7` 画布 + `#FFFFFF` 抬升面 + 唯一功能色 Action Blue `#0071E3`）与 **Grok / xAI 官网**（`#050505` / `#141416` 石墨黑 + `#FCFCFC` 白字 + 高对比黑白主按钮 + 极微 `#FF6B35` 暖色信号）。彻底淘汰四色背景光晕与彩虹图标，靠**造型区分、明暗分层、液态金属材质与排版秩序**呈现大厂质感。

## 配色 Token 表

| Token / 角色 | Light（Apple 标准） | Dark（Grok / xAI 石墨） | 用途限制 |
|--------------|---------------------|-------------------------|----------|
| Canvas | `#F5F5F7`（微渐变 `#FAFAFA → #EEEEF0`） | `#050505`（微渐变 `#0A0A0B → #000000`） | 全页画布，零彩雾光斑 |
| Surface / Glass | `#FFFFFF`（86–90% 磨砂） | `#141416` / `#161618`（86% 磨砂） | 窗口、小组件、Dock、抽屉 |
| Ink Primary | `#1D1D1F` | `#FCFCFC` | 标题、正文、数字 |
| Ink Secondary | `#6E6E73` | `#9E9E9E` | 说明、周末日期、元信息 |
| Ink Tertiary | `#86868B` | `#6E6E73` | 占位符、辅助说明 |
| Hairline | `#D2D2D7` / `rgba(0,0,0,.08)` | `rgba(255,255,255,.12)` | 发丝边框与分割线 |
| Primary CTA | 黑底 `#141416` / 白字 `#FFFFFF` | 白底 `#FFFFFF` / 黑字 `#050505` | 注册、打开我的学习工作台、左下学习 CTA |
| Functional Accent | `#0071E3`（hover `#0066CC`） | `#2997FF` | 选中态、进度环弧、链接、进入胶囊、开关 |
| Warm Signal（唯一） | `#FF6B35` | `#FF6B35` | 仅限「每日一新」日轮中心微点与小太阳图标（面积 <1%） |
| Status Dot | `#34C759` | `#34C759` | 仅极小实时同步圆点（无彩色胶囊底） |

## v12 · Round 21：全站统一 Apple / Grok 液态玻璃设计系统

- **全局 token 底座（不再限定首页）**：[globals.css](../../../src/app/globals.css) 中 `:root:root[data-theme="study"]` 替换为 Apple 中性浅色 token（`#F5F5F7` / `#FFFFFF` / `#1D1D1F` / `#6E6E73` / `#D2D2D7` / `#0071E3`），并新增 `[data-study-scheme="dark"]` / `[data-study-prepaint="dark"]` 的 Grok 石墨深色 token（`#050505` / `#141416` / `#FCFCFC` / `#9E9E9E` / `#2997FF`），彻底移除旧 `#040b1b` 深蓝底与彩色大气层。背景规则移除 `:has([data-study-home])` 限制。
- **跨页明暗同步**：新增 [study-scheme.ts](../../../src/components/study-theme/study-scheme.ts) 统一管理 `data-study-scheme` / `data-study-prepaint` / `data-study-home-scheme`；[ThemeProvider.tsx](../../../src/components/theme/ThemeProvider.tsx) 全站监听并清理属性；[ThemeSwitcher.tsx](../../../src/components/theme/ThemeSwitcher.tsx) 在 `study` 主题下内嵌「浅色 / 深色 / 跟随系统」三段开关，从任意内页顶栏即可即时切换。
- **全站禁用旧粒子**：[ExperienceAwareChrome.tsx](../../../src/components/ExperienceAwareChrome.tsx) 在 `study` 主题下全站关闭 `FilmGrain`、`MeteorShower` 与 `HeroCanvas`。
- **共享外壳统一**：[Header.module.css](../../../src/components/Header.module.css) 新增 `study` 浅色磨砂白玻璃与深色石墨玻璃顶栏/二级面板/移动端抽屉变量；`globals.css` 统一 `.glass` / `.glass-card` / `.glass-lg`、`Footer`、表单输入及 `.gradient-text`。
- **硬编码暗色工具类浅色化 & 实测修复**：对全站公开内页在 `study` 浅色模式下系统映射 `text-white/*`、`bg-white/*`、`bg-black/*`、`border-white/*` 与浅荧光色（`sky/blue/emerald/amber/purple-100..300`）；经 Playwright 实图验收后补修了登录页 `欢迎回来` 标题、博客头卡标题/摘要、竞赛页浅蓝标签与顶栏铃铛图标的浅底对比度。
- **全站巡检与截图（Round 22 真实重定向标记）**：见 [site-audit.md](./site-audit.md) 与 `site/` 目录（34 条巡检记录：**29 条真实直达通过**；**4 条需登录自动重定向至 `/zh/login?next=...`**——`/zh/study`、`/zh/study/algorithms`、`/zh/study/courses`、`/zh/study/vocabulary`——已诚实标注为**未验收**；仅 `/zh/register` 返回 `404`）。
- **Round 22 专项修复**：
  1. [LoginCta.module.css](../../../src/components/LoginCta.module.css)：移除顶栏 `登录 / 注册` 旧深蓝 3D 发光/水光描边，统一为浅色黑底白字 / 深色白底黑字胶囊。
  2. [PricingSection.tsx](../../../src/components/PricingSection.tsx) + [globals.css](../../../src/app/globals.css)：修复 `.scroll-animate` 卡在 `opacity: 0` 导致 `/zh/pricing` 三档套餐整块空白的问题，隐藏旧星座蓝光点，三档套餐（`¥9 / ¥19 / ¥99`）与权益文案全部正常渲染。
  3. **Blog**：强制 `--blog-accent` 为 Apple Blue，清除左侧粉红选中条、薄荷渐变标题与环境光晕，右侧星图圆球改为中性银灰，修复手机端浅色文章卡白字叠白底。
  4. **Auth / Login**：主按钮改浅色黑底白字 / 深色白底黑字；微信按钮改为中性玻璃按钮 + 仅保留官方绿图标；表单标签提至 `#3A3A3C` 高对比。
  5. **Docs**：[HelpCosmicBg.tsx](../../../src/components/help/HelpCosmicBg.tsx) 在 `study` 主题下不渲染，彻底消除 `/docs` 全屏灰蒙层。
  6. **Products & Eyebrows**：隐藏 `.site-glow-*` / `.products-atlas-field` 残留背景与光晕，`.t-eyebrow` 统一 Apple Blue。

## v12 · Round 23：定价 / 产品 / 博客 / 404 最后残色与对比度收口

> Round 22 后独立验收发现仍有几处旧色与对比度残留；Antigravity 因配额暂停后由助手按同一约束直接补齐，并全部用 Playwright 重拍核验。

- **Pricing（`/zh/pricing`、`/en/pricing`）**：
  - `PricingCard.tsx` 给推荐徽标与折扣标加 `pricing-popular-badge` / `pricing-discount-badge` 钩子；`globals.css` 在 study 主题下把「推荐」收成浅色黑底白字 / 深色白底黑字纯色胶囊，彻底去掉此前被全局渐变映射成的黑→蓝渐变与黑字叠黑底。
  - 推荐卡改回白色玻璃卡（深色石墨玻璃）+ Apple Blue 细描边与轻光晕，CTA 改纯色黑白胶囊，副标题（`斗转一周` / `One turn of the Dipper`）由低透明紫色改为 `#515154`（浅）/ `#9E9E9E`（深）。
  - 折扣标与对勾由绿色统一为 Apple Blue；`PricingSection.tsx` 底部两行「只想要其中一个应用？」「需要团队方案？」由继承为白色的 `text-muted-foreground` 改为 `text-white/60`，浅色下显示 `#6E6E73`，不再是白底白字。
- **Products（`/zh/products`、`/en/products`）**：`products/page.tsx` 为顶部径向光斑加 `products-atlas-glow`、分隔线/圆点/分组标题/眉标加 `products-*` 钩子；study 主题下隐藏 `CelestialField` canvas（`.products-atlas-field { display:none }`）与顶部薄荷绿光晕，眉标、细线、圆点统一 Apple Blue / 中性灰，实验室分隔线改发丝灰。产品预览图自身颜色保留。
- **Blog（桌面 + 手机 + 英文）**：`BlogListClient.tsx` 分区标签（头条 `文学区`、卡片 `辩论区` 等）内联 `rgb(section.rgb)` 加 `blog-lede__section` / `blog-card__section` 钩子，study 主题下统一 Apple Blue（头条）/ `#6E6E73` 中性灰（卡片）；`BlogTimeline.tsx` 右侧时间轴加 `blog-timeline-rail`，在 study 主题下由一串玻璃珠收成 6px 灰点 + 蓝色选中点（仍可点击 / 拖动），保留时间轴导航功能。
- **404 页**：`not-found.tsx` 加 `not-found-page` 类；修复 study 浅色全局映射把原生暗色镜面万花筒页洗成灰底黑字的问题——study 主题下固定 `#050505` 背景、去除继承的浅色径向渐变，正文恢复 `#FCFCFC`、链接恢复黑白胶囊，404 数字改为白→蓝金属渐变。
- **重拍与验证**：`site/` 新增/更新 `pricing-*`、`products-*`、`blog-*`、`mobile-blog-light.png`、`mobile-login-dark.png`、`mobile-pricing-light.png`、`mobile-products-light.png`、`not-found-light.png`、`home-light-v12.png`、`home-dark-v12.png`、`en-pricing-light.png`、`en-blog-light.png`、`en-products-light.png`、`mobile-product-detail-light.png`；Vitest 11 个文件 108 项全部通过；本轮修改 TSX 文件 ESLint 0；3104 端口临时 dev server 已在验收后关闭。已提交、推送并部署上线。

## v15 · Round 26：全站唯一左侧竖向导航栏 + 产品封面与逐页桌面窗口重设计

- **全站唯一左侧悬浮竖栏**（[StudyAppShell.tsx](../../../src/components/study-theme/StudyAppShell.tsx)、[StudyWorkbenchHome.tsx](../../../src/components/study-theme/StudyWorkbenchHome.tsx)）：移除桌面端顶部横向导航栏与首页独有 `.topbar` / `.rail`，首页与全部内页共享同一左侧悬浮毛玻璃竖栏（含搜索、通知、语言、明暗、主题切换、编辑桌面与账户）；右开浮层下沉 `.sidebar::before` 毛玻璃层根治 Chromium 合成穿透；桌面内页仅保留轻量被动面包屑条，移动端保持精简粘性顶栏 + 滑出抽屉。
- **产品封面与逐页桌面窗口**（[ProductVisual.tsx](../../../src/components/ProductVisual.tsx)、[cover.module.css](../../../src/components/product-covers/cover.module.css)、[ProductShowcase.module.css](../../../src/components/ProductShowcase.module.css)、[globals.css](../../../src/app/globals.css)）：产品封面封装 macOS `APP` 预览窗口边框（浅/深中性哑光）；产品详情页与子页、产品目录、帮助中心（替换 `study` 下 `白虎 · 手册` 眉标为 `HELP CENTER · 帮助手册`）、音乐、博客、开源、故事、学生、反馈、定价、竞赛与日刊统一为 Study OS 桌面窗口体系；66/66 Vitest、`tsc --noEmit`、27 文件 ESLint 及 40 次 Playwright 巡检均通过（0 溢出 / `orbit` 隔离完好）。详见 [round26/README.md](./round26/README.md)。未 commit / push / 部署。

## v14 · Round 25：全站统一 Study OS 桌面应用壳（左侧竖栏 + 窗口顶栏 + 移动抽屉）

- **全站统一应用壳**（[StudyAppShell.tsx](../../../src/components/study-theme/StudyAppShell.tsx)、[StudyAppShell.module.css](../../../src/components/study-theme/StudyAppShell.module.css)、[study-nav-utils.ts](../../../src/components/study-theme/study-nav-utils.ts)、[Header.tsx](../../../src/components/Header.tsx)）：仅在 `study` 主题下由 `Header` SSR 直出桌面端悬浮左侧液态玻璃竖向导航栏（`248px` 展开 / `68px` 紧凑折叠，`localStorage` + prepaint 持久化）与顶部 macOS 窗口标题栏（面包屑、Spotlight `⌘K`、通知铃铛、语言、明暗、主题切换、账户）；平板与手机自动切换为左侧滑出液态玻璃抽屉（含焦点陷阱、Escape 回焦、滚动锁与 `spotlight:open` 交接）。菜单数据完全复用 `header-navigation.ts` 与 `workbench-data.ts` `EXTRA_GROUP`，零漂移。
- **冗余按钮审计与移除**：基线 `b361ba2e` 全仓未发现右下角字面「跳转到学习工作台」悬浮按钮；已移除首页左栏底部的独立 `.railCta` 胶囊（避免与核心入口/快捷入口/侧栏重复），保留 `/study` 真实路由入口与其它主题的 `BackToTop` / `LearningFocusMode` 能力。
- **内页统一与对比度收口**（[globals.css](../../../src/app/globals.css)、[Footer.tsx](../../../src/components/Footer.tsx)、[NotificationBell.module.css](../../../src/components/NotificationBell.module.css)）：消除博客与学习路径双侧栏重叠；内页页脚统一为圆角液态玻璃面板并隐藏星轨线与琥珀店灯；修复浅色根容器 `div.bg-black.text-white` 继承纯白字色导致的 `/pricing` 降级文案不可读及 `/newsletter`「退订」链接偏淡。
- **验收与报告**：见 [round25/README.md](./round25/README.md)、`round25/report.json` 与真库实测 `round25/db-auth/report.json`（公开页 52 次 + 临时 PG18/Redis 真实登录态 29 次巡检均 **0 溢出 / 0 双侧栏 / `orbit` 隔离通过**，并补修 `.t-on-glass`、`PriceManager` 浅色、音乐主按钮徽标选择器、后台移动菜单浅色与 `/blog/p/[id]` 面包屑）；未 commit / push / 部署。

## v13 · Round 24：全站残色与暗色首帧根治 + 液态玻璃与自定义体验升级

- **全站内页中性玻璃与对比度系统收口**（[globals.css](../../../src/app/globals.css)、[ProductShowcase.module.css](../../../src/components/ProductShowcase.module.css)、[cover.module.css](../../../src/components/product-covers/cover.module.css)、[MastersRoundDrawer.module.css](../../../src/components/masters/MastersRoundDrawer.module.css)）：
  1. **`/music` 与 `/music/[slug]`**：加 `music-page-scope` / `music-ambient-glow` 钩子，清除琥珀/紫径向光晕与明黄按钮，主 CTA 与激活筛选胶囊统一为浅色黑底白字 / 深色白底黑字 + 激活计数徽标，链接/圆点统一 Apple Blue。
  2. **`/story` 与 `/story/design`**：加 `story-page-scope` / `story-page-backdrop` / `story-ambient-orb` / `story-design-glow` 与 `MansionChart` 钩子；修复 `/zh/story` 浅色下黑底黑字不可读的严重回归，隐藏黑底渐变、紫橙光球与青色星图光晕，四象未启用卡片提对比度，羽毛与文字统一中性灰/墨色。
  3. **漏网工具类与 `prose-invert` 浅色化**：补齐全仓扫描出的 `text-white/15..45`（含 `/25`、`/38`）、`bg-white/[0.01..0.16]`、`bg-black/15..45`、`border-white/*`、`divide-white/*` 及 `hover:text-white/*`；新增非 `hover:`/`group-hover:` 前缀的透明彩字/彩底/彩边收敛规则；补齐 `.prose-invert` 浅色 CSS 变量，修复 `/docs/[slug]`、`/blog/p/[id]`、`/privacy` 等 Markdown 文档；统一 `GlowButton` / `bg-white.text-black` / `bg-blue-600` / `bg-violet-600` 主 CTA 为黑白高对比胶囊；加深浅色 `Footer` 链接至 `#515154`。
  4. **专项页面修复**：`/open-source` 绿色许可证徽标统一中性 + Apple Blue；`/masters` 英文副标与官网链接、`MastersRoundDrawer` 浅色抽屉全部提对比；`/products/xisland` 描述文字、公证提示、`下载 DMG` 主按钮（原深字叠蓝底）与 `使用说明 ↓`（`cover.module.css`）全面修复；`/competitions` `← 返回学习与机会` 链接、`/student` 琥珀提示盒、`/newsletter` `订阅` 按钮与 `/study/debate` 经典全场深色胶囊全部对齐中性玻璃；`/student` 标题处的系统 🎓 emoji 换成工作台自绘 `cap` 学位帽图标并用中性玻璃徽章包裹（浅色 Apple Blue / 深色 `#2997FF`）。
- **首页工作台液态玻璃、微交互与首屏构图**（[StudyWorkbenchHome.module.css](../../../src/components/study-theme/StudyWorkbenchHome.module.css)）：
  - 浅/深色卡片升级多层高光内边与垂直光泽渐变，消除暗色平板闷块；补齐完整 `html[data-study-prepaint='dark']` 首帧规则，根治深色用户刷新瞬间内卡闪白。
  - 增加 160ms `cubic-bezier(0.23, 1, 0.32, 1)` 明确属性过渡与 `:active scale(0.972)` 瞬时按压反馈（兼容 `prefers-reduced-motion`），自定义抽屉增加 `@starting-style` 进场过渡。
  - 桌面端 `.directory` 顶部留白加大，消除 1440×900 首屏底部 `FULL DIRECTORY` 半露裁切；平板/手机横向导航 `.railNav` 增加 iOS 风格渐隐边罩。
- **自定义面板与偏好能力真实可用**（[desktop-prefs.ts](../../../src/components/study-theme/desktop-prefs.ts)、[DesktopCustomizeSheet.tsx](../../../src/components/study-theme/DesktopCustomizeSheet.tsx)）：
  - **材质壁纸（`pearl` / `aurora` / `slate`）**：标签更新为「珍珠微光 / 冷雾银灰 / 钛灰石板」，严格中性色区分（含钛灰建筑点阵），切换即时可见。
  - **强调色（`blue` / `purple` / `green` / `orange` / `pink`）**：默认严格保持 Apple Blue `#0071E3` / `#2997FF`，功能强调色改读 `var(--sys-blue)`，用户主动切换时全局联动（主 CTA 维持黑白高对比）。
  - **紧凑密度（`compact`）**：修复旧 `min-height: 102px` 误伤 16 模块 Bento 紧凑行的问题，完整适配 Hero/Standard/Compact/Grid/List。
  - **「核心应用」Tab**：滚动清单改为铺满抽屉可用高度（无底部大片留白），可同时展示更多可拖拽条目。
- **验证与截图**：见 `round24/` 目录与 [site-audit.md](./site-audit.md) 的 Round 24 记录；Vitest 9 个文件 95 项全通过（含 `dark-theme` 8/8、`study-workbench-theme` 5/5），修改 TS/TSX ESLint 0 错误 0 警告；临时 3104 dev server 已关闭。

## v11 · Round 20：中央核心模块扩展为 16 个真实入口 + 3 种可自定义布局

- **16 个真实入口清单**（全部来自站点既有路由，零虚构，保留 v10 银白/石墨液态金属 + 单一 Apple Blue 配色）：
  - **Hero 主推（2）**：`study`（`/study` 学习工作台）、`daily`（`/daily` 每日一新，唯一保留 `<1%` `#FF6B35` 太阳核点）。
  - **Standard 标准（8）**：`algorithms`（`/study/algorithms`）、`listening`（`/study/ielts/listening`）、`products`（`/products`）、`masters`（`/masters`）、`blog`（`/blog`）、`docs`（`/docs`）、`courses`（`/study/courses` 课程与 GPA）、`pathfinder`（`/pathfinder` Pathfinder）。
  - **Compact 紧凑（6）**：`ielts`（`/study/ielts` 雅思写作对照）、`tem8`（`/study/tem8` 英语专八整卷）、`debate`（`/study/debate` 辩论双语文稿）、`vocabulary`（`/study/vocabulary` 生词本与复习）、`competitions`（`/competitions` 国家学科竞赛）、`phd`（`/phd` 博士申请）。
- **16 枚专属液态金属图标**：[artwork-icons.tsx](../../../src/components/study-theme/artwork-icons.tsx) 为新增 8 个入口逐一绘制独立 SVG（课表网格、双页对照作文、专八「8」印章试卷、双语辩论气泡、Aa 闪卡、Pathfinder 航点路径、金属锦旗、博士轨道帽）。
- **3 种可自定义核心模块布局（`coreLayout`）**：
  - `bento`（默认）：12 列无空洞排布（2×span6 Hero 横向大卡 + 8×span3 Standard 纵向瓷贴 + 6×span4 Compact 紧凑横条），1440×900 一屏完整容纳全部 16 个模块。
  - `grid`：4×4 等宽 Launchpad 网格。
  - `list`：2×8 高密度双列横向清单。
  - 自定义抽屉「核心应用」Tab 内置 3 张线框缩略选择卡与可滚动的 16 项显隐/拖拽/上下排序列表；旧版 `localStorage` 仅含 8 项 `coreOrder` 时自动保留原顺序并补全为 16 项。
- **Dock 约束**：底部悬浮 Dock 仅展示可见核心应用的前 8 个（顺序跟随 `coreOrder` 与显隐状态），避免 16 个图标撑爆 Dock。
- **新增截图**：`desktop-core-layouts.png`（3 种核心布局并排对照）、`desktop-module-gallery.png`（16 个模块与自绘图标总览）。

## 改了什么（Rounds 15–19）

- **Round 15（图标系统单色液态金属化）**：[artwork-icons.tsx](../../../src/components/study-theme/artwork-icons.tsx) 全部 8 个多图层 `CoreAppArtwork` 图标保留立体造型，重上色为**银白/石墨液态金属 + 单一 Apple Blue `#0071E3` 细节**（仅 `daily` 保留 1 枚 Grok Orange `#FF6B35` 光核）；[workbench-data.ts](../../../src/components/study-theme/workbench-data.ts) 与 [StudyWorkbenchHome.tsx](../../../src/components/study-theme/StudyWorkbenchHome.tsx) 的快捷/索引色标同步中性化。
- **Round 16（全局中性玻璃 CSS 覆写）**：[StudyWorkbenchHome.module.css](../../../src/components/study-theme/StudyWorkbenchHome.module.css) 移除全部四色环境光斑、彩虹瓷贴底色、绿→青渐变环与海军蓝暗底；进度环改为单一 `#0071E3` / `#2997FF` 弧线；交通灯改为中性银/石墨微珠；主按钮改为浅色黑底白字 / 深色白底黑字；同步更新 [globals.css](../../../src/app/globals.css) 与 [ThemeSwitcher.module.css](../../../src/components/theme/ThemeSwitcher.module.css)。
- **Round 17（全套截图 + 配色对照板）**：重拍 15 张最新主题截图，并生成浅/深并排 [desktop-palette-board.png](./desktop-palette-board.png)。
- **Round 18（彩色残留清零）**：审图发现暗色周末赤陶色与快捷入口 `data-tone` 彩色残留，提升选择器特异性彻底清零；重拍核验浅/深首屏、图标陈列图与深色手机端。
- **Round 19（暗色高特异性残留根治）**：针对 `.shell[data-study-scheme='dark']` 旧规则（特异性 `0,3,0`）压过 v10 末尾 `.shell` 通用覆写（`0,2,0`）的问题，在 CSS 末尾补齐同级/prepaint 高特异性中性石墨玻璃覆写，涵盖 `.backdropGlowA/B/C/D`、`.calendarCard`（原蓝角光）、`.statsCard`（原绿角光）、`.widgetCard`（原紫角光）、`.groupCard`（原海军蓝渐变 + 蓝角光）、`.mobileMenuPanel`（原海军蓝渐变）、`.calWeekdayPill`（原旧蓝 `#8cc5ff`）、`.quickRow` / `.shortcutTile` / `.linkTile` 以及 `.linkTile:hover strong` / `.footerLinks a:hover`。浅色模式不受影响，重拍全套深色截图并用 `getComputedStyle` 确认全部为 `#141416 → #0a0a0c` 纯中性石墨。

## 彩色残留说明

- 默认状态下，全站已无蓝紫粉绿彩雾背景、无彩虹图标底、无绿青渐变进度环、无红橙周末日期、无彩色胶囊标签。
- 仅保留三处规范内语义微色：① Apple Blue `#0071E3` / `#2997FF`（唯一功能强调色）；② Grok Orange `#FF6B35`（仅「每日一新」太阳微点，面积 <1%）；③ 极小系统绿同步圆点 `#34C759`。
- 自定义抽屉内仍保留用户主动切换用的 5 枚可选强调色果冻球（默认状态严格使用中性 + Apple Blue）。

## 开源与官方参考

- `https://developer.apple.com/design/human-interface-guidelines/color`（实测 HTTP `200`）
- `https://www.apple.com/`（实测 HTTP `200`）
- `https://developer.apple.com/design/human-interface-guidelines/app-icons` / `icons` / `sf-symbols` / `typography` / `icon-composer`（均实测 HTTP `200`）
- `https://github.com/rdev/liquid-glass-react`、`PallavAg/liquid-glass-web-react`、`PuruVJ/macos-web`、`ryokun6/ryos`、`fluid-design-io/vision-ui`、`moekoelueker/open-glass-ui`、`tuliopc23/LiqUIdify`、`JUNGHERZ/GlassKit`、`digitalby/glassmith`（均实测 HTTP `200`）
- 注：`https://grok.com/` 与 `https://x.ai/` 在当前 CLI 网络环境中 `curl -sIL` 返回 `000` 超时，但其公开黑白高对比视觉规范（近黑 `#050505` + `#FCFCFC` + 极微 `#FF6B35`）已按用户实测结论严格落地。

## 验证结果

- **8 个测试文件全部通过（57/57）**：`study-workbench-theme`、`theme-switcher`、`home-celestial`、`appearance`、`dark-theme`、`account/appearance`、`home-chrome-isolation`、`home-below-hero-particles`。
- **ESLint**：`artwork-icons.tsx`、`StudyWorkbenchHome.tsx`、`DesktopCustomizeSheet.tsx`、`desktop-prefs.ts`、`workbench-data.ts`、`icons.tsx`、`ThemeSwitcher.tsx`、`study-workbench-theme.test.tsx` **0 错误 / 0 警告**。
- **横向溢出实测（Playwright）**：`1440_LIGHT` / `1440_DARK` / `768_LIGHT` / `390_LIGHT` / `390_DARK` 均为 **0**。
- **约束保留**：`data-study-prepaint` 仍在 `layout.tsx` `<head>` 内（未动 `page.tsx` headers）、`dark-theme.test.ts` 8/8 通过、`moveVisibleItem` 与抽屉焦点陷阱完整保留；临时 dev server（3104）已关闭；已提交、推送并部署上线。

## 截图清单

| 文件 | 说明 |
|------|------|
| `desktop-core-layouts.png` | **v11 新增**：核心模块 3 种布局对照板（Bento / Grid / List） |
| `desktop-module-gallery.png` | **v11 新增**：中央主窗 16 模块与液态金属图标总览 |
| `desktop-palette-board.png` | 浅/深色并排 Apple + Grok 配色对照板 |
| `desktop-home.png` / `desktop-dark-home.png` | 浅色 / 深色单色桌面首屏（1440×900） |
| `desktop-icon-detail.png` | 8 个银白/石墨液态金属 + `#0071E3` 图标微距图 |
| `desktop-icon-gallery.png` / `desktop-icon-gallery-dark.png` | 浅 / 深全套自绘图标陈列图 |
| `desktop-glass-detail.png` | 首屏局部玻璃质感细节 |
| `desktop-workbench.png` / `desktop-dark-workbench.png` | 浅 / 深 Finder 风格全站目录 |
| `desktop-workbench-glass-detail.png` | 目录页玻璃质感微距图 |
| `desktop-customize.png` / `desktop-dark-customize.png` | 浅 / 深中性玻璃自定义抽屉 |
| `tablet-home.png` | 平板首屏（768×1024） |
| `mobile-home.png` / `mobile-dark-home.png` | 手机浅 / 深首屏（390×844） |
| `mobile-customize-light.png` / `mobile-customize.png` | 手机浅 / 深底部自定义弹窗（390×844） |
