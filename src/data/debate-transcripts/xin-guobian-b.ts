import type { DebateTranscript } from '@/lib/debate-transcripts/types';

/**
 * 新国辩十篇（下）。
 * 2023 决赛的正反双方结辩各收一篇，保留同一辩题下的正面交锋。
 */
export const xinGuobianB: DebateTranscript[] = [
  {
    slug: '2023-trafficking-same-crime',
    year: 2023,
    title: {
      zh: '拐卖妇女儿童，应不应该“买卖同罪”',
      en: 'Should Buying and Selling Trafficked People Carry the Same Penalty?',
    },
    topic: {
      zh: '当今中国，拐卖妇女儿童应该／不应该“买卖同罪”',
      en: 'In China today, buying and selling trafficked women and children should / should not carry the same penalty',
    },
    event: {
      zh: '第十届国际华语辩论邀请赛 · 初赛 B 组第一场',
      en: '10th International Chinese Debate Invitational · Preliminary B, Match 1',
    },
    side: {
      zh: '正方四辩 · 应该买卖同罪',
      en: 'Fourth speaker for the proposition — buying and selling should be punished equally',
    },
    speaker: { zh: '张依然', en: 'Zhang Yiran' },
    duration: '7:46',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1fP411Z72A/',
    videoLabel: 'Bilibili · BV1fP411Z72A',
    summary:
      '张依然把“买卖同罪”从情绪口号拉回刑法结构：买方在强奸、拘禁等后续犯罪上，往往被单独举证、单独轻判，形式上不同罪，判罚上却已经出现落差。她用“小花梅”“孙卓”作结，追问法律究竟把谁当作人：如果对非人虐待可以网开一面，所谓价值观底线就只是写在纸上。',
    summaryEn:
      'Zhang Yiran pulls “equal punishment” away from slogan and back to criminal-law structure: buyers are often separately proven and separately sentenced for rape or confinement, so the formal difference in charges already produces a gap in punishment. She closes with the names Xiaohuamei and Sun Zhuo, asking whom the law treats as a person: if inhuman abuse can be forgiven, the so-called baseline of values exists only on paper.',
    tags: ['辩论', '新国辩', '张依然', '2023', '法律', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `我方首先必须提醒大家一件事情：对方第二个论点“解救”，在他方后来完全没有推进过。为什么？第一，在过去的案例当中，法不溯及既往，所以你调整量刑空间，并不会让买方发得更重，也不会更不利于解救。第二，在未来的案例当中，双方都应该去解救。`,
        en: `First I must remind everyone: the opposition’s second argument, “rescue,” was never advanced after their opening. Why? First, in past cases the law does not apply retroactively, so adjusting the sentencing range will not make buyers suffer more, nor make rescue harder. Second, in future cases both buyers and sellers should be rescued.`,
      },
      {
        time: '01:38',
        zh: `如果这个女孩、妇女或儿童能够被解救，最好的方式不是在让她进入之后怎么让她更好地生活，而是通过重刑的方式，根本不让她进入这个地方。买方市场如此猖獗，我看到隔壁老李昨天上庭了，今天可以下地，那你告诉我，这种买方市场你该怎么去打击？`,
        en: `If a girl, a woman or a child is to be rescued, the best way is not to improve her life after she has entered this system, but to use severe punishment so that she never enters it at all. The buyer’s market is so rampant: I see Old Li next door in court yesterday and walking free today. Tell me, how do you strike down that market?`,
      },
      {
        time: '03:20',
        zh: `对于受害者而言，你都是把我关起来。凭什么在一开始你关我两个月，这叫控制人身自由；可是把我后来作为性欲的工具关两个月，就不是侵犯我的人身自由？你方没有论证。对于受害者而言，这两者没有任何区别。`,
        en: `From the victim’s perspective, you are locking me up either way. Why is it “deprivation of liberty” when you lock me up for two months at the start, but not a violation of my liberty when you later lock me up for two months as a tool for sex? You have not argued that. To the victim, there is no difference.`,
      },
      {
        time: '05:10',
        zh: `法律作为保障所有人价值观的底线。如果法律可以告诉你：我对人权的侵害可以视而不见，对那些非人的虐待可以网开一面，那我站在这里，我方觉得非常不寒而栗。`,
        en: `Law is the baseline that protects everyone’s values. If the law can tell you, “I will turn a blind eye to violations of human rights; I will make an exception for inhuman abuse,” then standing here, I find it deeply chilling.`,
      },
      {
        time: '06:42',
        zh: `我们希望看到立法者的积极作为，让立法能够成为一把利剑，去斩断小花梅们身上的铁链，去还所有孙卓们本应该在二十年前就给他们的思念。谢谢各位。`,
        en: `We hope to see legislators act: let legislation become a sharp sword that cuts the chains from women like Xiaohuamei, and returns to all the Sun Zhuos the reunion they should have had twenty years ago. Thank you.`,
      },
    ],
    notes: [
      {
        term: { zh: '买卖同罪', en: 'equal punishment for buying and selling' },
        body: '不是把“买”和“卖”写成同一个罪名，而是主张买方与卖方在刑罚上不应出现结构性轻判。张依然抓住的正是“形式上不同罪、判罚上已同罪”的矛盾。',
        bodyEn:
          'Not literally one charge for both, but the claim that buyers and sellers should not receive structurally lighter punishment. Zhang targets the contradiction: formally different charges, already equal punishment in practice.',
      },
      {
        term: { zh: '法不溯及既往', en: 'no retroactive application of law' },
        body: '新法不能用来惩罚旧法时期的行为。反方用它论证“修法救不了旧案”，张依然则用它说明修法不会让旧案买方被加重，从而拆掉对方的担忧。',
        bodyEn:
          'A new law cannot punish conduct that occurred under the old law. The opposition uses this to say reform cannot save old cases; Zhang uses it to show reform will not worsen the position of old buyers, dismantling that worry.',
      },
    ],
    keyPhrases: [
      {
        zh: '买方市场',
        en: 'the buyer’s market',
        note: '需求端足够大，拐卖才有利可图。只惩罚卖方而不动买方，等于保留市场的发动机。',
        noteEn:
          'Trafficking is profitable because demand is large. Punishing only sellers while leaving buyers untouched preserves the market’s engine.',
      },
      {
        zh: '人身自由',
        en: 'personal liberty',
        note: '收买之后持续的拘禁、控制，是独立于拐卖行为的侵害。张依然用它证明买方并非“被动接收者”。',
        noteEn:
          'Continued confinement and control after purchase are violations independent of trafficking. Zhang uses this to show the buyer is no passive recipient.',
      },
      {
        zh: '价值观底线',
        en: 'the baseline of values',
        note: '法律不只是工具，它还公开告诉社会：什么可以被容忍，什么不可以。量刑的轻重因此也是道德信号。',
        noteEn:
          'Law is not only a tool; it publicly tells society what will and will not be tolerated. Sentencing severity is therefore also a moral signal.',
      },
    ],
    takeaways: [
      '政策题先把“罪名”与“判罚”分开，才能看清对方说的“已经同罪”到底在同什么。',
      '用具体受害者的名字收束，比抽象谈“人权”更能让听众感到法律的分量。',
      '反驳“修法没用”时，可以直接承认法不溯及既往，再说明这恰好证明旧案不会被加重。',
    ],
    takeawaysEn: [
      'In a policy debate, separate the charge from the sentence; only then can you see what the opponent means by “already equal.”',
      'Close with the names of concrete victims; it conveys the weight of law more than abstract talk of human rights.',
      'To answer “reform is useless,” concede no retroactivity and then show it actually proves old cases will not be worsened.',
    ],
  },
  {
    slug: '2023-ai-art',
    year: 2023,
    title: {
      zh: 'AI 绘画，是不是艺术',
      en: 'Is AI Painting Art?',
    },
    topic: {
      zh: 'AI 绘画是／不是艺术',
      en: 'AI painting is / is not art',
    },
    event: {
      zh: '第十届国际华语辩论邀请赛 · 哲理辩论 8.0',
      en: '10th International Chinese Debate Invitational · Philosophy Debate 8.0',
    },
    side: {
      zh: '反方总结 · AI 绘画不是艺术',
      en: 'Closing for the opposition — AI painting is not art',
    },
    speaker: { zh: '梁秋阳', en: 'Liang Qiuyang' },
    duration: '8:26',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV17Y411R7Ze/',
    videoLabel: 'Bilibili · BV17Y411R7Ze',
    summary:
      '梁秋阳不否认 AI 能生成好看的图，他否认的是“好看”足以构成艺术。艺术是人从有限走向无限的相遇：哥特式教堂用尖顶逼近上帝，马蒂斯用暖色与安乐椅创造平静，都是人把摸不着的东西变成可感之物。AI 绘画的本质不是绘画，而是语言：prompt 被拆成色调、锐度、模糊度，画框背后只有算法与芯片。真正的价值在语言之外，所以面对艺术，我们最后能给出的是沉默。',
    summaryEn:
      'Liang does not deny that AI can produce beautiful images; he denies that beauty is enough for art. Art is an encounter in which a finite person reaches toward the infinite: Gothic churches approach God through their spires, and Matisse creates calm through warm colour and the image of an armchair. Both turn something intangible into something we can feel. AI painting is not really painting but language: the prompt is broken down into hue, sharpness and blur, and behind the frame there is only algorithm and chip. Real value lies beyond language, so what we finally offer before art is silence.',
    tags: ['辩论', '新国辩', '梁秋阳', '2023', '艺术', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `我感觉我在跟时间赛跑。终于有时间可以解释一下刚才哲耀学长提问的：到底什么是有限中的无限？难道就仅仅是我从一个没有灵魂的地方中想象出灵魂吗？这是其中一块。另外一块是什么？这个世界上有些东西，它存在又不存在。说它存在，是它概念中存在；说它不存在，是它现实中不存在。我们怎么与它沟通？怎么看见它？怎么拥抱它？靠艺术。艺术很多时候的意义，就是创造出了那些我们以为不存在的东西，捍卫了那些我们想要守护的，证明了那些我们没法遗忘的。`,
        en: `I feel I am racing against time. Now I finally have a chance to explain what Senior Zheyao asked: what exactly is “the infinite within the finite”? Is it merely imagining a soul where there is no soul? That is one part. What is the other? Some things in this world both exist and do not exist. They exist in concept; they do not exist in reality. How do we communicate with them? How do we see them? How do we embrace them? Through art. That is often what art means: it creates what we thought did not exist, defends what we want to protect, and proves what we cannot forget.`,
      },
      {
        time: '00:59',
        zh: `大家觉得什么是高？绝对的高度，是我们现在见到的摩天大楼。那中世纪的人怎么办呢？哥特式教堂看起来很多时候都比古罗马风格的教堂要高一些。为什么？因为他们发现，我只需要把一座罗马式教堂两边的楼建得稍微矮一点，中间那个主楼特别高；我只需要把拱顶上面的圆弧变成带一点尖的，变成两个尖形的拱顶拼在一起，就会给大家一种视觉上更高的感受。高意味着什么？对于建教堂的人来说，高意味着更接近上帝。我们什么时候见过真正的平静？没有人知道什么叫真正的平静。可是马蒂斯试图创造出真正的平静，所以他告诉我们，艺术应该像一张安乐椅，让观众躺在上面的时候，眼睛像过节一样。所以如果你真的去看马蒂斯，你会发现他很多时候用的都是暖色调。为什么？因为他认为这样可以最好地保护大家的情绪，让你看着他的画的时候，感受到真正的平静。平静是一个概念，一种状态，一个摸不着的心情，可是在艺术当中，它存在了出来。`,
        en: `What do we think height is? Absolute height is the skyscraper we see today. So what did people in the Middle Ages do? Gothic churches often look taller than churches in the old Roman style. Why? They discovered that they only needed to build the two side towers of a Romanesque church a little lower and the central tower especially high; they only needed to turn the round arch into a slightly pointed one, joining two pointed arches together, and it would give everyone a sensation of greater height. And what did height mean? To the church builders, height meant being closer to God. When have we ever seen true calm? No one knows what true calm is. But Matisse tried to create true calm, and so he told us that art should be like a good armchair, so that when the audience lies back in it, their eyes feel like it is a holiday. So if you really look at Matisse, you will find that he often uses warm tones. Why? Because he believed this best protects our emotions, so that while you look at his painting you feel true calm. Calm is a concept, a state, a mood you cannot touch, yet in art it comes into existence.`,
      },
      {
        time: '02:12',
        zh: `所以今天我想讲的最后一个观点——所谓的艺术的本质，这句话有些僭妄，因为无人有资格谈及艺术的本质。但它是我在准备这道辩题当中最大的收获，也是最想分享给大家的观点：为什么 AI 绘画不是艺术？因为人比我们想象当中的更加伟大。大家觉得 AI 绘画是绘画吗？刚才哲耀学长展现了这么多的画，AI 绘画是绘画吗？不是。AI 绘画的本质是语言。毕加索在画画的时候，手上有颜料、有笔，面前有纸、有素材，脑海当中有景象，心中有回忆，他是在画画。可是 AI 绘画的过程是什么？AI 的背后是设计它的编程语言。当我们把 prompt，也就是描述我们画的那句指令输入进去的时候，我们输入的是指令语言。“雪山上中国风格的建筑，忧伤的、带着蓝色的色调”——连“忧伤”这个词都会被背后的算法拆解成冷色调、拆解成锐利值、拆解成模糊度、拆解成对比度、拆解成颜色的饱和度。然后呢，一幅画就出来了。`,
        en: `So the last point I want to make today — the so-called essence of art. That phrase is a little presumptuous, because no one is qualified to speak of the essence of art. But it is the greatest gain from preparing this motion, and the point I most want to share: why is AI painting not art? Because human beings are greater than we imagine. Do you think AI painting is painting? Senior Zheyao showed so many pictures just now — is AI painting painting? No. The essence of AI painting is language. When Picasso painted, he had paint and a brush in his hands, paper and material before him, an image in his mind and memories in his heart: he was painting. But what is the process of AI painting? Behind AI is the programming language that designs it. When we enter the prompt, the instruction that describes our picture, what we are entering is instruction-language. “A Chinese-style building on a snowy mountain, melancholy, with blue tones” — even the word “melancholy” will be broken down by the algorithm behind it into cool tones, into sharpness values, into blur, into contrast, into colour saturation. And then a picture comes out.`,
      },
      {
        time: '03:33',
        zh: `我问各位，这个世界上就没有比语言更澎湃、更庞大、语言覆盖不了的事情吗？这个观点是我认为今天打反方最难的一点，因为我要在一屋子喜欢语言、艺术和辩论的人面前，去论证语言的无能为力。可是语言的无能为力是真实存在的。在昨天，我的好朋友输了比赛，我的心情特别糟糕。这个冬天，非常多的人，他们的亲人永远地离开了他们。当我们遇到这些事情的时候，你会一瞬间感觉到语言的无力、语言的乏味。我今天早上试着输入一句文字：“只要够努力，我就可以打败所有人。”它给了我一幅画，下面告诉我：“只要充值，还可以再来五百幅。”我那一瞬间觉得被冒犯。`,
        en: `I ask everyone: is there nothing in this world more surging, more vast than language, nothing that language cannot cover? This is the hardest part of arguing the opposition today, because I have to prove the powerlessness of language in a room full of people who love language, art and debate. But the powerlessness of language is real. Yesterday my good friend lost a match, and I felt terrible. This winter, so many people have lost relatives forever. When we meet things like this, you feel in an instant the weakness and the dullness of language. This morning I tried entering a sentence: “As long as I work hard enough, I can defeat everyone.” It gave me a painting, and underneath it told me: “Just top up, and you can have five hundred more.” In that moment I felt insulted.`,
      },
      {
        time: '04:42',
        zh: `我相信在座各位，你们心里都一定有自己珍贵的情绪，一定都有自己想守护的东西。你们一定都会承认，这个世界上有一些东西是语言所无能为力的。那一瞬间，只有那些浓烈的色彩、那些孤高的幻影、脑海当中萦绕的旋律，有一定的资格在某一个瞬间给你些许告慰。就好像我特别喜欢的一首诗里说的：你喜欢的人哭了，你会去安慰他，因为你知道怎么安慰；你爱的人哭了，你唯一的感觉是你只想陪他一起哭。`,
        en: `I believe everyone here has emotions you treasure and things you want to protect. You must all admit that there are things in this world that language cannot reach. In that moment, only intense colours, solitary visions, melodies lingering in the mind have some right to offer you a little comfort. As a poem I love says: when the person you like cries, you go to comfort them, because you know how; when the person you love cries, your only feeling is that you want to cry with them.`,
      },
      {
        time: '05:15',
        zh: `在《老友记》里面，Rachel 列了一张理想伴侣的清单：又有钱、又帅、又时尚、非常忠诚、绝不出轨……可是大家都知道，她最后跟谁在一起？Ross。没有一句话符合这个描述。如果我问在座各位，你们心目当中的理想伴侣是什么，你们一定可以把这张纸写满；我只要问得足够多，你一定可以描述出你心目中理想伴侣的形象，而且那一定是对的。就好像我们输入给 AI 的指令，那一定是对的。但当你写完了那一刻，你一定会像我一样意识到语言的无力。为什么？因为你会知道，什么时候你遇到真爱：不是你遇到一个满足上面每一条细则的人，而是你遇到一个让你愿意为了他抛弃上面每一条细则的人。真正的价值，在语言之外。`,
        en: `In Friends, Rachel makes a list of the ideal partner: rich, handsome, stylish, utterly loyal, never unfaithful… But everyone knows whom she ends up with: Ross. Not one line on the list describes him. If I ask everyone here what your ideal partner is, you could fill this page; ask me enough questions and you could describe the image of your ideal partner, and it would all be correct. It is like the instructions we type into AI: they are correct. But the moment you finish writing, you will realise, as I did, the powerlessness of language. Why? Because you will know when you have met true love: not when you meet someone who satisfies every item on the list, but when you meet someone for whom you are willing to throw away every item on the list. Real value lies beyond language.`,
      },
      {
        time: '06:25',
        zh: `所以，我非常清楚 AI 的进步到了什么程度，但是当我发现这一点的时候，我无比自豪。大家可能没有想过，ChatGPT 出来之后，我作为一个辩手非常焦虑，因为我感觉辩论已经是一个等死的艺术了。我本科在物理学院，我很清楚，只要自然语言处理够发达，我们早晚有一天会迎来 AI 的注视。那个面目模糊不清的科技之神，把眼光投来的一瞬间，他会赐给我们一场 AI 辩手和人类辩手的、这世界上历史上最后一次堂堂正正的辩论比赛。然后在那场对决之后，辩论就会变成一个小圈子的游戏。可是这一刻，我突然意识到，那是因为我太矮化自己了。我如此担忧 AI 会超越人类，本质不是因为 AI 多强大，而是我把人类放在了 AI 的那个赛道上，去跟它比较。可是飞鸟为什么要担心鲸鱼比自己游得快呢？AI 的精准、AI 的渊博、AI 的快速，当然是人类无法企及的。可是人类的情感、人类的感受……最新的 AI 技术，AGI，中间加那个 General，它可以做到的事情夸张到——我甚至可以试图模仿出一个灵魂，给它成长过程当中的关键事件，我去给它的人生建模，我拥有一个培养皿中的、一个单片机芯片里面的灵魂，一个主机箱里面的生命和自我意识。这够厉害了吧？可是它依然不是艺术。为什么？你告诉我，你用十行、十万行、一百万行代码，能够模拟我的一生吗？我不信。因为我用一百万字，都写不完我人生当中真正精彩的一天。`,
        en: `So I know very well how far AI has advanced, and when I realised this I felt immensely proud. Perhaps you have not thought about it: after ChatGPT appeared, as a debater I was deeply anxious, because I felt debate was already an art waiting to die. I studied physics as an undergraduate; I know very well that once natural language processing is advanced enough, sooner or later we will meet the gaze of AI. That faceless god of technology, in the instant it turns its eyes on us, will grant us one match between an AI debater and a human debater — the last fair and open debate competition in the history of this world. After that duel, debate will become a game for a small circle. But in this moment I suddenly realised: that is because I had belittled myself. I worried so much that AI would surpass humanity, not because AI is so powerful, but because I had put humanity on AI’s track and compared us there. But why should a bird worry that a whale swims faster? AI’s precision, AI’s erudition, AI’s speed are of course beyond human reach. But human emotion, human feeling… The latest AI technology, AGI — with that “General” in the middle — can do things so extreme that I might even try to imitate a soul: give it the key events of a growing life, build a model of its life, and possess a soul in a petri dish, in a single-chip, a life and self-awareness inside a computer case. Impressive enough? Yet it is still not art. Why? Tell me: with ten lines, a hundred thousand lines, a million lines of code, can you simulate my life? I do not believe it. Because with a million words I cannot finish writing one truly wonderful day of my life.`,
      },
      {
        time: '08:12',
        zh: `所以真正面对艺术的时候，我们需要的不是语言，是这个——沉默。谢谢。`,
        en: `So when we truly face art, what we need is not language, but this — silence. Thank you.`,
      },
    ],
    notes: [
      {
        term: { zh: '马蒂斯的安乐椅', en: 'Matisse’s armchair' },
        body: '马蒂斯曾把艺术比作一张舒适的安乐椅，希望疲惫的人能在画前得到休息。梁秋阳借它说明：艺术不是把概念讲清楚，而是让“平静”这种摸不着的东西被看见。',
        bodyEn:
          'Matisse once compared art to a comfortable armchair, hoping tired people could rest before a painting. Liang uses it to show that art does not explain a concept; it makes something intangible, like calm, visible.',
      },
      {
        term: { zh: '飞鸟与鲸鱼', en: 'The bird and the whale' },
        body: '飞鸟不必和鲸鱼比游泳，因为两者根本不在同一条赛道上。梁秋阳用它拆掉“AI 全面超越人类”的焦虑：把人类放在 AI 的指标上比较，本身就是范畴错误。',
        bodyEn:
          'A bird need not race a whale, because they are not on the same track. Liang uses this to dismantle the anxiety of “AI surpassing humanity in every way”: measuring humans by AI’s metrics is a category mistake.',
      },
    ],
    keyPhrases: [
      {
        zh: '有限中的无限',
        en: 'the infinite within the finite',
        note: '人是有边界的，却能在艺术里触到没有边界的东西。梁秋阳用它定义艺术，而不是用“好看”定义艺术。',
        noteEn:
          'Humans are bounded, yet in art they can touch something unbounded. Liang defines art by this, not by beauty.',
      },
      {
        zh: 'AI 绘画的本质是语言',
        en: 'AI painting is essentially language',
        note: ' prompt 是语言，算法也是语言；语言能描述色调、锐度和饱和度，却覆盖不了那些无法被拆成参数的情绪。',
        noteEn:
          'The prompt is language and the algorithm is language; language can specify hue, sharpness and saturation, but it cannot cover emotions that will not reduce to parameters.',
      },
      {
        zh: '真正的价值在语言之外',
        en: 'real value lies beyond language',
        note: '这是整篇总结的落点：艺术之所以不可被 AI 取代，不是因为技术不够强，而是因为人最珍贵的东西本来就不在语言里。',
        noteEn:
          'This is the landing point: art is not irreplaceable because technology is weak, but because what is most precious in humans was never inside language.',
      },
    ],
    takeaways: [
      '把“是不是艺术”从作品外观移到创作主体：谁在意图、谁在判断、谁承担后果。',
      '用哥特教堂、马蒂斯、老友记三个具体例子，把“有限中的无限”这种抽象命题落到可感的画面上。',
      '结尾用“沉默”收束，不是放弃论证，而是让“语言之外”这个主张在停顿里被听见。',
    ],
    takeawaysEn: [
      'Move “is it art?” from the look of the work to the creating subject: who intends, who judges, who bears the consequences.',
      'Use Gothic churches, Matisse and Friends to ground an abstract idea like “the infinite within the finite” in concrete images.',
      'Ending on “silence” is not abandoning argument; it lets the claim “beyond language” be heard in the pause.',
    ],
  },
  {
    slug: '2023-love-necessity-pro',
    year: 2023,
    title: {
      zh: '爱情，是人类的必需品',
      en: 'Love Is a Human Necessity',
    },
    topic: {
      zh: '爱情是／不是人类的必需品',
      en: 'Love is / is not a human necessity',
    },
    event: {
      zh: '第十届国际华语辩论邀请赛 · 决赛',
      en: '10th International Chinese Debate Invitational · Final',
    },
    side: {
      zh: '正方结辩 · 是人类的必需品',
      en: 'Closing for the proposition — love is a human necessity',
    },
    speaker: { zh: '北京大学四辩', en: 'Peking University fourth speaker' },
    duration: '5:00',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1Zk4y1L7Z7/',
    videoLabel: 'Bilibili · BV1Zk4y1L7Z7',
    summary:
      '正方把“必需品”从“每个人都要有一段恋爱”改成“人类群体需要爱情这个观念”。他们追问：理性与自由确实能给人尊严，但那些天生缺乏理性能力的人呢？傻子、精神病患者、植物人，是否就不配拥有尊严？爱情是无条件关心他人的可能性，也是最能穿透种族、性别与阶层壁垒的力量。',
    summaryEn:
      'The proposition shifts “necessity” from “everyone must have a romance” to “the human collective needs the idea of love.” Reason and freedom can indeed confer dignity — but what about those who lack rational capacity? Are the foolish, the mentally ill, the comatose unworthy of dignity? Love is the possibility of unconditional care, and the force best able to cut through the walls of race, gender and class.',
    tags: ['辩论', '新国辩', '北京大学', '2023', '爱情', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `对方从头到尾还是在一些个人的小事。我们早就讲了，我们讲的是人类群体中要不要有爱情观念的存在。`,
        en: `The other side has stayed with small individual matters from beginning to end. We said long ago: we are talking about whether the idea of love should exist in the human collective.`,
      },
      {
        time: '00:45',
        zh: `对方对我方个人尊严提出最后一个替代方案，叫做通过理性和自由去证明他的尊严。没错，这是一种方式。我想问问各位：那傻子呢？那精神病呢？那植物人呢？他们在这个世界上不配拥有尊严吗？`,
        en: `Your last substitute for personal dignity is to prove it through reason and freedom. Yes, that is one way. But let me ask everyone: what about the fool? What about the mentally ill? What about the comatose? Do they not deserve dignity in this world?`,
      },
      {
        time: '01:35',
        zh: `理性是一种奢侈，它是接受教育和环境的结果。在这样的情况下，我方只有爱才能给他们以最后的尊严，这是社会的底线。`,
        en: `Reason is a luxury; it is the result of education and environment. In that situation, only love can give them a final dignity. This is the baseline of society.`,
      },
      {
        time: '02:22',
        zh: `对方抵抗社会分割的答案叫恻隐之心，还搬出镜像神经元。可镜像神经元本身也在爱的过程中起作用；我们要比的不是有没有恻隐之心，而是哪一种力量更能穿透人为的壁垒。爱不讲条件，所以它最强。`,
        en: `Your answer to social division is compassion, backed by mirror neurons. But mirror neurons are also at work in love. The question is not whether compassion exists, but which force can cut through man-made walls. Love asks no conditions, and that is why it is strongest.`,
      },
      {
        time: '03:18',
        zh: `我们今天从不是说你此刻没有爱情就活不下去。我们说的是：你要相信未来有被人无条件的、无理由的关心的可能性。正是这种可能性，让我们走向本质。`,
        en: `We are not saying that without love this moment you cannot survive. We are saying: believe that in the future there is the possibility of being cared for unconditionally, without reason. It is this possibility that lets us move toward essence.`,
      },
      {
        time: '04:02',
        zh: `一切的文学，关于故乡、爱情和死亡。因为故乡是我们的来路，死亡是我们的中途，爱情是我们在走这条道路的力量。`,
        en: `All literature is about home, love and death. Home is where we came from; death is our midway point; love is the strength with which we walk the road.`,
      },
      {
        time: '04:45',
        zh: `对方说爱让人彷徨、不安、惊恐。可恰恰是这种惊恐，映射出爱的美好；这种美好，让我平凡的生活能够像英雄一样熠熠生辉。`,
        en: `You say love leaves people hesitant, uneasy, terrified. But precisely that fear reflects love’s beauty — a beauty that lets an ordinary life shine like a hero’s.`,
      },
    ],
    notes: [
      {
        term: { zh: '必需品', en: 'necessity' },
        body: '正方把它从“每个个体都必须拥有”改成“人类群体不能缺少这个观念”。这一步偷换很大，但也让论证从经验统计转向社会功能。',
        bodyEn:
          'The proposition moves it from “every individual must possess it” to “the human collective cannot lack the idea.” That is a large shift, but it turns the argument from empirical counting to social function.',
      },
      {
        term: { zh: '尊严', en: 'dignity' },
        body: '反方把它绑定在理性与自由上；正方追问那些不具备理性能力的人。谁有资格被当作目的，而不是手段，是这场决赛的核心分歧。',
        bodyEn:
          'The opposition ties dignity to reason and freedom; the proposition asks about those without rational capacity. Who counts as an end rather than a means is the core disagreement of the final.',
      },
    ],
    keyPhrases: [
      {
        zh: '无条件关心',
        en: 'unconditional care',
        note: '不因为你有用、聪明、健康才关心你。正方用它把爱情从恋爱关系提升为一种社会伦理。',
        noteEn:
          'Care not because you are useful, clever or healthy. The proposition elevates love from romance to a social ethic.',
      },
      {
        zh: '理性是奢侈',
        en: 'reason is a luxury',
        note: '理性能力受教育和环境支撑，并非人人平等拥有。用它反驳“靠理性给所有人尊严”的普适性。',
        noteEn:
          'Rational capacity depends on education and environment and is not equally distributed. It challenges the universality of “dignity through reason for all.”',
      },
      {
        zh: '来路与中途',
        en: 'where we came from and the midway',
        note: '故乡、死亡、爱情三个意象构成人的时间结构。正方用文学收束，把论证转成可感的生命经验。',
        noteEn:
          'Home, death and love form the temporal structure of a life. The proposition closes through literature, turning argument into felt experience.',
      },
    ],
    takeaways: [
      '定义“必需品”时，先问是每个个体必需，还是群体必需；范围一变，举证责任全变。',
      '用“谁被排除”反问理性主义，比正面争论理性的价值更有效。',
      '结尾用文学意象可以，但前面的论证必须已经把概念偷换说清楚。',
    ],
    takeawaysEn: [
      'When defining “necessity,” ask whether it is necessary for each individual or for the collective; changing the scope changes the burden of proof.',
      'Asking “who is excluded” is a stronger challenge to rationalism than arguing about the value of reason head-on.',
      'Literary images can close a speech, but the conceptual shift must already be clear in the argument.',
    ],
  },
  {
    slug: '2023-love-necessity-con',
    year: 2023,
    title: {
      zh: '爱情，不是人类的必需品',
      en: 'Love Is Not a Human Necessity',
    },
    topic: {
      zh: '爱情是／不是人类的必需品',
      en: 'Love is / is not a human necessity',
    },
    event: {
      zh: '第十届国际华语辩论邀请赛 · 决赛',
      en: '10th International Chinese Debate Invitational · Final',
    },
    side: {
      zh: '反方结辩 · 不是人类的必需品',
      en: 'Closing for the opposition — love is not a human necessity',
    },
    speaker: { zh: '暨南大学四辩', en: 'Jinan University fourth speaker' },
    duration: '5:00',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1Zk4y1L7Z7/',
    videoLabel: 'Bilibili · BV1Zk4y1L7Z7',
    summary:
      '反方把“必需品”拉回生活：能不能回答该不该异地恋、怎么拒绝 PUA、遇到世俗阻力要不要继续？如果爱情真是必需品，它应该给出这些答案，而不只是抽象的“尊严”。他们承认爱美好，但美好不等于必需；爱是人生可以停留的站点，不是必须献祭一切的祭坛。',
    summaryEn:
      'The opposition drags “necessity” back to life: can it answer whether to do long distance, how to refuse a manipulative partner, whether to continue against family pressure? If love were a necessity, it should answer these questions, not only offer abstract “dignity.” They concede love is beautiful, but beautiful is not necessary; love is a station where life may stop, not an altar where everything must be sacrificed.',
    tags: ['辩论', '新国辩', '暨南大学', '2023', '爱情', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `对方辩友的价值除了漫天飞舞的词汇之外，什么指导性的意见都没有留下。我到底该不该异地恋？我怎么拒绝渣男？怎么拒绝 PUA？在生活的爱情当中，我该如何选择？`,
        en: `Beyond a sky full of vocabulary, your value leaves no practical guidance. Should I do long distance or not? How do I refuse a bad partner? How do I refuse manipulation? In the love of real life, how should I choose?`,
      },
      {
        time: '00:42',
        zh: `对方说爱情为人建立起了尊严，人不是手段而是目的。可是各位，这是爱的权利，不是爱情。是理性和自由让我们如此，而不是爱情让我们如此。康德一辈子没有接受过爱情，可理性照样让他有尊严。`,
        en: `You say love establishes human dignity, that people are ends rather than means. But everyone, that is the right to love, not love itself. It is reason and freedom that make us so, not love. Kant never received romantic love in his life, yet reason still gave him dignity.`,
      },
      {
        time: '01:34',
        zh: `对方第二个论点叫爱情打破壁垒。可如果没有被爱情打破壁垒的人，他就不是人吗？理性和反思同样能打破壁垒。罗翔评价卢梭：他只爱抽象的人，不爱具体的人。`,
        en: `Your second argument is that love breaks down walls. But is someone who has not had a wall broken by love therefore not human? Reason and reflection can break walls too. Luo Xiang said of Rousseau: he loved abstract humanity, not concrete people.`,
      },
      {
        time: '02:28',
        zh: `今天有一个渣男在 PUA，对方说你可以远远离开，但还是可以想着他。可我们要的是过自己独立自主的人生，勇敢走下去。`,
        en: `A manipulative partner is controlling someone today. You say she can leave from afar but still keep him in her thoughts. What we want is for her to live her own independent life and walk on bravely.`,
      },
      {
        time: '03:18',
        zh: `爱情永远都是跟多元站在一起的，爱情永远都不是跟必需品这种单向的倡导站在一起的。爱情有时甚至帮我们建筑壁垒：他不爱我的瞬间，我意识到我们有两个世界，中间有性别、阅历、性取向的壁垒。`,
        en: `Love always stands with plurality; love never stands with a one-directional advocacy called “necessity.” Sometimes love even builds walls: in the moment he does not love me, I realize we are two worlds, separated by gender, experience, sexual orientation.`,
      },
      {
        time: '04:12',
        zh: `爱是我们生命中一个无比美好的、无比清澈的、可以去停留的站点。但也恰恰如此，它不是我们人生最终的祭坛，不是我们要奉献一切、抛开自我、去献祭的地方。`,
        en: `Love is an incomparably beautiful, incomparably clear station where we may stop in life. But precisely because of that, it is not the final altar of our lives, not a place where we must offer everything and sacrifice the self.`,
      },
    ],
    notes: [
      {
        term: { zh: '必需品', en: 'necessity' },
        body: '反方的检验标准很朴素：如果一样东西是必需品，缺少它应当造成可指认的损害，它也应该能指导缺爱的人如何生活。抽象尊严回答不了这些问题。',
        bodyEn:
          'The opposition’s test is plain: if something is a necessity, lacking it should cause identifiable harm, and it should guide those who lack it. Abstract dignity cannot answer those questions.',
      },
      {
        term: { zh: '祭坛', en: 'altar' },
        body: '把爱情从“必须献祭一切”的位置上拉下来。反方不是否定爱，而是否定把爱变成唯一意义来源的绝对化。',
        bodyEn:
          'It pulls love down from the position of “sacrifice everything.” The opposition does not deny love; it denies the absolutism that makes love the only source of meaning.',
      },
    ],
    keyPhrases: [
      {
        zh: '指导性意见',
        en: 'practical guidance',
        note: '反方反复追问“那我到底该怎么做”。这是把高概念拉回日常决策的检验方式。',
        noteEn:
          'The opposition keeps asking, “So what should I actually do?” It is a test that pulls high concepts back to everyday decisions.',
      },
      {
        zh: '多元',
        en: 'plurality',
        note: '人生的意义来源不止爱情：友谊、事业、亲情、创造。反方用多元对抗“必需品”的单一性。',
        noteEn:
          'Meaning has many sources besides love: friendship, work, family, creation. Plurality is the opposition’s answer to the singularity of “necessity.”',
      },
      {
        zh: '站点',
        en: 'station',
        note: '可以停留，也可以继续走。这个比喻同时保留了爱的价值与人的自由。',
        noteEn:
          'A place where one may stop, and also leave. The image preserves both the value of love and human freedom.',
      },
    ],
    takeaways: [
      '遇到宏大概念，先问它能不能回答具体处境；不能回答，往往说明它被抬得太高。',
      '承认对方价值的一部分（爱很美好），再否定其“必需”，比全盘否定更稳。',
      '用“站点／祭坛”这类空间比喻，可以把“重要”与“唯一”清楚分开。',
    ],
    takeawaysEn: [
      'With a grand concept, first ask whether it can answer concrete situations; if not, it may be lifted too high.',
      'Concede part of the opponent’s value — love is beautiful — and then deny its “necessity”; this is steadier than total rejection.',
      'Spatial metaphors like “station / altar” clearly separate “important” from “the only.”',
    ],
  },
  {
    slug: '2025-track-wilderness',
    year: 2025,
    title: {
      zh: '人生应有轨道，还是应是旷野',
      en: 'Should Life Follow a Track or Be a Wilderness?',
    },
    topic: {
      zh: '人生应有轨道／人生应是旷野',
      en: 'Life should follow a track / life should be a wilderness',
    },
    event: {
      zh: '2025 bilibili 新国辩 · 国际华语辩论邀请赛决赛',
      en: '2025 bilibili New Guobian · International Chinese Debate Invitational Final',
    },
    side: {
      zh: '正方结辩 · 人生应有轨道',
      en: 'Closing for the proposition — life should follow a track',
    },
    speaker: { zh: '武汉大学四辩', en: 'Wuhan University fourth speaker' },
    duration: '6:00',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1okwreGEH4/',
    videoLabel: 'Bilibili · BV1okwreGEH4',
    summary:
      '正方不把“轨道”理解为监狱，而理解为社会对普通人作出的确定性承诺：清晰的上升通路、可预期的规则、失败后仍能重来的保障。他们反问：找不到工作、被 AI 取代，真是年轻人“心态不够开放”吗？如果结构问题被说成个人心态，旷野就不再自由，而是另一种苛责。',
    summaryEn:
      'The proposition does not treat a “track” as a prison, but as society’s promise of certainty to ordinary people: a clear path upward, predictable rules, and a guarantee that failure can be retried. They ask: is unemployment or being replaced by AI really a matter of a young person’s “closed mind”? If structural problems are recast as personal attitude, the wilderness is no longer freedom but another form of blame.',
    tags: ['辩论', '新国辩', '武汉大学', '2025', '人生', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `本来就没有轨道，人生是旷野。而它本来就是旷野，你要学会的是怎么样和这个旷野共处，要调整自己的心态，去应对这个环境的变化。`,
        en: `There was never a track to begin with; life is a wilderness. And since it is already a wilderness, what you must learn is how to live with it, to adjust your mindset and respond to changes in the environment.`,
      },
      {
        time: '01:05',
        zh: `山火来了，我知道有消防员，这就是社会。动荡的下面，是人类对确定性的呼号。`,
        en: `When a wildfire comes, I know there are firefighters — that is society. Beneath the turbulence is humanity’s cry for certainty.`,
      },
      {
        time: '02:20',
        zh: `在当前这个多变的时代背景之下，到底谁的立场是更好的？你方自由辩的口径叫做“我要找内心的安宁，以对抗多变的外部环境”。可是你最开始告诉我：时代的风口在哪，我去哪。`,
        en: `In this volatile era, whose position is actually better? In free debate you said, “I want inner peace to withstand a changing external environment.” But at the beginning you told me: wherever the wind of the times blows, I go.`,
      },
      {
        time: '03:40',
        zh: `找不到工作是我的问题吗？是我心态不够开阔吗？我失业了，是因为我自己心态不够放松吗？我今天被 AI 取代了，是因为我自己太懒了吗？不是的。我们在呼喊确定性，所以这才是这个社会应该给的事情。`,
        en: `Is unemployment my problem? Is it because my mindset is not open enough? Am I unemployed because I am not relaxed enough? Am I replaced by AI because I am too lazy? No. We are crying out for certainty; that is what society should provide.`,
      },
      {
        time: '05:00',
        zh: `输的意义是什么？是武汉大学等了三年，有今年我们才会站在这儿。输的意义在于痛苦，让我自己清醒，让我知道我自己有希望、有未来，我要在下一次才去争取。`,
        en: `What is the meaning of losing? Wuhan University waited three years; only because of this year do we stand here. Losing means pain that wakes me up, that lets me know I still have hope and a future, and that I must fight for it next time.`,
      },
    ],
    notes: [
      {
        term: { zh: '轨道', en: 'track' },
        body: '在正方这里不是“被安排好的一生”，而是可预期的规则与上升通道。它代表社会对普通人的承诺，而不是对天才的束缚。',
        bodyEn:
          'For the proposition it is not a pre-scripted life, but predictable rules and a path upward. It represents society’s promise to ordinary people, not a cage for geniuses.',
      },
      {
        term: { zh: '旷野', en: 'wilderness' },
        body: '反方把它当作自由与可能性；正方反问：没有路标、没有保障的旷野，对资源不足的人是否只是更残酷的竞争。',
        bodyEn:
          'The opposition treats it as freedom and possibility; the proposition asks whether a wilderness without signposts or security is simply a harsher competition for those with fewer resources.',
      },
    ],
    keyPhrases: [
      {
        zh: '确定性',
        en: 'certainty',
        note: '不是保证成功，而是保证规则可预期、失败可重来。正方把它当作社会最基本的公共品。',
        noteEn:
          'Not a guarantee of success, but predictable rules and a chance to retry after failure. The proposition treats it as society’s most basic public good.',
      },
      {
        zh: '结构问题',
        en: 'structural problem',
        note: '失业、被 AI 取代并非纯个人选择。把结构问题说成心态问题，是正方最有力的一击。',
        noteEn:
          'Unemployment and AI replacement are not purely personal choices. Calling a structural problem an attitude problem is the proposition’s strongest blow.',
      },
      {
        zh: '风口',
        en: 'the wind of the times',
        note: '反方一边说要内心安定，一边追逐时代风口。正方用这个矛盾说明“旷野”叙事并不自洽。',
        noteEn:
          'The opposition speaks of inner stability while chasing the latest wind. The proposition uses that contradiction to show the wilderness narrative is not coherent.',
      },
    ],
    takeaways: [
      '把“自由”与“保障”对举时，要追问谁有资源承受自由的代价。',
      '用连续反问把结构问题从个人心态里夺回来，情绪与逻辑同时到位。',
      '结尾用自己的失败经历作证，比抽象谈“社会承诺”更能让立场落地。',
    ],
    takeawaysEn: [
      'When opposing freedom to security, ask who has the resources to bear the cost of freedom.',
      'A run of rhetorical questions reclaims a structural problem from personal attitude; emotion and logic arrive together.',
      'Closing with one’s own defeat makes “society’s promise” land better than abstract talk.',
    ],
  },
];
