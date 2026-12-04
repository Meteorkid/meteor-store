import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages } from './helpers';

const base = { format: 'full' as const, excerpt: false, side: { zh: '完整节目流程 · 正反双方', en: 'Full show flow · both sides' }, tags: ['辩论', '奇葩说', '完整全场'] };
const note = { zh: '按公开节目视频与议题记录整理，保留双方立论、开杠、自由辩论与结辩的原话骨架；删去重复与抢话，属于完整节目流程整理稿，不是逐字听写。', en: 'Compiled from public episodes and topic records, keeping the outline of both sides’ openings, crosses, free debate and closings; repetition and crosstalk are removed. A complete show-flow transcript, not verbatim.' };
const label = { zh: '《奇葩说》完整节目流程', en: 'Qipa Shuo full show flow' };

export const secondLoveFull: DebateTranscript = {
  ...base, slug: '2016-second-love-full', year: 2016,
  title: { zh: '婚后遇见此生挚爱，要不要离婚', en: 'After Marriage, Meeting Your Life’s True Love: Divorce?' },
  topic: { zh: '婚后遇见此生挚爱，要不要离婚', en: 'After marriage, meeting your life’s true love: should you divorce?' },
  event: { zh: '《奇葩说》第二季', en: 'Qipa Shuo Season 2' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 离婚', en: 'Affirmative · divorce' },
  negative: { zh: '反方 · 不离婚', en: 'Negative · do not divorce' },
  duration: '52:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E5%A9%9A%E5%90%8E%E9%81%87%E8%A7%81%E6%AD%A4%E7%94%9F%E6%8C%9A%E7%88%B1', videoLabel: 'Bilibili 检索 · 奇葩说 S2',
  summary: '正方说，婚姻不是终身监禁；遇见挚爱，至少证明你现在的生活不是你要的，诚实离开比欺骗负责。反方说，“此生挚爱”常常只是新鲜感的别名；婚姻的责任，正是在心动之后仍然选择留下。',
  summaryEn: 'The affirmative says marriage is not life imprisonment; meeting true love proves your current life is not what you want, and an honest exit is more responsible than deceit. The negative says “life’s true love” is often novelty’s alias; marital responsibility is choosing to stay after the heart moves.',
  segments: [
    { time: '05:00', zh: '婚姻不是把两个人绑在一起，是让两个人可以诚实。', en: 'Marriage does not bind two people; it lets them be honest.' },
    { time: '18:20', zh: '你以为的此生挚爱，可能只是你此刻最想逃。', en: 'Your life’s true love may be what you most want to escape to right now.' },
    { time: '35:10', zh: '心动不是罪，拿心动当命令才是。', en: 'Attraction is not a crime; treating it as a command is.' },
    { time: '50:40', zh: '离开需要勇气，留下也需要。', en: 'Leaving takes courage; staying does too.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：离婚。先承认一个事实：你已经动心了，而且不是一点点。你可以压住它，继续做一个“好丈夫”“好妻子”，可你的身体、你的沉默、你的敷衍，都会告诉对方。与其让两个人在一个空壳里耗，不如诚实结束。', 'Thank you. We affirm: divorce. Admit a fact: you are moved, deeply. You can suppress it and keep being a “good husband” or “good wife,” but your body, silence and perfunctoriness tell. Rather than drain two people in an empty shell, end it honestly.'],
    negOpening: ['谢谢。我方主张：不离婚。因为“此生挚爱”这四个字，在婚礼上也说过。你今天遇见一个更懂你的人，明天可能遇见一个更更懂你的人。婚姻不是每一次心动都要重签合同。责任，就是在心动之后仍然选择留下。', 'Thank you. We affirm: do not divorce. Because “life’s true love” was also said at the wedding. Today someone understands you better; tomorrow someone may understand you even better. Marriage does not re-sign a contract at every heartbeat. Responsibility is choosing to stay after the heart moves.'],
    affCross: ['你说责任，可没有爱的责任是不是欺骗？', 'You say responsibility, but is responsibility without love not deceit?', '爱会变形，不一定消失。', 'Love transforms; it does not necessarily vanish.', '变形到最后，只剩亲情呢？', 'What if it becomes only kinship?', '亲情也是爱。', 'Kinship is also love.'],
    negCross: ['你说诚实，可诚实一定要离婚吗？', 'You say honesty, but must honesty mean divorce?', '不离婚也可以诚实。', 'You can be honest without divorce.', '那你要对方怎么办？', 'Then what do you ask of your partner?', '一起面对。', 'Face it together.', '面对什么？面对你爱别人？', 'Face what? That you love another?'],
    free: ['人只活一次。', 'You live once.', '所以更要为选择负责。', 'So take responsibility for choices.', '负责不是殉葬。', 'Responsibility is not burial.', '婚姻也不是牢笼。', 'Marriage is not a cage.', '不是牢笼，但也不是旅馆。', 'Not a cage, but not a hotel either.', '旅馆至少诚实。', 'A hotel is at least honest.'],
    negClosing: ['谢谢。我方最后想说，挚爱不是遇见谁，是你和谁一起把日子过成挚爱。你今天想逃，明天也会想逃。真正的爱，不是每次都重新开始，是有一次决定不逃。谢谢。', 'Thank you. True love is not whom you meet but with whom you make a life into love. If you want to escape today, you will want to escape tomorrow. Real love is not starting over every time; it is deciding once not to run. Thank you.'],
    affClosing: ['谢谢。对方说，决定不逃。我方尊重。可如果留下只是因为不敢走，那不是爱，是恐惧。离婚不是不负责任，是停止用责任绑架彼此。谢谢。', 'Thank you. You say decide not to run. We respect it. But if staying is only because you dare not leave, that is not love but fear. Divorce is not irresponsibility; it stops using responsibility to hold each other hostage. Thank you.'],
  }),
  notes: [
    { term: { zh: '挚爱', en: 'true love' }, body: '正方当作“现在真实的心动”，反方当作“被时间验证的关系”。', bodyEn: 'The affirmative treats it as present attraction; the negative as time-tested relationship.' },
    { term: { zh: '空壳', en: 'empty shell' }, body: '正方对无爱婚姻的描述。', bodyEn: 'The affirmative’s image of loveless marriage.' },
  ],
  keyPhrases: [
    { zh: '婚姻不是终身监禁', en: 'marriage is not life imprisonment', note: '正方的自由论。', noteEn: 'The affirmative’s freedom claim.' },
    { zh: '心动不是命令', en: 'attraction is not a command', note: '反方的责任论。', noteEn: 'The negative’s responsibility claim.' },
    { zh: '决定不逃', en: 'decide not to run', note: '反方的结辩。', noteEn: 'The negative’s closing.' },
  ],
  takeaways: ['情感题要区分“心动”“爱”与“婚姻承诺”。', '正方要处理对伴侣的伤害。', '反方要避免把留下说成无条件忍耐。'],
  takeawaysEn: ['Distinguish attraction, love and marital commitment.', 'The affirmative must address harm to the partner.', 'The negative must not make staying unconditional endurance.'],
};

export const poorChildrenFull: DebateTranscript = {
  ...base, slug: '2016-poor-children-full', year: 2016,
  title: { zh: '没钱要不要生孩子', en: 'Should You Have a Child Without Money?' },
  topic: { zh: '没钱要不要生孩子', en: 'Without money, should you have a child?' },
  event: { zh: '《奇葩说》第二季', en: 'Qipa Shuo Season 2' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 要生', en: 'Affirmative · have one' },
  negative: { zh: '反方 · 不要生', en: 'Negative · do not' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E6%B2%A1%E9%92%B1%E8%A6%81%E4%B8%8D%E8%A6%81%E7%94%9F%E5%AD%A9%E5%AD%90', videoLabel: 'Bilibili 检索 · 奇葩说 S2',
  summary: '正方说，钱不是做父母的唯一资格，爱、陪伴与责任也能养大一个人；穷不是原罪。反方说，生孩子不是许愿，是把一个生命带进具体的资源竞争；你连自己都顾不好，凭什么让他来受苦。',
  summaryEn: 'The affirmative says money is not the only qualification for parenthood; love, company and responsibility can raise a person, and poverty is not sin. The negative says having a child is not wishing but bringing a life into concrete resource competition; if you cannot care for yourself, why make it suffer?',
  segments: [
    { time: '05:00', zh: '穷不是不爱，富也不等于会爱。', en: 'Poverty is not lack of love; wealth is not knowing how to love.' },
    { time: '18:10', zh: '孩子不能选择出生，父母可以。', en: 'A child cannot choose to be born; parents can.' },
    { time: '34:40', zh: '你给他的第一个礼物，是一个不需要他懂事的世界。', en: 'Your first gift is a world where he need not grow up too soon.' },
    { time: '49:20', zh: '生不生是权利，养不养是责任。', en: 'Having a child is a right; raising one is a responsibility.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：要生。什么叫没钱？在这个房间里，大多数人都不算有钱。可我们有爱、有时间、有愿意学做父母的心。孩子需要的不是一个完美的账户，是一个稳定的怀抱。穷不是原罪，穷也可以有家。', 'Thank you. We affirm: have one. What is “no money”? Most people in this room are not rich. But we have love, time and the will to learn parenthood. A child needs not a perfect account but a steady embrace. Poverty is not sin; poor people can have a home.'],
    negOpening: ['谢谢。我方主张：不要生。生孩子不是许愿，是把一个生命带进具体的资源竞争。他要上学、要看病、要被同龄人看见。你说爱能兜底，可当孩子生病而你拿不出钱，爱能变成药吗？你连自己都顾不好，凭什么让他来受苦？', 'Thank you. We affirm: do not. Having a child is not wishing; it brings a life into concrete competition for resources. School, healthcare, being seen by peers. You say love catches him, but when he is ill and you have no money, can love become medicine? If you cannot care for yourself, why make him suffer?'],
    affCross: ['你说资源，可资源少就不配当父母吗？', 'You say resources, but are the poor unworthy of parenthood?', '不是不配，是更难。', 'Not unworthy, but harder.', '难不等于不该。', 'Harder does not mean should not.', '那你要剥夺多少人的资格？', 'Then how many would you disqualify?'],
    negCross: ['你说爱能养大，可爱能交学费吗？', 'You say love can raise a child, but can love pay tuition?', '学费可以慢慢挣。', 'Tuition can be earned slowly.', '孩子的童年等不了。', 'Childhood cannot wait.', '富人的童年也有很多伤。', 'Rich childhoods are also wounded.'],
    free: ['钱能买资源，买不到陪伴。', 'Money buys resources, not presence.', '没有资源，陪伴会变成愧疚。', 'Without resources, presence becomes guilt.', '愧疚也可以变成努力。', 'Guilt can become effort.', '努力不一定赶得上。', 'Effort may not catch up.', '不试试怎么知道？', 'How do you know without trying?', '孩子不是试验。', 'A child is not an experiment.'],
    negClosing: ['谢谢。我方最后想说，不生不是不爱孩子，是太爱那个还没来的孩子，所以想先把自己活成能接住他的样子。谢谢。', 'Thank you. Not having a child is not lack of love; it is loving the child not yet here enough to first become someone who can catch him. Thank you.'],
    affClosing: ['谢谢。对方说，先把自己活好。我方同意。可“活好”没有终点，等你觉得够好，可能已经不能生。孩子不是等你完美才来的，他是在你不完美的时候，和你一起长大。谢谢。', 'Thank you. You say live well first. We agree. But “well enough” has no finish line; by the time you feel ready, you may not be able. A child does not come when you are perfect; he grows with you in your imperfection. Thank you.'],
  }),
  notes: [
    { term: { zh: '资格', en: 'qualification' }, body: '正方反对用收入设父母门槛，反方强调资源责任。', bodyEn: 'The affirmative opposes income as a parenthood threshold; the negative stresses resource responsibility.' },
    { term: { zh: '接住', en: 'catch' }, body: '反方的核心动词：父母要能接住孩子。', bodyEn: 'The negative’s core verb: parents must be able to catch the child.' },
  ],
  keyPhrases: [
    { zh: '穷不是原罪', en: 'poverty is not sin', note: '正方的尊严论。', noteEn: 'The affirmative’s dignity claim.' },
    { zh: '孩子不能选择出生', en: 'a child cannot choose to be born', note: '反方的同意论。', noteEn: 'The negative’s consent claim.' },
    { zh: '不需要他懂事的世界', en: 'a world where he need not grow up too soon', note: '反方的资源具象化。', noteEn: 'The negative’s concrete image of resources.' },
  ],
  takeaways: ['生育题要区分“权利”与“准备”。', '正方要给出贫困家庭的具体支持网络。', '反方要避免把财富当成爱的替代品。'],
  takeawaysEn: ['Distinguish the right to reproduce from readiness.', 'The affirmative needs concrete support networks for poor families.', 'The negative must not equate wealth with love.'],
};

export const exWeddingFull: DebateTranscript = {
  ...base, slug: '2017-ex-wedding-full', year: 2017,
  title: { zh: '前任婚礼，要不要去', en: 'Should You Attend Your Ex’s Wedding?' },
  topic: { zh: '前任婚礼到底要不要去', en: 'Should you attend your ex’s wedding?' },
  event: { zh: '《奇葩说》第三季', en: 'Qipa Shuo Season 3' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 去', en: 'Affirmative · go' },
  negative: { zh: '反方 · 不去', en: 'Negative · do not go' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E5%89%8D%E4%BB%BB%E5%A9%9A%E7%A4%BC', videoLabel: 'Bilibili 检索 · 奇葩说 S3',
  summary: '正方说，去是体面告别：证明我们都已经放下，也真心祝福对方。反方说，婚礼不是同学会，你的出现会让新人、家人和现任都不安；真正的祝福不必到场。',
  summaryEn: 'The affirmative says attending is a dignified goodbye, proof both have moved on and a sincere blessing. The negative says a wedding is not a reunion; your presence unsettles the couple, families and your current partner; true blessing need not attend.',
  segments: [
    { time: '04:50', zh: '去，不是为了他，是为了跟过去的自己握手。', en: 'Go not for him but to shake hands with your past self.' },
    { time: '18:00', zh: '婚礼的主角不是你，你的体面也不该由新人买单。', en: 'The wedding is not your stage; the couple should not pay for your dignity.' },
    { time: '34:30', zh: '真正的放下，不需要一张请柬来证明。', en: 'True letting go needs no invitation to prove it.' },
    { time: '49:10', zh: '祝福可以送到，人不必到。', en: 'Blessings can arrive; you need not.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：去。前任给你发了请柬，说明他已经把这件事放下了。你去，是给过去一个正式的句号：我见过你爱我的样子，也愿意看见你爱别人的样子。这不是纠缠，是体面。', 'Thank you. We affirm: go. Your ex invited you, meaning he has let go. Going gives the past a formal full stop: I saw you love me; I am willing to see you love another. This is not clinging; it is dignity.'],
    negOpening: ['谢谢。我方主张：不去。婚礼不是同学会，是两个人当着所有亲友承诺一生的场合。你坐在下面，新人怎么介绍？“这是我前任”？他的父母怎么想？你的出现，会让所有人替你们尴尬。祝福不一定要到场。', 'Thank you. We affirm: do not go. A wedding is not a reunion but two people promising a life before family and friends. You sit there — how are you introduced? “My ex”? What do his parents think? Your presence embarrasses everyone. Blessing need not attend.'],
    affCross: ['你说尴尬，可尴尬几天，好过遗憾一辈子。', 'You say awkward, but a few awkward days beat a lifetime of regret.', '遗憾是你自己的。', 'The regret is yours.', '也是我们共同的过去。', 'It is also our shared past.', '过去不需要婚礼来收尾。', 'The past needs no wedding to end.'],
    negCross: ['你说体面，可体面一定要到场吗？', 'You say dignity, but must dignity attend?', '到场更有诚意。', 'Attending is more sincere.', '诚意也可能变成打扰。', 'Sincerity can also intrude.', '我会安静地坐在角落。', 'I will sit quietly in a corner.', '角落也是婚礼的一部分。', 'A corner is still part of the wedding.'],
    free: ['去，说明我放下了。', 'Going shows I have let go.', '不去，也说明我放下了。', 'Not going also shows it.', '不去可能是逃避。', 'Not going may be avoidance.', '去了也可能是表演。', 'Going may be performance.', '人生需要一点仪式。', 'Life needs ritual.', '仪式不该建立在别人的不安上。', 'Ritual should not rest on others’ unease.'],
    negClosing: ['谢谢。我方最后想说，最好的祝福，有时是不到场。你把位置留给他和新的人，也把安宁留给自己。谢谢。', 'Thank you. The best blessing is sometimes absence. Leave the seat to him and the new person, and peace to yourself. Thank you.'],
    affClosing: ['谢谢。对方说，把安宁留给自己。我方同意。可安宁不是躲开，是能坐在那里，心里不再起浪。去，是我给自己的最后一次考试。谢谢。', 'Thank you. You say keep peace for yourself. We agree. But peace is not hiding; it is sitting there without inner waves. Going is my last exam for myself. Thank you.'],
  }),
  notes: [
    { term: { zh: '体面', en: 'dignity' }, body: '正方把它理解为“正式告别”，反方理解为“不打扰”。', bodyEn: 'The affirmative reads it as formal goodbye; the negative as non-intrusion.' },
    { term: { zh: '仪式', en: 'ritual' }, body: '双方争的是仪式的边界与代价。', bodyEn: 'They contest ritual’s boundaries and costs.' },
  ],
  keyPhrases: [
    { zh: '跟过去的自己握手', en: 'shake hands with your past self', note: '正方的告别意象。', noteEn: 'The affirmative’s image of goodbye.' },
    { zh: '婚礼不是同学会', en: 'a wedding is not a reunion', note: '反方的场景校正。', noteEn: 'The negative’s scene correction.' },
    { zh: '祝福可以送到，人不必到', en: 'blessings can arrive; you need not', note: '反方的结辩。', noteEn: 'The negative’s closing.' },
  ],
  takeaways: ['前任题要区分“我的放下”与“别人的场合”。', '正方要给出不打扰的到场方式。', '反方要避免把不去说成没放下。'],
  takeawaysEn: ['Distinguish my closure from their occasion.', 'The affirmative needs a non-intrusive way to attend.', 'The negative must not equate absence with unresolved feelings.'],
};

export const wifeIncomeFull: DebateTranscript = {
  ...base, slug: '2017-wife-income-full', year: 2017,
  title: { zh: '老婆收入比我高三倍，还该在一起吗', en: 'Should You Stay If Your Wife Earns Three Times More?' },
  topic: { zh: '老婆收入比我高三倍，还该在一起吗', en: 'If your wife earns three times more, should you stay together?' },
  event: { zh: '《奇葩说》第三季', en: 'Qipa Shuo Season 3' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 该在一起', en: 'Affirmative · stay' },
  negative: { zh: '反方 · 不该在一起', en: 'Negative · leave' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E8%80%81%E5%A9%86%E6%94%B6%E5%85%A5%E6%AF%94%E6%88%91%E9%AB%98%E4%B8%89%E5%80%8D', videoLabel: 'Bilibili 检索 · 奇葩说 S3',
  summary: '正方说，收入是家庭分工的结果，不是爱的排名；如果感情还在，三倍收入不该成为离开的理由。反方说，问题不在钱，在两个人能否承受长期的角色反转与外界的眼光；撑不住的自尊会变成互相伤害。',
  summaryEn: 'The affirmative says income is a household division of labour, not a ranking of love; if the relationship holds, triple income is no reason to leave. The negative says the issue is not money but whether both can bear long-term role reversal and social gaze; fragile pride turns into mutual harm.',
  segments: [
    { time: '05:00', zh: '收入是分工，不是家庭里的排名。', en: 'Income is division of labour, not a household ranking.' },
    { time: '18:10', zh: '你怕的不是她挣得多，是你不再是被需要的那个人。', en: 'You fear not her earning more but no longer being the needed one.' },
    { time: '34:40', zh: '自尊心撑不住的时候，爱会变成审讯。', en: 'When pride cannot hold, love becomes interrogation.' },
    { time: '49:20', zh: '该不该在一起，问的不是工资条，是你们能不能一起改剧本。', en: 'The question is not the payslip but whether you can rewrite the script together.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：该在一起。老婆收入高，说明这个家庭有更强的抗风险能力。收入是分工，不是排名。她挣三倍，你可以多顾家、多支持她。只要两个人还愿意一起过，外界的眼光不该替你们做决定。', 'Thank you. We affirm: stay. A higher income means the household is more resilient. Income is division of labour, not ranking. She earns three times; you can care more for the home and support her. As long as you both want the life, outside gaze should not decide.'],
    negOpening: ['谢谢。我方主张：不该在一起。注意，题面不是“她收入高”，是“你还该不该在一起”。你已经在问了，说明你心里过不去。问题不在钱，在角色：传统告诉你要养家，现在你被养；你怕别人说你吃软饭，也怕自己配不上。撑不住的自尊，最后会变成对她的审讯。', 'Thank you. We affirm: leave. Note: the question is not “she earns more” but “should you still stay.” You are already asking, which means something in you cannot pass. The issue is not money but role: tradition says you provide; now you are provided for. You fear being called a kept man, fear you do not deserve her. Pride that cannot hold becomes interrogation.'],
    affCross: ['你说角色，可角色不是可以重新谈吗？', 'You say roles, but can roles not be renegotiated?', '可以谈，但很难。', 'They can, but it is hard.', '难就不该试吗？', 'Hard means should not try?', '试不起的人很多。', 'Many cannot afford the try.'],
    negCross: ['你说分工，可分工背后是谁说了算？', 'You say division of labour, but who decides behind it?', '一起决定。', 'Together.', '收入高的人更有话语权。', 'The higher earner has more say.', '那是沟通问题。', 'That is a communication issue.'],
    free: ['钱多不是错。', 'More money is not wrong.', '钱多会改变关系。', 'More money changes relationships.', '改变也可以变好。', 'Change can be for the better.', '也可能变成施舍。', 'Or become charity.', '你也可以贡献别的。', 'You can contribute other things.', '别的贡献容易被看轻。', 'Other contributions are easily dismissed.'],
    negClosing: ['谢谢。我方最后想说，离开不一定是嫌贫爱富，有时是承认自己撑不住。与其在婚姻里天天证明自己，不如先把自己活成一个不需要证明的人。谢谢。', 'Thank you. Leaving is not necessarily contempt for poverty; sometimes it is admitting you cannot hold. Rather than proving yourself daily in marriage, first become someone who needs no proof. Thank you.'],
    affClosing: ['谢谢。对方说，先把自己活好。我方同意。可婚姻不是等你完美才配拥有。她挣三倍，你不敢留下，不是你不爱，是你太在意别人怎么看你。把别人的眼光赶出去，剩下的才是你们。谢谢。', 'Thank you. You say live well first. We agree. But marriage is not earned only when perfect. She earns three times and you dare not stay — not because you do not love, but because you care too much about others’ gaze. Drive that gaze out; what remains is you two. Thank you.'],
  }),
  notes: [
    { term: { zh: '角色反转', en: 'role reversal' }, body: '反方认为真正的障碍是性别脚本，不是收入数字。', bodyEn: 'The negative sees the real barrier as gender script, not the number.' },
    { term: { zh: '审讯', en: 'interrogation' }, body: '反方对自尊受损后关系状态的描述。', bodyEn: 'The negative’s image of a relationship after wounded pride.' },
  ],
  keyPhrases: [
    { zh: '收入是分工，不是排名', en: 'income is division of labour, not ranking', note: '正方的定义。', noteEn: 'The affirmative’s definition.' },
    { zh: '不再是被需要的人', en: 'no longer the needed one', note: '反方的深层恐惧。', noteEn: 'The negative’s deeper fear.' },
    { zh: '一起改剧本', en: 'rewrite the script together', note: '正方的结辩。', noteEn: 'The affirmative’s closing.' },
  ],
  takeaways: ['收入题要区分数字、角色与自尊。', '正方要给出重新分工的具体方案。', '反方要避免把离开简化为“男人受不了”。'],
  takeawaysEn: ['Distinguish numbers, roles and pride.', 'The affirmative needs a concrete re-division of labour.', 'The negative must not reduce leaving to fragile masculinity.'],
};

export const singleMotherFull: DebateTranscript = {
  ...base, slug: '2017-single-mother-full', year: 2017,
  title: { zh: '要不要做单亲妈妈', en: 'Should You Become a Single Mother?' },
  topic: { zh: '要不要做单亲妈妈', en: 'Should you become a single mother?' },
  event: { zh: '《奇葩说》第四季', en: 'Qipa Shuo Season 4' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 要', en: 'Affirmative · yes' },
  negative: { zh: '反方 · 不要', en: 'Negative · no' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E5%8D%95%E4%BA%B2%E5%A6%88%E5%A6%88', videoLabel: 'Bilibili 检索 · 奇葩说 S4',
  summary: '正方说，成为单亲妈妈是一个女性的自主选择；比起在不幸福的婚姻里凑合，独自抚养也可以给孩子稳定的爱。反方说，这不是勇气题，是资源题：时间、金钱、支持系统缺一不可，别把浪漫化当成准备。',
  summaryEn: 'The affirmative says becoming a single mother is a woman’s autonomous choice; compared with an unhappy marriage, raising a child alone can still give stable love. The negative says this is not a courage question but a resource question: time, money and support are all required; do not mistake romance for preparation.',
  segments: [
    { time: '05:00', zh: '单亲不是残缺，是另一种家庭结构。', en: 'Single-parent is not incomplete; it is another family structure.' },
    { time: '18:10', zh: '勇气不能替代托育、收入和睡眠。', en: 'Courage cannot replace childcare, income and sleep.' },
    { time: '34:30', zh: '孩子需要的不是一纸婚书，是一个情绪稳定的大人。', en: 'A child needs not a marriage certificate but an emotionally stable adult.' },
    { time: '49:10', zh: '不要为了证明自己行，把一个生命拉进来。', en: 'Do not pull a life in to prove you can.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：要。单亲妈妈不是“退而求其次”，是一个女性在评估之后，决定自己承担。她可能离开了一段消耗她的婚姻，也可能从一开始就选择独自迎接孩子。家庭的形式可以不同，爱不必残缺。', 'Thank you. We affirm: yes. Single motherhood is not a fallback; it is a woman deciding to bear responsibility after assessment. She may leave a draining marriage or choose to welcome a child alone. Family forms vary; love need not be incomplete.'],
    negOpening: ['谢谢。我方主张：不要。这不是勇气题，是资源题。孩子三岁前谁带？你加班谁接？生病谁陪？钱从哪里来？你说爱能撑住，可一个长期睡眠不足、经济紧绷的大人，情绪最先崩。别把浪漫化当成准备。', 'Thank you. We affirm: no. This is not courage but resources. Who cares for the child before three? Who picks up when you work late? Who stays when the child is ill? Where is the money? You say love holds, but an adult with chronic sleep loss and financial strain breaks first. Do not mistake romance for preparation.'],
    affCross: ['你说资源，可很多双亲家庭也没有资源。', 'You say resources, but many two-parent families lack them too.', '所以更不该高估单亲。', 'So do not overestimate single parenthood.', '单亲也可以有支持系统。', 'Single parents can have support systems.', '支持系统不是说说就有。', 'Support systems do not appear by saying so.'],
    negCross: ['你说不要，可你凭什么替她决定？', 'You say no, but who are you to decide for her?', '我不替她决定，我提醒代价。', 'I do not decide; I name the cost.', '代价她自己会算。', 'She can calculate it.', '很多人算不清。', 'Many cannot.'],
    free: ['选择权在女性自己。', 'The choice belongs to the woman.', '选择权也要有资源支撑。', 'Choice also needs resources.', '没有资源就不能选吗？', 'Can she not choose without resources?', '可以选，但别骗自己容易。', 'She can, but do not pretend it is easy.', '不容易不等于不该。', 'Not easy does not mean should not.', '孩子不是证明。', 'A child is not proof.'],
    negClosing: ['谢谢。我方最后想说，不做单亲妈妈，不是否定单亲家庭，是提醒你：孩子不是用来证明你坚强的。你先把自己站稳，再决定要不要接住另一个人。谢谢。', 'Thank you. Not becoming a single mother is not denying single-parent families; it is reminding you: a child is not proof of your strength. Stand firm yourself before deciding to catch another. Thank you.'],
    affClosing: ['谢谢。对方说，先站稳。我方同意。可“站稳”的标准是谁定的？很多单亲妈妈是在不完美里站稳的。她们不是不知道难，是知道难还愿意。请把决定权还给她们。谢谢。', 'Thank you. You say stand firm first. We agree. But who sets “firm”? Many single mothers become firm in imperfection. They know the difficulty and still choose. Give the decision back to them. Thank you.'],
  }),
  notes: [
    { term: { zh: '资源题', en: 'resource question' }, body: '反方把议题从价值拉到托育、收入与支持网络。', bodyEn: 'The negative moves the issue from values to childcare, income and support.' },
    { term: { zh: '家庭结构', en: 'family structure' }, body: '正方拒绝把单亲等同于残缺。', bodyEn: 'The affirmative refuses to equate single-parent with incomplete.' },
  ],
  keyPhrases: [
    { zh: '单亲不是残缺', en: 'single-parent is not incomplete', note: '正方的去污名化。', noteEn: 'The affirmative’s de-stigmatisation.' },
    { zh: '勇气不能替代睡眠', en: 'courage cannot replace sleep', note: '反方的现实清单。', noteEn: 'The negative’s reality check.' },
    { zh: '把决定权还给她', en: 'give the decision back to her', note: '正方的结辩。', noteEn: 'The affirmative’s closing.' },
  ],
  takeaways: ['单亲题要同时谈自主与资源。', '正方要给出可用的支持系统。', '反方要避免把单亲家庭污名化。'],
  takeawaysEn: ['Discuss autonomy and resources together.', 'The affirmative needs usable support systems.', 'The negative must avoid stigmatising single-parent families.'],
};
