# 2019「道可道」P51–P123 首批修补（9 段）

- 篇目：`2019-dao-ke-dao`
- 日期：2026-12-14
- 范围：P57、P72、P77、P80、P89、P92、P100、P106、P112。这 9 段旧稿的共同问题是英文句子跨句落点（中文一句对英文两三句时，旧连线直接串到下一句）。
- 规则：中文实词作源、英文实词作目标；一段内同一英文目标只给一个中文源；中文一句对英文多句时，按语义落点重新分组，不按词序对齐。

## 结果

| 段 | 实词 | 旧覆盖 | 新覆盖 | 连线 |
|---|---|---|---|---|
| P57 第九章「功成身退」 | 10 | 5 | 9 | 19 |
| P72 老子自己讲了四种道 | 27 | 11 | 19 | 26 |
| P77 小道可传递、逍遥不可表达 | 45 | 29 | 38 | 41 |
| P80 名可名 | 14 | 5 | 13 | 22 |
| P89 老子与小道是否冲突 | 21 | 13 | 16 | 23 |
| P92 老子是兵家、道可道什么意思 | 77 | 46 | 54 | 64 |
| P100 世尊拈花、迦叶微笑 | 81 | 50 | 58 | 64 |
| P106 车不能载你去的逻辑 | 39 | 23 | 31 | 40 |
| P112 什么叫「可以」 | 77 | 49 | 58 | 67 |
| 合计 | 391 | 231 | 296 | 366 |

## 逐段要点

- **P57**：`功成身退 → retire when the work is done`（6 个英文词一条线），`天之道 → the Dao of Heaven`；`要`（12）英文无对应，断线。
- **P72**：`可道 → can be spoken`、`四种 → four`、`方式 → ways`、`实行 → practising`，四处各归其位；`以上` 不补。
- **P77**：`小道 → the small Dao`、`言语 → speech`、`传递 → transmitted`、`中庸 → follow the mean`、`中道 → the mean` 分开；`没` 与 `办法` 只保留 `没 → cannot`，`办法` 断线（英文无对应）。
- **P80**：`名可名 → the name that can be named` 拆成 name / can / be / named 四条，`非常 → eternal` 两处分别落 `eternal Dao` 与 `eternal name`。
- **P89**：`两层 → two layers`、`矛盾 → contradiction`、`怎么 → How`、`解释 → explain`；`呀` 无对应。
- **P92**：`兵家 → a military strategist`、`帝王 → rulers`、`统治 → rule`、`普及 → spreading` 全部落位；`对方没有你知道` 的 `对方` 英文省略，断线。
- **P100**：`世尊拈花 → The Buddha held up a flower`、`迦叶 → Mahakasyapa`、`无为 → non-action`（三处）、`体验 → experience`、`自己 → yourself`；`今天` 与 `一些` 英文省略，断线。
- **P106**：`还要 → still have to`、`上车 → get in`、`开门 → open the door`、`下车 → get out`、`交通工具 → vehicle`；`到底 → exactly`、`什么 → What` 换位后归位。
- **P112**：`充分条件 → a sufficient condition`（两处）、`论证 → you have proved`、`不然 → Otherwise`、`偶然 → accidental`、`起作用 → worked`；`都`、`了` 断线。

## 校验

- 9 段双向引用一致，`zl`/`el` 长度匹配，无同段双占目标。
- `pnpm exec vitest run src/lib/__tests__/debate-transcripts.test.ts src/components/debate-transcripts/__tests__/DebateReader.test.tsx`：18 项通过。
- 全篇覆盖升至 5,711 / 8,166（69.9%）。

## 仍待处理

- 大段 P67（547 实词）、P83（390）、P84（503）、P122（941）、P123（729）仍是旧稿，跨句与错位最集中，需逐句重排。
- P1–P50 之外的其余中段尚未逐条复核。