import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { stage, turn } from './helpers';

/**
 * 2019 国际华语辩论邀请赛决赛：东吴大学 vs 马来亚大学。
 *
 * 2026-12-06 按赛事全场视频（Bilibili av483610022，带字幕版，1:40:43）
 * 重新离线转写、逐段校对，替换此前按二手材料复原的整理稿。
 * 辩论本体约 02:22–56:58，之后为评委点评与投票。
 */
export const daoFull: DebateTranscript = {
  slug: '2019-dao-ke-dao',
  year: 2019,
  date: '2019-12-18',
  title: { zh: '道可道，还是道不可道', en: 'Can the Dao Be Expressed?' },
  topic: { zh: '道可道／道不可道', en: 'The Dao can be expressed / the Dao cannot be expressed' },
  event: { zh: '2019 国际华语辩论邀请赛 · 决赛', en: '2019 International Chinese Debate Invitational · Final' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '东吴大学 vs 马来亚大学', en: 'Soochow University vs University of Malaya' },
  team: { zh: '东吴大学 vs 马来亚大学', en: 'Soochow University vs University of Malaya' },
  duration: '56:58',
  format: 'full',
  excerpt: false,
  affirmative: { zh: '正方 · 东吴大学 · 道可道', en: 'Affirmative · Soochow University · the Dao can be expressed' },
  negative: { zh: '反方 · 马来亚大学 · 道不可道', en: 'Negative · University of Malaya · the Dao cannot be expressed' },
  formatLabel: { zh: '2019 新国辩 · 4v4 完整全场', en: '2019 New Guobian · full 4v4 debate' },
  sourceNote: {
    zh: '据 2019 国际华语辩论邀请赛决赛全场视频（Bilibili av483610022，1:40:43；辩论本体约 02:22–56:58）离线转写整理。已按官方名单校正辩手姓名，删去主持串场、计时提示、战术暂停、评委点评与投票环节；保留正反双方从一辩陈词到四辩结辩的完整论证顺序，对抢话、口头重复和明显识别错误作了压缩与校正。属于完整赛制整理稿，不是出版级逐字稿；引用请以原视频为准。赛果：东吴大学 9:6 马来亚大学，东吴大学夺冠，林圣伟获最佳辩手。',
    en: 'Transcribed from the full 2019 New Guobian final (Bilibili av483610022, 1:40:43; debate about 02:22–56:58). Names follow the official roster. Host talk, time signals, the tactical pause, judges’ remarks and voting were removed. The order from first constructives to fourth-speaker closings is preserved; crosstalk and repetition are compressed. This is a complete formatted transcript, not a verbatim record. Result: Soochow beat Malaya 9:6; Lin Shengwei was best debater.',
  },
  summary:
    '2019 新国辩决赛把《道德经》开篇六个字拆成三个战场：什么是“道”、什么算“可”、第二个“道”是否只指语言。正方东吴大学把道放回道理、知识、价值观与实践，主张只要任一方式可传达就算“可道”，并追问有道者在这个表达时代为何不能不道；反方马来亚大学坚持道是宇宙与人生的终极奥义，语言只是集体共识的产物，无法完整传递个体超验感受，因而“道不可道”。自由辩论围绕文本解释、双重标准、开车与数学题展开，最后落在知识人该沉默还是该冒险表达。东吴大学 9:6 获胜，林圣伟获最佳辩手。',
  summaryEn:
    'The 2019 final turns six words of the Daodejing into three battles: what “Dao” is, what counts as “can be expressed,” and whether the second “Dao” means language alone. Soochow University puts Dao into reason, knowledge, values and practice: any means of transmission counts, and those who hold the Dao cannot stay silent in an age of expression. The University of Malaya insists Dao is the ultimate meaning of the cosmos and human life; language is collective convention and cannot carry individual transcendent experience. Free debate ranges over textual authority, double standards and mathematics, ending on whether intellectuals should speak. Soochow won 9:6; Lin Shengwei was best debater.',
  tags: ['新国辩', '东吴大学', '马来亚大学', '林圣伟', '2019', '完整全场'],
  videoUrl: 'https://www.bilibili.com/video/av483610022/',
  videoLabel: 'Bilibili · 2019 新国辩决赛全场（字幕版）',
  stages: [
    stage(
      'opening-aff',
      'opening',
      '正方立论',
      'Affirmative opening',
      '正方一辩陈词',
      'Affirmative first speaker: constructive',
      '3:20',
      [
        turn(
          'aff',
          `谢谢主席，各位好。很高兴能够登上决赛的殿堂，来跟对方一起谈辩论之道。

先清一下定义。“道可道”的第一个“道”字，指道理、知识、观点、价值观，都算是道；第二个“道”字，是“道能不能被表达、被理解或被体会”。什么是“可”？“可”就是可以、可能；“不可”就是不可能。就像数学题，若要证明题目不可解，就要证明没有一种方式可以解；相反的，只要有任何一种方式可解，那么这道题就可解。

第一，从老子文本解读，道其实可道。老子第九章说“功成身退，天之道”，你如果建立功业，要懂得急流勇退，这才符合天道。第七十七章又说“天之道，损有余而补不足”：我们能力强的人应该帮助能力弱的人，有钱人应该帮助穷人，而不是“损不足以奉有余”，富人剥削穷人、劫贫济富。第七十九章说“天道无亲，常与善人”；第四十一章说“上士闻道，勤而行之；中士闻道，若存若亡；下士闻道，大笑之”。例子还有很多，但结论只有一个：老子自己就常常解释道，道当然可道。

第二，在发展趋势上，道变得越来越可道。就算对方刁难我方，说我们有很多东西道不出来，那也不重要，因为这只代表我们能力不足、我们不可道，而不是道真的不可道。就像哲理辩，我们没能力打，但还有高人可以打。纵观人类历史，我们发现了越来越多的道，解释了越来越多的道：经济学有博弈论、行为经济学，加上脑科学，解释了人越来越多的行为，也解释了人越来越多的心理奥妙。一百年前心理学成为正式学科，过去不可道的事情，现在也变得可道。而这一切进步，其实正是人们相信“道可道”、知识和观点可以传达，才有这样丰硕的成果。如果相信道不可道，那么教育、知识传承、文化交流就完全消失了。

第三，在当今社会的时空背景下，更应该提倡道可道。有道之人要有责任感，要相信道是不可不道的。现在是一个表达的时代，科技进步、网络发达，任何人都有发表的机会和平台。如果有道之士都觉得“道不可道，我没办法表达，那我干脆就不表达”，那有三个对不起：第一，对不起时代给你的大好机会；第二，对不起你的道——你的道是前人呕心沥血的结果，如果断在你的手上，就辜负了道，你得之于人者太多，出之于己者太少，所以更应该努力传道；第三，对不起大家，对不起想学习道的人。如果有道、有知识的人都不讲，就成了道的垄断、知识的垄断，那想学到的人又跟谁学呢？而且现在网络时代，说好听点是“百家争道”，说难听点就是“群魔乱道”，无道之人为了自己的利益都在胡说八道。我们有道之士更应该努力布道，才能够拨乱反正；否则邪魔歪道就大行其道。所以，道不可不道。谢谢大家。`,
          `Thank you, Chair. Hello, everyone. It is a privilege to stand in this final and discuss with the other side the Dao of debate itself.

Let me clear up the definitions. The first “Dao” in “the Dao can be expressed” means reason, knowledge, viewpoints and values — all count as Dao. The second “Dao” asks whether the Dao can be expressed, understood or experienced. What does “can” mean? “Can” means possible; “cannot” means impossible. Take a mathematics problem: to prove it unsolvable, you must prove that no method can solve it. Conversely, if any one method can solve it, the problem is solvable.

First, read Laozi’s text: the Dao can be expressed. Chapter 9 says, “To retire when the work is done — that is the Dao of Heaven.” If you establish merit, you must know when to withdraw; that accords with the Dao of Heaven. Chapter 77 says, “The Dao of Heaven reduces the excessive and supplements the deficient”: the capable should help the weak, the rich should help the poor, rather than “taking from the deficient to serve the excessive,” the rich exploiting the poor and robbing the poor to feed the rich. Chapter 79 says, “The Dao of Heaven has no favourites; it is always with the good.” Chapter 41 says, “The superior person hears the Dao and diligently practises it; the average person hears it and half-believes it; the inferior person hears it and laughs.” There are many more examples, but only one conclusion: Laozi himself constantly explained the Dao. Of course it can be expressed.

Second, in the direction of history, the Dao is becoming more and more expressible. Even if the other side presses us that there are things we cannot express, that does not matter: it only means we lack the ability, that we cannot express it — not that the Dao itself cannot be expressed. It is like philosophical debate: we may not be capable of it, but there are still masters who can. Across human history we have discovered more and more Dao and explained more and more of it: economics has game theory and behavioural economics; with brain science, we explain more and more human behaviour and more and more of the mind’s mysteries. A hundred years ago psychology became a formal discipline; what was once inexpressible has become expressible. All this progress rests on people believing that the Dao can be expressed, that knowledge and viewpoints can be transmitted. If we believed the Dao cannot be expressed, education, knowledge transmission and cultural exchange would vanish.

Third, in the circumstances of our age, we should advocate that the Dao can be expressed. Those who hold the Dao have a responsibility; they must believe the Dao cannot not be expressed. This is an age of expression: technology advances, the internet spreads, everyone has a platform. If those who hold the Dao all say, “The Dao cannot be expressed, I have no way to speak, so I will not speak,” then there are three failures. First, you fail the great opportunity the age gives you. Second, you fail your Dao: it is the result of predecessors’ heart’s blood; if it breaks in your hands, you betray the Dao. You have received too much from others and given too little of yourself, so you should work harder to transmit it. Third, you fail everyone, fail those who want to learn. If those with the Dao and knowledge do not speak, the Dao becomes a monopoly, knowledge becomes a monopoly; where can learners go? And in the internet age, at best there are a hundred schools contending, at worst demons running wild: people without the Dao speak nonsense for their own interest. Those who hold the Dao should work harder to spread it and set things right; otherwise heresy will prevail. So the Dao cannot not be expressed. Thank you.`,
        ),
      ],
    ),
    stage(
      'opening-neg',
      'opening',
      '反方立论',
      'Negative opening',
      '反方一辩陈词',
      'Negative first speaker: constructive',
      '3:45',
      [
        turn(
          'neg',
          `谢谢主席，各位好。道不可道。

首先，什么是“可”？我说“我可以举起八十斤的哑铃”，是只要我用自己的力量把哑铃扛起来，这句话就成立。可我们会说“我可以从纽约开车到珠海”吗？大家会笑话我：难道我来珠海完全不开车吗？并不是。只是单靠开车本身，不可能把我带来这里。于是“我可以开车来珠海”这句话逻辑不成立。换言之，在合理语境下，辩题中的“可”是充分条件的意思。今天辩题问的是：人能不能单单凭借语言，就可以传达到让其他人悟道？

“道不可道”前后两个“道”意义截然不同。第一个“道”，如对方所言，不是“胡说八道”那种低门槛的道；它必须要有门槛，因此我方认为它是关于宇宙规律、人生意义的终极奥义，是本质的本质。不同文明有不同面貌：有儒家的道、道家的道、印度教的梵、佛教的禅、基督教的上帝，甚至早已灭亡的玛雅终极信仰。面对真正值得追寻、值得信奉的道，要真正体悟，必须有两个元素：第一是认知，即通过逻辑分析得出道的规律；第二是感知，即体会到规律背后道的作用。唯有认知与感知完整结合，才是悟道。

第二个“道”，是人类各个文明中最主要的沟通媒介，也就是语言。语言并非天然存在，而是人类社会集体共识下的产物。语言的出现必定有先有经验：比如爱斯基摩人长期活在冰天雪地，语言中有多达几十种对雪的形容；中文对烹饪方式有各种细致的命名，是中华民族“民以食为天”的经验生成的。这些人类经验要化成可表示的语言，离不开一个前提：我们要有集体的经验，才有共同的符号去表述它。这种集体经验，往往是客观定义的物质世界。

然而人的感知有非常多的面向，在个体与个体之间存在着巨大差异的感受，因此无法被表达。当每个人的感受都有微妙差异，我们会卡在一个奇怪的表达真空状态：既没有既定的语言去表达它，也无法凝聚新的集体共识去创造语言来表述。所以，纵然我们可以表达量化的温度，也存在着我们无法表达的体感温度。这是语言界定不了、也进入不了的感知范围。

各位，悟道者是世界上凤毛麟角的存在。老子、庄子、达摩祖师，都是极其罕见、具有独有超验经验感受状态的人。哪怕是《道德经》《金刚经》乃至其他经典，充其量也只能形容悟道后的特征，却无法表达究竟什么是道。因为倘若我们使用大众创造的语言来描述个体超验的经验，那只是一种牵强附会；表达中会妥协、会流失、会失真，说出来的再也不是同一种感觉。更甚的是，若后人不断以大众语言去诠释道，只会让语言呈现出一种向外扩张性：用注释去注释，注释的结果需要更多注释去注释，只会因为这类语言不是逻辑语言而变得一滩浑水。用维特根斯坦的话说，这叫“哲学的混乱”。而如果悟道者要创造出更精细的语言来描述那种感觉，则会与大众断开连接；毕竟这种语言没有形成集体共识，不能引起任何触动、产生共鸣，无法传道。

那到底要怎么样悟道呢？我们能做的是提供各种方便法门，例如修道、受戒、打坐，让你自己从行为当中去体会，而不是用言语去表达。谢谢。`,
          `Thank you, Chair. Hello, everyone. The Dao cannot be expressed.

First, what does “can” mean? If I say, “I can lift an eighty-jin dumbbell,” it is true if I use my own strength to lift it. But would we say, “I can drive from New York to Zhuhai”? People would laugh: do I not drive at all on the way? Of course I drive. But driving alone cannot get me here. So “I can drive to Zhuhai” is not logically valid. In other words, in a reasonable context, “can” in this motion means a sufficient condition. The motion asks: can a person, by language alone, sufficiently bring another person to awaken to the Dao?

The two “Dao” in “the Dao cannot be expressed” mean completely different things. The first Dao, as the other side says, is not the low-threshold “Dao” of nonsense; it must have a threshold. So we take it to be the ultimate meaning of the laws of the universe and of human life, the essence of essences. Different civilizations have different faces: the Confucian Dao, the Daoist Dao, the Hindu Brahman, the Buddhist Chan, the Christian God, even the ultimate faith of the vanished Maya. To truly awaken to the Dao that is worth seeking and believing, two elements are necessary. The first is cognition: through logical analysis, one arrives at the pattern of the Dao. The second is perception: one experiences the work of the Dao behind that pattern. Only when cognition and perception are fully combined is there awakening.

The second Dao is the primary medium of communication in every human civilization: language. Language is not natural; it is a product of collective human convention. Language always arises from prior experience. The Inuit, living for generations in ice and snow, have dozens of words for snow. Chinese has fine distinctions for cooking methods, generated by the experience of “food is heaven.” For human experience to become representable language, there must be a precondition: a collective experience, a shared symbol to express it. That collective experience is often the objectively defined material world.

But human perception has many dimensions, and between individuals there are enormous differences in feeling. These cannot be expressed. When everyone’s feeling differs subtly, we are stuck in a strange vacuum of expression: we have no ready language for it, and we cannot form a new collective consensus to create language for it. So even if we can express a quantified temperature, there remains a felt temperature we cannot express. That is a range of perception that language can neither define nor enter.

Ladies and gentlemen, those who awaken to the Dao are exceedingly rare. Laozi, Zhuangzi, Bodhidharma — they are rare human beings with unique transcendent experience. Even the Daodejing, the Diamond Sutra and other classics can at most describe the features of one who has awakened; they cannot express what the Dao itself is. If we use language created by the masses to describe individual transcendent experience, it is mere forced analogy: expression compromises, loses, distorts; what comes out is no longer the same feeling. Worse, if later generations keep interpreting the Dao in public language, language expands outward: commentary upon commentary, and the commentaries require more commentaries. Because such language is not logical language, it becomes a muddy pool. In Wittgenstein’s phrase, this is “the confusion of philosophy.” And if the awakened person creates a finer language to describe that feeling, he disconnects from the masses; that language has no collective consensus, can trigger no resonance, and cannot transmit the Dao.

Then how does one awaken? What we can do is offer various skilful means — monastic practice, precepts, meditation — so that you experience it through action, not through speech. Thank you.`,
        ),
      ],
    ),
    stage(
      'cross-one',
      'cross',
      '质询一',
      'Cross-examination I',
      '反方四辩质询正方一辩 · 正方四辩质询反方一辩',
      'Negative fourth questions affirmative first; affirmative fourth questions negative first',
      '10:00',
      [
        turn('neg', '张同学你好。“道可道，非常道”，第二句是什么？', 'Hello. “The Dao that can be spoken is not the eternal Dao.” What is the second line?'),
        turn('aff', '“名可名，非常名。”', '“The name that can be named is not the eternal name.”'),
        turn('neg', '它讲的是什么？如果可以被一个名字用来形容，就不能被语言界定，对吧？所以第二个道应该讨论的是“根据权威不能够用语言来表达”。', 'What does it say? If something can be named, it cannot be defined by language, right? So the second Dao should be about “what cannot, on authority, be expressed in language.”'),
        turn('aff', '我方认为第二句是用来补充第一句的；但我方的第一个论点和第二个论点，并不是直接用来补充这个前提的。', 'We think the second line supplements the first; but our first and second arguments are not directly supplementing that premise.'),
        turn('neg', '不要纠缠。第二件事：请问你，道是什么？', 'Let us not get stuck. Second: what is Dao?'),
        turn('aff', '道可以是各种各样的东西，像是我们的价值观、道理、知识，或者各式各样的东西，我方觉得都可以叫做道。', 'Dao can be many things: our values, reasons, knowledge, various things. We think all can be called Dao.'),
        turn('neg', '好，我们达成共识：你方后面讲的不是老子的道。那我往下问：为什么我们要讨论不是老子讲的道？', 'Good, we agree: what you discuss later is not Laozi’s Dao. Then why should we discuss what is not Laozi’s Dao?'),
        turn('aff', '因为今天这个辩题既然有社会意义，我们当然要看今天应该鼓励人怎么做。', 'Because the motion has social meaning; we should ask what people should be encouraged to do today.'),
        turn('neg', '所以你是用“意义”来阐释我们应该这么讨论，对不对？除了意义之外，还有没有别的说法，告诉我们为什么其他的道必须谈？', 'So you use “meaning” to explain why we should discuss it that way. Apart from meaning, is there any other reason why other Dao must be discussed?'),
        turn('aff', '孔子也讲道，孟子也讲道，大家都讲道。为什么只能讨论老子的道？老子这个很棒，但我们要讨论的是跟孔子、孟子、老子同一种级别的道。', 'Confucius spoke of Dao, Mencius spoke of Dao, everyone spoke of Dao. Why only Laozi’s? Laozi is excellent, but we should discuss the Dao on the same level as Confucius, Mencius and Laozi.'),
        turn('neg', '最后一件：你刚刚是不是讲，你方四位没有能力诠释，但其他人有能力诠释？', 'One last thing: did you say your four speakers may lack the ability to interpret, but others have it?'),
        turn('aff', '有些东西你问我，我可能答不出来，但不代表道不可道，可能是别人可以。', 'There are things you ask me that I cannot answer, but that does not mean the Dao cannot be expressed; someone else might.'),
        turn('neg', '所以你要找出那个能够讲的人，对不对？是谁？', 'So you must find the person who can speak it. Who?'),
        turn('aff', '可能是职中学长、周帅，或者学长他们，都很厉害。', 'Perhaps the vocational school senior, Zhou Shuai, or the seniors — they are all formidable.'),
        turn('neg', '所以你有论证义务：你要找他们，是不是？我们待会再讨论。谢谢。', 'So you have a burden of proof: you must find them. We will discuss it later. Thank you.'),
        turn('aff', '第一个问题：您方说要讨论大道，请问怎么区分大道跟小道？', 'First question: you say we should discuss the great Dao. How do you distinguish the great Dao from the small Dao?'),
        turn('neg', '就是终极奥义的部分。你告诉我一个道，我怎么告诉你哪个是大道、哪个是小道？这有点强人所难。毕竟题目是“道不可道”，你要我很详细描述，没办法吧？它就是终极奥义、绝对真理、整全。', 'It is the part that is the ultimate meaning. If you tell me a Dao, how do I tell you whether it is great or small? That is rather demanding. The motion is “the Dao cannot be expressed”; you cannot ask me to describe it in detail. It is the ultimate meaning, absolute truth, the whole.'),
        turn('aff', '所以你没有一套标准，也没有办法告诉我这场比赛的“道”到底可不可道。第二，你刚刚说“道可道”的第二个道是指语言，对不对？', 'So you have no criterion, and you cannot tell me whether the “Dao” in this debate can be expressed. Second, you said the second Dao in “the Dao can be expressed” means language, correct?'),
        turn('neg', '对，没有错。', 'Yes, correct.'),
        turn('aff', '那你知道“道可道”这句话以前的意思吗？甲骨文的“道”是什么意思？', 'Do you know the earlier meaning of “the Dao can be expressed”? What does “Dao” mean in oracle-bone script?'),
        turn('neg', '道路。', 'A road.'),
        turn('aff', '那它被训诂成“语言”，是宋朝之后才把“道”当作语言。在古代，“道”指的是从一地到达一地；也就是说，任何一种传达的方式都算是道，对不对？这也包含我方的各种法门。', 'But it was only after the Song dynasty that “Dao” was glossed as language. In antiquity, “Dao” meant going from one place to another; that is, any means of transmission counts as Dao, correct? That includes our various methods.'),
        turn('neg', '有不同的注释，你用言语去表达它，必然产生更多需要描述的空间，只会形成一个倒漏斗：程序越来越多。', 'There are different commentaries. When you express it in language, you inevitably create more space for description, an inverted funnel: more and more procedure.'),
        turn('aff', '我只想确认：既然你方用一种不可证的方式来证明，你怎么告诉我道一定是语言？', 'I only want to confirm: since you prove it in an unfalsifiable way, how do you tell me Dao must be language?'),
        turn('neg', '不是不可证。你不是说我们不知道道是什么概念吗？那你怎么告诉我道一定是语言？我说的是：道必然是一种终极，能解释所有东西的大部分，不是那个道。', 'It is not unfalsifiable. Did you not say we do not know what Dao is? Then how do you tell me Dao must be language? I say Dao must be an ultimate that explains most things, not that Dao.'),
        turn('aff', '如果“道不可道”，也就是我不知道第二个“道”说出来的意思，那你怎么告诉我一定是“道不可道”？前面我们是说第一个没有办法说，第二个是用日常语句“说三道四”“说道”“写道”，都是用语言在表达。', 'If “the Dao cannot be expressed” means I do not know the meaning of the second “Dao,” how do you tell me it must be “the Dao cannot be expressed”? We said the first cannot be spoken; the second is expressed in everyday phrases like “talk nonsense,” “say,” “write” — all using language.'),
        turn('neg', '你没有回答我的问题。我已经证明了，至少从训诂学来看，老子的意思不是这样。我倒过来问你：如果真的要“道言说”，为什么他不讲“道可言”？你只能说出“他的选择”。我告诉你他为什么这样选择：因为他绝对不止语言。第二，我继续请教：如果道不可道，你可以告诉我底下的各位，要用什么方式来悟道吗？', 'You did not answer my question. I have shown, at least from philology, that Laozi does not mean that. I ask you in turn: if it really is about speaking the Dao, why did he not say “the Dao can be spoken”? You can only say “his choice.” I tell you why he chose it: because it is absolutely not only language. Second, if the Dao cannot be expressed, how do you tell everyone here what method to use to awaken?'),
        turn('aff', '我可以提供一些方便法门：你可以打坐，或者去做义工。', 'I can offer some skilful means: you can meditate, or do volunteer work.'),
        turn('neg', '你怎么告诉底下的各位，打坐可以到达？', 'How do you tell everyone here that meditation can get there?'),
        turn('aff', '我方也不敢保证，但这是其中一种感悟的方式。', 'We cannot guarantee it, but it is one way of experiencing.'),
        turn('neg', '任何一个师傅告诉弟子“你现在来打坐”，这为什么不是一种道？', 'When a master tells a disciple, “Now come and meditate,” why is that not a Dao?'),
        turn('aff', '这是一种达到道的方便法门，但并不是道本身。', 'It is a skilful means to reach the Dao, not the Dao itself.'),
        turn('neg', '先确认：至少你要有效果，终究要能说。第二部分，我用身体实践，每天打坐给弟子看，为什么不算一种表达道的方式？', 'First confirm: at least it must have an effect, and in the end it must be speakable. Second, I practise with my body, meditating before my disciples every day — why is that not a way of expressing the Dao?'),
        turn('aff', '你可以尝试去描述，你可以尝试去做，但真的不一定会让人家知道，就像爱一样。', 'You can try to describe, you can try to do, but it truly may not let others know, like love.'),
        turn('neg', '要不要尝试，是很个人的选择。那如果我知道道家，我读了道家，想跟底下分享道家的看法，我要怎么分享？在你的立场当中，就算要讲，也不能说“我讲的是道、是终极真理”，只能说“这是我体会到的一些感悟，你来听听看”。', 'Whether to try is a personal choice. If I know Daoism, have read Daoism, and want to share Daoist views with the audience, how do I share? On your position, even if I speak, I cannot say “I speak the Dao, the ultimate truth”; I can only say “these are some insights I have experienced, listen and see.”'),
        turn('neg', '为什么不是你的道呢？', 'Why is it not your Dao?'),
        turn('aff', '因为道本身是终极真理，我不敢那么狂妄自大。', 'Because the Dao itself is ultimate truth; I dare not be so arrogant.'),
        turn('neg', '人生之道可不可以有“我的人生之道”？', 'Can there be a “Dao of my life”?'),
        turn('aff', '那就涉及刚才第一个问题：我们是不是要讨论《道德经》当中那个终极奥义的道。', 'That returns to the first question: whether we discuss the ultimate Dao in the Daodejing.'),
        turn('neg', '所以还要再区分，告诉我这种道不该讨论。谢谢。', 'So you must further distinguish and tell me this kind of Dao should not be discussed. Thank you.'),
      ],
    ),
    stage(
      'second-round',
      'cross',
      '陈词二与质询二',
      'Second constructives and cross',
      '正方二辩陈词、反方三辩质询 · 反方二辩陈词、正方三辩质询',
      'Affirmative second constructive and negative third cross; negative second constructive and affirmative third cross',
      '13:30',
      [
        turn(
          'aff',
          `谢主席，各位好。先收割一个部分：在宋朝或在甲骨文的解释里，第二个“道”是怎么解释的？它是道路，承载着我们对知识的理解，会用各种表述方式来理解知识是什么。比如我们透过文字、透过语言、透过戏剧，那都是表述方式。所以我方先收割：在第二个“道”的部分，我们已经往下诠释，它是有机会用其他方式来表述的。对方第二个观点，恰恰证明我方观点：在体会的部分，能够更让你理解到这一点。

第二个部分，要苛责对方同学：他用一个很巧妙的方法说“大道我们才讨论”，可是在标准上，什么是小道、什么是大道、什么是终极真理、什么是庶民的真理？老实说，对方同学完全没有分清楚。这是第一件事。第二件事，我再退一个层次：即便你方说大道才应该被讨论，你也没有给背后的理由——为什么小道在这个时代背景里面不该被讨论？对方两个例子都没有回应。

最后，我讲一个故事，要告诉大家：就算我们不能用言语来表达，我们用言语来表达，可不能够感受到背后的意义？其实也可以。有个学长的爸爸是地质学家，在生涯晚年患癌症末期，他到荒岛去探勘。探勘完之后，他发现一个特有种的花。有一天，学长就问他爸爸：“你何时才会归来呢？”他爸爸跟他说：“花将盛开，不忍早归。”他的意思是什么？他将人生的道理都放在这八个字当中。即便不是用言语的方式，即便是透过字词模糊的方式，你也可以理解那幽微的意境。这是第一个观念。

第二个观念，我方在说“道可道”，其实要说的事情是：即便我们这四位辩手才疏学浅，我们不能跟对方同学说“那个终极真理要怎么到”，但我方也透过书籍的方式、透过老子、透过训诂学的方式，去翻书，尽量去查找这些资料，透过一种表述方式，希望能够让对方理解这个道。其实也有机会可道。只要能够找到一种表述方式让道可以道，然后就证明成功。

最后，我们刚谈时代意义。时代意义来自什么？来自现代社会当中有很多人想要讲出很多的道。可是知识的传承来自什么？韩愈说“师者，传道授业解惑也”。你真正要让人家理解，教育的本质就是透过将知识放到下一代的眼中，让他在你的那个种子有机会能够萌芽。可是如果按对方同学的态度，如果道真的不可道，老实说，知识的本质就在此消解，我们就不将知识束之高阁，现在的科技、现在的文明进步也将不复存在。对方认为这样的知识是不好的。谢谢。`,
          `Thank you, Chair. Hello, everyone. Let me first collect one point: in the Song gloss or the oracle-bone interpretation, how is the second “Dao” explained? It is a road, carrying our understanding of knowledge; knowledge is understood through various forms of expression — writing, language, drama. All are forms of expression. So we collect: on the second “Dao,” we have already shown that it can be expressed in other ways. The other side’s second argument actually proves ours: in the part about experience, it can make you understand this even better.

Second, I must press the other side. You use a clever move: “only the great Dao should be discussed.” But by what standard? What is a small Dao, what is the great Dao, what is ultimate truth, what is the truth of ordinary people? Frankly, you have not distinguished them at all. That is the first thing. Second, I retreat one level: even if only the great Dao should be discussed, you have given no reason why the small Dao should not be discussed in this era. You have answered neither of our two examples.

Finally, let me tell a story to show that even if we cannot express something in speech, when we do use speech, can we still feel the meaning behind it? Yes. A senior’s father was a geologist. In his late years, with terminal cancer, he went to a deserted island to survey. After the survey, he found a unique species of flower. One day the senior asked his father, “When will you return?” His father said, “The flower is about to bloom; I cannot bear to return early.” What does he mean? He puts the philosophy of life into those eight characters. Even if it is not speech, even if it is blurred wording, you can understand that subtle mood. That is the first idea.

The second idea: when we say “the Dao can be expressed,” what we really mean is that even though we four debaters are shallow, and cannot tell the other side “how to reach the ultimate truth,” we have read books, Laozi, philology, we have searched the materials, and through a form of expression we hope to let the other side understand this Dao. There is still a chance it can be expressed. As long as one form of expression can make the Dao expressible, we have succeeded.

Finally, the meaning for our age. Where does it come from? From the fact that many people in modern society want to speak many Dao. But where does knowledge transmission come from? Han Yu said, “A teacher transmits the Dao, imparts knowledge, resolves doubts.” To make people truly understand, the essence of education is to put knowledge into the next generation’s eyes, so that the seed has a chance to sprout. But on your attitude, if the Dao truly cannot be expressed, frankly the essence of knowledge dissolves; we would lock knowledge in a high tower, and present technology and civilization would not exist. You think such knowledge is bad. Thank you.`,
        ),
        turn('neg', '你好。我说“车可以载我来到这一边”，是不是说车成了唯一一个使我来到这边成为可能的工具？', 'Hello. When I say “a car can carry me here,” do I mean the car is the only tool that makes my coming here possible?'),
        turn('aff', '如果你要分析这个语句，是没有问题的。所以我方说，语言可能有某些作用，但我方说的是不够，还要其他的东西，那个东西叫感悟，语言做不到。我方并没有否认我们有时候需要表述，这是第一点。', 'If you analyse the sentence that way, fine. So we say language may have some role, but it is not enough; there must be something else, and that something is experience. Language cannot do it. We do not deny that we sometimes need expression; that is the first point.'),
        turn('neg', '我可以回答吗？没关系。我要确认：很多词有诠释空间，比如“马路”“道路”，过去甲骨文到宋以前叫道路。道路可以说话吗？', 'May I answer? It is fine. I want to confirm: many words have interpretive space, like “road,” “way.” From oracle bones to before the Song, it was called road. Can a road speak?'),
        turn('aff', '可以这样理解。它的意思是从一地到另一地，知识的传递方式有很多。', 'You can understand it that way. It means from one place to another; there are many ways of transmitting knowledge.'),
        turn('neg', '我明白，有很多种诠释。但今天我们打比赛，应该选一个比较有意义的，对不对？我方选的就是这个诠释，你方选的是另外一个。没有问题，我们都有门槛。', 'I understand, there are many interpretations. But in this debate we should choose a more meaningful one, correct? We choose this interpretation, you choose another. Fine; both have thresholds.'),
        turn('aff', '没有问题。', 'Fine.'),
        turn('neg', '那我问你：你方第二个点，我清楚听到，你方想要反夺一些人的胡说八道，对不对？', 'Then I ask: in your second point, I clearly heard that you want to push back against some people’s nonsense, correct?'),
        turn('aff', '对。', 'Yes.'),
        turn('neg', '所以你预设了：其实不是每一个人总结的道都是对的，对不对？', 'So you presuppose that not everyone’s summarized Dao is correct, correct?'),
        turn('aff', '可以承认。所以我方才说，要尽量把你心中认为的正道说出来，在言论市场才有机会被讨论。', 'We admit it. So we say: try to speak the right Dao in your heart; only then can it be discussed in the market of ideas.'),
        turn('neg', '好。你方也挺相信老子的，他是有门槛的道。那我请问：老子在形容这个道的时候，他讲的是终极真理，还是一些庶民、小民的小道？', 'Good. You also believe in Laozi, and his Dao has a threshold. I ask: when Laozi describes this Dao, does he mean ultimate truth, or some ordinary, small Dao?'),
        turn('aff', '我方觉得都有。老子在文本解释里，像我方一篇稿左边举的那些例子，他会举到一些社会福利相关的例子。', 'We think both. In the textual interpretation, as in the examples on the left of our first speech, he gives examples related to social welfare.'),
        turn('neg', '没有关系，我们有分歧。再往下：你告诉我，老子《道德经》当中有讲道是什么，你可以举第七章跟第九章做对比吗？', 'That is fine; we disagree. Further: tell me, what does Laozi’s Daodejing say Dao is? Can you compare Chapter 7 and Chapter 9?'),
        turn('aff', '第九章说“功成身退，天之道”，如果建立功业，要懂得急流勇退。', 'Chapter 9 says, “To retire when the work is done — that is the Dao of Heaven.” If you establish merit, know when to withdraw.'),
        turn('neg', '老实说，很多人对老子的注释有很多，每个人要靠注释，所以每个人对这个词的想象又不一样。那你怎么确定是老子讲的那个道？', 'Frankly, there are many commentaries on Laozi; everyone relies on commentaries, so everyone imagines the word differently. How do you know it is Laozi’s Dao?'),
        turn('aff', '我在说的事情是：即便不是老子讲的道，也要被讨论。这是我方第二个论点。', 'What I am saying is: even if it is not Laozi’s Dao, it must be discussed. That is our second argument.'),
        turn('neg', '你再讲讲第九章。', 'Talk about Chapter 9 again.'),
        turn('aff', '第九章讲“功成身退”；第七十七章说“天之道，损有余而补不足”，能力强的人应该帮助弱的人。', 'Chapter 9 says “retire when the work is done”; Chapter 77 says, “The Dao of Heaven reduces the excessive and supplements the deficient”: the capable should help the weak.'),
        turn('neg', '只可以有一种注释吗？你不是说有很多种注释？那哪一个是对？如果有冲突，选哪一个？', 'Can there be only one commentary? Did you not say there are many? Which is correct? If they conflict, which do you choose?'),
        turn('aff', '老实说，我真的没有在这个部分说“哪一个道才是真的道”。所以我方觉得都一定要纳入讨论。', 'Frankly, I never said in this part which Dao is the true Dao. So we think all must be included in discussion.'),
        turn('neg', '所以我方讲的是：语言反而引起更大的混淆，有可能引起更大的误读。这是我方要表达的事情。', 'So we say: language instead creates greater confusion and may cause greater misreading. That is what we want to express.'),
        turn('aff', '我觉得我就在问你：你说根据发展趋势，我们总有一天可以到达那个真地。那我想请问，博尔特现在可以跑进九秒、八秒，你敢不敢说因为一直跑越快，有没有可能跑进三秒？你方要负这样的举证义务。', 'I am asking you: you say that by the trend of development, one day we can reach the true place. Usain Bolt can run under nine seconds, under eight; dare you say that because he keeps running faster, he might run under three seconds? You bear that burden of proof.'),
        turn('neg', '不一定要说一直进就没有边界。你方要告诉我边界在哪里，在所有可以讲到终极真理的那个部分。这是我方要表达的。谢谢。', 'It does not follow that endless progress has no boundary. You must tell me where the boundary is, in the part where one can speak ultimate truth. That is what we want to express. Thank you.'),
        turn(
          'neg',
          `谢谢主席。相信今天最核心的分歧，是：我们讨论的第一个“道”，到底是大道还是小道？面对小道的部分，我很抱歉地跟大家说一句：我方能力真的有限。小道真的是可以通过语言表达的，我方也没有能力论证“小道就不能够用语言表达”，你明白吗？一加一等于二，确实语言可以表述。

但我方也觉得很幸运：对方说他愿意讨论大道的部分。我们唯一比较疑惑的是：小道和大道的分别在哪里？我们这里明确告诉大家：不管是道家的道、佛家的道、儒家的道，都有一个共同共性——它尝试找到人生终极意义的解答。像对方说的，道一开始的意象就是道路；道路通往哪里？人生的终极意义。好，你方也愿意谈，我方也相信这该是这个辩题比较要谈的面貌：这种通往终极意义的道路，可不可道？

对方第二种论证方式有点积极：他说，哪怕对方没办法论证能到，他相信世上必有能人可以到。这个论证方法很危险。为什么？他说“万一直中学长可以论证到”“万一悬疑学长可以到”，但万一他们不能呢？可能性不能认证。

回到为什么我方说人生的终极意义没办法用语言表述。因为任何要探讨人生奥义的议题，必然有一个核心问题要解答：人是什么？而人这个个体，我们告诉你，必然有理性与感性双重的构成。任何可以解决人的疑惑、可以指导人生意义方向的解答，必然要覆盖人的感知、情绪、感性。这是我方今天想重点跟大家探讨的：感性、情绪和感知，是不是可以被语言传递？

这么说可能比较模糊，我们给个例子：爱。我们说爱是什么？张爱玲说，爱是愿意为一个人摆正她的道理而颠倒一个世界，这是她的一种诠释。郭美美说，爱就是我爱你爱着你，就像老鼠爱大米。这两种是截然不同的爱情观。为什么会有这样的阐释？因为任何牵涉到人的感知的探讨，人就会有不一样的地方、有不同的地方。

所以你说“道”有没有一个统一的标准？我们看老子，他说“无，极，无上，虚无，自然”；到了庄子，他的眼界是“万物其一”；孔子，他的诠释“道是一种气”。为什么人生的终极奥义会产生这种不同的认知？因为但凡涉及感知，就会牵涉到人个体不同的经验和不同的先天认知，人会有自己的滤镜。也因此，他看这种人生奥义，就可以产生不同的诠释。也因此，我们没办法用语言把我心中的道、或我认知的道传递给你。你看不到这一点。

最后，圣人要怎么传递他的道呢？我方说了，他需要告诉你，或者他可以让你做的，只是去实践。为什么要实践？因为只有通过实践，他才可以让你从心中开始产生相应的一些经验和情绪。当你有了共同的情绪，我们才开始真正可以沟通。谢谢。`,
          `Thank you, Chair. I believe the core disagreement today is this: the first “Dao” we discuss — is it the great Dao or the small Dao? On the small Dao, I am sorry to tell everyone: our ability is truly limited. The small Dao can indeed be expressed in language; we have no ability to argue that the small Dao cannot be expressed in language, you understand? One plus one equals two; language can certainly express that.

But we are fortunate: the other side says it is willing to discuss the great Dao. Our only confusion is: where is the distinction between great and small Dao? We tell everyone clearly: whether it is the Daoist Dao, the Buddhist Dao, or the Confucian Dao, they share one common feature — they try to find an answer to the ultimate meaning of life. As the other side said, the original image of Dao is a road. Where does the road lead? The ultimate meaning of life. Good, you are willing to discuss it, and we believe this is the face the motion should have: can this road to ultimate meaning be expressed?

Your second argument is a bit optimistic: even if you cannot prove that one can arrive, you believe there must be someone in the world who can. That method is dangerous. Why? You say “perhaps the vocational school senior can prove it,” “perhaps the suspense senior can arrive” — but what if they cannot? Possibility cannot be verified.

Back to why we say the ultimate meaning of life cannot be expressed in language. Because any topic that explores the ultimate meaning of life must answer one core question: what is a human being? And the individual human being, we tell you, is necessarily composed of both reason and feeling. Any answer that can resolve human doubt and guide the direction of life must cover human perception, emotion and feeling. That is what we want to focus on today: can feeling, emotion and perception be transmitted by language?

This may sound vague, so let us give an example: love. What is love? Zhang Ailing says love is being willing to overturn a world for one person’s sake — that is her interpretation. Guo Meimei says love is “I love you, loving you, like a mouse loves rice.” These are two entirely different views of love. Why such different interpretations? Because any discussion touching human perception will have differences, will have individual variation.

So does “Dao” have a unified standard? Look at Laozi: he says “non-being, the ultimate, the supremely虚无, nature.” Zhuangzi’s vision is “the ten thousand things are one.” Confucius interprets “Dao as qi.” Why do these different cognitions of the ultimate meaning arise? Because wherever perception is involved, it involves each individual’s different experience and innate cognition; people have their own filters. Therefore, looking at this ultimate meaning, they produce different interpretations. Therefore, we cannot use language to transmit the Dao in my heart, or the Dao I know, to you. You cannot see this point.

Finally, how does the sage transmit his Dao? We said: what he can tell you, or what he can let you do, is only practice. Why practice? Because only through practice can he make you begin to produce corresponding experience and emotion in your heart. When you have a common emotion, we can begin to truly communicate. Thank you.`,
        ),
        turn('aff', '先确认：您方今天的判准很简单，第一个道是大道，第二个道是言说，对不对？所以如果第一个道不是大道，第二个道不是言说，任一成立，我方得证，对不对？', 'First confirm: your criterion today is simple — the first Dao is the great Dao, the second Dao is speech, correct? So if the first Dao is not the great Dao, or the second Dao is not speech, either one holding means we win, correct?'),
        turn('neg', '第一，我们通过权威；第二，我们坦白说，认为辩题的意义比较能够被讨论。我翻了很久《道德经》，里面没有写到“终极奥义”。', 'First, through authority; second, frankly, we think the meaning of the motion is more discussable. I searched the Daodejing for a long time; it does not write “ultimate meaning.”'),
        turn('aff', '老子怎么诠释道？他说“道就是一种让你最后可以达到逍遥、达到无为”的状态。我看到的是他写“功成身退，天之道”。为什么这不能是一个“我为人”或“我作为一个工程师”的做法？', 'How does Laozi interpret Dao? He says Dao is what finally lets you reach freedom and non-action. I see him write, “Retire when the work is done — the Dao of Heaven.” Why can this not be a way of “serving others” or “being an engineer”?'),
        turn('neg', '老子一开始就说了“道可道，非常道”。所以怎么尝试去理解他、感受他？你得读完通篇，所有老子的“唯”去感受。', 'Laozi says at the start, “The Dao that can be spoken is not the eternal Dao.” So how do you try to understand and feel him? You must read the whole text, all of Laozi’s “only,” to feel it.'),
        turn('aff', '您唯一的攻击是“道可道，非常道”。老子自己就讲了至少四种以上道的实行方式，为什么这不是一种可道呢？', 'Your only attack is “the Dao that can be spoken is not the eternal Dao.” Laozi himself gives at least four ways of practising the Dao. Why is that not a kind of expressibility?'),
        turn('neg', '因为那不是一种通过言语的传递。实行方式放到同一个人身上、不同的人身上，都不一定会产生同样的效果。', 'Because it is not a transmission through speech. Put the practice in the same person or different people; it will not necessarily produce the same effect.'),
        turn('aff', '但这就不是一种“说”？像我们刚刚说的，文本上面至少有四种以上谈到道：天之道是“损有余而补不足”，“天道无亲，常与善人”。我们说天道是部分的道，这个部分是不是也是一种严肃的、用字词的方式让我们知道？', 'But is that not a kind of “saying”? As we just said, the text has at least four ways of talking about Dao: the Dao of Heaven “reduces the excessive and supplements the deficient”; “the Dao of Heaven has no favourites, always with the good.” We say the Dao of Heaven is a partial Dao; is this partial Dao not also a serious way of letting us know through words?'),
        turn('neg', '但我们说，这种奥义没办法只通过言语传递，很重要的部分还要构建于听者内心的感知和情绪。', 'But we say this ultimate meaning cannot be transmitted through speech alone; an important part must be built on the listener’s inner perception and emotion.'),
        turn('aff', '老子后面也讲了很多小道的部分，为什么不能谈？', 'Laozi also talks about many small Dao later. Why can they not be discussed?'),
        turn('neg', '第一，小道确实可以被言语传递，我方可以大方承认这一点。我们真的没办法论证“简单的人应该中庸、应该中道”不能被表述；但什么时候我可以达到逍遥无为这种终极状态，这就是言语不能表达的。', 'First, the small Dao can indeed be transmitted by speech; we freely admit it. We truly cannot argue that “the simple person should follow the mean” cannot be expressed. But when I can reach the ultimate state of freedom and non-action — that is what speech cannot express.'),
        turn('aff', '您说只讨论大道，可是您的引证是说老子只讨论大道；但老子也讨论小道，您方这时候就说“这部分不谈”。后面的部分，您说第二个道只有言说，对不对？可第二个道，我认为探讨的是言语的作用；在那个时代，“道”这个字还没有“言说”的意思。您方怎么诠释？', 'You say only the great Dao, but your evidence is that Laozi only discusses the great Dao; yet Laozi also discusses small Dao, and you say “we do not discuss that part.” On the second Dao, you say it is only speech. But I think the second Dao explores the role of speech; in that era, the character “Dao” did not yet mean “speech.” How do you interpret it?'),
        turn('neg', '“道不可道”的那个“道”，就是在告诉你：任何尝试用言语去界定大道，必然就“非常道”了。第二个“道”有言语的意思，是直到宋代才有这样的使用；在这之前，它只是“抵达”的意思。你得论证《道德经》本身的表述。', 'The “Dao” in “the Dao cannot be expressed” tells you: any attempt to define the great Dao in speech necessarily becomes “not the eternal Dao.” The second “Dao” has the meaning of speech only from the Song dynasty; before that it meant “to arrive.” You must argue from the Daodejing’s own expression.'),
        turn('aff', '“道可道，非常道”，然后“名可名，非常名”，第二个“道”确实就是一种言语。', '“The Dao that can be spoken is not the eternal Dao,” then “the name that can be named is not the eternal name.” The second “Dao” is indeed a kind of speech.'),
        turn('neg', '你看别人的诠释：第一部分确实是注解；第二部分，我们是用第二句“名可名”来证明，那是一种言语界限的概念。', 'Look at others’ interpretations: the first part is indeed commentary; the second part, we use the second line “the name that can be named” to prove it is a concept of linguistic boundary.'),
        turn('aff', '我相信“道可道”第二个道也是言语传递的概念。谢谢。', 'I believe the second Dao in “the Dao can be expressed” is also the concept of transmission through speech. Thank you.'),
      ],
    ),
    stage(
      'midpoint',
      'closing',
      '质询小结',
      'Cross summaries',
      '反方三辩小结 · 正方三辩小结',
      'Negative third and affirmative third summaries',
      '5:00',
      [
        turn(
          'neg',
          `谢谢主席，大家好。“道可道”的意思是什么？“道”是可以有自己的道，而后面的“道”是表达。换而言之，我可以说话，我可以表达，我可以实践我心中的想法，就是“道可道”。这地方没有企图想要为辩题定调。

但我们今天辩题正在讨论这件事情吗？对方也很相信老子，对方也把老子的那个道讲成是有一定门槛的。在《道德经》当中，只是对方有分小道跟大道。可是我们要理解一件事情：我知道一件事，跟我悟道一件事，是同一回事吗？

《老子》里头确实讲了很多，比如“损有余而补不足”“不敢为天下先”“不争”。但老子真正认为，他所谓的这些形式，是在描述什么？是你但凡进到老子所谓那个道之后，你的状态是什么。可我们今天讨论的就是：单纯用语言这件事情，能不能够叙述出“我说了你就可以自然而然、道法自然、不争、心中不卑不喜不争”？可以吗？这才是我们要讨论的部分。这是老子真正要讲的。所以对方顶多是说“认知道”，但没有说他真正“悟道”。

第二点，对方讲一个训诂学的部分，告诉我们“宋”的时候有“言”的概念。可是你要知道，所有的语言学，它本质上是什么？它是界定过去人怎么运用的事情，它不是独创的。不是到宋朝的时候才有“言”的概念，它只是归纳起来。所以对方哪怕说宋朝有这样的事情，如果你没有办法论证它是独创，你就没有办法否认我方的诠释。

第三点，对方告诉我说有很多小道。但老实讲，我退一步讲：小道就容易知道吗？每一个人有每一个人的成功之道。你说“我的成功之道”可以复制给你吗？你可以领悟到吗？成功学老师叫我有点不客气地讲，成功学老师讲的是有一点骗钱的一个玩意，因为成功没有办法复制。既然他的经验跟传达感知都不一样，您方怎么告诉我说“我告诉你我的成功之道，你就马上知道”？所以这是我方认为“道不可道”的原因。谢谢。`,
          `Thank you, Chair. Hello, everyone. What does “the Dao can be expressed” mean? The first Dao can be one’s own Dao; the second Dao is expression. In other words, I can speak, I can express, I can practise the thoughts in my heart — that is “the Dao can be expressed.” We are not trying to set the terms of the motion here.

But is that what the motion is discussing? The other side also believes in Laozi, and also presents Laozi’s Dao as having a threshold. In the Daodejing, you simply distinguish great and small Dao. But we must understand one thing: is knowing a thing the same as awakening to it?

The Daodejing indeed says much: “reduce the excessive and supplement the deficient,” “dare not be first in the world,” “not contend.” But what are these forms describing? They describe the state you are in once you have entered Laozi’s Dao. What we discuss today is: can language alone narrate “I have spoken, and you can naturally become Dao-following, non-contending, with a mind neither humble nor elated, neither striving nor competing”? Can it? That is what we should discuss. That is what Laozi really means. So at most you can say you “cognize the Dao,” but not that you truly “awaken to the Dao.”

Second, the other side gives a philological point: in the Song, “yan” had the concept of speech. But you must know what linguistics essentially is: it defines how past people used language; it is not an original creation. It is not that the concept of “speech” only appeared in the Song; it was merely summarized. So even if you say the Song had this usage, if you cannot prove it was original, you cannot deny our interpretation.

Third, the other side says there are many small Dao. But frankly, retreating one step: is the small Dao easy to know? Everyone has their own Dao of success. Can your “Dao of success” be copied to me? Can I grasp it? Success teachers — to be a little blunt — are somewhat of a money-making racket, because success cannot be copied. Since their experience and their transmission of perception differ, how can you tell me “I tell you my Dao of success and you immediately know it”? That is why we say the Dao cannot be expressed. Thank you.`,
        ),
        turn(
          'aff',
          `谢谢主席，各位好。一样从两个道来看。

第二个道，我方刚已经讲得很清楚了：在秦朝、在甲骨文的时代，那个“道”都没有“言说”的意思，直到宋朝才有。我们如果不能证明那个时代完全没有，那就没有办法；我方想知道的是，你哪一个文本看到那个时代有这样的注释？我方的资料显示没有。所以如果你要证明，可以告诉我们，为什么那个时代可以用这样的诠释方式。

就算都有好了，那你也不能说只能用言说吧？应该都讨论吧？为什么你方只证明用言说一种表达方案？至此，我没有听到你方说第二个道为什么只能用言说。

我进一步回应第一个道。对方说“谈大道只能谈老子”，我方说“谈语言的原因，是说给大家一点帮助”。新国辩讨论语言，可我们说第一个道如果只讨论老子的道，难不成我们今天是哲学研讨会吗？是不是要带给大家一些生活的感悟？所以我刚才说，是不是要讨论一些小道？更何况我们也从文本上看到，老子说我们的道其实可以被我们发现。我刚举的那些文本，像庄子说“道在杂草里面，道在瓦片里面，道在室内里面”，道都在这些小地方里面了，为什么又不能在语言里面？为什么不能在表达里面？如果这件事情都可以看的话，我方认为小的道应该也要看。

所以我方后面再说：不管是科学、医学，那些人认真专精之后成为的文本，留下来给大家，那应该也算是一种道。对我方后面的攻法很简单：你说这种小道为什么一定能传达给大家？如果他讲得不好怎么办？又回到我刚刚说的：有些人不是正道的人，他可能在这个世界上讲话的资讯很杂乱；可是这个时候，如果我们还相信“道不可道”，那真正有正道的人说“我的道理好像不能道”，那我就宁可不要讲，或者不要跟大家分享。在这个情况底下，那些乱道的部分就大行其道。那我们这些正道的人要如何去抵抗这些部分呢？

所以我方说，相信我方的价值观：让正道的人愿意站出来。孟子不就说吗？“无恻隐之心，非人也；无羞恶之心，非人也；无辞让之心，非人也；无是非之心，非人也。”他不是不愿意，而是说大家要帮这个事情。对不起，我背得不好。

在这件事情上面我们就发现了：如果今天有正道的，像是我们这些很厉害的老师们，如果能出来分享的话，是不是就可以帮正道铺路，让大家可以学习呢？所以至此我们发现：小道也可以讨论，非语言的表示也可以讨论。至此，我就没有听到对方怎么论证、对方没有面题。谢谢各位。`,
          `Thank you, Chair. Hello, everyone. Let me look at both Dao.

On the second Dao, we have made it clear: in the Qin dynasty, in the oracle-bone era, “Dao” did not mean “speech”; that meaning appears only in the Song. If we cannot prove that era had no such meaning, then there is no way; but we want to know: in which text did you see such a commentary from that era? Our materials show none. So if you want to prove it, tell us why that era could use such an interpretation.

Even if both existed, you cannot say only speech counts. Both should be discussed. Why do you prove only one form of expression, speech? So far I have not heard why the second Dao can only be speech.

Let me respond further on the first Dao. You say “discussing the great Dao means discussing only Laozi”; we say “discussing language is meant to bring everyone some help.” New Guobian discusses language, but if the first Dao is only Laozi’s Dao, are we here for a philosophy seminar? Should we not bring some life insights to everyone? So I asked: should we not discuss some small Dao? Moreover, we see in the text that Laozi says the Dao can be discovered. The texts I cited, like Zhuangzi saying “the Dao is in the weeds, in the tiles, in the room” — the Dao is in these small places. Why can it not also be in language? Why can it not be in expression? If this can be seen, we think the small Dao should also be seen.

So we say later: whether it is science or medicine, the texts left by people who devoted themselves and became expert — that should also count as a Dao. Your later attack is simple: why can this small Dao certainly be transmitted to everyone? What if he speaks badly? That returns to what I just said: some people are not on the right path, and the information they speak in this world is chaotic. But at this moment, if we still believe “the Dao cannot be expressed,” then the person with the right Dao says, “My reason seems inexpressible,” so I would rather not speak, or not share. In that situation, the chaotic Dao prevails. How do we who hold the right Dao resist these parts?

So we say, believe our values: let people of the right Dao be willing to stand up. Did Mencius not say, “Without a heart of compassion, one is not human; without a heart of shame, one is not human; without a heart of courtesy and yielding, one is not human; without a heart of right and wrong, one is not human.” He was not unwilling; he said everyone must help this cause. Sorry, I did not recite it well.

From this we discover: if today people with the right Dao — like these formidable teachers — could come out and share, would that not pave the way for the right Dao, so everyone can learn? So we have found: the small Dao can be discussed; non-linguistic expression can be discussed. So far I have not heard how the other side argues, and the other side has not faced the question. Thank you.`,
        ),
      ],
    ),
    stage(
      'free',
      'free',
      '自由辩论',
      'Free debate',
      '自由辩论',
      'Free debate',
      '8:00',
      [
        turn('aff', '各位好。我知道为什么这场比赛这么难讨论：因为对方在第一个道的时候说“要看文本”，在第二个道的时候，我们说“那我们来看文本”，他又说“不要看文本，因为文本有各种各样的解读”。他在第二个道的时候不要看文本，因为要看社会意义；在第一个道的时候，又跟我们说“讨论一些小众的也有社会意义”。双标！你到底要怎么解释？', 'Hello, everyone. I know why this debate is so hard: when it comes to the first Dao, you say “look at the text”; when it comes to the second Dao, we say “let us look at the text,” and you say “do not look at the text, because the text has many interpretations.” On the second Dao you do not look at the text because you want social meaning; on the first Dao you tell us “discussing something小众 also has social meaning.” Double standard! How do you explain it?'),
        turn('neg', '完全不双标。我方的第二个道，用“名可名，非常名”来解释为什么是语言解释，也是看文本。', 'No double standard at all. On our second Dao, we use “the name that can be named is not the eternal name” to explain why it is linguistic interpretation; that is also looking at the text.'),
        turn('aff', '你才是我觉得双标的地方：你讲第一个道是那种帮助别人的道，可是老子自己讲“道可道，非常道”。如果他在书里写道是帮助别人，他为什么还要写“道可道，非常道”？', 'You are the one with the double standard: you say the first Dao is the Dao of helping others, but Laozi himself says “the Dao that can be spoken is not the eternal Dao.” If he writes in his book that the Dao is helping others, why does he also write “the Dao that can be spoken is not the eternal Dao”?'),
        turn('neg', '我方第一个论点是老子的道，第二个论点是小道。你说第一句话要注解，第二句话要注解；可我说第一个论点跟第二个论点没有关系，这不是双标。', 'Our first argument is Laozi’s Dao; our second argument is the small Dao. You say the first sentence needs commentary and the second sentence needs commentary; but I say the first and second arguments are unrelated. That is not a double standard.'),
        turn('aff', '可是老子跟小道是冲突的呀！老子讲其他的小道不是真道，你方怎么解释这两层矛盾？', 'But Laozi and the small Dao conflict! Laozi says other small Dao are not the true Dao. How do you explain these two layers of contradiction?'),
        turn('neg', '不冲突，我等等告诉你。但我先确定：你刚刚说要用“名可名”解释，你也知道要讨论文本。那你看看你的论点：文本有各式各样的解读、各式各样的注释，你用注释来注释注释。请问你怎么告诉我，你的文本解读已经是对的解读？', 'No conflict; I will tell you later. But first confirm: you just said you use “the name that can be named,” so you also know we must discuss the text. Then look at your argument: the text has many interpretations, many commentaries; you use commentary to comment on commentary. How do you tell me your reading is the correct one?'),
        turn('aff', '你也知道“后解不急”嘛。我先收割一件事情：你已经同意了，即便文本解读有各式各样的解读，我们终究可以找到一个比较适合的解读方式。这是第一个战场。', 'You also know “later interpretation is not urgent.” Let me collect one point: you have agreed that even if the text has many interpretations, we can eventually find a more suitable one. That is the first battlefield.'),
        turn('neg', '好，你问我要怎么办，我来告诉你怎么办。对方没有你知道吗？老子在很多的学家解读认为他是兵家，你知道是什么意思吗？因为老子本身就是写给那些帝王之家看的。所以“道可道，非常道”什么意思？意思是告诉你：你知道这个道，不要跟别人说，因为这个可能会不利于你的统治。请问一下，这个观念有利于普及给大家吗？', 'Fine, you ask what to do; I will tell you. Did you not know? Many scholars read Laozi as a military strategist. Do you know what that means? Laozi was written for rulers. So what does “the Dao that can be spoken is not the eternal Dao” mean? It tells you: you know this Dao, do not tell others, because it may be bad for your rule. Is that idea conducive to spreading it to everyone?'),
        turn('aff', '我们不是说误解或乱诠释不理《道德经》本身。《道德经》要告诉大家的一个思想就是什么？不要胡乱去言语表达这种终极奥义的概念，因为没有人有能力，而且它必然会导致歧义。否则，你可不可以用一句话告诉大家什么叫“空”？', 'We are not saying misunderstanding or chaotic interpretation should ignore the Daodejing itself. What does the Daodejing want to tell everyone? Do not recklessly express this ultimate meaning in speech, because no one has the ability, and it necessarily produces ambiguity. Otherwise, can you tell everyone in one sentence what “emptiness” is?'),
        turn('neg', '根本回答我方的问题嘛。如果今天说“不可道”，会导致大家不愿意传播，这种知识的垄断该怎么解决？', 'You are not answering our question at all. If “cannot be expressed” leads people to be unwilling to transmit, how do you solve this monopoly of knowledge?'),
        turn('aff', '我试试看。你们来打啦。你们说第二个道是表述、是行动，但师傅告诉徒弟，也是要他徒弟自己去打坐。我不是看这师傅打坐，他突然间就知道了。', 'Let me try. You come and argue. You say the second Dao is expression, is action; but when a master tells a disciple, he still wants the disciple to meditate himself. I do not watch the master meditate and suddenly know.'),
        turn('neg', '不是我告诉你要去打坐，这件事情就已经让你悟到“去打坐”这件事情。可以再退一步：他去打坐这件事情，也在传达一个道给他。我真的听不出为什么不行。', 'It is not that I tell you to meditate; the very telling already lets you realize “go meditate.” Retreat one more step: his going to meditate is also transmitting a Dao to him. I truly cannot hear why that does not work.'),
        turn('aff', '所以你只是知道要去打坐，但你还没有接近到，对不对？打坐你坐了之后，你有可能通过体悟的方式接近到。体悟也很重要，对不对？', 'So you only know you should meditate, but you have not yet approached it, correct? After you sit, you may approach it through experience. Experience is also important, correct?'),
        turn('neg', '没有关系，我来跟你讨论这个问题。在你的想象当中，什么样的人叫做知道？道就是像里面说“心若止水”，甚至是好像父母亲离世的时候，他也能够欣然接受，知道这是道的规律，这样“道法自然”的方式，才是真正的道。再举一个比方，小道里“助人为快乐之本”这样简单的道理也好，是不是我自己真正做了，人感觉到那种快乐，才是真正体悟到这样的感觉？为什么那叫道？照你的逻辑，也有另外一派觉得父母死了你要守丧三年。请问哪一个道是道？', 'Fine, let me discuss this with you. In your imagination, what kind of person counts as knowing the Dao? Dao is like “the mind like still water,” or even when one’s parents die, one can accept it gladly, knowing this is the law of the Dao; that “Dao follows nature” is the true Dao. Another example: in the small Dao, “helping others is the root of happiness” — is it not that I must actually do it and feel that happiness that I truly experience it? Why is that called Dao? On your logic, another school says when parents die you must mourn for three years. Which Dao is the Dao?'),
        turn('aff', '不管任何的道，你终究只有真正地体会了、感悟到了，你才算是悟到了，你知道吗？我们人都知道说人要放下，我们人都知道佛学的道理，但有谁真的能放下求生求惯的心呢？不然我们为什么在这里呢？', 'Whatever the Dao, in the end only when you truly experience and awaken to it do you count as having awakened, you know? We all know people should let go; we all know Buddhist truths, but who can truly let go of the heart that clings to survival and habit? Otherwise why are we here?'),
        turn('neg', '为什么体会不是我方的观点呢？世尊拈花，迦叶微笑。今天能够感受到那个道，他能够从中体悟到一些东西，不也说明的是我方的观点吗？所以你要论证的是：我跟你讲道是什么，是无为；你突然间 felt 到无为，你 get 到无为；但无为这件事情，你没有办法用这个方式去 feel 到，你没有办法悟到，你需要自己去体验，才有可能吗？', 'Why is experience not our point? The Buddha held up a flower; Mahakasyapa smiled. That someone could feel the Dao and experience something from it — does that not also show our point? So what you must argue is: I tell you what the Dao is, it is non-action; you suddenly feel non-action, you get non-action. But non-action — you cannot feel it this way, you cannot awaken to it; you need to experience it yourself, is that not so?'),
        turn('aff', '我听懂了。好有趣。你的意思是什么？你知道吗？意思是我们身为辩手，我表达给各位：“哎，这不够哦，因为你还要听懂，你要自己理解。”请问一下，照你的逻辑，这个世界上有什么事情是可以的？我都可以帮你解释哦。', 'I understand. How interesting. What do you mean? Do you know? You mean that we, as debaters, express to everyone: “Ah, this is not enough, because you still have to understand, you have to understand yourself.” May I ask: on your logic, what in this world can be done? I can explain anything away for you.'),
        turn('neg', '至少要普遍嘛。对方一辩提的问题：这个“拈花一笑”就懂了，可是我们不懂啊。是不是因为这除了语言，还有其他非常多的部分是感悟的部分，语言不是关键呢？', 'At least it must be universal. The question your first speaker raised: “the flower and the smile” and he understood — but we do not understand. Is it not because, besides language, there are many other parts that are experience, and language is not the key?'),
        turn('aff', '我们的修为可能不够，可是有人能懂道，是不是可以传给他们，是可道的呢？那你怎么证明那个中间的关键是语言呢？', 'Our cultivation may be insufficient, but someone can understand the Dao; can it not be transmitted to them, and thus be expressible? Then how do you prove that the key in between is language?'),
        turn('neg', '没有语言是不是关键？不像很多人说“可燃物也不是说这个东西放着，它自己就烧起来了”；可燃物这个东西，一定也要其他的东西，也要热量，让它烧起来。所以今天“可”不一定是必要条件。', 'Is language not the key? It is not like many people say “a combustible is not something that burns by itself”; a combustible also needs other things, needs heat, to burn. So “can” is not necessarily a necessary condition.'),
        turn('aff', '可燃物跟“可以”怎么可以类比？我们说“我可以”，就是说我有这个主体的能力；车可以载我去一个地方，就是车完全主导，有车我就可以到那个部分。所以我方不是说不能说，但其他部分、体悟为什么不是一个关键？', 'How can a combustible be compared with “can”? When we say “I can,” we mean I have the capacity as an agent; a car can carry me somewhere, the car is fully dominant, with a car I can get there. So we do not say it cannot be said, but why is the other part, experience, not a key?'),
        turn('neg', '不对哦。照你的逻辑，车不能载你去，你还要上车，还要开门，还要下车。照你的逻辑，我什么东西都这样解释，到底什么可以？车是可以载你过去的交通工具。', 'Not right. On your logic, the car cannot carry you there; you still have to get in, open the door, get out. On your logic, I can explain everything away. What exactly can? A car is a vehicle that can carry you there.'),
        turn('aff', '可燃物也是一样啊，就代表它可以烧，一定可以烧；如果你点火，它就能烧。', 'A combustible is the same: it means it can burn, it certainly can burn; if you ignite it, it burns.'),
        turn('neg', '可是观众呢？你点这件事情，我敢保证你点再多次，很多人都是不懂的。', 'But the audience? You ignite this thing — I guarantee you, no matter how many times you ignite it, many people will not understand.'),
        turn('aff', '那为什么一定要很多人来比较？', 'Why must we compare by how many people?'),
        turn('neg', '因为很多人不可道啊。所以今天是比数量吗？', 'Because many people cannot express it. So is today about numbers?'),
        turn('aff', '不是啊。因为很多人没有这个超验的感觉。你先有那个感觉，你说了，你听了，你才明白。就像你先知道什么是爱，你说“爱是奋不顾身”；但如果你完全没有经历过爱，“爱是奋不顾身”是什么？', 'No. Because many people lack that transcendent feeling. You first have the feeling, you speak, you listen, and then you understand. Just like you first know what love is, and you say “love is reckless devotion”; but if you have never experienced love, what is “love is reckless devotion”?'),
        turn('neg', '对，我知道。所以我在问你：用你这个标准，到底这个世界上有什么事情是可以的？你举一个，我猜一个给你。我方认为“可以”表达的是充分条件：你说这个东西，大家大部分都会懂，至少是充分条件，才论证“可以”；不然它只是偶然发生，你说了一句话，他听得懂，但那是你说的起作用，还是他自己本来就懂？', 'Yes, I know. So I am asking you: by your standard, what in this world can be done? Give me one, and I will guess one for you. We think “can” expresses a sufficient condition: you say it, and most people understand — at least a sufficient condition — then you have proved “can.” Otherwise it is only accidental: you say something and he understands, but is it your speech that worked, or did he already understand?'),
        turn('aff', '照你的逻辑，我们说“人类可以解一道数学题”，指的是人类要七十亿人多数人都会解这道数学题，才叫“我们可以解一道数学题”了？', 'On your logic, when we say “humanity can solve a mathematics problem,” does it mean most of the seven billion people must be able to solve it before we can say “we can solve it”?'),
        turn('neg', '我坦白讲，很多人不可以解这道数学题啊，你就没有否证到嘛。我们讨论的不是“人类”，我们讨论的是“每一个人”。所以你这个“道”本来是一种传达的概念的时候，就要考虑到受众的范围。', 'Frankly, many people cannot solve that mathematics problem, so you have not falsified it. We are not discussing “humanity”; we are discussing “every person.” So when your “Dao” is a concept of transmission, you must consider the range of the audience.'),
        turn('aff', '不是我们说道不可道。我们只要证明你一方要证明“全部都不可道”；我方只要但凡找到一个人可以解数学题、可以传到，就证明我方观点。', 'It is not that we say the Dao cannot be expressed. You must prove “all cannot be expressed”; we need only find one person who can solve the mathematics problem, can transmit it, to prove our point.'),
        turn('neg', '数学为什么说“人可以解数学”？因为人只要细心去教，是可以的。但道这个事情，我们要告诉大家：不是细心教就可以了，还要取决于听者的感悟，还有“有缘”的部分在里面。十大数学难题，你教我一下怎么解？', 'Why do we say “humans can solve mathematics”? Because if taught carefully, they can. But with the Dao, we tell everyone: careful teaching is not enough; it also depends on the listener’s experience, and on “affinity.” Teach me how to solve the ten greatest mathematical problems.'),
        turn('aff', '十大数学难题，我们都不能解啊。所以有人能解，我们就会说“人类是可解的”嘛。对呀，所以我们证明了道是可以道的啊，因为我们可以慢慢教他去到那个最终的数学答案。', 'We cannot solve the ten greatest problems. So if someone can solve them, we say “humanity can solve them.” Right, so we have proved the Dao can be expressed, because we can slowly teach someone to reach the final mathematical answer.'),
        turn('neg', '你也同意了：虽然现在看起来多数人都不行，但我们可以努力，我们可以相信自己可以。请问一下，到底怎么证成你方观点的？你怎么教大家？', 'You agree: although most people cannot now, we can work at it, we can believe we can. May I ask, how exactly do you prove your point? How do you teach everyone?'),
        turn('aff', '“上士闻道，勤而行之。”上等的人可以听到那个道，并且可以行这个道，这已经证明有人可以做得到。', '“The superior person hears the Dao and diligently practises it.” The superior person can hear the Dao and practise it; that already proves someone can do it.'),
        turn('neg', '所以你认为“道不可道”？老子写书干嘛？孔子没有写作，那老子为什么要留下这本书？老子为什么写到这本书五千言？写了五千个字，写那么多干嘛？所以庄子也是觉得可以道。', 'So you think “the Dao cannot be expressed”? Why did Laozi write? Confucius did not write; why did Laozi leave this book? Why did Laozi write five thousand characters? Why write so many? So Zhuangzi also thought it could be expressed.'),
        turn('aff', '时间到。', 'Time is up.'),
      ],
    ),
    stage(
      'closing',
      'closing',
      '总结陈词',
      'Closings',
      '正方四辩结辩 · 反方四辩结辩',
      'Affirmative fourth and negative fourth closings',
      '10:00',
      [
        turn(
          'aff',
          `各位好。这是一场新国辩的大决赛，说真的我实在很不想打定义战，不过没关系，我得花一分钟跟大家解释这发生什么事。

第一，对方对“可”这件事情太苛刻了。他的意思是说，我们要完全都依赖他才叫做“可”。可是你自己举的那个开车的例子，我在自由辩论解释很清楚：我们不能够完全依赖车，还要我上车、还要我下车、还要车门、还要引擎发动。你根本就没有证明，到底在你的标准里面，有什么事情是可以的。这是其一。

其二是训诂的部分。我帮你解释得非常清楚了：你非要看文本，那我们也告诉你看文本。在先秦的时候，为什么我们都用“子曰”、用“孟子曰”，不用“子道”或是“孟子道”？因为在先秦，“曰”跟“道”这两个字就是不一样。而老子是什么人？老子是先秦的人。既然老子是先秦的人，我们就应该看他当时的语言结构里面去讨论“道”这个字是什么概念。

这是第一件事，定义战打完以后，我会发现：整场比赛反方的论证，如果定义没有成立，那就没有办法成立他方的命题。因为他方说的所有实践方式，如果他说的是体会的部分，我用刚刚的第一个定义解决，就是上车的那个例子：即便的确我到了道之后，你需要体会，你需要自己感触，但终究道是可道的，就跟开车的那个例子一样。

第二个，他说如果我们今天都没有办法解决一些大道理，那我们今天是不是也用这个打坐的方式？我方也说了，如果道这件事情不只有言说，也包含了实践，也包含了表述，甚至包含了话、包含了电影、包含了影像、包含了音乐，如果是这样的话，那我听不出来你方到底怎么证成你方的命题。所以如果打到这边，我方认为只要定义战大家愿意接受，反方的实然战场就没有办法成立。而反方完全没有应然，哦，各位有发现吗？我要跟大家聊聊正方的应然是什么。

正方的应然很有价值。哎，就是我很想跟大家聊这件事情：各位，对于我们而言，反方说我们今天拥有了某一些知识的傲慢。他说如果我们今天觉得我们自己的东西是道，那我们就会很可悲。于是我就问反方说：那照你的逻辑，怎么样去判断一个人拥有的是不是道呢？他就说：“呃，我不可道啦。”他用立场逃。所以各位发现了吗？如果今天他方证成了他方的观点，说道不可道，他要用什么方式说服大家？用他的语言啊！各位发现了吗？如果今天他方证成他的命题，而各位判下那张环节票，即便我方输了这场辩论比赛，我方的立场也在历史上面取得了胜利。因为你的“不可道”也是道给评审听，他才接受的。

退一步，我方今天来跟大家聊我方真正想谈的问题。你说我们傲慢。傲慢这件事情是什么？为什么我们这场比赛带了这么多书？甚至我知道主办方不太让我们查手机，我们其实很愿意对方问一个道，然后我们来告诉你我们怎么解。是因为我们都理解到，身为知识分子、或者是身为辩论人，真正重要的其实不是我们多会说，真正重要的是我们意识到自己在知识面前的不足。

知识是什么？知识就是我们迎风撒出一把沙，然后每一个前行的人都会沾到，沙会迷散在每个前行人的衣领中。这个就是知识。我们每个人都掌握着一些东西，道也是如此。我们每个人都掌握着一些道，我们可以透过我们掌握着的这些东西去跟别人做交流、去传达。我试图相信这件事情是可以道的，于是我站在这个立场来跟各位沟通。当然，这个道能不能够让各位体会，我不能保证，但至少我愿意说，这是我放在应然价值里面告诉他的。

而另一方说，在老子的立场里面，应然价值是什么？我们刚刚自由辩论的第一个问题就解决了：老子为什么说不要道？他其实是跟帝王说的。可如果这个帝王之说放到了群众百姓底下，这件事情有多可怕，知道吗？每一个掌握知识的人都说“我们不要说了，我们不要让别人知道”，每一个掌握知识的人都不愿意分享知识，我们就没有表达学院，我们就没有周帅的思维课。我们所有有道的东西，都必须要有办法传达，它才有办法拓展人类思维的边界。

最后，你方说“那有些东西是不是要靠体悟呢？难道有些东西体悟没有价值吗？”有一个故事我非常喜欢：有一个老和尚跟一个小和尚在布道的时候，老和尚往这个菩萨口中吐了一口痰。小和尚就说：“师父，我很尊敬你，可是你可以不要吐在菩萨上吗？”老和尚说：“小和尚，这世间哪里没有佛呢？”听完这个故事，懂了吗？懂了他的道了吗？如果你懂了，那就是道可道。谢谢。`,
          `Hello, everyone. This is a New Guobian final. Frankly, I really did not want to fight a definition war, but never mind; I need one minute to explain what happened.

First, the other side is far too demanding about “can.” You say only total dependence counts as “can.” But take your own driving example: in free debate I explained clearly that we cannot depend on the car completely; I still have to get in, get out, open the door, start the engine. You have never proved what, by your standard, could ever count. That is one.

Second, the philology. I explained it very clearly: you insist on looking at the text, so let us look at the text. In the pre-Qin period, why did we all say “the Master said,” “Mencius said,” rather than “the Master Dao” or “Mencius Dao”? Because in pre-Qin, the words “say” and “Dao” were different. And who was Laozi? Laozi was a pre-Qin person. Since Laozi was pre-Qin, we should discuss what the character “Dao” meant in the language structure of his time.

That is the first thing. After the definition war, I find that the entire negative case cannot stand if the definition does not hold. Because all the practice methods you mention — if you mean the part of experience, I already answered with the first definition, the getting-into-the-car example: even if after I reach the Dao you need to experience it, you need to feel it yourself, in the end the Dao is expressible, just like driving.

Second, you say if we cannot resolve some great principles, then should we not also use meditation? We also said: if the Dao is not only speech, but also includes practice, expression, even words, film, images, music — if that is so, then I cannot hear how you prove your proposition. So at this point, we think that as long as everyone accepts the definition war, the negative’s factual battlefield cannot stand. And the negative has no ought at all — did you notice? I want to talk about the affirmative’s ought.

The affirmative’s ought is valuable. I really want to talk about this: the other side says we have a certain arrogance of knowledge. You say if we think our own thing is the Dao, we are pitiable. So I asked the other side: on your logic, how do you judge whether what a person has is the Dao? You said, “I cannot express it.” You escaped with your stance. So did everyone notice? If you prove your proposition that the Dao cannot be expressed, how do you persuade everyone? With your language! Did you notice? If you prove your proposition today, and you cast that ballot, even if we lose this debate, our stance has already won in history. Because your “inexpressible” also had to be expressed to the judges before they accepted it.

Retreat one step. Let me talk about what we really want to discuss. You say we are arrogant. What is arrogance? Why did we bring so many books to this competition? Even though I know the organisers do not really let us check our phones, we are very willing for the other side to ask us a Dao and we will tell you how we solve it. Because we all understand that for an intellectual, or for a debater, what truly matters is not how well we speak; what truly matters is that we recognize our inadequacy before knowledge.

What is knowledge? Knowledge is a handful of sand thrown into the wind; every person who walks forward catches some, the sand settles in every walker’s collar. That is knowledge. Each of us holds something; so it is with the Dao. Each of us holds some Dao, and through what we hold we can communicate with others, we can convey. I try to believe this can be expressed, so I stand on this position to communicate with you. Of course, whether this Dao can let you experience it, I cannot guarantee; but at least I am willing to say it, and this is what I put into the ought.

And the other side says, on Laozi’s position, what is the ought? The first question of our free debate already solved it: why did Laozi say not to speak? He was actually speaking to rulers. But if this “for rulers” idea is extended to the common people, how terrifying is that? Every person who holds knowledge says, “We will not speak, we will not let others know”; every person who holds knowledge is unwilling to share knowledge. Then we have no school of expression, no Zhou Shuai’s thinking course. Everything we hold of the Dao must find a way to be conveyed; only then can it expand the boundaries of human thought.

Finally, you say, “But do some things not rely on experience? Does experience have no value?” There is a story I like very much: an old monk and a young monk were preaching, and the old monk spat into the mouth of a Buddha statue. The young monk said, “Master, I respect you, but could you not spit on the Buddha?” The old monk said, “Young monk, where in this world is there no Buddha?” After hearing this story, do you understand? Do you understand his Dao? If you understood, then the Dao can be expressed. Thank you.`,
        ),
        turn(
          'neg',
          `谢谢。对方同学说我们完全没有应然战场，可是你不是说我们骂你傲慢吗？那就是我方的应然战场啊。我方就是在告诉大家：你看哦，你的应然战场只有一个前提，叫做“那我们岂不是不可道了吗”？错，你只是道不可道罢了，你还有别的东西可以道。所以当你掌握这些知识、掌握你生意的这些经验的时候，你不要说“我这叫成功之道”。太狂妄了！因为当你界定了这个叫道、这个叫真理、这个叫做我们大家都要去追寻的道路的时候，那其他人的经验呢？那你岂不是才是在垄断知识吗？所以我们才会告诉大家，在应然性层面，其实我方更优。因为如果道是终极知识的话，那当然这就要回到我们定义层面来看。

三个字嘛，“道可道”。先看“可”。动能学讲，你上车，还不是要这个用自己的手跟脚吗？我们讲的“可”是什么？当我说“我可以用车这个交通工具来到珠海”，意味着车是我唯一能够用的交通工具，我就能够找到珠海。假设我还需要用飞机，那就叫做“不可以”。所以有了“交通工具”这个讲法，我自由辩论也回应了哦，不要说我后解哦，我自由辩论的时候已经讲了“交通工具”。所以您方对于“可”的拆解是不能够成立的。

第二件事情，要看第二个“道”。老同学讲啊，道有很多解释。这按照您方的讲法，咬文嚼字，好像叫做“如果他真的要讲言说的话，他应该是讲‘言’这个字啊”，我方已经讲了“曰”这个字。但我方刚刚其实也回应了：作者要讲什么，他可以是超越这个时代的。他可以是超越这个时代的啊，你的注释关我什么事？我的这个道，我写了，我后面补充一句叫“名可名，非常名”，就是在告诉你不要界定。你普遍讲的嘛，界定是什么？界定就是语言行为。怎么界定“运作”？怎么界定“打坐”？怎么界定？不能只有语言能够界定。所以我方的点好，所以第二个道我们也可以成立。

但是，哪怕是打坐、哪怕是修禅，我要先提醒：正方的论证义务有没有达成呢？也没有。因为你要论证打坐、修禅也能够让大家悟道，没有。但是我方觉得第二个道是我方得点。

最关键的第一个道是什么？叫做大道嘛。对方同学告诉我们，这个老子的书里面写了很多道啊，什么“天之道要帮助别人”这种道啊。可是呢，那些道呢，他有说是他讲“道可道”的第一个道吗？没有。为什么？因为“道可道”接下来的句子叫做“非常道”。他指的第一个道是什么？是常道。其他的都是小道。所以在这个句子当中的第一个道，就是我们在讲的大道。

那当然，我明白，我们在这样子讲大道的时候，大家你就回到你的社会层面嘛，就告诉大家“你这样讨论好像没什么意义啊”。可是我帮他讲的就是：我们人本身能不能够单凭语言进入这样子的境界？还是我们要靠其他的方式？哪怕我们靠其他方式也不能够达到的时候，这意味着什么？这意味着人本身其实是有慧根、或是有悟性的。这个部分就是我方一直强调的：你只能靠自己的方式去悟。你一旦去界定他，这个流变的感受就会被固定起来，你是没有办法回答的。

再看一下，我就得处理完了。好，最后一件事情：老子讲的“道”，怎么判断有没有达到道？还有一个很关键的就是：老子为什么要写这本书？他写这本书，是因为他想要描绘“我得到道之后的状态”。所以要怎么判断我们到最后可不可以得到第一个道呢？要看讲了之后，能不能够进入老子的状态。他的状态是什么？叫做“道法自然”。你所有的那些帮助穷人的那些好处，他可以自然做，不用去规训自己。谢谢。`,
          `Thank you. The other side says we have no ought at all, but did you not say we called you arrogant? That is our ought. We are telling everyone: look, your ought has only one premise — “then are we not unable to express it?” Wrong. You are only unable to express the Dao; you still have other things you can express. So when you hold this knowledge, when you hold the experience of your business, do not say “this is my Dao of success.” Too arrogant! Because when you define this as the Dao, as truth, as the road we should all pursue — what about other people’s experience? Are you not the one monopolizing knowledge? That is why we tell everyone that on the ought level, we are actually superior. Because if the Dao is ultimate knowledge, then of course we must return to the definition level.

Three characters: “the Dao can be expressed.” First look at “can.” In dynamics, when you get into a car, do you not still use your own hands and feet? What do we mean by “can”? When I say “I can use the car, this vehicle, to come to Zhuhai,” it means the car is the only vehicle I need; I can find Zhuhai. If I also need a plane, then it is “cannot.” So with the “vehicle” formulation — I responded in free debate, do not say I am interpreting afterward; I already said “vehicle” in free debate — your decomposition of “can” cannot stand.

Second, look at the second “Dao.” The old classmate says Dao has many interpretations. On your reading, nitpicking, it seems “if he really meant speech, he should have said the character ‘yan’”; we already said the character “yue.” But we also responded: what the author meant can transcend his era. It can transcend his era — what do your commentaries have to do with me? This Dao of mine, I wrote it, and I added the line “the name that can be named is not the eternal name,” which tells you not to define. You talk about universals; what is definition? Definition is a linguistic act. How do you define “operation”? How do you define “meditation”? How do you define? Not only language can define. So our point stands; the second Dao also holds for us.

But even meditation, even Chan practice — I must first remind you: has the affirmative’s burden of proof been met? No. Because you must prove that meditation and Chan practice can also let everyone awaken to the Dao; you have not. But we think the second Dao is our point.

The most crucial first Dao: the great Dao. The other side tells us the Daodejing writes many Dao, like “the Dao of Heaven helps others.” But did he say those are the first Dao in “the Dao can be expressed”? No. Why? Because the sentence after “the Dao can be expressed” is “not the eternal Dao.” The first Dao he refers to is the eternal Dao. The others are small Dao. So the first Dao in this sentence is the great Dao we are talking about.

Of course, I understand: when we talk about the great Dao this way, you return to the social level and tell everyone “your discussion seems meaningless.” But what we are explaining is this: can we human beings, by language alone, enter such a state? Or must we rely on other means? Even when other means cannot reach it, what does that mean? It means human beings themselves have roots of wisdom, have awakening. This is what we have always emphasized: you can only awaken by your own means. Once you define it, this flowing feeling is fixed, and you cannot answer.

Look again, I have to finish. One last thing: how do we judge whether Laozi’s Dao has been reached? There is also a key question: why did Laozi write this book? He wrote it because he wanted to depict the state after I attain the Dao. So how do we judge whether we can finally attain the first Dao? Look at whether, after he speaks, one can enter Laozi’s state. What is his state? It is called “the Dao follows nature.” All those benefits of helping the poor — he can do them naturally, without disciplining himself. Thank you.`,
        ),
      ],
    ),
  ],
  segments: [
    { time: '02:30', zh: '道可道，非常道；名可名，非常名。', en: 'The Dao that can be spoken is not the eternal Dao; the name that can be named is not the eternal name.' },
    { time: '06:10', zh: '道是不可不道的。', en: 'The Dao cannot not be expressed.' },
    { time: '32:20', zh: '知识就是我们迎风撒出一把沙，每一个前行的人都沾到一点。', en: 'Knowledge is a handful of sand thrown into the wind: every person who walks forward catches a little.' },
    { time: '48:40', zh: '这世间哪里没有佛呢？如果你懂了，那就是道可道。', en: 'Where in this world is there no Buddha? If you understood that, then the Dao can be expressed.' },
  ],
  notes: [
    {
      term: { zh: '道可道，非常道', en: 'The Dao that can be spoken is not the eternal Dao' },
      body: '《道德经》开篇。正反双方争夺的不是这六个字怎么念，而是“道”指什么、“可”是充分条件还是任一可能、第二个“道”是不是只指语言。',
      bodyEn: 'The opening of the Daodejing. The debate is not about how to read the six characters, but about what “Dao” means, whether “can” is a sufficient condition or any possibility, and whether the second “Dao” means language alone.',
    },
    {
      term: { zh: '训诂学', en: 'philology' },
      body: '正方用甲骨文、先秦“曰”与“道”的区别，论证“道”在老子时代不必等于“言说”；反方则用语言学是“归纳过去用法”来回应，双方争的是文本解释的权威。',
      bodyEn: 'The affirmative uses oracle-bone script and the pre-Qin distinction between “say” and “Dao” to argue that “Dao” in Laozi’s time did not have to mean speech. The negative replies that linguistics only summarizes past usage. The fight is over interpretive authority.',
    },
    {
      term: { zh: '维特根斯坦', en: 'Wittgenstein' },
      body: '反方借用“哲学的混乱”来形容用公共语言不断注释超验经验：注释产生更多注释，语言越解释越浑。',
      bodyEn: 'The negative invokes “the confusion of philosophy” to describe commenting on transcendent experience in public language: commentary breeds commentary, and language grows muddier the more it explains.',
    },
  ],
  keyPhrases: [
    { zh: '道不可不道', en: 'the Dao cannot not be expressed', note: '正方的价值落点：不是“能不能说”，而是“有道者有没有责任说”。', noteEn: 'The affirmative’s value claim: the question is not whether one can speak, but whether those who hold the Dao have a duty to speak.' },
    { zh: '知识就是我们迎风撒出一把沙', en: 'knowledge is a handful of sand thrown into the wind', note: '把知识从私人占有改成公共传播：每个人都只能拿到一点，但传播本身发生。', noteEn: 'It turns knowledge from private possession into public transmission: each person catches only a little, but transmission happens.' },
    { zh: '这世间哪里没有佛呢', en: 'where in this world is there no Buddha', note: '用老和尚吐痰的公案收束：道不在佛像上，而在你是否看懂这一刻。', noteEn: 'The old monk’s spitting closes the case: the Dao is not on the statue, but in whether you understand this moment.' },
  ],
  takeaways: [
    '定义战要先拆成“对象—条件—媒介”三层：道是什么、可到什么程度、用什么方式算表达；三层任何一层松动，整场论证都会漏。',
    '文本例证不能只报章节，还要回答“谁的注释、冲突时选哪个”；否则对方一句“注释的注释”就能把权威打成循环。',
    '结辩可以把定义战收回成一个具体画面，但画面必须已经在自由辩论里埋好，否则会变成突然抒情。',
  ],
  takeawaysEn: [
    'A definition war should be split into object, condition and medium: what Dao is, how much counts as “can,” and what means count as expression. If any layer is loose, the whole case leaks.',
    'Textual evidence must answer “whose commentary, and which one when they conflict,” not just cite chapters; otherwise the other side can turn authority into an infinite regress of commentary.',
    'A closing can gather the definition war into one image, but that image must already be planted in free debate, or it becomes sudden sentimentality.',
  ],
};
