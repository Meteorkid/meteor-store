# 《挖掘对方的优点，还是接受对方的缺点》逐词对齐复核报告

- 篇目：`2025-pang-strengths-flaws`
- 中文标题：挖掘对方的优点，还是接受对方的缺点
- 英文标题：Highlight Strengths or Accept Flaws?
- 审查日期：2026-12-12
- 数据文件：`src/data/debate-alignments/transcripts/2025-pang-strengths-flaws.json`

## 一、结论

这一篇只有 4 段、67 个中文实词，逐段逐句逐词过完。

- 旧稿：49 条连线，覆盖 46 / 67 个中文实词（68.7%）。
- 新稿：66 条连线，覆盖 54 / 67 个中文实词（80.6%）。
- 旧线逐条裁决：保留 38 条，删除 11 条。
- 新增：28 条。
- 逐条明细共 77 行（49 条旧线 + 28 条新增）。

## 二、逐段统计

| 段 | 中文实词 | 旧连线 | 旧覆盖 | 新连线 | 新覆盖 | 保留 | 删除 | 新增 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 11 | 10 | 8 | 10 | 8 | 7 | 3 | 3 |
| 02 | 14 | 12 | 11 | 15 | 11 | 10 | 2 | 5 |
| 03 | 25 | 17 | 17 | 26 | 21 | 12 | 5 | 14 |
| 04 | 17 | 10 | 10 | 15 | 14 | 9 | 1 | 6 |
| **合计** | **67** | **49** | **46** | **66** | **54** | **38** | **11** | **28** |

## 三、逐段审查

### 第 1 段

中文：在亲密关系里，更重要的是接受对方的缺点。

英文：In a close relationship, it is more important to accept each other’s flaws.

旧稿问题：

- “在”同时连 `In(0)` 和 `is(10)`；“在”只对应 `In`，`is` 是“是”的对应。
- “里”同时连 `In(0)` 和 `close(4)`；“里”是方位后缀，`In` 已由“在”承担，`close` 是“亲密关系”的修饰语。
- “亲密关系”只连了 `relationship(6)`，漏了 `close(4)`。
- “对方”完全没连；英文是 `each other’s flaws`。

最终连线：

- `在(0)→In(0)`
- `亲密关系(1)→close(4) / relationship(6)`
- `更(4)→more(12)`
- `重要(5)→important(14)`
- `是(7)→is(10)`
- `接受(8)→accept(18)`
- `对方(9)→each(20) / other’s(22)`
- `缺点(11)→flaws(24)`

“在……里”是汉语框式介词，英文一个 `In` 已经承担整个框架；不把“里”重复连到 `In` 或 `close`。

### 第 2 段

中文：优点让人心动，缺点才决定两个人能不能长期生活在一起。

英文：Strengths make you fall in love; flaws decide whether two people can live together long term.

旧稿问题：

- “人”连到 `people(20)`；这里“人”是泛指 `you(4)`，`people` 是“两个人”的对应。
- “在”连到 `in(8)`；`in` 属于“心动”的 `fall in love`；“生活在一起”的“在”由 `together(26)` 承担。
- “心动”只连了 `fall(6)`，漏了 `in(8)` 和 `love(10)`。
- “人能”没有连线；这个 token 实际包含“人”和“能”，英文对应 `people(20)` 与 `can(22)`。

最终连线：

- `优点(0)→Strengths(0)`
- `让(1)→make(2)`
- `人(2)→you(4)`
- `心动(3)→fall(6) / in(8) / love(10)`
- `缺点(5)→flaws(12)`
- `决定(7)→decide(14)`
- `两个(8)→two(18)`
- `人能(9)→people(20) / can(22)`
- `长期(11)→long(28) / term(30)`
- `生活(12)→live(24)`
- `一起(14)→together(26)`

“能不能”是汉语正反问，英文用 `whether...can` 承接；`不能` 不硬连到 `can` 或 `not`，留空。`人能` 是分词器把“人”和“能”并成一个 token，这里按实际语义拆到两个英文词，不另造中文索引。

### 第 3 段

中文：挖掘优点很容易变成改造对方：你总想让他变成更好的人，可他首先需要被当成一个完整的人。

英文：Drawing out strengths easily becomes remaking the other person. You always want them to become better, but first they need to be treated as a whole person.

旧稿问题：

- “挖掘”连到 `want(22)`；`want` 是“总想”的对应，“挖掘”是 `draw out`。
- 第一处“变成”连到 `become(28)`；第一处应是 `becomes(8)`，第二处才是 `become(28)`。
- “改造”连到 `better(30)`；`better` 是“更好”的对应，“改造”是 `remaking`。
- 第一个“对方”连到 `they(36)`；`they` 是第二个“他”的对应，第一个“对方”是 `the other person`。
- 第一个“人”（“更好的人”）连到 `person(52)`；`person` 是“完整的人”的“人”，英文 `better` 后面省略了名词。
- “优点、容易、总想、当成、as”等没有落点。

最终连线：

- `挖掘(0)→Drawing(0) / out(2)`
- `优点(1)→strengths(4)`
- `容易(3)→easily(6)`
- `变成(4)→becomes(8)`
- `改造(5)→remaking(10)`
- `对方(6)→the(12) / other(14) / person(16)`
- `你(8)→You(18)`
- `总想(9)→always(20) / want(22)`
- `让(10)→to(26)`
- `他(11)→them(24)`
- `变成(12)→become(28)`
- `更好(13)→better(30)`
- `可(17)→but(32)`
- `他(18)→they(36)`
- `首先(19)→first(34)`
- `需要(20)→need(38)`
- `被(21)→be(42)`
- `当成(22)→treated(44) / as(46)`
- `一个(23)→a(48)`
- `完整(24)→whole(50)`
- `人(26)→person(52)`

“让”在“想让他变成”里是使令义，英文用 `want them to become` 的 `to(26)` 承担，保留这条合法框架，不删。两个“变成”分别落到 `becomes(8)` 和 `become(28)`，没有挤到同一目标。

### 第 4 段

中文：接受不是放任，而是我知道你有这一面，仍然愿意和你一起想办法。

英文：Acceptance is not permissiveness. It is knowing this side of you and still being willing to find a way together.

旧稿问题：

- 第二个“你”也连到 `you(20)`；第一个“你”是 `this side of you` 的 `you`，第二个“你”在英文 `and still...` 中被省略，重复连会串位。
- “接受、不是、放任、而是、想”都没有落点；旧稿只覆盖了后半句的 `知道/这/一面/仍然/愿意/和/一起/办法`。

最终连线：

- `接受(0)→Acceptance(0)`
- `不是(1)→is(2) / not(4)`
- `放任(2)→permissiveness(6)`
- `而是(4)→is(10)`
- `知道(6)→knowing(12)`
- `你(7)→you(20)`
- `这(9)→this(14)`
- `一面(10)→side(16)`
- `仍然(12)→still(24)`
- `愿意(13)→willing(28)`
- `和(14)→and(22)`
- `一起(16)→together(38)`
- `想(17)→find(32)`
- `办法(18)→way(36)`

“不是”落在 `is not` 两个词上；“而是”引出第二谓语，英文用 `It is knowing` 的 `is(10)` 承接。第一个“你”是 `this side of you` 的 `you`，第二个“你”英文省略，留空。

## 四、没有连线的 13 个词

都不是“已经翻译了却没连”的实词：

- 第 1 段 3 个：“里”（方位后缀，`In` 已由“在”承担）、两个“的”（形容词/领属标记，英文没有 `of`）。
- 第 2 段 3 个：“才”（强调，英文没有独立词）、`不能`（正反问“能不能”由 `whether...can` 承接）、`在`（“生活在一起”由 `together` 承担）。
- 第 3 段 4 个：“很”（英文 `easily` 没有 `very`）、两个“的”（名词化/领属标记）、第一个“人”（英文 `better` 后省略名词）。
- 第 4 段 3 个：“我”（英文 `It is knowing` 省略主语）、“有”（`this side of you` 用领属改写）、第二个“你”（英文 `and still...` 省略）。

## 五、保留的合法搭配

- `亲密关系 → close relationship`
- `心动 → fall in love`
- `挖掘 → draw out`
- `对方 → the other person`
- `总想 → always want`
- `不是 → is not`
- `而是 → is`（第二谓语）
- `当成 → treated as`
- `想办法 → find a way`
- `长期 → long term`

## 六、结构与测试

- 跨句组连线：0。
- 标点作源词或目标：0。
- 所有目标词 `ec=1`。
- `z` / `e` 原文拼接保持不变。
- `zl` / `el` 双向一致，所有目标都能点回源词。
- 同一目标被多个不同中文词误连：0。

测试：

- `debate-transcripts.test.ts`：12 项中 11 项通过；唯一失败是两条既有稿件缺金句映射，与这一篇数据无关。
- `DebateReader.test.tsx`：6 项中 5 项通过；唯一失败是提示语大小写断言，与这一篇数据无关。

## 七、上线状态

这一篇已写入工作区，报告和逐条明细已生成，**尚未 commit、push、部署**。等确认后再进入上线或下一篇。
