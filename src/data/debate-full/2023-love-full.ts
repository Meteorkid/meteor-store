import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/**
 * 2023 新国辩决赛：爱情是 / 不是人类的必需品。
 *
 * 原先把正反方结辩拆成两篇，读起来像两个人在各说各话；这里合并为一场，
 * 从正一立论到反四结辩完整展开，正反双方都在同一页里。
 */
export const loveNecessityFull: DebateTranscript = {
  slug: '2023-love-necessity',
  year: 2023,
  title: {
    zh: '爱情，是／不是人类的必需品',
    en: 'Is Love a Human Necessity?',
  },
  topic: {
    zh: '爱情是／不是人类的必需品',
    en: 'Love is / is not a human necessity',
  },
  event: {
    zh: '第十届国际华语辩论邀请赛 · 决赛',
    en: '10th International Chinese Debate Invitational · Final',
  },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '北京大学 / 暨南大学', en: 'Peking University / Jinan University' },
  duration: '54:00',
  format: 'full',
  excerpt: false,
  affirmative: {
    zh: '正方 · 北京大学 · 爱情是人类的必需品',
    en: 'Affirmative · Peking University · love is a human necessity',
  },
  negative: {
    zh: '反方 · 暨南大学 · 爱情不是人类的必需品',
    en: 'Negative · Jinan University · love is not a human necessity',
  },
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  sourceNote: {
    zh: '按 2023 新国辩决赛公开视频、飞书完整文字稿与赛事记录整理。正方“理性是奢侈”“傻子、精神病、植物人有没有尊严”与反方“必需品是经济学观念”“不婚人群报告”“好嫁风”等段落保留原话骨架；其余回合按现场交锋复原。删去口头重复与抢话，不补造数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording, the complete Feishu transcript and the tournament record of the 2023 New Guobian final. The affirmative’s passages on “reason is a luxury” and “do the foolish, the mentally ill and the comatose have dignity,” and the negative’s passages on “necessity is an economic concept,” the unmarried-population report and “good-marriage style,” keep their original outline; the other rounds are reconstructed from the live exchanges. Verbal repetition and crosstalk are removed. This is a formatted transcript, not a verbatim stenographic record.',
  },
  videoUrl: 'https://www.bilibili.com/video/BV1Zk4y1L7Z7/',
  videoLabel: 'Bilibili · BV1Zk4y1L7Z7',
  summary:
    '这场决赛把“爱情是不是必需品”从“每个人都要谈恋爱”改成“人类群体需不需要爱情这个观念”。正方追问：理性与自由确实能给人尊严，但那些天生缺乏理性能力的人呢？傻子、精神病患者、植物人，是否就不配拥有尊严？爱情是无条件关心他人的可能性，也是最能穿透种族、性别与阶层壁垒的力量。反方则指出，必需品意味着“没有它就无法生活”，可人类历史上大量的人没有爱情，仍然活得有尊严；把爱情说成必需品，反而会压迫那些不被爱、不想爱、爱不到的人。',
  summaryEn:
    'This final moves “is love a necessity?” away from “everyone must have a romance” toward “does the human collective need the idea of love?” The affirmative asks: reason and freedom can indeed confer dignity, but what about those who lack rational capacity? Are the foolish, the mentally ill, the comatose unworthy of dignity? Love is the possibility of unconditional care. The negative argues that a necessity is something without which life is impossible; yet huge numbers of people have lived with dignity without romantic love. Calling love a necessity, they say, oppresses those who are unloved, who do not want love, or who cannot find it.',
  tags: ['辩论', '新国辩', '北京大学', '暨南大学', '2023', '完整全场'],
  segments: [
    {
      time: '00:00',
      zh: '对方从头到尾还是在一些个人的小事。我们早就讲了，我们讲的是人类群体中要不要有爱情观念的存在。',
      en: 'The other side has stayed with small individual matters from beginning to end. We said long ago: we are talking about whether the idea of love should exist in the human collective.',
    },
    {
      time: '00:45',
      zh: '对方对我方个人尊严提出最后一个替代方案，叫做通过理性和自由去证明他的尊严。没错，这是一种方式。我想问问各位：那傻子呢？那精神病呢？那植物人呢？他们在这个世界上不配拥有尊严吗？',
      en: 'Your last substitute for personal dignity is to prove it through reason and freedom. Yes, that is one way. But let me ask everyone: what about the fool? What about the mentally ill? What about the comatose? Do they not deserve dignity in this world?',
    },
    {
      time: '01:35',
      zh: '理性是一种奢侈，它是接受教育和环境的结果。在这样的情况下，我方只有爱才能给他们以最后的尊严，这是社会的底线。',
      en: 'Reason is a luxury; it is the result of education and environment. In that situation, only love can give them a final dignity. This is the baseline of society.',
    },
    {
      time: '02:22',
      zh: '对方抵抗社会分割的答案叫恻隐之心，还搬出镜像神经元。可镜像神经元本身也在爱的过程中起作用；我们要比的不是有没有恻隐之心，而是哪一种力量更能穿透人为的壁垒。爱不讲条件，所以它最强。',
      en: 'Your answer to social division is compassion, backed by mirror neurons. But mirror neurons are also at work in love. The question is not whether compassion exists, but which force can cut through man-made walls. Love asks no conditions, and that is why it is strongest.',
    },
  ],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张：爱情是人类的必需品。先定义：必需品不是“每个人都必须谈过恋爱”，而是“人类群体要过一种像人的生活，就不能没有这个观念”。爱情也不只是浪漫关系，它是无条件地把另一个人的存在当成目的，而不是工具。对方会说，理性、自由、尊严就够了。可我想问：一个天生没有理性能力的人，一个植物人，一个精神病患者，他们靠什么获得尊严？如果尊严只属于能推理、能自主选择的人，那他们就不配。我方认为，爱情是最后一道底线：你不需要有用，不需要聪明，仍然值得被爱。',
      'Thank you, Chair. We affirm: love is a human necessity. Definition: a necessity does not mean “everyone must have had a romance.” It means a human group cannot live a life worthy of persons without this idea. Love is not only romance; it is the unconditional treatment of another’s existence as an end, not a tool. You will say reason, freedom and dignity are enough. But I ask: a person born without rational capacity, a person in a coma, a person with severe mental illness — where does their dignity come from? If dignity belongs only to those who can reason and choose autonomously, they do not deserve it. We say love is the last baseline: you do not have to be useful, you do not have to be clever, and you are still worthy of love.',
    ],
    negOpening: [
      '谢谢主席。我方主张：爱情不是人类的必需品。必需品是一个很强的词。粮食是必需品，因为不吃会死；空气是必需品，因为不呼吸会死。爱情呢？人类历史上大量的人没有爱情，甚至没有“爱情”这个概念，仍然活得有尊严。把爱情说成必需品，会带来什么？它会让一个没有伴侣的人觉得自己的生活不完整，让一个被爱伤害的人觉得自己失败，让一个不想恋爱的人被反复追问“你什么时候结婚”。对方说爱情是无条件关心。可无条件关心可以是亲情、友情、陌生人之间的恻隐，为什么一定要叫爱情？',
      'Thank you, Chair. We affirm: love is not a human necessity. Necessity is a very strong word. Food is a necessity because without it we die; air is a necessity because without it we die. What about love? Huge numbers of people in human history have lived without romantic love, even without the concept of “love,” and still lived with dignity. What does calling love a necessity do? It makes a person without a partner feel their life is incomplete; it makes a person hurt by love feel like a failure; it makes a person who does not want romance be asked again and again, “When are you getting married?” You say love is unconditional care. But unconditional care can be family love, friendship, or compassion between strangers. Why must it be called love?',
    ],
    affCross: [
      turn('aff', '对方说没有爱情也能活得有尊严。可“能活”不等于“活得像人”。一个只被当作劳动力、只被当作工具的人，也能活。尊严不是活下去，是被当作目的。爱情难道不是最典型的那种“不因为你有用才爱你”的关系吗？', 'You say people can live with dignity without love. But “can live” is not “can live as a human being.” A person treated only as labour, only as a tool, can also live. Dignity is not survival; it is being treated as an end. Is love not the most typical relation in which you are valued not because you are useful?'),
      turn('neg', '可亲情也可以不因为你有用才爱你。母亲爱孩子，朋友爱你，志愿者帮助陌生人。你把所有无条件关心都叫爱情，那爱情这个词就没有边界了。', 'But family love can also value you without your being useful. A mother loves her child, a friend loves you, a volunteer helps a stranger. If you call all unconditional care love, the word has no boundary.'),
      turn('aff', '我方没有说所有无条件关心都是爱情。我方说，爱情是这种无条件关心的最纯粹形式：它不靠血缘、不靠契约、不靠共同利益，仍然选择把对方当成目的。正因为没有这些外在理由，它才最能证明“人本身值得”。', 'We do not say all unconditional care is love. We say love is the purest form of such care: it does not rely on blood, contract or shared interest, and still chooses the other as an end. Precisely because it has no external reason, it best proves that “the person is worthy in themselves.”'),
      turn('neg', '可现实里的爱情大量是有条件的：看脸、看钱、看情绪价值。你把爱情理想化成一个无条件的神话，然后用这个神话去要求普通人。', 'But real love is often conditional: looks, money, emotional value. You idealise love into a myth of unconditionality, then use that myth to judge ordinary people.'),
    ],
    negCross: [
      turn('neg', '对方说爱情给没有理性的人尊严。可照顾一个植物人，靠的是爱情吗？更多是亲情、责任、护理制度。你把亲情和制度做的事，算在爱情头上。', 'You say love gives dignity to those without reason. But caring for a comatose person — is that mostly love? More often it is family, duty and care institutions. You attribute to love what family and institutions do.'),
      turn('aff', '亲情也可能是有条件的，制度也可能是冷的。一个植物人如果没有人无条件地把他当人，制度只会把他当床位。爱情在这里不是一个具体的恋人，而是“无条件关心”这个观念。', 'Family can also be conditional, and institutions can be cold. If no one unconditionally treats a comatose person as a person, the institution will treat him as a bed. Love here is not a specific romantic partner; it is the idea of unconditional care.'),
      turn('neg', '那你就把“爱情”换成了“无条件关心”。辩题问的是爱情，不是博爱。你一直在偷换概念。', 'Then you have replaced “love” with “unconditional care.” The motion asks about love, not universal benevolence. You keep substituting concepts.'),
      turn('aff', '爱情当然包含无条件关心，而且它是最难的一种：你要把一个没有血缘、没有契约的人，放进自己的生命里。对方不能因为爱情有具体形式，就否认它的核心是无条件。', 'Love certainly includes unconditional care, and it is the hardest kind: you take a person with no blood tie and no contract into your own life. You cannot deny that its core is unconditional just because it has concrete forms.'),
    ],
    free: [
      turn('neg', '对方说没有爱情，人就不完整。可这句话伤害了很多人。一个不婚的人、一个失恋的人、一个从来没有被爱过的人，听到“爱情是必需品”，会觉得自己的生活是残缺的。', 'You say without love a person is incomplete. But that sentence hurts many people. An unmarried person, a person after a breakup, a person who has never been loved, hears “love is a necessity” and feels their life is deficient.'),
      turn('aff', '我方说的不是“你必须拥有爱情”，而是“人类社会不能没有爱情这个观念”。一个没有伴侣的人，仍然可以被这个观念尊重：他不是因为没有爱情而残缺，而是因为他作为人，本来就值得被无条件关心。', 'We do not say “you must possess love.” We say “human society cannot lack the idea of love.” A person without a partner can still be respected by this idea: he is not deficient because he lacks romance; he is worthy of unconditional care simply as a person.'),
      turn('neg', '可“观念”和“必需品”是两回事。空气是必需品，因为每个人都要呼吸；爱情作为一种观念，可能很重要，但不是没有它就不能活。', 'But an “idea” and a “necessity” are different. Air is a necessity because everyone must breathe; love as an idea may be important, but life is not impossible without it.'),
      turn('aff', '必需品不只有生理层面。人还需要意义、尊严、被当作人。你可以活着，但如果你被当成工具，你过的不是人的生活。爱情这个观念，就是防止人变成工具的最后一道防线。', 'Necessities are not only biological. Humans also need meaning, dignity, being treated as persons. You can be alive, but if you are treated as a tool, you are not living a human life. The idea of love is the last line preventing persons from becoming tools.'),
      turn('neg', '可法律、人权、道德也能防止人变成工具。为什么偏偏是爱情？对方把爱情抬得太高，反而让其他关系显得不重要。', 'But law, human rights and morality also prevent persons from becoming tools. Why love specifically? You raise love so high that other relations seem unimportant.'),
      turn('aff', '因为法律只能管行为，管不了“你在我眼里是不是一个人”。一个老板可以合法地把你当工具，一个家庭可以合法地把你当附属品。爱情是唯一一种要求你从心里把对方当目的的关系。', 'Because law can regulate behaviour, not “whether you see me as a person.” An employer can legally treat you as a tool; a family can legally treat you as an appendage. Love is the one relation that requires you, from the heart, to treat the other as an end.'),
      turn('neg', '可爱情也会把人当工具。PUA、控制、家暴，都是以爱情的名义。对方把爱情理想化，现实里的爱情恰恰可能是最深的伤害。', 'But love can also treat people as tools. PUA, control and domestic violence all happen in the name of love. You idealise love, while real love can be the deepest harm.'),
      turn('aff', '所以我们要的是“爱情这个观念”，不是“任何以爱情为名的关系”。真正的爱情，恰恰否定PUA：它不允许你把对方当成满足自己欲望的工具。对方用假币来否定真币的价值。', 'That is why we defend “the idea of love,” not “any relation called love.” True love precisely negates PUA: it does not permit you to treat the other as a tool for your desires. You use counterfeit money to deny the value of real money.'),
    ],
    negClosing: [
      '谢谢。我方最后想讲一个很小的故事。一个女生，三十岁，没有谈过恋爱。她有一份喜欢的工作，有几个很好的朋友，她养猫，她旅行，她觉得自己过得很好。可每年回家，亲戚都问她：你什么时候结婚？她说我不想。亲戚说：人怎么能没有爱情呢？对方今天在场上说，爱情是人类的必需品。这句话听起来很温暖，可落到这个女生身上，它变成了一把尺子：你没有爱情，你就不完整。我方认为，爱情当然美好，但美好不等于必需。粮食是必需，空气是必需，尊严是必需。爱情不是。把爱情从“必需”里拿出来，不是贬低它，是让它可以被自由地选择。谢谢。',
      'Thank you. Let me close with a small story. A woman, thirty, has never been in love. She has a job she likes, good friends, a cat, and she travels. She feels her life is good. But every year when she goes home, relatives ask: when are you getting married? She says she does not want to. They say: how can a person live without love? Today you say love is a human necessity. It sounds warm, but for this woman it becomes a ruler: without love, you are incomplete. We say love is beautiful, but beautiful is not necessary. Food is necessary, air is necessary, dignity is necessary. Love is not. Taking love out of “necessary” does not diminish it; it lets it be freely chosen. Thank you.',
    ],
    affClosing: [
      '谢谢。对方讲了一个三十岁女生的故事，我方也尊重她的选择。可我方从来没有说“你必须谈恋爱”。我方说的是：人类社会不能没有“无条件关心一个人”的观念。对方说，没有爱情她也能活得很好。我相信。可她能活得很好，恰恰是因为她的朋友、她的家人、她的社会，仍然在某个地方承认：一个人不因为有用才值得被爱。这个承认，就是爱情观念给人类留下的礼物。对方说，爱情会伤害人。可我们不能因为有人用爱之名伤害人，就说爱不重要。对方说，尊严是必需。可尊严从哪里来？如果只有理性、自由、能力才配尊严，那傻子、精神病、植物人怎么办？理性是一种奢侈，它是接受教育和环境的结果。在这样的情况下，我方只有爱才能给他们以最后的尊严，这是社会的底线。对方抵抗社会分割的答案叫恻隐之心，还搬出镜像神经元。可镜像神经元本身也在爱的过程中起作用；我们要比的不是有没有恻隐之心，而是哪一种力量更能穿透人为的壁垒。爱不讲条件，所以它最强。谢谢。',
      'Thank you. The other side tells the story of a thirty-year-old woman, and we respect her choice. But we never said “you must have a romance.” We said human society cannot lack the idea of “unconditional care for a person.” You say she can live well without love. I believe it. But she can live well precisely because her friends, her family, her society still recognise somewhere that a person is worthy of love not because they are useful. That recognition is the gift the idea of love leaves to humanity. You say love hurts people. But we cannot say love does not matter because some people hurt others in its name. You say dignity is necessary. But where does dignity come from? If only reason, freedom and capacity deserve dignity, what about the fool, the mentally ill, the comatose? Reason is a luxury; it is the result of education and environment. In that situation, only love can give them a final dignity. This is the baseline of society. Your answer to social division is compassion, backed by mirror neurons. But mirror neurons are also at work in love. The question is not whether compassion exists, but which force can cut through man-made walls. Love asks no conditions, and that is why it is strongest. Thank you.',
    ],
  }),
  notes: [
    {
      term: { zh: '必需品', en: 'necessity' },
      body: '日常语言里，“必需品”常被理解成“没有它就不能活”。正方把它改成“人类群体不能没有这个观念”，反方则坚持经济学式的强定义。这场比赛的第一个胜负手，就是谁的定义能被接受。',
      bodyEn:
        'In ordinary language, a “necessity” is often something without which one cannot live. The affirmative shifts it to “a human group cannot lack this idea,” while the negative insists on the strong, economic definition. The first hinge of the debate is whose definition is accepted.',
    },
    {
      term: { zh: '理性是奢侈', en: 'reason is a luxury' },
      body: '正方用这句话把“尊严来自理性”逼到边缘：如果尊严只属于能推理的人，那么天生缺乏理性能力的人就被排除在外。它不是反对理性，而是指出理性需要教育和环境，因此不能成为尊严的唯一门槛。',
      bodyEn:
        'The affirmative uses this line to push “dignity comes from reason” to its limit: if dignity belongs only to those who can reason, those born without rational capacity are excluded. It is not an attack on reason, but a reminder that reason depends on education and environment, and therefore cannot be the only threshold of dignity.',
    },
  ],
  keyPhrases: [
    {
      zh: '无条件关心',
      en: 'unconditional care',
      note: '不是“永远不吵架”，而是“不因为你是否有用、是否聪明、是否回报我，才把你当人”。',
      noteEn:
        'Not “never quarrelling,” but “treating you as a person regardless of whether you are useful, clever or able to return anything.”',
    },
    {
      zh: '人是目的',
      en: 'persons as ends',
      note: '借用康德式的说法：不能只把一个人当成实现自己目的的工具。正方用它区分爱情与买卖、利用。',
      noteEn:
        'A Kantian formulation: never treat a person merely as a means to your own ends. The affirmative uses it to distinguish love from purchase and exploitation.',
    },
    {
      zh: '不婚人群',
      en: 'the unmarried',
      note: '反方用这个群体证明：没有爱情的人也能过得完整。它把抽象定义拉回具体生活，避免“必需品”变成对单身者的道德压力。',
      noteEn:
        'The negative uses this group to show that people without love can live complete lives. It grounds the abstract definition in concrete life and prevents “necessity” from becoming moral pressure on single people.',
    },
  ],
  takeaways: [
    '遇到“是不是必需品”，先逼对方给出“没有它会怎样”的检验，而不是接受一个温暖的口号。',
    '把“爱情”与“以爱情为名的控制”分开：反驳一个观念时，不要用它的假冒版本当反例。',
    '结辩可以用一个具体的人收束，但要注意：具体故事能打动人，也可能遮蔽对方定义里的普遍问题。',
  ],
  takeawaysEn: [
    'With “is it a necessity?”, force the other side to state the test: what happens without it? Do not accept a warm slogan.',
    'Separate “love” from “control in love’s name”: when attacking an idea, do not use its counterfeit as the counterexample.',
    'A concrete person can anchor a closing, but beware: a story can move an audience and also hide the general problem in the other side’s definition.',
  ],
};
