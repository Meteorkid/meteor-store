# 《AI 提高了效率，人为什么更累》逐词对齐复核报告

- 篇目：`2026-zhan-ai-tired`
- 中文标题：AI 提高了效率，人为什么更累
- 英文标题：If AI Is More Efficient, Why Are We More Tired?
- 审查日期：2026-12-12
- 数据文件：`src/data/debate-alignments/transcripts/2026-zhan-ai-tired.json`

## 一、结论

这一篇只有 4 段，逐段、逐句、逐词过完，不按覆盖率补线。

- 旧稿：55 条连线，覆盖 52 / 83 个中文实词（62.7%）。
- 新稿：78 条连线，覆盖 72 / 89 个中文实词（80.9%）。
- 旧线逐条裁决：保留 37 条，删除 18 条。
- 新增：41 条。
- 逐条明细共 96 行（55 条旧线 + 41 条新增）。

本轮把 5 处 `AI` 和 1 处 `KPI` 也按实词标记并连线，所以中文实词分母从 83 增到 89。按旧口径的 83 词计算，新稿覆盖 66 / 83（79.5%）；按新口径计算为 72 / 89（80.9%）。这两个数字都高于旧稿，且没有把虚词硬塞进实词位置。

## 二、逐段统计

| 段 | 中文实词（旧→新） | 旧连线 | 旧覆盖 | 新连线 | 新覆盖 | 保留 | 删除 | 新增 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 19→20 | 14 | 14 | 19 | 18 | 10 | 4 | 9 |
| 02 | 22→24 | 11 | 11 | 18 | 18 | 9 | 2 | 9 |
| 03 | 19→21 | 13 | 12 | 17 | 16 | 8 | 5 | 9 |
| 04 | 23→24 | 17 | 15 | 24 | 20 | 10 | 7 | 14 |
| **合计** | **83→89** | **55** | **52** | **78** | **72** | **37** | **18** | **41** |

## 三、逐段审查

### 第 1 段

中文：AI 让效率变高，人却更累，问题不在工具，而在我们衡量效率的方式没有变。

英文：AI raises efficiency, yet people are more exhausted. The problem is not the tool but the fact that the way we measure efficiency has not changed.

旧稿问题：

- 两个“效率”都连到第二处 `efficiency(44)`；第一处应连 `efficiency(4)`，第二处才连 44。
- “却”连到 `but(28)`；`but` 是后句“而”的对应，“却”应连 `yet(6)`。
- “衡量”连到 `way(38)`；`way` 是“方式”的对应，“衡量”应连 `measure(42)`。
- 第二个“在”也连到 `is(20)`；英文 `but the fact that...` 没有独立的 `is`，应留空。
- “让、变高、人、更累”整组没有连线，第二句的“衡量”也没有落到 `measure`。

最终连线：

- `AI(0)→AI(0)`
- `让(2)→raises(2)`
- `效率(3)→efficiency(4)`
- `变高(4)→raises(2)`
- `人(6)→people(8)`
- `却(7)→yet(6)`
- `更累(8)→more(12) / exhausted(14)`
- `问题(10)→problem(18)`
- `不(11)→not(22)`
- `在(12)→is(20)`
- `工具(13)→tool(26)`
- `而(15)→but(28)`
- `我们(17)→we(40)`
- `衡量(18)→measure(42)`
- `效率(19)→efficiency(44)`
- `方式(21)→way(38)`
- `没有(22)→not(48)`
- `变(23)→changed(50)`

“让……变高”是使成式，英文用一个 `raises` 同时承担“使”和“升高”两个中文词；这里保留 `让→raises` 与 `变高→raises`，不是两个不同意思的词串到同一个目标。

### 第 2 段

中文：老板把学习 AI 的成本推给个人，要求你用同样的时间做更多事，工具越强，KPI 就越高。

英文：Employers push the cost of learning AI onto individuals and demand more work in the same time. The stronger the tool, the higher the target.

旧稿问题：

- “成本”连到 `work(24)`；`work` 是“多事”的对应，“成本”应连 `cost(6)`。
- 第二个“的”也连到 `of(8)`；`same time` 没有 `of`，第一个“的”才是 `cost of learning` 的 `of`。
- “给、用、多事、工具、越强、KPI、高”整组缺失，第二句完全没有逐词对应。

最终连线：

- `老板(0)→Employers(0)`
- `学习(2)→learning(10)`
- `AI(4)→AI(12)`
- `的(6)→of(8)`
- `成本(7)→cost(6)`
- `推(8)→push(2)`
- `给(9)→onto(14)`
- `个人(10)→individuals(16)`
- `要求(12)→demand(20)`
- `用(14)→in(26)`
- `同样(15)→same(30)`
- `时间(17)→time(32)`
- `更(19)→more(22)`
- `多事(20)→work(24)`
- `工具(22)→tool(40)`
- `越强(23)→stronger(36)`
- `KPI(25)→target(48)`
- `高(29)→higher(44)`

“推给”是 `push...onto`，`给` 落在 `onto(14)`；“用同样的时间”是 `in the same time`，`用` 落在 `in(26)`，不是把“用”硬连到 `same`。

### 第 3 段

中文：我们不是被 AI 累垮的，是被‘不能落后’的焦虑累垮的；AI 只是把这种焦虑放大了。

英文：We are not crushed by AI itself but by the anxiety of falling behind. AI merely amplifies that anxiety.

旧稿问题：

- 三个“的”都连到 `of(22)`；只有“落后”的“的”应连 `of(22)`，两个“累垮的”是名词化标记，英文 `crushed` 没有 `of`。
- 两个“被”都连到 `by(8)`；第二个“被”应连第二个 `by(16)`。
- “只是”连到 `but(14)`；“只是”是 `merely(30)`，`but` 是“不是……而是……”的转折。
- 两个“焦虑”都连到 `anxiety(20)`；第二个“焦虑”应连第二处 `anxiety(36)`。
- 两个“累垮”、第二个 `AI`、“这种、放大”都没有连线。

最终连线：

- `我们(0)→We(0)`
- `不是(1)→not(4)`
- `被(2)→by(8)`
- `AI(4)→AI(10)`
- `累垮(6)→crushed(6)`
- `是(9)→are(2)`
- `被(10)→by(16)`
- `落后(13)→falling(24) / behind(26)`
- `的(15)→of(22)`
- `焦虑(16)→anxiety(20)`
- `累垮(17)→crushed(6)`
- `AI(20)→AI(28)`
- `只是(22)→merely(30)`
- `这种(24)→that(34)`
- `焦虑(25)→anxiety(36)`
- `放大(26)→amplifies(32)`

两个“累垮”是同一句里的并列重复谓语，英文只用一个 `crushed` 承担两次；这是同词重复，不是不同词串位。第二个“被”已经改到第二个 `by`，没有和第一个共用目标。

### 第 4 段

中文：要让 AI 真正减轻负担，需要组织腾出学习、试错和复盘的时间，而不是把技术红利全部变成新的工作量。

英文：For AI to truly reduce the burden, organizations must set aside time for learning, trial and error, and review, instead of turning every gain into more work.

旧稿问题：

- “要”连到 `must(16)`；`must` 是“需要”的对应，“要”是“要让……”的目的框架，应连 `For(0)`。
- “试错”连到 `trial / and / error`，把“和”的 `and(30)` 并进了“试错”；应拆成 `试错→trial(28) / error(32)`，`和→and(30)`。
- “复盘”连到 `aside(20)`；`aside` 是“腾出”的 `set aside`，“复盘”应连 `review(36)`。
- 两个“的”都连到 `of(40)`；`time for review` 和 `more work` 都没有 `of`。
- “而”连到 `and(34)`；“而不是”是 `instead of(38/40)`，`and(34)` 是 `review` 前的并列连词。
- “工作量”连到 `burden(12)`；`burden` 是“负担”的对应，“工作量”应连 `work(52)`。
- “让、减轻负担、需要、腾出、变成、新”等没有完整落点。

最终连线：

- `要(0)→For(0)`
- `让(1)→to(4)`
- `AI(3)→AI(2)`
- `真正(5)→truly(6)`
- `减轻负担(6)→reduce(8) / burden(12)`
- `需要(8)→must(16)`
- `组织(9)→organizations(14)`
- `腾出(10)→set(18) / aside(20)`
- `学习(11)→learning(26)`
- `试错(13)→trial(28) / error(32)`
- `和(14)→and(30)`
- `复盘(15)→review(36)`
- `时间(17)→time(22)`
- `而(19)→instead(38)`
- `不是(20)→of(40)`
- `红利(23)→gain(46)`
- `全部(24)→every(44)`
- `变成(25)→turning(42) / into(48)`
- `新(26)→more(50)`
- `工作量(28)→work(52)`

“而不是”是 `instead of`，拆成 `而→instead`、`不是→of`；这不是把“不是”硬连到 `of`，而是固定框架的两端各自落点。

## 四、没有连线的 17 个词

这些词在英文里没有独立词形，或已经被并入相邻词，统一留空，不硬连：

- 第 1 段 2 个：第二个“在”（`but the fact that` 无独立 `is`）、“的”（`the way we measure` 零关系词）。
- 第 2 段 6 个：“把”（处置式）、`你`（英文 `demand more work` 省略接受者）、“的”（`same time` 无 `of`）、“做”（英文用名词 `more work`）、“就”“越”（`the more...the more` 关联结构）。
- 第 3 段 5 个：两个“的”（`crushed` 名词化）、“不能”（英文 `anxiety of falling behind` 省略 `cannot`）、“把”（处置式）、“了”（体标记）。
- 第 4 段 4 个：“的”（`time for review` 无 `of`）、“把”（处置式）、“技术”（`technology dividend` 压缩为 `gain`，`红利` 已承担 `gain`）、“的”（`more work` 无 `of`）。

这些都不是“已经翻译了却没有连线”的实词；能独立落点的实词已经全部连上。

## 五、保留的合法搭配

以下不是硬连，而是中英文各自的固定结构，逐条保留：

- `让……变高 → raises`：使成式合并。
- `更累 → more exhausted`：一个中文复合词落到两个英文词。
- `推给 → push...onto`：`给` 落到 `onto`。
- `用同样的时间 → in the same time`：`用` 落到 `in`。
- `减轻负担 → reduce the burden`：动宾结构完整保留。
- `腾出 → set aside`：短语动词两端都保留。
- `试错 → trial and error`：中文一个词落到英文固定短语。
- `变成 → turn into`：结果义完整保留。
- `而不是 → instead of`：转折框架两端分别落点。
- `KPI → target`：KPI 就是这里的考核目标，按语境对应，不是字面缩写。

## 六、结构与测试

结构校验：

- 跨句组连线：0。
- 标点作源词或目标词：0。
- 所有目标词 `ec=1`，没有把标点当目标。
- `z` / `e` 原文拼接保持不变。
- `zl` / `el` 双向一致，所有目标都能点回源词。
- 同一目标被多个不同中文词误连：0；仅保留两组合法共用：`让/变高→raises`（使成式）、`累垮×2→crushed`（并列重复谓语）。

测试：

- `debate-transcripts.test.ts`：12 项中 11 项通过；唯一失败是两条既有稿件缺金句映射，与这一篇的逐词数据无关。
- `DebateReader.test.tsx`：6 项中 5 项通过；唯一失败是提示语大小写断言，与这一篇的逐词数据无关。
- 数据协议校验、时间码、双语非复制、对齐结构均通过。

## 七、上线状态

这一篇已写入工作区，报告和逐条明细已生成，**尚未 commit、push、部署**。等这一篇确认后，再进入上线或下一篇。

长稿 `2019-dao-ke-dao` 有 123 段、8,166 个中文实词，是前三篇总和的近两倍；它需要单独的长稿批次，不能和这篇 4 段短稿混在一起草率处理。本轮先把这篇短稿按同一标准做完，长稿继续排在专批。
