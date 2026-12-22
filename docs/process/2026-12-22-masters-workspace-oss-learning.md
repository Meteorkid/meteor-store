# 硕博选校工作台：50 个开源同类项目学习记录

- 日期：2026-12-22
- 范围：`/zh/masters`、`/zh/phd` 及两个 `workspace`
- 约束：页面五段结构（选校 / 匹配 / 计划 / 导师 / 申请）冻结，只把开源项目里已验证有效的交互与数据可移植做法落到现有面板，不新增页面层级，不编造官网数据。
- 方法：在 GitHub 检索选校对比、留学申请、申请追踪、导师匹配、奖学金、任务看板等方向的项目，逐项读取 README 后做 50 次「优点 → 工作台缺口 → 处理」迭代。能用现有数据实现的直接落地；涉及新表、新页面或与「官网逐条核验」冲突的，只记录不硬做。

## 50 次迭代

| # | 开源项目 | 值得学的优点 | 本工作台的处理 |
|---|---|---|---|
| 1 | `opencsapp/opencsapp.github.io` | 开源协同维护的 CS 申请项目库，强调来源可追溯 | 已有 `verifiedOn` / 官方链接；新增短名单「已录入结构化要求 N/M」提示，让数据完整度可见 |
| 2 | `yangsy57272/CollegeAtlas` | 选校、Reach/Target/Safety、材料清单、预算、每日计划、ICS 导出集中在同一工作台 | 已具备策略标签与计划；落地策略分布统计、同质标签提醒、清单进度条 |
| 3 | `get-velora/velora` | 路径树、自动分层可手动覆盖、JSON 导出/导入、深色优先 | 落地工作台 JSON 备份导出；导入会覆盖账号数据，暂不做 |
| 4 | `VIJAYAPANDIANT/college-discovery-platform` | 发现→筛选→对比→收藏闭环，最多 3 校并排，对比矩阵固定字段 | 落地短名单策略/地区多选筛选、按截止/策略排序、对比表补策略/匹配/备注 |
| 5 | `nathan-sie/GradMatch` | 按预算、资格、目标生成 shortlist，支持学校对比 | 对比表新增「匹配结果」行并带通过/差距着色 |
| 6 | `ambikejaiswal/College-Finder` | 搜索、对比、收藏一步可达 | 保持现有目录与选校互跳；未加新入口，避免破坏冻结结构 |
| 7 | `diyasharma22/college-discovery-platform` | 全栈对比平台，字段化展示 | 对比表按固定行排列，未录入统一显示「待补」 |
| 8 | `davidmjiang/college_scorecard` | 用公开数据集浏览学校指标 | 与当前项目级官网核验口径不同，未引入宏观学校数据冒充项目要求 |
| 9 | `sznnnnn/taught-master-applications-skill` | Application OS：route triage、evidence map、A/B/C、倒排时间线、来源可信度标签 | 已有策略、计划模板、待确认标签；新增差距「下一步建议」与「复制对比」结果 |
| 10 | `BlairCode/baoyan_workbench` | 总览计数、套磁进度、材料、待办、面试、一键备份 | 已有总览与待办；落地联系进度筛选与「已联系/已回复」汇总、JSON 备份 |
| 11 | `XoomitLXH/baoyan-radar-skill` | 画像驱动匹配与优先级、通知、状态流转 | 已有画像匹配；导师卡新增方向命中比例，便于判断匹配强度 |
| 12 | `Ningen-Z/phd-application` | 官方核验、路径分类、按紧急度排行动清单 | 已有官网核验与「下一步」卡；计划任务按截止日期升序排列 |
| 13 | `waddington/job-application-tracker` | Today 首页按「今天该做什么」组织；Offer 并排；备份 | 已有「下一步」；落地计划「已过期/7 天内」快捷筛选和 Offer 倒计时 |
| 14 | `Muatasim-Aswad/job-tracker` | 一条机会一条历史、attention rules、看板 | 申请记录按项目聚合已有；落地阶段点击筛选与倒计时提醒 |
| 15 | `zacspa/JobApplicationWizard` | 看板与列表双视图、日历同步 | 计划已是三列看板；未加视图切换以保持结构冻结 |
| 16 | `DaKheera47/job-ops` | 搜索→分析→追踪流水线 | 与现有「目录→选校→匹配→计划→跟踪」链路一致，无需改结构 |
| 17 | `Gsync/jobsync` | 自托管、匹配解释、导出 | 落地对比 Markdown 复制与申请 CSV 导出 |
| 18 | `Keljian/JSE` | Local-first、匹配与文书生成 | 已有隐私说明；新增备份导出，不引入外部 AI 调用 |
| 19 | `Fighter90/career-ops-ui` | 文档式清晰界面、低认知负担 | 新控件均沿用现有字号/描边/圆角，并补 `aria-pressed` |
| 20 | `Druvo/stillopen` | 聚合来源、强调信息新鲜度 | 工作台顶部显示已录入要求覆盖数，卡片保留核验日期 |
| 21 | `theaadii/debotrack-next` | 看板+列表、阶段/活动分组、CSV/Excel 导入导出 | 落地申请阶段筛选、Today/Overdue/Upcoming 语义的到期筛选、CSV 导出（带 BOM） |
| 22 | `Adnanali5454/admissions-crm` | 自托管招生 CRM、漏斗计数 | 申请阶段卡片已有计数；改为可点击筛选按钮 |
| 23 | `kalalsland/SuperviScore` | 导师方向匹配 + 联系草稿 | 落地导师「方向命中 x/y」与可复制联系提纲，不编造经历 |
| 24 | `ZHUJunrui26/PHD-Supervisor-Finder` | 按研究兴趣筛选导师 | 沿用现有研究方向同义词匹配并展示命中比例 |
| 25 | `mahadi-hasan-cse/phd-finder` | 研究匹配优先展示 | 导师仍按命中数、是否接收排序 |
| 26 | `kumudthakur79/supervisor-finder` | 研究 fit、备注、shortlist、工作区导入 | 已有联系状态与备注；落地联系进度筛选与最近更新时间 |
| 27 | `Mikkey-f/advisor-radar` | 限速抓取、CSV `utf-8-sig` 导出、发送状态写回 | CSV 导出加 BOM；不自动发邮件，提纲只复制到剪贴板 |
| 28 | `Kisechan/taoci-skill` | 批量生成套磁信 | 只做单导师、可编辑、无虚构的提纲复制 |
| 29 | `syiibfs-hash/baoyan-skills` | 个人陈述/套磁/材料资料包 | 材料/推荐信/考试任务已在计划模板中，未新增重复模块 |
| 30 | `utpol-utmb/utpol-utmb.github.io` | 招生中导师与资助机会 | 已有「明确接收学生」筛选与申请截止轮次 |
| 31 | `Francis1998/agentic-career-search` | 排名可解释：`score` + `plan_steps`；CSV/JSONL 导出 | 导师显示命中方向数与原因；对比/申请可导出 |
| 32 | `Sukitoru/grad-radar` | 申请结果追踪、GPA/奖助分析、候补后续更新 | 已有阶段与 offer 字段；新增阶段筛选和 Offer 并排字段 |
| 33 | `lumiis2/opportunity-tracker` | 公共日历订阅、ICS/CSV/JSON 下载 | 站点已有 ICS 日历；工作台补 JSON 备份与申请 CSV |
| 34 | `ScottT2-spec/scholar-finder-bot` | 精选机会库 + 截止提醒 | 已有截止轮次与提醒；不引入未核验奖学金数据 |
| 35 | `kaijiabo/open-sunsama` | 今日视图与时间块 | 计划面板新增「已过期 / 7 天内」一键筛选，配合「下一步」卡 |
| 36 | `BaldissaraMatheus/Tasks.md` | Markdown 可移植任务板 | 任务导出未单做；工作台 JSON 备份已覆盖任务 |
| 37 | `Paca-AI/paca` | AI 原生项目管理看板 | 当前计划三列已满足；不因 AI 标签增加布局 |
| 38 | `RARgames/4gaBoards` | 实时看板、列内排序 | 计划列内改为按截止日期排序，无日期沉底 |
| 39 | `Longhorn-Developers/UT-Registration-Plus` | 选课计划与冲突提醒 | 未做时间冲突；已具备截止日期排序与最近截止汇总 |
| 40 | `ashxxx1/college-essay-coach` | 文书分阶段工作流与证据约束 | 计划模板已含 PS/SOP、CV、推荐信；不扩写文书生成 |
| 41 | `shaily99/advice` | 申请建议链接库 | 属外部资源，未塞进工作台，避免变成链接堆 |
| 42 | `zhanglj37/Tutorial-on-PhD-Application` | PhD 申请教程 | 博士工作台已有导师/计划引导，不新增教程页 |
| 43 | `Harry-Sun0529/euro-grad-apply` | 知识快照日期与复审日期 | 各项目/导师保留 `verifiedOn`，页面明示待确认项 |
| 44 | `Celiashea/Women-Study-Abroad` | 语言考试、选校定位、经验知识库 | 语言要求已在匹配面板结构化展示 |
| 45 | `fdu-cooks/fdu-gradhotpot` | 留学申请数据开源计划 | 与「只录官网可逐条核验」规则一致，继续逐项维护 |
| 46 | `Ryleeing/GlobalApplication_Co-createdStudyAbroadTutorials` | 申请经验共享 | 不导入用户经验作为官方要求 |
| 47 | `chenzhi-liu/australia-study-guide` | 国别流程指南 | 地区筛选已支持多选；指南不混入项目卡 |
| 48 | `tiwariar7/ScholarMatch` | 个性化奖学金匹配 | 预算字段已存在；奖学金文本在 Offer 对比中展示 |
| 49 | `idanieldara/scholarship-agent` | 学位/国家/资助/年份多维筛选 | 工作台按项目/地区/策略/阶段多维筛选，保持同一交互习惯 |
| 50 | `Luxshan2000/ielts-prep` | 离线优先的雅思练习 | 语言门槛 → 计划中的语言考试任务已贯通，未内嵌练习题库 |

## 本次落地清单

| 位置 | 改动 | 对应迭代 |
|---|---|---|
| `workspace/ShortlistPanel.tsx` | 策略/地区多选筛选、排序、策略分布与同质提醒、对比表补策略/匹配/备注、复制对比 Markdown | #2 #4 #5 #9 #17 |
| `workspace/FitPanel.tsx` + `lib/admissions/fit.ts` | 差距动作建议、跨项目差距汇总（Top 3） | #9 #12 #25 |
| `workspace/PlanPanel.tsx` | 任务进度条、已过期/7 天内/无日期筛选、列内按截止日期排序、统计卡可点击 | #12 #13 #21 #35 #38 |
| `workspace/SupervisorPanel.tsx` + `lib/admissions/outreach.ts` | 方向命中比例、联系进度筛选与汇总、最近更新时间、复制联系提纲 | #23 #26 #27 #31 |
| `workspace/ApplicationsPanel.tsx` + `lib/admissions/export.ts` | 阶段可点击筛选、Offer 对比补地区/类型/轮次/备注/倒计时与最紧迫标记、申请 CSV 导出 | #13 #21 #31 #33 |
| `workspace/MastersWorkspace.tsx` | 顶栏 JSON 备份导出、短名单要求覆盖率提示 | #1 #3 #10 #20 |

## 未采纳（有意为之）

- **不新增页面/标签**：页面结构已冻结，所有改动都落在现有五个面板内。
- **不做备份导入**：直接导入 JSON 覆盖服务端工作台会带来误覆盖风险，先只提供导出。
- **不自动发套磁邮件**：只生成可编辑提纲，避免未经核对的邮件外发。
- **不引入学校层面统计数据**：工作台只核对项目官网逐条核验的硬性要求，不用宏观数据填充。