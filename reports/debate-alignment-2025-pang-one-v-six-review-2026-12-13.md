# 2025《恨明月高悬不独照我，还是独不照我》逐词对齐复核
- 篇目：`2025-pang-one-v-six`
- 复核日期：2026-12-13
- 结论：**按 15 段、49 个中英文句对逐句重排；旧稿 753 条连线保留 509 条、删除 244 条，新增 396 条。**
- 状态：**已写入 JSON、报告和逐条 CSV；未 commit、未 push、未部署，等待确认后再上线。**
## 一、总体结果
| 指标 | 旧稿 | 新稿 |
|---|---:|---:|
| 中文实词 | 937 | 937 |
| 连线数 | 753 | 905 |
| 已覆盖实词 | 691（73.7%） | 758（80.9%） |
| 未覆盖实词 | 246 | 179 |
| 目标为标点 | 0 | 0 |
| 同段多词共用同一英文目标 | 大量 | 0 |
| 跨句错连 | 0（本篇按句对未检出） | 0 |
旧稿的主要问题不是“没翻译”，而是三类：① 多个中文词被硬连到同一个英文词（本篇旧稿 191 条删除属于这一类）；② 同一英文词在不同位置出现时没有按出现位置拆开；③ 目标落在同句的错误位置，或把标点、冠词当成词目标。本篇旧稿按句对未检出严格跨句连线，但有大量同句错位和共用目标。新稿先把每段按句切开，再逐词判断“保留或删除”，没有为了覆盖率补假线。
## 二、逐段统计
| 段 | 实词 | 旧连线 | 旧覆盖 | 新连线 | 新覆盖 | 保留 | 删除 | 新增 |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| P1 | 56 | 45 | 41 | 41 | 39 | 32 | 13 | 9 |
| P2 | 94 | 82 | 77 | 81 | 77 | 71 | 11 | 10 |
| P3 | 84 | 60 | 56 | 89 | 75 | 44 | 16 | 45 |
| P4 | 23 | 17 | 16 | 28 | 21 | 13 | 4 | 15 |
| P5 | 61 | 43 | 43 | 51 | 46 | 17 | 26 | 34 |
| P6 | 13 | 8 | 7 | 12 | 10 | 7 | 1 | 5 |
| P7 | 43 | 38 | 36 | 39 | 36 | 27 | 11 | 12 |
| P8 | 27 | 25 | 22 | 22 | 19 | 19 | 6 | 3 |
| P9 | 80 | 45 | 42 | 85 | 66 | 30 | 15 | 55 |
| P10 | 36 | 38 | 35 | 43 | 34 | 26 | 12 | 17 |
| P11 | 84 | 81 | 69 | 83 | 68 | 49 | 32 | 34 |
| P12 | 92 | 80 | 70 | 95 | 78 | 43 | 37 | 52 |
| P13 | 115 | 84 | 82 | 110 | 86 | 59 | 25 | 51 |
| P14 | 99 | 80 | 71 | 94 | 77 | 55 | 25 | 39 |
| P15 | 30 | 27 | 24 | 32 | 26 | 17 | 10 | 15 |

> P1、P8 的新覆盖比旧稿各低 2–3 条，是主动删掉旧稿的假线，不是漏做；没有为覆盖率硬补。
## 三、逐句审查

### P1（3 句对 3 句）

- **P1-S1** 我的论其实非常简单…… → `My argument is actually very simple...`：`My / argument` 拆开，`actually / very simple` 对齐；`就是` 不再硬连 `is`，`我问` 英文没有保留，不硬补。结论：通过，有英文省略。
- **P1-S2** 第一种情况…… → `The first situation...`：`第一种→first`，`情况→situation`，`拒绝→rejecting`，`亲戚→relatives`。结论：通过；`The` 是冠词，未算作 `第一种` 的独立对应。
- **P1-S3** 就比如说…… → `For example...`：两处 `推荐` 按出现位置分到 `recommends / recommendation`；`偏偏就是→just happens`；`还→still`；`一起玩→hang out`。结论：通过。

### P2（8 句对 8 句）

- **P2-S1** 第二种情况呢，三角形象。 → `The second situation is the triangle image.`：`第二种→second`，`情况→situation`，`三角形→triangle`，`象→image`。结论：通过。
- **P2-S2** 我们说月亮高悬…… → `We say the moon hangs high...`：`月亮→moon`，`高悬→hangs high`，`月光→moonlight`，`照→shine`，`在谁身上→on whom`。结论：通过。
- **P2-S3** 我们首先要看…… → `We first need to see what the moon and moonlight are.`：`首先→first`，`要→need`，`看→see`，`月亮和月光→moon and moonlight`。结论：通过。
- **P2-S4** 大家有没有学过经济学？ → `Have you all studied economics?`：`大家→you all`，`有没有→Have`，`学过→studied`，`经济学→economics`。结论：通过。
- **P2-S5** 经济学里面的概念…… → `The concept in economics is called a public good...`：`概念→concept`，`叫做→called`，`公共物品→public good`，`像路灯→like a streetlight`。结论：通过。
- **P2-S6** 公共物品两个特征…… → `Public goods have two features...`：`第一个→first`，`路灯照我→streetlight shining on me`，`它照→its shining`，`不去照→from using`；第二个 `也` 英文省略，不硬连。结论：通过。
- **P2-S7** 月亮挂在天上这么高…… → `The moon hangs so high in the sky...`：`挂→hangs`，`在→in`，`天上→sky`，`这么高→so high`，`普照万物→shining on all things`，`属性→attribute`。结论：通过。
- **P2-S8** 所以我们必须认识到…… → `So we must recognize that...`：`认识→recognize`，`到→that`，`月亮月光→moon and moonlight`，`它本身→themselves`，`就是→are`。结论：通过。

### P3（7 个中文句对 5 个英文句，按语义组对齐）

- **P3-S1** 就像我不能够要求…… → `Just as I cannot demand why the teacher not only teaches me but also teaches others.`：`不能够→cannot`，`要求→demand`，`不只是→not only`，`还去教→but also teaches`。结论：通过。
- **P3-S2** 如果我认为老师不只是教我…… → `If I think the teacher not only teaches me but also teaches others, and I feel pain...`：`还教→but also teaches`，`感到→feel`，`痛苦→pain`。结论：通过。
- **P3-S3** 警察不光救我…… → 同一英文句的 `the police not only save me but also save others`：`不光→not only`，`他来→but also`，`救→save`，`别人→others`。结论：通过。
- **P3-S4** 这个就是少先队员…… → 同一英文句的 `this is like a Young Pioneer loving the motherland and the people but not only loving me`：`就是→is / like`，`少先队员→a Young Pioneer`，`爱祖国→loving the motherland`，`爱人民→and the people`，`不光→but not only`。结论：通过。
- **P3-S5** 如果他觉得这个很痛苦…… → `If he feels this is painful, it is an initial mismatch of expectations.`：`觉得→feels`，`痛苦→painful`，`这→it`，`一开始→initial`，`错配→mismatch`。结论：通过。
- **P3-S6** 你认为一个公共物品只能服务你…… → `You think a public good can only serve you...that is wrong from the start.`：`只能→can only`，`服务→serve`，`别人→others`，`一开始就错了→wrong from the start`。结论：通过。
- **P3-S7** 这么想非常的痛苦。 → `Thinking this way is very painful.`：`这么想→Thinking this way`，`非常→very`，`痛苦→painful`。结论：通过。

### P4（1 个中文长句，对 3 个英文句）

- **P4-S1** 主席先打他过来…… → `Mr.` / `Chairman, let him come first.` / `So you say today...is there still pain?`：`主席→Chairman`，`先→first`，`他→him`，`过来→come`；`不光……还……→not only...but also`；`还有疼吗→is there still pain`。结论：通过；`Mr.` 是独立称谓，不硬算到 `主席`。

### P5（1 个中文长句，对 3 个英文句）

- **P5-S1** 我觉得恰恰是因为这样才痛苦…… → `I think it is precisely because of this that it is painful.`：`恰恰→precisely`，`因为这样→because of this`，`才→that`，`痛苦→painful`。结论：通过。
- **P5-S2** 因为老师对每个角色都是公平的…… → `Because the teacher is fair to every role, but to me, he is the most special one.`：`每个角色→every role`，`公平→fair`，`对我而言→to me`，`最特别的那个→the most special one`。结论：通过；`老师` 在英文后半句省略，不硬连。
- **P5-S3** 他是包括三场老师…… → `He includes three teachers; today I worship him...it is truly deadly.`：`包括→includes`，`三场老师→three teachers`，`崇拜→worship`；`对每个人都很公平都很好→fair and good to everyone`；`无处寻泄→have no place to vent`；`爱死→deadly`。结论：通过。

### P6（1 句对 1 句）

- **P6-S1** 所以一个公平不偏心的社会…… → `So a fair and unbiased society makes you feel pain, is that right?`：`公平→fair`，`不偏心→unbiased`，`让→makes`，`感到痛苦→feel pain`，`是吗→is that right`。结论：通过；旧稿把 `公平` 同时连 `fair / unbiased` 已拆开。

### P7（1 句对 1 句）

- **P7-S1** 不会，只是说痛苦是无数宣泄的…… → `No, it's just that pain has countless outlets...this pain is normally vented.`：`不会→No`，`只是→just`，`说→that`，`无数宣泄→countless outlets`，`他方→the other side`，`落差感→sense of gap`，`之后言说→articulate afterward`，`不是对每个人公平→not fair to everyone`，`我跟每个人都公平→I am fair to everyone`，`平常宣泄→normally vented`。结论：通过。

### P8（1 句对 1 句）

- **P8-S1** 那我问你…… → `Then let me ask you: if today is the college entrance exam...are you in pain?`：`问→ask`，`今天要高考了→today is the college entrance exam`，`给→to`，`每个人→everyone`，`发→sends`，`独独→alone`，`不给你→not to you`，`痛不痛苦→in pain`。结论：通过；旧稿 `发→is` 已删。

### P9（3 个中文句对 6 个英文句，按语义组对齐）

- **P9-S1** 我觉得老师平时非常多目…… → `I think the teacher usually has many eyes...I am not someone to consider.`：`多目→has many eyes`，`不是→am not`，`考虑→someone to consider`。结论：通过。
- **P9-S2** 对对对，听起来就不太多了。 → `Right, right, right — it doesn't sound like much.`：`对对对→Right, right, right`，`听起来→it sounds`，`不太多→much`。结论：通过。
- **P9-S3** 所以我觉得这点…… → E3 `this point actually focuses on the reason coming to me`；E4 `Again, I think, Mr.`；E5 `Chairman, we can talk more about the original form in this 'hating the bright moon' literature`；E6 `The original topic should be in the emotional context...spiritual rejection and exposure`：`由理→the reason`，`恨明月文学→'hating the bright moon' literature`，`景感→emotional context`，`渣男→scumbag`，`十九个女的→nineteen women`，`精神的拒绝和暴露→spiritual rejection and exposure`。结论：通过；`我也不渣我` 英文改成 `he doesn't scum me`，只保留 `不 / 渣 / 我` 的可靠部分，`我 / 也` 不硬连。

### P10（2 句对 2 句）

- **P10-S1** 你倒在说你不需要…… → `You are saying instead that you don't need the teacher to send you a message...`：`倒→instead`，`不需要→don't need`，`发短信→send a message`，`只→only`，`迟迟→late`，`关心→care about`。结论：通过。
- **P10-S2** 但如果今天这个老师不但…… → `But if today this teacher not only—he doesn't care about you, but cares about all other people—are you in pain?`：`不但→not only`，两个 `关心` 分到 `care / cares`，`所有其他的人→all other people`，`痛不痛→in pain`。结论：通过。

### P11（2 句对 2 句）

- **P11-S1** 我觉得其实不准备…… → `I think actually it's not prepared, because it just depends on the situation...his shining on me and my feelings are actually affected differently.`：`不准备→it's not prepared`，`只是→just`，`看情况→depends on the situation`，`照照我→his shining on me`，`影响有区别→affected differently`。结论：通过。
- **P11-S2** 如果平时当中…… → `If in daily life I feel his care for me from the beginning...I think it doesn't matter either.`：`平时→in daily life`，`从头→from the beginning`，`默默付出→silently given`，`初中同学→junior high school classmate`，`看似→seemed`，`实际上→actually`，`心里→in his heart`，`爱不我→loving me not`，`没有关系→doesn't matter`。结论：通过。

### P12（3 个中文句对 4 个英文句）

- **P12-S1** 我觉得总结一下…… → `I think to summarize this junior sister's idea...we are not unique.`：`总结→summarize`，`学妹→junior sister's`，`照毕业照→take a graduation photo`，`有太多的人→too many people`，`不独特→not unique`。结论：通过。
- **P12-S2** 但如果今天大家照遍照…… → `But if today everyone takes photos and doesn't bring you, would you be more—?`：`照遍照→takes photos`，`没有→and doesn't`，`带你去→bring you`，`更同→more`。结论：通过；`不会` 英文省略 `not`，不硬连。
- **P12-S3** 就是神经人需要的…… → E3 `That is what a neurotic person needs.`；E4 `I just guess he is very unique...the most special one he looks for.`：`神经人→neurotic person`，`厚词→phrase`，`渣了十几个女孩→scummed a dozen girls`，`不渣我→doesn't scum me`，`只缺我一个→only lacks me`，`找钱最特别的那一个→the most special one he looks for`。结论：通过。

### P13（9 句对 9 句）

- **P13-S1** 首先刚才老师这个例子…… → `First, the teacher's example just now — he has already admitted it.`：`首先→First`，`刚才→just now`，`例子→example`，`已经→already`，`认了→admitted`。结论：通过。
- **P13-S2** 先说渣男…… → `Let's talk about the scumbag first...is there something wrong with me?`：`渣男→the scumbag`，`人都爱→loves everyone`，`就不爱我→but not me`，`我是不是有点什么问题→is there something wrong with me`。结论：通过。
- **P13-S3** 同时那么多…… → `There are so many at the same time, why pursue only me?`：`同时→at the same time`，`那么多→so many`，`才→only`，`追求→pursue`。结论：通过。
- **P13-S4** 我觉得我可能会想为什么…… → `I think I might wonder why, and then I start to doubt myself.`：`会想→wonder`，`然后→then`，`开始→start`，`怀疑→doubt`，`自己→myself`。结论：通过。
- **P13-S5** 我小时候有个这种阶段…… → `When I was little, I had this stage...but not me alone.`：`小时候→little`，`阶段→stage`，`男生→boys`，`所有女的→all the girls`，`追过→pursued`，`单单→alone`。结论：通过；`他` 英文省略，不硬连。
- **P13-S6** 我觉得好没变得好痛苦啊。 → `I felt so much pain.`：`觉得→felt`，`好→so`，`痛苦→pain`。结论：通过；`好没变得` 是口语填充，不逐字硬造。
- **P13-S7** 我恰觉的是他对我这种保护…… → `I happen to think it is his protection and clear boundaries toward me.`：`恰觉→happen to think`，`保护→protection`，`明确→clear`，`边界感→boundaries toward me`。结论：通过。
- **P13-S8** 如果还没有像普通女神都一样…… → `If it were not the same as an ordinary goddess...wouldn't that be even more angering?`：`普通女神→ordinary goddess`，`没有→no`，`区别→difference`，`更→even more`，`生气→angering`。结论：通过；`任何` 英文合并进 `at all`，不硬连。
- **P13-S9** 你就是喜欢区别是吧？ → `You just like differences, right?`：`就是→just`，`喜欢→like`，`区别→differences`，`是吧→right`。结论：通过。

### P14（6 个中文句，对 7 个英文句）

- **P14-S1** 比如说，我今天拥有健康…… → `For example, I have health today...I'd better still remember the misery.`：`拥有→have`，`健康→health`，`这么多人都健康→so many people are healthy`，`特别→special`，`惨记→remember`。结论：通过。
- **P14-S2** 你这个意思好…… → `Your meaning is good...how it is viewed.`：`意思→meaning`，`属性→attributes`，`有好有坏→has good and bad`，`怎么看→how it is viewed`。结论：通过。
- **P14-S3** 所以今天我们还是想要明月照顾…… → `So today we still want the moon to shine on us, right?`：`还是→still`，`想要→want`，`明月→the moon`，`照顾→to shine`，`对吧→right`。结论：通过。
- **P14-S4** 这是一个整体来讲是一个好的东西。 → `This is overall a good thing.`：`这是→This is`，`整体→overall`，`好的东西→good thing`。结论：通过；第二个 `是 / 一个` 英文合并，不硬连。
- **P14-S5** 现在有他觉得…… → `Now some think that if it shines on me and also on others, I am not special enough.`：`现在→Now`，`有他→some`，`觉得→think that`，`照我→shines on me`，`还照别人→also on others`，`不够特殊→not special enough`。结论：通过。
- **P14-S6** 那我方觉得如果照了所有的人都不照你…… → `Then our side thinks that if it shines on everyone but not on you...a worse result.`：`我方→our side`，`所有人→everyone`，`不照你→not on you`，`那个时候→at that time`，`一定→definitely`，`怀疑自己→suspect yourself`，`更差的结果→a worse result`。结论：通过。
- **P14-S7** 这是我的世界。 → `This is my world.`：`这→This`，`是→is`，`我的→my`，`世界→world`。结论：通过。

### P15（1 句对 1 句）

- **P15-S1** 对，所以这个意思就是…… → `Right, so this means that when you possess something...you would only hurt more.`：`意思就是→means that`，`拥有→possess`，`懂得珍惜→know how to cherish it`，`连……都→even`，`没有→didn't have`，`只会→would only`，`更痛→hurt more`。结论：通过。

## 四、保留的合法搭配

以下不是“硬连”，是英文里本来就成立的轻动词或固定框架，已保留：

- `发短信→send a message`（P10）
- `感到痛苦→feel pain`（P4、P6）
- `带来→bring`（P7）
- `对……公平→be fair to...`（P5、P7）
- `让别人不去照→stop others from using`（P2）
- `无处宣泄→have no place to vent`（P5）
- `照毕业照→take a graduation photo`（P12）
- `渣了十几个女孩→scummed a dozen girls`（P12）
- `怀疑自己→doubt / suspect yourself`（P13、P14）

## 五、结构与语义校验

- 937 个中文实词，905 条连线，758 个实词有目标，覆盖率 80.9%。
- `zl` 与 `z` 等长，`el` 与 `e` 等长。
- 所有目标都是英文实词；目标为标点的连线 0 条。
- 所有 `zl → el` 双向一致，无单向悬挂。
- 同一段内没有两个中文词共用同一个英文目标。
- 按手工句对检查：**跨句错连 0 条**。
- 逐条 CSV：`reports/debate-alignment-2025-pang-one-v-six-links-2026-12-13.csv`，共 1,149 行数据（保留 509、删除 244、新增 396）。

## 六、剩余 179 个未连实词怎么处理

这些不是“翻译丢了”，主要是以下四类，均不硬连：

1. **英文主动省略**：如 P1 `我问`、P3 `去教`、P10 第二个 `发`、P12 `不会`、P13 `任何`。
2. **中文复合词被英文合并成一个词**：如 `每个人→everyone`、`渣男→scumbag`、`所有女的→all the girls`、`更差→worse`。
3. **同一中文词重复出现，英文只保留一次**：如多个 `都 / 也 / 很 / 就 / 的 / 了`。
4. **口语填充或转写残字**：如 `好没变得`、`给崇拜`、`男`（`渣男` 的拆字）。

如果后续要追求更高覆盖率，只能改英文译文或把功能词也纳入连线；本轮按“可靠对应优先”没有这样做。

## 七、测试与上线状态

- `pnpm exec vitest run src/lib/__tests__/debate-transcripts.test.ts`：12 项中 11 项通过；唯一失败是既有金句映射缺 `2023-pang-sweat-inquiry`、`2025-pang-duo`，与本篇逐词对齐无关。
- `pnpm exec vitest run src/lib/ielts/__tests__/alignment.test.ts`：2 项全部通过。
- 本篇 JSON、报告、CSV 均未 commit、未 push、未部署。按你的要求，确认后再上线。
