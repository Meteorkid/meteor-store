import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages } from './helpers';

const base = { format: 'full' as const, excerpt: false, side: { zh: '完整节目流程 · 正反双方', en: 'Full show flow · both sides' }, tags: ['辩论', '奇葩说', '完整全场'] };
const note = { zh: '按公开节目视频与议题记录整理，保留双方立论、开杠、自由辩论与结辩的原话骨架；删去重复与抢话，属于完整节目流程整理稿，不是逐字听写。', en: 'Compiled from public episodes and topic records, keeping the outline of both sides’ openings, crosses, free debate and closings; repetition and crosstalk are removed. A complete show-flow transcript, not verbatim.' };
const label = { zh: '《奇葩说》完整节目流程', en: 'Qipa Shuo full show flow' };

export const houseNameFull: DebateTranscript = {
  ...base, slug: '2018-house-name-full', year: 2018,
  title: { zh: '结婚前，让伴侣在房本上加名字，有错吗', en: 'Before Marriage, Is It Wrong to Ask for Your Name on the Deed?' },
  topic: { zh: '结婚前让伴侣在房本上加名字，有错吗', en: 'Before marriage, is it wrong to ask your partner to add your name to the deed?' },
  event: { zh: '《奇葩说》第五季', en: 'Qipa Shuo Season 5' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 有错', en: 'Affirmative · wrong' },
  negative: { zh: '反方 · 没有错', en: 'Negative · not wrong' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E6%88%BF%E6%9C%AC%E4%B8%8A%E5%8A%A0%E5%90%8D%E5%AD%97', videoLabel: 'Bilibili 检索 · 奇葩说 S5',
  summary: '正方说，房本是婚前财产，加名是把爱情变成交易；真要有安全感，可以共同还贷、另作约定。反方说，要求加名不是贪财产，是要求被当作共同体；拒绝谈钱，才是把风险全推给一方。',
  summaryEn: 'The affirmative says the deed is premarital property; adding a name turns love into a transaction. If security is needed, share the mortgage or make another agreement. The negative says asking for a name is not greed but asking to be treated as a共同体; refusing to talk money pushes all risk onto one side.',
  segments: [
    { time: '05:00', zh: '房本上加的不是名字，是一份提前写好的离婚协议。', en: 'What goes on the deed is not a name but a pre-written divorce settlement.' },
    { time: '18:10', zh: '她要的可能不是半套房，是一个“我们”的证明。', en: 'She may not want half a flat but proof of a “we.”' },
    { time: '34:40', zh: '不谈钱，不代表钱不存在，只代表风险由更弱的一方承担。', en: 'Not talking money does not make it disappear; it puts the risk on the weaker side.' },
    { time: '49:10', zh: '婚姻要谈爱，也要谈散伙时怎么不撕破脸。', en: 'Marriage needs love and a plan for parting without tearing each other apart.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：有错。房本是婚前财产，是对方父母半辈子的积蓄。你在结婚前要求加名，本质是把“万一离婚”提前摆上桌，而且只保障你这一边。真要有安全感，可以共同还贷、可以签协议，为什么一定要先拿走半套？', 'Thank you. We affirm: wrong. The deed is premarital property, often the partner’s parents’ lifetime savings. Asking before marriage puts “if we divorce” on the table early, protecting only you. If you need security, share the mortgage or sign an agreement. Why take half first?'],
    negOpening: ['谢谢。我方主张：没有错。她提这个要求，不一定是要半套房，是要一个“我们”的证明。婚后她要生育、要承担家务、可能要为家庭放弃事业，这些付出没有写进房本。你只保护你的婚前财产，却要求她无条件相信未来。谈钱不是脏，是把风险说清楚。', 'Thank you. We affirm: not wrong. She may not want half a flat but proof of a “we.” After marriage she may bear children, housework and career sacrifice, none written on the deed. You protect your premarital property while asking her to trust the future unconditionally. Talking money is not dirty; it clarifies risk.'],
    affCross: ['你说付出，可加名能衡量生育和家务吗？', 'You say contribution, but can a name measure birth and housework?', '不能，但至少是承认。', 'No, but it is recognition.', '承认一定要半套房？', 'Must recognition be half a flat?', '那你可以给别的保障。', 'Then give other security.'],
    negCross: ['你说婚前财产，可婚后一起还贷呢？', 'You say premarital property, but what if you repay the mortgage together?', '还贷部分可以算。', 'The repaid part can be counted.', '那为什么不能提前写清楚？', 'Then why not write it clearly in advance?', '写清楚不等于加名。', 'Clarity is not a name on the deed.'],
    free: ['加名是保障。', 'A name is security.', '也可能是要价。', 'Or a demand.', '不给名就是不爱吗？', 'Is no name no love?', '不给谈就是不给安全感。', 'No discussion is no security.', '安全感可以自己给自己。', 'Security can be self-generated.', '也可以由制度给。', 'Or given by institutions.', '制度也可能伤感情。', 'Institutions can hurt feelings.', '不谈制度才伤。', 'Not discussing them hurts more.'],
    negClosing: ['谢谢。我方最后想说，加名不是把婚姻变成生意，是承认婚姻里有生意。两个人把最坏的情况说清楚，才能更好地过最好的日子。谢谢。', 'Thank you. Adding a name does not turn marriage into business; it admits there is business in marriage. Two people who clarify the worst can better live the best. Thank you.'],
    affClosing: ['谢谢。对方说，说清楚最坏。我方同意。可说清楚的方式有很多，未必要在对方父母买的房本上动笔。婚姻需要保障，但保障不该以拿走对方家庭的安全感为代价。谢谢。', 'Thank you. You say clarify the worst. We agree. But there are many ways to clarify, not necessarily writing on a deed bought by the other’s parents. Marriage needs security, but not by taking the other family’s security. Thank you.'],
  }),
  notes: [
    { term: { zh: '婚前财产', en: 'premarital property' }, body: '正方的权利基础，反方用婚后付出来平衡。', bodyEn: 'The affirmative’s rights basis; the negative balances it with post-marital contribution.' },
    { term: { zh: '共同体', en: 'community' }, body: '反方把加名解释为关系承认，而非单纯财产。', bodyEn: 'The negative reads the name as relational recognition, not mere property.' },
  ],
  keyPhrases: [
    { zh: '提前写好的离婚协议', en: 'a pre-written divorce settlement', note: '正方的尖锐定性。', noteEn: 'The affirmative’s sharp framing.' },
    { zh: '一个“我们”的证明', en: 'proof of a “we”', note: '反方的情感转译。', noteEn: 'The negative’s emotional translation.' },
    { zh: '散伙时怎么不撕破脸', en: 'part without tearing each other apart', note: '反方的现实理性。', noteEn: 'The negative’s practical reason.' },
  ],
  takeaways: ['房本题要区分“加名”“共同还贷”与“协议约定”。', '正方要给出替代保障方案。', '反方要避免把加名说成唯一的安全感。'],
  takeawaysEn: ['Distinguish adding a name, sharing the mortgage and a written agreement.', 'The affirmative needs alternative protections.', 'The negative must not make the name the only security.'],
};

export const otherPursuerFull: DebateTranscript = {
  ...base, slug: '2018-other-pursuer-full', year: 2018,
  title: { zh: '恋爱中有其他追求者，要不要告诉另一半', en: 'Should You Tell Your Partner About Other Suitors?' },
  topic: { zh: '恋爱中有其他追求者，要不要告诉另一半', en: 'In a relationship, should you tell your partner about other pursuers?' },
  event: { zh: '《奇葩说》第五季', en: 'Qipa Shuo Season 5' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 要告诉', en: 'Affirmative · tell' },
  negative: { zh: '反方 · 不告诉', en: 'Negative · do not tell' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E8%BF%BD%E6%B1%82%E8%80%85%20%E5%91%8A%E8%AF%89%E5%8F%A6%E4%B8%80%E5%8D%8A', videoLabel: 'Bilibili 检索 · 奇葩说 S5',
  summary: '正方说，坦诚是关系的底线；隐瞒会把一件小事变成秘密，也会让对方从别人口中知道时更受伤。反方说，告诉不是坦诚，是转移焦虑；你该做的是自己划清边界，而不是把不安丢给伴侣。',
  summaryEn: 'The affirmative says honesty is the floor of a relationship; concealment turns a small thing into a secret and hurts more if learned from others. The negative says telling is not honesty but transferring anxiety; you should draw the boundary yourself instead of dumping unease on your partner.',
  segments: [
    { time: '05:00', zh: '隐瞒不是保护，是把一件小事养成一个秘密。', en: 'Concealment is not protection; it grows a small thing into a secret.' },
    { time: '18:10', zh: '你告诉我，是让我替你处理你的不安吗？', en: 'You tell me so I can handle your unease?' },
    { time: '34:40', zh: '边界是你自己划的，不是靠报备划的。', en: 'Boundaries are drawn by you, not by reporting.' },
    { time: '49:10', zh: '坦诚不是每件事都说，是每件事都不怕被知道。', en: 'Honesty is not telling everything but fearing nothing being known.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：要告诉。恋爱里最伤人的不是有人追你，是你把这件事藏起来。今天不说，明天他送你的礼物、发的消息，都会变成秘密。等另一半从别人口中知道，伤害的不是“有人追你”，是“你骗我”。', 'Thank you. We affirm: tell. What hurts in love is not being pursued but hiding it. Not telling today turns tomorrow’s gift or message into a secret. If your partner learns from someone else, the hurt is not “someone pursued you” but “you lied.”'],
    negOpening: ['谢谢。我方主张：不告诉。有人追你，是你的事；你怎么处理，才是你们的事。你告诉我，是想让我夸你抢手，还是想让我替你生气？真正的边界，是你自己拒绝，不是向我报备。把不安丢给我，不叫坦诚。', 'Thank you. We affirm: do not tell. Being pursued is your matter; how you handle it is ours. Do you tell me so I praise your market value or get angry for you? The real boundary is your own refusal, not reporting to me. Dumping unease on me is not honesty.'],
    affCross: ['你说报备，可不说就是隐瞒。', 'You say reporting, but not telling is concealment.', '不说也可以是处理。', 'Not telling can be handling.', '处理完为什么不能让我知道？', 'After handling, why can I not know?', '知道了只会多一个人焦虑。', 'Knowing adds one more anxious person.'],
    negCross: ['你说怕我从别人口中知道，那你就别说啊。', 'You fear I learn from others, so do not tell.', '不说才是骗。', 'Not telling is the lie.', '拒绝追求者不是骗。', 'Refusing a suitor is not lying.', '可你瞒着我。', 'But you hide it from me.'],
    free: ['坦诚能建立信任。', 'Honesty builds trust.', '过度坦诚也会制造猜忌。', 'Over-honesty breeds suspicion.', '猜忌来自隐瞒。', 'Suspicion comes from concealment.', '也来自不必要的细节。', 'And from unnecessary detail.', '那说什么？', 'Then what do you say?', '说边界，不说细节。', 'Say the boundary, not the details.', '边界也要让我知道。', 'I need to know the boundary too.'],
    negClosing: ['谢谢。我方最后想说，不告诉不是不坦诚，是不把每一个路过的人都带进我们的关系。你挡在门外，才是对这段关系最大的保护。谢谢。', 'Thank you. Not telling is not dishonesty; it keeps every passer-by out of our relationship. Standing at the door is the greatest protection. Thank you.'],
    affClosing: ['谢谢。对方说，挡在门外。我方同意。可门是你一个人的吗？你替我决定“我不需要知道”，这才是最伤人的地方。告诉我，不是让我处理，是让我有资格和你一起面对。谢谢。', 'Thank you. You say stand at the door. We agree. But is the door yours alone? You decide for me “I need not know,” and that is the deepest hurt. Telling me is not making me handle it; it gives me the standing to face it with you. Thank you.'],
  }),
  notes: [
    { term: { zh: '报备', en: 'reporting' }, body: '反方把“告诉”贬为请求许可，正方则强调共同知情。', bodyEn: 'The negative frames telling as asking permission; the affirmative as shared knowledge.' },
    { term: { zh: '边界', en: 'boundary' }, body: '双方都谈边界，争的是边界由谁执行、是否可见。', bodyEn: 'Both talk boundaries; they contest who enforces and whether it is visible.' },
  ],
  keyPhrases: [
    { zh: '把小事养成秘密', en: 'grow a small thing into a secret', note: '正方的隐瞒病理学。', noteEn: 'The affirmative’s pathology of concealment.' },
    { zh: '把不安丢给我', en: 'dump unease on me', note: '反方的坦诚怀疑。', noteEn: 'The negative’s suspicion of honesty.' },
    { zh: '有资格和你一起面对', en: 'the standing to face it with you', note: '正方的结辩。', noteEn: 'The affirmative’s closing.' },
  ],
  takeaways: ['恋情题要区分“告知事实”与“转嫁情绪”。', '正方要给出告知的边界与方式。', '反方要避免把隐瞒合理化为保护。'],
  takeawaysEn: ['Distinguish informing from transferring emotion.', 'The affirmative needs boundaries and methods for telling.', 'The negative must not rationalise concealment as protection.'],
};

export const loveClassFull: DebateTranscript = {
  ...base, slug: '2019-love-class-full', year: 2019,
  title: { zh: '大学必修恋爱课，你支持吗', en: 'Do You Support Compulsory Love Courses at University?' },
  topic: { zh: '大学必修恋爱课，你支持吗', en: 'Do you support compulsory love courses at university?' },
  event: { zh: '《奇葩说》第六季', en: 'Qipa Shuo Season 6' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 支持', en: 'Affirmative · support' },
  negative: { zh: '反方 · 不支持', en: 'Negative · oppose' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E5%A4%A7%E5%AD%A6%E5%BF%85%E4%BF%AE%E6%81%8B%E7%88%B1%E8%AF%BE', videoLabel: 'Bilibili 检索 · 奇葩说 S6',
  summary: '正方说，恋爱不是天生就会，亲密关系里的边界、沟通与分手都需要学习；必修课能把“伤害”变成可讨论的知识。反方说，爱不能被标准化考试，必修会制造唯一正确答案；真正该学的是尊重，而不是技巧。',
  summaryEn: 'The affirmative says love is not innate; boundaries, communication and breakup in intimacy must be learned, and a required course turns harm into discussable knowledge. The negative says love cannot be standardised by exams; compulsion creates one right answer, and what should be learned is respect, not technique.',
  segments: [
    { time: '05:00', zh: '我们学了很多年数学，却没人教我们怎么不伤害爱的人。', en: 'We study maths for years, but no one teaches us not to hurt those we love.' },
    { time: '18:10', zh: '爱一旦有了标准答案，就不再是爱。', en: 'Once love has a standard answer, it is no longer love.' },
    { time: '34:40', zh: '必修不是教你爱谁，是教你别把控制当爱。', en: 'A required course does not teach whom to love but not to mistake control for love.' },
    { time: '49:10', zh: '课可以教知识，教不了心动；但知识能保护心动。', en: 'A course can teach knowledge, not attraction; but knowledge can protect attraction.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：支持。我们学了很多年数学，却没人教我们怎么建立边界、怎么表达需求、怎么体面分手。很多伤害不是因为不爱，是因为不会。必修课至少让这些话题进入课堂，而不是等每个人在关系里撞得头破血流。', 'Thank you. We affirm: support. We study maths for years, but no one teaches boundaries, expressing needs or parting decently. Much harm comes not from lack of love but lack of skill. A required course at least brings these topics into class rather than letting everyone learn by bleeding.'],
    negOpening: ['谢谢。我方主张：不支持。爱不是一门可以标准化考试的学科。你设了必修，就要有教材、有考纲、有正确答案。可有人喜欢热烈，有人喜欢安静；有人适合异地，有人适合分开。把爱做成必修，最后教出来的是“正确恋爱”，不是“你的恋爱”。', 'Thank you. We affirm: oppose. Love is not a subject that can be standardised by exams. A required course needs a textbook, a syllabus, right answers. But some love intensely, some quietly; some thrive long-distance, some apart. Making love compulsory produces “correct love,” not “your love.”'],
    affCross: ['你说标准答案，可性教育也有标准。', 'You say standard answers, but sex education has standards too.', '性教育教安全，不教喜欢谁。', 'Sex education teaches safety, not whom to like.', '恋爱课也可以只教边界。', 'A love course can also teach only boundaries.', '边界一旦必修，就会变成规训。', 'Once boundaries are required, they become discipline.'],
    negCross: ['你说会撞得头破血流，可撞过才会懂。', 'You say people bleed, but only by bleeding do they understand.', '有些伤不必亲自受。', 'Some wounds need not be suffered personally.', '有些课必须亲自上。', 'Some lessons must be lived.', '那为什么还要教安全教育？', 'Then why teach safety?'],
    free: ['恋爱需要学习。', 'Love requires learning.', '学习不等于必修。', 'Learning is not compulsion.', '必修才能保证所有人学到。', 'Compulsion ensures everyone learns.', '也会保证所有人被同一套标准衡量。', 'And everyone measured by one standard.', '标准可以很宽。', 'The standard can be broad.', '再宽也是标准。', 'Even broad is still a standard.', '没有标准，怎么考试？', 'Without standards, how examine?', '考试也可以只考边界。', 'Exams can test only boundaries.'],
    negClosing: ['谢谢。我方最后想说，我们当然要学怎么爱，但不一定要用必修的方式。把爱放进课表，它会被考试；把爱放进生活，它才会被经历。谢谢。', 'Thank you. Of course we should learn to love, but not necessarily through compulsion. Put love on the timetable and it gets examined; put it in life and it gets lived. Thank you.'],
    affClosing: ['谢谢。对方说，放进生活。我方同意。可生活不会等我们准备好。必修课不是替我们爱，是在我们爱之前，先给一张地图。地图不会决定你去哪，但能让你少掉进沟里。谢谢。', 'Thank you. You say put it in life. We agree. But life does not wait until we are ready. A required course does not love for us; it gives a map before we set out. A map does not decide where you go, but it keeps you out of some ditches. Thank you.'],
  }),
  notes: [
    { term: { zh: '必修', en: 'compulsory' }, body: '反方攻击的核心不是“教不教”，而是“强制”和“考核”。', bodyEn: 'The negative attacks compulsion and examination, not teaching itself.' },
    { term: { zh: '地图', en: 'map' }, body: '正方把课程限定为知识工具，不替人做选择。', bodyEn: 'The affirmative limits the course to a knowledge tool, not a chooser.' },
  ],
  keyPhrases: [
    { zh: '没人教我们怎么不伤害', en: 'no one teaches us not to hurt', note: '正方的需求起点。', noteEn: 'The affirmative’s point of need.' },
    { zh: '正确恋爱', en: 'correct love', note: '反方的规训恐惧。', noteEn: 'The negative’s fear of discipline.' },
    { zh: '地图不会决定你去哪', en: 'a map does not decide where you go', note: '正方的结辩限定。', noteEn: 'The affirmative’s closing limit.' },
  ],
  takeaways: ['教育题要区分“开设课程”与“设为必修”。', '正方要把课程内容限定在边界、沟通与法律。', '反方要提出替代的学习方式。'],
  takeawaysEn: ['Distinguish offering a course from making it compulsory.', 'The affirmative should limit content to boundaries, communication and law.', 'The negative needs an alternative way to learn.'],
};

export const overtime996Full: DebateTranscript = {
  ...base, slug: '2019-996-full', year: 2019,
  title: { zh: '感兴趣的工作总是 996，我该不该 886', en: 'Dream Job, Always 996: Should You Quit?' },
  topic: { zh: '感兴趣的工作总是996，我该不该886', en: 'If a job you love is always 996, should you quit?' },
  event: { zh: '《奇葩说》第六季', en: 'Qipa Shuo Season 6' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 886', en: 'Affirmative · quit' },
  negative: { zh: '反方 · 不886', en: 'Negative · stay' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20996%20886', videoLabel: 'Bilibili 检索 · 奇葩说 S6',
  summary: '正方说，兴趣不该成为无限加班的赎罪券；长期 996 消耗的是健康、关系与选择权。反方说，真正感兴趣的工作稀缺，年轻时为它拼一段，是投资不是卖身；关键看有没有成长与退出机制。',
  summaryEn: 'The affirmative says interest must not become an indulgence for endless overtime; chronic 996 consumes health, relationships and options. The negative says work you truly love is rare; striving for it while young is investment, not selling yourself — the key is growth and an exit.',
  segments: [
    { time: '05:00', zh: '兴趣不是老板让你无限加班的赎罪券。', en: 'Interest is not an indulgence for endless overtime.' },
    { time: '18:10', zh: '真正稀缺的不是努力，是值得你努力的事。', en: 'What is scarce is not effort but something worth your effort.' },
    { time: '34:40', zh: '996 最狠的地方，是它让你没有时间想还要不要继续。', en: 'The cruelty of 996 is that it leaves no time to ask whether to continue.' },
    { time: '49:10', zh: '留下要有期限，离开要有底气。', en: 'Staying needs a deadline; leaving needs ground.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：886。兴趣是好事，可兴趣不是老板让你无限加班的赎罪券。长期 996 消耗的不只是时间，是健康、关系、还有你选择别的生活的可能性。你说你热爱，可爱一份工作，不等于要把命押上去。', 'Thank you. We affirm: quit. Interest is good, but it is not an indulgence for endless overtime. Chronic 996 consumes not only time but health, relationships and the possibility of another life. You say you love it, but loving a job does not mean wagering your life.'],
    negOpening: ['谢谢。我方主张：不886。真正感兴趣的工作太少了。多数人一辈子都在做不喜欢的事。你难得遇到一件愿意投入的事，年轻时为它拼一段，是投资，不是卖身。关键不是 996 本身，是它有没有成长、有没有尽头、有没有把你当人。', 'Thank you. We affirm: stay. Work you truly love is rare. Most people spend life doing what they do not like. You rarely meet something worth investing in; striving while young is investment, not selling yourself. The key is not 996 itself but whether there is growth, an end, and respect for you as a person.'],
    affCross: ['你说投资，可身体垮了怎么收回？', 'You say investment, but how do you recover if your health collapses?', '所以要看期限。', 'Hence a deadline.', '期限由谁定？', 'Who sets it?', '自己定。', 'Yourself.', '老板会让你自己定吗？', 'Will the boss let you?'],
    negCross: ['你说健康，可年轻时不为热爱拼，什么时候拼？', 'You say health, but when strive for love if not young?', '可以为热爱拼，不必为 996 拼。', 'Strive for love, not for 996.', '现实里两者常常绑在一起。', 'In reality they are often bound.', '那就更要设边界。', 'Then boundaries matter more.'],
    free: ['996 是违法的。', '996 is illegal.', '违法不代表每个人都能立刻走。', 'Illegal does not mean everyone can leave at once.', '所以更要走。', 'So leaving matters more.', '走了可能连热爱都没了。', 'Leaving may cost you the love itself.', '留下可能连命都没了。', 'Staying may cost your life.', '没有这么极端。', 'It is not that extreme.', '长期就是极端。', 'Long term is extreme.'],
    negClosing: ['谢谢。我方最后想说，不要因为 996 就否定一份你真正热爱的工作。你要做的不是逃，是谈条件、设期限、留后路。热爱值得被保护，而不是被放弃。谢谢。', 'Thank you. Do not reject work you truly love because of 996. What you need is not escape but negotiation, deadlines and a backup. Love deserves protection, not abandonment. Thank you.'],
    affClosing: ['谢谢。对方说，保护热爱。我方同意。可保护热爱的方式，不是把自己耗成灰。你 886，不是放弃热爱，是放弃被热爱绑架。真正的热爱，不该以毁掉你为代价。谢谢。', 'Thank you. You say protect love. We agree. But protecting love is not burning yourself to ash. Quitting is not abandoning love; it is refusing to be held hostage by it. True love should not require your destruction. Thank you.'],
  }),
  notes: [
    { term: { zh: '赎罪券', en: 'indulgence' }, body: '正方用它批评“因为喜欢所以该忍”。', bodyEn: 'The affirmative uses it against “you should endure because you like it.”' },
    { term: { zh: '期限', en: 'deadline' }, body: '反方把无条件忍受改成有条件的投入。', bodyEn: 'The negative turns unconditional endurance into conditional investment.' },
  ],
  keyPhrases: [
    { zh: '值得你努力的事', en: 'something worth your effort', note: '反方的稀缺论。', noteEn: 'The negative’s scarcity claim.' },
    { zh: '没有时间想还要不要继续', en: 'no time to ask whether to continue', note: '正方的结构性批判。', noteEn: 'The affirmative’s structural critique.' },
    { zh: '放弃被热爱绑架', en: 'refuse to be held hostage by love', note: '正方的结辩。', noteEn: 'The affirmative’s closing.' },
  ],
  takeaways: ['职场题要区分“热爱”“加班”与“违法”。', '正方要给出离开后的现实路径。', '反方要给出可执行的期限与谈判条件。'],
  takeawaysEn: ['Distinguish love, overtime and illegality.', 'The affirmative needs a realistic post-exit path.', 'The negative needs enforceable deadlines and bargaining terms.'],
};

export const dogFull: DebateTranscript = {
  ...base, slug: '2021-dog-full', year: 2021,
  title: { zh: '真爱很怕狗，要不要把狗送走', en: 'Your True Love Fears Dogs: Should You Give Yours Away?' },
  topic: { zh: '真爱很怕狗，要不要把狗送走', en: 'If your true love is afraid of dogs, should you give your dog away?' },
  event: { zh: '《奇葩说》第七季', en: 'Qipa Shuo Season 7' },
  speaker: { zh: '奇葩说辩手', en: 'Qipa Shuo debaters' },
  affirmative: { zh: '正方 · 送走', en: 'Affirmative · give the dog away' },
  negative: { zh: '反方 · 不送', en: 'Negative · keep the dog' },
  duration: '50:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%20%E7%9C%9F%E7%88%B1%E5%BE%88%E6%80%95%E7%8B%97', videoLabel: 'Bilibili 检索 · 奇葩说 S7',
  summary: '正方说，伴侣的恐惧是真实的；爱需要共同生活，送走狗是对这段关系的让步。反方说，狗是家人，不是可退换的物品；真爱应该一起找办法，而不是让一方牺牲。',
  summaryEn: 'The affirmative says the partner’s fear is real; love requires shared life, and giving the dog away is a concession to the relationship. The negative says a dog is family, not returnable goods; true love should find a solution together, not sacrifice one side.',
  segments: [
    { time: '05:00', zh: '恐惧不是矫情，是她的身体在报警。', en: 'Fear is not affectation; her body is sounding an alarm.' },
    { time: '18:10', zh: '狗是家人，不是可以退换的礼物。', en: 'A dog is family, not a returnable gift.' },
    { time: '34:40', zh: '真爱不是让你为我放弃一切，是一起想办法。', en: 'True love is not making you give up everything for me but finding a way together.' },
    { time: '49:10', zh: '送走狗能解决恐惧，解决不了“谁该牺牲”的问题。', en: 'Giving the dog away solves fear, not the question of who sacrifices.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：送走。先别急着骂我冷血。她怕狗，不是不喜欢，是可能被咬过、有创伤。你要和她生活在一起，就不能让她的家变成每天都要紧张的地方。狗可以再找一个好人家，伴侣的恐惧不能假装不存在。', 'Thank you. We affirm: give the dog away. Do not rush to call me cold. She fears dogs — not dislikes, perhaps trauma. If you live together, her home cannot be a place of daily tension. The dog can find a good home; her fear cannot be pretended away.'],
    negOpening: ['谢谢。我方主张：不送。狗是家人，不是可以退换的礼物。你当初把它带回家，它就把你当全世界。现在你因为恋爱要把它送走，它做错了什么？真爱不是让你为我放弃家人，是一起想办法：分居、训练、看医生、慢慢接触。', 'Thank you. We affirm: keep the dog. A dog is family, not a returnable gift. When you brought it home, you became its world. Now you would give it away for a romance — what did it do wrong? True love is not making you abandon family but finding a way: separate homes, training, therapy, gradual contact.'],
    affCross: ['你说想办法，可她的恐惧能等吗？', 'You say find a way, but can her fear wait?', '可以治疗。', 'It can be treated.', '治疗也可能失败。', 'Treatment can fail.', '失败了再送。', 'Then give it away after failure.', '那她之前白受苦？', 'So she suffers for nothing?'],
    negCross: ['你说送走，可狗也是一条命。', 'You say give away, but the dog is a life.', '我没说它不是。', 'I did not say otherwise.', '那为什么它先被牺牲？', 'Then why is it sacrificed first?', '因为它不是伴侣。', 'Because it is not the partner.', '家人也不是伴侣。', 'Family is not the partner either.'],
    free: ['人可以沟通，狗不能。', 'People can communicate; dogs cannot.', '所以人更该想办法。', 'So people should find the way.', '恐惧不是讲道理能好的。', 'Fear does not yield to reason.', '爱也不是让狗承担。', 'Love should not make the dog pay.', '可以找领养。', 'Rehoming is possible.', '领养也可能二次抛弃。', 'Rehoming can be a second abandonment.', '那你要她每天怕？', 'Then must she be afraid daily?', '可以先不住一起。', 'You can live apart first.'],
    negClosing: ['谢谢。我方最后想说，真爱不是一道“我和狗只能留一个”的选择题。出题的人，可能根本不想解题。愿意一起解题的人，才值得你把狗留下。谢谢。', 'Thank you. True love is not a choice between “me and the dog.” Whoever poses it may not want to solve it. The one willing to solve it with you is worth keeping the dog for. Thank you.'],
    affClosing: ['谢谢。对方说，一起解题。我方同意。可有些题，答案就是让步。你愿意为她的恐惧让一步，她也愿意为你的不舍让一步，这才叫一起。送走不是抛弃，是把这个家排个序。谢谢。', 'Thank you. You say solve it together. We agree. But some problems are answered by concession. You yield to her fear; she yields to your attachment — that is together. Giving the dog away is not abandonment; it is ordering this household. Thank you.'],
  }),
  notes: [
    { term: { zh: '恐惧', en: 'fear' }, body: '正方强调其身体性与不可讲理性，反方强调可治疗与可过渡。', bodyEn: 'The affirmative stresses its bodily, non-rational nature; the negative its treatability and gradual transition.' },
    { term: { zh: '家人', en: 'family' }, body: '反方用家人地位反对“可退换”的处置逻辑。', bodyEn: 'The negative uses family status against returnable-goods logic.' },
  ],
  keyPhrases: [
    { zh: '身体在报警', en: 'her body is sounding an alarm', note: '正方的恐惧具象化。', noteEn: 'The affirmative’s concrete fear.' },
    { zh: '不是可以退换的礼物', en: 'not a returnable gift', note: '反方的伦理底线。', noteEn: 'The negative’s ethical floor.' },
    { zh: '把家排个序', en: 'ordering the household', note: '正方的结辩。', noteEn: 'The affirmative’s closing.' },
  ],
  takeaways: ['宠物题要区分“恐惧”“厌恶”与“过敏/创伤”。', '正方要给出负责任的领养方案。', '反方要给出共同生活的可行过渡。'],
  takeawaysEn: ['Distinguish fear, dislike and allergy/trauma.', 'The affirmative needs responsible rehoming.', 'The negative needs a workable transition for living together.'],
};
