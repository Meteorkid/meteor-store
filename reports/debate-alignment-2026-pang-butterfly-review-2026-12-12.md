# 《喜欢蝴蝶，应该去追还是种花》逐词对齐复核报告

- 篇目：`2026-pang-butterfly`
- 中文标题：喜欢蝴蝶，应该去追还是种花
- 英文标题：Chase the Butterfly or Grow the Flowers
- 审查日期：2026-12-12
- 数据文件：`src/data/debate-alignments/transcripts/2026-pang-butterfly.json`

## 一、结论

这一篇 4 段、104 个中文实词，逐段逐句逐词过完。

- 旧稿：61 条连线，覆盖 59 / 104 个中文实词（56.7%）。
- 新稿：98 条连线，覆盖 85 / 104 个中文实词（81.7%）。
- 旧线逐条裁决：保留 48 条，删除 13 条。
- 新增：50 条。
- 逐条明细共 111 行（61 条旧线 + 50 条新增）。

## 二、逐段统计

| 段 | 中文实词 | 旧连线 | 旧覆盖 | 新连线 | 新覆盖 | 保留 | 删除 | 新增 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 27 | 16 | 15 | 27 | 23 | 15 | 1 | 12 |
| 02 | 25 | 12 | 12 | 24 | 21 | 7 | 5 | 17 |
| 03 | 27 | 20 | 19 | 24 | 20 | 16 | 4 | 8 |
| 04 | 25 | 13 | 13 | 23 | 21 | 10 | 3 | 13 |
| **合计** | **104** | **61** | **59** | **98** | **85** | **48** | **13** | **50** |

## 三、逐段审查

### 第 1 段

中文：种花不是被动等待，而是把主动权放回自己身上。你不能控制蝴蝶飞不飞过来，但你能决定自己成为什么样的人。

英文：Growing flowers is not passive waiting. It puts agency back in your own hands. You cannot control whether the butterfly comes, but you can decide who you become.

旧稿问题：

- 第二个“你”也连到 `You(28)`；`You(28)` 是第一个“你”，第二个“你”是 `but you can` 的 `you(44)`。
- “不是”只连 `not(6)`，漏了 `is(4)`；英文是 `is not passive waiting`。
- “主动权、放、回、自己、身上”整组没有连线。
- “飞不飞过来”只连了 `comes(40)`，`whether(34)` 和否定选择没有落点。
- “什么样的人”没有完整落点。

最终连线：

- `种花(0)→Growing(0) / flowers(2)`
- `不是(1)→is(4) / not(6)`
- `被动(2)→passive(8)`
- `等待(3)→waiting(10)`
- `主动权(7)→agency(16)`
- `放(8)→puts(14)`
- `回(9)→back(18)`
- `自己(10)→your(22) / own(24)`
- `身上(11)→in(20) / hands(26)`
- `你(13)→You(28)`
- `不能(14)→cannot(30)`
- `控制(15)→control(32)`
- `蝴蝶(16)→butterfly(38)`
- `不(18)→whether(34)`
- `飞过来(19)→comes(40)`
- `但(21)→but(42)`
- `你(22)→you(44)`
- `能(23)→can(46)`
- `决定(24)→decide(48)`
- `自己(25)→you(52)`
- `成为(26)→become(54)`
- `什么样(27)→who(50)`
- `人(29)→who(50)`

“放回自己身上”是 `puts...back in your own hands`，`放→puts`、`回→back`、`自己→your own`、`身上→in hands`，不是把整串硬塞到一个词。“飞不飞过来”是正反选择，英文用 `whether...comes` 承接，`不→whether`、`飞过来→comes`；“飞”本身不另造目标。

### 第 2 段

中文：追蝴蝶常常是削足适履：你追的也许不是那只蝴蝶，而是你幻想中的关系；追得越紧，越容易失去边界。

英文：Chasing is often forcing a fit. What you chase may not be the butterfly but a relationship in your imagination. The harder you chase, the more easily boundaries disappear.

旧稿问题：

- 开头“追”连到 `chase(16)`；`chase(16)` 是下一句“你追”的对应，开头应是 `Chasing(0)`。
- 开头“追蝴蝶”的“蝴蝶”连到 `butterfly(26)`；`butterfly(26)` 是后文“那只蝴蝶”，开头英文 `Chasing` 省略了宾语。
- 第一句“是”连到 `be(22)`；`be(22)` 属于“不是”，第一句应是 `is(2)`。
- “只”连到 `but(28)`；“只”是量词，`but(28)` 是“而是”的对应。
- 第二个“你”连到 `you(14)`；第二个“你”是 `your(36)`，`you(14)` 是第一个“你”。
- “常常、削足适履、也许、那、而是、追得、越紧、越、容易、失去、边界”整组缺失。

最终连线：

- `追(0)→Chasing(0)`
- `常常(2)→often(4)`
- `是(3)→is(2)`
- `削足适履(4)→forcing(6) / fit(10)`
- `你(6)→you(14)`
- `追(7)→chase(16)`
- `也许(9)→may(18)`
- `不是(10)→not(20) / be(22)`
- `那(11)→the(24)`
- `蝴蝶(13)→butterfly(26)`
- `而是(15)→but(28)`
- `你(16)→your(36)`
- `幻想(17)→imagination(38)`
- `中(18)→in(34)`
- `关系(20)→relationship(32)`
- `追得(22)→chase(46)`
- `越紧(23)→harder(42)`
- `越(25)→the(48)`
- `容易(26)→more(50) / easily(52)`
- `失去(27)→disappear(56)`
- `边界(28)→boundaries(54)`

“削足适履”是 `forcing a fit`，一个中文成语落到英文固定短语；“追得越紧，越容易……”是 `the harder...the more easily...` 关联结构，`越紧→harder`、`越→the`、`容易→more easily`，没有把三个中文词硬连到同一个英文词。

### 第 3 段

中文：种花是提供对方真正需要的东西，而不是死缠烂打。你开你的花，它来或不来，你都没有把自己弄丢。

英文：Growing flowers means offering what the other person truly needs, not clinging. You bloom; whether it comes or not, you have not lost yourself.

旧稿问题：

- 第二个“你”（你的花）也连到 `You(24)`；英文 `You bloom` 只有一个 `You`，第二个“你”是领属，省略。
- “花”连到 `bloom(26)`；`bloom` 是“开”的动词对应，“花”作为宾语并入 `bloom`。
- 第三个“你”也连到 `You(24)`；第三个“你”是 `you(38)`。
- “弄”连到 `have(40)`；`have` 属于“没有”，“弄丢”是 `lost(44)`。
- “是、对方、开、不来、没有、have”等没有完整落点。

最终连线：

- `种花(0)→Growing(0) / flowers(2)`
- `是(1)→means(4)`
- `提供(2)→offering(6)`
- `对方(3)→the(10) / other(12) / person(14)`
- `真正(4)→truly(16)`
- `需要(5)→needs(18)`
- `东西(7)→what(8)`
- `不是(10)→not(20)`
- `死缠烂打(11)→clinging(22)`
- `你(13)→You(24)`
- `开(14)→bloom(26)`
- `它(19)→it(30)`
- `来(20)→comes(32)`
- `或(21)→or(34)`
- `不来(22)→not(36)`
- `你(24)→you(38)`
- `没有(26)→have(40) / not(42)`
- `自己(28)→yourself(46)`
- `弄(29)→lost(44)`
- `丢(30)→lost(44)`

“种花是提供……”里的“是”是 `means`，不是系动词 `is`。“弄丢”是汉语动补复合词，英文一个 `lost` 同时承担“弄”和“丢”，保留两条同目标连线，不是不同意思的词串位。

### 第 4 段

中文：成熟的爱不是抓住，而是吸引；不是把全部力气用来追一个不确定的人，而是让自己有更多选择。

英文：Mature love is not grabbing but attracting. It is not spending all your energy chasing someone uncertain; it is giving yourself more choices.

旧稿问题：

- 第一个“不是”连到 `not(18)`；`not(18)` 是第二个“不是”，第一个应是 `is(4) / not(6)`。
- “抓住”连到 `spending(20)`；`spending(20)` 是“用来”的对应，“抓住”是 `grabbing(8)`。
- “不”连到 `not(18)`；“不确定”是 `uncertain(32)`，`not(18)` 是第二个“不是”。
- “成熟、爱、而是、吸引、用来、人、让”等没有落点。

最终连线：

- `成熟(0)→Mature(0)`
- `爱(2)→love(2)`
- `不是(3)→is(4) / not(6)`
- `抓住(4)→grabbing(8)`
- `而是(6)→but(10)`
- `吸引(7)→attracting(12)`
- `不是(9)→is(16) / not(18)`
- `全部(11)→all(22)`
- `力气(12)→energy(26)`
- `用来(13)→spending(20)`
- `追(14)→chasing(28)`
- `一个(15)→someone(30)`
- `不(16)→uncertain(32)`
- `确定(17)→uncertain(32)`
- `人(19)→someone(30)`
- `而是(21)→is(36)`
- `让(22)→giving(38)`
- `自己(23)→yourself(40)`
- `更(25)→more(42)`
- `多(26)→more(42)`
- `选择(27)→choices(44)`

“不是……而是……”在英文里分成两句：`is not grabbing but attracting` 和 `It is not spending...; it is giving...`。第一个“而是”是 `but`，第二个“而是”是第二谓语的 `is`，没有把两个“而是”都硬连到 `but`。

## 四、没有连线的 19 个词

- 第 1 段 4 个：“而是”（英文用新句 `It puts...` 承接，没有独立 but）、“把”（处置式）、“飞”（正反选择的第一项被 `whether` 吸收）、“的”（`who` 已融合“什么样的人”）。
- 第 2 段 4 个：开头“蝴蝶”（英文 `Chasing` 省略宾语）、两个“的”、“只”（量词）。
- 第 3 段 7 个：两个“的”、“而”、“第二个你”（领属省略）、“花”（并入 `bloom`）、“都”（强调）、“把”（处置式）。
- 第 4 段 4 个：“的”、“把”（处置式）、“的”、“有”（`giving yourself` 已包含“让……有”）。

这些都不是“已经翻译了却漏连”的独立实词；能独立落点的实词都连了。

## 五、保留的合法搭配

- `种花 → growing flowers`
- `不是 → is not`
- `主动权 → agency`
- `放回自己身上 → puts back in your own hands`
- `飞不飞过来 → whether...comes`
- `削足适履 → forcing a fit`
- `追得越紧，越容易…… → the harder...the more easily...`
- `种花是提供…… → growing flowers means offering...`
- `死缠烂打 → clinging`
- `开你的花 → bloom`
- `没有把自己弄丢 → have not lost yourself`
- `不是……而是…… → not...but...`
- `把全部力气用来追 → spending all your energy chasing`
- `让自己有更多选择 → giving yourself more choices`

## 六、结构与测试

- 逐句核对，无跨句连线。
- 标点作源词或目标：0。
- 所有目标词 `ec=1`。
- `z` / `e` 原文拼接保持不变。
- `zl` / `el` 双向一致。
- 同一目标被多个不同中文词误连：0；仅保留 5 组合法共用：`什么样/人→who`、`弄/丢→lost`、`一个/人→someone`、`不/确定→uncertain`、`更/多→more`。

测试：

- `debate-transcripts.test.ts`：12 项中 11 项通过；唯一失败是两条既有稿件缺金句映射，与这一篇数据无关。
- `DebateReader.test.tsx` 本轮未改组件；提示语大小写失败仍是既有问题。

## 七、上线状态

这一篇已写入工作区，报告和逐条明细已生成，**尚未 commit、push、部署**。等确认后再进入上线或下一篇。
