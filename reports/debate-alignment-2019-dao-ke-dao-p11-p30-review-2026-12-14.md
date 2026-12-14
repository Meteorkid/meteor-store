# 《道可道》第 11 篇 P11–P30 逐词对齐复核

- 篇目：`2019-dao-ke-dao`
- 批次：P11–P30（20 段）
- 日期：2026-12-14
- 数据：`src/data/debate-alignments/transcripts/2019-dao-ke-dao.json`
- 逐条明细：`reports/debate-alignment-2019-dao-ke-dao-p11-p30-links-2026-12-14.csv`

## 一、结论

本批按“逐句重排、逐条保留或删除”的方式重做，不用覆盖率倒推连线。

| 指标 | 旧稿 | 新稿 |
|---|---:|---:|
| 中文实词 | 513 | 513 |
| 连线 | 407 | 454 |
| 覆盖实词 | 380（74.1%） | 397（77.4%） |
| 旧线保留 | — | 309 |
| 旧线删除 | — | 98 |
| 新增 | — | 145 |

删除的 98 条中：

- 61 条是旧稿同段多个中文词共用同一个英文目标；
- 37 条是词义不成立，或同一中文词连到了另一处出现的英文词（同词异位）。

没有为了覆盖率把“能连但不对”的线补回来；也没有把 `论证义务 → burden of proof`、`除了……之外 → Apart from`、`四位 → four speakers`、`更多 → more` 这类合法搭配误删。

## 二、逐段结果

| 段 | 实词 | 旧连/覆盖 | 新连/覆盖 | 保留 | 删除（共用/其他） | 新增 |
|---|---:|---:|---:|---:|---:|---:|
| P11 | 29 | 21/19 | 23/20 | 15 | 6（5/1） | 8 |
| P12 | 33 | 24/23 | 28/22 | 19 | 5（0/5） | 9 |
| P13 | 16 | 14/13 | 17/14 | 9 | 5（5/0） | 8 |
| P14 | 20 | 19/18 | 18/15 | 12 | 7（4/3） | 6 |
| P15 | 14 | 9/9 | 9/9 | 9 | 0（0/0） | 0 |
| P16 | 12 | 9/9 | 12/11 | 8 | 1（0/1） | 4 |
| P17 | 15 | 12/12 | 14/13 | 11 | 1（1/0） | 3 |
| P18 | 13 | 4/4 | 16/13 | 4 | 0（0/0） | 12 |
| P19 | 43 | 35/34 | 43/37 | 30 | 5（3/2） | 13 |
| P20 | 33 | 25/25 | 28/24 | 17 | 8（4/4） | 11 |
| P21 | 3 | 1/1 | 2/2 | 0 | 1（0/1） | 2 |
| P22 | 17 | 10/10 | 13/10 | 9 | 1（0/1） | 4 |
| P23 | 1 | 1/1 | 2/1 | 1 | 0（0/0） | 1 |
| P24 | 42 | 32/30 | 33/30 | 22 | 10（6/4） | 11 |
| P25 | 26 | 17/15 | 21/18 | 13 | 4（3/1） | 8 |
| P26 | 21 | 18/17 | 19/17 | 13 | 5（3/2） | 6 |
| P27 | 40 | 32/32 | 36/32 | 24 | 8（6/2） | 12 |
| P28 | 47 | 52/41 | 39/37 | 28 | 24（15/9） | 11 |
| P29 | 75 | 59/55 | 68/60 | 53 | 6（5/1） | 15 |
| P30 | 13 | 13/12 | 13/12 | 12 | 1（1/0） | 1 |

覆盖偏低的段落主要是英文主动省略或把中文并列词合并，例如 P22（10/17）、P25（18/26）。这些位置保留空白，没有为了数字硬连。

## 三、逐段修正

### P11

- `除了 意义 之外` 拆成 `Apart`（除了）与 `from`（之外），不再让 `除了` 独占 `from`。
- `别的 说法` → `other reason`；`其他 的 道` → `other Dao`，两个 `other` 按出现位置分开。
- `为什么` → `why`，`必须` → `must`，`谈` → `discussed`。
- `还有 没有` 处理为 `is there`；`这么 讨论` 处理为 `discuss it that way`。

### P12

- 三个 `讲道` 分别落到三处 `spoke of Dao`，不再把第二处 `讲道` 连到第三处 `spoke`。
- 三个 `老子` 分别落到 `Laozi’s`、`Laozi`、`Laozi`。
- `跟` → `as`，`同` → `same`，`级别` → `level`；旧稿 `同 → as`、`跟 → and` 已删除。
- `这个 很棒` 处理为 `is excellent`，`这个` 不冒充 `the`。

### P13

- `你方 四位` → `your four speakers`：`你方 → your`，`四位 → four speakers`。
- 第一个 `能力` → `ability`；第二个 `能力` 在 `others have it` 中落到 `it`。
- `诠释` 只保留第一个 `interpret`；第二处 `诠释` 在英文中省略，不再硬连。

### P14

- `道 不可 道` → `the Dao cannot be expressed`，三个词各自落点。
- `答 不 出来` → `cannot answer`；`不 代表` → `does not mean`。
- `可能` → `might`，`别人` → `someone else`。
- 删除 `不可 → cannot`（旧稿连到了前一句的 `cannot answer`）。

### P15

- `找出` → `find`，`能够` → `can`，`讲` → `speak`，`人` → `person`。
- `是 谁` → `Who`，不再把 `是` 单独连到 `Who`。

### P16

- `职 中学 长` → `vocational school senior`；`学长 他们` → `the seniors`。
- 旧稿 `学长 → senior` 是同词异位，已删除；`周帅` 拆为 `Zhou Shuai`。
- `都` → `all`，`厉害` → `formidable`。

### P17

- `论证 义务` 按词义落到 `proof`、`burden`，保留旧稿两条线；英文短语顺序是 `burden of proof`，不按中文顺序强行重排。
- `讨论` → `discuss it`；`待会` → `later`；`谢谢` → `Thank`。
- 第二个 `你` 落到第二处 `you`，不再和第一处共用。

### P18

- `第一个 问题` → `First question`；`您 方说` → `you say`。
- 两个 `大道` 分别落到两处 `great Dao`；`小道` → `small Dao`。
- `跟` → `from`，`区分` → `distinguish`，`怎么` → `do`。

### P19

- 按 5 个中文句对 5 个英文句重排，`终极 奥义` 的两处出现分别落点。
- 两个 `告诉` 分别落到 `tell`（22）与 `tell`（36）；两个 `你` 分别落到 `you`（20/38）。
- `哪个 是 大道` → `whether it is great`；第二个 `哪个` → `or`，`小道` → `small`。
- `详细描述` → `describe it in detail`；`没` 在 `没办法` 中落到 `cannot`。
- `绝对真理` → `absolute truth`，`整全` → `whole`；旧稿 `整全 → truth` 已删除。

### P20

- 第一个 `没有` → `have no`；第二个 `没有` 在 `没有办法` 中 → `cannot`。
- `这场 比赛 的 道` → `the Dao in this debate`；`到底 可 不可 道` → `whether ... can be expressed`。
- 引文里的 `道 可道` 与 `第二个 道` 分开：`Dao`（54）、`can be expressed`（56–60）、`second Dao`（46–48）。
- `对 不 对` → `correct`。

### P21

- `对` → `Yes`；`没有 错` → `correct`。
- 旧稿 `对 → correct` 是把答语和判断词混在一起，已删除。

### P22

- 第一个 `道` → `Dao`（16），第二个 `道` → `Dao`（28）。
- `以前 的 意思` → `earlier meaning`；第二个 `意思` 是动词 `mean`。
- `甲骨文` → `oracle-bone script`。

### P23

- `道路` → `A road`；旧稿只连 `road`，本批补上 `A`。

### P24

- `训诂` → `glossed`，`当作` → `as`，`语言` → `language`。
- `宋朝 之后 才` → `only after the Song dynasty`：`才 → only`，`之后 → after`，`宋朝 → Song dynasty`。
- `道` 的三处出现分别落到 `Dao`（18/32/64）。
- `一地 … 一地` → `one place … another`；`到达` → `to`。
- `传达` → `transmission`，`方式` → `means`；`算是` → `counts`。
- `各种 法门` → `various methods`；旧稿 `到达 → counts`、`一种 → one` 已删除。

### P25

- `不同 的 注释` → `different commentaries`；`用 言语 表达 它` → `express it in language`。
- `更 多` 合并到 `more`，不把 `更`、`多` 各连一次。
- `需要 描述 的 空间` → `space for description`；`倒 漏斗` → `inverted funnel`。
- `程序 越来越 多` → `more and more procedure`；`越来越` 落到 `more and more`。

### P26

- `不可 证` → `unfalsifiable`；`证明` → `prove`；`方式` → `way`。
- `我道` 拆为 `me` 与 `Dao`；`一定 是 语言` → `must be language`。
- 旧稿 `方用 → unfalsifiable`、`不可 → Dao` 都是句内错位，已删除。

### P27

- 第一句 `不是 不可 证` → `It is not unfalsifiable`。
- 第二句 `不是 说` → `did not say`，`不 知道` → `do not know`，`道` → `Dao`。
- 第三句 `怎么 告诉 我道` → `how do you tell me Dao`。
- 第四句 `道 必然 是 一种 终极` → `Dao must be an ultimate`；`大部分` → `most`；`那个 道` → `that Dao`。
- 旧稿 `那个 → that`（相对代词）已删除，改到 `that Dao` 的 `that`。

### P28

- 第一句两个 `道 不可 道` 分别落到 `the Dao cannot be expressed` 的两处。
- `第二个 道` → `the second Dao`；`意思` → `meaning`；`怎么 告诉 我` → `how do you tell me`。
- 第二句 `第一个 没有 办法 说` → `the first cannot be spoken`；`第二个 是 用 日常 语句` → `the second is expressed in everyday phrases`。
- `说三道四` → `talk nonsense`，`说道` → `say`，`写道` → `write`，`都 是 用 语言 在 表达` → `all using language`。

### P29

- 第一句 `没有 回答` → `did not answer`；`我 的 问题` → `my question`。
- 第二句 `已经 证明` → `have shown`；`至少 从 训诂学 来看` → `at least from philology`；`老子 的 意思 不是 这样` → `Laozi does not mean that`。
- 第三句 `倒 过来 问` → `ask in turn`；`道 言说` → `speaking the Dao`；`道 可言` → `the Dao can be spoken`。
- 第四句 `只能 说出` → `can only say`；`他 的 选择` → `his choice`。
- 第五句 `为什么 这样 选择` → `why he chose it`；`他 绝对 不止 语言` → `it is absolutely not only language`。
- 第六句 `底下 的 各位` → `everyone here`；`用 什么 方式 来 悟道` → `what method to use to awaken`。

### P30

- `方便 法门` → `skilful means`；`提供` → `offer`。
- `打坐` → `meditate`；`做 义工` → `do volunteer work`；`或者` → `or`。

## 四、结构校验

- 513 个中文实词，454 条连线，覆盖 397 个（77.4%）。
- 中文非实词作源：0 条。
- 英文非实词作目标：0 条。
- 同段多个中文词共用同一英文目标：0 条。
- `zl` / `el` 双向不一致：0 条。
- 跨句错连：0 条（P11–P30 按 43 个中文句、45 个英文句手工分组）。
- P1–P10 与 P31–P123：与批次前逐段 SHA-256 一致，未改动。

## 五、验证

```bash
pnpm exec vitest run \
  src/lib/__tests__/debate-transcripts.test.ts \
  src/lib/ielts/__tests__/alignment.test.ts \
  src/components/debate-transcripts/__tests__/DebateReader.test.tsx
```

3 个测试文件、20 项测试全部通过。

## 六、状态

本批已写入 JSON，**未 commit、未 push、未部署**。按用户要求，确认后再上线。

下一批：P31–P50。
