# 辩论双语文稿（源稿归档）

线上栏目是学习区的 **`/study/debate`**，与「雅思写作对照」同级：

- 列表页：`src/app/[locale]/study/debate/page.tsx`
- 详情页：`src/app/[locale]/study/debate/[slug]/page.tsx`
- 内容数据：`src/data/debate-transcripts/`
- 协议与排序：`src/lib/debate-transcripts/`
- 导航入口：`src/data/header-navigation.ts` 的 `learn` 分组；学习区左栏在 `src/lib/learn-nav.ts`

本目录只保留逐字稿的 Markdown 源稿，方便离线校对、引用和二次编辑，**不参与站点构建**。线上正文以 `src/data/debate-transcripts/*.ts` 为准。

当前线上收录 2017–2026 十四篇完整发言：十一场结辩、2017 年《世界听我说》冠军争夺战发言，以及 2019 年《奇葩说》第六季的队长选拔赛「精致穷」和魔王驾到赛「伴侣在大城市找到很好的工作」两场完整发言。来源覆盖华语辩论世界杯、华语辩坛老友赛、国际华语辩论邀请赛、华语辩论世界杯名校邀请赛与《奇葩说》；决赛发言、结辩、综艺发言分开标注，不把三者混为一谈。

## 新增一篇

1. 从源视频取音轨，转 16 kHz 单声道 WAV。
2. Whisper large-v3-turbo 识别；长音频按 25–30 秒切块，避免开场掌声导致整段幻觉。
3. 以画面硬字幕和公开文字记录逐段校订：人名、书名、诗词引文必须回查原文。
4. 按语义分段，中文与英文逐段对照；时间码取该段在视频中的实际起点。
5. 在 `src/data/debate-transcripts/` 新建 `{year}-{slug}.ts`，按 `DebateTranscript` 协议填写，并在 `index.ts` 注册。
6. 跑 `pnpm exec vitest run src/lib/__tests__/debate-transcripts.test.ts` 与 `pnpm exec tsc --noEmit`。

## 约定

- 不改写、不摘要、不把口语修成书面语；明显的口误用方括号补正，不直接删掉。
- 视频没有硬字幕的段落，按音轨与上下文校订；听不清的虚词从略，不补写新观点。
- 诗词引文按通行版本标点，不用视频字幕里的断句。
- 每篇注明场合、辩题、立场、辩手、时长与视频来源。
- 文末保留版权说明：文本仅供学习与研究，著作权归原作者及赛事主办方。
- 电视综艺的碎片化发言、议题敏感或版权状态不清的片段暂不收录。
- 结辩与决赛立论可以同库，但 `side` 必须写清是哪一种；不要为了凑年份把普通节目发言标成结辩。
