# 中文社区投放稿（2026-12-29 · 对齐 XIsland v3.0.1）

> **纪律**：不要同一天把同一篇稿贴到多个平台，间隔 2–3 天依次发布。
> **发前自检**：确认 PR #94 已上线（永久买断免登录、邮件直发激活码、同邮箱验证随时找回/解绑）。

## 发布前 3 个必查事实

1. 链接都能 200 打开：`/zh/products/xisland` 与 `/zh/products/xisland/changelog`（带 `?utm_source=...`）。
2. **必须主动写明未公证**：`XIsland 3.0.1` 使用永久自签名证书，未经 Apple 公证，首次打开若拦截需执行 `xattr -cr "/Applications/X Island.app"` 或在系统设置点“仍要打开”。
3. **必须声明撞名**：与 `xisland.app` 无关，官网仅 `imagentx.top` 与 `github.com/Meteorkid/XIsland`。

---

## 一、V2EX · 分享创造（`/go/share`）

**标题**：同时开 4 个 Claude Code / Codex 会话切窗口太崩了，我做了个刘海审批器

**正文**：

> 起因很实在：平时同时跑两三个 Claude Code 会话，再开个 Cursor / Codex，最耗精力的不是等它跑，是它卡在等你「允许」一个命令或看计划，而你根本不知道哪个标签页在等你。
>
> 所以做了 **XIsland**（原生 macOS，Apple Silicon，macOS 14+），把活跃任务收进屏幕顶部的刘海面板里：
>
> - 在支持审批的接入方式上直接看变更/计划并点「允许 / 拒绝」，少切几十次窗口
> - 审批前可展开上下文图谱，按操作类型筛选文件、看轮次 diff
> - 针对单个会话写快捷回复，核对会话 ID 防发错；暂不支持直发的路线可一键复制回原客户端
> - 3.0.1 新增菜单栏一键更新（带签名 manifest 校验与备用下载线路回退）与连接健康自检
>
> 机制上通过各家原生 hooks/插件接入，不代理你的 PTY。目前 **32 条 macOS 集成路由**，README 表格里老实标了每条的真实能力（哪些只支持观察、哪些支持审批/直回、哪些仍待真机验证），不想把“配置能写入”吹成“全面支持”。
>
> 价格与校验：
> - **7 天完整免费试用**，无需注册登录
> - 永久买断 **¥12.9**（最多 3 台设备），**免登录直买**，激活码直发邮箱；日后用同一邮箱注册验证可随时找回与解绑换机
> - DMG 附 SHA-256（`4ec67a282519d37ddf16bbf50e27dd53252152716d0298878051b0b63c2eb75e`），也支持 Homebrew：`brew tap meteorkid/tap && brew install --cask meteorkid/tap/x-island`
>
> 提前说清两个坑：
> - 永久自签名、未买 Apple 开发者证书公证，首次打开若提示“已损坏”跑一下 `xattr -cr "/Applications/X Island.app"` 即可，介意可以不下；
> - 有个同名项目 `xisland.app`，和我无关，别下错。
>
> 官网（含 7 天试用）：https://www.imagentx.top/zh/products/xisland?utm_source=v2ex&utm_medium=community&utm_campaign=v301
> GitHub：https://github.com/Meteorkid/XIsland
>
> 想听听大家平时怎么管多个并行 AI 编程会话的？你最常用哪 2 个客户端？

---

## 二、即刻 · 短帖

> 做了个 macOS 刘海小工具 **XIsland 3.0.1**，把 Claude Code / Codex / Cursor 等 32 条集成路由的会话状态和审批收进顶边面板，不用来回切窗口找哪个标签卡住了。
>
> · Apple Silicon · macOS 14+，7 天免费试用，免登录买断 ¥12.9（3 台设备）
> · 诚实说明：未做 Apple 公证，首次打开需 `xattr -cr "/Applications/X Island.app"`；和 `xisland.app` 无关
> · Homebrew：`brew tap meteorkid/tap && brew install --cask meteorkid/tap/x-island`
>
> https://www.imagentx.top/zh/products/xisland?utm_source=jike&utm_medium=community&utm_campaign=v301

*(配图：用 `v3.0.1` 真实展开态截图，不要放纯文字海报。)*

---

## 三、少数派 · Matrix（长文观点稿）

**标题备选**：
- 把 AI 编程代理的审批搬到刘海上：一次关于「打断成本」的尝试
- 别再只卷「支持多少个代理」了，真正难的是让你看懂自己在批准什么

**提纲**（1500 字左右）：
1. 场景：开 4 个代理并行时，真正打碎心流的是“找窗口 → 读意图 → 点允许 → 切回来”。
2. 对比三类形态：纯通知型 / 状态面板型 / 上下文审批型。
3. 差异化诚实口径：32 条 macOS 路由里哪些能审批、哪些只能观察、为什么不把契约测试吹成真机全支持。
4. 3.0.1 的工程细节：连接健康自检、签名 manifest 校验 + 备用回退一键更新。
5. 坦承不足：未公证、同名竞品 `xisland.app`、独立开发者冷启动。

文末链接：`https://www.imagentx.top/zh/products/xisland?utm_source=sspai&utm_medium=article&utm_campaign=v301`

---

## 四、小红书 / B站 15 秒“痛点录屏”分镜脚本

### 线 A：工具线（直达 `/zh/products/xisland`）
- **标题**：AI 写代码总要切窗口点允许？我把它塞进 Mac 刘海里了
- **0–3 秒（冲突钩子）**：画面快速切 3 个终端/IDE 窗口找“卡住的 Claude Code”，字幕：`开 4 个 AI 会话，一天切 50 次窗口？`
- **3–10 秒（演示解药）**：刘海滑下 → 看到哪个任务等审批 → 展开上下文文件筛选 → 点允许/切回对应会话。字幕：`状态 / 审批 / 回复全在顶边`。
- **10–15 秒（坦诚收尾）**：显示 `3.0.1 · 7 天免费试用 · ¥12.9 免登录买断（自签名需右键打开）`，评论区置顶链接：
  - 小红书：`https://www.imagentx.top/zh/products/xisland?utm_source=xhs&utm_medium=video&utm_campaign=v301`
  - B站：`https://www.imagentx.top/zh/products/xisland?utm_source=bilibili&utm_medium=video&utm_campaign=v301`

### 线 B：学术线（你本人的天然优势，直达 `/zh/phd` / `/zh/masters`）
- **标题**：2028 申博/考研时间线怎么倒推？我把自己踩的坑做成了免费日历
- **0–3 秒（痛点钩子）**：直接录屏打开申博日历月历视图，字幕：`别等年底才发现 HKPFS 早截止了`
- **3–10 秒（干货 3 条）**：
  1. HKPFS `12/1` 是硬截止，不是“大概年底”
  2. 雅思有效期 2 年，考太早等于白考
  3. 港科大清水湾与广州两套系统截止时间不同步
- **10–15 秒（自然转化）**：`不用注册直接用`，评论区置顶 `imagentx.top/zh/phd?utm_source=xhs&utm_medium=video&utm_campaign=phd`（及 `/zh/masters`）；有同学需要 1v1 时间线梳理 / 材料规划，顺势在主页简介承接高客单咨询。

---

## 五、发布节奏（别一天全发）

| 天数 | 平台 | 目标 |
|---|---|---|
| D1 | V2EX `/go/share` | 最快收集安装/兼容性反馈与首批试用 |
| D3 | 即刻 + 小红书线 A（15s 录屏） | 测试痛点钩子点击率 |
| D6 | 少数派 Matrix / 掘金技术文 | 吃长尾搜索与 AI 搜索引用 |
| D8 | 小红书学术线 B（申博/考研日历） | 用真实当事人优势吸精准学生流量 |
