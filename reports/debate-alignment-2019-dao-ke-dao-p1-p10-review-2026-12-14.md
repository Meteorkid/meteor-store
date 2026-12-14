# 2019《道可道》第 11 篇第一批（P1–P10）逐词对齐复核

## 结论

本批只重做第 11 篇 `2019-dao-ke-dao` 的前 10 段（P1–P10），共 1,273 个中文实词、77 个中文句（其中 P1/P2 为 63 个句组）。旧稿在这 10 段有 762 条连线、覆盖 699 个实词（54.9%）；新稿 1,338 条连线、覆盖 949 个实词（74.5%）。

旧线逐条裁决：保留 469 条、删除 293 条、新增 869 条。删除的 293 条里，189 条是旧稿同段多个中文词共用同一个英文目标，104 条是词义不成立或句内位置错位。没有为了覆盖率硬补线。

**P11–P123 未改动**，仍为旧稿；本批没有 commit、没有 push、没有部署。按你的要求，确认后才上线。

## 为什么分批

这一篇共 123 段、8,166 个中文实词，体量约为前 10 篇单篇的 8–30 倍。仅 P1、P2 两段就有 1,127 个实词、63 个句组，已经超过此前多数整篇。按“逐句重排、逐条保留或删除”的粒度，一次做完 123 段无法保证逐词复核，因此先交付 P1–P10 这一批。

## 逐段统计

| 段 | 实词 | 旧连/覆盖 | 新连/覆盖 | 保留 | 删除（共用/词义） | 新增 |
|---|---|---|---|---|---|---|
| P1 | 511 | 303/270 | 605/390 | 173 | 130（87/43） | 432 |
| P2 | 616 | 364/338 | 591/450 | 227 | 137（89/48） | 364 |
| P3 | 10 | 4/4 | 16/8 | 4 | 0（0/0） | 12 |
| P4 | 3 | 2/1 | 11/3 | 0 | 2（0/2） | 11 |
| P5 | 34 | 20/20 | 30/27 | 17 | 3（2/1） | 13 |
| P6 | 24 | 19/17 | 20/17 | 12 | 7（4/3） | 8 |
| P7 | 9 | 5/5 | 9/6 | 5 | 0（0/0） | 4 |
| P8 | 22 | 12/11 | 18/17 | 8 | 4（4/0） | 10 |
| P9 | 26 | 18/18 | 21/17 | 13 | 5（1/4） | 8 |
| P10 | 18 | 15/15 | 17/14 | 10 | 5（2/3） | 7 |
| **合计** | **1,273** | **762/699** | **1,338/949** | **469** | **293（189/104）** | **869** |

## 逐段审查

### P1：开场与“道可道”的定义

28 个中文句、38 个英文句。旧稿把 `第一个“道”`、`第二个“道”` 的多处 `道` 混连到 `reason`，把 `字` 连成 `knowledge`，把 `可道` 整段压到单个 `expressed`。新稿按句组拆开：

- `第一个“道” → the first “Dao”`、`第二个“道” → the second “Dao”`，不再让两个 `道` 共用一个 `Dao`。
- `指道理、知识、观点、价值观 → means reason, knowledge, viewpoints and values`，逐词落点。
- `能不能被表达、被理解或被体会 → whether the Dao can be expressed, understood or experienced`，`能/不能/被/表达/理解/或/体会` 各归其位。
- `老子第九章 → Chapter 9`，`老子` 不硬连到 `Chapter`；`解读 → read`，`从` 不再冒充 `read`。
- `功成身退 → retire when the work is done`、`急流勇退 → when to withdraw`、`符合天道 → accords with the Dao of Heaven`，保留合法动宾/固定搭配。
- `损有余而补不足 → reduces the excessive and supplements the deficient`；`劫贫济富 → robbing the poor to feed the rich`，按词组整体落点，不把 `劫/贫/济/富` 拆成四个错词。
- `道不可不道 → the Dao cannot not be expressed`，否定框架完整保留。

本段旧稿 303 条线中删除 130 条，其中 87 条是同段共用目标；新增 432 条。覆盖从 270 升到 390，但没有把英文主动省略的 `很/一起/那么/这样/丰硕的成果` 等硬补。

### P2：反方立论“道不可道”

35 个中文句、43 个英文句。旧稿 364 条线，最严重的问题是 `道不可道` 只连 `cannot`，`道` 的两次出现没有落点；`语言`、`经验`、`共识` 多处共用同一目标；`注释` 链的 `commentary upon commentary / commentaries require more commentaries` 整段错位。

本段重排的关键位置：

- `道不可道 → The Dao cannot be expressed`，三个词各自落点。
- `我可以举起八十斤的哑铃 → I can lift an eighty-jin dumbbell`；`把哑铃扛起来 → lift it`，`哑铃` 第二次出现拆到 `it`，不再和第一次共用 `dumbbell`。
- `我可以从纽约开车到珠海 → I can drive from New York to Zhuhai`；`单靠开车本身 → driving alone`，`单靠/开车/本身` 分开。
- `人可以单单凭借语言，就可以传达到让其他人悟道 → can a person, by language alone, sufficiently bring another person to awaken to the Dao`；`其他人` 落 `another person`，`悟道` 落 `awaken to the Dao`。
- `道不可道前后两个道意义截然不同 → The two Dao ... mean completely different things`；`两个` 与 `意义` 不再抢同一个 `two/mean`。
- `认知/感知/体悟` 三个层次分别落 `cognition / perception / awaken`；`通过逻辑分析得出道的规律` 落 `through logical analysis, one arrives at the pattern of the Dao`。
- `语言并非天然存在，而是人类社会集体共识下的产物 → Language is not natural; it is a product of collective human convention`；`并非/而是/集体/共识/产物` 逐项对应。
- `爱斯基摩人长期活在冰天雪地，语言中有多达几十种对雪的形容` 按 `Inuit / living for generations / ice and snow / dozens of words for snow` 重组，不把 `人` 硬连到 `Inuit`。
- `注释的结果需要更多注释去注释 → the commentaries require more commentaries`：`注释` 的三次出现按 `commentary / commentaries / commentaries` 的位置拆开，`结果` 不再冒充 `the`。
- `得之于人者太多，出之于己者太少 → have received too much from others and given too little of yourself`；`之于/人者/太多/出之于己/者/太少` 分别落 `from / others / too much / and given / of yourself / too little`。
- `不是逻辑语言而变得一滩浑水 → is not logical language, it becomes a muddy pool`；`不是` 不再和 `而` 共用一个 `not`。
- `悟道者要创造出更精细的语言`：`创造 → creates`，`要` 不抢 `creates`；`与大众断开连接` 由 `会/与` 承担 `disconnects/from`，不把 `断开连接` 硬塞给 `awakened`。
- `让你自己从行为当中去体会，而不是用言语去表达 → so that you experience it through action, not through speech`；`行为` 落 `experience it through action`，`言语` 落 `speech`。

本段旧稿删除 137 条（89 条共用目标、48 条词义/位置错），新增 364 条。覆盖从 338 升到 450。

### P3–P10：短问短答

- P3：`道可道，非常道 → The Dao that can be spoken is not the eternal Dao`；`第二句是什么 → What is the second line`，`什么` 不再抢 `line`。
- P4：`名可名，非常名 → The name that can be named is not the eternal name`；旧稿只连 `名 → name/named`，新稿补齐 `名可名/非常/名`。
- P5：`它讲的是什么 → What does it say`；`可以被一个名字用来形容 → can be named`；`被语言界定 → be defined by language`；`根据权威不能够用语言来表达 → what cannot, on authority, be expressed in language`。旧稿 `根据/不` 共用 `cannot`、`用/表达` 共用 `expressed`，已拆开。
- P6：`第二句是用来补充第一句的 → the second line supplements the first`；`第一个论点和第二个论点 → our first and second arguments`；`并不是直接用来补充这个前提 → are not directly supplementing that premise`。
- P7：`不要纠缠 → Let us not get stuck`；`第二件事 → Second`；`道是什么 → what is Dao`。
- P8：`道可以是各种各样的东西 → Dao can be many things`；`我们的价值观、道理、知识 → our values, reasons, knowledge`；`都可以叫做道 → all can be called Dao`。
- P9：`我们达成共识 → we agree`；`你方后面讲的不是老子的道 → what you discuss later is not Laozi’s Dao`；`为什么我们要讨论不是老子讲的道 → why should we discuss what is not Laozi’s Dao`。旧稿把 `我们/要` 错配成 `should/we`，已对调。
- P10：`因为今天这个辩题既然有社会意义 → Because the motion has social meaning`；`我们当然要看今天应该鼓励人怎么做 → we should ask what people should be encouraged to do today`。

P3–P10 合计删除 26 条、新增 73 条，主要是短句里的共用目标和语序错位。

## 保留的合法搭配

以下不是“为了覆盖率硬连”，而是中文词组与英文词组在句内确实互为对应，按词组整体保留：

- `登上决赛的殿堂 → stand in this final`
- `先清一下定义 → Let me clear up the definitions`
- `建立功业 → establish merit`
- `急流勇退 → when to withdraw`
- `符合天道 → accords with the Dao of Heaven`
- `损有余而补不足 → reduces the excessive and supplements the deficient`
- `悟道 → awaken to the Dao`
- `形成集体共识 → form a collective consensus`
- `产生共鸣 → resonance`
- `传道 → transmit the Dao`
- `表达感受 → express feeling`
- `达成共识 → agree`

## 结构校验

- P1：28 个中文句对 38 个英文句，手工句组内落点；无跨句错连。
- P2：35 个中文句对 43 个英文句，手工句组内落点；无跨句错连。
- P1–P10：目标为标点 0 条；同段多词共用同一英文目标 0 条；中文非实词作源 0 条；`zl/el` 双向不一致 0 条。
- P11–P123：与备份 `/tmp/old-dao.json` 逐段 SHA-256 对比一致，未改动。
- 旧线逐条 CSV：1,631 行数据（旧线 762 行 + 新增 869 行），列为 `篇目,段号,中文词序号,中文词,英文词序号,英文词,裁决,依据`，UTF-8 BOM。

## 测试

```text
pnpm exec vitest run src/lib/__tests__/debate-transcripts.test.ts \
  src/lib/ielts/__tests__/alignment.test.ts \
  src/components/debate-transcripts/__tests__/DebateReader.test.tsx
```

结果：3 个测试文件、20 个测试全部通过。

## 仍未连的词

P1–P10 仍有 324 个实词未连（25.5%），主要是四类：

1. 英文主动省略：如 `很/一起/那么/这样/丰硕的成果`、`人类社会的“社会”`、`各种细致的命名` 中的 `各种`。
2. 中文复合词被英文合并成一个词：如 `冰天雪地 → in ice and snow`、`民以食为天 → the experience`、`断开连接 → disconnects from`。
3. 重复的修饰词或代词：如第二个 `你/道`、`都/也/就/才`、`的/了/着`。
4. 口语残字和量词：如 `个/点/种/件`。

没有把上述词硬连到相邻英文词上；这也是本批覆盖率低于此前“自动补线”版本的原因。

## 上线状态

- 未 commit
- 未 push
- 未部署
- 下一批：P11–P30（约 500 个实词），仍按逐句重排、逐条保留或删除处理
