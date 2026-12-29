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
