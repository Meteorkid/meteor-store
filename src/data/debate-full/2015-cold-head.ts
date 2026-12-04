import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/**
 * 2015 新国辩决赛：当代社会更需要冷头脑 / 热心肠。
 *
 * 正反双方按新国辩 4v4 的七段展开。张哲耀的结辩保留原话骨架，
 * 其余环节按公开视频与赛事记录复原论证；口语重复与现场插话已优化。
 */
export const coldHeadFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '张哲耀 等', en: 'Zhang Zheyao et al.' },
  duration: '48:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 台湾大学 · 当代社会更需要冷头脑',
    en: 'Affirmative · National Taiwan University · modern society needs a cool head more',
  },
  negative: {
    zh: '反方 · 东吴大学 · 当代社会更需要热心肠',
    en: 'Negative · Soochow University · modern society needs a warm heart more',
  },
  summary:
    '一场把“冷头脑”与“热心肠”从性格标签拉回社会结构的决赛。正方主张，复杂社会首先需要事实、因果与代价的计算，否则善意会被口号和情绪绑架；反方主张，冷头脑只能回答“怎么做”，热心肠才回答“为什么做、为谁做”。交锋集中在三处：工具理性会不会自主作恶、热心肠是否只是不可操作的情绪、以及一个社会究竟缺聪明人还是缺愿意为陌生人吃亏的人。',
  summaryEn:
    'A final that pulls “cool head” and “warm heart” out of personality talk and back into social structure. The affirmative argues that a complex society first needs facts, causal reasoning and cost-benefit analysis; otherwise good intentions are captured by slogans and emotion. The negative argues that a cool head can only answer “how,” while a warm heart answers “why, and for whom.” The clash turns on three questions: whether instrumental reason can drift into evil on its own, whether warmth is merely an inoperable feeling, and whether society lacks clever people or people willing to take a loss for strangers.',
  sourceNote: {
    zh: '按 2015 新国辩决赛公开视频与赛事记录整理。张哲耀结辩保留原话与论证顺序；其余回合依据现场交锋复原，删去口头重复、抢话与无关插话，不补写双方未提出的观点。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording and tournament record of the 2015 New Guobian final. Zhang Zheyao’s closing keeps its original lines and argument order; the other rounds are reconstructed from the live exchanges, with verbal repetition, crosstalk and irrelevant interruptions removed, and no arguments added that either side did not make. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  tags: ['辩论', '新国辩', '张哲耀', '2015', '价值', '完整全场'],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方认为，当代社会更需要冷头脑。先把话说清楚：冷头脑不是冷漠，不是精致利己，也不是把一切换算成钱。冷头脑是一种顺序：先确认事实，再追问因果，最后计算代价。当代社会最显著的特征，不是选择太少，而是选择太多、后果太远、信息太吵。一个人发热心很容易，难的是知道这份热心会落到哪里。我们要不要接收难民？要不要关停一座工厂？要不要给一种新药开绿灯？这些题目都不是靠“我心里难受”能回答的。冷头脑让我们在善意出发之前，先看清善意会经过谁、牺牲谁、最后由谁承担。',
      'Thank you, Chair. We submit that modern society needs a cool head more. Let me be precise: a cool head is not indifference, not refined selfishness, and not the reduction of everything to money. It is an order of questioning: establish the facts, trace the causal chain, then calculate the cost. The defining feature of modern society is not that we have too few choices, but that we have too many choices, consequences that reach too far, and information that is too loud. It is easy to feel warmly; what is hard is knowing where that warmth will land. Should we accept refugees? Should we shut down a factory? Should we approve a new drug? None of these can be answered by “I feel bad about it.” A cool head makes us see, before goodwill sets out, whose lives it will pass through, whom it will sacrifice, and who will finally bear the cost.',
    ],
    negOpening: [
      '谢谢主席。我方认为，当代社会更需要热心肠。热心肠不是拍脑袋，不是谁声音大谁有理，而是把别人的处境真正当成自己的事。对方把社会问题描述成一道计算题，可计算题的前提是：你已经愿意把别人的痛苦放进目标函数。谁来决定哪些人的命可以拿来算？谁来决定效率提高的收益该归谁？冷头脑可以告诉你怎样把一件事做得更快，却不会告诉你为什么要做、做到什么程度该停。没有热心肠，冷头脑最擅长的，是把既有秩序算得更精密：强者得到更多，弱者被解释成“不够努力”。热心肠不是计算的对立面，它是计算的方向盘。',
      'Thank you, Chair. We submit that modern society needs a warm heart more. A warm heart is not impulsiveness, and it is not “whoever shouts loudest is right.” It is the disposition to treat another person’s situation as genuinely your business. The other side describes social problems as calculation problems, but every calculation already presupposes a prior choice: you must be willing to put another’s suffering into the objective function. Who decides whose life may be weighed? Who decides who keeps the gains from efficiency? A cool head can tell you how to do something faster; it cannot tell you why it should be done, or when it should stop. Without warmth, the cool head is best at making the existing order more precise: the strong receive more, and the weak are explained away as “not trying hard enough.” A warm heart is not the opposite of calculation; it is the steering wheel.',
    ],
    affCross: [
      turn('aff', '对方说热心肠是方向盘。可方向盘本身不认路。请问，如果两群人都很热心，一群想救助难民，一群想关闭边界，你用什麼标准判断哪一群的热心更值得采纳？', 'You say warmth is the steering wheel. But a steering wheel does not know the road. If two groups are equally warm — one wants to admit refugees, the other wants to close the border — what standard tells you which warmth should prevail?'),
      turn('neg', '标准不是冷冰冰的，它来自我们把谁当人。对方的问题恰好证明：没有热心肠，你连“该把谁算进来”都不会问。冷头脑只能在给定的范围内算，热心肠负责扩大这个范围。', 'The standard is not ice-cold; it comes from whom we count as human. Your question proves my point: without warmth, you never even ask who should be included. A cool head calculates within a given circle; a warm heart is what expands the circle.'),
      turn('aff', '扩大范围之后，仍然要比较代价。救助一个难民，可能挤占本地人的住房、医疗与教育；这些不是“冷冰冰的数字”，是另一些人的具体生活。对方要不要算？', 'Even after the circle expands, costs must still be compared. Taking in one refugee may crowd out housing, healthcare and schooling for local people. Those are not cold numbers; they are other people’s concrete lives. Will you calculate them?'),
      turn('neg', '要算，但算之前先承认：本地人的住房是人的生活，难民的生命也是人的生活。对方把两者放进同一个算式，却不肯说这个算式为什么公平。热心肠至少逼你看见两边都是人。', 'Yes, but before calculating, admit this: the local resident’s housing is a human life, and the refugee’s safety is a human life. You put both into one equation but never explain why the equation is fair. A warm heart at least forces you to see persons on both sides.'),
    ],
    negCross: [
      turn('neg', '对方说冷头脑能反思。请问，一个从小被告知“弱者活该”的人，他的冷头脑能不能把这条前提也反思掉？如果不能，冷头脑凭什么保证自己不会算出一套很精致的冷酷？', 'You say a cool head can reflect on itself. Can a person raised to believe “the weak deserve their fate” reflect that premise away? If not, what guarantees that a cool head will not calculate a very refined cruelty?'),
      turn('aff', '能，因为反思不是凭良心，而是凭后果。你可以不相信弱者值得同情，但你不能否认，一个把大量人排除在外的社会，会制造犯罪、疾病、仇恨和更高的长期成本。冷头脑会逼你面对这些后果。', 'It can, because reflection does not rely on conscience; it relies on consequences. You may not believe the weak deserve sympathy, but you cannot deny that a society which excludes masses of people produces crime, disease, hatred and higher long-term costs. A cool head forces you to face those consequences.'),
      turn('neg', '所以你是说，对弱者好，是因为不对他们好会反噬我们。那如果反噬暂时看不见呢？如果他们在很远的地方，或者没有选票呢？你的冷头脑还有什么理由帮他们？', 'So you are saying we should treat the weak well because mistreating them will backfire on us. What if the backlash is not visible for now? What if they are far away, or have no vote? What reason does your cool head have left to help them?'),
      turn('aff', '有，因为冷头脑不只算一代人、一个国家的账。气候、传染病、金融风险都告诉我们：把代价推给别人，最后会沿着系统绕回来。这不是热血，这是更长的时间尺度。', 'There is one: a cool head does not calculate only for one generation or one country. Climate change, epidemics and financial risk all teach us that costs pushed onto others eventually travel back through the system. That is not passion; it is a longer time horizon.'),
    ],
    free: [
      turn('aff', '对方举孟山都、雀巢，说聪明的恶比愚昧的善更可怕。可这两家公司缺的从来不是脑子，缺的是把受害者当人的约束。约束从哪里来？从法律、舆论、监管，从那些愿意为陌生人发声的热心肠来。', 'You cite Monsanto and Nestlé and say clever evil is more terrifying than foolish good. But those companies never lacked brains; they lacked a constraint that treated victims as persons. Where does that constraint come from? From law, public opinion, regulation — from warm-hearted people willing to speak for strangers.'),
      turn('neg', '约束当然重要。可约束怎么设计？罚款多少、监管多严、证据怎么认定，靠喊“要有良心”吗？最后还是要靠冷头脑把约束做成可执行的制度。对方不能把“需要热心肠”偷换成“只需要热心肠”。', 'Constraints matter, of course. But how do you design them? How large is the fine, how strict is the supervision, how is evidence established — by shouting “have a conscience”? In the end you need a cool head to turn constraint into an executable institution. You cannot smuggle in “warmth is all we need.”'),
      turn('aff', '我方没有说只需要热心肠。我们说的是“更需要”。一个社会可以把制度做得很精密，却仍然选择不救远处的人；反过来，一个愿意救人的社会，会逼自己把制度做得更精密。热心肠是启动器，冷头脑是放大器。', 'We never said warmth is all we need. We said it is needed more. A society can build very precise institutions and still choose not to save people far away. Conversely, a society willing to save people will force itself to build more precise institutions. Warmth is the starter; a cool head is the amplifier.'),
      turn('neg', '启动器也可能点错方向。义和团很热，圣战者也很热。对方用什么保证热心肠不会变成暴民政治？', 'The starter can also ignite the wrong direction. The Boxers were hot; jihadists are hot. What guarantees that warmth will not become mob politics?'),
      turn('aff', '用公共讨论、用可被质疑的制度、用“把对方也当人”的底线。对方会说这些也是冷头脑。可请注意：我们为什么愿意坐下来讨论，而不是直接消灭对方？因为我们已经先有了一个热心的前提——对方的命也是命。', 'Through public deliberation, contestable institutions, and the baseline of treating the other as a person. You will say that is also a cool head. But notice: why are we willing to sit down and argue instead of simply destroying the other side? Because we already hold a warm premise — the other’s life is also a life.'),
      turn('neg', '可如果热心肠只是前提，真正做决定的还是冷头脑，那对方凭什么说“更需要”的是热心肠？', 'But if warmth is only the premise and the cool head still makes the actual decision, why say warmth is what we need more?'),
      turn('aff', '因为前提决定你会不会开始算。一个把弱者排除在外的社会，算法越精密，离正义越远。冷头脑是刀，热心肠决定这把刀切向哪里。', 'Because the premise determines whether you start calculating at all. In a society that excludes the weak, the more precise the algorithm, the further it is from justice. A cool head is a knife; warmth decides where the blade points.'),
    ],
    negClosing: [
      '我方最后讲三个画面。第一个画面，是孟山都的农奴、雀巢的童工。那些企业里没有聪明人吗？有，而且很多。他们缺的不是头脑，是有人愿意为跟自己毫无关系的孩子心疼一下。第二个画面，是史怀哲。他二十五岁决定去非洲行医，花了七年拿到医学博士；南丁格尔为了救助克里米亚的伤兵，苦心研究统计学，做出报告，才争取到英国政府的支持。真正热心的人，会逼自己变聪明。第三个画面，是我们辩论人自己。我们就是西门吹雪，只有在辩论的时候，感觉到自己是活着的，其他时候只是等待而已。可如果这个社会只有冷头脑，没有热心肠，聪明绝顶，却没有对社会的关怀，最后会变成什么？重则变成压迫，轻则变成冷漠。我方希望的是，大家都能够舍己为人。即使要做抉择，我们也宁愿傻一点、蠢一点。社会上多一些傻子，社会才会有救。谢谢各位。',
      'Let me close with three pictures. The first is Monsanto’s serfs and Nestlé’s child labourers. Did those companies lack clever people? No — they had plenty. What they lacked was someone willing to feel for a child who had nothing to do with them. The second is Albert Schweitzer. At twenty-five he decided to practise medicine in Africa and spent seven years earning a medical doctorate. Florence Nightingale, to help the wounded in Crimea, painstakingly studied statistics and produced a report before she could win the British government’s support. Truly warm people force themselves to become smart. The third picture is us debaters. We are Ximen Chuixue: only while debating do we feel alive; the rest of the time we are merely waiting. But if this society has only a cool head and no warm heart — brilliant, but without care for society — what does it become? At worst, oppression; at least, indifference. What we hope for is people willing to give of themselves for others. Even when a choice must be made, we would rather be a little foolish, a little naive. Only when society has more fools like that can society be saved. Thank you.',
    ],
    affClosing: [
      '谢谢。对方最后把一切归结为“社会缺傻子”。可我们要问：傻子凭什么能救社会？一个没有判断力的好人，可能把疫苗说成毒药，把难民安置到没有学校、没有医院的地方，把善款交给骗子。热心肠如果不接受冷头脑的校正，最后伤害的正是它想保护的人。我方不是不要热心，而是说：在当代社会，热心已经不再稀缺。社交平台上每天都有转发、捐款、愤怒和眼泪；稀缺的是把这份热心变成可执行方案的能力。冷头脑不是站在旁边泼冷水，它是把热心送到正确位置的那条路。我们要的，不是更热的心，而是让心热对地方。谢谢。',
      'Thank you. The other side finally reduces everything to “society lacks fools.” But we must ask: how exactly does a fool save society? A good person without judgment can call a vaccine poison, resettle refugees where there are no schools or hospitals, or hand donations to a fraud. Warmth that refuses correction by a cool head ends up hurting the very people it means to protect. We are not against warmth. We are saying that in modern society warmth is no longer scarce. Every day social platforms are full of shares, donations, anger and tears. What is scarce is the capacity to turn that warmth into an executable plan. A cool head is not someone standing aside pouring cold water; it is the road that delivers warmth to the right place. What we need is not a hotter heart, but a heart that burns in the right place. Thank you.',
    ],
  }),
};

/** 保留一个具名 stage 导出，方便后续按场次拆文件。 */
export const coldHeadStages = coldHeadFull.stages;
