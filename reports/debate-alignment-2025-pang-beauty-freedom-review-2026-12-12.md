# 《爱美之于女性，是自由还是不自由》逐词对齐复核报告

- 篇目：`2025-pang-beauty-freedom`
- 中文标题：爱美之于女性，是自由还是不自由
- 英文标题：Is the Love of Beauty Freedom for Women?
- 审查日期：2026-12-12
- 数据文件：`src/data/debate-alignments/transcripts/2025-pang-beauty-freedom.json`

## 一、结论

这一篇 4 段、61 个中文实词，逐段逐句逐词过完。

- 旧稿：43 条连线，覆盖 41 / 61 个中文实词（67.2%）。
- 新稿：63 条连线，覆盖 52 / 61 个中文实词（85.2%）。
- 旧线逐条裁决：保留 30 条，删除 13 条。
- 新增：33 条。
- 逐条明细共 76 行（43 条旧线 + 33 条新增）。

第 4 段新覆盖从 12 降到 11，是精度换覆盖率：旧稿把“对”重复连到 `to`、把“的”错连到 `of`，这两条删掉后不再用错误连线撑数字。

## 二、逐段统计

| 段 | 中文实词 | 旧连线 | 旧覆盖 | 新连线 | 新覆盖 | 保留 | 删除 | 新增 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 7 | 5 | 5 | 8 | 7 | 5 | 0 | 3 |
| 02 | 17 | 8 | 8 | 16 | 14 | 5 | 3 | 11 |
| 03 | 22 | 16 | 16 | 23 | 20 | 8 | 8 | 15 |
| 04 | 15 | 14 | 12 | 16 | 11 | 12 | 2 | 4 |
| **合计** | **61** | **43** | **41** | **63** | **52** | **30** | **13** | **33** |

## 三、逐段审查

### 第 1 段

中文：爱美之于女性，是一种自由。

英文：The love of beauty is a freedom for women.

旧稿问题：

- “爱美”只连了 `love(2)`，漏了 `beauty(6)`。
- “之”和“于”完全没连；英文用 `of beauty` 和 `for women` 分别承接。
- “女性、是、一种、自由”四条保留。

最终连线：

- `爱美(0)→love(2) / beauty(6)`
- `之(1)→of(4)`
- `于(2)→for(14)`
- `女性(3)→women(16)`
- `是(5)→is(8)`
- `一种(6)→a(10)`
- `自由(7)→freedom(12)`

“之于”是汉语框式结构，英文拆成 `of...for...`；`之→of`、`于→for`，不是把两个虚词硬塞到同一个介词。

### 第 2 段

中文：审美可以是自我表达，不必因为市场利用它，就否认个人从中获得的快乐。

英文：Aesthetics can be self-expression. The market’s use of it does not erase the pleasure an individual takes in it.

旧稿问题：

- “审美”连到 `market’s(10)`；`market’s` 是“市场”的对应，“审美”是 `Aesthetics(0)`。
- “否认”连到 `not(20)`；`not` 属于“不必”的否定框架，“否认”是 `erase(22)`。
- “的”连到 `of(14)`；`of` 是 `use of it` 的 `of`，不是“快乐”前的结构。
- “可以、是、自我、表达、不必、市场、从中”等没有落点，旧稿只覆盖 8 个词。

最终连线：

- `审美(0)→Aesthetics(0)`
- `可以(1)→can(2)`
- `是(2)→be(4)`
- `自我(3)→self-expression(6)`
- `表达(4)→self-expression(6)`
- `不必(6)→does(18) / not(20)`
- `市场(8)→market’s(10)`
- `利用(9)→use(12)`
- `它(10)→it(16)`
- `否认(13)→erase(22)`
- `个人(14)→individual(30)`
- `从中(15)→in(34) / it(36)`
- `获得(16)→takes(32)`
- `快乐(18)→pleasure(26)`

“自我表达”是汉语两个词，英文一个复合词 `self-expression`；两个中文词都落在同一个复合词上，是复合词合并，不是串行。“不必……否认”被英文改写成 `does not erase`，否定框架由 `does/not` 承担，`否认` 落到 `erase`。

### 第 3 段

中文：女性可以选择化妆，也可以选择不化妆；真正的自由是选择权，而不是替所有人规定什么算自由。

英文：Women can choose makeup or no makeup. Real freedom is the right to choose, not dictating to everyone what counts as freedom.

旧稿问题：

- 两个“选择”都连到 `choose(26)`；`choose(26)` 属于“选择权”的 `right to choose`，普通“选择”应是 `choose(4)`。
- 两个“化妆”都连到 `right(22)`；`right` 属于“选择权”，“化妆”是 `makeup(6/12)`。
- “不”连到 `not(28)`；“不化妆”是 `no makeup(10)`，`not(28)` 是“不是”。
- “替”连到 `as(40)`；`as` 属于“算 counts as”，“替”是 `to(32)`。
- “规定”连到 `right(22)`；`right` 属于“选择权”，“规定”是 `dictating(30)`。
- 第二个“自由”连到 `freedom(16)`；`16` 是第一个“自由”，第二个应是 `freedom(42)`。
- “女性、可以、化妆、也、真正、选择权、所有人、什么、算”等都没有正确落点。

最终连线：

- `女性(0)→Women(0)`
- `可以(1)→can(2)`
- `选择(2)→choose(4)`
- `化妆(3)→makeup(6)`
- `也(5)→or(8)`
- `可以(6)→can(2)`
- `选择(7)→choose(4)`
- `不(8)→no(10)`
- `化妆(9)→makeup(12)`
- `真正(11)→Real(14)`
- `自由(13)→freedom(16)`
- `是(14)→is(18)`
- `选择权(15)→right(22) / to(24) / choose(26)`
- `不是(18)→not(28)`
- `替(19)→to(32)`
- `所有人(20)→everyone(34)`
- `规定(21)→dictating(30)`
- `什么(22)→what(36)`
- `算(23)→counts(38) / as(40)`
- `自由(24)→freedom(42)`

两个“可以/选择”是并列压缩：英文一个 `can choose` 同时覆盖“可以选择化妆”和“也可以选择不化妆”。这是同一句内的并列共用，不是跨句串行。

### 第 4 段

中文：把爱美一律说成不自由，反而取消了女性对自己身体的解释权。

英文：Calling every love of beauty unfreedom actually takes away women’s right to interpret their own bodies.

旧稿问题：

- “对”连到 `to(22)`；“解释权”已经包含 `right to interpret` 的 `to`，“对”是 `toward`，英文没有独立对应，重复连会串位。
- “的”连到 `of(6)`；`of` 属于“爱美”的 `love of beauty`，女性的解释权用 `women’s` 领属，没有 `of`。
- “爱美”只连 `love(4)`，漏了 `beauty(8)`。
- “不、取消、自己”只覆盖了一部分，`away`、`their` 没有落点。

最终连线：

- `爱美(1)→love(4) / beauty(8)`
- `一律(2)→every(2)`
- `说成(3)→Calling(0)`
- `不(4)→unfreedom(10)`
- `自由(5)→unfreedom(10)`
- `反而(7)→actually(12)`
- `取消(8)→takes(14) / away(16)`
- `女性(10)→women’s(18)`
- `自己(12)→their(26) / own(28)`
- `身体(13)→bodies(30)`
- `解释权(15)→right(20) / to(22) / interpret(24)`

“不自由”是“不”+“自由”合成英文 `unfreedom`，两个中文词都落在这个复合词上，是复合词内部对应，不是两个不同意思的词硬连。“取消”是 `take away`，两个英文词都要保留。

## 四、没有连线的 9 个词

- 第 1 段：0 个。
- 第 2 段 3 个：“因为”（英文改写成 `The market’s use...does not erase`，因果由句义承担）、“就”（承接标记）、“的”（`pleasure an individual takes` 没有 `of`）。
- 第 3 段 2 个：“的”（`Real freedom` 没有 `of`）、“而”（`而不是` 的转折由 `not` 承担）。
- 第 4 段 4 个：“把”（处置式）、“了”（体标记）、“对”（`toward`，英文没有独立词）、“的”（`women’s` 领属，没有 `of`）。

## 五、保留的合法搭配

- `爱美 → love of beauty`
- `之/于 → of/for`
- `自我表达 → self-expression`
- `不必……否认 → does not erase`（否定框架整体转写）
- `选择权 → the right to choose`
- `不自由 → unfreedom`
- `取消 → take away`
- `解释权 → right to interpret`
- `算 → counts as`
- `替所有人规定 → dictating to everyone`
- `化妆 / 不化妆 → makeup / no makeup`

## 六、结构与测试

- 跨句组连线：0。
- 标点作源词或目标：0。
- 所有目标词 `ec=1`。
- `z` / `e` 原文拼接保持不变。
- `zl` / `el` 双向一致，所有目标都能点回源词。
- 同一目标被多个不同中文词误连：0；仅保留 4 组合法共用：`自我/表达→self-expression`、`可以×2→can`、`选择×2→choose`、`不/自由→unfreedom`。

测试：

- `debate-transcripts.test.ts`：12 项中 11 项通过；唯一失败是两条既有稿件缺金句映射，与这一篇数据无关。
- `DebateReader.test.tsx` 本轮未改组件；其提示语大小写失败仍是既有问题。

## 七、上线状态

这一篇已写入工作区，报告和逐条明细已生成，**尚未 commit、push、部署**。等确认后再进入上线或下一篇。
