import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { stage, turn } from './helpers';

/**
 * 2016 国际华语辩论邀请赛决赛：台湾世新大学 vs 新加坡国立大学。
 *
 * 2026-12-06 按赛事全场视频（Bilibili av682252230 / BV19U4y1o7vD）
 * 重新离线转写、逐段校对，替换此前没有逐字依据的整理稿。
 * 原视频 2:05:10，辩论本体约 00:00–49:07，之后是评委点评与颁奖。
 */
export const freeWillFull: DebateTranscript = {
  slug: '2016-free-will',
  year: 2016,
  date: '2016-11-13',
  title: { zh: '自由意志，存在还是不存在', en: 'Does Free Will Exist?' },
  topic: { zh: '自由意志存在／不存在', en: 'Free will exists / does not exist' },
  event: {
    zh: '2016 国际华语辩论邀请赛 · 决赛',
    en: '2016 International Chinese Debate Invitational · Final',
  },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: {
    zh: '世新大学 vs 新加坡国立大学',
    en: 'Shih Hsin University vs National University of Singapore',
  },
  team: {
    zh: '世新大学 vs 新加坡国立大学',
    en: 'Shih Hsin University vs National University of Singapore',
  },
  duration: '49:00',
  format: 'full',
  excerpt: false,
  affirmative: {
    zh: '正方 · 世新大学 · 自由意志存在',
    en: 'Affirmative · Shih Hsin University · free will exists',
  },
  negative: {
    zh: '反方 · 新加坡国立大学 · 自由意志不存在',
    en: 'Negative · National University of Singapore · free will does not exist',
  },
  formatLabel: {
    zh: '2016 新国辩 · 4v4 完整全场',
    en: '2016 New Guobian · full 4v4 debate',
  },
  sourceNote: {
    zh: '据 2016 国际华语辩论邀请赛决赛全场视频（Bilibili av682252230 / BV19U4y1o7vD，2:05:10；辩论本体约 00:00–49:07）离线转写整理。已校正人名、术语、口头重复和明显识别错误；删去主持串场、计时提示、评委点评与颁奖环节。正反双方从一辩陈词到四辩结辩的论证顺序保留，抢话与重复有压缩，属于完整赛制整理稿，不是出版级逐字稿；引用请以原视频为准。',
    en: 'Transcribed and edited from the full match video of the 2016 International Chinese Debate Invitational final (Bilibili av682252230 / BV19U4y1o7vD, 2:05:10; about 49:07 of debate). Names, terms, verbal repetition and obvious recognition errors were corrected; host talk, time signals, judges’ remarks and the award ceremony were removed. The order from first constructives to fourth-speaker closings is preserved. Crosstalk and repetition are compressed; this is a complete formatted transcript, not a publishing-grade verbatim record. Check the original video for quotation.',
  },
  summary:
    '2016 新国辩决赛，新加坡国立大学 3:2 战胜世新大学，新国大二辩王肇麟获全程最佳辩手。正方把自由意志定义为“人类挑战必然性的可能”，从概念、逻辑与价值三层论证；反方把它定义为“主观能动性能否突破客观环境”，用 Libet 的准备电位实验主张决定先于意识，并把争点收束到“真是否高于善”。',
  summaryEn:
    'In the 2016 New Guobian final, the National University of Singapore defeated Shih Hsin University 3–2; NUS second speaker Wang Zhaolin was named best debater of the tournament. The affirmative defined free will as “the human possibility of challenging necessity” and argued from concept, logic and value; the negative defined it as whether subjective agency can break through the objective environment, used Libet’s readiness-potential experiment to argue that decision precedes awareness, and narrowed the clash to whether truth ranks above goodness.',
  tags: ['辩论', '新国辩', '世新大学', '新加坡国立大学', '2016', '完整全场'],
  videoUrl: 'https://www.bilibili.com/video/av682252230/',
  videoLabel: 'Bilibili · 2016 新国辩决赛全场',
  stages: [
    stage(
      'opening-aff',
      'opening',
      '正方立论',
      'Affirmative opening',
      '正方一辩陈词',
      'Affirmative first speaker: constructive',
      '3:30',
      [
        turn(
          'aff',
          `谢谢主席，各位好。自由意志是否存在，是一个争论了几千年的话题：我的人生是命运的安排吗？我自己能否反抗它？这是古希腊悲剧最核心的内核。人有自由选择的空间吗？这是神学过去的争论，也是今天一些科学家仍在研究的问题：我们的想法和行为，究竟是大脑中某些固定机制、甚至肠道菌群事先决定好的，还是说我们又有打破这些决定的可能性？

我方尝试综合哲学与科学的论述，给出定义：自由意志，是人类挑战必然性的可能。我方认为自由意志存在，理由有三。

第一，概念存在。就自由意志这个词本身来说，它不是在描述一个实体，而是在描述一个抽象概念。如何认为一个抽象概念存在？要看它代表的现象、描述的状态、带来的意义是否存在。我们说正义、尊严、人格等抽象事物存在，是因为在现实生活中可以评价一个现象是否正义，可以感知自己是否有尊严，可以追求人格的完整性，并且在群体中对这些意义形成相对共识。自由意志作为一个政治学、哲学和法学上的概念，大家认可它、使用它，甚至以它作为前提构建了我们社会的伦理与法律，所以它是存在的。

第二，逻辑存在。从逻辑上来说，如果我们能证明儿子是存在的，那么儿子的父亲便是存在的。在这里，自由意志很像一个可能存在的父亲；我们在今天如果能寻找到他的儿子，便可以证明自由意志存在。那么自由意志的儿子是谁？是今天绝大部分的法律、政治制度、维系社会运作的规则与基石。请各位想一想：人为什么需要且必须要有选择权？如果我们的选择不自由，选择的权利有什么意义？又或者说，我们为什么要对自己做出的事情负责？如果一切都是必然、命中注定，为什么是我负责，而不是命运负责、上帝负责、这个世界负责？恰恰因为人是可以自由选择的，所以人必须要为自己的行为负责。

第三，价值存在。一个有自由意志存在的世界更美好。自由意志代表人类挑战必然性的意愿与可能，它不仅要求我们对自己负责，更引导我们反思自己的行为、筛选外在给我们的信息，更引导我们挑战社会既有的规则、改变这个世界。如果我们否认自由意志的存在，认为每个人的人生路径都是被决定好的，我方不能想象人还有什么动力进行思考、做出改变。

今天我方并不想否认外在的客观因素、历史的进程会对人产生很强大的影响，它们也是实实在在存在的。然而就算在这些巨大的压力影响下，我们依旧存在着打破必然性影响的可能。借由自由意志，我们得以为自己负责，与众神决裂，同命运抗争。谢谢各位。`,
          `Thank you, Chair. Hello, everyone. Whether free will exists is a question that has been argued for thousands of years: Is my life arranged by fate? Can I resist it? This is the core of ancient Greek tragedy. Is there room for human beings to choose freely? This was the old theological dispute, and it is still studied by scientists today: are our thoughts and actions determined in advance by fixed mechanisms in the brain, or even by gut bacteria, or is there still a possibility of breaking those determinations?

Drawing on philosophy and science, we propose a definition: free will is the human possibility of challenging necessity. We affirm that free will exists, for three reasons.

First, conceptual existence. The word “free will” does not describe an entity; it describes an abstract concept. How do we decide whether an abstract concept exists? We look at whether the phenomenon it represents, the state it describes, and the meaning it carries actually exist. We say that justice, dignity and personhood exist because in real life we can evaluate whether a situation is just, feel whether we have dignity, pursue the integrity of personhood, and reach a relative consensus on these meanings within a community. As a concept in politics, philosophy and law, free will is recognized, used, and even presupposed in the construction of our ethics and law. Therefore it exists.

Second, logical existence. Logically, if we can prove that the son exists, then the son’s father exists. Free will is like a possible father; if we can find his son today, we can prove that free will exists. Who is the son of free will? It is the greater part of our legal and political systems, the rules and cornerstones that keep society running. Think about it: why do people need, and why must they have, the right to choose? If our choices are not free, what meaning does the right to choose have? Or why should we be responsible for what we do? If everything is necessary and fated, why is it I who am responsible, rather than fate, God, or the world? Precisely because human beings can choose freely, they must answer for their actions.

Third, value existence. A world with free will is a better world. Free will represents humanity’s will and possibility to challenge necessity. It asks us not only to answer for ourselves, but also to reflect on our conduct, filter the information the world gives us, challenge existing social rules and change the world. If we deny free will and hold that every person’s path is decided in advance, I cannot imagine what motive anyone would have to think or to change anything.

We do not deny that external objective factors and historical processes exert a powerful influence on people; they are utterly real. Yet even under that immense pressure, the possibility of breaking the influence of necessity still exists. Through free will, we can answer for ourselves, break with the gods, and struggle against fate. Thank you.`,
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
      '4:00',
      [
        turn(
          'neg',
          `谢谢主席，大家好。看对方今天的定义，一件事物的存在与否，在您方看来就是“挑战必然性”的可能与否。但只要有一点点可能，它不必然不存在，您方就得证。可事实是这样吗？

第一，您方说概念上存在。今天讨论一个辩题，当然是在说某个概念存在不存在；但照您方的意思，但凡这个概念被提出来、写在辩题上的那一刻起，正方就得证了吗？想必这样粗浅的结论，不是我方今天想听到的。

第二，您方说“可能存在儿子”，提出法律可以是自由意志的产物。我方觉得没问题：相信有自由意志的人，和相信没有自由意志的人，法律观念是不一样的。相信有自由意志，每个人要对自己行为负责；可在我方看来，如果你相信没有自由意志，人的行为受外界因素影响，我们同样可以有法律——因为我们需要通过改善外界环境、加强对一个人的积极影响，来矫正他的行为。所以在您方看来，法律纯粹是以牙还牙、以暴制暴；在我方看来，法律是矫正和教育。单纯有法律这一点，也不能推出您方的论点。

第三，您方说价值层面上相信更好。可价值层面上究竟谁好谁坏，待会儿自有公论。

我方认为自由意志不存在。首先把定义搞清楚：自由意志，指的是一个人的主观能动性能否突破客观环境给他带来的枷锁和束缚。对方也认同，在科学上论证不出来。那接下来就是一个论证责任的问题。今天我方当然知道要举证，可您方要提出一个能动性机理，证明自由意志如何独立于客观影响之外，而不是随便找一个行为的结果、双方各自穷举影响这个结果的因素。举例来说，我今天打了我们二辩一下，您方要搞清楚是什么样的主观能动性让我打了我们二辩，而不能说“我们双方不能穷举这个结果”，因此诉诸无知，说“他们可能是通过自由意志打了我二辩一下”。这不行。因为从逻辑层面上，我们没有办法穷尽一切结果来证“无”，所以“有”可证、“无”不可证；今天的证明方法应该是：您方提出机理，我方反对；如果我方反对无效，您方得利；我方打破您方的反对，我方成功。

再来看论点。第一，从实然层面上，自由意志可能不存在。从个体层面上来说，脑科学、心理学等诸多现代科学的发展，已经证明了过去我们很多认为是主观自由意志做出的选择，不过是为客观环境所改变。认知心理学指出，如果一个人有自由意志，那他必须首先要有意识；如果你没有办法意识到你的行为，你就无法支配你的行为。然而根据加州大学本杰明·利贝特教授的后知后觉研究，人在做出具体动作选择的几百毫秒之前，大脑就已经发出了化学信号的指令。所以早在我们意识到要做出这个行为之前，我们的行为就已经被决定了。当然，当代科学还无法准确解释所有的精神活动，但越来越多的证据表明，像抑郁症这些过去所谓的自由意志问题，本质上其实都是被客观环境所影响的。

第二，从价值层面，否认自由意志的存在，才能令人在智慧的道路上更进一步。承接对方的价值：一个实然层面上无法被证实的虚伪世界，可以给你带来“命运尽在掌控”的幻觉，也可以给你带来心灵的慰藉；可在我方看来，真实了解这个世界才是价值的基础。世界的实质，绝不会因为你拒绝正视它的真实形象而产生偏移。的确，如果今天自由意志不存在，确实代表着人没有办法主动决定命运的空间，从情感上可能难以接受。然而唯有接受了自由意志不存在的事实，人才能够真正了解这个世界、理解世界，从而完成智慧的升华。毕竟真善美，真是排在善和美之前的第一位。谢谢大家。`,
          `Thank you, Chair. Hello, everyone. Look at the affirmative’s definition: in your view, whether something exists is simply whether it is possible to “challenge necessity.” As long as there is the slightest possibility that it does not necessarily not exist, you win. But is that really so?

First, you say it exists conceptually. When we debate a motion, of course we are discussing whether a concept exists. But on your account, the moment the concept is raised and written on the motion paper, the affirmative has already won. I doubt that is the shallow conclusion this final deserves.

Second, you say “the son may exist,” and offer law as a product of free will. We have no problem with that: people who believe in free will and people who do not have different conceptions of law. If you believe in free will, each person must answer for his conduct. But in our view, if you believe there is no free will, behavior is shaped by external factors, and we can still have law — because we need to improve the external environment and strengthen positive influences in order to reform behavior. So in your eyes law is purely retaliation, an eye for an eye; in ours it is correction and education. The mere existence of law does not establish your case.

Third, you say believing in free will is better on the value level. But which side’s values are better will be settled later.

We hold that free will does not exist. First, let us be clear about the definition: free will concerns whether a person’s subjective agency can break through the shackles and constraints that the objective environment places on him. The other side agrees that science cannot prove it. Then the question becomes one of burden of proof. Of course we know we must argue our case, but you must offer a mechanism of agency — an account of how free will operates independently of objective influence — rather than pointing at some result and having both sides list the factors that produced it. For example, if I hit our second speaker today, you must identify the subjective capacity that made me do it. You cannot say, “Neither side can exhaust all the causes,” and then appeal to ignorance: “Perhaps he hit the second speaker through free will.” That will not do. Logically, we cannot exhaust every result in order to prove the negative; the positive is provable, the negative is not. The proper method is: you propose a mechanism, we rebut it; if our rebuttal fails, you win; if we break your objection, we succeed.

Now the arguments. First, empirically, free will may not exist. At the individual level, neuroscience, psychology and other modern sciences have shown that many choices we once took to be exercises of free will are in fact shaped by the objective environment. Cognitive psychology holds that if a person has free will, he must first be conscious; if you cannot be aware of your behavior, you cannot control it. Yet according to the post-hoc research of Professor Benjamin Libet at the University of California, hundreds of milliseconds before a person makes a concrete movement, the brain has already issued a chemical command. So before we are aware of deciding, our behavior has already been decided. Contemporary science cannot yet explain all mental activity, but more and more evidence shows that conditions such as depression, once attributed to free will, are essentially shaped by the objective environment.

Second, on the value level, denying free will is what allows a person to advance on the path of wisdom. To borrow your value: a false world that cannot be verified may give you the illusion that fate is in your hands, and may bring comfort. But in our view, truly understanding the world is the foundation of value. The reality of the world will not shift because you refuse to face it. Admittedly, if free will does not exist, then human beings lose the space to decide their fate on their own; emotionally that is hard to accept. Yet only by accepting the fact that free will does not exist can a person truly know and understand the world, and complete the ascent of wisdom. After all, among truth, goodness and beauty, truth comes first. Thank you.`,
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
      '9:00',
      [
        turn(
          'neg',
          '我想先确认：今天您方说自由意志存在，是说它作为一个科学事实存在，还是说我们应该认为、相信它存在？',
          'Let me first confirm: when you say free will exists, do you mean it exists as a scientific fact, or that we should believe in it?',
        ),
        turn(
          'aff',
          '作为一个抽象概念，它存在；同时我们也倾向于认为这种价值应该存在。两者我们都论证。',
          'As an abstract concept, it exists; and we also incline to the view that this value should exist. We argue both.',
        ),
        turn(
          'neg',
          '那在事实层面，您方论证的是它作为一个抽象概念存在，对不对？您有没有论证过，人的主观能动性能够超越客观因素对我们的制约？从科学道理上，您打算怎么论证？',
          'So on the factual level, you are arguing that it exists as an abstract concept, correct? Have you argued that human subjective agency can transcend the constraints of objective factors? How would you argue that scientifically?',
        ),
        turn(
          'aff',
          '从科学实验上，我们双方都没有办法对证。但这不代表自由意志不存在，只能说明科学暂时没有给出完整答案。',
          'In scientific experiments, neither side can verify it. But that does not mean free will does not exist; it only means science has not yet given a complete answer.',
        ),
        turn(
          'neg',
          '一个科学概念，如果您不能论证它在科学上存在，只给一个现象起个名字叫“自由意志”，这不算论证。人脑今天像电脑一样，在您方看来，电脑有自由意志吗？',
          'If you cannot show that a scientific concept exists scientifically, simply giving a phenomenon the name “free will” is not an argument. The human brain is like a computer today; in your view, does a computer have free will?',
        ),
        turn(
          'aff',
          '电脑没有。但人脑不是电脑，人有反思、有判断，不能因为找不到一个“自由意志分子”，就说自由意志不存在。',
          'A computer does not. But the human brain is not a computer; humans can reflect and judge. You cannot say free will does not exist merely because you cannot find a “free-will molecule.”',
        ),
        turn(
          'neg',
          '那您就必须从科学上说清楚人脑和电脑到底哪里不一样。否则，“自由意志”只是您给一个尚未解释的现象起的名字。',
          'Then you must explain scientifically exactly how the human brain differs from a computer. Otherwise “free will” is just a name you give to a phenomenon you have not explained.',
        ),
        turn(
          'aff',
          '我们不是给现象起名字，而是在说：自由意志作为法学、伦理学的概念，已经在现实中起作用。事实层面科学暂时无法裁决，不等于概念层面没有意义。',
          'We are not naming a phenomenon; we are saying that free will, as a juridical and ethical concept, already does work in reality. The fact that science cannot yet adjudicate the factual level does not mean the conceptual level is meaningless.',
        ),
        turn(
          'aff',
          '换我问您：尼斯湖水怪存不存在，需不需要辩论？',
          'Let me ask you: does the Loch Ness monster exist, and does that question need a debate?',
        ),
        turn(
          'neg',
          '您可以辩论，也可以举出任何证据；但最直接的办法，是把湖水抽干，看看里面到底有没有。',
          'You can debate it and present evidence; but the most direct way is to drain the lake and see whether it is there.',
        ),
        turn(
          'aff',
          '所以您也承认，事实问题最终要靠科学验证，不是靠辩论。那自由意志的科学实验标准，在现实生活中可能做出来吗？我要找两个一模一样的人，在一模一样的生存环境里，做出不一样的选择。这样的实验条件，怎么可能创造出来？',
          'So you agree that a factual question is ultimately settled by scientific verification, not by debate. But is the scientific test for free will even possible in real life? I would need two identical people, in an identical environment, making different choices. How could anyone create those conditions?',
        ),
        turn(
          'neg',
          '绝对平滑的世界也不存在，但不妨碍我们通过物理了解运动。自由意志也一样：实验条件不完美，不代表我们不能从逻辑上追问它的机理。',
          'A perfectly frictionless world does not exist either, and that does not stop us from understanding motion through physics. The same goes for free will: imperfect experimental conditions do not excuse us from asking how it works logically.',
        ),
        turn(
          'aff',
          '可自由意志这个概念本身是反根据的：只要我找出一个根据，它就不是自由意志了。所以在逻辑上，它不可能被证明。',
          'But the very concept of free will is anti-cause: the moment I find a cause for it, it is no longer free will. So it cannot be proved logically.',
        ),
        turn(
          'neg',
          '我们说的是它独立于客观环境之外，不是“没有任何原因”。而且，言论自由可以受外力影响，有些话就是不能说；这能证明言论自由不存在吗？外在影响存在，不能证明自由意志不存在。',
          'We are talking about independence from the objective environment, not about having no cause at all. Freedom of speech can be affected by external forces; some things cannot be said. Does that prove freedom of speech does not exist? The existence of external influence does not disprove free will.',
        ),
        turn(
          'aff',
          '单纯有外力存在，确实不能否认自由意志。所以今天我们要论证的是：在外力存在的情况底下，人类仍然可以做出一些不一样的选择。',
          'The mere existence of external forces indeed cannot disprove free will. So what we need to show today is that, even with external forces present, human beings can still make some different choices.',
        ),
      ],
    ),
    stage(
      'cross-two',
      'cross',
      '陈词二与质询二',
      'Second constructives and cross',
      '正方二辩陈词、反方三辩质询 · 反方二辩陈词、正方三辩质询',
      'Affirmative second constructive and negative third cross; negative second constructive and affirmative third cross',
      '13:00',
      [
        turn(
          'aff',
          `谢谢主席。我负责任地讲自由意志到底存不存在。这个逻辑代表一件事情：只要我方举得出一个例子，自由意志存在，那它必然存在。讲白一点，今天他们说“天下乌鸦一般黑”，我要证明有一只白乌鸦，怎么办？我抓一只白的出来就行了。那我方是不是可以大方地说：我们四位辩手来打这场比赛，通通都是自由意志，所以自由意志存在？没办法，这个题目不是用这种“正有不正无”的举证责任方式就能解决的。

再来，对方说从科学上看脑波。脑波研究我方看过，可惜您方资料没有看全。脑波研究充其量只是解释了意志流动可能受影响，或者自由意志可以被测出来；这不代表自由意志不存在，只代表它被别的东西影响。它的理论基石只是告诉我们：可能有别的外力能影响自由意志，但它没有告诉我们自由意志不存在。所以这个论证，您方后续还要继续举证；没有继续举证，您方在科学实然层次上也论证不出来。

再打一层。您方说科学，但科学从来没有百分百。我们从来不敢说一个科学是百分百；牛顿提出的力学，后来被量子力学推翻了。为什么？因为科学从来没有办法证明一件事情是唯一真理。您方说“真”在前面，真的意思是什么？保持所有事情我们都得怀疑。那我们两方都怀疑：您方觉得有外界影响，我方觉得有自由意志，实然层面压根比不出来。

就算您方要我硬提一个例子：明尼苏达州有一对双胞胎，曾经被做过自由意志的实验。双胞胎在生理学上面是最接近、最可能控制变异的：基因一样，环境一样，玩具一样，选择一样，衣服一样，结果他们有 30% 的几率选择不同。我们尽可能控制所有变量，不就证明了这 30% 是人自由意志的展现吗？纯粹就只是外力可能让我们展现得多、展现得少，就只有这样。

所以双方今天要论证的东西，反方论证的跟我们的题目不冲突：他们只是想论证，除了自由意志之外还有其他东西，没有达到我方的命题。我方只告诉你：自由意志存在，就够了。

再讲个例子：为什么辩论我们不谈实然层次的问题？因为实然层次是可以用实验、理论探索去解决的。今天我们说尼斯湖水怪存不存在，抽干水啊；在这里辩论有什么用？我辩赢了或输了，对事实没有任何改变。所以今天双方要讨论的，从来都不是实然层次——讨论不出来，没有意义——而是应然层次：自由意志存在与不存在，对我们的人生、对我们的相信有什么影响？这才是今天讨论的关键。谢谢。`,
          `Thank you, Chair. I will speak responsibly to whether free will exists. Your logic means this: as long as we can produce one example, free will exists, and therefore it necessarily exists. To put it plainly, they say “all crows are black.” If I want to prove there is a white crow, what do I do? I catch one white one. May we then say, generously: the four of us came to debate this match, all of it is free will, therefore free will exists? No. This motion cannot be settled by that kind of “the positive is provable, the negative is not” burden of proof.

Next, you talk about brainwaves. We have read the brainwave research; unfortunately you have not read all of it. Brainwave research at most explains that the flow of the will may be influenced, or that free will can be measured. That does not mean free will does not exist; it means it is influenced by something else. Its theoretical foundation only tells us that some external force may influence free will; it does not tell us that free will does not exist. So you must continue to argue that point. Without further argument, you have not established anything on the empirical level either.

Let us go one layer further. You invoke science, but science is never one hundred percent. We never dare say any science is one hundred percent; Newton’s mechanics was later overturned by quantum mechanics. Why? Because science can never prove that a proposition is the only truth. You say “truth” comes first. What does truth mean? It means we must doubt everything. Then let us both doubt: you think external influence exists, we think free will exists; on the empirical level, the two cannot be compared at all.

Even if you force me to give an example: in Minnesota, a pair of twins was once used in a free-will experiment. Twins are physiologically the closest we can get, the best way to control variation: same genes, same environment, same toys, same choices, same clothes. Yet they made different choices about thirty percent of the time. We controlled every variable we could — does that not show that this thirty percent is the manifestation of human free will? Purely, external forces may make it manifest more or less; that is all.

So what the two sides must argue today is this: the negative’s argument does not conflict with the motion. They only want to show that, besides free will, other things also exist. They have not reached our proposition. We tell you simply: free will exists, and that is enough.

One more example: why do we not discuss the empirical level in debate? Because the empirical level can be explored through experiment and theory. Whether the Loch Ness monster exists — drain the lake. What use is debating it here? Whether I win or lose the debate does not change the fact. So the question we must discuss today is never the empirical level — it cannot be settled and has no meaning — but the normative level: what difference does the existence or nonexistence of free will make to our lives and to what we believe? That is the key. Thank you.`,
        ),
        turn(
          'neg',
          '第一个问题：您方认为讨论实然层面完全没有意义，请问政策辩论中讨论解决力，是不是在讨论事实上能不能把税收上来？这有没有意义？',
          'First question: you say discussing the empirical level is completely meaningless. In policy debate, is discussing solvency not a discussion of whether a tax can actually be collected? Does that have meaning?',
        ),
        turn(
          'aff',
          '意义不一样。政策辩论之所以可以做实然讨论，是因为两个政策结果都可能发生；可尼斯湖水怪存不存在，你可以直接验出来。',
          'The meaning is different. Policy debate can discuss empirical questions because both policy outcomes can occur; but whether the Loch Ness monster exists can be directly verified.',
        ),
        turn(
          'neg',
          '第二个问题：您刚说双胞胎在相同环境下有 30% 做出不同决定。您是想主动论证这 30% 的不同是由自由意志决定的，还是您不知道它由什么决定，所以以为它是自由意志决定的？',
          'Second question: you said the twins made different decisions thirty percent of the time in the same environment. Are you arguing that this thirty percent is caused by free will, or do you not know what causes it and therefore assume it is free will?',
        ),
        turn(
          'aff',
          '有一派科学家认为这 30% 是自由意志决定的。科学上，双方都可以举例子；当双方打平的时候，你不能直接拍板说自由意志不存在。',
          'One school of scientists holds that this thirty percent is determined by free will. Scientifically, both sides can offer examples; when the evidence is tied, you cannot simply rule that free will does not exist.',
        ),
        turn(
          'neg',
          '那我问您：抽象概念怎么证明它不存在？您判断一个抽象概念存在或不存在的标准是什么？',
          'Then let me ask: how do you prove that an abstract concept does not exist? What is your standard for judging whether an abstract concept exists?',
        ),
        turn(
          'aff',
          '价值。比如我说自由存在，所以我反推今天法律上负责的概念，来自我相信你能选择。这个概念可以被在生活当中引用、运用。',
          'Value. For example, I say freedom exists, and from that I infer that the concept of legal responsibility rests on the belief that you can choose. The concept can be invoked and used in life.',
        ),
        turn(
          'neg',
          '既然“自由意志”这个词在生活中可以讨论、可以运用，那它就不能说不存在；今天辩题里出现了这个词，正方就赢了吗？如果自由意志是一个谎言，谎言带来的安慰，为什么必然是好事？',
          'If the word “free will” can be discussed and used in life, then it cannot be said not to exist; and because the word appears in the motion, the affirmative wins? If free will is a lie, why is the comfort of that lie necessarily a good thing?',
        ),
        turn(
          'aff',
          '您不要给我扣帽子。抽象概念和事实判断是两个层次；事实判断双方比不出来，我们才往后谈价值。价值上，一个能让人承担、让人行动的概念，比一个让人把自己交给因果的概念更好。',
          'Do not put words in my mouth. Abstract concepts and factual judgments are two different levels. When factual judgment is tied, we move to value. In value, a concept that lets people take responsibility and act is better than one that hands them over to causation.',
        ),
        turn(
          'neg',
          `谢谢主席。对方同学今天三条逻辑，一条一条来破。

第一条逻辑叫“概念存在”。对方的潜台词是：一旦一个概念我们达成了共识，这个概念天然就存在。但是您方自己说了，尼斯湖水怪要证它不存在，前提是要把水抽干。尼斯湖水怪我们有共识吗？有。但尼斯湖水怪不能因为它有共识就证明它存在，一定要从事实上把水抽干才能判断。否则纯从概念上判，没有意义。第一条逻辑不成立。

第二条逻辑，对方告诉我说，从实然的角度，当今之所以能有法律、有制度、有一切能让人负责的行为，是基于自由意志的存在。可我方一辩已经驳斥过了：这不叫实然判断，这是顺着自由意志论和非自由意志论对法律的不同态度和理解。您方以责任的态度苛责之，我方追溯到教育和预防的效果，这两者不是一个概念。所以您方成立，不能否认我方不成立。

真正的实然考量是什么？是双方要比较实验结果，究竟哪个更为接近真、哪个更应该被我们采纳。对方同学今天的实验做得非常不高明，因为他们也知道，对于环境的全然模拟是不可能完全实现的；因此他们的证据只能够证明有我们忽略的环境因素，不能证明自由意志存在或不存在。

我方提出的实验是另一条路。20 世纪 80 年代，心理学家本杰明·利贝特第一次提出这样的方法：人的大脑皮层，有的部分管认知，有的部分管决策。自由意志存在的前提是，我一定要先能认知，然后才能决策。但是利贝特的实验发现，当一个行为发生的时候，是在不自觉的行为之下，行为已然做出，大脑皮层的认知部位才后知后觉地反映了。换言之，你自以为自己自主地做出了一个决策，之后大脑皮层的认知部分才后知后觉地赋予了你“自由意志存在”的幻觉。

因此这个实验有没有瑕疵？有。但对方不能只说“你方有一个不靠谱的证明”，就说双方实然层面打平。再看趋势：古时候我们人以为自由意志是全然存在的，外在环境不能够作用我心；可是随着心理学、生理学的发展，我们可以解码的东西越来越多，对抑郁症、心理疾病的认识越来越清晰。那您方要告诉我：剩下未解码的部分，和这些已解码部分有什么本质区别？如果不正，我们就应该相信实然层面上自由意志不存在。

最后进入对方最爱谈的价值部分。对方今天价值冲击量最高只有一个东西，叫“扛起身上的责任”，换言之只是善的范畴。而我方认为，当你有这样的智慧，能够破除对虚妄的执念，认清自由意志真的不存在的客观事实，你可以得到一个更高的东西，叫“真”。这在佛家的术语里叫菩提、叫般若、叫无上正觉。因为在此时，你能够真正看清世上的本质：没有其他的东西，只有因果。而这个真本身，就是比善更高的价值。谢谢。`,
          `Thank you, Chair. I will take the affirmative’s three lines of argument one by one.

The first is “conceptual existence.” Your implication is that once we reach a consensus on a concept, the concept naturally exists. But you yourself said that to prove the Loch Ness monster does not exist, the premise is to drain the lake. Do we have a consensus about the Loch Ness monster? Yes. But consensus does not prove that it exists; you must drain the lake and check the facts. Purely conceptual judgment is meaningless. The first line fails.

The second line: you say that, empirically, the fact that we have law, institutions, and practices that hold people responsible rests on the existence of free will. Our first speaker has already refuted this. This is not an empirical judgment; it is a difference between how free-will and no-free-will theories understand law. You demand accountability; we trace law to education and prevention. These are not the same concept. Your position can stand without disproving ours.

What is the real empirical comparison? Both sides must compare experimental results and ask which is closer to truth, which we should adopt. Your experiment is not well designed. You know that a complete simulation of the environment is impossible, so your evidence can only show that there are environmental factors we have overlooked; it cannot prove that free will exists or does not exist.

Our experiment takes another road. In the 1980s, the psychologist Benjamin Libet first proposed this method: parts of the human cortex handle cognition, parts handle decision. If free will exists, I must first be able to cognize, and only then decide. But Libet’s experiment found that when an action occurs, the action has already been carried out before conscious awareness; only afterward does the cognitive part of the cortex reflect it. In other words, you think you have made a decision autonomously, and only afterward does the cognitive cortex retrospectively give you the illusion that free will exists.

Does the experiment have flaws? Yes. But you cannot say, “Your proof is unreliable,” and therefore declare the empirical level tied. Look at the trend: in ancient times we thought free will existed entirely, and the external environment could not touch the mind. But with the development of psychology and physiology, more and more of our behavior can be decoded; our understanding of depression and mental illness is becoming clearer. So tell me: what essential difference is there between the undecoded remainder and the parts already decoded? If there is none, we should believe that, empirically, free will does not exist.

Finally, the value level you love to discuss. Your highest value is “shouldering responsibility” — in other words, only the category of goodness. We hold that when you have the wisdom to break the obsession with illusion and recognize the objective fact that free will truly does not exist, you can reach something higher: truth. In Buddhist terms, this is bodhi, prajna, supreme enlightenment. At that point you can truly see the essence of the world: there is nothing else, only causation. And this truth is itself a value higher than goodness. Thank you.`,
        ),
        turn(
          'aff',
          '谢谢主席。先请问对方一个辩题里的问题：您刚刚告诉我们，没有办法“证有计为无”，对吧？那我想请问，公平怎么证？公平实体不存在，按照你的说法，它是不是不存在？',
          'Thank you, Chair. Let me ask a question inside the motion: you just told us that one cannot prove a negative, correct? Then how do you prove fairness? Fairness is not an entity; on your account, does it not exist?',
        ),
        turn(
          'neg',
          '公平不是一个实体。如果你从实体意义上来理解公平，那当然不存在；我们是从行为来诠释它，比如我欠你一百块钱，还你一百块。',
          'Fairness is not an entity. If you understand fairness in an entity sense, then of course it does not exist; we interpret it through behavior, for example, I owe you a hundred yuan and return a hundred yuan.',
        ),
        turn(
          'aff',
          '那我问您：我昨天晚上觉得亚军可能有点低，就发个信息问大会主席，请问亚军有奖杯跟奖金吗？他回答我说没有。那时候理应我不该站到这台上来，或者应该消极打比赛。可为什么我现在那么拼命问你问题？我们不同的人生际遇，决定了你关心奖金而我不关心；但为什么我依然站在这里拼命问你问题？我也尝试了，我是出于自由意志站在这里的。',
          'Then let me ask you: last night I thought second place might be a little low, so I sent a message to the chair asking whether the runner-up gets a trophy and a prize. He said no. On that logic, I should not have come to this stage, or should have played badly. So why am I now fighting you so hard with my questions? Different life circumstances may explain why you care about the prize and I do not; but why am I still standing here, pressing you? I tried, and I am standing here by free will.',
        ),
        turn(
          'neg',
          '你的人生经历很独特。但独特不等于自由；每一个独特的结果，背后仍然有它的原因。',
          'Your life experience is unique. But uniqueness is not freedom; behind every unique outcome there are still causes.',
        ),
        turn(
          'aff',
          '如果每一样东西都能够被解释，那为什么会有“出于你”而不来？为什么会有独特的东西？理应教育出来的每一个人都是一样的。',
          'If everything can be explained, why is there a “you” who comes and a “you” who does not? Why is there anything unique? If education were all there is, everyone raised the same way would be the same.',
        ),
        turn(
          'neg',
          '那是因为你没有好好分析你和别人到底哪里不一样。你把“暂时没有分析出来”当成了“没有原因”。',
          'That is because you have not analyzed carefully how you differ from others. You mistake “not yet analyzed” for “having no cause.”',
        ),
        turn(
          'aff',
          '第二个问题：如果人是没有自由意志的，那为什么法律上会有故意杀人与过失杀人之别？按理说，结果来说都是杀人。',
          'Second question: if human beings have no free will, why does law distinguish intentional killing from negligent killing? In terms of result, both are killing.',
        ),
        turn(
          'neg',
          '因为我们认为，处置故意杀人以更严重的罪行，能够设置一个更好的外部性，彰显……简单说，是因为他的危险性更高，需要更多努力去改造他。',
          'Because we believe that punishing intentional killing more severely creates a better external deterrent, and demonstrates… put simply, because he is more dangerous and requires more effort to reform.',
        ),
        turn(
          'aff',
          '故意跟过失的区分依据，不是责任吗？如果不是责任，那为什么有的人用刀杀叫过失，有的人用刀杀叫故意？按照你所说的，应该控制刀具枪剑，而不是人。',
          'Is the basis of the distinction not responsibility? If not responsibility, why is one person’s killing with a knife negligent and another’s intentional? On your account, we should control the knife and the gun, not the person.',
        ),
        turn(
          'neg',
          '我们当然也控制刀具枪剑，但更要控制人。人没有自由意志，不代表他没有危险性；正因为他没有自由意志，我们才要更努力地找出是什么外部因素让他杀人，然后去改那些因素。',
          'Of course we also control knives and guns, but we control the person even more. A person without free will is not therefore harmless; precisely because he has no free will, we must work harder to find which external factors made him kill, and change those factors.',
        ),
        turn(
          'aff',
          '外在因素影响，就不叫自由了吗？今天老师教我认字，这是外在因素影响，请问我的言论自由因此受影响了吗？',
          'Does external influence mean freedom is gone? A teacher taught me to read; that is external influence. Has my freedom of speech therefore been affected?',
        ),
        turn(
          'neg',
          '老师教你认字，是给你能力，不是替你说话。你可以用这套语言去骂人，也可以用它去赞美；这个“用”的环节，才是你要证明的自由意志。可你至今没有告诉我们，这个“用”是怎么独立于你的经历、性格和环境的。',
          'A teacher teaching you to read gives you a capacity; it does not speak for you. You can use that language to insult or to praise. That “use” is where you must prove free will. But you have not told us how that use stands independent of your experience, character and environment.',
        ),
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
          `小结一下。到现在，对方在实然层面上只有两条论证：第一条叫“诉诸无知”，对一些明明不知道的东西，强行起个名字叫自由意志；第二条叫“诉诸自己”，换言之，我们四位辩手是有自由意志的，于是好像就有了自由意志。恕我直言，实然层面上的论证不可如此草率。除非你能提出一个明确的、自由意志如何作用于人做决定的机理，否则我方认为，对方没有任何可靠的论证。

第二，在应用层面上，对方认为一个概念在现实生活中能起到一定作用，于是就可以成为它真实的理由。他举出的唯一例子，是故意杀人和过失杀人。他说，离开自由意志，就没有办法区分。完全不对。为什么故意杀人判得长、过失杀人判得短？因为我们要知道，这个人的之前生活经历等等，他做出故意杀人这个行为代表什么？代表把他放出来之后，他的危险性比较高，因此在客观层面上，我们要付出更多的努力去改造他；而过失杀人则完全不必如此。现在法律惩罚不是我们的目的，我们的目的是预防、威慑以及最终的矫正。

如果自由意志是决定故意杀人和过失杀人的原因，那么请问：自由是不受干涉。按照对方的逻辑，这两个惩罚反而不可区分。因为你下次放出来之后会不会杀人，是由你自己决定、不受外界干涉、和你过去所经历的毫不相关。所以按照对方自己的逻辑，从概念上讲，自由意志依然是不存在的。谢谢大家。`,
          `Let me summarize. So far the affirmative has only two empirical arguments. The first is an appeal to ignorance: for something we plainly do not understand, they simply give it the name “free will.” The second is an appeal to themselves: we four debaters have free will, and therefore free will exists. Frankly, the empirical level cannot be argued so carelessly. Unless you can offer a clear mechanism by which free will operates in human decision-making, we hold that you have no reliable argument.

Second, on the applied level, you believe that if a concept does some work in real life, that makes it real. Your only example is the distinction between intentional and negligent killing. You say that without free will, the distinction cannot be drawn. That is simply wrong. Why is intentional killing punished more severely and negligent killing less? Because we need to know what this person’s prior life experience was, and what his intentional killing represents: it represents a higher risk once he is released. Therefore, objectively, we must expend more effort to reform him; negligent killing requires no such effort. Punishment is not our purpose; prevention, deterrence and eventual correction are.

If free will were what distinguishes intentional from negligent killing, then ask: freedom means non-interference. On your logic, the two punishments would instead be indistinguishable. Whether you kill after release is decided by you, free of external interference, and wholly unrelated to your past experience. So by your own logic, conceptually, free will still does not exist. Thank you.`,
        ),
        turn(
          'aff',
          `谢谢主席。记住对方刚刚说的一句话：他今天真的要论证“只要外在因素影响你，自由意志就不存在”。但如果我方要论证到有 1% 是由我们所决定的，那我方立场就得证。

我想请问：如果按 1% 论，法律上的惩处作用不会出现，您懂我为什么吗？因为如果 100% 由外在决定，我们约束了死刑，怎么还会有人依然冒险？对方可能说还有金钱因素；那我又再加另外一个惩罚，理应会减少更多的人。可是我们可以看到，法律上的刑罚调整，其实对实际犯罪并没有太大影响，尤其在贩毒这一层面。您方说的教育作用等等，都不可能完全控制我们的人类到底要做什么。这就是我方想要论证的 1%。

再来，您方告诉我们，有外在因素干涉，自由意志就不存在。可外在因素干涉，等同于自由意志不存在吗？很像我们的说话是由老师所教，这是外在因素影响；但等同于我们没有言论自由吗？不。言论自由依然存在，我们还是可以随心所欲地说话。今天我会根据对方说了什么，在场上有所呈现，但我也是依我的自由意志说出每一句话。如果按照对方推论，这一切都是命中注定，那我的反驳稿该说多少分钟，是不是由对方决定、由那个秒表决定？不。我有可能把所有时间用完，不留一分钟给我的结辩。这代表什么？代表我要说什么、我要说多长，是由我一个人决定的。

对方爱说 Libet 的实验，我就谈另外一个实验：当我们头脑里有个脑电波促使我们做出一些反应的时候，这个反应是可以被打断的。他没有下任何明确关于自由意志的结论，但他说，很可能自由意志不是我们过去想象的毫无存在。比如我刚刚原本想走到台中间来，但我决定站在这边；我能打断我自己的行为，为什么自由意志又不存在呢？

再说最后一个小故事。这次比赛之前，我方有邀约对方陪我们打友谊赛、进行模拟，可是他方不得空。那时候我很客气地说了一句：希望我能够熬到决赛，来跟你们碰上，当对手。我走到这里了。我凭的是什么？自由意志。谢谢。`,
          `Thank you, Chair. Remember what the other side just said: they really want to argue that whenever external factors influence you, free will does not exist. But if we can show that even one percent is decided by us, our position is established.

Let me ask: on the one-percent view, the deterrent effect of law would not exist. Do you see why? If everything is one hundred percent externally determined, then after we restrict the death penalty, why would anyone still take the risk? You may say money is another factor; then add another punishment, and it should reduce the number of offenders further. Yet we can see that adjustments in legal penalties have little effect on actual crime, especially in drug trafficking. Your talk of education and so on cannot fully control what human beings actually do. That is the one percent we want to establish.

Next, you tell us that whenever external factors interfere, free will does not exist. But does external influence really equal the nonexistence of free will? Our speech was taught by teachers; that is external influence. Does it mean we have no freedom of speech? No. Freedom of speech still exists; we can still say what we want. Today I respond to what the other side says, but I also say every sentence by my free will. On your inference, all of this is predestined; then how many minutes my rebuttal should last would be decided by the other side, by the stopwatch. No. I could use up all the time and leave not one minute for my closing. What does that show? It shows that what I say and how long I speak are decided by me alone.

You love to cite Libet’s experiment; let me cite another one. When a brainwave in our head prompts us to make a response, that response can be interrupted. Libet drew no definite conclusion about free will, but he said it is very possible that free will is not as entirely absent as we once imagined. For example, I originally wanted to walk to the center of the stage, but I decided to stand here. If I can interrupt my own behavior, why does free will not exist?

One last small story. Before this tournament, we invited the other side to play a friendly practice match with us, but they were unavailable. I said, very politely: I hope I can survive to the final and meet you there as an opponent. I have walked here. On what? On free will. Thank you.`,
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
      '7:30',
      [
        turn(
          'aff',
          '您方说自由意志不存在，那么我们为什么要对自己的行为负责？您方说都让社会负责，那为什么惩罚的又是我们自己？',
          'You say free will does not exist. Then why should we be responsible for our behavior? You say let society take responsibility; then why is it we who are punished?',
        ),
        turn(
          'neg',
          '惩罚的是你，但不是惩罚你的主观意识；惩罚的是你作为一个客体，接受所有客观因素做出的一个结果。这不是惩罚你的自由意志。',
          'You are punished, yes, but not your subjective consciousness. You are punished as an object receiving the result produced by all the objective factors. That is not punishing your free will.',
        ),
        turn(
          'aff',
          '那您方有没有穷举出所有的变量？您方都知道吗？自由意志的空间在哪里？如果照您方说法，全部都是惩罚社会、矫正社会，个人没有任何意义，他没有办法从自主观点做出任何改善。',
          'Have you exhausted every variable? Do you know them all? Where is the room for free will? On your account, we would only punish and correct society; the individual would have no significance and could make no improvement from his own point of view.',
        ),
        turn(
          'neg',
          '我方态度就是：人不需要为行为负责，需要负责的只有现象。',
          'Our position is simple: the person does not answer for the behavior; only the phenomenon answers.',
        ),
        turn(
          'aff',
          '如果需要惩处的是现象，那今天所有罪犯都不应该再关在监牢里，应该是社会去适应他们，因为他们的父母生了他们出来。',
          'If it is the phenomenon that must be punished, then no criminal should be put in prison; society should adapt to them, because their parents gave birth to them.',
        ),
        turn(
          'neg',
          '我们惩处的不是罪犯，是罪犯的犯罪行为。',
          'We punish not the criminal but the criminal act.',
        ),
        turn(
          'aff',
          '那要追溯到最上面哪一个外在因素影响最大，我们就去惩处那一个。可见这个罪犯会被生下来犯罪，是因为他有妈？',
          'Then trace it back to the largest external factor and punish that. So this criminal was born to commit crimes because he has a mother?',
        ),
        turn(
          'neg',
          '犯罪是综合性的原因。所以我们不管要从教育入手，从犯罪分子本人入手，还是从多个角度入手。',
          'Crime has composite causes. So we work through education, through the offender himself, and from many angles at once.',
        ),
        turn(
          'aff',
          '您方究竟能不能从逻辑上证明，哪一项因素是独立于客观因素之外的“自由意志”？如果您论证自由意志不存在，那我不需要负任何责任，任何原因负责都好，不应该是我。照您方推导，我杀人我没错，社会、世界的错。',
          'Can you logically prove which factor is the “free will” that stands independent of objective factors? If you prove free will does not exist, then I need not answer for anything; whatever cause is responsible, it should not be me. On your inference, if I kill, I am not wrong; society or the world is.',
        ),
        turn(
          'neg',
          '坦白讲，人不需要为自己的行为负责，那就是反方的立场本身。你把我方立场推到一个荒谬的极端，不能论证我方荒谬。',
          'Frankly, that the person need not answer for his behavior is the negative position itself. Pushing it to an absurd extreme does not refute it.',
        ),
        turn(
          'aff',
          '您方的价值就是：所有决定都是我这个人的自由意志可以选择，所以做出任何不好的东西都要责备这个人、审判这个人。这是您方倡导的价值吗？',
          'Your value is this: every decision is chosen by my free will, so anything bad must be blamed on and judged against this person. Is that the value you advocate?',
        ),
        turn(
          'neg',
          '我们惩罚个人，不是惩罚社会。那请问您：社会完全不需要为个人的犯罪行为负责，对不对？明朝末年那些居民造反，有些人说：你们尽管饿了，为什么居然要造反、居然要行恶？这就是您认为社会不应该对每一个人的行为负责的美好世界吗？',
          'We punish the individual, not society. Then tell me: does society bear no responsibility at all for individual crime? In the late Ming, when people rebelled, some said: “Even if you are starving, why rebel? Why do evil?” Is that the beautiful world in which society bears no responsibility for anyone’s behavior?',
        ),
        turn(
          'aff',
          '我方承认，有时候社会会影响，但它只影响自由意志表达的多还是少。您方的矫正，我方可以认同；但本质上面，为什么对一个人负责任，不是只苛责社会责任？原因就来自于他能选择做跟不做。',
          'We concede that society sometimes influences people, but it only affects how much free will is expressed. We can agree with your correction; but fundamentally, why hold the person responsible rather than blame only society? Because he can choose to do or not to do.',
        ),
        turn(
          'neg',
          '教育有没有用？如果教育有用，你为什么还说他的意志是自由的？有自由意志，意味着自由意志独立于客观因素之外。今天我苦口婆心劝你不要杀人，如果你相信有自由意志，你是不是会不听我这番劝，继续杀人？教育的意义在哪里？',
          'Does education work? If education works, why do you still say his will is free? Free will means it stands independent of objective factors. Today I earnestly urge you not to kill. If you believe in free will, will you ignore my urging and keep killing? Where is the meaning of education?',
        ),
        turn(
          'aff',
          '在我们的世界里面，自由意志存在，不代表它不可能被限缩。如果今天社会限缩了我自由意志的发挥，那么这个社会也需要负责。所以我们的世界里面，社会跟自由本人都要负责。可能在您方的世界里面，个体完全不需要负责，都是月亮的错。',
          'In our world, the existence of free will does not mean it cannot be limited. If society limits the exercise of my free will, then society is also responsible. So in our world, both society and the free individual answer. In your world, perhaps the individual bears no responsibility at all; everything is the moon’s fault.',
        ),
        turn(
          'neg',
          '教育出来的是不同的人的时候，这就是体现自由意志所在。可我要继续追问：当我今天强奸了的时候，我能不能够说，都是那一晚的月色太美、容我太美？',
          'When education produces different people, that is where free will shows itself. But let me press: if I commit rape today, can I say it was all because the moonlight that night was too beautiful, and I was too beautiful?',
        ),
        turn(
          'aff',
          '不是教育 100% 有错，是教育加上其他一切我们可以穷举的所有因素。人类在做的是什么？因为我们相信人没有自由意志，所以我们努力去发掘究竟什么东西可以影响你。可如果人有自由意志，我们努力去发掘那么多归因干什么？',
          'It is not that education is one hundred percent at fault; it is education plus every other factor we can enumerate. What are human beings doing? Because you believe there is no free will, you work hard to discover what influences a person. But if people have free will, why work so hard to find all those causes?',
        ),
        turn(
          'neg',
          '我们既归因到教育，也归因到个人。社会有影响，个人自由意志是不是也有影响？您方自由意志最大的问题：因为它是自由的，所以外界没办法影响它。',
          'We attribute the act both to education and to the individual. Society has influence; does the individual’s free will also have influence? The greatest problem with your free will is this: because it is free, the outside world cannot affect it.',
        ),
        turn(
          'aff',
          '谈言论自由的时候，是不是说有些东西其实我们不能够随意辱骂别人，还是有边界的？所以我总结一下：在实然层面，对方并没有办法举出任何实然上有效的证据；在应然层面，充其量您方得威慑的效果，我方得教育和矫正的效果。您方比一比，除了一个虚妄的幻想，您方还有任何利益吗？',
          'When we talk about freedom of speech, do we not say that some things cannot be freely said, that there are still limits? So let me sum up: on the empirical level, you have produced no empirically valid evidence; on the normative level, at most you get deterrence, while we get education and correction. Compare the two: apart from a vain illusion, what benefit do you have left?',
        ),
        turn(
          'neg',
          '教育如果不考虑它最后出来的结果，也叫教育吗？同样的教育出来，为什么随机性这么大？是不是个人在里面起了非常重要的作用？所以我方从来没有说教育没有用，而是在说，教育是规范，自由意志自由的程度到哪里。在我方的立场里面，两者都有用，也证明了为什么威慑力有效果。而在您方的世界里面，不只是惩处变成了没有用，连爱也没有用了，因为一切都是模板刻出来的。只要我站在您方那个位置，那么我一定也能够得最佳辩手，每一个人的思维就变成了这样子。你觉得这是合理的世界吗？',
          'If education ignores the outcome it produces, can it still be called education? Why is there so much randomness among people who receive the same education? Does the individual not play an important role? We never said education is useless; we said education is a norm, and free will determines the degree of freedom. On our position both are useful, which is also why deterrence works. In your world, not only punishment but even love becomes useless, because everything is cut from a template. If I stood in your position, I would necessarily also become the best debater; everyone’s thinking would become like that. Do you think that is a reasonable world?',
        ),
      ],
    ),
    stage(
      'closing',
      'closing',
      '总结陈词',
      'Closings',
      '反方四辩结辩 · 正方四辩结辩',
      'Negative fourth and affirmative fourth closings',
      '7:00',
      [
        turn(
          'neg',
          `对方首先说，没有定论的科学不值得辩论。我方不认为。即使没有实验定论的科学，也值得辩论，因为我们可以通过逻辑的推演，看谁更接近真、谁更接近这个世界的真相。

实然层面，我方提出了 Libet 的实验，对方说这个实验不完美。不完美，能不能完全否认这个结论？没关系，我方接受您方提出逻辑证明，证明自由意志的机理是什么。但是您从头到尾只告诉我：我的话没有完全决定你的事情，你昨天接到的电话没有完全决定你今天的事情。当然，任何一个客观因素都不可能单独决定；但有无数个、N 个、无穷个客观因素，其实决定了你今天。你每提出一个你不知道的，我就可以给你提出一个客观因素，与你的行为有因果关系。所以，只要你不能在逻辑上推演出来，在所有客观因素之外，自由意志仍然有一个作用的余地和空间，你方实然层面就不可以。在这个层面，反方更接近实然层面的真。

应然层面，谁的世界会更好？对方说了半天，就是一个法律进步的观念：这个人做出了犯罪的行为，完全是他自己的选择，他本可以不这么选。他非常穷，可能生下来就有一些暴力因子，没有接受过教育，从小在贫民窟，一切东西把他逼到了最后那个时刻；你站在那里制止他：你本来可以不这么选，我就要惩罚你的自由意志。这是一个落后的观念。

我方的观念是：没有自由意志，这些事情是种种客观因素造成的。虽然我们不能通过改变惩罚一个原则，就让他变得完全不犯罪，因为那有无穷大的客观因素；但至少我们知道，没有自由意志，我们可以去寻找，到底是哪些客观因素造成了他今天的犯罪：是不是基因的问题，是不是情绪的问题，是不是社会建构的问题……这些东西我们都可以着手去改。我们也可以用刑罚，但刑罚并不是改变他的自由意志，而是把刑罚的改变当作一个客观因素的改变，让他不自由地产生一个顺应结果的结果。

所以，无论是故意杀人还是过失杀人，这两个东西都不能论证自由意志；只不过是客观的不同因素，导出了两个看上去不同的、都不主观自由的结果而已。

我方还有什么好处？我方刚才说了，我方价值更文明、更进步，还会更努力改好客观环境。最后一个：当我们认识到没有主观的自由意志，我们才会更努力去接近科学当中的真。以前我们看到抑郁症患者，指着他说“你为什么不想开点儿”；如果真的都是自由意志，谁又去发掘出他脑中激素的不平衡？他真的没有办法靠自己。谢谢大家。`,
          `The affirmative begins by saying that science without a settled conclusion is not worth debating. We disagree. Even science without an experimental consensus is worth debating, because through logical inference we can see whose account is closer to the truth, closer to the way the world really is.

On the empirical level, we offered Libet’s experiment. You say it is imperfect. Does imperfection completely defeat the conclusion? Very well; we accept that you may offer a logical proof of the mechanism of free will. But from beginning to end you have only told me: my words did not completely determine what you did; the phone call you received yesterday did not completely determine what you did today. Of course no single objective factor can determine a person alone. But countless, innumerable objective factors do determine you today. For every factor you say you do not know, I can name an objective factor causally related to your behavior. So as long as you cannot logically demonstrate that, beyond all objective factors, free will still has room to operate, you have not established the empirical level. On this level, the negative is closer to the truth.

On the normative level, whose world is better? After all this time, your position is a backward conception of legal progress: this person committed a crime entirely by his own choice; he could have chosen otherwise. He is very poor, perhaps born with violent tendencies, never educated, raised in a slum; everything drove him to that final moment. You stand there to stop him: “You could have chosen otherwise; I will punish your free will.” That is a backward idea.

Our idea is this: without free will, these things are caused by various objective factors. We cannot make him commit no crime at all simply by changing a principle of punishment, because the objective factors are infinite. But at least we know that, without free will, we can investigate which objective factors caused his crime today: genes, emotion, social construction, and so on. All of these we can begin to change. We can also use punishment, but punishment does not change his free will; the change in punishment is itself a change in an objective factor, producing a result in him without his freely choosing it.

So neither intentional nor negligent killing can establish free will. They are simply different objective factors producing two apparently different results, neither of which is subjectively free.

What else does our side offer? We have said that our values are more civilized, more progressive, and that we will work harder to improve the objective environment. One last point: only when we recognize that there is no subjective free will will we work harder to approach scientific truth. In the past, when we saw a person with depression, we pointed at him and said, “Why don’t you just cheer up?” If everything really were free will, who would have discovered the hormonal imbalance in his brain? He truly cannot save himself by himself. Thank you.`,
        ),
        turn(
          'aff',
          `谢谢主席。对方同学告诉我们，真应该排在善之前。坦白说，我觉得这是科学家的想法。对于我们普通人，特别是辩论人来说，真就不该排在善跟美之前。

打个最切实的例子：科学家认为真应该排在善跟美之前，于是他们研究了，发现有多巴胺的存在、费洛蒙的存在。可是我们普通人会不会听？会不会觉得爱就是今天完全受基因所控制、我们爱是没有自由的？不会。我们会选择蒙蔽这个真，我们会告诉大家：今天我的爱是有选择的，我的爱是自由的。所以我们想说的是：今天我们价值上辩论的东西，因为我们辩手本来扮演的就不是科学家。我们要争取大家心中的价值天平应该往哪里倾，所以我们觉得真没有必要辩论。如果评审不认同，那没有关系，我方认输。

第二点，对于善跟美的价值，他们告诉我们说，他们有一个价值叫“寻找社会的成因”，而我们完全怪罪在一个人，我方说不对。为什么？因为我们说过了，自由是有可能被剥夺的，自由是有可能被限缩的。言论自由有可能被剥夺，因此我们会想尽办法找出社会的成因，想尽办法让言论自由最大化，好让每个人可以为自己的言论负责。同样的，意志是自由的，可是可能我喝醉会影响我意志的自由程度，可能今天我贫穷会导致我的选择变得稀少。所以我们会改善这些社会成因，我们也会做您方所谓的社会价值倡导。

可问题是，您方刚刚前面也说了：如果否认自由意志的存在，人是完全不用负任何一点责任的。因为人的意志自由决定了我们的言论、决定了我们的行为；当意志自由不存在的时候，坦白说一切的行为都不用负责，那我们关人干嘛？

第三点，如果您方今天推倒到社会的成因，完全不考量自由意志，坦白说会得到一个很荒谬的结论。什么意思？一个人被强奸，你只考量社会的成因，不考量今天到底自己本身有没有自由意志的选择，你有可能怪一件事情：怪她裙子太短，于是每个女生都要穿长裙；你可能怪“因为我不够钱，所以我没有办法嫖”，于是你会给每一个人都派钱，让他们有充足的资源去嫖。所以，当您方完全抹灭个人、只看社会，坦白说没有人负责，只要社会负责的话，到最后受罪的还是个人。

今天我们谈自由意志，本来就是谈人到底应不应该为自己的行为负责。您方今天如果认为人不应该为自己的行为负责，您方要找出理由；但很可惜，到现在这个阶段，我都没有听到您方给出任何一点理由。而我方认为，人应该为自己的行为负责。这不仅仅是为自己的行为负责而已，最重要的是，这会使得我们的人生有意义。因为我的意志是自由的，所以我的爱是有意义的；因为我的意志是自由的，所以我的选择、公平跟正义是有意义的。如果我的意志是不自由的话，一切都是电脑程序设定的，请问一下，爱有什么意义？根本就是上帝给你的这个电脑程序设定得比较好而已。你有什么值得倡导的爱？有什么值得倡导的真？没有任何一点值得倡导。甚至您方今天哪怕赢了比赛，也不值得倡导，因为任何一个人拥有您方的基因、您方的长相，并且读了新国大、跟您方有同样的背景，也可以赢比赛。今天我们不用为你鼓掌，因为这一切都是外部决定的。今天这场比赛结束，如果我方输了，我方也会大胆为对方鼓掌，因为我们认为：人是自由的，意志是自由的。谢谢。`,
          `Thank you, Chair. The other side tells us that truth should rank above goodness. Frankly, I think that is a scientist’s view. For ordinary people, and especially for debaters, truth should not rank above goodness and beauty.

Take the most concrete example. Scientists believe truth should rank above goodness and beauty, so they investigate and discover dopamine and pheromones. But will ordinary people listen? Will we conclude that love is entirely controlled by genes, that our love is not free? No. We choose to veil that truth; we tell everyone: my love is chosen, my love is free. What we are saying is this: what we debate on the value level is not what scientists would debate, because we debaters are not playing scientists. We are fighting over where the scales of value in people’s hearts should tilt. So we think truth need not be debated. If the judges disagree, that is all right; we concede.

Second, on the value of goodness and beauty. They tell us their value is “finding social causes,” and that we blame everything on the individual. We say no. Why? Because, as we said, freedom can be taken away; freedom can be limited. Freedom of speech can be taken away, so we do everything we can to find the social causes and maximize freedom of speech, so that each person can answer for his speech. Likewise, the will is free, but drunkenness may affect the degree of my freedom, and poverty may make my choices fewer. So we will improve those social causes; we will also do the kind of social advocacy you propose.

But here is the problem: you yourself said earlier that if free will does not exist, a person bears no responsibility at all. Because the freedom of the will determines our speech and our behavior; when freedom of the will does not exist, then frankly no behavior need answer for anything. Why, then, do we lock anyone up?

Third, if you reduce everything to social causes and never consider free will, you reach an absurd conclusion. What do I mean? A person is raped; you consider only social causes and never ask whether she herself had a free choice. You may blame one thing: her skirt was too short, so every woman must wear a long skirt. You may say, “Because I did not have enough money, I could not buy sex,” so you give everyone money, enough resources to buy sex. When you erase the individual and look only at society, frankly no one is responsible; if only society answers, the person still suffers in the end.

When we talk about free will today, we are talking about whether a person should answer for his behavior. If you believe a person should not answer for his behavior, you must give a reason; unfortunately, at this stage I have not heard a single reason from you. We hold that a person should answer for his behavior. This is not only about answering for behavior; most importantly, it is what makes our lives meaningful. Because my will is free, my love is meaningful; because my will is free, my choices, fairness and justice are meaningful. If my will is not free, if everything is a computer program, then what meaning does love have? It would simply mean that God’s program for you is better written. What love is worth advocating? What truth is worth advocating? None of it. Even if you win this debate today, it would not be worth advocating, because anyone with your genes, your looks, who studied at NUS and had your background could also win. We would not need to applaud you, because all of it is externally determined. When this match ends, if we lose, we will still boldly applaud the other side, because we believe: human beings are free, and the will is free. Thank you.`,
        ),
      ],
    ),
  ],
  segments: [
    {
      time: '00:00',
      zh: '自由意志是否存在，是一个争论了几千年的话题：我的人生是命运的安排吗？我自己能否反抗它？',
      en: 'Whether free will exists is a question argued for thousands of years: Is my life arranged by fate? Can I resist it?',
    },
    {
      time: '00:36',
      zh: '自由意志，是人类挑战必然性的可能。',
      en: 'Free will is the human possibility of challenging necessity.',
    },
    {
      time: '00:49',
      zh: '如果我们能证明儿子是存在的，那么儿子的父亲便是存在的。',
      en: 'If we can prove that the son exists, then the son’s father exists.',
    },
    {
      time: '08:44',
      zh: '早在我们意识到要做出这个行为之前，我们的行为就已经被决定了。',
      en: 'Long before we are aware of deciding, our behavior has already been decided.',
    },
    {
      time: '09:40',
      zh: '真善美，真是排在善和美之前的第一位。',
      en: 'Among truth, goodness and beauty, truth comes first.',
    },
    {
      time: '28:29',
      zh: '故意杀人和过失杀人为什么判得不一样？因为我们要预防、威慑和矫正，而不是惩罚自由意志。',
      en: 'Why are intentional and negligent killings punished differently? Because we aim at prevention, deterrence and reform, not at punishing free will.',
    },
    {
      time: '48:16',
      zh: '如果我的意志是不自由的话，一切都是电脑程序设定的，请问爱有什么意义？',
      en: 'If my will is not free, and everything is a computer program, what meaning does love have?',
    },
  ],
  notes: [
    {
      term: { zh: '自由意志', en: 'free will' },
      body: '正方把它定义为“人类挑战必然性的可能”，反方把它定义为“主观能动性能否突破客观环境”。同一场辩论里，双方争的其实是两个不同层次的概念：一个偏哲学与法权，一个偏科学与因果。',
      bodyEn:
        'The affirmative defines free will as “the human possibility of challenging necessity”; the negative defines it as whether subjective agency can break through the objective environment. The two sides are arguing about two different levels of the concept: one philosophical and juridical, the other scientific and causal.',
    },
    {
      term: { zh: '准备电位', en: 'readiness potential' },
      body: 'Libet 实验中，大脑在受试者意识到“我要动”之前几百毫秒，已经出现与动作相关的电位。反方用它证明决定先于意识；正方则强调，实验只能说明部分简单动作可以被预测，不能取消反思与最后一刻的否决。',
      bodyEn:
        'In Libet’s experiment, a movement-related potential appears several hundred milliseconds before the subject is aware of “I will move.” The negative uses this to show that decision precedes consciousness; the affirmative stresses that the experiment predicts only some simple movements and cannot cancel reflection or a last-second veto.',
    },
    {
      term: { zh: '正有不正无', en: 'the positive is provable, the negative is not' },
      body: '反方提出的举证规则：主张“有”的一方要提出机理，主张“无”的一方只需有效反驳。正方则认为，只要举出一个自由意志的例子就足够，不能用“无法穷举”来否认自由。',
      bodyEn:
        'The negative’s burden rule: the side asserting that something exists must offer a mechanism, while the side denying it need only rebut effectively. The affirmative replies that one example of free will is enough, and that the impossibility of exhausting all causes cannot disprove freedom.',
    },
  ],
  keyPhrases: [
    {
      zh: '挑战必然性',
      en: 'challenging necessity',
      note: '不是“不受任何影响”，而是“面对既定影响，仍然能判断、拒绝、改写”。',
      noteEn:
        'Not “being free of all influence,” but “being able to judge, refuse and rewrite in the face of given influences.”',
    },
    {
      zh: '决定先于意识',
      en: 'decision precedes awareness',
      note: '反方的科学核心：你以为自己在决定，其实大脑已经先替你作出了决定。',
      noteEn:
        'The negative’s scientific core: you think you are deciding, but the brain has already decided for you.',
    },
    {
      zh: '真高于善',
      en: 'truth above goodness',
      note: '反方的价值收束：宁可接受一个不浪漫的真相，也不靠谎言获得安慰。',
      noteEn:
        'The negative’s value conclusion: better to accept an unromantic truth than to take comfort in a lie.',
    },
    {
      zh: '自由有边界',
      en: 'freedom has limits',
      note: '正方的回应：自由可以被限缩，不等于自由不存在；社会影响与个人选择可以同时成立。',
      noteEn:
        'The affirmative’s reply: freedom can be limited without being nonexistent; social influence and personal choice can both be true.',
    },
  ],
  takeaways: [
    '哲学题先把定义拆成“概念、逻辑、价值”三层，再决定在哪一层决战；不要把“能不能用这个词”当成“这个东西存不存在”。',
    '用科学实验时，要同时说明它能证明什么、不能证明什么；否则很容易把“预测”当成“决定”，把“相关”当成“因果”。',
    '结辩不必给出终极答案，可以把问题收束成一句可带走的追问：如果一切都有原因，人还要不要为自己的行为负责？',
  ],
  takeawaysEn: [
    'In a philosophy motion, separate the definition into conceptual, logical and value layers before choosing where to fight; do not confuse “can we use the word” with “does the thing exist.”',
    'When using a scientific experiment, state what it proves and what it does not; otherwise “prediction” slides into “determination,” and “correlation” into “cause.”',
    'A closing need not give the final answer; it can leave one portable question: if everything has a cause, should a person still answer for what he does?',
  ],
};
