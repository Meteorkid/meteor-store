# Meteor Store - Agent 配置

## 项目概述

- **项目名称**: Meteor Store
- **技术栈**: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4
- **数据**: 自建 PostgreSQL 18（与应用同机，只监听 127.0.0.1）+ Drizzle ORM；限流、CAPTCHA、Pathfinder 下架记录用同机 Redis（只监听 127.0.0.1）；错误监控用 Sentry
- **组成**: 三个子系统 —— 内容（博客/文档/开源展示）、商业（产品/支付/授权码）、身份（注册登录）

## 可用 Skills

### 设计相关 Skills

| Skill | 用途 | 状态 |
|-------|------|------|
| `ui-ux-pro` | UI/UX 设计与优化 | ✅ 可用 |
| `frontend-design` | 前端设计系统 | ✅ 可用 |
| `ui-ux-mastery` | UI/UX 精通最佳实践 | ✅ 可用 |
| `ui-ux-pro-max` | 高级 UI/UX 策略 | ✅ 可用 |
| `design-system` | 设计系统构建 | ✅ 可用 |
| `design-system-pro` | 高级设计系统 | ✅ 可用 |
| `ui-design-ux-enhanced` | 增强型 UI 设计 | ✅ 可用 |
| `ux-design` | UX 设计流程 | ✅ 可用 |
| `ux-optimizer` | UX 优化 | ✅ 可用 |
| `ui-review` | UI 审查 | ✅ 可用 |
| `ui-ux-architect` | UI/UX 架构师 | ✅ 可用 |

### 开发流程 Skills

| Skill | 用途 | 状态 |
|-------|------|------|
| `react-patterns` | React 最佳实践 | ✅ 可用 |
| `frontend-excellence` | 前端卓越实践 | ✅ 可用 |
| `performance-optimization` | 性能优化 | ✅ 可用 |

### GSD 项目管理 Skills

| Skill | 用途 | 状态 |
|-------|------|------|
| `gsd-new-project` | 新项目初始化 | ✅ 可用 |
| `gsd-plan-phase` | 阶段规划 | ✅ 可用 |
| `gsd-execute-phase` | 阶段执行 | ✅ 可用 |
| `gsd-surface` | 进度展示 | ✅ 可用 |

## 可用 MCP 服务器

### 全局 MCP（已启用）

| MCP | 用途 | 状态 |
|-----|------|------|
| `git` | Git 操作 | ✅ 已启用 |
| `filesystem` | 文件系统操作 | ✅ 已启用 |
| `memory` | 知识图谱 | ✅ 已启用 |
| `sequential-thinking` | 顺序思考 | ✅ 已启用 |
| `serena` | 代码智能 | ✅ 已启用 |

### 推荐项目级 MCP

| MCP | 用途 | 优先级 |
|-----|------|--------|
| `magic` | AI 设计生成 | ⭐⭐⭐ 高 |
| `chart` | 图表生成 | ⭐⭐ 中 |
| `awesome-design` | 设计资源 | ⭐⭐ 中 |

---

# 项目约定

> 以下是已经落地并有测试或 CI 兜住的约定。改动前先读这一节，别另起炉灶。

## 全站导航

- 五组二级导航的数据源为 `src/data/header-navigation.ts`；博客分区仍从 `blog-sections.ts` 推导，日刊从轻量 `src/lib/daily/channels.ts` 推导。别在 Header 里另写一套菜单数据。
- 一级名称在桌面和手机都用 `overview.href` 直接跳总览，旁边独立箭头只展开二级。桌面保留精细指针悬停、ArrowDown/Tab/Escape，Escape回到实际键盘触发的名称或箭头；手机使用可滚动折叠菜单，点击名称也须主动关闭并恢复滚动。名称、箭头和桌面面板保持同一分组直接子节点，分组失焦只能关闭当前展开组，不能吞掉新组链接的第一次点击。普通点击跳转后，静止指针不重新触发新页面菜单，真实移动后恢复悬停。
- 搜索按钮、`/` 与 Cmd/Ctrl+K 打开搜索统一广播 `spotlight:open`，让手机导航先释放滚动锁和焦点；不要直接从新入口打开第二个焦点陷阱。
- 日刊直达使用 `/daily?view=all#栏目`，只临时显示所有栏目，不写个人关注；“我关注的”移除 `view` 并保留日期。硕士日历仍是独立全年入口。
- 私有页登录跳转使用本地化 `redirect` 和 `buildLoginHref`，保留目的地及语言。回跳白名单在 `login-return.ts`，不得放开任意 URL。
- 学习路径游客/账号缓存分键并记录 owner；旧 v2 草稿只可显式导入。`/api/pathfinder/plan/saved` 返回 userId，PUT/DELETE核对 `X-Pathfinder-User`，所有响应 no-store；导入用原子仅新增，不能静默覆盖另一标签页保存的计划。
- 开发静态产物不使用 immutable 缓存：文件名可复用，否则浏览器刷新仍运行旧代码。生产内容哈希资源继续长期缓存。
- 每日 10:00 北京时间的巡检由 Codex 线程心跳负责（ID `meteor-store`），不是服务器 cron；正常静默。日刊、硕士同步、备份等服务器任务保持独立。

### 手机管理入口

- 管理员手机顶栏保留直接到`/admin`的“管理”按钮；手机菜单首项为管理入口，不能再埋到账户链接末尾。游客/普通用户不显示，服务端权限检查不变。
- 密码及MFA登录成功响应均包含实时计算的`isAdmin`和`emailVerified`，与`/api/auth/me`保持显示语义一致；不把管理员身份写入JWT。否则AuthProvider直接保存成功响应后，管理入口会消失到刷新为止。

### 国家学科竞赛规划表

- `/competitions` 是“学习与机会”下的公开规划页；数据结构唯一来源为 `src/data/national-competitions.ts`，筛选与月份窗口状态在 `src/lib/national-competitions.ts`。导航、搜索和 sitemap 都从这套入口进入。
- A 类清单以用户提供的广师大 2025 校表为准，共 57 项；B 类不是固定名单，只展示学校年度认定规则，不能为了填表虚构 B 类赛事。学校每年动态调整类别，页面上要保留当年通知链接。
- 赛事日期按年份独立保存，当前有 2025/2026 两个公开月历快照；来源只有月份时只能标“月份窗口”，不得补造成精确日或赛事起止承诺。公开日历匹配不到的 6 项显示“待公布”，每年新增时单独补数据，不覆盖旧年份。
- 新年度数据需通过 `national-competitions.test.ts`：57 项、唯一 ID、合法官网、月份格式、两个年份计数和待公布边界。页面筛选使用 URL 参数，服务端输出桌面表格与手机卡片，不依赖登录或数据库。

 ## 排版：全站字阶

定义在 `src/app/globals.css`。**尺寸、字重、行高、字距是成套定义的**，不要只改字号——
大字要负字距、小字要正字距，一个固定的 `letter-spacing` 在某个尺寸上一定是错的。

| 类名 | 字号 | 字重 | 行高 | 字距 | 用在哪 |
|------|------|------|------|------|--------|
| `t-display` | 36→80px | 700 | 1.02 | −0.035em | 页面主标题（产品页） |
| `t-title-1` | 30→48px | 700 | 1.12 | −0.025em | 章节标题、文章标题、头条 |
| `t-title-2` | 24→30px | 700 | 1.25 | −0.02em | 分区页标题、表单区块标题 |
| `t-title-3` | 18→22px | 600 | 1.35 | −0.015em | 列表条目标题 |
| `t-title-4` | 16px | 600 | 1.45 | −0.005em | 次级条目标题 |
| `t-body` | 17px | — | 1.75 | 0 | 正文 |
| `t-footnote` | 13px | — | 1.5 | +0.01em | 元信息、说明文字 |
| `t-eyebrow` | 11px | 600 | 1.4 | +0.24em | 眉标（大写字距拉开） |

改 clamp 斜率时**逐断点核对不要比改版前更小**（375 / 768 / 1024 / 1280）。
历史教训：`4vw` 的斜率曾让 768px 平板下所有章节标题缩小约 15%。

### 材质与颜色

- **斩杀线的性价比前沿**：二维和三维共用同一计算。同价先按指数降序，再剔除被支配点；双门槛和任务成本单位从数据口径入口说明。
- 斩杀线只精简可见标签，保留全部模型点。成本为 0 代表未公布，排除在前沿之外。
- **全站主题均为暗色，不跟随系统深浅色。** 可选经典紫夜、星云星海、黑洞视界和行星轨道；主题标识由
  `src/lib/appearance.ts` 统一维护，账号外观接口和首屏使用同一名单。不要加 `@media (prefers-color-scheme: light)`、
  也不要加 `dark:` 变体——整套设计（玻璃、光晕、流星、粒子、`text-white/60` 的对比度基线）
  都以暗底为前提，翻转背景会直接白底白字。四个地方共同保证：
  `globals.css` 的 `:root:root` 固定暗色 token 并声明 `color-scheme: dark`、
  **根布局** `app/layout.tsx` 的 `viewport` 导出 `colorScheme: 'dark'` + `themeColor`、
  `global-error.tsx` 自带 `style={{ colorScheme: 'dark' }}` 并单独 `import './globals.css'`
  （它会替换根布局，viewport 和样式表都拿不到），
  以及 `src/lib/__tests__/dark-theme.test.ts` 把上述约束钉在 CI 上。
  历史教训：`:root` 曾只放浅色值、暗色值藏在 `prefers-color-scheme: dark` 里，
  于是浅色系统的机器上 `--background` 是近白而周围 `bg-white/5`、`border-white/10` 不变，整站不可读
- **选择器是 `:root:root` 不是 `:root`，别顺手改回去**：`tokens.css`（自动生成）也用 `:root`
  定义同名浅色 token，同特异性下只靠 globals 写在 `@import` 后面取胜。重新生成 tokens、
  给它包一层 `@layer`、或在上面再加一条 `@import` 都会让那个假设失效，代价是全站白底。
  多写一次 `:root` 把特异性抬到 (0,2,0)，覆盖关系就与源码顺序无关
- **`viewport` 必须挂在根布局**：Next 沿整条 segment 链收集 viewport，挂根上覆盖所有路由。
  挂在 `[locale]/layout.tsx` 的话，将来在它之外新增顶层段（根级 not-found、新顶层路由）
  会静默丢掉 `color-scheme` / `theme-color` 两个 meta
- **语义 token 要成套改，别只改 background/foreground**：`--secondary` / `--secondary-foreground`
  曾被漏在浅色档，于是骨架屏（`PageSkeleton` 15 处）、Footer 社交图标在黑底上是近白方块。
  加新 token 时 `:root:root` 和 `@theme inline` 两处都要写——真实构建实测过，
  只写前者 Tailwind 不生成对应工具类（产物里 0 处）。注意 dev server 的 Turbopack
  会缓存旧 CSS，验证这类改动必须跑 `pnpm build` 看产物，别信 dev 里看到的
- **`text-muted-foreground` / `bg-muted` 是有意留着不生效的**：65 处使用、构建产物 0 处生效。
  `:root:root` 和 `@theme inline` 两处都没有 muted，类名空转，这些说明文字继承正文的纯白、
  和标题同色。**这是看过前后对比后定的，不是待修的 bug**——别"顺手补上"token 和映射，
  那会一次性把全站 65 处说明文字变灰
- **Open Props（`tokens.css`）带 3 条 `prefers-color-scheme: dark`**：1 条切 `--shadow-color`
  / `--shadow-strength` / `--inner-shadow-highlight`，已被 `:root:root` 盖住（`:where(html)`
  特异性为 0）；另 2 条重定义 `@keyframes fade-in-bloom` / `fade-out-bloom`——
  **keyframes 覆盖不了**，同名规则里媒体查询命中的那条直接生效。目前全站没用这两个动画所以无害，
  要用之前先确认。升级 Open Props 后变量和 keyframes 都要复查
- **`tokens.css` 的 `.dark, [data-theme="dark"]` 块是死代码**：源码顺序在前、特异性低于
  `:root:root`，给 `<html>` 加 `data-theme` 属性也不会生效。该文件头写着「自动生成，请勿手动编辑」，
  所以留着不动——但别被它误导，主题开关不在那里，也不要试图通过它做切换
- 液态玻璃用 `.glass`（chrome）/ `.glass-card`（可交互卡片）/ `.glass-lg`（浮层）
- 产品目录的 `ProductCard` 链接须保持块级并填满定位容器，避免玻璃边框在卡片首尾露出碎片。弹幕主题下，产品索引和卡片的点击层要高于弹幕、低于发射器及导航。
- **正文区域不上玻璃**：长文放半透明材质上会牺牲可读性，材质是给 chrome 用的
- 玻璃背后要有可折射的内容（光晕/渐变），纯黑底上 `backdrop-filter` 读不出来
- **`-webkit-backdrop-filter` 必须写在 `backdrop-filter` 之前**。Lightning CSS 去重时保留最后一条，顺序反了会把标准属性删掉，Firefox 全站玻璃失效
- 承载信息的文字对比度 ≥ `white/60`（7.37:1）；只有 `aria-hidden` 的分隔符可以更淡
- 悬浮效果包在 `@media (hover: hover) and (pointer: fine)` 里
- `prefers-reduced-motion` 下要同时关掉 transition **和** transform，只关前者等于把滑动变成瞬移

## 博客分区

分区配置的唯一数据源是 `src/data/blog-sections.ts`。**加/改分区只动这一个文件**，
类型、路由、导航、sitemap、RSS、搜索索引全部从它推导。

```ts
{ id, slug, label, description, channelId, rgb, allowProposals }
```

- `rgb` 是 RGB 三通道字符串，注入 CSS 变量 `--blog-accent` 驱动光晕/渐变/扫描线
- **变量名不要用 `--accent`**：那个已被设计系统 token 占用（见 `:root` 与 `@theme inline`），
  复用会让 `bg-accent` 之类的工具类静默失效
- 结构是两层：频道（`blogChannels`）→ 分区。分区页路由是 `/blog/section/{slug}`

### RSS 与 SEO

- 两个 RSS feed：全站 `/blog/feed.xml`、分区 `/blog/section/{slug}/feed.xml`，均 `force-static`，审核通过时由 `revalidatePath` 刷新
- RSS 入口已全站覆盖：Footer 链接、博客列表页/分区页的 `◉ RSS` 按钮、文章页/投稿页 `<head>` 里的 `<link rel="alternate" type="application/rss+xml">`（供阅读器自动发现，指向所属分区 feed）
- 文章页和投稿页注入 `BlogPosting` JSON-LD 结构化数据（`<script type="application/ld+json">`），含标题/日期/作者/分区/关键词
- 站点域名硬编码为 `https://imagentx.top`（JSON-LD 的 `url` 和 `mainEntityOfPage`），换域名时全局搜替换

## 内容流程

文章现在都走数据库 `posts` 表一条来源。

**读的时候只从 `src/data/blog-feed.ts` 取，不要直接 import `blogPosts`。**
直接 import 不会报错，只会静默漏掉全部读者投稿——列表少几篇、标签计数偏低，
而且没有任何测试会红。合并层是 async 的（要读数据库），所以消费它的
服务端组件和 route handler 都得是 async。

| 要什么 | 用哪个 |
|--------|--------|
| 全部公开文章 | `getFeedPosts()` |
| 某分区的文章 | `getFeedPostsBySection(id)` |
| 各分区篇数 | `getSectionCounts()` |
| 标签索引（热度降序） | `getFeedTags()` |
| 某标签下的文章 | `getFeedPostsByTag(input)` |

- 文章地址由 `href` 字段决定，**别自己拼 `/blog/${slug}`**：投稿是 `/blog/p/{id}`
- 数据库读失败时降级为只有文件文章，不抛错。投稿看不见 < 整个博客 500。
  **注意这条降级现在等于博客空白**——`content/blog` 已迁空，文件文章一篇都没有了
- 传给客户端组件前过一次 `toFeedSummary()`，字段白名单挡住以后新增的服务端字段

### `FeedPost` 不带正文，别加回去

`getFeedPosts()` 这条链路上（列表、分区页、标签页、两个 RSS、sitemap、搜索索引、
相关阅读）**没有一个消费者读正文**。正文唯一的去处是文章详情页，它走
`getPostById()` 单篇查询。

- **`getPublishedUserPosts` / `getPublishedUserPostsByIds` 用 `postFeedColumns`，
  里面没有 `content`。** 阅读时长由 SQL 算（`readingTimeSql`，见 `src/lib/posts.ts`），
  公式与 `src/data/blog.ts` 的 `estimateReadingTime` 同口径
- 历史教训：这两个查询原本用 `postColumns`（含 `content`），于是**每次列表页、
  分区页、标签页、RSS、sitemap 渲染，都把全站 Markdown 从 Neon 搬一遍再扔掉**，
  只为算一个阅读时长。`cache()` 只在单次请求内去重，跨请求无效，爬虫遍历分区页和
  标签页会成倍放大。结果是 Neon 出网额度被打满、所有投稿查询 402，
  而降级路径把它伪装成「只展示文件文章」——文件文章早已为空，博客直接空白
- `readingTimeSql` 里的列名**写死成 `"posts"."content"`**，不要改成 `${posts.content}`：
  drizzle 会把 SELECT 列表里 `sql` 片段中的 Column 改写成裸列名，join 查询下
  那要靠「另一张表恰好没有同名列」才不出错（同类教训见 `admin-users-sql.test.ts`）
- 两条测试钉住这件事：`posts-feed-sql.test.ts` 对着 `.toSQL()` 断言正文没被选成返回列、
  且引用带表限定名；同文件里另一组用 JS 复刻 SQL 语义与 `estimateReadingTime` 交叉验证。
  **单测环境没有真 Postgres**，所以改公式后要另找一个 PG 实例抽样核对
  （本地 `initdb` 起一个临时库即可，别拿生产库试）

### 站主的文章

站主文件文章已整体迁入 `posts` 表（`scripts/migrate-file-posts.mjs`），
`content/blog/` 现为空，原文保留在 `content/blog-archive/{locale}/` 仅作备份。
新文章与读者投稿共用 `src/lib/posts.ts` 同一条管线（draft → pending → published，先审后发）。

旧 frontmatter 是历史归档格式，仅供参考：

```markdown
---
title: 标题
excerpt: 一句话摘要
date: 2026-07-30          # 必须 YYYY-MM-DD
section: literature        # 必须是已定义的分区 id
tags: [随笔]
draft: true                # 草稿只在开发环境可见
---
正文……
```

归档时代的行为，新文章不再适用：
- slug 取自文件名；frontmatter 走 zod 校验，**不合法直接抛错让构建失败**——宁可 CI 红，也不要静默上线一篇分区写错的文章
- `readingTime` 自动算（中文 400 字/分 + 英文 200 词/分），不要手填
- `draft: true` 可以安心提交进 git，生产构建会当它不存在
- 发布 = 一次部署。这是选文件而非数据库的代价，换来的是版本历史、可 diff、可离线写、不绑厂商

### 读者投稿

状态机 `draft → pending → published / rejected`，先审后发，`pending` 不公开可见。
服务层在 `src/lib/posts.ts`，页面是 `/blog/submit`、`/blog/my-posts`、`/admin/review`、`/blog/p/{id}`。

- **审核用条件更新**（`where(id AND status='pending')`），不要改成先查后写：
  两个管理员同时点会重复处理，命中不到就返回 409
- 标签存关联表 `post_tags` 而不是 JSON 列。标签会涨到成百上千，
  算热度要一次 `GROUP BY`；存 JSON 就得把全部文章拉进内存
- 投稿的 Markdown 走的是和正式文章**完全相同**的渲染管线，原生 HTML 被丢弃
- 通过审核后要 `revalidatePath` 的不止 `/blog`：还有分区页、`/blog/tags`、
  两个 RSS 和 `/sitemap.xml`。标签页用 `revalidatePath('/blog/tag/[tag]', 'page')`
  整条路由一起失效——规范地址的大小写来自索引，未必等于投稿里的写法，逐个失效会漏

### 收藏

登录用户可以收藏任何文章（站主文件文章 + 读者投稿都覆盖）。
服务层在 [src/lib/favorites.ts](file:///Users/meteor/github/meteor-store/src/lib/favorites.ts)，
API 是 `GET/POST /api/blog/favorites`，页面 `/blog/favorites`，UI 入口在 `PostStats` 心形按钮。

- `post_favorites` 表复合主键 `(targetId, userId)` 天然防重复收藏。
  **`targetId` 复用 views/likes 的约定**：文件文章用 slug，数据库投稿用 `post.id`，
  两个空间不会撞——投稿是 base64url 短 id，文件 slug 是 kebab-case
- `toggleFavorite` 内部先 SELECT 再 INSERT/DELETE：这套写法当初是为绕开 Neon HTTP 不支持事务，
  迁到自建 PG 后事务可用了，但**不要重写**——它本身就是更稳的做法，改动没有收益。
  复合主键兜底并发（两人同时收藏同一篇，最坏情况是其中一人收到唯一约束错误，
  调用方应捕获并重试一次读取状态）
- **列表页收藏数走批量查询** `getFavoriteCounts(targetIds[])`：N 篇文章一次 `GROUP BY`，
  不要改成每条都打一次数据库。`BlogList` 服务端取好后以 `Record<string, number>`
  传入客户端组件（**Map 不能跨 RSC 边界**，必须 `Object.fromEntries`）
- **「我的收藏」页**用 `getUserFavoritePosts(userId, locale)`：拿到 targetId 后两边来源都筛一遍，
  按收藏时间倒序。已下架/删除的文章自然筛不到（收藏记录保留，但不显示）——
  作者重新发布或改 slug 后无法自动恢复，这是可接受的代价
- 收藏切换接口限流 30 次/分钟/用户+IP，与点赞一致；未登录返回 401
- 切换收藏状态**不需要 revalidatePath**：收藏数和状态都由 `PostStats` 客户端组件
  挂载时 fetch，列表页收藏数也是动态渲染。和点赞一样是「读时不缓存，写时不失效」

### UGC 举报

覆盖评论与读者投稿两种 UGC 内容。站主自己的文件文章不走举报——有问题直接 GitHub PR。
服务层在 [src/lib/reports.ts](file:///Users/meteor/github/meteor-store/src/lib/reports.ts)，
用户提交 API `POST /api/reports`，管理员审核 API `GET/PATCH /api/admin/reports`，
审核页 `/admin/reports`，UI 入口在每条评论旁和投稿详情页头部。

- `reports` 表字段：`targetType`（comment|post）、`targetId`、`reporterId`、
  `reason`（spam|abuse|nsfw|illegal|other）、`detail`、`status`（pending|resolved|dismissed）、
  `resolverId`、`resolvedAt`。**无外键**——与全站其它表保持一致，
  注销用户/下架文章后举报记录保留作留痕
- **不做"同一用户对同一目标只能举报一次"约束**：用户可能因新增违规内容再次举报。
  队列由管理员侧按 `(targetType, targetId)` 聚合查看，重复举报不挤压队列
- **目标存在性校验**：评论必须存在（任意状态可举报，pending 的评论管理员可能还没看到问题）；
  投稿必须存在且只在 `published` 状态可举报（pending 投稿管理员本来就正在审，无需举报）
- **`resolveReport` 用条件更新**（`where(id AND status='pending')`）：避免两个管理员同时处理同一举报
- **举报提交只改举报记录状态，不会自动删除/驳回被举报内容**——
  删除评论走 `/api/admin/comments`、驳回投稿走 `/api/admin/posts`。
  让管理员显式做这两个动作，避免"举报即删"被人当武器
- 提交举报接口限流 5 次/分钟/用户+IP（比点赞/收藏 30 次更严），
  举报不是高频操作且队列是人工处理，被刷会让管理员看不过来；未登录返回 401
- 管理员审核页用 `listReports(status?)` 查询，**批量取被举报内容预览**：
  两种 targetType 分别用 `inArray` 一次拉，避免每条都打数据库
- 管理员首页 `pendingReports` 计数纳入 `getAdminStats`，与 pendingPosts/pendingComments 并列

### PostStats 聚合接口

文章页的统计组件 `PostStats` 挂载时一次性拉取 views/likes/comments/favorites 计数
和当前用户的 liked/favorited 状态，**用聚合接口 `POST /api/post-stats`** 替代原本的
4 个独立 fetch（views/likes/comments/favorites 各一个），减少请求数和 RTT。

- 接口在 [src/app/api/post-stats/route.ts](file:///Users/meteor/github/meteor-store/src/app/api/post-stats/route.ts)，
  每次请求会 `recordView` 记一次浏览（合并了原来的 `POST /api/views`）；
  view/like/comment/favorite 四项计数与 liked/favorited 两项状态压成**单条 SQL 子查询**——
  当初 Neon HTTP 下每个 count 都是一次网络往返，压成一条直接减少 RTT 与数据库连接；
  迁到同机 PG 后延迟已微不足道，但这个写法仍然更省，保留
- **按 IP 限流 60 次/分钟**：POST 会写 `page_views`，不是纯读接口
- 评论数只统计 `status='approved'`（与 `/api/comments` GET 的过滤一致）
- 点赞/收藏状态查询当前用户命中：未登录时两个状态子查询直接以 SQL `0` 占位，不额外发查询

### 作者落款（个性签名）

文章末尾落款只有一种：`/blog/p/[id]` 渲染作者落款区块（头像 + 昵称 + bio），
站主文章迁库后同样走这条路径。`PostSignature`（`src/components/PostSignature.tsx`）
已随 `/blog/[slug]` 死路由成为死代码（文件文章为空时该路由必然 notFound，历史 slug
由 next.config.ts 301 到 `/blog/p/{id}`），可移除（含 `messages/*.json` 的 PostSignature 命名空间）。

bio 来自 `users.bio` 字段，用户在 `/account` 页面设置（label 显示为「个性签名」）。
`posts.ts` 的 `postColumns` 已 JOIN `users.bio` 和 `users.avatarUrl`，`UserPost` 类型带
`authorBio` / `authorAvatarUrl`。

**bio 字段就是个性签名**，不是单独的字段。200 字上限，profile 接口已支持更新。
改 bio 不需要 revalidate——投稿详情页是动态渲染的。

### 管理员

`ADMIN_EMAILS` 环境变量，逗号分隔。**故意不放数据库字段**：加一个 `isAdmin` 列
等于让任何能写 `users` 的路径都成为提权面。未配置时任何人都不是管理员。

- `/api/auth/me` 附带的 `isAdmin` **只决定显不显示入口**，每次请求现算不进 JWT
  （进了 token，撤销管理员就得等它过期）。真正的鉴权在页面和写接口里各有一道
- 后台对非管理员返回 **404 而非 403**，且 `generateMetadata` 也要跟着权限走——
  写成静态 `metadata` 的话，标题栏会写着「待审核」，等于告诉他这里有个后台
- **管理员越权编辑投稿**：`/admin/posts` 表里每条投稿旁有「编辑」链接，
  跳到 `/blog/submit?id={postId}&admin=1`。该页用 `isAdminSession(session)` 校验后，
  调 `updatePost({ ..., asAdmin: true })`。`asAdmin` 让 `where` 只用 `id` 不带 `authorId`，
  并允许编辑 `pending` 状态（审核中需要修正的情况）。
  API 层 `src/app/api/posts/[id]/route.ts` 必须先验 `isAdminSession` 再传 `asAdmin`，
  **绝不能让前端直接传 `asAdmin: true`**
- 站主文件文章的「编辑」链接指向归档文件，格式是 GitHub 仓库 `content/blog/{locale}/{slug}.md` 的 web 编辑器
  （仓库 owner 是 `Meteorkid`，不是 `meteor-store`——这是历史命名，别改）
- 管理员直发模式 `adminPublish`：投稿由管理员创建时跳过审核直接发布；已发布文章编辑后
  保持 `published` 不下架。仅 `asAdmin` 路径下生效，普通作者走 `submit` 流程

### 后台概述卡片

- 概述的13张统计卡片都是整卡链接，带明确操作提示，0条也不能禁用入口。手机两列，保持本地化路由和键盘焦点样式。审核进入审核队列，Pass统计进入订单与授权，历史兑换进入账号记录；不能把数字重新做成无操作的div。

### 后台手机列表与编辑

- 手机列表使用 `AdminMobile.module.css` 的字段卡片样式，保留桌面表格和语义角色；操作触控区至少44px，表单字体16px，长邮箱/授权码可换行。
- 后台编辑打开时定位到表单，保存反馈放在操作区，返回时定位列表。`useAdminEditorFocus`只响应打开/关闭或记录身份变化，不能每次输入都抢焦点。
- 日刊未保存修改用页内确认，取消保留输入；保存成功重置修改基线。申请编辑沿用已有并发保护。
- 管理员文章编辑完成回到`/admin/posts`，普通作者仍回自己的文章；后台上下文由服务端确认，不代替API鉴权。
- 服务端与客户端共同显示的后台时间用`admin-date.ts`指定语言及北京时间，避免非空列表的水合不一致。

### 后台的外壳与鉴权

**页面骨架只有一份：`src/app/[locale]/admin/layout.tsx`。** 它渲染 Header、侧边导航、
Footer 和内容列；后台页面**只写自己的正文**，不要再各自套
`<div className="min-h-screen">` + `<Header />` + `<main>`——套了就是两个 Header。
（历史状态：13 个页面各抄一份骨架，其中 `/admin/review` 和 `/admin/invite-codes`
两个页面从头到尾没渲染导航，进去就是死路，只能靠手输网址跳出来。）

- **鉴权有两层，两层都要留着**。布局那道是**兜底**：新增后台页忘了写检查也进不去。
  页面里那道不能省——取数在渲染前发生，且 `generateMetadata` 也要跟着权限走。
  `src/lib/__tests__/admin-authz.test.ts` 把两层都钉住，还逐个 handler 检查
  `/api/admin/**`：**整个文件里别处有 `isAdminSession` 不算数**，新加的那个 handler
  自己没调就是个洞
- **导航是竖排侧栏**（`AdminNav.tsx`），按职能分六组，待办数走徽标。别改回横排：
  13 个条目横排要么换行把正文顶下去、要么横向滚动把后面几项藏起来，
  两种都让「这个后台有哪些能力」不可见。窄屏折叠成一个按钮，展开后仍是竖排
- **`AdminNav.tsx` 里 `href: '/admin/xxx'` 的字面量写法别动**：`admin-entry.test.ts`
  正则扫这个文件的源码，保证每个 `/admin/*` 目录都在导航里、且不指向已删除的页面。
  改成变量拼接或常量表，那条约束会静默失效（连注释里都不能出现这个形状的假路径，
  测试分不出注释和代码）。历史 `/admin/invite-codes` 是明确隐藏的兼容页，由测试单独列例外。
- 侧栏徽标走 `getAdminBadgeCounts()`——四张表的 count 压成**单条** SQL 子查询，
  因为它挂在布局上、每次进后台都要跑。查询失败返回全 0，不让徽标把整个后台带崩。
  布局在同段路由内跳转时不会重跑，所以徽标是「进后台那一刻」的快照，不是实时值

### 账号管理

`/admin/users`，服务层 [src/lib/admin-users.ts](file:///Users/meteor/github/meteor-store/src/lib/admin-users.ts)，
接口 `GET/PATCH /api/admin/users`。

- **会员状态不重算一套规则**：直接复用 entitlements 的 `accumulatePass`（已 export）。
  后台显示的到期时间必须和用户在 `/apps`、`/account` 看到的逐字一致，否则
  「后台说还有 3 天、用户说已经打不开了」这种问题永远查不清。
  授权码撤销的门控（已交付订单要求 license `active`、邀请码要求 `active`）也照抄——
  退款后后台不该还把人显示成会员
- **别改成逐个用户调 `getUserEntitlementSummary`**：那是每人两次往返，N 个用户就是 2N 次查询。
  `computePassMap()` 一次把这批人的 Pass 授权全捞回来，在内存里按人累加
- **会员筛选先取候选集再分页，不是先分页再筛**：Pass 是否有效要靠档位叠加才算得准，
  SQL 里算不出。所以用 EXISTS 把「持有过 Pass 的人」捞成候选集（就是付费用户，量本来就小），
  在内存里算准之后再分页。反过来做的话每页会少几条而总数还按 SQL 的算，页码直接对不上
- **`ADMIN_EMAILS` 的落地情况摆在页面顶部**（`getAdminRoster()`）：配了邮箱不等于真能进后台，
  `isAdminSession` 还要求账号存在且邮箱已验证。让「明明配了却进不去」一眼可见，
  而不是等人来报障
- 三个管理动作都写审计日志：**强制下线**（递增 `token_version`，会话 / PAT /
  「记住此设备」三者同时失效）、**解除两步验证**（此前只能直接改库）、**改写邮箱验证状态**
- **两条自我保护的红线**，改接口时别拆掉：
  ① 不能在这里解除**自己**的两步验证——`/admin/mfa` 的关闭流程要求出示有效 TOTP 码或恢复码，
  这条接口只认管理员身份，放开等于给「拿到一个活着的管理员会话」的人开一条免验证关 MFA 的近路；
  ② 不能取消**管理员账号**的邮箱验证——`isAdminSession` 要求 `emailVerified`，
  取消等于把人锁在门外，而恢复只能改库
- **没有删除账号的入口**，也别顺手加：`account-deletion.ts` 是给用户自助注销用的，
  管理员误点没有撤销手段
- **相关子查询引用外层表，必须手写限定名 `"users"."id"`，不能写 `${users.id}`**。
  drizzle 在单表查询里会把 **SELECT 列表**内 `sql` 片段中的 Column 改写成裸列名
  （`"id"`），而子查询的每张表都有自己的 `id`——Postgres 按内层优先解析，于是
  `p.author_id = "id"` 实际是 `p.author_id = p.id`（恒为 0）、
  `o.email = "email"` 实际是 `o.email = o.email`（恒真，把「这个人的订单」变成
  「全站订单」）。**语句合法、tsc 通过、测试全绿，只有数字是假的。**
  更阴的是同样的写法放进 **WHERE 反而是对的**（drizzle 只改写 SELECT 列表，
  见 `hasPassGrantSql`），一对一错全看位置，肉眼审查分不出来。
  `src/lib/__tests__/admin-users-sql.test.ts` 对着 `.toSQL()` 的真实输出断言，
  改这段之后必须让它仍然绿——**别只看 tsc**
- **「活跃令牌」不能只看 `slot is not null`**：槽位是下次创建 PAT 时才惰性回收的，
  刚被强制下线的账号令牌全失效而 slot 仍在。要同时判 `revoked_at` / `expires_at` /
  `token_version`（`expires_at` 是 ISO 文本列，比较前 `::timestamptz`，
  别和 `now()::text` 比字符串）
- **会员筛选的候选集有硬上限 `PASS_CANDIDATE_LIMIT`**：它整批进 `inArray`，
  而 Postgres 参数上限 65535、每人占 2 个位。超限时截断并 `console.warn`，
  不留一个「某天静默失败」的坑
- **管理员的会员状态要单独显示**：`getUserEntitlements` 对 `ADMIN_EMAILS` 里的账号
  **直接返回全部产品且不查询商业记录**；`getUserEntitlementSummary` 另外计算真实 Pass 摘要，
  不把管理员放行伪装成购买。后台把「管理员」作为主状态显示，真实 Pass 记录降为副行——
  否则一个 Pass 过期的管理员在后台写着「会员已过期」，而他在 `/apps` 看到的是全部可用。
- **解除两步验证会连带递增 `token_version`**（作废全部会话 / PAT /「记住此设备」）。
  这不是顺手加的：信任设备令牌的作用恰恰是**跳过第二因子**，而管理员按这个按钮的
  典型场景就是「用户把手机弄丢了」——那台手机上很可能正躺着一张 30 天免检票。
  只清 TOTP 不动版本号等于换了锁却留着后门钥匙。确认文案里必须写明会踢掉所有设备
- 私有响应一律 `Cache-Control: no-store`（`privateJson()`）：这个接口返回邮箱、
  消费额和**授权码明文**，而线上是 nginx 反代，反代层对 `/api/*` 做统一缓存很常见
- PATCH 走 `assertMatchingOrigin`：解除他人两步验证的敏感度不低于 `/api/admin/mfa`，
  那边有这道纵深防御，这里也要有
- **不能对自己「强制下线」**：session 当场失效，页面刷新拿到 `forbidden()` 的 404，
  只弹一句「Not found」，管理员根本不知道是自己把自己踢了。要下线自己走正常登出
- `AdminUserSummary` **只放页面真正渲染的字段**：它整份跨 RSC 边界序列化进页面，
  多带一个就是多泄漏一份。`studentEmail` / `avatarUrl` 是 PII，没展示需求就别装进来
- 后台页面用 `getAdminPageSession()`（`admin-session.ts`，React `cache()` 包过）
  而不是 `getSession()`：一个后台页要过 `generateMetadata` + 布局兜底 + 页面自己
  三道同样的检查，每道都是一次 JWT 验签加一次主键查询。
  **没有把 `getSession` 本身包起来**——它还被一堆 route handler 调用，
  其中有「改完 `token_version` 再读一次」这类路径，缓存住会读到旧值


### 邀请码（历史兼容）

新发授权统一为一个月、一年、永久软件激活码，通过购买或账号管理中的定向赠送获取，直接在软件设置中激活。旧 INV 邀请码仅保留历史兑换与管理，不再新建。
服务层在 `src/lib/invite.ts`，管理后台 `/admin/invite-codes`，兑换页 `/redeem`。

- 邀请码格式 `INV-XXXX-XXXX-XXXX`，和 license key 用同一个字符集
- `invite_codes` 表记录码的元信息（产品、套餐、可用次数、过期时间、备注）
- `invite_redemptions` 表记录谁兑换了哪个码、拿到哪个 key
- **兑换用条件更新**（`WHERE id AND status='active' AND used_count < max_uses`），原子操作防竞态
- 兑换生成 license key 时，`orderId` 写 `INV-{redemptionId}` 以与购买订单区分
- 需要登录才能兑换；管理后台同样走 404-非-403 模式
- 桌面/移动菜单、账户快捷入口与定价区统一指向 `/account#software-licenses`，不再显示旧兑换入口。
- 后台导航隐藏 `/admin/invite-codes`；旧页直达只可查看/撤销历史码，新建 POST 返回 410，保留鉴权、Origin 与限流。新赠送从 `/admin/users` 或 `/admin/commerce` 操作。
- **`/redeem` 和既有兑换 API 别删**：历史链接与已发有效码继续使用原次数/期限；页面标明历史兼容并 noindex。旧帮助文章保留直链，从列表、推荐、搜索与 sitemap 隐藏。
- 数据与 `monthly/annual/lifetime` ID、原套餐名称的兼容解析保持不变；新界面只显示一个月、一年、永久。

## 产品线：一条主线 + 一个实验室

12 款产品曾并排摆在首页按分类筛选，结果是没有任何两款共享同一个用户（爬虫开发者、
医学生、火影迷、AI 代理用户……），访客第一眼看不出这个站在卖什么。现在收缩成三条 track，
唯一数据源是 [src/data/product-tracks.ts](file:///Users/meteor/github/meteor-store/src/data/product-tracks.ts)：

| track | 成员 | 定位 |
|-------|------|------|
| `flagship` | xisland, xnook | 主线付费主体，站点唯一认真卖的东西 |
| `funnel` | statux, claude-phone-control, cursor-source-analyzer | 同一条线上的免费入口，作用是引流不是收钱 |
| `lab` | omnicrawl, skeleton-anatomy, tollow, chakra-visualizer, webgl-fluid-sim, ex-memory, ui-design-system, duocast | 实验室，一律 ¥0，作用是证明能力 |

- **绝对不要靠删或合并 `products` 数组的条目来做收缩**：`orders` 表存的是 productId，
  `getUserEntitlements`、`/api/download/[productId]`、订单页、成功页、邀请码后台全按 id 查。
  删掉一个条目等于让已购用户的订单和授权同时失效，而且没有补救手段。
  收缩只在呈现层做，**数据层 12 个条目一个不动**
- 三条 track 的并集必须等于 `products` 全集，由
  `src/data/__tests__/product-tracks.test.ts` 钉住：**新加产品忘了归类，CI 会红**
- **实验室一律免费**：原价挪进 `originalPrice` 划线展示（复用限免机制），
  测试钉住「lab 里每一档 `price` 必须为 0」。曾经卖过钱的四款要保留划线原价——
  对已购用户体面，也让「免费」这件事看得见
- **分类筛选已删除**（`CategoryFilter` 组件、`categories` 数组、`localizeCategories` 一并移除）：
  收缩后「爬虫/AI/设计/工具」四个分类里有三个只剩零到一款，点下去是空页面。
  `Product.category` 字段本身保留，它描述的是产品属性
- 首页 `ProductShowcase`、`/products`、Footer 产品栏都只列主线五款，实验室走 `/lab` 一个入口。
  **别把实验室那七款加回首页**——那正是这次收缩要消除的东西

- 上架时同步核对双语步骤、演示章节、静态海报、动效与真实入口。首页及目录版本须与详情使用同一份动态发布清单，独立发版的平台分开标注。仅展示的源码工具和网页游戏保留空订单档位，勿扩张 Pass 或软件授权范围。
- 重录详情页演示后，同步更新 MP4、WebM、海报和双语章节。逐段核对首帧及切点，章节跳转测试从当前时间轴取值，避免沿用旧片秒数。
- 手机演示片源用原生 `<source media>` 放在通用片源前。更换 Floatlight 录屏时同步两种手机编码，实测首帧和章节跳转。单个 source 失败时应让浏览器继续选源。

- 后台同步 worker 用 Node 原生加载 `products.ts`。新增运行时导入必须保留 .ts 扩展名，改目录后用 `node --experimental-strip-types --input-type=module -e "await import('./src/lib/product-updates/worker.ts')"` 验证，只导入不执行同步。

- 新增站点地图的动态来源时要同时验证无数据库 CI 和正式构建。仅在 CI 构建期显式允许空内容时跳过社区帖子，生产读取失败须阻断发布。

### DuoCast 上架边界

- DuoCast 为独立免费 lab 工具，提供 macOS 14.2+ Apple Silicon 和 Windows 10/11 x64 便携版。macOS 包 ad-hoc 签名、未经 Apple 公证，Windows 包未签名。仓库未声明开源许可证，不标 MIT。
- 下载 ID 固定为 `macos-arm64` 和 `windows-x64`，无需登录。两端独立发版，后台按产品和平台区分检查与任务进度。同仓库的 GitHub latest 只代表其中一端，另一端要查发布历史。安装与权限帮助为 `duocast-first-play`。
- 追加展示顺序不改变首页布局和主线产品顺序；封面基于真实界面做参数操作示意，第三槽始终等待设备，不能伪装实测三台设备同时播放。
- 运行期Pass当前保留历史12款展开；新增的独立免费工具 `duocast`、`maclike`、`selection-translator` 在 `entitlements.ts` 的排除表中，不能借新增产品收回其他历史权益。显式免费入库记录仍保留。

## 商业模式：Meteor Pass + 单品

全站**只有一个定价区块**：首页 `#pricing` 的 `PricingSection`，卖产品线通行证 **Meteor Pass**。
历史上首页并排放过两个：`PricingSection` 拼三个不同产品的中间档当成三个档位卖
（¥79/月、¥19/月、¥49/**年** 并排，单位都不统一，三张卡全标「推荐」，年付开关只对月付档生效），
外加一个 `FeaturesComparison` 渲染完全虚构的 Basic/Pro/Enterprise——
两个都和后端的真实模型对不上，已删除，**不要再加回来**。

[src/data/pass.ts](file:///Users/meteor/github/meteor-store/src/data/pass.ts) 定义 Pass 权益、期限及默认价。运行时改价使用 `/admin/pricing`，按币种、产品和档位写入 `site_settings`，与 `admin_audit_logs` 同事务提交。下表为无覆盖时的默认价。

| 档位 | plan id | 价格 | 有效期 |
|------|---------|------|--------|
| 月付 | `monthly` | ¥6.9/月 | 1 个月 |
| 年付 | `annual` | ¥23.9/年 | 12 个月 |
| 买断 | `lifetime` | ¥43 | 永久 |

- **Pass 不进 `products` 数组**：它不是产品，没有产品页、不进 sitemap、`/apps/meteor-pass` 是 404。
  `findProduct` 只认真实产品；订单页 / 成功页 / 确认邮件这些「要显示买了什么」的地方用 `findPurchasable`
- **Pass 不套 `ANNUAL_DISCOUNT`**：三个档位本身就是计费周期，价格是直接定的。
  支付接口的 Pass 分支**忽略**客户端传来的 `isAnnual`
- 档位 id 存进 `orders.billing_period`（`monthly`/`annual`/`lifetime`），`plan_name` 存中文档位名；
  邀请码发的 Pass 则把档位存在 `invite_codes.plan_id`
- **只有 Pass 会过期**。单品订单沿用历史行为：付了就一直可用，没有到期概念——
  两者不一致是有意为之，给单品补上到期会追溯性地收回老客户已有的访问权
- 有效期算在 `getPassCoverage`，返回 `lifetime | until | unknown` **三种**结果。
  别再合并成 `string | null`：null 曾同时表示「永久」和「算不出来」，
  于是任何一条脏 `billing_period`（手工补单、导入脚本、改档位 id）都静默兑换成
  永久免费的全站会员。现在档位查不到按**最短档**兜底并 `console.warn`，
  起算时间缺失/非法判为 `unknown` 直接不放行
- 月末下单要钳到目标月最后一天（1/31 + 1 个月 = 2/28，不是 3/3），否则每次都白送两三天
- **多条 Pass 授权按时间顺序叠加**（`accumulatePass`）：续费从「现有到期时间」与
  「本次发放时间」里更晚的那个起算。取「最新一条」的写法会让提前一周续费白丢一周，
  也会让年付用户兑一张月付邀请码后看到到期时间不升反降
- **单品授权优先于 Pass**：自己买断的产品不该显示成「靠会员在用」，Pass 只填补没被单品覆盖的产品。
  Pass 展开的条目带 `viaPass: true`，`/apps` 靠它避免把档位后缀追加成「年付 · 年付」；
  档位本身走 `passPlanId` 由页面本地化，**别把中文档位名塞进 `planName`**，英文站会漏出来
- **Pass 只覆盖主产品线，不是「站内全部产品」**：实验室那七款本来就免费，算进权益里
  既不准确，也让 Pass 看起来像在卖不要钱的货。更要紧的是，站内能在浏览器直接打开的四款
  （`appComponents` 注册表）收缩后**全部落在实验室**，Pass 一款都不覆盖——
  副标题里「其中 N 款可在浏览器直接打开」那句已随之删除，`webAppCount` 这个 prop 也已移除
- **权益文案不能写得比实际交付更满**：定价页的数量由服务端从 `productLineIds.length`
  算出来传给 `PricingSection`，不要写死，也不要让客户端组件 import 整个 products
  （800 行会被打进 bundle；`product-tracks.ts` 只有 id 数组，可以安全导入）。
  `src/data/__tests__/pass.test.ts` 把「不得再出现『无需下载』『解锁全部站内应用』
  『站内全部产品』」钉在 CI 上

### 免费档与「免费入库」

**¥0 档位一律走 `POST /api/claim` 入库，不要再跳 `/products/{id}#download`。**
免费产品以前是条死路：多数产品根本没有下载区，站内应用又要 entitlement 才放行，
免费用户永远拿不到——免费档等于既买不到也用不了。

- 入库实现上复用 `orders`：写一条 ¥0 的 `status='paid'` 订单，
  `getUserEntitlements` 照常认，「我的产品」「订单记录」都不用改
- **不发授权码、不发邮件**，`delivery_status` 用 `'not_required'`：
  既绕开 `/api/payment/delivery-retry` 的重试队列（它只捞 failed/pending/processing），
  又能通过授权判定里「未交付订单不查授权码状态」那条。
  写成 `'pending'` 会给每次免费入库发一封信，写成 `'emailed'` 会因为查不到授权码
  而让入库的产品在 `/apps` 里直接消失
- 入库接口按 `product.pricing` 里**当前**是否存在 ¥0 档判定，
  限免产品的原价在 `originalPrice` 里，不参与判断；Pass 不在 `products` 里，天然拿不到

### 限免：`pricing[].originalPrice`

某个档位「先免费开放、以后再收费」时，把原价挪进 `originalPrice`、`price` 置 0。
定价卡会把原价划掉、旁边标「限免」。判断能不能免费拿只看 `price`，
所以支付接口的零价拦截、列表页的 `minPrice`、入库接口全都自动正确，无需额外分支。

当前状态（2026-09，产品线收缩后）：**实验室七款一律 ¥0**，原价全部挪进 `originalPrice`
划线展示（见上一节的产品线表）。主线里 `statux` / `claude-phone-control` /
`cursor-source-analyzer` 公开免费（statux 安装包不门控，不登录也能下）；
`xnook` ¥9.9 买断、`xisland` ¥12.9 买断，安装包走 R2 门控；Mac 桌面效率包 ¥9.9/年、¥16.9 买断，SelectWrite 免费开源附赠。全站限免由数据库 `site_settings` 开关控制（管理员 `/admin/commerce`），默认关闭，切换自动公告+审计；全部软件 7 天试用、激活码直接在软件内激活，不做兑换码。

学生身份验证只绑定账号，不自动发放全部付费授权。每个产品首屏保留本地化的 `/student` 和 `CONTACT_EMAIL` 入口，实际收费时才在购买区再次提醒。

经营统计将正金额付款、零元领取、赠送分开；登录回跳只保留白名单中的商品、币种和期限，返回后重新核价。下载区以运行目录中对应平台的版本为准，快照不同版时不要显示其日期。

### Creem 海外订单

- 首页、行星、目录、详情和定价页使用 `storefrontPrices()` 的同一次报价，英文默认 USD，人民币方案显式切换。美元显示与结账共用 `usdOfferView`，不要混用人民币弹窗或在帮助文案写死现价。
- 修改购买入口时同步验证页面报价、下单、限免和改价前订单重投。不要用任意单品的限免状态决定效率包价格，也不要把历史低价永久加入回调白名单。
- 英文定价页仅使用逐产品核对的正式 Share 链接。美元标价比对 `order.amount`，实付记 `order.amount_paid`，人民币列留空。退款只能同币种对比 `refund_amount` 和 `transaction.amount_paid`，无法确认时保留授权并告警。
- 付款与退款通知可能乱序。先用 `0067_creem_reversals.sql` 持久化先到的核对字段，按外部订单号串行处理。确认全退、撤码和无其他授权的设备撤销须在同一事务，补发与后台恢复必须重查订单状态。
- `0068` 仅覆盖在付款前确认新规则的境外 Creem 订单。误购扣费必须逐单核实实际不可退费用并取得买家确认。仅在退款号、签名回执、交易、原币实付和净退款额全部匹配时结束授权，普通部分退款绝不能走这条路径。
- 支付和软件授权的隔离数据库需加载 `0066_creem_orders.sql`，不可用线上数据库跑测试。上线核对见 `docs/process/creem-launch.md`。

### 安装包分发（Cloudflare R2 + 预签名 URL）

安装包放在**独立的私有 bucket**（`R2_RELEASE_BUCKET`），与头像/博客图片的公开
bucket 完全隔离。服务层在
[src/lib/release-storage.ts](file:///Users/meteor/github/meteor-store/src/lib/release-storage.ts)，
下载接口 `GET /api/download/[productId]?file={下载条目 id}`，
上传走 [scripts/upload-release.mjs](file:///Users/meteor/github/meteor-store/scripts/upload-release.mjs)。

- **安装包绝不能走公开 URL（免费产品也一样）**：公开 bucket 让对象本身暴露，
  猜中 `releases/{product}/{version}/{文件名}` 就能绕过购买门控直接拖走付费 dmg。
  更不能用公开 bucket + 预签名「伪装门控」——预签名只护链接时效，护不了对象本体。
  私有 bucket 必须不绑定公开域名、不开 r2.dev，只接受预签名 URL
- **绝不能把文件读出来由 route handler 转发**：Vercel serverless 响应体上限约 4.5MB，
  dmg 动辄几十 MB，必然失败。接口只做三件事：校验授权、签一条 5 分钟有效的预签名 URL、
  302 过去让浏览器直连 R2。R2 出网流量免费，分发二进制的带宽成本为零
- **也不能放 `public/`**：那里完全公开，付费产品的门控就白做了，二进制进 git 还会撑大部署包
- 对象 key 是 `releases/{productId}/{version}/{文件名}`，**带版本号**：
  已发布的构建产物不该被新版悄悄覆盖
- **`file` 参数是下载条目 id，不是路径**：对象 key 一律由服务端从 products.ts 与已校验的版本目录查出来，
  客户端传什么都变不成 bucket 里的任意对象
- **`gated: true` 必须配 `r2Key`**：挂在 GitHub/Gitee 公开链接上的「门控」是自欺欺人，
  接口宁可返回 503 也不放行。测试钉住了这条
- 签名链接的 302 响应带 `Cache-Control: no-store`，被 CDN 缓存下来等于门控作废
- **免费产品（statux）也走预签名**：非门控的 `r2Key` 条目同样由接口签短时效链接，
  只是不校验登录/授权。这样免费安装包同样没有公开落点，猜路径也拖不走
- 门控判定用的是 entitlement（购买 / 免费入库 / Pass / 邀请码 / 管理员都算），
  所以有免费档的产品「入库」后同样能下
- `DownloadCard` 里那段登录/授权判断**只是显示层**，真关卡在接口——
  安装包地址从头到尾没进过页面。这和 `/apps/{id}` 必须服务端门控不矛盾：
  那里渲染的是应用本体，藏在客户端等于没藏

#### 后台检查与同步产品更新

- SelectWrite 沿用产品 ID `selection-translator`。改名时同步产品目录、首页文案及行星入口，并把素材纳入版本控制。

- `/admin/product-updates` 使用两步流程：先检查并保存一小时有效的快照，再点击“一键同步”。不启用定时同步，也不恢复已暂停的每日巡检。
- GitHub 来源、架构及文件名统一登记在 `src/lib/product-updates/registry.ts`。仅处理 XIsland/XNook macOS DMG、Statux 两种 macOS 独立包、DuoCast 双平台、SelectWrite macOS、MacLike Windows Core 和 omnicrawl-core PyPI。预览、源码、项目包不参与。相同版本不同 SHA 一律阻止覆盖。
- ZIP 在内存校验目录、解压大小和主程序架构。SelectWrite 保留 `SelectionTranslator.app`，只允许 Sparkle 框架登记的相对链接。外链下载同步成私有对象时必须去掉旧 `url`，否则下载 API 仍会重定向到旧包。
- 产品默认价、`gated` 和下载 `id` 来自 `products.ts`，售价叠加 `src/lib/pricing/store.ts` 的动态报价。版本、SHA、私有对象 key 由 `data/product-updates/catalog.json` 严格白名单覆盖；产品页与下载 API 共用 `catalog.ts` 实时读取，无需重建。不要另加静态下载读取路径。
- 同步由 `scripts/product-update-worker.sh` 取得 OS 文件锁后运行 Node 22 worker，逐项复核发布记录、下载校验、R2 `IfNoneMatch: '*'` 写入及完整回读；确认成功后原子切换目录，失败项保留原下载。不要直接从 API 执行大包上传。
- 状态目录 700、文件 600，保留最近 20 份历史目录和旧 R2 对象。部署前确认没有 queued/running 任务，并备份该目录；回滚代码时同步评估版本目录。操作见 `docs/process/product-update-console.md`。数据库备份不包含这份运行目录。
- `PRODUCT_UPDATES_DIR` 仅用于服务器路径配置或隔离测试，不能由请求传入。当前服务排队模型适用于现有单 PM2 fork；扩容前改为跨进程统一队列。
- 进程身份通过运行时 `/proc` 探测，不能用 `process.platform` 或 `os.platform()` 分支：Turbopack 会按本地 Mac 编译目标折叠它们，导致 Linux worker 与后台读到两套身份、误报中断。修改后检查生产构建保留 `/proc`，并在 Linux 对照原生 worker 身份。

#### macOS 签名与公证：**现状是没做**

这里此前写着「分发前必须签名 + 公证」，但**那条要求从未被遵守过**。
2026-09-05 实测 XIsland 1.12.0/1.13.0、XNook 1.3.15/1.3.16 四个包：

```
spctl -a -t open --context context:primary-signature -v X.dmg
  → rejected   source=no usable signature
xcrun stapler validate X.dmg
  → does not have a ticket stapled to it
```

四个全是这个结果——不是某一版退化，是从来就没签过。留着一条读起来像已生效、
实际从没执行的规则，比承认现状更糟：下一个人会以为 bucket 里的包是签过的。

用户侧目前靠帮助中心的 `macos-cannot-open-app.md`（中英双语）缓解：
走 Apple 官方的「系统设置 → 隐私与安全性 → 仍要打开」，
并明确不指导关闭 Gatekeeper 或运行绕过命令。

**要做签名公证需要 Apple Developer 账号（$99/年）+ 在构建流程里加 `codesign`
与 `notarytool`，属于未立项的待办。** 真做了之后，上传前用这两条自查：

```bash
spctl -a -t open --context context:primary-signature -v X.dmg
xcrun stapler validate X.dmg
```

### 站内应用的门控必须在服务端

`/apps/{id}` 直接在服务端组件里 `getSession()` + `getUserEntitlements()`，
没权限就**不渲染应用组件**。原来套的客户端 `PaywallGate`（已删除）只是「不显示」，
应用本体照样进 RSC 负载，扒一眼网络响应就能拿到。Pass 会过期，是全站第一个
真正需要「收回已授予访问权」的场景，客户端隐藏这个强度不够。
代价是该页从静态变成按请求渲染——它本来就因人而异，可以接受。
`/apps/{id}/trial` 是有意免门控的试用路由，不受此约束。

### 授权来源有三条，`getUserEntitlements` 必须全认

管理员（`ADMIN_EMAILS`）、已支付订单、**已兑换的邀请码**。

第三条以前是漏的：兑换只写 `license_keys` 不写 `orders`，而授权判定只查 `orders`，
于是兑换过的用户拿到 key 却打不开应用。现在按 `invite_redemptions` 关联查，
并要求对应授权码 `status='active'`。

**撤销授权码对两条来源都要生效**，否则退款后没有任何手段收回访问权
（¥99 买断 Pass 尤其扎眼）。订单侧用 `delivery_status` 区分窗口期：
已 `emailed` 的订单要求授权码仍是 active，未交付的照常放行——
一律要求授权码会把刚付完钱、还没发码的人挡在门外。

### 注册滑块验证

注册表单集成了拼图滑块 CAPTCHA，防止批量注册。

- 服务端 `src/lib/captcha.ts` 用 Sharp 栅格化背景与拼图块，目标 X 坐标只存 Redis；
  客户端只拿 PNG、目标 Y 坐标和不承载答案的随机挑战 ID
- 用户松开滑块后由 `/api/captcha/verify` 服务端核验（容差 5px），成功后换取
  HMAC-SHA256 签名的短期 proof；注册 API 只接受 proof，不再接收坐标答案
- 挑战与 proof 都有效 120 秒，并分别原子消费一次，不能重放
- 注册 API 在密码校验后、查重前验证 CAPTCHA，失败返回 400
- 登录不走 CAPTCHA——已有按邮箱 + IP 双维度限流

### 邮箱验证与正式身份

注册账户默认 `emailVerified=false`，必须通过 Resend 邮件完成验证后才能登录。
令牌服务在 `src/lib/email-verification.ts`，验证 API 是 `POST /api/auth/verify-email`，
重发 API 是 `POST /api/auth/resend-verification`，页面是 `/verify-email`。

- **注册后不签发 session**：注册接口只返回待验证状态和 15 分钟重发凭证；
  密码正确但邮箱未验证时，登录接口同样不签 session
- 验证 token 有效期 24 小时，使用 `JWT_SECRET + ':email-verification'` 派生密钥；
  token 放在 URL fragment，不能改成 query string，避免进入 access log / Referer
- 验证成功只设置 `users.email_verified=true`，**不自动登录**；用户回登录页重新输入密码
- 重发接口不接收任意邮箱，只接收注册成功或正确密码登录后签发的短期凭证；
  验证 token 与重发凭证的 audience/purpose 必须严格隔离
- `getSession()` 同时校验 `tokenVersion` 和数据库 `emailVerified`；未验证旧会话立即失效，
  数据库故障时缺少 `emailVerified: true` 声明的旧 JWT 必须 fail closed
- 管理员调用点统一使用 `isAdminSession(session)`，不要退回只比较邮箱的 `isAdminEmail`；
  `isAdminEmail` 仅用于保留公开注册入口中的管理员邮箱
- 历史授权码按邮箱归属，账户页查询前必须显式检查数据库 `emailVerified`
- 存量管理员回填用 `scripts/verify-existing-admins.mjs`：默认 dry-run；上线顺序是先用生产
  `ADMIN_EMAILS` 回填已注册管理员，再部署强制验证代码

### Markdown 渲染

`src/lib/markdown.ts`，管线是 `unified + remark-gfm + rehype-sanitize`。

- **加能力 = 加插件**，不要回去手写解析
- 正文里的原生 HTML 会被 sanitize **丢弃**（不是转义显示），所以渲染不受信任的内容也安全
- 动了插件链就要跑 `src/lib/__tests__/markdown.test.ts`，那里有 10 个 XSS 攻击向量的回归用例

### 帮助中心

`/docs` 是帮助中心索引，独立问题页是 `/docs/{slug}`。官方从 `/feedback` 中筛选有普遍价值的
问题，脱敏并核实后整理成静态文章；**不要自动公开用户原文**，也不要为此给反馈表加公开回答字段。

- 文章标题、摘要、分类、排序、更新时间与关键词的唯一数据源是
  `src/data/help-articles.ts`。Spotlight 在客户端运行，因此这个文件必须保持浏览器安全，
  **不能导入 `fs` 或服务端 Markdown 加载器**
- 正文放在 `content/help/{locale}/{slug}.md`，中英文必须同名成对存在；slug 只取自元数据清单。
  新增文章时同时补元数据、两种语言正文，并跑 `src/data/__tests__/help.test.ts`
- 正文继续复用 `markdownToHtml`。后续截图放 `public/help/{slug}/`，优先 WebP，必须有非空 alt；
  关键操作不能只画在图里，文字步骤也要完整
- “仍未解决”统一链接 `/feedback?type=question`，只预选现有问题类型，不新增提交接口
- macOS 安全提示以 Apple 官方指引为准：可以说明“隐私与安全性 → 仍要打开”，
  **不要指导关闭 Gatekeeper、开启任何来源或运行绕过命令**。帮助文档不能替代安装包签名与公证

## 弹幕场主题（Danmaku Theater）

`danmaku` 是独立可选主题，不是叠在其它主题上的特效层。选中后首页换成「公屏」首屏，
`ExperienceAwareChrome` 才挂载 `DanmakuTheater`；没选这个主题的页面一条弹幕都不出现。
旧的全站 `RoastGate` 已删除，不要再把弹幕挂回根布局。

- **数据仍是中英文各 1000 条，独立撰写，不是互译。** `src/data/roast/lines-01..10.ts`（r001–r1000）
  与 `lines-en-01..10.ts`（e001–e1000）区域分布一致：nav 60、global 185、hero 100、home 100、
  pricing 100、product 100、blog 100、study 100、account 60、docs 26、legal 14、daily 27、tv 28。
  英文那套对着英文站的真实文案写，机翻会把语气磨平。
- **改文案只动对应批次，不要重排 id。** id 会随反馈正文提交，重排等于丢掉历史上下文。
  改完跑 `src/data/__tests__/roast-danmaku.test.ts` 与 `roast-danmaku-en.test.ts`。
- **1000 条不进客户端 bundle。** `/api/roast?lang=zh|en&area=home|product|blog|...` 每次发 160 条，
  `exclude` 回传已看 id；优先区各放两份再洗牌，第一屏不重样。客户端只认这个接口。
- **弹幕内容跟着页面走**：路由到区域的映射在 `src/lib/danmaku-context.ts`（`getDanmakuArea`），
  首页合并 `home` + `hero`，产品/定价/博客/帮助/日刊/学习/法务各取自己的区域；
  `/tv`、`/apps`、`/feedback` 等被 `isDanmakuStagePath` 隐藏的页面只做兜底映射，不会渲染。
  小区域用 `global` + `nav` 补足批次。`DanmakuTheater` 在 `pathname` 变化时清空 deck/flights/memes、
  重置预热并带 `area` 重新取数；已看记录按 `locale:area` 分桶（`meteor:danmaku:seen:v2:*`），
  避免小区域被其它页面看过的 id 挤空。新增页面时先改 `getDanmakuArea`，不要只改 API。
- **弹幕举报走现有 `reports` 表**：`targetType='danmaku'`。站方预置条的 `targetId` 是 `r001/e001`，
  后台预览直接从锐评数据取文案；观众弹幕在服务层归一化成 `feedback:{feedbacks.id}`，
  校验 `feedbacks.type='danmaku'`。`reports.target_type` 是 text，不需要迁移；
  `/api/reports` 接收可选 `pagePath`，服务层把它附在 `detail` 尾部供管理员判断上下文。
  后台 `/admin/reports` 的「弹幕」只显示预览，不给原文链接；举报入口在点击弹幕后的回复卡里。
- **显示路径由 `src/lib/danmaku-path.ts` 的白名单决定**：首页、产品、博客列表/分区/标签、
  文档、日刊等是舞台；后台、账号、登录、结算、`/apps`、`/tv`、`/blog/p/`、投稿、收藏与 `/feedback` 一律安静。
  新增页面默认安静，别按“内容页”三个字想当然放开。
- **底部控制栏是首页首屏的流内组件，不固定在视口**：`DanmakuTheater` 仍在所有舞台页渲染弹幕层，
  但只有 `isHomepagePath(pathname)` 为真时才把控制栏 portal 到 `DanmakuHeroSection` 的
  `#danmaku-home-bar` 插槽，随首屏一起滚走；内页没有常驻控制栏，也不再加 body 底边。
  `bottomInset` 全舞台统一 16px，弹幕一直铺到屏幕底部。设置面板也从同一个插槽向上弹
  （`position:absolute`），不能再写死 `bottom:82px` 的 fixed，否则会浮在视口底部、和控制栏脱节；
  列表面板仍只在首页挂载。
- **悬浮发射器是内页唯一的发弹幕入口**：非首页舞台右下角显示 42px 玻璃球（手机 46px），
  点击才展开一条 `min(548px, 100vw - 28px)` 的输入条，复用 `draft` / `submitOwn` 和
  `/api/feedback` 的 `danmaku` 类型，不新增接口。首页仍用首屏流内控制栏，`IntersectionObserver`
  观察 `#danmaku-home-bar`：滚出视口才出现悬浮球，滚回视口自动收起输入条，避免两个入口同时出现。
  打开回复卡、列表、设置时隐藏悬浮球；Esc、点外部、关闭按钮都能收起，关闭后焦点回到球，
  发送成功会自动 `updateSettings({ enabled: true })` 并把服务端 id 写回 deck。
  `.quickDock` 是 `position:fixed; z-index:42` 且 `pointer-events:none`，所以
  **`.quickOrb` 必须显式 `pointer-events:auto`**；漏掉时球看得见但点击会穿透到弹幕，
  表现为“interaction point is obscured by another element”。
- **全屏层在 `z-index:32`，导航 50、控制栏 40、悬浮发射器 42、场记层 31、列表面板 120、回复卡 130。**
  弹幕层压在文案之上，允许直接盖住标题、说明、按钮和统计；首屏 `.content` 保持 `pointer-events:none`，
  只有 CTA 恢复指针事件，弹幕文字自身 `pointer-events:auto`，空白区域仍然可点。
  **桌面和手机都不垫实底安全区**：不要再用大面积渐变把左 64% 盖黑，也不要留顶部评论条。
  首屏文案整体 `justify-content:flex-end` 压到底部：标题、说明、按钮、统计和脚注是一个底部块，
  桌面 `.content` 底部只留 24–34px，手机用 `calc(100svh - var(--home-header-height,76px))` 控制高度，
  统计改成块内一行，避免和绝对定位的控制栏打架。
- **默认值在 `src/components/danmaku-theme/settings.ts`**：开、不透明度 .86、字号中、速度标准、
  **显示区域全屏、垂直位置居中、同屏 300 条**、密度标准；localStorage 键 `meteor:danmaku:settings:v1`。
  脏值必须回落到默认，不透明度钳在 0.2–1，别让一条坏设置把整层弄成看不见。
  同屏条数只接受 100/200/300/500，手机端再被 `DANMAKU_MOBILE_MAX_COUNT=200` 夹一次；
  区域与位置是两层：`area` 决定 1/4、半屏、3/4、全屏，`align` 决定靠上/居中/靠下，
  全屏时改位置会自动收成半屏，否则用户点“居中”看不到任何变化。
- **首屏必须先铺满再正常发散**：进入时 2.6 秒预热，每 24ms 补 8 条、用负 `animationDelay` 把弹幕直接
  打到屏幕中段；之后按密度节拍发射：稀疏/标准/密集为 160/30/14ms，手机再 ×1.15。
  桌面默认 300 条、设置可到 500；手机默认 200 条、上限 200，字号手机 ×0.72。
  轨道规划在 `src/lib/danmaku-layout.ts`，
  弹幕场显式传 `laneHeightRatio=1.18`，24px 字号下约 28px 一条，900px 高可切出 27 条轨道；
  `scrollFreeAt` 用 `-width*0.82`，并且**轨道全忙时不再跳过这一拍**：随机挑一条轨道、
  用负延迟把新弹幕塞进已有字缝。这是 B 站满屏叠字的核心，不是碰撞 bug。
- **可访问路径是首页首屏控制栏的「弹幕列表」**：飘动层 `aria-hidden` 且 `tabIndex=-1`；列表里是静态文案、
  真按钮和总开关。`prefers-reduced-motion` 下不飘，只在首页右侧留一列静态「暂停中的公屏」，
  手机隐藏；入口仍可用。内页只保留点击弹幕回复与右下角悬浮发射器，没有常驻控制栏。
- **场景系统是渲染层的事，不是新数据字段**：`DanmakuTheater.tsx` 每 11–18 秒切换一场
  `rainbow / red / mono / threeD / spiral / diagonal / holo / glitch / editorial`，`nextScene` 排除当前场，避免连开同一种。
  - 彩虹场：12 色 `DANMAKU_TONES` 随机；红色场：`RED_TONES` 偏红并额外压住渐变/描边/发光的青白色；
  - 单色场：`MONO_COLORS` 选一个主色写进层上的 `--danmaku-mono`，CSS 覆盖整层文字，不是只染新弹幕；
  - 3D 场：整层 `perspective`，奇偶行 `rotate: y ±12–14deg`，并把每条弹幕的 fx 换成 `tilt/depth/extrude/flip`；
  - 螺旋场：约 80% 滚动弹幕改为 `spiral`，上下摆幅 32–88px 并整圈旋转；斜向场：约 75% 改为 `diagonal`，
    文字 `rotate:-14deg`，纵向漂移 90–190px。
  - 全息场 `holo`：青/粉/紫径向光晕 + 透视网格 + 斜向扫光，文字用青粉双色 drop-shadow，色板是 `HOLO_TONES`；
  - 故障场 `glitch`：扫描线、RGB 切片、暗角，等宽字形 + 红/青错位，色板是 `GLITCH_TONES`；
  - 黑金场 `editorial`：黑金画框、宋体/衬线、暖金/象牙白，普通条不做硬描边，只有 `grand` 用金色重描边；
    色板是 `EDITORIAL_TONES`，贴纸也换成衬线金框。
  **场记氛围层 `.sceneFx` 必须放在字层之外**（fixed、`z-index:31`，字层 `z-index:32`），
  它只压页面内容，不压弹幕；把它塞回字层里会让普通条被整屏背景压暗，`grand` 却因为 `z-index:2` 仍亮着。
  高级场额外挂 `.sceneHud` 角标（`SCENE 07 / HOLO` 等，字层内 `z-index:3`），
  切场时 `.sceneFx` 有 0.85 秒的缩放淡入，别用整屏黑色蒙层替代。
  场景切换时只改颜色/3D/单色可以立即覆盖全屏；螺旋/斜向只作用于之后新发射的滚动弹幕，已经在飞的不强制换轨。
- **单个弹幕花样**：按行 id 稳定哈希分配 `plain / glow / gradient / outline / tilt / depth / pulse / extrude / flip`，
  同一行每次刷新保持同一种效果，不会随机跳变。`tilt` 用 `perspective + rotateY/rotateX + skewX`，
  `depth` 用 `translateZ + rotateY`，`extrude` 用多层彩色 `text-shadow`，`flip` 用 `rotateY` 往返；
  约每 11 条出现一条 `grand` 大字报（2 倍字号、黑色粗描边、固定上下或慢速滚动）。
  `prefers-reduced-motion` 下只关渐变、脉冲和翻转动画，静态的描边、渐变、透视和立体阴影保留。
- **搞笑梗层不污染锐评数据**：`DanmakuTheater.tsx` 的 `MEME_TEXTS` 是纯客户端贴纸文案，
  现在中文 161 条、英文 72 条，收 2026/2025 年度流行语、AI 工位口头禅与常青梗；
  `MEME_TAGS` 中文 59 个、英文 43 个，以 1/6 的稳定哈希给部分弹幕追加「（狗头）」
  「（bushi）」「（夯爆了）」「（先上线再说）」等后缀，不进反馈正文、不参与后台排行、不新增 `RoastLine`。
  梗贴纸每 1.4–2.6 秒来第一张，之后 2.8–4.8 秒一张，同屏上限 3 张，长句自动缩字号；
  单色场/红色场和 `prefers-reduced-motion` 下不出现；贴纸层 `pointer-events:none`，
  不抢点击，也不影响弹幕本身的可点击回复。新增梗只改这两个常量，不要把梗写进 1000 条锐评。
- **用户自己发的弹幕写 `【观众弹幕】…` / `【Viewer danmaku】…`**，走 `/api/feedback` 的 `danmaku` 类型，
  接口返回写入后的 feedback id；客户端用这个 id 生成 `viewer-{id}` 的本地行，插到 deck 头部并立刻发射。
  这样提交成功不是“只闪一次”：弹幕列表能看到，后续随机轮播也会再出现。
  这个前缀不会命中后台排行，不会被当成站方编号文案。
- **后台排行**：`/admin/feedback` 顶部按编号聚合“被回复最多的 20 条”，解析在
  `src/lib/danmaku-ranking.ts`，同时认 `【锐评弹幕 rXXX】` 与 `【Roast eXXX】`。查询失败返回空数组，
  不带崩页面；排行是“哪句话戳到人”的信号，不是最新反馈列表。
- 纯逻辑测试：`src/lib/__tests__/danmaku-layout.test.ts`、`danmaku-path.test.ts`、
  `danmaku-context.test.ts`、`src/components/danmaku-theme/__tests__/settings.test.ts`；
  改轨道、路径、页面映射或默认值必须让它们保持绿。

### 头像对象存储（Cloudflare R2）

头像走 S3 兼容的 Cloudflare R2，避免 base64 data URL 入库膨胀 `users` 表。
服务层在 [src/lib/avatar-storage.ts](file:///Users/meteor/github/meteor-store/src/lib/avatar-storage.ts)，
上传接口 `POST /api/avatar/upload`，profile 接口按 R2 是否配置切换校验规则。

- **客户端不直接持有 R2 写凭证**：客户端先把 base64 上传到我们的 API，API 校验后再写 R2，
  返回公开 URL 写入 `users.avatar_url`
- 对象 key 是 `avatars/{userId}/{内容哈希}.{ext}`；相同内容会复用同一 key。上传只暂存，不能删除当前头像。
  资料提交在用户行锁内校验新对象存在；提交后再次锁定并复查引用，只清理不同且未被重新引用的旧 key。
- 未配置 R2 时（`isR2Configured()` 返回 false）整体降级为 data URL 入库，开发环境可用；
  生产环境必须配齐 `R2_ACCOUNT_ID` / `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` / `R2_BUCKET` / `R2_PUBLIC_BASE`
- **`R2_PUBLIC_BASE` 必须和 bucket 绑定的自定义域名一致**：中间件会读取它注入 CSP `img-src` 白名单，
  profile 接口用它反解 key 来删旧对象；不一致会让头像加载被 CSP 拦截或删除接口静默失效
- **清空与替换头像**都由 `PATCH /api/auth/profile` 提交后清理旧对象；清空传 `avatar: ""`。
  `/api/avatar/upload` 不删除对象，取消上传允许留下暂存孤儿；失败或同 key 重传不得损坏已保存头像。
- 历史存量 data URL 头像用 [scripts/migrate-avatars-to-r2.mjs](file:///Users/meteor/github/meteor-store/scripts/migrate-avatars-to-r2.mjs)
  一次性迁移：条件更新防并发覆盖，失败行下次重跑会重试

### 博客图片对象存储（Cloudflare R2）

复用头像的 R2 配置和共享客户端（[src/lib/r2-client.ts](file:///Users/meteor/github/meteor-store/src/lib/r2-client.ts)），
服务层在 [src/lib/blog-image-storage.ts](file:///Users/meteor/github/meteor-store/src/lib/blog-image-storage.ts)，
上传接口 `POST /api/blog/upload-image`，接受 `multipart/form-data`，field name 为 `file`。

- **key = `blog/{userId}/{内容哈希}.{ext}`**：用 userId 而非 slug/postId 作前缀——
  投稿在审核中还没有最终 id，且作者可能频繁编辑换图；用 userId 便于按用户清理
- **不做删除接口**：博客图片 URL 写进 Markdown 后就和文章绑定，
  替换/删除图片会导致历史文章裂图。孤儿对象靠后续清理脚本处理（与头像不同）
- **配额由 PostgreSQL 硬保证**：普通已验证用户 200 MiB、当前管理员 1 GiB。`users.blog_image_bytes`
  是并发判断计数器，`blog_images` 是对象账本；上传必须走 `allocating → reserved → ready`，
  不能用 R2 LIST、应用内 SUM 或 Redis 当持久配额。相同 ready 图片复用 URL，不重复计费
- **两条入口共用门控**：Cookie 与 PAT 都使用同一个每用户 10 次/分钟、全站 30 次/分钟限流 key，
  且读取 multipart 前先拿单进程 4 并发槽位。Redis 异常 fail closed，未配置时退化为内存限流；
  release 必须放 `finally`
- **格式与大小校验在服务端做**：WebP / JPEG / PNG / GIF，最大 5MB / 4000 万像素；
  用 Sharp 解码确认真实格式，不信任客户端 MIME，multipart 也要在解析前限制总字节数
- **未配置 R2 时返回 503**：不降级到 data URL——博客正文里嵌 base64 会撑爆 `posts.content`
- **R2 与数据库失败窗口要可对账**：新对象使用完整 SHA-256 key，历史 16 位 key 继续识别；
  `scripts/reconcile-blog-images.mjs` 默认 dry-run，只有 `--apply` 才回填/修复账本，永不自动删
  R2 对象。单独 dry-run 只做 LIST / SELECT / HEAD，可在线运行，但结果只是当时快照
- **`reconcile --apply` 不得与上传并发**：它会分步回填/修复账本，最后重算
  `users.blog_image_bytes`。从 `--apply` 开始到最终 recalibrate 完成必须停止 PM2
  或用等效方式冻结两个图片上传入口，否则并发预占可能被重算覆盖而短暂放宽配额
- **生产顺序固定**：停 PM2/冻结上传 → 先手动跑一次 `scripts/backup-db.sh` 确认有当天备份 → 先 `0028`、
  再 `0029` → dry-run → `--apply` → 二次 dry-run → 部署新应用 → restart PM2 并做健康检查。
  `--apply` 或二次 dry-run 失败时保持停写，不得部署或 restart，排障后从 dry-run 重新核对。
  两个迁移都是 additive，新应用失败可回滚旧应用并保留新表/列，但旧应用不提供 PAT 功能；
  回滚窗口产生的新 R2 图片必须在下次发布前重新对账
- **站主的文章**也通过同一接口上传图片：登录后用 `/blog/submit` 页面上传拿 URL，
  与读者投稿共用同一条图片上传链路（文章已迁入 `posts` 表，不再写本地 `.md`）。
  这是为了不在仓库里引入二进制资源
- **Markdown 渲染管线已放行 `loading` 属性**（见 [src/lib/markdown.ts](file:///Users/meteor/github/meteor-store/src/lib/markdown.ts)
  的 `schema.attributes.img`），R2 URL 走 `R2_PUBLIC_BASE` CSP 白名单无需额外配置
- **next/image 优化已启用**：`rehypeNextImage` 插件在 sanitize 之后把外链 img 的 src
  改写为 `/_next/image?url=...&w=...&q=75`，生成多尺寸 srcset（640/828/1200/1920w）。
  原生 `<img>` 直接走 Next 图片优化端点，享受 webp/avif 转换和响应式尺寸，
  无需 `<Image>` 组件。`next.config.ts` 的 `images.remotePatterns` 从 `R2_PUBLIC_BASE`
  构建时自动派生。相对路径图片不被改写。Vercel Hobby 计划每月 1000 次免费优化额度

### 博客发布 API（个人访问令牌）

Codex、Claude Code 等本地工具通过 `/api/v1/blog/*` 管理**当前用户自己的数据库投稿**；
不会操作 `content/blog/*.md`。调用指南在 `docs/blog-publishing-api.md`，机器合约在
`GET /api/v1/blog/openapi.json`。

- PAT 表是 `personal_access_tokens`。令牌格式为 `msb_...`，完整值只在创建成功时返回一次；
  数据库只存 SHA-256、显示前缀、scope 和时间元数据。令牌不能进 URL、日志、Sentry、仓库、
  `AGENTS.md` 或长期提示词
- 每用户最多 10 枚有效 PAT 由 nullable `slot`、1–10 检查约束和 `(user_id, slot)` 唯一索引保证；
  创建前按数据库当前 `users.token_version` 释放已撤销/过期/版本失效记录的槽位，再原子选择空槽，
  插入时重新确认邮箱仍已验证且版本未变化。不要退回会并发穿透的
  “先 count 再 insert”
- 令牌管理接口 `/api/blog/tokens` 使用正常 Cookie 会话；创建还要复核当前密码，写操作做
  Origin 校验。v1 内容接口只接受 `Authorization: Bearer`，不复用 Cookie
- 四项 scope 独立：`blog:read`、`blog:write`、`blog:submit`、`blog:image`。改密造成
  `tokenVersion` 变化、撤销、过期、邮箱取消验证或账户删除后，旧 PAT 立即失效
- 创建文章永远是 `draft`；提交必须单独调用 `/submit`。普通用户进入 `pending`，管理员也只能
  直发**自己的**文章，PAT 路径永远不能传 `asAdmin` / `adminPublish`
- v1 的 `PATCH` 只改本人 `draft/rejected`，`published` 首版只读。修改和提交必须携带服务端最近
  返回的 `expectedUpdatedAt`；正文行与 `post_tags` / `post_sections` 必须在同一原子数据库语句中
  更新，创建也必须在单条 data-modifying CTE 中写完主表与关系，不能退回多语句补偿或
  “先改 posts、再删建关系”的竞态实现
- 现有 Cookie 网页编辑虽然保持原状态策略，也必须把预读的 `status + updatedAt` 带入最终
  UPDATE（普通作者另带 `authorId`），并让主表与关系写共享一条 CTE；否则会与提交、审核或
  另一客户端保存交错，覆盖审核中内容。CAS 失败统一按并发冲突处理
- 四项 scope 不隐式包含：POST/PATCH/submit/withdraw 只返回 `id/status/updatedAt/previewUrls`，
  完整正文只能由 `blog:read` 的 GET 读取。发布主状态写入成功后，缓存失效异常只记录告警，
  不得把已成功发布伪装成 500
- 私有响应统一 `Cache-Control: no-store` + `Vary: Authorization`，错误分支使用稳定 `error.code`。
  图片上传在 multipart 解析前限制请求体，并按实际解码格式校验，不信任客户端 MIME
- 部署顺序是**先执行 `0028` 数据库迁移，再部署引用 PAT 表的应用代码**；应用启动不会自动迁移

## 公告与管理员审计

- 公告的唯一服务层是 [src/lib/announcements.ts](file:///Users/meteor/github/meteor-store/src/lib/announcements.ts)，
  公开接口 `GET /api/announcements`，管理接口 `/api/admin/announcements`，UI 入口是 Header 的铃铛
- **客户端组件只能从 `announcement-text.ts` 导入**（类型 + `pickAnnouncementText`）。
  `announcements.ts` 顶部 `import { db }`，而 `db/index.ts` 模块级建 Proxy 有副作用、
  package.json 没有 `sideEffects: false`，摇不掉——从那里导入哪怕一个纯函数，
  都会把 drizzle-orm 和 @neondatabase/serverless 打进全站客户端 bundle（铃铛挂在 Header）
- **`updateAnnouncement` 里 `undefined` = 不改、`null` = 清空**，不要改回 `??` 合并：
  `??` 会把 null 当成"没传"再回填旧值，于是清空标题/正文永远不生效
- 更新是**单条 UPDATE**，不做先查后写。`published_at` 由 `coalesce(published_at, now)` 保持首发时间；
  拆成两步会让并发保存互相覆盖，最坏留下 `published=true` 而 `published_at` 为 null——
  公开列表按 `isNotNull` 过滤，结果就是"发布了但看不见"
- 铃铛的已读状态存**一个时间戳**（`ms_announcements_read_at`）不是已读 id 数组：
  公告只增不删，数组会一直涨。Header 桌面/移动各挂一个铃铛实例，两者共用模块级 store，
  否则会打两次接口且红点不同步
- **管理员写操作要 `logAdminAction`**（[src/lib/admin-audit.ts](file:///Users/meteor/github/meteor-store/src/lib/admin-audit.ts)）。
  删除类操作在 `detail` 里留内容快照——只记 id 的话，删完既恢复不了也看不出删的是什么
- 审计日志展示条数由 `AUDIT_LOG_PAGE_SIZE` 一处定义，页面文案用 `{count}` 插值，
  别把数字同时写死在服务层、页面和 `messages/*.json`
- 部署顺序是**先执行 `0032` 迁移（`admin_audit_logs` 表 + `users` 的 `totp_*` 三列），
  再部署应用**：`logAdminAction` 已经进了 7 个管理接口，表不在会让后台写操作报错
- **`TOTP_ENC_KEY` 与 `JWT_SECRET` 必须分开**：JWT_SECRET 是泄露后要轮换的量，
  用它派生 TOTP 加密密钥的话，一轮换所有已绑定用户的两步验证全部失效（只能靠恢复码找回）。
  密文带版本前缀，`v2` 用 `TOTP_ENC_KEY`、`v1` 是历史的 JWT_SECRET 派生，解密两个都认。
  **`TOTP_ENC_KEY` 一旦有人绑定过就不能再换**

## 登录与两步验证

登录有三条入口，**它们必须受同一道 MFA 门控**：邮箱密码、微信扫码、以及挑战验证接口本身。

- **新增任何签发 session 的路径时，先检查 `totpEnabled`**。`createSession` 的调用点目前有 6 处，
  漏一处就等于给开了两步验证的账号开一个后门。历史教训：`wechat/callback` 曾直接
  `createSession`，而首次绑定的 `wechat/bind` 是检查的——两条路径不一致最容易漏，
  结果是凡绑过微信的账号都能绕开两步验证。
  `src/app/api/auth/wechat/callback/__tests__/route.test.ts` 把这条钉在 CI 上
- **挑战票走 httpOnly cookie（`ms_mfa_challenge`），不进 URL**。密码登录有 JSON 通道可以直接
  返回 ticket，但微信扫码是浏览器重定向，没有。放 query 会进 access log 与 Referer，
  放 fragment 会进历史记录且要靠 JS 读取（还会引入 hydration 分支）。
  现在页面只收到无害的 `?mfa=1`，`/api/auth/mfa` 自己从 cookie 取票
- **「记住此设备」令牌（`ms_trusted_device`，30 天）绑定 `userId + tokenVersion`**，
  见 [src/lib/trusted-device.ts](file:///Users/meteor/github/meteor-store/src/lib/trusted-device.ts)。
  改密码递增 `tokenVersion`，于是**改密是唯一的批量撤销手段**——没有单独的设备管理页。
  重新绑定 TOTP 不会作废已信任设备，需要清空时改一次密码
- **设备令牌只在真正过了第二因子之后签发**。`/api/auth/mfa` 里有一条「挑战窗口内 MFA 被关闭
  则直接放行」的捷径，那条**不发**令牌，否则关一次 MFA 就能给自己换一张 30 天免检票
- 四种令牌（session / MFA 挑战 / 设备信任 / 邮箱验证）**各用各的派生密钥与 audience**，
  互相不能冒充。`trusted-device.test.ts` 里有一条用 MFA 挑战票冒充设备令牌的用例
- 恢复码 10 个、**一次性消费**（验证成功即从数组移除），目前没有重新生成的入口。
  站内没有自助解锁路径：验证器和恢复码同时丢失时只能直接改库
  （`update users set totp_enabled=false, totp_secret_enc=null, totp_recovery_codes=null`）

## 安全约束

### 所有写接口必须限流

由 `src/app/api/__tests__/rate-limit-coverage.test.ts` 强制：扫描所有 `route.ts`，
有 `POST/PUT/PATCH/DELETE` 就必须调用 `rateLimit()`，豁免要在该测试的 `EXEMPT` 里写明理由。

**新加写接口忘了限流，CI 会红。** 这条约束之前只靠「记得加」维持，结果 login/register
长期完全没有限流——恰好是全站计算最贵的两个端点。需要让多个入口共用同一个限流 key 时，
可调用经该测试显式登记的共享 guard；测试必须同时钉住 Route 调用和 guard 内部的 `rateLimit()`，
不能把共享 helper 当成无条件豁免。

选项怎么选：

| 场景 | 参数 | 理由 |
|------|------|------|
| 身份接口（login/register） | `{ failClosed: true }` | Redis 挂了宁可拒绝，不留「先打挂 Redis 再撞库」的窗口 |
| 普通公开写接口 | `{ fallback: 'memory' }` | 未配 Redis 时至少有单实例限流，不至于完全不设防 |
| 什么都不传 | 未配 Redis 时**完全不限流** | 别这么用 |

登录额外按**邮箱**也限一次——只按 IP 拦不住换 IP 针对同一账号的爆破。

### 其他

- 限流数据在本机 Redis（`REDIS_URL`），直接读写，没有 SDK 的进程内 `ephemeralCache`。删限流 key 即时生效，不需要重启进程；Redis 没配时才退回进程内 Map
- 生产 Redis 是服务器本机 `redis-server`（`/etc/redis.conf`）：只监听 `127.0.0.1`/`::1`，开启 `requirepass` 和 AOF；应用只读 `REDIS_URL`。`deploy-local.sh` 会另开一条 SSH 隧道，让构建期 Pathfinder tombstone 读到同一份数据。
- 密钥不进仓库；`NEXT_PUBLIC_` 前缀的变量会被内联进客户端包，只放公开值（如 Sentry DSN）
- 改 `NEXT_PUBLIC_*` 后**必须重新构建**才生效，不是重启
- **CSP 由 proxy 动态生成**（[src/proxy.ts](file:///Users/meteor/github/meteor-store/src/proxy.ts)），不要回到 `next.config.ts` 写静态 CSP。
  inline 脚本走 nonce + `'strict-dynamic'`，不要再加 `'unsafe-inline'`；
  img-src 会从 `R2_PUBLIC_BASE` 自动注入域名白名单，新加图片源域名时改 proxy，别在响应头里覆盖
- **改密踢会话**靠 `users.token_version`：会话 JWT 携带签发时的版本号，`getSession` 比对当前数据库值，
  不一致即视为过期。改密递增该字段；改昵称/头像**不要**递增——会把其他设备无辜踢下线
- CAPTCHA 答案与防重放状态走本机 Redis（`src/lib/captcha.ts`）：挑战用 GETDEL 原子认领，
  proof 用 SET NX 原子消费。Redis 未配置的开发和测试环境退回进程内 Map；生产必须配置。
- **React 19 `react-hooks/refs` 规则**：不要在渲染期间写 ref（`ref.current = value`），
  会触发 ESLint error。写 ref 必须放进 `useEffect`。EasterEggs 和 MeteorShower 的 `tRef` 已修
- **Hook 调用顺序**：`useCallback`/`useMemo`/`useEffect` 等所有 Hook 必须在任何 `if (...) return` 之前调用，
  条件调用 Hook 会触发 `react-hooks/rules-of-hooks` error

## 经营主体信息（个体工商户合规）

主体信息的唯一数据源是 `src/lib/constants.ts` 的 **`OPERATOR`**。
**i18n 里只放标签文案，不要放主体信息的值**——曾经把值散在 4 个命名空间 × 2 种语言里，
回填时必漏；`[待填写：XXX]` 占位符还因此被挂到线上，管局按「未准确悬挂备案号」驳回过一次。

| 字段 | 展示位置 |
|------|---------|
| `name` 执照名称 | 页脚版权行、`/contact`、`/terms` 第 1 节、`/privacy` 第 1 节 |
| `creditCode` 统一社会信用代码 | `/contact`、`/terms` 第 1 节 |
| `address` 经营地址 | `/contact`、`/terms` 第 1 节、`/privacy` 第 1 节 |
| `icp` ICP 备案号 | 全站页脚，链接 beian.miit.gov.cn |
| `police` 公安备案号 | 全站页脚，链接 beian.mps.gov.cn |
| `jurisdiction` 管辖法院所在地 | `/terms` 第 11 节 |

- **空字符串 = 该项未取得，对应展示行不渲染**。宁可不显示也不要挂占位符：
  管局审核会逐页核对，占位符等于「信息不实」
- **经营者姓名不进这个对象，也不对外公示**。《电子商务法》第 15 条要的是执照信息
  （名称 + 统一社会信用代码），不含经营者姓名
- 页脚版权行用 `copyrightOperator`（品牌 + 主体名），hover 眨眼那行用
  `copyrightOperatorAlt`——**两行都必须带主体名**。next-intl 会把整个消息包
  序列化进页面，任何不含主体的 `©` 字符串都会留在 HTML 源码里，
  管局明确要求「版权所有需与备案主体一致」，已经因此驳回过一次。
  连点 5 次的 toast 是临时提示、不构成版权声明，可以随便玩

- **法律页面共 4 个**：`/privacy`（13 节，PIPL 口径）、`/terms`（12 节）、`/eula`、`/refund`，
  四个页面都在 Footer 的 `legalLinks` 里，也都进了 `sitemap.ts` 的 `staticPages`（自动生成双语条目）
- **注册必须勾选同意**：`AuthForm` 的 `agreed` state 与 captcha 一起门控注册按钮
  （`disabled={loading || (mode === 'register' && (!captcha || !agreed))}`）。
  这是《个人信息保护法》要求的「同意」处理依据，不要改回被动告知文案
- 支付宝商户签约审核会逐项打开这些页面核对，缺页或信息不实是常见驳回原因

## 离线兜底与 PWA

断网时访问站内任意地址会落到 `/offline.html`，里面是流星跑酷小游戏；同一个游戏也嵌在
404 页里。Service Worker 在 [public/sw.js](file:///Users/meteor/github/meteor-store/public/sw.js)，
引擎在 [public/meteor-runner.js](file:///Users/meteor/github/meteor-store/public/meteor-runner.js)。

- **SW 只做导航兜底，不参与内容分发**：`fetch` 只在 `request.mode === 'navigate'` 时介入，
  且永远网络优先；不缓存 `_next/static`、不缓存 API、不缓存任何正常页面。
  「用户卡在旧版本」这个 SW 最经典的坑因此从设计上不存在，缓存版本号也不需要跟
  `deploy-local.sh` 的发布节奏联动。代价是断网时只能玩游戏、不能浏览已访问过的页面——
  彩蛋不值得为此承担缓存一致性风险。**别顺手把缓存范围扩大到「离线也能看文章」**，
  那是另一个量级的工程
- **移除 SW 不能直接删文件**：删了浏览器拿不到新脚本，已注册的旧 SW 会继续存活。
  正确做法写在 `sw.js` 顶部注释里（替换成自注销脚本发布一轮，再删文件）。
  线上出问题的逃生舱是 Console 里跑 `__meteorSwReset()`，由 `ServiceWorkerRegistrar` 挂载
- **SW 只在生产环境注册**：dev 下 Turbopack 自己有一套请求处理，多一层 SW 只会让
  「改了代码没生效」更难排查。本地验证离线效果要 `pnpm build && pnpm start`
- **`manifest.webmanifest` 和 `sw.js` 必须在 proxy matcher 的排除列表里**：
  和 robots.txt / sitemap.xml 同理，被 next-intl 重定向到 `/zh/...` 之后就是 404，
  而两者 404 时都**不报错**——只是安装提示永远不出现、离线兜底页永远装不上
- **`sw.js` / `offline.html` / `meteor-runner.js` / `manifest.webmanifest` 在
  `next.config.ts` 里显式声明了 `max-age=0, must-revalidate`**。Next 默认值本来就够安全，
  但生产是 nginx 反代，反代层给静态文件统一加长缓存很常见——一旦 sw.js 被缓存住，
  用户就卡在旧 Service Worker 上，连「发一版自注销脚本」这个唯一补救手段都推不下去。
  这几个文件路径被互相硬编码引用，没法像 `_next/static` 那样靠内容 hash 做长缓存
- **运行时缓存的 key 用不带 query 的路径**（`new Request(url.pathname)`）：
  要不要缓存是按 `pathname` 判断的，但 `cache.put(req)` 存的是完整 URL——
  带任何查询参数的请求都会各自占一条记录，同一个文件在缓存里堆好几份，
  而离线回退时又只找得到其中一条。install 阶段预缓存用的也是纯路径，两边必须一致
- **改预缓存内容或缓存 key 规则时，`CACHE` 版本号要 +1**，否则 activate 不会清掉
  按旧规则写入的条目
- **引擎是普通脚本，不是 ES module，也不要搬进 `src/`**：`/offline.html` 用 `<script src>`
  直接引，404 页的 React 组件运行时注入同一个文件（CSP 的 `strict-dynamic` 允许受信脚本
  注入子脚本）。一份文件两个入口，既不会代码漂移，也 0 字节进 Next bundle。
  加了 `export` 就会让离线页直接报错
- **`/offline.html` 的文案由引擎按 `navigator.language` 填**：它是一份静态文件，
  服务端给不了两个语言版本。`<html data-mr-auto-lang>` 是开关，节点用 `data-mr-t="键名"` 标记，
  引擎加载时统一替换并回写 `lang`。加文案时 `TEXT.zh` / `TEXT.en` 两边都要写，
  测试会核对键是否对齐、以及页面上用到的键是否都有定义
- **`/offline.html` 零 inline script、样式全内联**：目前 proxy 排除了 `.html` 所以它没有 CSP 头，
  但别依赖这个前提；而它引 `globals.css` 必然 404（产物名带 hash 且不在预缓存里）。
  页面引用的每个同源资源都必须在 `sw.js` 的 `PRECACHE` 里，少一个就是断网时的裂图

### 游戏的内容系统

移植自 `~/github/Imagent X` 完整版（`offline-dino/dino-game-fixed.js`，8020 行）的设计。
**注意那个仓库里有两份脚本**：`dino-game.js` 是 396 行的精简版，只有跳跃和障碍；
真正的设计在 `dino-game-fixed.js` 里。看错版本会得出「原作没有这些」的错误结论。

- **角色的可爱是算出来的**（`drawRunner` 顶部有完整说明）：头占身高 55%、
  眼睛占脸宽 30%、身体是 bezier 收出的蛋形而非圆角矩形、四肢短粗圆头。
  这四条里**眼睛最关键**——小一圈就从「可爱」掉到「简笔画」；眼里三层
  （瞳色底 + 上方大高光 + 下方反光），少了下方那点反光眼神会发死。
  头发分前后两层画才能「包住」脸，单层等大圆会像扣了个碗
- **治愈形态**：角色按收集到的宝石数分五档演变（抑郁 → 治愈中 → 康复中 → 温暖治愈
  → 梦幻光芒），每档有自己的肤色、服色、眼色、嘴型、腮红和光环强度。
  **进度是局内的，死亡重开归零**——沿用原设计，跨局累积会把它变成挂机养成。
  `GEM_GOAL` 定 150（原作 1000，那是配合高频刷宝石的节奏，照搬会让玩家一辈子看不到第二档）
- **形态推进必须在 `update` 里**（`updateForm`），不能只在 `drawRunner` 里算。
  早先挂在绘制里，于是形态成了「画一帧才更新一次」的东西：任何不绘制的路径
  （后台暂停、纯逻辑推进、自动化验证）都会让跃迁被整段跳过，`onForm` 也不会发
- **宝石位置绝不能引诱玩家撞障碍**：地面障碍的宝石铺在「跨过它的跳跃弧线」上，
  吃到宝石等于跳得准，两个目标一致而不是冲突。别改成摆在障碍前后的地面上
- **弧线用真实的跳跃方程取样**（`spawnGemArc` 里 `JUMP_V * f + 0.5 * GRAVITY * f²`），
  不要手画抛物线：一次跳跃的水平距离是 `AIR_FRAMES × speed`（202~470px，随速度变化），
  手画的固定跨度对不上，玩家会直接飞过整条弧线只擦到一两颗。
  测试里有一条「一次时机正确的跳跃能把整条弧线吃完」钉着这件事
- **通关门槛按自动试玩的实测水平标定**（当前平均一局 7600 分 / 158 宝石）。
  照搬原作的数字（10000 宝石 / 100 万米）在本作的速度下永远达不到，整套演出会变成死代码；
  但也不能调成一局必达——通关是彩蛋里的彩蛋。改动力度参数后要重跑试玩重新标定
- **宝石盛宴**（`spawnFeast`）：六种图案（波浪/拱形/心形/螺旋/阶梯/五角星），
  触发时把 `nextGap` 推到图案之后，那一段不生成障碍——玩家一边认图案一边躲障碍，
  两件事都做不好。所有宝石的 y 由 `pushGem` 钳进 `[GROUND_Y-150, GROUND_Y-22]`，
  上界是单跳能够到的最高点，**超出这个范围的宝石画得再好看也只是嘲讽**
- **道具同屏最多一个**（四种共用一个冷却）：效果都是全局性的（加命/吸附/无敌/双倍），
  几个同时生效带来的不是爽快，而是「不知道刚才发生了什么」
- **撞击后有命就重生，且必须把撞上的那个障碍清掉**：不清的话重生后角色还站在它身上，
  无敌一结束立刻再撞一次，连续掉命而玩家没有任何反应机会
- **三种结局的立意有条统一的线：玩家是陪伴者，不是拯救者**。整个页面的框架是
  「陪它跑一段」，所以文案主语是「它」，玩家只是见证和陪着——写成「你真棒」
  「你战胜了」会把这层关系拧掉。也刻意不下结论、不讲道理，只描述一件具体的事。
  副标题里的数字用**实际收集数**（`{gems}` / `{n}`）而不是门槛常量：门槛会调，
  而「你捡了多少」永远是真的
- **通关演出用聚光而不是泛白**：早先整屏铺一层白，和上面那层暗色文字覆盖层
  叠成中灰，白字压在灰底上读不清。现在是中心提亮、四周压暗的径向渐变，
  文字落在下方暗区上
- **三种通关结局**（`checkVictory`）：攒满 99 条命 / 分数到 30000 / 集够 2000 宝石。
  `victoryType` 一旦有值就不再判定，否则同一局达成第二个条件会把演出打断重放。
  **演出只画视觉，文字走 `onVictory` 回调**——三种结局各有标题和副标题，
  写进 canvas 就得在引擎里塞一份 i18n；现在离线页用引擎的 `TEXT`，404 页用 next-intl
- **演出期间要跳过常规的 `drawRunner`**：演出会把角色搬到画面中央重画，
  不跳过的话原位置会留一个「分身」
- **`victory` 和 `running` 一样要恢复帧循环**：演出靠 rAF 推进，
  `visibilitychange` 和 `tick` 里只判 `running` 的话，演出期间切一次后台回来，
  画面会永久停在那一帧
- **生命/宝石/治愈进度/道具都画在 canvas 里，读屏软件拿不到**，
  所以关键变化要写进一个 `sr-only` 的 live region（两个入口各有一份）。
  只播「变化」不播「状态」——每帧播分数会让读屏用户没法听别的。
  React 侧要存**结构化数据**而不是译好的字符串：在 effect 里用翻译函数会被
  exhaustive-deps 要求把它加进依赖，于是游戏实例的生命周期被拴在 i18n 上下文上，
  上下文一变就销毁重建。
  （**更正**：早先这里写的是「翻译函数每次渲染都是新的」，不准确——
  实测 `use-intl@4.13.4` 的 `useTranslations` 内部是 `useMemo`，
  只要 IntlProvider 的 props 不变，`t` 的引用是稳定的，
  放进 `useCallback`/`useEffect` 依赖不会造成每次渲染重跑。
  该避免的理由是上面那条耦合，不是引用不稳定。）
- **`COLORS` 里删颜色时必须同步所有引用**：canvas 的 `fillStyle` 被赋成 `undefined`
  时**不报错**，只是保持上一个颜色，画面会静默画错色。测试里有一条交叉核对定义与引用

### 游戏的几何是算出来的，不是调出来的

`src/lib/__tests__/meteor-runner-engine.test.ts` 把下面几条钉在 CI 上。改跳跃手感、
障碍尺寸、碰撞 pad 之前先读这一节——**这些参数彼此咬合，单独改一个不会报错，
只会让某个操作悄悄失去意义**。

- **画布 640×300、地平线 250、角色 44×58**。从 640×200 放大时**只动了垂直方向**：
  障碍间距是按「滞空帧数 × speed」反推的，与画布宽度无关，所以水平几何一个数都没改，
  也不用重新验证可解性。垂直放大是为了让角色有 58px——它由十几个部件组成
  （头/发/眼/耳/触角/腮红/嘴/服装/背包/鞋），30px 根本画不下。
  跳跃参数按「滞空帧数不变、高度 ×1.5」重解了一遍：`GRAVITY` 0.62→0.93、
  `JUMP_V` −11.2→−16.8，手感不变而空间放大
- **飞行障碍固定 `y = GROUND_Y - 68`**：判定盒必须「站着撞得到、蹲下撞不到」，
  否则下蹲就是白给的操作。这个数由角色站立/下蹲高度和 `hit()` 的 4px 内缩共同决定，
  改动 `FLY_BOB`、角色高度、pad 任意一个都要重算。
  历史教训：最初两档飞行高度（`-46` / `-74`）**都不构成威胁**——低空站着就能过，
  高空则是站着必过、一跳必死，而它与地面障碍的最小间距小于一次跳跃的滞空距离，
  会排出「必须同时跳和不跳」的无解组合。现在只保留一档
- **下蹲时必须重新贴地**：`update` 里的落地判定写成 `if (r.onGround || r.y + r.h >= GROUND_Y)`。
  少了 `r.onGround ||`，角色变矮后 y 不动，等于只把腿收了、判定盒上沿还在站立高度，
  蹲下永远躲不开任何东西
- **障碍最小间距按滞空距离反推**：`AIR_FRAMES * speed * 0.72 + 42`，其中
  `AIR_FRAMES = 2 * |JUMP_V| / GRAVITY`。跳跃期间玩家完全没有控制权，下一个障碍若落进
  滞空距离内就是无解。历史教训：曾写成 `62 + speed * 13`（速度 5.6 时约 137px），
  而当时滞空距离是 202px，「跳过一个高障碍后必死」会稳定出现，自动试玩活不过 400 分；
  改成按滞空反推后同一个 AI 能跑到 2500~11000 分
- **触屏的下蹲入口是画面下部 1/3**（`localY > 0.62`）：飞行障碍从 200 分开始出现，
  而触屏没有 ↓ 键。少了这个分区，手机玩家会卡死在 200 分且完全不知道原因。
  `pointerup` 和 `pointercancel` 都要复位，否则手指移出画布再松开会让角色一直蹲着
- **二段跳存在，但 `AIR_FRAMES` 只按单跳算，别把 `SECOND_JUMP_V` 掺进去**。
  二段跳最坏能滞空 60+ 帧，按它反推间距的话障碍会稀疏到无聊。判据是「单跳能不能过」
  ——能过就有解；二段跳是玩家主动用的额外能力，用砸了属于操作失误，何况还有
  `DUCK_GRAVITY`（空中按 ↓ 快速下坠）可以救。自动试玩验证过：只用单跳平均 3600 分，
  会用二段跳平均 9900 分，两者都不会撞上无解组合
- **三段输入：跳 → 二段跳 → 滑翔**（`MAX_JUMPS = 3`，沿用原作 maxJumps=3、
  第三次为滑翔的设计）。滑翔只减缓下落、不提供升力，且**有帧数上限**
  （`GLIDE_FRAMES`，落地重置）——没有上限的话游戏会从跑酷变成「一直飘着」，
  障碍全失去意义。要按住才持续，松开立刻结束。
  **间距公式仍然只按单跳滞空反推**，二段跳和滑翔都不算进去：它们是玩家主动选择的
  能力，用砸了属于操作失误。自动试玩验证过——只用单跳平均 10500 分（最低 7100，
  可解性没问题）；滑翔用得好 11300 分、无脑乱用 8200 分，差 38%，
  是个需要判断的能力而不是无脑收益
- **可变跳跃高度**（松键截断上升，`JUMP_CUT`）只会让滞空**变短**，最大值仍是满按那次，
  所以它对间距公式完全无害。再加别的「空中滞留」类能力时，先分清是哪一类
- **起跑入场（`runner.intro`）期间 `update` 直接 return**：不判碰撞、不生成障碍、不计分。
  这是有意的无敌期，改动时注意别让它变成「入场时被生成的障碍撞死」
- **死亡后的重开判断必须用时间戳，不能用帧数**。state 变成 `over` 之后 tick 不再排下一帧、
  update 直接 return，`frame` 永远冻结在死亡那一刻——用 `frame - deadAt` 判断的话差值恒为 0，
  玩家撞一次之后只能刷新页面。这个 bug 上线前才被发现，因为所有自动化验证都是直接调
  `start()` 重开的，绕过了这条路径
- **键盘监听绑在 canvas 上，不绑 window**，配合 `tabindex=0` 只在画布获得焦点时接管。
  绑 window 的话，404 页里游戏只是页面的一部分，玩家想用空格翻页会被 `preventDefault` 吞掉。
  `role` 用 `application` 不用 `img`——可交互的东西报成图片，读屏软件不会转发按键。
  `pointerdown` 里要手动 `focus()`，因为那里调了 `preventDefault`，浏览器默认的聚焦被阻止了
- **`window` 上的 `pointerup` 只认自己记下的 `pointerId`**：手指可能移出画布才松开，
  所以必须绑 window；但不过滤的话，玩家在页面别处点一下松手会把正在上升的跳跃截断
- **画布分辨率跟随实际显示尺寸**（`getBoundingClientRect` × dpr），并由 ResizeObserver
  维护。只按逻辑尺寸设一次的话，响应式宽度在宽屏上会被拉伸到 900+px 而渲染分辨率还停在
  640，结果就是糊。文档隐藏期间 ResizeObserver 不派发，所以 `visibilitychange` 回前台时
  要主动校正一次
- **帧循环里包了 try/catch**：异常会让 rAF 链直接断掉，表现是画面定格、按键没反应，
  玩家完全不知道发生了什么。兜住后当作一次「撞车」结束本局，至少重启图标会亮，能自己重开
- **地面起伏、星云、极光、背景流星、月相全是纯装饰**，一个都不参与碰撞；
  视觉阶段（`PHASES`）也**不改变任何速度或碰撞参数**——难度曲线只由 `speed` 一条线控制。
  让地面跟着起伏会冒出「踩在坡上却判定悬空」这类问题，而这个游戏的乐趣完全不在地形

### 三个入口

| 入口 | 到达方式 |
|------|----------|
| `/offline.html` | 直接访问；页脚「它还在跑」也指向这里 |
| 404 页 | 访问任何不存在的路径 |
| 断网兜底 | 断网时访问站内任意地址，由 SW 兜到 `/offline.html` |

- **页脚那个链接必须是原生 `<a>`**，不能换成 next-intl 的 `Link`：
  `/offline.html` 是 `public/` 下的静态文件，`Link` 会加上 locale 前缀变成
  `/zh/offline.html`，那是个 404——而且是个安静的 404，页脚链接没人天天点，
  坏很久也不会有人报。测试钉住了这条
- **`/offline.html` 有两套文案，按 `navigator.onLine` 选**：断网时说「你离线了」，
  直接访问时说「陪它跑一段」。网通着还写「你离线了」会让人以为站点出了问题。
  加文案时 `xxxOnline` 存在就必须有 `xxx` 兜底，否则在线分支缺失会显示空白

### 404 页本身

`[locale]/[...rest]/page.tsx` 这个 catch-all **是 `[locale]/not-found.tsx` 生效的前提**，
不是可选优化：没有它，Next 的路由解析在匹配不到任何 segment 时就失败了，压根进不了
`[locale]` 段，于是回退到框架内置的黑屏 404——站内自定义的 404 页从来不会被看到
（这个状态在线上持续过一段时间）。

**已知未修**：`notFound()` 触发的页面目前返回 HTTP 200 而不是 404（软 404），
`/products/{不存在}`、`/blog/p/{不存在}` 也一样，是全站既存行为。对 SEO 不利，
搜索引擎会把这些页面当正常内容收录，需要时单独处理。

## 收录与 canonical

站点长期搜不到的直接原因是**从没在站长平台提交过**，但技术上也有一份自己制造的重复内容。
两条都要治，先记住这一条：

- **规范主机名是 `www.imagentx.top`，唯一数据源是 `src/lib/constants.ts` 的 `SITE_URL`。**
  非 www 由 `deploy/nginx.conf` 里一个独立 server 块 301 过来。**改主机名要同时改这两处**——
  canonical 指向一个会 301 的地址等于自相矛盾，`src/lib/__tests__/seo.test.ts` 钉住了这条。
  历史教训：两个主机名曾写在同一个 server 块里，于是每个页面都有 www / 非 www 两个
  都返回 200 的地址，再乘以 `/zh` `/en` 就是四份重复内容，而当时全站没有一条 canonical
- **canonical 与 hreflang 只有一个出口：`[locale]/layout.tsx` 的 `<head>`**，
  路径由 proxy 注入的 `x-pathname` 请求头算出（`buildAlternateUrls`）。
  **不要改用 `generateMetadata` 的 `alternates`**：Next 的 metadata 按字段浅合并，
  任何页面只要声明了自己的 `alternates`（博客几个页面就用它挂 RSS 的 `types`），
  就会把布局那一层整个顶掉，canonical **静默消失**。也不要在页面里再声明一份，
  两处规则一旦漂移，搜索引擎遇到矛盾的 canonical 会两条都忽略
- **`routing.ts` 的 `alternateLinks: false` 别删**：next-intl 默认下发 hreflang 的
  `Link` 响应头，但它按**请求的 host** 生成地址（从非 www 进来就发一组非 www 的），
  `x-default` 还指向不带语言前缀的路径——那个地址必然 307。和 HTML 里那套并存就是互相矛盾
- **软 404 仍未修**：`notFound()` 返回 200 而不是 404，`/products/{不存在}` 等同理。
  已排除的猜想见 `[locale]/[...rest]/page.tsx` 的注释（Suspense、自定义 not-found 都不是原因，
  也不是 catch-all 特有）。目前靠 catch-all 上的 `noindex` 挡住「垃圾页被收录」这一层
- **主动推送**：`src/lib/search-ping.ts`，发布内容时由 `revalidatePublishedPaths()` 顺手推
  博客列表页（不 await、不抛异常——推送失败不该把一次成功的发布变成 500）。
  批量推 sitemap 用 `scripts/submit-urls.mjs`，**默认 dry-run**：百度推送配额按天算，
  手滑跑两遍就把当天额度花在重复地址上了。`INDEXNOW_KEY` / `BAIDU_PUSH_TOKEN` 没配就整体空转
- **百度推送有三个坑，2026-08 接入时逐个踩过**：①**接口只有 http**，`data.zz.baidu.com`
  的 443 上是百度主站那张通配符证书（`*.baidu.com` 匹配不到三级域名），
  改成 https 直接 `ERR_TLS_CERT_ALTNAME_INVALID`；②**`site` 参数不能 percent-encode**，
  百度拿它按字面匹配后台登记的站点，编码后返回 400 `site init fail`；
  ③**新站每天只有 10 条配额**（响应里的 `remain` 就是当天余额），随收录量增长才涨。
  所以全量推只推 IndexNow（`--only=indexnow`，一次收 664 条没问题），
  百度用 `--only=baidu --filter=/zh/ --limit=8` 把配额花在它真正会收的中文页上
- **IndexNow 的 `SiteVerificationNotCompleted` 不是密钥配错了**，别去改 `INDEXNOW_KEY`：
  它没法给一个 Bing 从没收录过的域名做自举。2026-08 首次接入时排查过——密钥文件对 bingbot
  返回 200 + `text/plain`、内容与环境变量逐字节一致、robots.txt 也没挡，等 10 分钟重试依然 403。
  得先在 Bing Webmaster Tools 里把站点登记验证掉，之后原样重跑就通

## 验证与 CI

`.github/workflows/ci.yml` 在 push 到 main 和所有 PR 上跑：

```bash
pnpm exec tsc --noEmit      # 类型
pnpm exec eslint src        # 0 error
pnpm test                   # vitest
pnpm build                  # 构建
```

改完至少跑 `pnpm test` 和 `pnpm build`。注意 **`pnpm build` 会覆盖 `.next`，跑完 dev server 要重启**。

## 待触发的事项（现在别做）

| 事项 | 触发信号 |
|------|----------|
| 分页与归档 | 文章超过 20 篇 |
| 话题提议后台页 | 收到第一条真实提议（现在只发邮件通知） |
| `series` 字段 | 辩论区真的开始成对写正反两篇 |
| 标签筛选/搜索、博客全文搜索 | 标签超过 30 个，或文章超过 20 篇。现在 18 个标签一屏放得下 |
| `posts.author_id` 加外键 | 出现孤儿投稿（作者注销但文章还在）时再说 |
| 给所有表加外键约束 | 出现孤儿评论/点赞/收藏/举报记录时。当前全站无外键,设计上已预期 |
| 评论树形查询优化 | 评论量增长后服务端按层级返回,加 `parentId` 索引 |
| /admin/comments 也加举报联动入口 | 评论量大后,目前仅 /admin/posts 有,且评论侧已有逐条举报按钮 |
| Pass 续费流程（到期自动续/一键续费） | 当前支付宝/微信都是单次付款不是代扣,到期后是**静默失效**;提醒已上线,续费入口还没做 |
| 发新版安装包 | 已登记产品使用后台“产品更新”检查并确认同步；实际版本以有效运行目录为准，静态基线仍为 statux 0.4.3、xisland 1.13.0、xnook 1.3.16、duocast 0.1.1。新增产品/平台再扩展固定来源与现有下载条目，不按文件名另造下载 ID |
| 实验室产品恢复收费 | 实验室七款想重新收费时,把 `originalPrice` 挪回 `price` 即可——但先想清楚它是否该回到主线:实验室的定位就是不收钱。`product-tracks.test.ts` 会拦住「留在 lab 却带价格」的组合 |

**已完成的待办**（从上表移除,留作记录）：
- ✅ 阅读进度条（`BlogReadingProgress` 已上线,挂在 `/blog/[slug]` 和 `/blog/p/[id]`）
- ✅ 投稿的编辑与撤回（`updatePost`/`withdrawPost`/`deletePost` + `PostRowActions`）
- ✅ 评论（`comments` 表 + `CommentSection` + `/api/comments` + `/admin/comments` 审核页）
- ✅ `/eula` 和 `/refund` 页面（已创建,Footer 链接有效）
- ✅ 管理员越权编辑投稿（`asAdmin` 参数 + `/blog/submit?id=&admin=1`）
- ✅ 博客收藏功能（`post_favorites` 表 + `/api/blog/favorites` + `/blog/favorites` 页）
- ✅ `feedback`/`topics/propose` 输入净化统一（抽 `src/lib/sanitize.ts` 的 `sanitizeUserInput`,旧 `sanitizeInput` re-export 标 @deprecated）
- ✅ 用户协议 UGC 条款（EULA 第 8 节:8.1 内容授权 / 8.2 内容责任 / 8.3 审核与下架;提交表单与评论输入区加入「提交即同意」链接到 /eula）
- ✅ Pass 到期提醒（`notifyExpiringPasses` + `/api/cron/pass-expiry` + `pass_reminders` 表唯一索引保证幂等）。
  **注意「代码有」不等于「会触发」**：这条曾在这里挂着 ✅ 一个月，而服务器上既没有调度器打它、
  接口读的 `PASS_EXPIRY_CRON_SECRET` 也从没配进 `.env.production`——一封提醒都没发出去。
  现已改为与其它 cron 共用 `PATHFINDER_CRON_SECRET`，调度走 `scripts/pass-expiry-cron.mjs`。
  `src/app/api/cron/__tests__/cron-secret.test.ts` 钉住「cron 路由只许用这一个密钥变量」
- ✅ 后台订单状态流转（paid → refunded）：`refundOrder` + `/api/admin/commerce` 的 `refund-order`（原路退款 + 撤销授权码）；出现第一笔真实退款时按流程走一遍验证
- ✅ 修完全部 `react-hooks/set-state-in-effect` warning（实际 15 处,非原记的 7 处）,`eslint.config.mjs` 的 warn 覆盖已删,恢复为 error。改法:`useSyncExternalStore` 用于 matchMedia/深夜判定/locale/random quip 等外部状态;"渲染期调整状态"用于依赖变化重置派生状态(SpotlightSearch/InviteCodeManager/TerminalSection);fetch-on-mount 改用内联 fetch + `.then()` 回调,setState 全部异步,并保留事件处理器用的 `fetchXxx` wrapper

**开放 UGC 前还没做的合规项**：（已全部完成）用户协议 UGC 条款、举报入口均已上线。

---

## 工作流程

1. **使用 GSD 管理项目**
   - `/gsd-new-project --auto` - 初始化项目
   - `/gsd-plan-phase N` - 规划阶段
   - `/gsd-execute-phase` - 执行阶段

2. **设计审查流程**
   - 使用 `ui-review` 审查 UI
   - 使用 `ux-optimizer` 优化 UX
   - 使用 `frontend-design` 验证设计系统

3. **代码质量保证**
   - 使用 `react-patterns` 确保 React 最佳实践
   - 使用 `performance-optimization` 优化性能
   - 使用 `frontend-excellence` 确保代码质量

## Node 运行时

**服务器跑 Node v22.23.2，装在 `/usr/local/lib/nodejs/`，不是 rpm 包。**

```
/usr/local/bin/node -> /usr/local/lib/nodejs/node-v22.23.2-linux-x64/bin/node   ← 实际在用
/usr/bin/node                                                                    ← Node 20.20.2（NodeSource rpm），保留作回滚
```

`/usr/local/bin` 在 PATH 里排在 `/usr/bin` 前面，所以 `node` 命令自动解析到新版。
`engines: node >=22.0.0` 声明在 package.json，三个 GitHub workflow 与本地也统一在 22——
**四处版本要一起动**，此前本地 22 构建、服务器 20 运行的不一致就是这么来的。

- **为什么不用 rpm**：NodeSource 的仓库对这台机器只有 **4.6 KB/s**（35MB 的包要跑两小时），
  而阿里云、清华都**没有** nodesource 镜像。二进制 tarball 走
  `https://mirrors.aliyun.com/nodejs-release/` 实测 **16.9 MB/s**，1.6 秒下完，
  并用同目录的 `SHASUMS256.txt` 校验过
- **升级 Node 之后 `pm2 update` 不够**：它只重启 daemon，应用的 interpreter 是记在进程
  配置里的，重启会沿用旧值——实测 daemon 已经是 22 了而应用进程仍挂在 `/usr/bin/node` 上。
  必须 `pm2 delete meteor-store && pm2 start ecosystem.config.cjs && pm2 save` 重建配置。
  验证方式是读 `/proc/<pid>/exe`，别只看 `pm2 describe` 的字段
- **`pnpm` 和 `pm2` 装在 `/usr/lib/node_modules/`，不属于任何 rpm 包**，靠 shebang 找 PATH
  里的 node，所以换 node 之后要逐个验证还能跑——**部署脚本依赖 pnpm，pm2 挂了应用就管不了**
- 回滚：删掉 `/usr/local/bin/{node,npm,npx}` 三个符号链接，PATH 自动落回 `/usr/bin/node`
  的 20.20.2，再 `pm2 delete` + `pm2 start` 重建即可
- 升级动机：`@aws-sdk` 从 2027 年 1 月起要求 Node ≥22（R2 上传用到它）

## 数据库（自建 PostgreSQL 18）

2026-09-02 从 Neon 迁过来，**与应用同机**，跑在阿里云那台 1.8G 内存的机器上。

| | |
|---|---|
| 版本 | PostgreSQL 18.6（PGDG 源），UTF8 |
| 监听 | **仅 127.0.0.1 / ::1**，不对公网开放 |
| 库 / 角色 | `meteor_store` / `meteor_store` |
| 密码 | `/root/.pg-meteor-store-pw`（权限 600），**不进仓库、不进 crontab** |
| 配置 | `/var/lib/pgsql/18/data/postgresql.conf`，原始副本在同目录 `.orig` |
| 参数 | `shared_buffers=128MB`、`max_connections=30`、`work_mem=4MB`（整库仅 36MB，全装得下） |
| 实测占用 | postgres 全部进程合计约 **93MB** |
| 服务 | `systemctl {status,restart} postgresql-18`，已设开机自启 |

- **驱动是 `drizzle-orm/node-postgres` + `pg.Pool`，不是 neon-http**（见
  `src/lib/db/index.ts`）。neon-http 走 HTTP、只能连 Neon。连接池上限 10，
  服务端 30，留余量给 pg_dump 与手工 psql
- **池上必须挂 `error` 监听**：空闲连接被服务端切断时 pg 会在池上抛错，
  不监听就是未捕获异常，会直接带崩整个 Node 进程
- **事务现在可用了，但不要去重写既有代码**。「复合主键兜底并发」「条件更新防竞态」
  「单条 CTE 原子写入」当初是为绕开 Neon HTTP 无事务而设计的，它们本身就是更稳的
  做法，改成事务没有收益，只有大面积回归的风险
- **手动运维脚本的驱动已全部迁完**（2026-09-06 核实：仓库里没有任何文件再 import
  `@neondatabase/serverless`）。统一走 `scripts/lib/pg-sql.mjs` 的 `createSql()`——
  它保持 `neon()` 的调用形状（标签模板 + `.query()`，都返回 rows），所以脚本正文没动过。
  `backfill-article-summaries.mts` 例外，直接用 `pg.Client`。
  **写新脚本时用 `createSql`，别再照着老代码抄 `neon()`**：那个驱动走 HTTP，只能连 Neon。
  四个打本机 HTTP 接口的 cron 脚本不涉及驱动；**但 `recheck-pathfinder-issues.mjs`
  是直连数据库的**（它也在 cron 里，见下面的计划任务一节），改驱动时别漏掉它
- **接受了单点故障**：数据库与应用同机，机器挂了就是全站挂，不再有「Neon 挂了
  首页还在」的降级余地。换来的是不受任何流量配额约束、出网流量归零。
  代价由每日备份兜底（见下一节），**所以那个 cron 绝对不能停**
- 手工连库：

  ```bash
  PGPASSWORD=$(cat /root/.pg-meteor-store-pw) \
    /usr/pgsql-18/bin/psql -h 127.0.0.1 -U meteor_store -d meteor_store
  ```

- 回滚到 Neon 的退路还在：`/var/www/meteor-store/.env.production.bak-neon-20260902`
  存着原连接串，但 Neon Free 的配额问题依旧，只应作为应急

## 服务器计划任务

**全部调度都在 root 的 crontab 里**（`crontab -l`），没有 systemd timer、没有 `/etc/cron.d`。
改动前先 `crontab -l > 备份`，历史备份在 `/root/crontab.bak-*`。

| 时间 | 任务 | 脚本 | node |
|------|------|------|------|
| 每分钟 | 健康检测与站内管理员提醒（flock保护） | `health-check.mjs` | `/usr/local/bin/node` |
| 每小时 :27 | Pathfinder 抓取同步 | `pathfinder-sync-cron.mjs` | `/usr/local/bin/node` |
| 每天 03:40 | 数据库备份（+ R2 异地副本） | `backup-db.sh` | — |
| 每天 04:13 | 回查开源 issue 是否已关闭，归档失效条目 | `recheck-pathfinder-issues.mjs --apply --quiet` | **`/usr/local/bin/node`** |
| 每天 08:40 首次、09:10 补跑及 09:40–23:40 每小时 | 每日一新自动生成发布 | `daily-cron.mjs generate` | `/usr/local/bin/node` |
| 每天 08:10、14:10 | 硕士官网同步并自动发布 | `masters-sync-cron.mjs` | `/usr/local/bin/node` |
| 每天 09:00、15:00 | 硕士申请截止提醒 | `masters-deadlines-cron.mjs` | `/usr/local/bin/node` |
| 每天 09:17 | Pathfinder 截止提醒 | `pathfinder-deadlines-cron.mjs` | `/usr/local/bin/node` |
| 每天 09:30 | 每日一新提醒快照 | `daily-cron.mjs remind` | `/usr/local/bin/node` |
| 每天 09:37 | 管理员待办摘要 | `admin-digest-cron.mjs` | `/usr/local/bin/node` |
| 每天 09:52 | Meteor Pass 到期提醒 | `pass-expiry-cron.mjs` | `/usr/local/bin/node` |

- 2026-10-22 已安装分钟级健康检测；私有状态在 `data/monitoring/health.json`，目录700/文件600。连续3次失败记一次故障、恢复记一次，只有管理员接口/页面/铃铛可见，不外发消息。同机宕机期间站内提醒需恢复后查看；详见 `docs/process/monitoring.md`。
- 上表时间均为北京时间。2026-10-15 已在广州生产机安装每日一新与硕士申请任务，
  并撤下旧 `pathfinder-digest-cron.mjs` 全站日报广播；原有 Pathfinder 抓取继续运行。
- **迁机后 Node 调度统一使用 `/usr/local/bin/node`（22.23.2），不要恢复旧 `/usr/bin/node` 写法**。
  `recheck` import 了 `actionable.ts`，需要 `--experimental-strip-types`；旧机 `/usr/bin/node`
  为 Node 20.20.2，会报 `bad option` 退出。
  另外配 `--disable-warning=MODULE_TYPELESS_PACKAGE_JSON`：不加的话每晚往 syslog
  写 4 行「Reparsing as ES module」，正好抵消掉「一行 JSON 摘要」的意义
- `recheck` 直接连接数据库；Pathfinder、每日一新和硕士申请的 HTTP 包装脚本
  请求 `127.0.0.1:3000`，数据库访问在应用服务内完成。数据库备份另走 `pg_dump`。
- 每条都套 `flock -n`：跑过头时下一轮直接跳过，而不是叠着跑
- 密钥一律走 `--env-file=/var/www/meteor-store/.env.production`，**不写进 crontab**——
  `ps` 看得到命令行，crontab 还会被备份到别处
- 查日志：`journalctl -t <tag> --since today`，tag 就是各行 `logger -t` 后面那个
- **「代码写了」不等于「会跑」**。Pass 到期提醒的接口 2026-08-07 就上线并在
  AGENTS.md 里挂着 ✅，但既没有调度器打它、密钥变量也从没配进 `.env.production`，
  整整一个月一封提醒都没发出去（2026-09-06 才发现并修）。
  **新增 cron 接口时，把这张表和 crontab 一起改**，别只写代码


## 数据库备份

**每天 03:40 由服务器 cron 自动备份**，脚本是
[scripts/backup-db.sh](file:///Users/meteor/github/meteor-store/scripts/backup-db.sh)，
产物在服务器 `/var/backups/meteor-store/`，保留 14 天。

```
40 3 * * * /usr/bin/flock -n /run/lock/meteor-db-backup.lock \
  /bin/bash /var/www/meteor-store/scripts/backup-db.sh 2>&1 | /usr/bin/logger -t meteor-db-backup
```

查日志：`journalctl -t meteor-db-backup --since today`。
连接串由脚本自己从 `../.env.production` 里 **sed 出 DATABASE_URL 那一行**——
不 source 整个文件，那会执行文件内容并把一堆无关密钥灌进环境。

- **为什么有它**：2026-09-01 Neon 出网配额被打满，SQL over HTTP 与 TCP 两条通道
  同时返回 402 约 23 小时，那时才发现**一份备份都没有**——25 笔订单、4 个用户、
  19 篇投稿只存在于一个够不着的地方。备份防的是「够不着 / 删错了 / 账号出问题」
  这一整类事，和用哪家数据库无关
- **先写 `.partial` 再原子改名，绝不让 pg_dump 直接写最终路径**。
  `pg_dump -f` 在启动瞬间就截断目标文件：直接写最终名的话，一次失败的备份
  （网络断、配额超、磁盘满）会把同名的上一份好备份截成 0 字节，而目录里文件还在、
  大小要点开才看得出来。**这是实测踩出来的**——同一分钟内跑两次，第二次失败把
  第一次 320K 的备份毁成 0 字节。文件名时间戳也因此从分钟精度改到秒
- **校验不过一律丢弃**：要能被 `pg_restore -l` 读出目录，且 users / orders / posts /
  license_keys 四张表都在，缺一张就拒收并非零退出。静默失败的备份比没有备份更危险，
  它给的是虚假的安全感。清理旧备份放在校验通过**之后**，否则一次失败会连旧的一起删
- **只跑备份不跑恢复 = 没有备份**。上面那个 0 字节的 bug，正是靠真的还原一次才发现的。
  改动脚本后要再走一遍：起个临时 PG 18 → `pg_restore` → 逐表核对行数
### R2 异地副本

本地备份完成并**校验通过之后**，`backup-db.sh` 会调
[scripts/backup-to-r2.mjs](file:///Users/meteor/github/meteor-store/scripts/backup-to-r2.mjs)
传一份到 R2 的 `db-backups/` 前缀，保留天数与本地一致。

- **为什么要有**：迁到自建 PG 之后，应用与数据库已经是同一个单点。本地备份防得了
  「删错了 / 写坏了」，防不了「这台机器整体没了」
- **绝不能进 `R2_BUCKET`**：那个桶绑了公开域名（`R2_PUBLIC_BASE`），对象公开可读，
  而备份里有全部用户邮箱、密码哈希、订单与授权码。脚本只认私有桶——优先
  `R2_BACKUP_BUCKET`，否则回落到 `R2_RELEASE_BUCKET`；**两者都缺时拒绝执行**，
  桶名等于 `R2_BUCKET` 时同样拒绝。想要独立备份桶只需加一个环境变量，代码不动
- 上传后立刻 `HeadObject` 回读大小核对：PUT 返回 200 不代表对象落盘时是完整的
- R2 侧的过期清理放在**上传成功之后**。顺序反了的话，一次上传失败会把远端旧备份
  也清掉，本地和远端同时变空
- **上传失败不让整个备份失败**：本地那份已经写好并校验过，异地副本是加固不是前提。
  失败会往 stderr 留告警，cron 下进 syslog
- 容量：2026-09-02 实测 R2 已用 113 MB（安装包，占免费额度 1.13%），
  一份备份 276KB，每天一份存十年也用不到 10 GB 免费额度的 11%
- **做过一次完整的灾难恢复演练**：从 R2 下载 → `pg_restore` 到临时库 → 逐表核对，
  users 4 / orders 25 / posts 19 全部正确。改动备份链路后应重做一次

- 恢复到本地临时实例核对的方法：

  ```bash
  initdb -D /tmp/pg18 -E UTF8 --locale=C -U postgres      # macOS 上需 LC_ALL=C，否则报 multithreaded
  pg_ctl -D /tmp/pg18 -o "-p 55433 -c listen_addresses=127.0.0.1 -c unix_socket_directories=''" start
  createdb -h 127.0.0.1 -p 55433 -U postgres restoretest
  pg_restore -h 127.0.0.1 -p 55433 -U postgres -d restoretest --no-owner --no-privileges <备份>
  ```

### 服务器装 PostgreSQL 客户端的两个坑

pg_dump 的版本**必须不低于服务端**，否则直接拒绝连接。装 PGDG 官方仓库时：

- **`$releasever` 在 Alibaba Cloud Linux 3 上是 `3` 不是 `8`**，PGDG 的 repo 文件会拼出
  `.../redhat/rhel-3-x86_64/...` 这种 404 路径。装完 `pgdg-redhat-repo` 后要
  `sed -i 's/$releasever/8/g' /etc/yum.repos.d/pgdg-redhat-all.repo`
- **服务器到 `download.postgresql.org` 实测只有 85 B/s**，metadata 都拉不完。
  把 baseurl 换成 `https://mirrors.aliyun.com/postgresql/repos/yum`（实测 31 KB/s）。
  **换镜像之后更不能加 `--nogpgcheck`**——那等于同时放弃来源和签名两道保障；
  PGDG 的 GPG key 随仓库包一起装好了，正常 `dnf install postgresql18` 能验证通过

## 部署配置

- **平台**: 应用与 PostgreSQL 已迁至阿里云广州 `8.138.218.165`；2026-10-08 切换时旧河源 `47.120.20.26`
  暂留 nginx HTTPS 转发，旧应用、数据库和定时任务已停用。当天已将
  `www` 与主域名 `@` 的 A 记录都切换到新机，并通过两台权威 DNS 核验。
  新机为 nginx 1.24 反代 + PM2 跑 `next start`。
  **不是 Vercel** —— 线上响应头是 `server: nginx`，2026-08 实测确认
- **迁移回退边界**：旧河源服务器原计划保留至 2026-10-13 到期前，当前是否已释放需另行核验；新机已有写入后，
  回退前必须先停写并同步新增数据，不能只改 DNS 回到旧库。
- **域名**: imagentx.top
- **部署方式**: **push 到 main 不会自动部署**。服务器只有 2G 内存，`pnpm build` 会 OOM，
  所以构建放在本地：`bash deploy/deploy-local.sh`（本地构建 → 上传 `.next` → 重启 PM2）。
  `.github/workflows/deploy.yml` 是 `workflow_dispatch` 手动触发的备选路径，不由 push 触发
- 发布构建统一经过`deploy/build-verified.sh`：只读数据库预检、构建进程`METEOR_BUILD_DB_POOL_SIZE=2`、静态页并发1。正常运行未设置该变量时每池仍10；不要把构建变量写进生产环境。构建退出非零或日志出现数据库查询失败/内容降级均须停止上传，已有BUILD_ID或sitemap也不能放行。备用Workflow没有可用只读数据库通道时应明确停止，不发布空数据；其通道配置不在本次本机发布范围。
- **构建机的 `.next/cache` 绝不上生产**（`deploy-local.sh` 已 `--exclude='.next/cache'`）。
  服务器解包前 `mv .next .next.rollback` 再整包展开，所以本地缓存会原样替换线上那份，
  而 `unstable_cache` / fetch 缓存就存在 `.next/cache/fetch-cache` 里。
  **本地 `.env.production` 指向的是 2026-09-02 已停用的 Neon 库**（实测仍可连、
  有 276 条旧 `pathfinder_items`、0 条日报），于是每次部署都会把一份来自已停用
  数据库的目录快照送上线，真实用户在 revalidate 到期前看到缺了迁库之后全部内容的旧目录。
  实测症状很隐蔽：部署后第一次调用日报通知接口返回 `no-digest`——快照里有数据库
  来源的条目、却没有日报。**本地那份 `.env.production` 仍是旧的，需要时手动更新；
  它只影响本地构建，服务器上那份是对的。**
- **环境变量在服务器上**：`/var/www/meteor-store/.env.production`，部署脚本**不会**同步它，
  改完要 `pm2 restart meteor-store --update-env`

- **静态资源部署权限必须显式归一**：构建机可能继承`umask 077`。解包后`.next`及公开静态目录必须可遍历、静态文件可读；`deploy-local.sh`已固定目录755、文件644。不要对整个`.next`递归放宽，server/cache不属于公开资源。
- **静态错误响应不得immutable缓存**：nginx按状态决定缓存头，错误为`no-store`。2026-10-16曾缓存403导致页面200但所有交互失效；`next.config.ts`的`deploymentId: static-recovery-20261016`用于恢复这些客户端，不能无故删除。验收必须检查真实JS/CSS请求与浏览器按钮，不能只测页面状态。

### HTTPS 证书续期

- 证书由现有 acme.sh / Let's Encrypt 免费续签，双域名共用 `/etc/nginx/ssl/imagentx.top.pem` 与 `.key`；使用 webroot `/var/lib/meteor-store-acme`，不能改回独占80端口的 standalone。
- HTTP server 的 `/.well-known/acme-challenge/` 必须直接读验证目录；普通301放在 `location /`，不能提升为server级return，否则先于验证location执行。每次部署覆盖Nginx配置时须保留这条规则。
- root cron 保留每天02:15/08:15/14:15/20:15检查，使用部署互斥锁、`--request-v4`与`meteor-acme`系统日志；安装hook为`nginx -t && nginx -s reload`（实际使用绝对路径）。临时签发网络通道不作为自动续期依赖。
- 验收检查公网实际证书与正常TLS、自动任务日志和监控恢复，不能只看磁盘证书或curl跳过校验。操作与回滚见`docs/process/tls-renewal.md`。

## 每日一新（2026-10-15 已上线）

- 独立阅读页 `/daily`、后台 `/admin/daily`；栏目协议与配置在 `src/lib/daily/types.ts`，服务在 `service.ts`，来源适配在 `content.ts`。同一天同栏目只保存一份公共内容，个人只保存选择与提醒开关。
- 新表迁移 `0046` 已在生产执行。偏好纳入账号导出和注销；私人响应 `no-store`，不要混入公开公告缓存。
- `null` 偏好代表尚未设置，`channels: []` 是用户明确空选。游客不覆盖已有账号设置；写偏好要核对 `X-Daily-User` 与当前会话，避免切换账号时旧请求写入新账号。
- 用户于2026-10-15明确要求无需手动发布：英语每日调用既有模型生成新课程，论文从arXiv、AI与活动从已接入来源自动整理；校验通过即公开。活动公告不猜具体时刻；无新稿和失败必须分开。博客投稿审核不受此规则影响。
- `0048` 新增 `automation_paused`。人工编辑或下架后暂停该记录自动更新，定时任务不得复活；旧机器草稿可原样校验后公开，已发布内容不重生成。编辑和采集均使用版本条件更新，跨午夜的采集不倒填旧日。
- 每天北京时间 09:30 固定一次提醒快照，无稿也存空快照；晚到内容不补入，同一天不重复提醒。系统公告与日刊提醒分开，双铃铛共享请求和已读，缓存按账号隔离。
- `scripts/daily-cron.mjs generate|remind` 与其它任务共用 `PATHFINDER_CRON_SECRET`，生产任务以 `deploy/daily.cron` 为准：08:40首次出刊、09:10补跑，随后每小时补齐至23:40；09:30冻结提醒，之后每小时补跑失败的快照。旧 `pathfinder-digest` 接口鉴权后返回 `retired`，原广播调度已替换；后续改调度仍须同步真实 crontab 并检查日志。
- 论文使用 arXiv 官方 API 限量读取最新 20 条并解析 Atom，以首发日期筛选近七天论文；保留历史 RSS 解析兼容。`dfa2c58` 已在线验证生成 3 篇草稿，重复运行不覆盖已有内容。交付记录见 `docs/process/2026-10-15-daily-masters-release.md`。

- 新增开源、竞赛、实习日刊见 `docs/process/daily-opportunities.md`，0049仅扩展栏目检查约束。旧用户偏好与空选不回写，已读容量按栏目数×30计算。
- 岗位关闭只能依据完整原始职位板，不能依据截断后的20条；来源失败不关岗。岗位必须命中近期完整v2成员集合才能进入日刊，当天快照再次过滤已关闭条目，历史期次保留当时证据。竞赛的`startAt`是开赛时间，不是已确认报名截止。

### 公告面板每日内容（0050 于2026-10-23已生产迁移）

- 铃铛打开时才加载 `DailyNotificationPanel`；公开轻量内容走 `/api/daily/preview`，复用日刊公开过滤，不带英语全文/练习、论文原始摘要或私人设置。内容刷新独立于09:30提醒快照，不产生额外红点。
- 自定义设置走 `/api/daily/panel-preferences`，存 `daily_preferences.panel_settings/panel_updated_at`。`null`继承日刊关注，`channels: []`明确空选；面板修改不改原关注或提醒。游客本机保存，不自动覆盖账号。
- 保存须核对 `X-Daily-User` 和编辑开始时的 `expectedRevision`，首次写入也做条件更新。409要求重新读取，不自动覆盖；后台刷新不能清除冲突提示，换号丢弃旧编辑会话。
- 0050仅加两列，部署先迁移再切应用；回滚保留列与用户设置。账号导出包含新字段，注销沿用整行删除。验收与上线状态见 `docs/process/2026-10-23-daily-notification-panel.md`。

### 2026-10-24 公告与日刊三批优化（本地完成，待提交部署）

- 公告共享状态在`announcement-client.ts`：失败不变成空列表，15秒超时释放请求，成功结果60秒缓存；系统公告只由显式操作按已加载的服务器发布时间标读。日刊提醒已读日期同样只前进，过期请求不能占住后续刷新。
- 铃铛分每日内容、系统公告、提醒；每日组件首次打开后保留实例，`active=false`时不发起内容/设置读取或轮询。关闭/切分区保留本账号未保存草稿，显式取消/成功保存/换号清理；设置主体独立滚动，底部操作固定。
- 旧日刊关注用`getDailyPreferencesState`读取独立`revision`，保存携带编辑开始时的`expectedRevision`。缺版本旧客户端与版本冲突都返回409要求重读；不更改panel两列。原`getDailyPreferences`合同保留给提醒读取。
- `preview?recent=1`才启用最近一期和新DTO字段，无此参数保留旧响应。只对当前日期回退，`contentDate`标真实期次、`currentStatus`保留当前状态；批量最多读7条历史正文。历史比赛/岗位再次核验当前有效性，历史upcoming/live活动需要未来明确时间，失败提示不被隐藏空栏目开关遮住。
- 全文与预览共用`daily/navigation.ts`的条目/词汇锚点；登录回跳只放行合法date/view/受限hash。Next同页pushState不发hashchange，定位有界等待提交且不拦修饰键开新页；减少动画时即时定位。午夜只更新日期导航，不替换当前阅读或作答。
- GitHub Universe专题RSS复用现有采集任务，品牌筛选须在SQL和JS两层一致，并限定两个GitHub来源；不猜活动时间，不因新接源重发已用URL。三批验收见`docs/process/2026-10-24-daily-experience-three-batches.md`。

## 学习工作台（2026-11-13）

- 三个私人页：`/study`（工作台）、`/study/courses`（课程与 GPA）、`/study/algorithms`（算法训练与间隔复习）。均登录可见，metadata 带 `robots: noindex`，不进 sitemap 与公开搜索索引；导航在「学习与机会」组第一分区「我的学习」。
- 数据是三张纯私人表：`study_courses` / `study_deadlines` / `study_problems`（迁移 0056，无外键，userId 归属）。`user-data-export` 与 `account-deletion` 都已包含；删除课程时服务层把关联截止事项的 `courseId` 置空，不级联删除事项。
- API 在 `/api/study/{courses,deadlines,problems,reviews,summary}`，全部核对 `X-Study-User`、限流、`no-store`；`problems` 的 PATCH 只在 `todo → solved` 且尚未排期时写入初始复习（1 天后），重新标记已解决不清零既有进度。复习动作只对「已解决」题目生效。
- 复习间隔 1/3/7/14/30/60 天（`src/lib/study/review.ts` 纯函数，stage 封顶 5）；日期统一用北京时间 `dailyDate()` 口径，不按时刻比较。「忘了」回到 1 天档重新巩固。
- GPA 只做两件有确定答案的事：加权平均分（Σ学分×分数/Σ学分）与常见 4.0 分档参考换算（`src/lib/study/gpa.ts`）。页面必须保留「按常见 4.0 分档换算，具体以学校规定为准」的说明，未出分课程不计入两个指标。
- 工作台聚合分区各自 `allSettled` 独立降级：单个来源失败只显示该分区「读取失败」，不能伪装成空数据。铃铛「提醒」标签的学习分区是只读计数（今日复习数 + 7 天内课程截止数），不产生未读状态，与管理员监控分区同一约定。
- 文案用各页本地 text 模块（`src/components/study/*-text.ts`），不进 messages JSON。

### 学习计划与 AI 排期（2026-12-05）

- `/pathfinder/plan` 属于学习工作台：顶部两个模式，「AI 定制」和「按目录匹配」。目录模式仍是 `buildPath` 纯函数，不调用模型；AI 模式只走用户自己的模型配置（BYOK），**不得新增站点 Key 兜底**。
- AI 面板在 `src/components/pathfinder/AiPlanPanel.tsx`，支持两条路：站内调用 `/api/pathfinder/plan/ai`，或复制提示词到任意 AI 后用「粘贴导入」。两条路都只生成预览，必须由用户在预览区点「一键导入」才写入，导入会替换当前计划并清空完成/锁定状态与旧画像。
- 计划长度 1–16 周，面板档位是 `1/2/3/4/6/8/12/16`；`PathfinderPlanSchema` 的 `durationWeeks`、`weeks`、`week` 上限同步为 16，目录模式仍由 `PathfinderProfileSchema` 限制 4–8 周。超过 8 周时 `aiPlanMaxTokens` 用 5200（否则 2600），接口超时 75s，Nginx 的 `/api/pathfinder/plan/ai` 单独放宽到 120s。
- AI 请求可选 `major`（专业/方向，80 字）。提示词必须写明「不要默认计算机专业」，法学、医学、商科、语言、艺术、教育等按该方向真实学习方式安排；未填时由模型从目标判断。目录匹配仍以计算机/技术条目为主，非技术方向应在 UI 明示改用「AI 定制」。
- AI 接口 `src/lib/pathfinder/plan-ai-api.ts`：Origin 校验、IP 限流 5 次/分钟、请求体 32KB 上限、危机词本地拦截；模型配置用 `WordLookupAiConfigSchema` 的服务商白名单，Key 不落库、不写日志。模型输出先 `normalizeAiPlan` 再走 `PathfinderPlanSchema`，缺字段就降级（少周、少任务、丢日期），完全无任务才失败。
- AI 任务没有目录背书，统一写 `itemId: 'custom'`，计划视图不得再渲染条目链接；来源存 `plan.source = 'ai'`，重新载入后仍显示「AI 生成」。自定义任务原先会链到 `/pathfinder/items/custom` 的 404，已一并修掉。
- 任务可有可无 `scheduledDate`（北京时间日历日）。工作台的「今天」由 `planTodayTasks`：有排期只看当天，旧计划或第一周排期用完后回退到当前周待办，不能把周任务伪装成今日任务。AI 的 1 周计划按天排 4–7 个任务，因此每周任务上限从 4 调到 7（确定性生成器仍只产出 1 个/周）。
- 粘贴解析支持提示词返回的 JSON（含代码块）、`第 N 周 / Week N` 标题和 `- 任务（30 分钟）` 清单；解析出的日期必须落在计划范围内，范围外丢弃而不是改写。提示词与归一化在 `src/lib/pathfinder/ai-plan.ts`，测试在 `ai-plan.test.ts` 与 `ai-route.test.ts`。

## 雅思写作对照（2026-11-14）

- 文件精选现为100组（Task 2 / Academic / General = 60 / 25 / 15），原六组保持不变，新增94组在`generated-corpus.json`，由`batch-expansion.ts`接入。题目计划为`expansion-plan.ts`，离线扩充脚本保留每题失败与审订记录；导出前必须通过`ielts-corpus.test.ts`及原表达块契约，每段1–3处真实短语重点，不能拿整句复制成卡片。列表全摘要搜索、每批24组，不能只搜索已展示卡片。扩容验收见`docs/process/2026-11-14-ielts-corpus-100.md`。

- 页面 `/study/ielts`（对照库）与 `/study/ielts/[slug]`（逐句对照）。**这是学习区里唯一公开、可被搜索引擎收录的页面**：范文是共享内容不是私人数据，游客直接读，登录只是为了记住「已学 / 收藏」；其余学习页保持 `noindex` + 登录可见。sitemap 收录列表页与每一组详情页（带双语 alternates）。
- 内容模型是「一组 = 同一篇作文的 5 分档与 8 分档」：正文**只存逐句对齐的 segments**，两版全文由 `essayParagraphs` 推导。协议（`src/lib/ielts/types.ts`）强制段落编号从 1 连续、每段两版句数一致——左右两栏错位是这个页面唯一不能出的错，所以宁可在协议层拒绝。
- 内容来自两处，运行时按 slug 合并（`src/lib/ielts/catalog.ts`）：文件精选 `src/data/ielts/batch-*.ts`（随代码上线，空库也有内容）+ 表 `ielts_pairs`（后台生成或改写）。规则：数据库 `hidden` 把该 slug 整体下架（文件版本也不回填）、`published` 且有 content 整组替换、content 为空只覆盖状态与排序、`draft` 不公开、**读数据库失败退回只用文件内容**（公开页不因数据库抖动变空白）。每条规则在 `src/lib/ielts/__tests__/catalog.test.ts` 里各有一条测试。
- 内容也进 CI：`src/lib/ielts/__tests__/curated-content.test.ts` 自动 glob `batch-*.ts`，检查协议、段落/句数对齐、两版词数区间与说明完整度。**加新对照先让这个测试通过**，别手改断言去迁就内容。
- 生成新对照走 `src/lib/ielts/generator.ts`（DeepSeek，与每日英语同一把 key）：提示词要求「8 分版是 5 分版的升级、逐句对齐」，zod + 词数校验兜底，不合法时有限次重试再报错——**绝不把对不齐的两栏写进内容库**。生成结果是草稿，后台发布后才公开；生成动作单独限流。
- 学习状态在 `ielts_progress`（迁移 0057，复合主键 `(user_id, pair_slug)`，`studiedAt` / `bookmarkedAt` 各自可空）。接口 `/api/ielts/progress`：未登录 401、跨站 403、`X-Ielts-User` 对不上 409、限流 30 次/分钟、响应 `no-store`；切换后回读真实状态返回，客户端不做乐观更新。
- 文案在 `src/components/ielts/ielts-text.ts`（本地模块，不进 messages JSON），与其它学习页一致。

- 雅思精读扩展：`learning` 存详细审题、逐段解析、技巧和生词；旧 JSON 可缺省，新生成和六篇精选必须完整。技巧/词汇以 `segmentIndex` 引用原句，校验词条完整匹配和段落覆盖，不复制一份可能过期的引用。正文差异由 `diffIeltsSentence` 逐词/标点计算并保留所有原始字符；字体和双线型标记均可读，标记不是评分。
- 自动生成分正文与笔记两阶段，笔记失败仅重试笔记，共用50秒截止时间；校验失败不返回缺笔记的草稿。模拟接口测试不代表真实模型完成率。公共详情与管理员预览复用 `IeltsLearningNotes`，历史内容缺生词时明确提示。
- 逐句译文存 `segments[].translationZh.low/high`，分别对应两版原句，不能把低分版的事实错误悄悄纠正为高版意思。旧 JSON 可缺省，新生成和精选要求两侧完整；开关默认关，只影响阅读呈现，跨逐句/全文模式保留当次选择。桌面译文顶边对齐，手机各版英文与译文相邻；无译文时明确提示，不自动调用模型。
- 正文点词经 `/api/ielts/word-lookup`，只传公开作文定位与词，服务端重新读取当前正文、验证完整词再查缓存。先同句高版词卡，再AI语境释义；不把短语义当作单词义，不跨版本/句子串缓存。缓存1小时/512项、最多8个不同并发，IP30次/分钟、全站模型500次/滚动24小时，12秒/16KB封顶。非模态浮层在scroll/resize时重定位，不能因浏览器延迟自动滚动而立刻关闭；拖选不请求，Escape恢复焦点，spotlight关闭时不抢焦点。

## 雅思听力题库（2026-11-24）

- 雅思草稿、标记和倍速用 `useSyncExternalStore` 读取稳定的本地快照。草稿只在实际编辑时写入，按篇和规范化题号隔离，避免在 effect 里同步回填或覆盖答案。

- 页面 `/study/ielts/listening`（题库）、`/study/ielts/listening/[slug]`（一个 Part 的练习）、`/study/ielts/listening/records`（练习记录与错题本）。题库与练习页公开、可收录，sitemap 收录总览与每个 Part，搜索导航里挂在「雅思听力」；记录页登录私有、`noindex`。
- 一个练习单元 = 套题里的一个 Part（10 题），slug 固定 `test-NN-part-N`。内容在 `src/data/ielts-listening/`，协议在 `src/lib/ielts-listening/types.ts`：**原文句索引是全文唯一锚点**，答案定位句、生词/词组出处、录音逐句时间都指向它。改一句原文会让解析、词卡或音频对不上，协议在 `typecheck`/测试层就拒绝。
- 题块顺序必须与录音顺序一致，答案题号从本 Part 起始题号连续 10 题；多选按整组计分，`normalizeListeningScope` 负责把错题重练的范围补齐整组（客户端与服务端共用这一个函数，别各写一套）。
- 判分只有一套规则：`gradeListening`。客户端本地判分用于即时解析，服务端 `saveListeningAttempt` 用同一函数重算后才入库——**分数、错题号都不收客户端的**。`mode` 由范围长度推导（10 题 = full，否则 custom）。
- 记录表 `0059` 的 `ielts_listening_attempts`，每人保留最近 300 条（`LISTENING_ATTEMPT_RETENTION`）。错题本按「每道题最近一次做到它的结果」聚合，整篇重练做对就移出；只重练三道不影响另外七道。`/api/ielts/listening/attempts` 需要登录、校验 Origin 与 `x-study-user`、POST 限流 20 次/分钟，响应 `no-store`。
- 原文有两种阅读视图：逐句（单句播放键与题号徽标）和全文（连续排版，只在说话人切换处嵌小标签，保留 `#sentence-N` 锚点、点词与当前句高亮，不显示逐句按钮）。默认逐句，切换不写 URL。
- 中文界面的雅思听力标题要带英文副标题，操作按钮用「中文 / English」；英文界面保持纯英文，不反向塞中文。
- 课程目录 `src/lib/ielts-listening/catalog.ts` 在首次读取时校验内容；不合格条目被丢弃并打日志，不能带着对不上的解析上线。音频清单 `audio-manifest.json` 记录对象 key、时长与逐句 cues，并带原文指纹 `transcriptHash`；原文改动或 cues 数不符时拒绝播放旧录音，页面改用逐句朗读。
- 音频对象 key 是 `ielts-listening/{slug}/{transcriptHash}-{audioHash8}.mp3`（公开 R2 bucket、`immutable` 缓存），带音频自身的 8 位 SHA-256 后缀；旧的无后缀 `{transcriptHash}.mp3` 继续识别以兼容存量。key 由内容决定——换录音就是换 key，不会覆盖旧文件，也不会让浏览器命中旧缓存。清单只写 key，URL 由 `listeningAudioUrl` 用 `R2_PUBLIC_BASE` 拼出；因此同一个 bucket 的 base 不能在环境之间混用。
- 录音按 transcript 条目内的句子拆开逐句合成，句间 0.12s、对话轮次间 0.28s；每句必须显式传 `boundary='WordBoundary'` 并逐词与原文比对，再加时长下限校验，任何一句重试后仍失败就整篇不产出。**edge-tts 7.x 的 `Communicate` 默认是 `SentenceBoundary`；不显式指定时 `WordBoundary` 事件为 0，`if boundaries and ...` 会把校验整段跳过，不能只凭时长判断完整。**
- `text` 是合成录音的脚本，`displayText` 只影响页面展示，不参与朗读、不改 `transcriptHash`。电话号码、编号等录音必须保留 `oh` / `double` 口语读法的数字串用 `displayText` 显示成考生应写的 `07466 219 830`，避免把口语拼写当成原文错误；界面提示里要说明这一约定。
- 有录音用 `<audio>`（播放器 `ListeningPlayer`），没有录音或未配置 R2 时用浏览器语音（按 cast 的 `voice` 就近匹配地区，先 en-GB 这类再退任意英语）。音色清单写在内容里，页面不猜。**必须给 CSP 加 `media-src` 放行 R2 域名**，否则 `default-src 'self'` 会拦掉音频。
- 点原文任意词走 `/api/ielts/listening/word-lookup`（公开、Origin 校验、IP 限流 30/分钟）：先查同句生词卡，词落在同句词组里则返回整短语释义，否则走与写作共享的 `requestMeaningCached`（8 并发、全站每日 500 次预算）。收藏快照用 `listeningSlug + sentenceIndex`，`sentenceZh` 为 null；生词本里听力的来源是可点的，跳到 `#sentence-N` 时练习页会自动展开原文并定位。
- 音频生成注意：当前用 `edge-tts` 合成，**走微软非官方接口，公开分发的授权口径不明确**。正式上线前应换有商用授权的 TTS（Azure Speech 官方 API 音色相同，脚本里的 cast 不用改），并在帮助中心说明录音为 AI 合成音。
- 学习区子导航用最长前缀匹配：听力页在 `/study/ielts/listening` 下，若改回 `startsWith`，会同时点亮「雅思写作」。

## 生词本与复习（2026-11-14）

- `/study/vocabulary`是登录私有页、noindex、不进sitemap；数据在0058的`study_vocabulary`。快照保存单词、原句、释义、译文和来源；同用户同词同原句去重，重复收藏不覆盖快照或重置排期。导出/注销必须覆盖。
- 查词v2响应包含24小时用途隔离HMAC保存凭据；保存POST只接凭据，不能信任客户端自填释义。旧严格查词客户端没有`X-Ielts-Lookup-Version: 2`时继续拿原协议。签名不绑定账号，来源是公开内容；写入所有权始终由当前会话和X-Study-User决定。
- 排期复用study/review.ts：1/3/7/14/30/60天，首次明天、记得推进、忘了归零。只允许到期记录复习，条件更新同时匹配userId/id/revision/原到期日，冲突409；不要改回无条件更新。
- 工作台独立分区展示前5条到期词，完整数量独立count；铃铛summary增加dueVocabulary。收藏/复习/删除广播`study:vocabulary-changed`刷新计数，不产生未读状态。待复习模式先回想再揭晓，不能同时在下方提前展示全部释义。
- 雅思表达块是`segments[].expressionEdits`的明确短语配对，不由LCS推测语义。before/after精确匹配各自原句，旧JSON允许缺省；新生成每段至少一处。每组改写独占一条横栏，手机在条内换行。逐句和全文默认标出两版字面改动，原文虚线、升级版实线，可关闭；表达横条与正文共用高亮配色，选择保存在本浏览器。
- locale布局声明`data-scroll-behavior="smooth"`配合全局平滑滚动，让Next跳转时临时禁用它；否则从固定词义浮层跳私有页时标题会被顶栏遮住。保留对应布局测试与生词本跳转回归。

站内手势体验需同时校验 lite / full 两个同版本 TFLite 文件及首帧回调；缺少模型或初始化超时不能报成摄像头拒绝。

## 硕士申请日历（官方来源自动同步）

硕博目录首屏排序的同分项必须跨 Node 和浏览器一致，不能依赖不同版本的 ICU 排序结果。

- `/masters` 与 `/admin/masters`，服务在 `src/lib/masters/`。申请轮次是长期记录，不能塞进 30 天日刊快照，也不能按单一官方 URL 把不同年份合并。
- `DAILY_CHANNEL_IDS` 含八种阅读选项；`DAILY_EDITION_CHANNEL_IDS` 为七种日刊内容（英语、论文、AI、活动、开源、竞赛、实习），硕士日历仍走独立数据源。
- `0047` 已在生产新增轮次、个人申请和提醒三张表。首批种子只作为初始化模板；`automation.ts` 每天重新读取六所学校官网证据，通过校验后自动公开及更新，不能把旧种子日期直接发布。入学年份不可直接覆写，下一年必须创建新记录；仅日期不补时刻，国内/国际申请者必须区分。
- `revision` 追踪编辑，`dateVersion` 只追踪结构化日期/状态；修说明标点不能触发新的截止提醒。保存轮次与同步改期提醒同一事务，编辑使用版本条件更新。
- 提醒未读优先分页，不能让前20条已读遮住后面的未读。已提交/放弃、关闭提醒、下架以及过期日期会被读取端再次过滤。私人接口 no-store，写入核对 X-Masters-User。
- 个人关注和通知纳入导出/注销；ICS 是快照，不承诺自动同步或客户端必定提醒。官网同步在08:10与14:10，截止提醒在09:00与15:00；人工保存和下架将设置`automation_paused`，自动同步不得覆盖；本次未执行生产登录后写操作验收。内容维护见 `docs/process/masters-application-calendar.md`。
- 月历与全年总览共用 `calendar.ts` 的区间投影：每个申请轮次独立成条，全年总览每轮一行，`key` 为轮次 ID，同校同色。不得合并同项目的不同批次；`projectKey` 仅用于重叠统计去重，多个同项目批次不能被算作多个项目。补位格保留色带但不计入本月节点摘要，今天统一使用北京时间 `dailyDate()`。
- `timeline.ts` 的 `end` 是真实区间终点，`latestDeadline` 与 `recentDeadline` 是轮次摘要；只有截止日的节点不得扩张时长或重叠区间。每个标记保留自己的 `roundId`，不能用行内首轮替代点击目标。最近截止排序包含开放状态未知但截止已确认的轮次。
- 有精确时刻的截止统一经 `calendarDeadlineDate()` 投影到北京时间，月历节点、轴范围和条尾同一口径；仅日期保持原值，不推测时刻。明确提前关闭的批次不计入未来重叠；超过月历六条可见车道时提供展开入口，不静默隐藏。
- 申请页采用“上方月历/全年日历切换，下方申请列表常驻”的单页布局。共享项目范围与筛选，不能恢复列表/月历/全年三选一。图表学校、条形、截止点与日期节点统一打开 `MastersRoundDrawer`，不切模式、不滚动到列表。全年日历保留总览/放大，横滚只在图表内发生。
- 详情侧栏使用原生 dialog，关闭恢复真实触发按钮和原滚动位置；触发器卸载时回到当前图表切换按钮，`spotlight:open`先同步释放模态与滚动锁，不抢搜索焦点。列表和侧栏复用RoundCard，侧栏使用独立idPrefix；选择、进度草稿、busy/error由按账号/年份隔离的Hub共享，保存/取消关注成功才清该轮草稿，不能靠更新key或effect覆盖未保存编辑。
- `details.firstObservedOpenOn` 继续作为服务端历史证据保留，不是图上的开放日起点。用户于2026-10-29明确要求：官方开放日已知则画真实起止；官方确认当前开放、起点未知的轮次从北京时间今天画到截止，并明确“今天不代表官方开放日”。明确关闭、精确截止已过或状态未知的未知起点轮次只显示独立截止点，不能由截止日期反推已开放。首次证据的保存/校验规则不变，字段省略或客户端伪造不得覆盖，元数据变化不递增 `dateVersion`。
- 新代码兼容没有首次证据字段的旧 JSON，无需新增数据库列；旧版 strict schema 不识别新字段，旧保存逻辑也会清掉它，因此回滚必须保留字段解析、证据保存与自动同步归一逻辑。日期修复记录见 `docs/process/2026-10-29-masters-calendar-acceptance.md`，当前单页/侧栏发布记录见 `docs/process/2026-10-29-masters-single-page-release.md`。

## 2026-10-23 交互与状态约定

### 博士申请与硕博隔离

- `/phd`、`/admin/phd`与独立`phd_rounds/phd_watches/phd_notices`三表；0053只新增表和索引，不修改硕士数据。固定表组服务在`src/lib/admissions/service.ts`，旧masters导出保留包装，不能用请求体选择表，也不能靠ID前缀作为隔离边界。
- UI复用Hub/日历/列表/侧栏和后台表单，`kind`默认masters，博士由页面固定传phd。路由、API、owner头和事件在`admissions/config.ts`；草稿key必须包含学位/账号/年份。博士写入只认`X-Phd-User`，不能接受硕士头；研究型校验在schema和数据库两层。
- 申请提醒在铃铛里分硕士/博士，缓存和已读操作分别隔离；博士ICS使用`@phd.<站点域名>`UID域，硕士UID不变。账号导出含`phd.applications/notices`，注销清理本人博士私人表，保留公共轮次。
- 博士官网同步在`src/lib/phd/automation.ts`，只从当期官网取得日期；无日期draft模板不能兜底发布。申请截止和奖学金截止分开，校级周期不得冒充具体CS项目。港大2027/28学年第二补录是2028年1月入学，ID和筛选按实际入学年，不按招生学年首年。
- 原始博士草稿首次自动核验发布是建立日期基线，不显示成改期；已有公开日期变化仍递增dateVersion。受限HTTP读取共用`admissions/fetch.ts`，硕士原白名单与行为不扩张。
- 博士独立调度见`deploy/phd.cron`：08:20/14:20同步、09:05/15:05提醒，独立锁和日志，复用既有密钥。部署必须同步实际crontab并核验，不把代码存在视为已运行。
- 回滚保留博士表、数据和迁移账本；旧UI兼容快照至少保留schema及账号导出/注销处理，不能留下已注销用户的博士记录。只精确移除本次博士cron，不覆盖其他任务、不回灌旧库。接入与验收见`docs/process/2026-10-29-phd-application-calendar.md`。
- 2026-10-30已上线：2027博士5轮、2028博士1轮，四地区；Griffith为当期官网浏览器正文核验补录，生产自动抓取仍403，Oxford两条留草稿。线上18项HTTP、11项浏览器检查通过，详情与证据见上述验收文档。

- 搜索公开工具入口从导航推导并经公开路径白名单过滤；分组显示与键盘索引使用同一顺序。关闭回到原触发器，原菜单已卸载时回到 Header 的 `data-spotlight-trigger`；导航成功不抢回焦点。
- 收藏、关注、提醒写入核对 `X-Pathfinder-User`；401提供登录继续入口，409要求刷新，不自动重放。控件初始状态绑定服务器会话ID，换号清空旧状态并忽略迟到响应；注销成功后刷新私人RSC，失败保留身份并提示重试。
- 已过期收藏按本人收藏ID定向读取，公开目录继续过滤截止；下架、删除及tombstone不复活。历史详情与metadata共用权限读取且noindex；依赖故障显示读取失败，不能冒充零收藏。
- 开源回查另写私有 `pathfinder-recheck.json`，后台区分完整/部分/失败，保留最近尝试与完整成功；不更改health.json或新增cron。附属记录故障不阻断业务，损坏文件先隔离，记录故障退出2。
- 空栏目回看链接只聚合30天窗口内更早的公开期次日期，不读取全部历史正文。实习与应届栏目ID仍为`internships`，类型/办公方式字段可缺省，旧刊未知信息不猜测；展示当前来源覆盖。

## 2026-10-23 检查后修复约定

- Pass身份来自`EntitlementSummary.activePass`，不能在已展开的真实产品列表中寻找`meteor-pass`，也不能用`viaPass`代替（全单品已持有时会遮住它）。买断生效后，后续月/年授权不能降低永久套餐标签。
- 会员与下载授权响应包含owner且`no-store`。客户端区分加载、真实未拥有、会话变化和读取失败，绑定账号并取消迟到请求；失败不能变成未购买，付费CTA须等待会员状态确认。
- 文章标签指向正文来源语言的索引；sitemap和标签静态参数按各语言真实集合生成。文章/标签详情metadata负责实际canonical/hreflang，普通路由由`RouteAlternateLinks`跟随导航更新；标签语言切换无对应内容时去目标语言标签目录。
- 产品灯箱使用原生dialog并补边界焦点守卫，打开/关闭恢复焦点及原滚动样式；`spotlight:open`先同步释放灯箱，再由搜索接管。帮助面板保持非模态，不用同一次Escape同时关闭。
- 在线应用从产品详情打开，旧 `/playground` 链接跳到产品目录。下载说明只能提及当前产品实际提供的渠道。
- 运行进程与日志的新部署路径、迁移、锁和回滚边界见`docs/process/2026-10-23-runtime-operations-fix.md`；本地夹具通过不等于生产配置已经应用。

## Meteor TV

- 影院首屏只查 SQLite 索引中的主线与有效集号，播放时按作品及集号读取完整线路。发布前先验证索引迁移，旧 JSON 仅用于回滚。核验电视登录回跳、非首集续播和大目录下的首屏渲染。
- 剧集与电影目录分别维护在 `src/data/tv-direct-series.json` 和 `src/data/tv-direct-movies.json`。影院运行时和 SQLite 导入脚本读取同一份目录，防止大型 TypeScript 字面量在构建时触发 TS2590。
- 自动发布用同一私有 SQLite 登记托管目录，首线提交后作品才可见。任务在部署锁内校验运行构建，生产回读通过后才能推进本机账本断点。
- 旧站 SQLite 的正片类型、集号及媒体状态允许原地更新。导出保留新增游标和有界回扫，生成批次及生产写入前均按源行和摘要核对。
- 补充账本通过 `alternateLedgers` 按源轮转，沿用 CMS 旧断点及同一发布锁。缺年份只用有站内作品 ID 的双集精确锚点，蒙太奇已有失败记录留档。SSH 私有 known_hosts 路径含空格时必须作为一个配置值传入，保持严格校验。

## 联系方式

- **开发者**: meteor
- **邮箱**: meteor@stu.gpnu.edu.cn
- **网站**: https://imagentx.top

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
