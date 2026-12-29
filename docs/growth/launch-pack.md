# 宣发执行包（2026-12-29 · 对齐 XIsland v3.0.1）

> 所有数字均核自 `Meteorkid/XIsland` `v3.0.1` README/manifest 与 Meteor Store 线上配置。
> 发布前先确认 PR #94（中文永久买断免登录 + Creem 预填邮箱 + 找回引导）已上线。

## 〇、发帖前必须对齐的真实事实

| # | 事实 | 依据 |
|---|---|---|
| 1 | 最新版本：**`XIsland 3.0.1`**（支持一键更新 `Update to … & Restart`） | `v3.0.1` Release |
| 2 | SHA-256：`4ec67a282519d37ddf16bbf50e27dd53252152716d0298878051b0b63c2eb75e` | GitHub manifest & digest |
| 3 | 当前售价：**海外 `$5.99` 买断 / 国内 `¥12.9` 买断**（效率包 `$7.99` / `¥16.9`，Pass `$9.99` / `¥43`） | 线上实时报价 |
| 4 | **7 天完整免费试用**，免登录下载；**买断同样免登录**，激活码发至邮箱（每款最多 3 台设备） | `SOFTWARE_LICENSE_ENABLED=true` + PR #94 |
| 5 | **Apple Silicon · macOS 14 (Sonoma) 及以上** | `XIsland` README |
| 6 | **永久自签名、未经 Apple 公证**；首次打开若拦截，执行 `xattr -cr "/Applications/X Island.app"` | `XIsland` README |
| 7 | **32 条 macOS 集成路由**（需如实区分观察/审批/直回能力及验证状态，不吹成“全客户端完全支持”） | `XIsland` README |
| 8 | Homebrew：`brew tap meteorkid/tap && brew install --cask meteorkid/tap/x-island`（已含 caveats） | `Meteorkid/homebrew-tap` |
| 9 | 同名独立项目声明：与 **`xisland.app`**（`bluedusk/xisland`）无关 | `xisland-differentiation.md` |

> **卖点顺序铁律**：打头阵永远是**「省掉切窗口点允许/拒绝权限」**，而不是「看状态」。

---

## 一、Show HN（美东周二–周四 8:00–10:00 = 北京 20:00–22:00）

**Title**：
```
Show HN: XIsland – a macOS notch panel for approving Claude Code and Cursor permissions
```

**Body**：
```
I run multiple coding agents in parallel (Claude Code, Codex CLI, Cursor). The
friction wasn't starting them — it was stopping to switch windows, find the
right tab, read a permission request, approve it, and switch back dozens of
times a day.

XIsland puts active tasks in a compact panel at the top of your Mac screen:

- Review permission requests and edit proposals with approve / deny controls
  on supported routes (Claude Code, Codex CLI, Cursor deny/defer, OpenCode,
  Qwen Code, Qoder CLI, Devin)
- Inspect the context map (task, plan, file filters, round diff) before deciding
- Draft follow-up replies and check delivery receipts, or copy the draft back
  to the original client
- Jump back to the right session across terminals and editors

It uses each client's native hooks/plugins instead of wrapping the PTY, so
there is no proxy between you and your agent. There are 32 macOS integration
routes in 3.0.1; the README links each client's exact capability and
verification status (some routes are observe-only or contract-tested rather
than fully verified on every live client).

3.0.1 also adds one-click verified in-app updates (signed manifest check with
automatic fallback download routes) and connection health checks.

Notes up front:
- Apple Silicon, macOS 14+, persistent self-signed build (not Apple-notarized
  yet; first launch may need `xattr -cr "/Applications/X Island.app"`).
- Install via Homebrew (`brew tap meteorkid/tap && brew install --cask meteorkid/tap/x-island`)
  or DMG with SHA-256 checksum.
- 7-day free trial (no account needed). One-time lifetime license is $5.99 USD
  via Creem (up to 3 Macs, no signup required; code emailed directly).
- Independent project — not affiliated with xisland.app.

Live page & 7-day trial: https://www.imagentx.top/en/products/xisland?utm_source=hn&utm_medium=community&utm_campaign=v301
Repo & docs: https://github.com/Meteorkid/XIsland

Happy to discuss NSPanel focus handling, hook normalization across 32 clients,
or approval-map UX.
```

---

## 二、Reddit（严格错开时间发，先活跃 2–3 天再发，别同一天多 sub 刷屏）

### 1) `r/ClaudeAI`
**Title**：
```
I got tired of switching windows to approve Claude Code permissions, so I put them in the Mac notch
```
**Body**：
```
Running 2–4 Claude Code sessions alongside Codex/Cursor meant constantly
hunting for whichever tab was blocked waiting for my approval.

I built XIsland (native macOS, Apple Silicon, macOS 14+) to bring sessions into
the top-edge notch panel:
- See which task is working vs waiting on you
- Review proposed edits / plans / context map and approve or deny on supported hooks
- Draft replies tied to the exact session ID so you don't send to the wrong chat
- Native hook-based integration (32 macOS routes in 3.0.1; README documents exact live verification vs observe-only status)

Honest caveats: self-signed (not notarized yet, `xattr -cr "/Applications/X Island.app"` on first launch), and unrelated to xisland.app.

7-day free trial (no login). $5.99 one-time lifetime if you keep it:
https://www.imagentx.top/en/products/xisland?utm_source=reddit_claudeai&utm_medium=community&utm_campaign=v301

Homebrew: `brew tap meteorkid/tap && brew install --cask meteorkid/tap/x-island`

Curious how everyone else tracks multiple blocked Claude Code sessions right now.
```

### 2) `r/cursor`（隔 2–3 天）
**Title**：
```
Made a macOS notch panel that tracks Cursor + Claude Code + Codex sessions side by side
```
重点强调：Cursor CLI / IDE 支持 user hooks（deny/defer + 可选 18 秒回复窗口，默认关闭），其他 31 条路由可在同一刘海面板统一看状态、查连接健康、复制草稿回原客户端。
链接：`https://www.imagentx.top/en/products/xisland?utm_source=reddit_cursor&utm_medium=community&utm_campaign=v301`

### 3) `r/macapps`（隔 2–3 天）
**Title**：
```
XIsland 3.0.1 – A macOS notch control panel for AI coding agents (Claude Code, Codex, Cursor)
```
正文用简洁描述 + 强调与 NotchNook 用途不重叠（NotchNook 管媒体/日程/文件，XIsland 管 AI 编程会话审批），附 `xattr -cr`、Homebrew、GitHub 和 `https://www.imagentx.top/en/products/xisland?utm_source=reddit_macapps&utm_medium=community&utm_campaign=v301`。

### 4) `r/SideProject`（再隔 2–3 天）
切入角度：**“从 0 到 3.0.1：同时支持 32 条 AI 代理路由、自己写签名更新器踩了哪些坑”**，附 `https://www.imagentx.top/en/products/xisland?utm_source=reddit_sideproject&utm_medium=community&utm_campaign=v301`。

---

## 三、Product Hunt

- **Tagline**（≤60 字符）：`Notch control panel for AI coding agents on macOS`
- **Website**：`https://www.imagentx.top/en/products/xisland?utm_source=producthunt&utm_medium=directory&utm_campaign=v301`
- **Description**：精简版 Show HN，写清 `Apple Silicon · macOS 14+`、`7-day free trial`、`$5.99 lifetime`、`self-signed (xattr -cr)`、`independent of xisland.app`。
- **First comment**：强调诚实边界（32 条路由里观察 vs 审批能力分开标注）+ 提问收集“你最常用的 2 个代理是哪两个”。

---

## 四、导航站 & Awesome 榜单提交（注意规则！）

| 平台 | 入口 | 重要规则 |
|---|---|---|
| **AlternativeTo** | https://alternativeto.net/software/notchnook/ （添加替代项/新软件） | 明确写明 “unrelated to xisland.app”，链接带 `?utm_source=alternativeto` |
| **SaaSHub** | https://www.saashub.com/ | 分类选 Developer Tools / macOS，挂 NotchNook / Vibe Island 对比，带 `?utm_source=saashub` |
| **MacUpdate** | https://www.macupdate.com/ | 标注 Apple Silicon / macOS 14+ / ad-hoc self-signed / `xattr -cr` |
| **awesome-claude-code**（61k★） | https://github.com/hesreallyhim/awesome-claude-code/issues/new?template=recommend-resource.yml | **禁止提 PR、禁止用 `gh` CLI**，必须由真人在网页填表单！闭源/收费项容易被拒，建议优先提交开源免费的 `Meteorkid/statux`（Apache-2.0），等 XIsland 攒到足够社区信号再提交 |
| **awesome-mac**（122k★） | https://github.com/jaywcjlove/awesome-mac | 欢迎 PR，需同步 `README.md` / `README-zh.md` / `README-ja.md` / `README-ko.md` 按字母序插入一句话描述（草稿见 `docs/growth/awesome-mac-pr-draft.md`） |

---

## 五、效果复盘（UTM 链接总表）

所有外部投放统一带 `utm_source`：
- `hn` / `producthunt` / `reddit_claudeai` / `reddit_cursor` / `reddit_macapps` / `reddit_sideproject`
- `v2ex` / `jike` / `sspai` / `juejin` / `zhihu` / `xhs` / `bilibili` / `devto` / `medium`
- `github` / `homebrew` / `alternativeto` / `saashub` / `macupdate` / `creator_dm`

接入 Cloudflare Web Analytics（在服务器 `.env.production` 配好 `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` 后部署）即可按页面/来源看真实转化；同时配合服务器日志与 DB `software_license_trials`、`orders` 表复盘。
