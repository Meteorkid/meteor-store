import type { DebateTranscript } from '@/lib/debate-transcripts/types';

/**
 * 奇葩说十篇（下）。
 * 短段子按原发言顺序拆成可对照的段落；长段子保留完整论证链。
 */
export const qiPaShuoB: DebateTranscript[] = [
  {
    slug: '2021-fu-collapse',
    year: 2021,
    title: {
      zh: '成年人的崩溃，要不要藏起来',
      en: 'Should Adults Hide Their Breakdowns?',
    },
    topic: {
      zh: '成年人的崩溃，要不要藏起来？',
      en: 'Should adults hide their emotional breakdowns?',
    },
    event: {
      zh: '《奇葩说》第七季',
      en: 'I Can I BB, Season 7',
    },
    side: {
      zh: '正方 · 要藏起来',
      en: 'Proposition — yes, hide it',
    },
    speaker: { zh: '傅首尔', en: 'Fu Shouer' },
    duration: '2:05',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV15P4y1s7gW/',
    videoLabel: 'Bilibili · BV15P4y1s7gW',
    summary:
      '傅首尔用一次真实的崩溃开场：她向朋友求救，一个劝她养生，一个回了九个“哈”。她得出的不是“人间冷漠”，而是“人类的悲喜并不相通”。成年人不是没有情绪，而是知道袒露情绪很少换来理解，反而常常换来后悔。藏起来不是逞强，是把眼泪擦干后，仍然笑着推开家门。',
    summaryEn:
      'Fu opens with a real breakdown: she asks friends for help; one tells her to sleep more, another replies with nine “ha”s. The lesson is not that people are cold, but that human sorrows and joys do not communicate. Adults are not emotionless; they know that exposure rarely brings understanding and often brings regret. Hiding is not bravado; it is wiping away tears and still opening the door home with a smile.',
    tags: ['辩论', '奇葩说', '傅首尔', '2021', '情绪', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `前几天一个月黑风高夜，我崩溃了。我没有藏起来，我选择了骚扰朋友。我给田田发微信，我说我崩溃了怎么办？她说养生呀，我们这个年纪的女性，就是要多睡少吃。我一听话，我真的完全相反，于是更崩溃。`,
        en: `A few nights ago, on a dark and windy night, I broke down. I did not hide it; I chose to harass my friends. I messaged Tian Tian: I’m falling apart, what do I do? She said: take care of your health. Women our age should sleep more and eat less. I listened — and did the exact opposite, so I broke down even more.`,
      },
      {
        time: '00:35',
        zh: `我又发给李诞，我说我好难过。她说真的吗？我数了一下，一共九个哈，真情实感。这就叫什么？别低头皇冠会掉，别崩溃朋友会笑。人间就是这么真实。`,
        en: `Then I messaged Li Dan: I’m so sad. She said, really? I counted — nine “ha”s, with real feeling. What is that? Don’t bow your head or the crown falls; don’t break down or your friends laugh. The world is that real.`,
      },
      {
        time: '01:00',
        zh: `人类的悲喜并不相通，成年人的崩溃不需要观众。`,
        en: `Human sorrows and joys do not communicate; an adult’s breakdown does not need an audience.`,
      },
      {
        time: '01:20',
        zh: `我知道人崩溃起来都不可爱，我也崩溃过，山呼海啸，覆水难收。我告诉你们，只要我没藏住，我没有一次不后悔。`,
        en: `I know people are not lovable when they break down. I have broken down too — mountains roaring, seas collapsing, water once spilled cannot be gathered. I tell you: every time I failed to hide it, I regretted it without exception.`,
      },
      {
        time: '01:45',
        zh: `当有一天，你心里有了别人，有了比自己更重要的人，开始在泪水中体会到幸福，那才是真正的成年。`,
        en: `One day, when there is someone else in your heart, someone more important than yourself, and you begin to taste happiness in tears — that is when you truly become an adult.`,
      },
    ],
    notes: [
      {
        term: { zh: '人类的悲喜并不相通', en: 'human joys and sorrows do not communicate' },
        body: '鲁迅在《小杂感》里写过类似的话。傅首尔把它从文学判断变成生活经验：朋友不是坏人，只是无法真正进入你的崩溃。',
        bodyEn:
          'Lu Xun wrote something similar in “Small Miscellaneous Thoughts.” Fu turns the literary judgment into lived experience: friends are not bad people; they simply cannot enter your breakdown.',
      },
      {
        term: { zh: '藏起来', en: 'hide it' },
        body: '不是否认情绪，而是选择在什么场合、对谁暴露。它把“表达”从权利变成一种需要判断成本的能力。',
        bodyEn:
          'Not denying emotion, but choosing where and to whom to expose it. It turns expression from a right into a capacity that requires judging costs.',
      },
    ],
    keyPhrases: [
      {
        zh: '九个哈',
        en: 'nine “ha”s',
        note: '一个极具体的细节，比“朋友不理解我”更有画面。数字让敷衍变得可测量。',
        noteEn:
          'A highly concrete detail, more vivid than “my friend didn’t understand.” The number makes perfunctoriness measurable.',
      },
      {
        zh: '不需要观众',
        en: 'does not need an audience',
        note: '崩溃不是表演。把“被看见”从情绪处理中拿掉，是傅首尔立场的核心。',
        noteEn:
          'A breakdown is not a performance. Removing “being seen” from emotional processing is the core of Fu’s stance.',
      },
      {
        zh: '泪水中体会到幸福',
        en: 'tasting happiness in tears',
        note: '成年不是不哭，而是能为了比自己更重要的人，带着眼泪继续生活。',
        noteEn:
          'Adulthood is not not crying; it is being able to keep living with tears for someone more important than oneself.',
      },
    ],
    takeaways: [
      '先讲一个具体的失败经验，再提炼观点，比直接下判断更容易被听进去。',
      '“藏起来”可以被解释为选择暴露的场合，而不是压抑情绪。',
      '结尾把“成年”重新定义为承担责任，而不是年龄增长。',
    ],
    takeawaysEn: [
      'Tell a concrete failure first, then draw the lesson; it is easier to hear than a bare judgment.',
      '“Hiding” can be explained as choosing the occasion of exposure, not suppressing emotion.',
      'The ending redefines adulthood as taking responsibility, not growing older.',
    ],
  },
  {
    slug: '2021-fu-salted-fish',
    year: 2021,
    title: {
      zh: '伴侣想当咸鱼，要不要鞭策',
      en: 'Should You Push a Partner Who Wants to Coast?',
    },
    topic: {
      zh: '伴侣想当咸鱼，我应该鞭策还是接受？',
      en: 'My partner wants to coast. Should I push them or accept them?',
    },
    event: {
      zh: '《奇葩说》第七季',
      en: 'I Can I BB, Season 7',
    },
    side: {
      zh: '反方 · 接受，不鞭策',
      en: 'Opposition — accept, do not push',
    },
    speaker: { zh: '傅首尔', en: 'Fu Shouer' },
    duration: '5:15',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1x841177xZ/',
    videoLabel: 'Bilibili · BV1x841177xZ',
    summary:
      '傅首尔用“老刘”把“咸鱼”从懒惰标签还原成一个具体的人：他求婚时说自己不一定能给她幸福，但别人也不一定；他健身喷香水，她第一反应不是感动，而是警惕。她的结论不是“男人不能上进”，而是“上进心不能突然有”：与其做伴侣生活里的福尔摩斯，不如做他生命里的谜。',
    summaryEn:
      'Fu turns “coasting” from a label of laziness into a concrete person, her husband Lao Liu: he proposed by saying he might not make her happy, but neither might anyone else; when he suddenly started exercising and wearing cologne, her first reaction was not gratitude but alarm. Her conclusion is not “men must not improve,” but “ambition must not appear suddenly”: better to be a mystery in your partner’s life than a detective in it.',
    tags: ['辩论', '奇葩说', '傅首尔', '2021', '亲密关系', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `作为一个精明的少妇，我今天要全面地跟你们分析一下。为什么我们会选择一条咸鱼？因为活鱼不要你。那为什么要鞭策呢？一不小心鞭活了，还是不要你。`,
        en: `As a shrewd married woman, today I will analyse this thoroughly. Why do we choose a coasting fish? Because a live fish does not want you. Then why push it? You might accidentally push it back to life — and it still does not want you.`,
      },
      {
        time: '01:10',
        zh: `我们家老刘就是一条资深咸鱼。他连求婚都很咸鱼。他说：嫁给我你不一定幸福，但是嫁给别人你也不一定幸福，不如嫁给我。没有道理。那我为什么会同意呢？因为也没有别人。`,
        en: `My Lao Liu is a senior coasting fish. Even his proposal was coasting. He said: marrying me may not make you happy, but marrying someone else may not either, so you might as well marry me. No logic. Why did I agree? Because there was no one else.`,
      },
      {
        time: '02:40',
        zh: `前一段时间老刘突然开始健身，我挺高兴的，我想终于为了配得上我开始努力了。但我转念一想，更有可能是为了配得上别人。我马上就警惕了。经过我仔细观察，不但健身还喷香水，最过分的是嚼口香糖。中年女人都懂，口香糖特别好，但是不能突然嚼。`,
        en: `A while ago Lao Liu suddenly started exercising. I was happy — finally, he is trying to deserve me. Then I thought again: more likely he is trying to deserve someone else. I became alert at once. On close observation: not only exercise, but cologne, and worst of all, chewing gum. Every middle-aged woman understands: gum is wonderful, but it must not appear suddenly.`,
      },
      {
        time: '04:05',
        zh: `上进心，宁可没有，也不能突然有。`,
        en: `Ambition — better to have none than to have it suddenly.`,
      },
      {
        time: '04:45',
        zh: `别人眼里他可能是一个弱者，但是在我眼里，目前来讲他是我的依靠。我很依赖他。`,
        en: `In others’ eyes he may be the weaker one, but in my eyes, for now, he is my support. I depend on him.`,
      },
    ],
    notes: [
      {
        term: { zh: '咸鱼', en: 'coasting fish' },
        body: '粤语俚语，指没有上进心、只想躺着的人。傅首尔把它从贬义标签变成一个具体的伴侣形象：不成功，但可靠。',
        bodyEn:
          'A Cantonese slang term for someone without ambition who just wants to lie flat. Fu turns it from a pejorative label into a concrete partner: not successful, but reliable.',
      },
      {
        term: { zh: '福尔摩斯／谜', en: 'detective / mystery' },
        body: '做侦探是不断查证对方，做谜是保留吸引力。傅首尔用这对身份说明亲密关系需要留白，而不是全面监控。',
        bodyEn:
          'A detective keeps investigating the other; a mystery keeps attraction alive. Fu uses the pair to argue that intimacy needs room, not total surveillance.',
      },
    ],
    keyPhrases: [
      {
        zh: '活鱼不要你',
        en: 'a live fish does not want you',
        note: '一句自嘲式的婚恋经济学：有选择的人未必选你，没选择的人才留下。它先把浪漫拆掉，再谈接受。',
        noteEn:
          'A self-mocking economics of marriage: those with options may not choose you; those without options stay. It dismantles romance before arguing for acceptance.',
      },
      {
        zh: '不能突然嚼',
        en: 'must not appear suddenly',
        note: '口香糖本身没问题，突然出现才有问题。傅首尔用生活细节表达“变化令人不安”，比抽象谈信任更生动。',
        noteEn:
          'Gum itself is fine; sudden gum is the problem. Fu uses the detail to convey that change is unsettling, more vividly than abstract talk of trust.',
      },
      {
        zh: '我的依靠',
        en: 'my support',
        note: '把“强弱”从社会成就改成情感功能。别人看他是弱者，她看他是可以依赖的人。',
        noteEn:
          'It shifts “strong and weak” from social achievement to emotional function. Others see a weak man; she sees someone she can rely on.',
      },
    ],
    takeaways: [
      '先承认对方的标签（咸鱼），再用具体故事把它还原成人，比直接反驳标签有效。',
      '用生活细节制造笑点，同时让笑点承担论证，而不是只负责好笑。',
      '结尾把“强弱”换成“依赖”，价值判断就从社会比较回到关系本身。',
    ],
    takeawaysEn: [
      'Concede the label “coasting fish,” then restore the person through story; it works better than denying the label.',
      'Use domestic detail for humour, but let the joke carry the argument rather than only the laugh.',
      'Switching “strong/weak” to “dependence” moves the judgment from social comparison back to the relationship.',
    ],
  },
  {
    slug: '2014-ma-privacy',
    year: 2014,
    title: {
      zh: '该不该看伴侣的手机',
      en: 'Should You Look Through Your Partner’s Phone?',
    },
    topic: {
      zh: '该不该看伴侣的手机？',
      en: 'Should you look through your partner’s phone?',
    },
    event: {
      zh: '《奇葩说》第一季',
      en: 'I Can I BB, Season 1',
    },
    side: {
      zh: '正方 · 该看',
      en: 'Proposition — yes, you should',
    },
    speaker: { zh: '马薇薇', en: 'Ma Weiwei' },
    duration: '1:54',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1nE411P7hJ/',
    videoLabel: 'Bilibili · BV1nE411P7hJ',
    summary:
      '马薇薇把“隐私权”与“伴侣”放在一起拷问：既然相爱时说过共享一切，为什么一部手机就成了例外？她用“递手纸”和“看手机”对照，逼问双标；再用“女人是男人身上的一根肋骨”把伴侣比作器官，器官之间谈不上隐私。结论不是鼓励控制，而是要求关系里的坦诚一致。',
    summaryEn:
      'Ma puts “privacy” and “partner” on trial together: if we said we would share everything when we fell in love, why is a phone the exception? She contrasts handing toilet paper with checking a phone to expose the double standard, then uses the image of woman as man’s rib: organs do not accuse each other of privacy. The conclusion is not surveillance, but consistency in a relationship’s honesty.',
    tags: ['辩论', '奇葩说', '马薇薇', '2014', '亲密关系', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `我承认这个世界上有一种东西叫隐私权。可是什么叫伴侣？就是你我既然相爱，从此再无疆界。我愿意为你放弃一切权利，也请你为我放弃一切权利。`,
        en: `I admit there is such a thing as privacy. But what is a partner? It is: since we love each other, there are no borders between us. I am willing to give up every right for you, and I ask you to give up every right for me.`,
      },
      {
        time: '00:30',
        zh: `你跟我讲隐私，你就是把我当成别人。结婚的时候你跟我说：无论贫穷还是富贵，无论健康还是残疾，我们永远都共享一切。`,
        en: `When you invoke privacy with me, you are treating me as someone else. At our wedding you said: for richer or poorer, in sickness and in health, we will always share everything.`,
      },
      {
        time: '01:00',
        zh: `你上厕所我给你递手纸的时候，你不跟我讲隐私；看一下手机，你给我讲隐私？`,
        en: `When you are on the toilet and I hand you tissue, you do not invoke privacy; when I look at your phone, suddenly you invoke privacy?`,
      },
      {
        time: '01:25',
        zh: `人家说女人是男人身上的一根肋骨，你跟你的器官讲隐私？`,
        en: `They say woman is a rib from man’s body. Do you invoke privacy with your own organ?`,
      },
      {
        time: '01:45',
        zh: `世界上有一个我，世界上有一个你。我们把彼此都打破，加了水，加了泥，和在一起，重塑一个我，重塑一个你。从此你泥中有了我，我泥中有了你。请把你的手机交给我。`,
        en: `There is a me in the world, and a you in the world. We break each other, add water, add earth, mix together, and reshape a me and a you. From then on, you have me in your clay, and I have you in mine. Now hand me your phone.`,
      },
    ],
    notes: [
      {
        term: { zh: '隐私权', en: 'the right to privacy' },
        body: '法律与伦理都承认个人有不愿公开的空间。马薇薇不是否认这个权利，而是追问：伴侣关系是否事先约定让渡了部分边界。',
        bodyEn:
          'Law and ethics recognize a space a person need not disclose. Ma does not deny the right; she asks whether a partnership has already agreed to cede part of that boundary.',
      },
      {
        term: { zh: '肋骨', en: 'the rib' },
        body: '出自《创世记》，常被用来形容女性从属于男性。马薇薇反用这个隐喻：如果真是同一个身体，器官之间就不该有隐私。',
        bodyEn:
          'From Genesis, often used to describe woman as derived from man. Ma reverses the metaphor: if we really are one body, organs should not have privacy between them.',
      },
    ],
    keyPhrases: [
      {
        zh: '再无疆界',
        en: 'no borders',
        note: '把亲密关系定义成边界的消失。它极端，但清楚，让后面的“手机例外”显得自相矛盾。',
        noteEn:
          'It defines intimacy as the disappearance of borders. Extreme, but clear, it makes the “phone exception” look inconsistent.',
      },
      {
        zh: '双标',
        en: 'double standard',
        note: '手纸可以共享，手机不可以。马薇薇用生活场景把抽象的双标变成可笑的对比。',
        noteEn:
          'Toilet paper can be shared, a phone cannot. Ma turns an abstract double standard into a comic contrast.',
      },
      {
        zh: '重塑一个你',
        en: 'reshape a you',
        note: '不是吞并对方，而是两个人互相改变。它给“看手机”一个浪漫化的关系基础。',
        noteEn:
          'Not absorbing the other, but mutual transformation. It gives phone-checking a romanticized relational basis.',
      },
    ],
    takeaways: [
      '先承认对方的核心权利，再追问关系是否另有约定，比直接否定权利更稳。',
      '用日常场景（递手纸）对照，可以把抽象双标变成听众立刻能笑的画面。',
      '比喻可以用得很极端，但要知道自己在用比喻，不要让比喻代替论证。',
    ],
    takeawaysEn: [
      'Concede the core right, then ask whether the relationship has a different agreement; this is steadier than denying the right.',
      'An everyday contrast such as handing toilet paper turns an abstract double standard into an instantly legible image.',
      'A metaphor can be extreme, but know that it is a metaphor; do not let it replace the argument.',
    ],
  },
  {
    slug: '2015-cai-coming-out',
    year: 2015,
    title: {
      zh: '该不该向父母出柜',
      en: 'Should You Come Out to Your Parents?',
    },
    topic: {
      zh: '该不该向父母出柜？',
      en: 'Should you come out to your parents?',
    },
    event: {
      zh: '《奇葩说》第二季',
      en: 'I Can I BB, Season 2',
    },
    side: {
      zh: '反方 · 不该轻易出柜（导师发言）',
      en: 'Opposition — do not come out rashly (mentor’s remarks)',
    },
    speaker: { zh: '蔡康永', en: 'Kevin Tsai' },
    duration: '2:10',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1js411S74R/',
    videoLabel: 'Bilibili · BV1js411S74R',
    summary:
      '蔡康永把出柜讲成一个两难：情感上他希望更多人站出来，让自己不再孤单；理性上他却会拦住来问的人，因为出柜的代价真实存在，不是每个人都扛得住。他能做的，只是证明给担心的父母看：我们不是妖怪，可以好好活在这里。正因如此，他不愿把“勇敢”变成对所有人的要求。',
    summaryEn:
      'Kevin Tsai frames coming out as a dilemma: emotionally he wishes more people would stand up so he would not be alone; rationally he stops those who ask him, because the cost of coming out is real and not everyone can bear it. All he can do is prove to worried parents that we are not monsters and can live well here. For that very reason, he refuses to turn “bravery” into a demand on everyone.',
    tags: ['辩论', '奇葩说', '蔡康永', '2015', '身份', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `站在一个孤单的立场，我很希望很多人陪我。我们并不是妖怪。`,
        en: `Speaking from a place of loneliness, I really wish many people would accompany me. We are not monsters.`,
      },
      {
        time: '00:25',
        zh: `可不可以不要每一次提到这个题目的时候，他们只能亮出我一个人是活着的人。`,
        en: `Must it be that every time this topic is raised, the only living person they can point to is me?`,
      },
      {
        time: '00:50',
        zh: `我比较能够鼓动他们说：大家都站出来，然后好好地把这些柜子给拆掉。拆掉，拆掉。`,
        en: `I am in a better position to urge them: everyone, stand up, and let us properly tear down these closets. Tear them down. Tear them down.`,
      },
      {
        time: '01:12',
        zh: `可是我站在理性的立场，我还是会拦住他们说：如果你是我弟弟，我会跟你说，我们不要这么做；或者我们再等半年，再等一年，等你冷静下来，再商量这件事情。`,
        en: `But from where reason stands, I still stop them and say: if you were my younger brother, I would tell you, let us not do this; or let us wait another six months, another year, until you have calmed down, and then discuss it again.`,
      },
      {
        time: '01:40',
        zh: `我能够做到的唯一一件事情，只是证明给那些担心的爸爸妈妈看：我们并不是妖怪，我们可以很好地活在这里。可是问题在于，好多人走不到这一步。我自己经历过这些打击，所以我知道，有些人扛不住。`,
        en: `The only thing I can do is prove to worried fathers and mothers that we are not monsters, that we can live well here. But the problem is that many people never reach this point. I have been through those blows myself, so I know that some people cannot bear them.`,
      },
    ],
    notes: [
      {
        term: { zh: '柜子', en: 'the closet' },
        body: '“出柜”的“柜”不是家具，而是被迫隐藏身份的空间。蔡康永说“拆掉柜子”，不是要求每个人公开，而是拆掉那套逼人隐藏的结构。',
        bodyEn:
          'The “closet” is not furniture but the space of forced concealment. When Tsai says “tear down the closets,” he is not demanding that everyone disclose, but dismantling the structure that forces concealment.',
      },
      {
        term: { zh: '妖怪', en: 'monster' },
        body: '一个被污名化的自我形象。蔡康永用最朴素的一句“我们并不是妖怪”，把歧视从制度问题拉回到人是否被当作人的问题。',
        bodyEn:
          'A stigmatized self-image. With the plain line “we are not monsters,” Tsai pulls discrimination from institutional language back to whether a person is treated as a person.',
      },
    ],
    keyPhrases: [
      {
        zh: '孤单的立场',
        en: 'a standpoint of loneliness',
        note: '不是“勇敢的立场”。它承认出柜的代价，也让听众先感受到说话者是一个具体的人。',
        noteEn:
          'Not “a standpoint of bravery.” It acknowledges the cost of coming out and lets the audience feel the speaker as a concrete person.',
      },
      {
        zh: '活着的人',
        en: 'living person',
        note: '每次讨论都只有他一个公开的人站着。这个画面比“代表性不足”更有冲击。',
        noteEn:
          'Every discussion leaves him as the only openly living person standing. The image hits harder than “underrepresentation.”',
      },
      {
        zh: '大好的消息',
        en: 'wonderful news',
        note: '每多一个公开身份的人，柜子里的人就多一个可以想象的未来。',
        noteEn:
          'Each additional openly identified person gives those in the closet one more future they can imagine.',
      },
    ],
    takeaways: [
      '把身份议题讲成“孤单”而不是“勇敢”，会更容易让未被直接影响的人共情。',
      '把情感立场与理性判断分开：希望陪伴，不等于劝所有人都去承担同样的代价。',
      '用具体的人名与职业举例，可以让“代表性”从数字变成画面。',
    ],
    takeawaysEn: [
      'Framing an identity issue as loneliness rather than bravery makes it easier for unaffected listeners to empathize.',
      'Separate the emotional stance from the rational judgment: wanting company does not mean urging everyone to bear the same cost.',
      'Concrete names and professions turn “representation” from a number into an image.',
    ],
  },
  {
    slug: '2018-zhan-salary',
    year: 2018,
    title: {
      zh: '高薪不喜欢，还是低薪很喜欢',
      en: 'High Pay You Dislike, or Low Pay You Love?',
    },
    topic: {
      zh: '高薪不喜欢和低薪很喜欢的工作，选哪个？',
      en: 'A high-paying job you dislike, or a low-paying job you love?',
    },
    event: {
      zh: '《奇葩说》第五季',
      en: 'I Can I BB, Season 5',
    },
    side: {
      zh: '反方 · 选低薪喜欢',
      en: 'Opposition — choose the low-paying job you love',
    },
    speaker: { zh: '詹青云', en: 'Zhan Qingyun' },
    duration: '6:12',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1vZ421e7Ba/',
    videoLabel: 'Bilibili · BV1vZ421e7Ba',
    summary:
      '詹青云用“祝英台与马文才”作比：对方所有劝说都像祝英台她妈——先结婚再培养感情，先把喜欢当爱好。可工作与爱情一样，没有感情的工作也是演戏。高薪可以买你的人，买不到你的心；可以把你绑在座位上，不能把心绑在创造上。她最后选的是“被需要”，不是“被挑选”。',
    summaryEn:
      'Zhan uses Zhu Yingtai and Ma Wencai: the other side’s advice sounds like Zhu’s mother — marry first, cultivate love later; keep what you love as a hobby. But work, like love, is performance when there is no feeling. High pay can buy your body, not your heart; it can bind you to a seat, not bind your heart to creation. She chooses to be needed, not selected.',
    tags: ['辩论', '奇葩说', '詹青云', '2018', '职业', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `对方全场没有面对过这道辩题真正的选择。他们要么说这个世界上没有喜欢的工作，所以你是在高薪不喜欢和低薪不喜欢当中选钱；要么把很喜欢的东西用一个替代方案带过，比如说把它当作爱好。`,
        en: `The other side never faced the real choice in this motion. Either they say there is no work you love, so you are choosing money between high pay you dislike and low pay you dislike; or they replace what you love with a substitute, such as keeping it as a hobby.`,
      },
      {
        time: '01:20',
        zh: `如果我是祝英台，我很喜欢梁山伯，我不喜欢马文才，但是马文才的现实条件比较好。对方的种种劝说，非常像祝英台她妈对她的劝说。`,
        en: `If I am Zhu Yingtai, I love Liang Shanbo and do not love Ma Wencai, but Ma Wencai has better material conditions. All your advice sounds exactly like Zhu Yingtai’s mother advising her.`,
      },
      {
        time: '02:50',
        zh: `没有感情的工作，其实也是一种欺骗。你敢不敢把这些话对着你的面试官说？面试官问你为什么想做这份工作，你说：我对你们工作其实也没什么兴趣，但是听说你们给钱还不错。你找得到工作吗？`,
        en: `Work without feeling is also a kind of deception. Would you dare say this to your interviewer? They ask why you want the job, and you say: I am not really interested in your work, but I heard the pay is good. Would you get the job?`,
      },
      {
        time: '04:10',
        zh: `高薪可以买我的人，买不到我的心；高薪可以把我绑定在我工作的座位上，但是它不能把我的心绑定在创造上。`,
        en: `High pay can buy my body, not my heart; high pay can bind me to my desk, but it cannot bind my heart to creation.`,
      },
      {
        time: '05:30',
        zh: `我愿意做这样的选择，就是因为我不想做一个被挑选的人，我想做一个被需要的人。`,
        en: `I am willing to make this choice because I do not want to be someone who is selected; I want to be someone who is needed.`,
      },
    ],
    notes: [
      {
        term: { zh: '祝英台与马文才', en: 'Zhu Yingtai and Ma Wencai' },
        body: '《梁祝》里，祝英台爱梁山伯，却被安排嫁给条件更好的马文才。詹青云用它把“高薪不喜欢”翻译成“条件好但不爱的人”。',
        bodyEn:
          'In the Butterfly Lovers, Zhu Yingtai loves Liang Shanbo but is arranged to marry the better-off Ma Wencai. Zhan uses it to translate “high pay you dislike” into “a better-off person you do not love.”',
      },
      {
        term: { zh: '被挑选／被需要', en: 'selected / needed' },
        body: '被挑选是被动等待别人定价，被需要是别人因你的能力与价值来找你。它把职业选择从薪水比较改成主体位置。',
        bodyEn:
          'Being selected is passively waiting for others to price you; being needed is others seeking you for your ability and value. It shifts career choice from salary comparison to subject position.',
      },
    ],
    keyPhrases: [
      {
        zh: '替代方案',
        en: 'substitute',
        note: '把喜欢的事降级为爱好，把工作降级为赚钱。詹青云指出这不是解决问题，而是把问题挪到生活之外。',
        noteEn:
          'Demoting what you love to a hobby and work to earning money. Zhan argues this does not solve the problem; it moves the problem outside life.',
      },
      {
        zh: '演戏',
        en: 'performance',
        note: '没有感情的工作要每天表演热情。它解释了为什么高薪仍然让人疲惫：成本不只是时间。',
        noteEn:
          'Work without feeling requires daily performance of enthusiasm. It explains why high pay still exhausts: the cost is not only time.',
      },
      {
        zh: '创造',
        en: 'creation',
        note: '高薪买得到执行，买不到创造。詹青云把“喜欢”从情绪写成生产力。',
        noteEn:
          'High pay buys execution, not creation. Zhan turns “liking” from a feeling into a productive force.',
      },
    ],
    takeaways: [
      '先指出对方绕开了题目的真实选项，再展开自己的论证。',
      '用大众熟悉的故事做结构映射，可以让抽象的职业选择立刻有情感重量。',
      '把“喜欢”论证成创造力来源，而不是单纯的情绪满足。',
    ],
    takeawaysEn: [
      'First show that the other side avoided the real options, then build your own case.',
      'A familiar story mapped onto the question gives an abstract career choice immediate emotional weight.',
      'Argue that “liking” is a source of creativity, not mere emotional satisfaction.',
    ],
  },
];
