import type { DebateQuote } from '@/lib/debate-transcripts/types';

/**
 * 新增二十篇的金句。
 * 中文均为对应正文中的连续子串，测试会逐条校验。
 */
export const additionalDebateQuotes: Record<string, DebateQuote[]> = {
  '2015-cold-head-warm-heart': [
    {
      zh: '没有什么东西不关你的事',
      en: 'There is nothing that is not your business.',
      noteZh: '把“风险社会”翻译成一句日常话：互联不是抽象概念，而是责任范围的扩大。',
      noteEn: 'It translates “risk society” into an everyday line: interconnection is not an abstraction but an expansion of the scope of responsibility.',
    },
    {
      zh: '一个真正热心肠的人，真热起来的话，他会催生自己的头脑',
      en: 'When a truly warm-hearted person really burns, that warmth forces their mind to grow.',
      noteZh: '把情感与能力从对立改成因果：不是“善良所以笨”，而是“善良逼你变得更有办法”。',
      noteEn: 'It turns emotion and competence from opposites into cause and effect: not “kind therefore stupid,” but “kind therefore forced to find a way.”',
    },
    {
      zh: '社会上多一些傻子，社会才会有救',
      en: 'Only when society has more fools like that can society be saved.',
      noteZh: '把“傻”重新定义为愿意为陌生人吃亏。结尾不拔高，反而用自贬完成价值判断。',
      noteEn: 'It redefines “foolish” as willingness to take a loss for strangers. The ending does not soar; it lands the value judgment through self-deprecation.',
    },
  ],
  '2019-dao-ke-dao': [
    {
      zh: '知识就是我们迎风撒出一把沙',
      en: 'Knowledge is a handful of sand thrown into the wind.',
      noteZh: '承认知识无法被独占，同时承认它能够传播。这个比喻同时挡住“不可说”和“全可说”两个极端。',
      noteEn: 'It concedes that knowledge cannot be owned, while insisting it can spread. The image blocks both “ineffable” and “fully expressible” extremes.',
    },
    {
      zh: '所有有道的东西，都必须要有办法传达',
      en: 'Everything that holds the Dao must find a way to be conveyed.',
      noteZh: '把“道”从私人体悟推回公共传播：不能传达，就无法拓展人类思维的边界。',
      noteEn: 'It pushes the Dao from private experience back to public transmission: without conveyance, the boundaries of human thought cannot expand.',
    },
    {
      zh: '如果你懂了，那就是道可道',
      en: 'If you understood that, then the Dao can be expressed.',
      noteZh: '用老和尚吐痰的故事收束：理解发生的那一刻，本身就是“道可道”的证据。',
      noteEn: 'The old monk’s spitting story closes the case: the moment understanding happens is itself evidence that the Dao can be expressed.',
    },
  ],
  '2019-misunderstood-fate': [
    {
      zh: '没有观点，就没有误解',
      en: 'No view, no misunderstanding.',
      noteZh: '把对方“精进表达”的方案推到荒谬处：若想彻底避免误解，只能彻底不表达。',
      noteEn: 'It pushes the opponent’s “improve your expression” solution to absurdity: to avoid misunderstanding entirely, one must not express at all.',
    },
    {
      zh: '一个没有败战的可能性的战役，是没有奋战的价值的',
      en: 'A battle with no possibility of defeat has no value to fight.',
      noteZh: '反鸡汤式安慰：先承认失败可能，战斗才有意义。它把“被误解”从缺陷改成风险。',
      noteEn: 'An anti-inspirational comfort: admit defeat is possible, and only then does the fight mean anything. It turns misunderstanding from defect into risk.',
    },
    {
      zh: '这个时代缺什么？缺的是我们有办法把观点传输给各位',
      en: 'What does this age lack? It lacks a way to transmit a view to others.',
      noteZh: '把“表达”从自我展示拉回公共功能：不是说得漂亮，而是让观点真正抵达。',
      noteEn: 'It pulls expression from self-display back to public function: not speaking beautifully, but making a view actually arrive.',
    },
  ],
  '2019-obesity-tax': [
    {
      zh: '税的本质其实是一个重分配的概念',
      en: 'The essence of tax is redistribution.',
      noteZh: '把“收钱”改写成“重新分配谁承担代价”，政策题从此不只是自由之争。',
      noteEn: 'It rewrites “raising money” as “redistributing who bears the cost,” moving the policy debate beyond liberty alone.',
    },
    {
      zh: '什么才叫真正的文明',
      en: 'What is true civilization?',
      noteZh: '一个价值追问，把前面所有数据收束到制度伦理：强者是否看得见弱者的长期处境。',
      noteEn: 'A value question that gathers the earlier data into institutional ethics: can the strong see the long-term situation of the weak?',
    },
    {
      zh: '看到这群人，才是真正的先进',
      en: 'To see these people is what makes a society truly advanced.',
      noteZh: '“先进”不再指生产力，而指制度是否把看不见的群体纳入保护。',
      noteEn: '“Advanced” no longer means productive forces, but whether institutions include those who are hard to see.',
    },
  ],
  '2020-pan-entertainment': [
    {
      zh: '精英主义最大的特点就是喜欢背书',
      en: 'The greatest habit of elitism is citing authority.',
      noteZh: '把对方的“权威定义”打成姿态问题：引用不能代替论证，权威也不能代替定义。',
      noteEn: 'It turns the opponent’s “authoritative definition” into a matter of posture: citation cannot replace argument, and authority cannot replace definition.',
    },
    {
      zh: '泛娱乐化，就是将原来没有在娱乐领域的事情，放到娱乐领域',
      en: 'Pan-entertainment means moving matters that were not in entertainment into entertainment.',
      noteZh: '一个可操作的定义，既承认娱乐越界，又避免把一切社会问题都算成泛娱乐化。',
      noteEn: 'An operational definition that concedes entertainment’s expansion without blaming every social problem on it.',
    },
    {
      zh: '人类娱乐的发展，就是在不断泛娱乐化的过程',
      en: 'Human entertainment has always developed through pan-entertainment.',
      noteZh: '用历史纵深反驳“当下堕落”的叙事：荷马史诗、三国演义都曾是跨界的娱乐化。',
      noteEn: 'It answers the “present decadence” narrative with historical depth: the Homeric epics and Romance of the Three Kingdoms were themselves cross-border entertainment.',
    },
  ],
  '2023-trafficking-same-crime': [
    {
      zh: '法不溯及既往',
      en: 'The law does not apply retroactively.',
      noteZh: '反方用它说“修法救不了旧案”，张依然反用它证明旧案买方不会因修法被加重。',
      noteEn: 'The opposition uses it to say reform cannot save old cases; Zhang reverses it to prove old buyers will not be worsened by reform.',
    },
    {
      zh: '买方市场如此猖獗',
      en: 'The buyer’s market is so rampant.',
      noteZh: '把拐卖从“个别坏人”还原为市场结构：需求端不被惩罚，供给就永远不会消失。',
      noteEn: 'It restores trafficking from “a few bad people” to a market structure: if demand is not punished, supply never disappears.',
    },
    {
      zh: '法律作为保障所有人价值观的底线',
      en: 'Law is the baseline that protects everyone’s values.',
      noteZh: '量刑不只是技术问题，它还公开告诉社会：什么可以被容忍，什么不可以。',
      noteEn: 'Sentencing is not merely technical; it publicly tells society what will and will not be tolerated.',
    },
  ],
  '2023-ai-art': [
    {
      zh: 'AI 绘画的本质是语言。',
      en: 'The essence of AI painting is language.',
      noteZh: '五个字把争点从“画得像不像”移到“谁在说、谁在意图”。',
      noteEn: 'Five words move the dispute from how the image looks to who speaks and who intends.',
    },
    {
      zh: '真正的价值，在语言之外。',
      en: 'Real value lies beyond language.',
      noteZh: '不是反智，而是承认语言有边界；艺术的价值恰在边界之外。',
      noteEn: 'Not anti-intellectualism, but an admission that language has limits; the value of art lies just beyond them.',
    },
    {
      zh: '我们需要的不是语言，是这个——沉默。',
      en: 'What we need is not language, but this — silence.',
      noteZh: '用停顿收束整场，让“不可言说”本身成为论证的一部分。',
      noteEn: 'The pause closes the speech and makes the ineffable itself part of the argument.',
    },
  ],
  '2023-love-necessity': [
    {
      zh: '那傻子呢？那精神病呢？那植物人呢？',
      en: 'What about the fool? The mentally ill? The comatose?',
      noteZh: '三连问把“理性给人尊严”的普适性打出缺口：那些缺乏理性能力的人，是否就不配被当作人？',
      noteEn: 'Three questions break the universality of “reason gives dignity”: are those without rational capacity unworthy of being treated as persons?',
    },
    {
      zh: '理性是一种奢侈',
      en: 'Reason is a luxury.',
      noteZh: '理性受教育和环境支撑，并非人人平等拥有。它把“靠自己”的自由叙事放回资源差异。',
      noteEn: 'Reason depends on education and environment and is not equally distributed. It returns the “pull yourself up” narrative to unequal resources.',
    },
    {
      zh: '爱不讲条件，所以它最强',
      en: 'Love asks no conditions, and that is why it is strongest.',
      noteZh: '把爱情的强度放在“无条件”上：它不靠血缘、契约或共同利益，仍然选择把对方当成目的。',
      noteEn: 'It locates love’s strength in unconditionality: it relies on no blood tie, contract or shared interest, and still chooses the other as an end.',
    },
  ],
  '2025-track-wilderness': [
    {
      zh: '人生是旷野',
      en: 'Life is a wilderness.',
      noteZh: '反方的核心意象：没有固定轨道，处处可能。正方则追问：没有路标的旷野，谁有资源走？',
      noteEn: 'The opposition’s core image: no fixed track, every direction possible. The proposition asks: who has the resources to walk a wilderness without signposts?',
    },
    {
      zh: '动荡的下面，是人类对确定性的呼号',
      en: 'Beneath the turbulence is humanity’s cry for certainty.',
      noteZh: '把“旷野”的浪漫翻到背面：越是不确定，越显出规则与保障的价值。',
      noteEn: 'It flips the romance of the wilderness: the more uncertain things are, the more rules and security matter.',
    },
    {
      zh: '找不到工作是我的问题吗？',
      en: 'Is unemployment my problem?',
      noteZh: '一句反问把结构问题从个人心态里夺回来。它让“调整心态”的劝告显得轻飘。',
      noteEn: 'One question reclaims a structural problem from personal attitude, making the advice to “adjust your mindset” look weightless.',
    },
  ],
  '2019-litan-rescue-cat': [
    {
      zh: '艺术最大的价值，就是永远地活在人们的心中',
      en: 'The greatest value of art is to live forever in people’s hearts.',
      noteZh: '先承认艺术的价值，再把它与生命比较。不是否定艺术，而是否定“艺术高于一切”。',
      noteEn: 'It concedes art’s value before comparing it with life. Not a denial of art, but a denial that art is above everything.',
    },
    {
      zh: '那不是远方的哭声，那是你想象中的哭声',
      en: 'That is not a cry from afar; it is a cry in your imagination.',
      noteZh: '把宏大道德感拉回具体判断：没有具体受害者的“远方”，很容易变成牺牲眼前人的借口。',
      noteEn: 'It pulls grand moral feeling back to concrete judgment: a “distance” without a concrete victim easily becomes an excuse to sacrifice the person in front of you.',
    },
    {
      zh: '这个世界维系的靠的是我这样自私的人',
      en: 'The world is held together by selfish people like me.',
      noteZh: '“自私”在这里指不伤害别人的自保。它与“为宏大目标牺牲别人”形成尖锐对照。',
      noteEn: 'Here “selfish” means self-protection without harming others. It contrasts sharply with sacrificing others for a grand goal.',
    },
  ],
  '2019-litan-escape-beijing': [
    {
      zh: '诗和远方我真的过够了',
      en: 'I have had enough of poetry and distant places.',
      noteZh: '用“我就来自远方”夺回解释权：被城市人浪漫化的地方，是别人具体的日常。',
      noteEn: 'With “I come from the distant places,” he reclaims the narrative: what city people romanticize is someone else’s concrete everyday life.',
    },
    {
      zh: '就是时代发展得快，才给了你慢的权利',
      en: 'Only because the times move fast do you have the right to slow down.',
      noteZh: '把“慢生活”从个人选择改成社会余裕：没有快，慢可能只是没有选择。',
      noteEn: 'It changes “slow living” from personal choice to social margin: without speed, slow may simply mean no options.',
    },
    {
      zh: '是城市让生活更美好',
      en: 'It is the city that makes life better.',
      noteZh: '一句反口号收尾：不否认城市的压力，但拒绝把乡村想象成无代价的解药。',
      noteEn: 'An anti-slogan ending: it does not deny the city’s pressure, but refuses to imagine the countryside as a costless cure.',
    },
  ],
  '2018-chen-knowledge': [
    {
      zh: '信息、知识、智慧是三码事',
      en: 'Information, knowledge and wisdom are three different things.',
      noteZh: '三分法是整篇的地基：事实、规律、运用不能混为一谈。',
      noteEn: 'The triad is the foundation: fact, law and application cannot be conflated.',
    },
    {
      zh: '知识并不会影响到我们的选择',
      en: 'Knowledge does not determine our choices.',
      noteZh: '用抽烟与不抽烟的肺科专家证明：同样的知识，仍然可以有不同的价值排序。',
      noteEn: 'Smoking and non-smoking lung specialists prove that the same knowledge can coexist with different value rankings.',
    },
    {
      zh: '知识是我们的眼睛',
      en: 'Knowledge is our eye.',
      noteZh: '知识不是仓库，而是视觉。它决定你能看见什么、看不见什么。',
      noteEn: 'Knowledge is not a warehouse but a way of seeing. It determines what you can and cannot see.',
    },
  ],
  '2018-zhan-knowledge': [
    {
      zh: '知识只是工具',
      en: 'Knowledge is only a tool.',
      noteZh: '先把知识降为工具，才能追问：谁在用它、它为谁服务。',
      noteEn: 'Only by lowering knowledge to a tool can we ask who uses it and whom it serves.',
    },
    {
      zh: '使唐僧成为唐僧的，不是经书，是那条取经的路',
      en: 'What made Tang Seng Tang Seng was not the scriptures, but the road.',
      noteZh: '结果可以被直接给予，主体却只能在路上形成。它反驳“直接输入知识”的傲慢。',
      noteEn: 'A result can be handed over, but a subject is formed only on the road. It answers the arrogance of direct input.',
    },
    {
      zh: '人和知识的关系是互动，不是服从',
      en: 'The relation between people and knowledge is interaction, not obedience.',
      noteZh: '互动意味着质疑、验证、改写；服从意味着芯片替你做判断。',
      noteEn: 'Interaction means questioning, verifying, rewriting; obedience means the chip judges for you.',
    },
  ],
  '2017-ma-nursing-home': [
    {
      zh: '真心说出的不一定是真话',
      en: 'What is said sincerely is not necessarily true.',
      noteZh: '区分“善意”与“事实”：父母说不愿麻烦你，可能正是怕成为负担。',
      noteEn: 'It separates goodwill from fact: when parents say they do not want to trouble you, they may be afraid of becoming a burden.',
    },
    {
      zh: '那百分之一真心以自由为追逐的老人',
      en: 'That one percent of old people who genuinely pursue freedom.',
      noteZh: '伦理不能只按多数人的样子设计。少数人的真实愿望也需要被看见。',
      noteEn: 'Ethics cannot be designed only for the majority. The real wishes of a minority must also be seen.',
    },
    {
      zh: '我做儿女的时候，要求自己做最好的儿女',
      en: 'When I am a child, I demand the best child of myself.',
      noteZh: '把孝顺从“替父母决定”改成“先要求自己”，主动权回到子女的责任。',
      noteEn: 'It changes filial piety from “deciding for parents” to “demanding more of oneself,” returning agency to the child’s responsibility.',
    },
  ],
  '2021-fu-collapse': [
    {
      zh: '人类的悲喜并不相通',
      en: 'Human sorrows and joys do not communicate.',
      noteZh: '不是朋友坏，而是每个人只能站在自己的经验里。它解释了为什么袒露常常落空。',
      noteEn: 'Not that friends are bad, but that each person can only stand inside their own experience. It explains why exposure often fails.',
    },
    {
      zh: '成年人的崩溃不需要观众',
      en: 'An adult’s breakdown does not need an audience.',
      noteZh: '崩溃不是表演。把“被看见”从情绪处理中拿掉，是“藏起来”的核心。',
      noteEn: 'A breakdown is not a performance. Removing “being seen” from emotional processing is the core of “hiding it.”',
    },
    {
      zh: '只要我没藏住，我没有一次不后悔',
      en: 'Every time I failed to hide it, I regretted it without exception.',
      noteZh: '用经验而不是道理支持立场：袒露的代价往往在事后才出现。',
      noteEn: 'Experience rather than principle supports the stance: the cost of exposure often appears afterward.',
    },
  ],
  '2021-fu-salted-fish': [
    {
      zh: '因为活鱼不要你',
      en: 'Because a live fish does not want you.',
      noteZh: '一句自嘲拆掉浪漫：有选择的人未必选你，没选择的人才留下。',
      noteEn: 'A self-mocking line dismantles romance: those with options may not choose you; those without options stay.',
    },
    {
      zh: '上进心，宁可没有，也不能突然有',
      en: 'Ambition — better to have none than to have it suddenly.',
      noteZh: '不是反对上进，而是指出“突然变化”本身会破坏关系里的安全感。',
      noteEn: 'Not against ambition, but pointing out that sudden change itself destroys security in a relationship.',
    },
    {
      zh: '他是我的依靠',
      en: 'He is my support.',
      noteZh: '把“强弱”从社会成就改成情感功能：别人看他是弱者，她看他是可以依赖的人。',
      noteEn: 'It shifts “strong/weak” from social achievement to emotional function: others see a weak man; she sees someone to rely on.',
    },
  ],
  '2014-ma-privacy': [
    {
      zh: '什么叫伴侣？就是你我既然相爱，从此再无疆界',
      en: 'What is a partner? Since we love each other, there are no borders between us.',
      noteZh: '把亲密关系定义成边界消失。极端，但清楚，让“手机例外”显得自相矛盾。',
      noteEn: 'It defines intimacy as the disappearance of borders. Extreme but clear, it makes the “phone exception” look inconsistent.',
    },
    {
      zh: '你上厕所我给你递手纸的时候，你不跟我讲隐私',
      en: 'When you are on the toilet and I hand you tissue, you do not invoke privacy.',
      noteZh: '用一个有点粗俗的日常场景，把抽象双标变成听众立刻能笑的画面。',
      noteEn: 'A slightly crude everyday scene turns an abstract double standard into an instantly legible comic image.',
    },
    {
      zh: '请把你的手机交给我',
      en: 'Now hand me your phone.',
      noteZh: '短句收尾，把前面的浪漫比喻突然拉回具体动作：不是谈权利，是现在就看。',
      noteEn: 'A short ending yanks the romantic metaphor back to a concrete action: not a debate about rights, but looking now.',
    },
  ],
  '2015-cai-coming-out': [
    {
      zh: '我们并不是妖怪',
      en: 'We are not monsters.',
      noteZh: '最朴素的一句，把歧视从制度语言拉回“人是否被当作人”。',
      noteEn: 'The plainest line pulls discrimination from institutional language back to whether a person is treated as a person.',
    },
    {
      zh: '大家都站出来，然后好好地把这些柜子给拆掉',
      en: 'Everyone, stand up, and let us properly tear down these closets.',
      noteZh: '“拆柜子”不是逼每个人公开，而是拆掉逼人隐藏的结构。',
      noteEn: 'Tearing down the closet is not forcing everyone to disclose, but dismantling the structure that forces concealment.',
    },
    {
      zh: '我能够做到的唯一一件事情，只是证明给那些担心的爸爸妈妈看',
      en: 'The only thing I can do is prove it to worried fathers and mothers.',
      noteZh: '他没有把自己当成样板，只想让父母辈看见一个可以好好活着的具体的人。',
      noteEn: 'He does not make himself a model; he only wants parents to see a concrete person who can live well.',
    },
  ],
  '2018-zhan-salary': [
    {
      zh: '没有感情的工作，其实也是一种欺骗',
      en: 'Work without feeling is also a kind of deception.',
      noteZh: '把“高薪”从单纯收益改成长期表演成本：每天演热情，也是一种消耗。',
      noteEn: 'It changes “high pay” from pure gain into the cost of long-term performance: acting enthusiasm every day is also depletion.',
    },
    {
      zh: '高薪可以买我的人，买不到我的心',
      en: 'High pay can buy my body, not my heart.',
      noteZh: '把劳动从时间买卖改成主体投入：钱能买到在场，买不到创造。',
      noteEn: 'It changes labour from a sale of time to subjective investment: money buys presence, not creation.',
    },
    {
      zh: '我想做一个被需要的人',
      en: 'I want to be someone who is needed.',
      noteZh: '“被需要”不是被动等待挑选，而是因能力与价值被别人寻找。',
      noteEn: 'To be needed is not to wait passively to be selected, but to be sought for one’s ability and value.',
    },
  ],
  '2016-free-will': [
    {
      zh: '自由意志，是人类挑战必然性的可能',
      en: 'Free will is the human possibility of challenging necessity.',
      noteZh: '把自由从“没有原因”改写成“面对原因仍能判断、拒绝、改写”，避开灵魂小人的争论。',
      noteEn: 'It rewrites freedom from “having no cause” to “being able to judge, refuse and rewrite in the face of causes,” avoiding the little-person-in-the-soul debate.',
    },
    {
      zh: '早在我们意识到要做出这个行为之前，我们的行为就已经被决定了',
      en: 'Long before we are aware of deciding, our behavior has already been decided.',
      noteZh: '反方用 Libet 的准备电位攻击“意识在先”的直觉：决定可能早于“我决定”的感受。',
      noteEn: 'The negative uses Libet’s readiness potential to attack the intuition that consciousness comes first: the decision may precede the feeling “I decide.”',
    },
    {
      zh: '如果我们能证明儿子是存在的，那么儿子的父亲便是存在的',
      en: 'If we can prove that the son exists, then the son’s father exists.',
      noteZh: '正方用“父亲与儿子”的类比说明：自由意志不是一颗可以放在桌上的分子，而是法律、制度与责任背后的根据。',
      noteEn: 'The affirmative’s father-and-son analogy says that free will is not a molecule on a table but the ground behind law, institutions and responsibility.',
    },
  ],
};
