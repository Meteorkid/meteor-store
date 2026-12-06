import type { DebateTranscript } from '@/lib/debate-transcripts/types';

/**
 * 2026 华语辩论世界杯总决赛：中国人民大学 vs 澳门大学。
 *
 * 这场常被误传成“詹青云/庞颖辩人生证明自己”。实际决赛辩手是人大与澳大，
 * 詹、庞只参加了赛后表演赛。正文只收公开报道能逐字核对的正方原话；
 * 反方保留报道转述的立场，不补写不存在的“逐字稿”。
 */
export const worldCupFinal2026: DebateTranscript = {
  slug: '2026-world-cup-final-prove-yourself',
  year: 2026,
  date: '2026-07-19',
  title: {
    zh: '人生需要/不需要证明自己',
    en: 'Does Life Require Proving Yourself?',
  },
  topic: {
    zh: '人生需要/不需要证明自己',
    en: 'Does life require proving yourself?',
  },
  event: {
    zh: '2026 华语辩论世界杯 · 总决赛',
    en: '2026 Chinese Debate World Cup · Final',
  },
  side: {
    zh: '正反双方 · 公开报道节选',
    en: 'Both sides · Excerpt from public reports',
  },
  team: {
    zh: '中国人民大学 vs 澳门大学',
    en: 'Renmin University of China vs University of Macau',
  },
  speaker: {
    zh: '中国人民大学辩论队（正方）',
    en: 'Renmin University of China (Affirmative)',
  },
  duration: '56:01',
  excerpt: true,
  format: 'excerpt',
  sourceNote: {
    zh: '正方言行逐字引自中国人民大学新闻网 2026-08-03 报道；反方只保留该报道转述的立场，未逐字复原。时间码按公开全场视频（56:01）的环节位置估算，用于跳转，不是逐字听写。詹青云、庞颖只参加赛后表演赛，不是本场辩手。',
    en: 'The affirmative quotations are verbatim from Renmin University’s report of 3 August 2026; the negative side is only the position paraphrased in that report, not a verbatim reconstruction. Timecodes are approximate section positions in the public 56:01 full video and are used for navigation, not as a verbatim transcript. Zhan Qingyun and Pang Ying only appeared in the post-final exhibition; they were not debaters in this match.',
  },
  videoUrl: 'https://www.bilibili.com/video/BV18bK26hEwf/',
  videoLabel: 'Bilibili · 2026 总决赛全场 56:01',
  summary:
    '2026 华语辩论世界杯总决赛，中国人民大学 5:0 战胜澳门大学。正方主张证明自己不是外部考题，而是为自我认知提供证据；反方以“证明与热爱相冲突”反击。',
  summaryEn:
    'Renmin University of China defeated the University of Macau 5–0 in the 2026 Chinese Debate World Cup final. The affirmative argued that proving yourself is not an external exam but evidence for self-knowledge; the negative replied that proof and love conflict.',
  tags: ['辩论', '华语辩论世界杯', '双语', '2026', '成长'],
  segments: [
    {
      time: '03:00',
      zh: '证明自己不是给人生增加一道外部的考题，而是为自我认知提供证据。',
      en: 'Proving yourself does not add another external exam to life; it provides evidence for self-knowledge.',
    },
    {
      time: '08:00',
      zh: '往往是那些已经证明了自己的人，才能享受纯粹的热爱。',
      en: 'It is often those who have already proved themselves who can enjoy a purer love.',
    },
    {
      time: '27:00',
      zh: '反方主张：证明和热爱相冲突，因此不需要证明自己。',
      en: 'The negative argued that proof and love conflict, and therefore one need not prove oneself.',
    },
    {
      time: '38:00',
      zh: '生，亦我所欲也；义，亦我所欲也。冲突并不代表我不需要，反而恰恰是我的需要。',
      en: 'I want life, and I also want righteousness. That they conflict does not mean I do not need both; it is precisely that I need both.',
    },
    {
      time: '49:00',
      zh: '不要怕成为一个“俗人”，不要怕成为一个跟世界贴得更近的人。',
      en: 'Do not be afraid of becoming a “mundane person,” of becoming someone closer to the world.',
    },
    {
      time: '52:00',
      zh: '构成“我”的，从来不是虚无，而是一步一个脚印。构成“我”的，是我的人生、我的国家、我的梦想以及我的一切。',
      en: 'What constitutes “me” is never nothingness but one step after another. What constitutes “me” is my life, my country, my dreams, and everything that is mine.',
    },
  ],
  notes: [
    {
      term: {
        zh: '先纠正场次',
        en: 'Correcting the match first',
      },
      body: '这场决赛的正方是中国人民大学，反方是澳门大学；詹青云、庞颖只参加了赛后的明星表演赛“年少的子弹正中眉心是成长/遗憾”。把她们写成决赛辩手，会让整篇来源失效。',
      bodyEn: 'The affirmative in this final was Renmin University of China and the negative was the University of Macau. Zhan Qingyun and Pang Ying only appeared in the post-final exhibition on whether “the bullet fired in youth hits you between the eyes” is growth or regret. Casting them as the final debaters invalidates the entire source.',
    },
    {
      term: {
        zh: '正方的“证明”',
        en: 'What the affirmative means by proof',
      },
      body: '正方把“证明”从外部评分里拆出来：它不是给别人看的绩效，而是让自我认识有证据。二辩进一步说，先证明过的人反而更能享受纯粹的热爱，因为不再靠想象维持自我。',
      bodyEn: 'The affirmative separates “proof” from external scoring: it is not a performance metric for others but evidence for self-knowledge. The second speaker added that those who have already proved themselves can enjoy a purer love, because they no longer sustain the self on imagination alone.',
    },
    {
      term: {
        zh: '反方的攻击',
        en: 'The negative’s attack',
      },
      body: '反方把“证明”和“热爱”对立起来：一旦热爱需要证明，它就会被外部标准改写。正方三辩的回应是，冲突并不取消需要，反而说明两样都重要。',
      bodyEn: 'The negative opposed proof to love: once love must be proved, it is rewritten by external standards. The affirmative’s third speaker replied that conflict does not cancel need; it shows that both matter.',
    },
  ],
  keyPhrases: [
    {
      zh: '证明自己不是给人生增加一道外部的考题，而是为自我认知提供证据。',
      en: 'Proving yourself does not add another external exam to life; it provides evidence for self-knowledge.',
      note: '这是正方一辩董欣怡的立论句。把“证明”从外部评价改成自我认识的证据，是整场正方框架的起点。',
      noteEn: 'This is the opening claim of affirmative first speaker Dong Xinyi. Moving “proof” from external evaluation to evidence for self-knowledge is the starting point of the affirmative frame.',
    },
    {
      zh: '冲突并不代表我不需要，反而恰恰是我的需要。',
      en: 'That they conflict does not mean I do not need both; it is precisely that I need both.',
      note: '正方三辩宋铮用孟子的“生与义”回应“热爱与证明冲突”的攻击：冲突不是取消需要的理由。',
      noteEn: 'Affirmative third speaker Song Zheng uses Mencius on life and righteousness to answer the “love versus proof” attack: conflict is not a reason to cancel need.',
    },
    {
      zh: '构成“我”的，从来不是虚无，而是一步一个脚印。',
      en: 'What constitutes “me” is never nothingness but one step after another.',
      note: '正方四辩孙可嘉的结辩句。她把“自我”落在具体行动上，而不是一个等待被承认的空壳。',
      noteEn: 'This is affirmative fourth speaker Sun Kejia’s closing line. She grounds the self in concrete action rather than an empty shell waiting to be recognized.',
    },
  ],
  takeaways: [
    '先确认场次和辩手，再谈观点；把表演赛嘉宾当成决赛辩手，会让整篇来源失效。',
    '读这篇时把“证明”与“绩效”分开：正方说的是自我认知的证据，不是外部评分。',
  ],
  takeawaysEn: [
    'Confirm the match and the speakers before discussing the argument; casting exhibition guests as final debaters invalidates the source.',
    'Separate “proof” from “performance” here: the affirmative means evidence for self-knowledge, not an external score.',
  ],
};
