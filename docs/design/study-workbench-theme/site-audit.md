# Study 主题全站视觉与可访问性审计（v12 · Round 22 · 真实重定向标记）

- **巡检总数**：34 条（浅色 29 + 深色 5）
- **真实直达通过（HTTP 2xx/3xx、未跳转登录、零溢出、无旧海军蓝、零流星层）**：**29**
- **重定向至登录页 / 需鉴权（未计入已验收设计）**：**4**
- **异常 / 404**：**1**（/zh/register (404)）

| 模式 | 原始路由 | 最终地址 (finalUrl) | 是否重定向 | HTTP | 溢出 | body 背景 | body 前景 | 流星 | 截图 |
|---|---|---|---|---|---|---|---|---|---|
| light | `/zh/pricing` | `/zh/pricing` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/pricing-light.png |
| light | `/zh/blog` | `/zh/blog` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/blog-light.png |
| light | `/zh/products` | `/zh/products` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/products-light.png |
| light | `/zh/login` | `/zh/login` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/login-light.png |
| light | `/zh/docs` | `/zh/docs` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/docs-light.png |
| light | `/zh/daily` | `/zh/daily` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/daily-light.png |
| light | `/zh/competitions` | `/zh/competitions` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/competitions-light.png |
| light | `/zh/pathfinder` | `/zh/pathfinder` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/pathfinder-light.png |
| light | `/zh/open-source` | `/zh/open-source` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | site/open-source-light.png |
| light | `/zh/study` | `/zh/login?next=%2Fstudy` | YES（未验收） | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/study/algorithms` | `/zh/login?next=%2Fstudy%2Falgorithms` | YES（未验收） | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/study/courses` | `/zh/login?next=%2Fstudy%2Fcourses` | YES（未验收） | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/study/ielts` | `/zh/study/ielts` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/study/ielts/listening` | `/zh/study/ielts/listening` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/study/tem8` | `/zh/study/tem8` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/study/debate` | `/zh/study/debate` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/study/vocabulary` | `/zh/login?next=%2Fstudy%2Fvocabulary` | YES（未验收） | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/apps` | `/zh/apps` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/masters` | `/zh/masters` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/phd` | `/zh/phd` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/student` | `/zh/student` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/feedback` | `/zh/feedback` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/register` | `/zh/register` | NO | 404 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/story` | `/zh/story` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/support` | `/zh/support` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/contact` | `/zh/contact` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/privacy` | `/zh/privacy` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/terms` | `/zh/terms` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| light | `/zh/refund` | `/zh/refund` | NO | 200 | 0 | `rgb(245, 245, 247)` | `rgb(29, 29, 31)` | 0 | - |
| dark | `/zh/pricing` | `/zh/pricing` | NO | 200 | 0 | `rgb(5, 5, 5)` | `rgb(252, 252, 252)` | 0 | site/pricing-dark.png |
| dark | `/zh/blog` | `/zh/blog` | NO | 200 | 0 | `rgb(5, 5, 5)` | `rgb(252, 252, 252)` | 0 | site/blog-dark.png |
| dark | `/zh/products` | `/zh/products` | NO | 200 | 0 | `rgb(5, 5, 5)` | `rgb(252, 252, 252)` | 0 | site/products-dark.png |
| dark | `/zh/login` | `/zh/login` | NO | 200 | 0 | `rgb(5, 5, 5)` | `rgb(252, 252, 252)` | 0 | site/login-dark.png |
| dark | `/zh/docs` | `/zh/docs` | NO | 200 | 0 | `rgb(5, 5, 5)` | `rgb(252, 252, 252)` | 0 | site/docs-dark.png |


---

## v12 · Round 23 复查（在 Round 22 基础上由助手直接修复并重拍）

> 说明：Round 23 发现 Round 22 的截图早于其最后一次 globals.css 修改，且仍有几处残留，因此以下项目已重新修复并重拍覆盖 `site/` 下对应截图。

| 项目 | 修复前实测 | 修复后实测 |
|---|---|---|
| `/zh/pricing` 推荐徽标 | computed `rgb(29,29,31)` 叠在深→蓝渐变上，不可读 | `rgb(255,255,255)` on `rgb(29,29,31)` 纯色胶囊；深色为深字白底胶囊 |
| `/zh/pricing` 推荐卡副标题 | `oklab(... / 0.55)` 近白低对比 | `rgb(81,81,84)`；深色 `#9E9E9E` |
| `/zh/pricing` 底部引导行 | `.text-muted-foreground` 继承白色，白底白字 | 改为 `text-white/60`，浅色 `#6E6E73` |
| `/zh/pricing` 推荐卡 CTA | 黑→蓝渐变 + 深色字 | 纯色胶囊：浅色黑底白字 / 深色白底黑字 |
| `/zh/products` 背景 | 顶部薄荷绿光晕 + canvas 绿星粒 + teal 圆点/分隔线 | `.products-atlas-glow`/`.products-atlas-field` 隐藏；眉标、圆点、分隔线统一 Apple Blue / 发丝灰 |
| `/zh/blog`、手机 | 分区标签 inline 绿/粉残色；右侧一串玻璃珠 | 分区标签 Apple Blue / `#6E6E73`；时间轴收成 6px 灰点（选中蓝） |
| `/zh/blog/p/1` 404 | study 浅色下整页灰底、文字对比度 < 2.2 | 保留原生暗色镜面万花筒：`#050505` 黑底、`#FCFCFC` 标题、黑白胶囊按钮 |
| 手机端（390×844） | — | `/zh/pricing`、`/zh/products`、`/zh/blog`、`/zh/login`、`/zh/products/xisland` 横向溢出均为 0 |
| 英文站（1600×1000） | — | `/en/pricing`、`/en/products`、`/en/blog` 浅色视觉复核通过，横向溢出 0 |

**Round 23 自动化验证**：Vitest 11 个测试文件 108 项全部通过（study-workbench-theme、theme-switcher、header-navigation-render/interaction、home-celestial、home-chrome-isolation、home-below-hero-particles、appearance、dark-theme、pass-pricing、blog-timeline-anchor）；本轮修改 TSX 文件 ESLint 0 错误 0 警告；临时 dev server（3104）验收后已关闭；未 commit / push / 部署。

**仍未验证**：`/zh/study`、`/zh/study/algorithms`、`/zh/study/courses`、`/zh/study/vocabulary` 仍需合法登录态，未绕过鉴权，Round 22 的重定向标注继续有效；其余内页的 DOM 对比度启发式扫描对带背景图层的按钮/顶栏存在误报，已逐张目检关键页截图为准。

---

## v13 · Round 24 巡检与复测（`round24/` 目录）

- **首页多状态与响应式（Playwright）**：
  - `1440×900` 浅/深色、自定义抽屉「核心应用」Tab、「钛灰石板 + 星云紫 + 紧凑密度」、「冷雾银灰 + 宽屏主窗」、「深色钛灰石板」全部实拍确认生效，首帧 dark prepaint 无闪白。
  - `768×1024` 浅/深色与 `390×844` 浅/深色：**横向溢出 0、非规范彩斑 0**。
- **内页桌面端（1440×900，浅/深共 42 次访问）**：
  - **40/40 真实 200 页面**（`/zh/music`、`/zh/music/ep01-moonlight`、`/zh/story`、`/zh/story/design`、`/zh/open-source`、`/zh/apps`、`/zh/masters`、`/zh/phd`、`/zh/pathfinder`、`/zh/daily`、`/zh/docs`、`/zh/docs/start-here`、`/zh/products/xisland`、`/zh/competitions`、`/zh/student`、`/zh/feedback`、`/zh/newsletter`、`/zh/study/debate`、`/zh/blog`、`/zh/products`，均覆盖浅/深色）全部 **横向溢出 0**，除 `/zh/open-source` 两个 12px GitHub 语言圆点（C# / Swift）外**非规范色残留 0**。
  - 注：本地无 `.env.local`，`/zh/pricing` 返回 `404`（本地 `SHOW_PRICING` 关闭），未计为已验收页面。
- **内页手机 390×844 与平板 768×1024 回归**：
  - `/zh/music`、`/zh/story`、`/zh/open-source`、`/zh/masters`、`/zh/products/xisland`、`/zh/competitions`、`/zh/docs/start-here` 共 14 项实测全部 `HTTP 200`、**横向溢出 0**。
- **补充收口（学生页图标）**：`/zh/student` 页头替换为工作台自绘 `cap` 学位帽 SVG + 中性玻璃徽章；本地 1440×900 浅/深色实测徽章色分别为 `rgb(0, 113, 227)` / `rgb(41, 151, 255)`，横向溢出 0（截图 `/tmp/student-light-r24fix.png`、`/tmp/student-dark-r24fix.png`）。
- **未覆盖/受限说明**：需要登录态的 `/zh/account`、`/zh/study`、`/zh/study/algorithms`、`/zh/study/courses`、`/zh/study/vocabulary` 未绕过鉴权；`/zh/music` 封面图在无 R2 静态资源的本地环境不加载（仅影响本地占位，不改资产 URL 逻辑）；未 commit / push / 部署。

---

## v14 · Round 25 巡检与复测（`round25/` 目录）

- **全站统一应用壳实测（Playwright，`NEXT_PUBLIC_SHOW_PRICING=true`，端口 `3105`）**：
  - 共 **52 次访问**（桌面 1440×900 浅/深色、中/英文、平板 768×1024 浅色、手机 390×844 浅色 + `orbit` 主题隔离）。
  - **横向溢出 `0`**、**「跳转到学习工作台」命中 `0`**、**首页 `.railCta` 命中 `0`**、**双侧栏冲突命中 `0`**。
  - **非 study 隔离**：`orbit` 访问 `/zh/products` 返回 `sb=false topbar=false padL=0px`，原星象顶部横栏完整保持。
  - **交互复核**：侧栏折叠 `272px → 92px` 并经真实 `reload` 持久化；顶栏浅/深切换 `rgb(5, 5, 5)`；手机抽屉 `aria-modal="true"`、滚动锁与 Escape 回焦均通过。
  - **对比度补修**：`/zh/pricing` 降级提示与 `/zh/newsletter`「退订」链接浅色均实测修复至 `rgb(81, 81, 84)`。
- **未覆盖/环境限制**：无本地 `DATABASE_URL` 导致首轮 `/zh/study`、`/zh/account` 重定向至登录页、`/zh/admin` 返回 404、`/zh/blog` 空态及 `/zh/daily`/`/zh/phd`/`/zh/pricing` 降级态，详见后续真库补测。
- **Round 25.1 真库 + 真实登录态补测（`round25/db-auth/`）**：起隔离临时 PostgreSQL 18 与 Redis 并灌入合成测试数据、挂载 `R2_PUBLIC_BASE`，经真实 `/api/auth/login` 实测 **29 次访问**（管理员浅/深、普通账号权限隔离、手机 390）：**横向溢出 `0`**、`/api/announcements` 返回 **`200`**（无 `1 Issue` 浮标）、管理员访问 `/zh/admin` `200` / 普通账号 `404`、音乐首屏 R2 封面 `200 OK`、三档人民币价格卡与美元价格卡均正常渲染；并补修 5 处问题（`.t-on-glass`、`PriceManager.module.css`、音乐主按钮 `span:nth-of-type(2)`、`#admin-mobile-navigation` 浅色磨砂底、`/blog/p/[id]` 面包屑「文章」）。线上 `https://www.imagentx.top/zh` 与 `/zh/products` 核查均无右下角「跳转到学习工作台」悬浮按钮。临时 PG/Redis 已清理；详见 [round25/README.md](./round25/README.md)。未 commit / push / 部署。

---

## v15 · Round 26 巡检与复测（`round26/` 目录）

- **全站唯一左侧竖向导航栏 + 逐页桌面窗口重设计（Playwright，端口 `3107`，`NEXT_PUBLIC_SHOW_PRICING=true` + `R2_PUBLIC_BASE`）**：
  - **访问总数 `40` 次**（桌面 1440×900 浅/深、桌面 1280×800、平板 768×1024、手机 390×844 + `orbit` 隔离）：**横向溢出 `0`**、旧桌面顶栏命中 **`0`**、首页旧重复竖栏命中 **`0`**、桌面错误显示移动顶栏 **`0`**。
  - **浮层与持久化**：修复 Chromium `.sidebar` `backdrop-filter` 导致的右侧浮层合成穿透（下沉至 `::before`）；折叠态经真实 `reload` 持久化为 `{"ls":"1","attr":"collapsed","padL":"92px"}`。
  - **主题隔离**：`orbit` 访问 `/zh/products/xisland` 返回 `theme=orbit, hasSidebar=false, coverChromeVisible=false, bodyPadLeft=0px`。
  - **其他细节补修**：首页 `桌面索引` 2×2 横排胶囊、`站点概览` 无截断、`#pricing[role="status"]` 独立玻璃提示卡、移动抽屉语言按钮去下划线、`/docs` 在 `study` 下隐藏 `白虎 · 手册` 眉标替换为 `HELP CENTER · 帮助手册`。
- **验证**：Vitest 5 个核心文件 **66/66 通过**、`tsc --noEmit` 0 错误、27 文件 ESLint 0 错误 0 警告；临时 dev server（3107）已关闭，未 commit / push / 部署。详见 [round26/README.md](./round26/README.md)。
