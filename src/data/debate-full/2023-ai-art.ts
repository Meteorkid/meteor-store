import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { stage, turn } from './helpers';

/**
 * 2023 第十届新国辩哲理辩论 8.0Ⅰ：张哲耀 vs 梁秋阳。
 * 按全场视频 BV17Y411R7Ze（1:43:01）离线转写、逐段校对。
 */
export const aiArtFull: DebateTranscript = {
  slug: '2023-ai-art',
  year: 2023,
  title: { zh: 'AI 绘画是不是艺术', en: 'Is AI Painting Art?' },
  topic: { zh: 'AI 绘画是／不是艺术', en: 'Is AI painting art, or not?' },
  event: { zh: '第十届新国辩 · 哲理辩论 8.0Ⅰ', en: '10th New Guobian · Philosophy Debate 8.0 I' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '张哲耀 / 梁秋阳', en: 'Zhang Zheyao / Liang Qiuyang' },
  team: { zh: '张哲耀 vs 梁秋阳', en: 'Zhang Zheyao vs Liang Qiuyang' },
  duration: '67:30',
  format: 'full',
  excerpt: false,
  affirmative: { zh: '正方 · 张哲耀 · AI 绘画是艺术', en: 'Affirmative · Zhang Zheyao · AI painting is art' },
  negative: { zh: '反方 · 梁秋阳 · AI 绘画不是艺术', en: 'Negative · Liang Qiuyang · AI painting is not art' },
  formatLabel: { zh: '哲理辩论 1v1 · 完整全场', en: 'Philosophy debate 1v1 · full debate' },
  sourceNote: {
    zh: '据第十届新国辩哲理辩论 8.0Ⅰ全场视频（Bilibili BV17Y411R7Ze，1:43:01；辩论本体约 28:44–1:35:33）离线转写整理。赛制为双方各两轮八分钟陈词、主席两轮提问、反方先结辩。已删去开场解说、题解、自我介绍、投票与赛后聊天，保留正反双方全部发言轮次；对口语重复和识别错误作了压缩校正。属于完整赛制整理稿，不是出版级逐字稿。赛果：反方梁秋阳 186 票对正方张哲耀 111 票。',
    en: 'Transcribed from the full video of the 10th New Guobian Philosophy Debate 8.0 I (Bilibili BV17Y411R7Ze, 1:43:01; debate about 28:44–1:35:33). Format: two eight-minute speeches each, two rounds of host questions, negative closing first. Opening commentary, topic briefing, introductions, voting and post-match chat were removed; all speech rounds are preserved, with verbal repetition and recognition errors compressed. A complete formatted transcript, not a verbatim record. Result: Liang Qiuyang 186, Zhang Zheyao 111.',
  },
  summary:
    '正方张哲耀把“AI 绘画是不是艺术”拆成两个问题：人类绘画是不是艺术，以及 AI 与人类绘画有没有本质区别。他认为没有；AI 可以是工具，也可以是非人类画家，而 AI 因“不懂常识”产生的错误，恰恰可能是原创性。反方梁秋阳认为，艺术是人与另一个灵魂的相遇，是“有限中的无限”；AI 绘画的本质不是绘画而是语言，prompt 被拆成色调、锐度、模糊度，画框背后只有算法与芯片。双方在后半段围绕作者意图、作者之死、杜尚的小便池、凯奇《4 分 33 秒》、钟表与芯片展开交锋。最终梁秋阳获胜。',
  summaryEn:
    'Zhang Zheyao splits the motion into two questions: is human painting art, and is there an essential difference between AI and human painting? He says no: AI can be a tool or a non-human painter, and its very failures of common sense may be originality. Liang Qiuyang argues that art is an encounter with another soul, “the infinite within the finite”; AI painting is not painting but language, its prompt decomposed into hue, sharpness and blur, with only algorithm and chip behind the frame. They clash over intention, the death of the author, Duchamp’s urinal, Cage’s 4’33”, watches and chips. Liang won.',
  tags: ['新国辩', '哲理辩论', '张哲耀', '梁秋阳', '2023', '完整全场'],
  videoUrl: 'https://www.bilibili.com/video/BV17Y411R7Ze',
  videoLabel: 'Bilibili · 第十届新国辩哲理辩论 8.0Ⅰ全场',
  stages: [
    stage(
      'opening-aff',
      'opening',
      '正方一辩陈词',
      'Affirmative opening',
      '张哲耀 · 八分钟陈词',
      'Zhang Zheyao · eight-minute constructive',
      '8:00',
      [
        turn(
          'aff',
          `各位好。AI 绘画是不是艺术？这是一个时髦的题目，很多辩论赛都在打。我先做一点“便民服务”，方便学弟妹点进来借鉴论点。

如果是竞技辩论，我们正方大概会这样打：先把题目翻译成两个问题。第一，人类绘画是不是艺术？这没有争议，原始人在洞穴里的壁画可能就是艺术的起源。第二，AI 绘画跟人类绘画有没有本质区别？我们的答案是：没有。也许有程度、形式的区别，但没有本质区别。所以人类绘画是艺术，AI 绘画也是艺术。

AI 绘画可以分成两种：一种是人用 AI 绘画，一种是大模型自动自发地绘画。如果是人用 AI 绘画，AI 只是一种作画工具，人机绘画只是人类绘画的一种形式；凭什么用老旧工具画是艺术，用新潮工具画就不是？没有道理。如果是 AI 自动自发地绘画，AI 就是一种非人类画家，相当于外星人在画画；凭什么地球人、画家画画是艺术，外星人或 AI 画画就不是？所以两者没有本质区别。

反方会说有。那我们记住两句口诀：第一句叫“证有不证无”，第二句叫“拖人类下水”。

“证有不证无”是说：主张有本质区别的一方，要承担主要举证责任；主张无的一方，不可能穷尽一切可能来证明无。要求主张无的一方负主要举证责任，不合理。这就是黑天鹅、罗素的火星茶壶要处理的问题。

“拖人类下水”是说：反方不管讲人类跟 AI 有什么本质区别，你就把人类也拖下水。他说人类有自由意志、AI 没有，你可以说“我觉得人类好像也没有自由意志”；他说 AI 什么都不懂，活在中文房间里，你可以说“人类的脑袋好像也是一种中文房间”。他对 AI 做人身攻击，你就对人类做人身攻击，大家难兄难弟、半斤八两。就算反方证明两者有某种本质区别，这个区别也可能跟“是不是艺术”没有关系——画家有左撇子、右撇子，就算这是本质区别，也跟画是不是艺术无关。

最后我们还可以上个价值：人类认为自己跟 AI 有本质区别，这是一种虚荣，希望自己很特别、有一种本质上的尊贵，于是稍微一厢情愿地想象出很多有的没有的东西。我们还是活得清醒一点比较好。

如果是竞技辩论，正方大概至少可以打这些。有没有问题？没有问题的话，学弟妹现在就可以关掉、可以离开了；接下来是哲理辩。

“AI 绘画是不是艺术”，我再翻译一下：它真正的意思是，AI 绘画有没有艺术性，它的艺术性在哪里。很多人觉得 AI 绘画不是艺术，因为“我没看到艺术性，它艺术性在哪？”而且这是“证有不证无”，应该由主张有艺术性的一方——也就是正方——来负举证责任，解释艺术性在哪、有什么艺术性。

行吧，那我们来看看 AI 绘画有什么艺术性。我先不讲，大家先看。

第一张，就是去年发生的那件事：这幅画叫《太空歌剧院》，美国哥们 Jason Allen 看了 AI 的画以后深受感动，觉得要跟人类宣扬 AI 绘画的美好，就用 AI 画了这幅画，去参加科罗拉多州博览会的数字艺术类比赛，结果拿了头奖。评审说，我们事先不知道这是 AI 画的；不过就算当初知道，我们还是会把这个头奖颁给他，因为我们要的就是能讲述故事的作品，他觉得这已经做到了。很多参赛者批评、很生气，说这是作弊，靠 AI 完成作品算什么英雄好汉。大家注意：参赛者不是骂 AI 画得烂，是骂 Jason Allen 不上道，怎么用 AI 来参赛。所以实际上，包括评审和其他参赛者，大家看了画作以后都同意：画得确实很不错。

这也是一般对 AI 绘画的批评：AI 好像技巧很熟练、画得又快又好，最棒的 AI 可能已经比一些学艺不精的人类画家画得更好；但它真正被诟病的是缺乏原创性、没有创造力。AI 要有原创性、创造力，才能算打开艺术殿堂的大门。

那我们来看 AI 绘画怎么会有原创性。接下来都是我请 AI 帮我画的。

这是什么？鲑鱼回游。鲑鱼回游是回游，但它把活鲑鱼跟死鲑鱼搞混了，变成一堆生鱼片在游泳，很离谱。下一张，吃拉面。但它对“吃拉面”有误解，觉得“吃”就是用手拿着食物往嘴里塞，于是直接拿着拉面往嘴里塞。人类画家绝对不会犯这种错误，懂了吗？人类画家绝对不会犯这种错误。AI 没有常识，正常人不会这样画，但它会硬是这样画，将错就错、一错再错。这种违反常识的画法，其实就是我们所谓的原创性、创造力。

原创性就是要创新、要独创、要首创、要与众不同、要颠覆常识。可是人类受到常识、经验、知识的限制，很难摆脱这种“求同”的惯性；AI 对世事一知半解，反而得天独厚，可以画出很多颠覆常识的作品。

再看下一张，根本错误百出。可是我们刚才看了几张它出错的画，如果我们开始接受这种设定，其实好像也蛮带感的。我们可以想象：这是一个很爱恶作剧的画家，他就是喜欢故意这样画错。如果我们接受这是一个风格，好像它也有点 cold，有一种邪典的魅力——他就是故意喜欢这样画错。

我们再看下一张……啊，时间用完，我太投入了，不好意思。谢谢。`,
          `Hello, everyone. Is AI painting art? A fashionable topic; many debates are using it. Let me offer a little “public service” so younger students can click in and borrow arguments.

In competitive debate, we affirmative would probably do this: translate the motion into two questions. First, is human painting art? No controversy; cave paintings may be the origin of art. Second, is there an essential difference between AI painting and human painting? Our answer: no. There may be differences of degree or form, but no essential difference. So human painting is art, and AI painting is art.

AI painting comes in two kinds: a human uses AI, or the model paints on its own. If a human uses AI, AI is just a tool; human-AI painting is a form of human painting. Why is painting with an old tool art, but painting with a new tool not? No reason. If AI paints on its own, AI is a non-human painter, like an alien painting. Why is a human or a painter painting art, but an alien or AI painting not? So there is no essential difference.

The negative will say there is. Then remember two formulas: “prove the positive, not the negative,” and “drag humanity down with you.”

“Prove the positive, not the negative”: the side claiming an essential difference bears the main burden; the side claiming no difference cannot exhaust every possibility to prove a negative. It is unreasonable to put the main burden on the negative. This is the black swan and Russell’s teapot.

“Drag humanity down”: whatever essential difference the negative names, drag humans down too. They say humans have free will and AI does not; you say, “I am not sure humans have free will either.” They say AI understands nothing and lives in a Chinese room; you say, “The human brain seems like a Chinese room too.” They attack AI; you attack humans. Brothers in misery, six of one and half a dozen of the other. Even if the negative proves some essential difference, it may have nothing to do with art: painters can be left- or right-handed; even if that is an essential difference, it does not decide whether a painting is art.

Finally, a value: humans thinking they are essentially different from AI is vanity — the wish to be special, to have an essential nobility, so we imagine all sorts of things. Better to be clear-eyed.

That is roughly what we affirmative can run. Any questions? If not, younger students can close the window and leave; next is the philosophy debate.

“Is AI painting art?” Let me translate again: it really means, does AI painting have artistry, and where is its artistry? Many say no because “I do not see the artistry; where is it?” And this is “prove the positive, not the negative”: the side claiming artistry — us — should bear the burden of explaining where and what it is.

Fine. Let us see what artistry AI painting has. I will not explain first; look.

First image, last year’s incident: “Theatre d’Opera Spatial.” Jason Allen was moved by AI images, wanted to show humanity the beauty of AI painting, entered this AI-made work in the Colorado State Fair’s digital arts competition, and won first prize. The judges said they did not know it was AI; even if they had, they would still award it, because they wanted works that tell a story, and this did. Many contestants were angry, called it cheating: how dare he use AI? Notice: they did not say AI painted badly; they said he was out of line to enter. So the judges and other contestants agreed the painting was good.

That is the usual criticism: AI is technically skilled, fast, and the best AI may already beat some poorly trained human painters; but it lacks originality and creativity. Only with originality and creativity can AI open the door to art.

Now, how can AI painting be original? The next images are all made by AI.

This is salmon migration. Salmon migrate, but it confused live salmon with dead salmon: a bunch of sashimi swimming. Absurd. Next, eating ramen. It misunderstood “eating” as holding food with your hand and stuffing it into your mouth, so it holds the noodles and stuffs them in. A human painter would never make this mistake, understand? Never. AI has no common sense; a normal person would not paint this, but it insists, makes mistake upon mistake. This painting against common sense is precisely originality and creativity.

Originality means innovating, originating, being different, overturning common sense. But humans are constrained by common sense, experience and knowledge, trapped in the inertia of the familiar; AI understands the world only partially, so it is uniquely placed to paint works that overturn common sense.

Next image is full of errors. But after seeing several, if we accept the premise, it is rather cool. We can imagine a painter who loves pranks, who deliberately paints wrong. If we accept this as a style, it has a cold, cult charm — he deliberately paints wrong.

Next… ah, time is up; I was too absorbed. Sorry. Thank you.`,
        ),
      ],
    ),
    stage(
      'opening-neg',
      'opening',
      '反方一辩陈词',
      'Negative opening',
      '梁秋阳 · 八分钟陈词',
      'Liang Qiuyang · eight-minute constructive',
      '8:00',
      [
        turn(
          'neg',
          `啊，哲耀老学长的核心观点其实非常简单：竞技辩论，耽误时间。哈哈。

刚才学长那几张图非常棒。虽然我事先没想到可以用图，但里面有个特别有意思的细节。当我们看到几条生鱼片在水上游动，会觉得这张图很有趣、很好玩，像一个刚学绘画的小孩，脑海里没有成规定俗，信手涂鸦，只不过用了精度比较高的工具。你会觉得这是艺术吗？你夸他的时候，可能像夸一个人“真棒”，不管他做得怎么样；可我们真的会觉得它是艺术吗？

那刚才的画，哪一刻让你觉得它可能是艺术？特别简单：当哲耀学长介绍最后一幅画时，他突然说，“哎，我们看这幅画看久了，好像顺眼了很多，好像可以想象，这可能是一个画家看多了邪典电影，幻想出来的一种扭曲画面。”发现没有？他得先幻想出这幅画有一个画家，然后去揣摩这个原本不存在的、背后的人类创作者的心理，才能在我们的审美活动里构筑出感受和意义。

这就是为什么，在艺术的领域，人类不可能学三轮陈词。我想从感知的艺术、认知的艺术，以及我们如何观看三个角度，分享我对所谓“本质的艺术”的感受，讲讲为什么 AI 绘画不可能是艺术。

这道辩题是我这辈子打过的辩题里最难处理的之一。为什么？因为绘画是视觉活动，辩论是语言活动。我也很感谢学长，如果他没先给大家看视觉素材，待会大家的体验可能会雾里看花，因为我们得用语言来还原视觉体验。

那我们从艺术给人带来的感动讲起。很多人说，我去美术馆看那些画也看不懂，艺术到底是不是谎言？艺术界是不是一个权力机构，逼我们认可一些商标和符号，把所谓艺术品炒到天价、从中牟利？阴谋论很多，真相如何我不知道。但我可以分享自己的体验。

我看很多画也没感觉，平时也不会定时去美术馆，我相信这是大多数人的日常。我们平时上班、上学，可人在生活里被感动的那一刻，就是你捕捉到某些艺术性存在的那一刻。

有一个歌手叫葛东琪，代表作《囍》，结婚两个喜字叠在一起的那个“囍”。很不巧，这首歌写的是冥婚。旋律很好听，我听了很多遍，有一句歌词一直听不懂：“他哭着笑来着，你看他哭着笑来着，他笑着哭来着，你听他笑着哭来着。”这两句颠来倒去、重三叠四的句子，我一开始以为只是用破碎句法描述喜忧参半的心情。直到有一次，我看到一个非常熟悉的人，他的脸被入殓师调整成嘴巴微微上扬的角度；可那时人的脸部肌肉已经僵硬，脸上其他部分没法配合嘴角的弧度，变出一个笑容。那一刻我知道了什么叫做“你看他哭着笑来着，你听他笑着哭来着”。从此再听这首歌，它就不再是原来那首歌。

苏打绿《小情歌》有一句：“这座城市被大雨颠倒，我会给你怀抱。”暴风雨能把整个城市颠倒吗？不是的。有一天你路过上班途中的一个水滩，发现摩天大厦倒映在地上，那一瞬间你知道什么叫做“城市被大雨颠倒”的浪漫。从此以后，那个水滩也不是那个水滩了。

所以什么时候我们会感知到艺术？就是有一天，你因为某些阅历、某些视觉刺激、某些感官体验，对世界的感知和数百年前、数千年前的某一个灵魂突然相遇。艺术是一场相遇。那时你看着那幅画，会想起拜伦说的：“我该以何近你？以沉默，以眼泪。”如果你看这幅画没有感觉，不怪你，也不怪他，缘分未到而已。

人生在世，我们体验丰富的人生。有些人选择取巧的路径，去学美术理论，无非是增加缘分积累的速度，寻求某些特殊的缘分。但还有些人，比如我，甚至不太愿意学美术知识，因为我希望有一天真正见到那幅打动我的画，是在我大脑完全蒙蔽、超脱一切资讯之外，依然击中我、凿开我冰封心灵的那把利斧。这就是那一瞬间艺术的魅力。

那为什么 AI 绘画做不到？我问各位：如果有一天你们看一幅画哭了，你怀疑作者可能跟你有同样经历。你看梵高的《星月夜》，了解之后发现，他在写给弟弟的信里提到，那扭曲的图景、三层的构图，来自他每天晚上脑海里的针刺和挥之不去的梦魇。你感觉一瞬间被人理解了，你的情绪被人拥抱了，你发现“原来我的感受不是假的，原来它们真的有意义”。那种感觉是什么？是你站在那幅画前，仿佛看到了“有限中的无限”。这是本雅明对艺术的定义。

什么叫做有限中的无限？什么叫做人与人之间、你和艺术作品之间情感的共鸣？我会说，那是一个狭小的屋子，我们怎么在一个狭小的屋子里获得无限空间？两面镜子对着摆，你一下子就获得了无限空间。这就是人与人之间心的共鸣所创造出的艺术的无限性。

可这个时候我告诉你：“嘿哥们，这幅画是我用 AI 做的。刚才那个 Midjourney 还得奖了，你不亏。得奖作品，充满故事性，想要吗？算法在我电脑里，想要的话再给你五百幅，你可以每天换一幅。”那一瞬间你会感觉到什么？被辜负，被欺骗。为什么？因为当你发现，原本可以让人类用来证明自己存在的那个艺术、那个情感的凝结、那些感性的素材，它没有来由、没有去处，只是一些代码。你会听到一个特别特别轻微的声音，什么声音？那两面镜子破裂的声音。

谢谢大家。八分钟足够展开一幅非常唯美的画卷，但至少刚刚十六分钟里，双方展开的是两种艺术风格截然不同的画作。`,
          `Ah, Senior Zhang Zheyao’s core point is very simple: competitive debate wastes time. Ha.

Those images were great. I did not expect images, but there was a fascinating detail. When we see slices of raw fish swimming, we find it funny, like a child’s doodle before rules and conventions, only with a high-precision tool. Would you call it art? You might praise it as “great” regardless of quality, but do we really think it is art?

At what moment did the painting become possibly art? Precisely when Zheyao said, “Look at it long enough and it seems to make sense; we can imagine a painter who watched too many cult films and imagined this distorted scene.” Notice: he first had to imagine that there was a painter behind it, then imagine the psychology of that nonexistent human creator, before feeling and meaning could be constructed in our aesthetic experience.

That is why, in art, humanity cannot learn from three rounds of a debate speech. I want to share my sense of “art as essence” from three angles: the art of perception, the art of cognition, and what I can only call looking through.

This is one of the hardest motions I have ever debated. Why? Painting is a visual activity; debate is a verbal one. I thank my senior for showing images first; otherwise you would be looking through a fog, because we must use language to reconstruct visual experience.

Let us begin with the emotion art gives. Many say, “I go to museums and do not understand; is art a lie? Is the art world a power institution forcing us to accept trademarks and symbols, inflating prices for profit?” There are many conspiracy theories; I do not know the truth. But I can share my experience.

I do not feel much before many paintings, and I do not visit museums regularly. That is most people’s daily life. We work, study; the moment we are moved is the moment we catch some artistic presence.

There is a singer, Ge Dongqi, whose signature song is Xi — the double happiness character for marriage. Unfortunately, the song is about a ghost marriage. The melody is beautiful; I listened many times. One line I never understood: “He came laughing-crying; look at him laughing-crying; he came crying-laughing; listen to him crying-laughing.” Those inverted, repeated lines — I first thought they were broken syntax for mixed joy and sorrow. Then I saw someone very familiar whose face had been adjusted by an undertaker into a slight upward curve at the mouth. But the facial muscles were already rigid; the rest of the face could not cooperate with the corners of the mouth to make a smile. In that moment I understood “look at him laughing-crying; listen to him crying-laughing.” Since then, the song is no longer the same song.

Sodagreen’s “Little Love Song” has the line: “This city is overturned by heavy rain; I will give you my embrace.” Can a storm overturn a whole city? No. One day, on your way to work, you pass a puddle and see skyscrapers reflected upside down on the ground. In that moment you know the romance of “the city overturned by heavy rain.” From then on, the puddle is no longer the puddle.

So when do we perceive art? When some experience, some visual stimulus, some sensory encounter makes your perception of the world suddenly meet a soul from hundreds or thousands of years ago. Art is an encounter. Then, looking at the painting, you think of Byron: “How should I greet thee? With silence and tears.” If you feel nothing before the painting, it is not your fault or its fault; the affinity has not arrived.

Some take a shortcut and study art theory, which only speeds up the accumulation of affinity and seeks particular affinities. Others, like me, are reluctant to study art knowledge, because I want the painting that truly moves me to strike me with my brain entirely blank, beyond all information, like an axe that splits my frozen heart. That is the charm of that instant.

Why can AI painting not do this? Ask yourself: if you cry before a painting, you suspect the author had the same experience. You look at Van Gogh’s Starry Night and learn that the distorted scene, the three layers of composition, came from the needles and nightmares in his head every night, as he wrote to his brother. You feel understood; your emotion is embraced; you discover “my feelings are not fake, they really have meaning.” What is that? It is standing before the painting and seeing “the infinite within the finite.” That is Benjamin’s definition of art.

What is the infinite within the finite? What is the resonance between people, between you and the artwork? I would say: a narrow room. How do we get infinite space in a narrow room? Put two mirrors facing each other, and you instantly have infinite space. That is the infinity art creates through the resonance of hearts.

Then I tell you: “Hey, I made this with AI. That Midjourney even won a prize; you are not losing. A prize-winning work, full of story. Want it? The algorithm is on my computer; I can give you five hundred more, one for every day.” What do you feel? Betrayed, deceived. Why? Because the art that once proved human existence, the condensation of emotion, the material of feeling, has no origin and no destination; it is only code. You hear a very, very faint sound. What sound? The sound of those two mirrors cracking.

Thank you. Eight minutes can unfold a beautiful scroll, but in the last sixteen minutes the two sides have shown two paintings of utterly different styles.`,
        ),
      ],
    ),
    stage(
      'host-q-one',
      'cross',
      '主席第一轮提问',
      'Host questions I',
      '主席向双方各提一个问题',
      'The host questions each side once',
      '7:10',
      [
        turn('host', '你刚才提到“鲑鱼回游”那张图，说人类画家不会犯这种错误。为什么？你确定人类历史上没有一个人画出过三文鱼生鱼片在海里向上游泳的作品吗？我们为什么对人的想象力边界有一个如此先入为主的经验框定？', 'You cited the “salmon migration” image and said a human painter would not make that mistake. Why? Are you sure no human has ever painted sashimi swimming upstream? Why do we frame the boundaries of human imagination with such preconceived experience?'),
        turn('aff', '我不能确定以前没有人类画家画过生鱼片回游。我刚才只是举例，因为这样的作品在网上引起议论，我揣测这是一个不错的例子。但陈明学长一讲，就带出我们的下一个观点：AI 的创造力不但不亚于人类，而且在创造潜力上比人类更大。', 'I cannot be sure no human painter has painted migrating sashimi. I was only giving an example that caused discussion online; I thought it was a good one. But your question leads to our next point: AI’s creativity is not only not inferior to humans; its creative potential is greater.'),
        turn('aff', '为什么？创新必须“温故”才能“创新”，必须搜罗既有作品，知道大家都画过什么、写过什么，才能一一排除，找到真正原创、没人碰过的题材、画法、领域。AI 的创造条件比人类好：输入 data 时吸收效率比人类画家高很多，记性牢、不会遗忘；如果我们要求它画一幅没人画过的画，它可以确保真的不重复。所以跟大家的想象相反，AI 的创造力不但不亚于人类，创造潜力比人类大得多。人类必须依靠灵感，灵感可遇不可求；AI 可以靠算法排除原本会出现、可能出现的重复，找到真正原创性高的东西。我相信之后人类艺术家也会非常倚重 AI 的这些性质来辅助创作，包括绘画、音乐、雕塑、舞蹈。', 'Why? Innovation requires reviewing the old: you must gather existing works, know what everyone has painted and written, then eliminate them one by one to find a truly original subject, method or field. AI’s conditions are better: it absorbs data far more efficiently than a human painter, remembers without forgetting, and can ensure it does not repeat. So contrary to imagination, AI’s creativity is not inferior and its potential is greater. Humans depend on inspiration, which cannot be summoned; AI can use algorithms to exclude likely repetitions and find what is truly original. I believe human artists will rely heavily on this to assist painting, music, sculpture, dance.'),
        turn('host', '我很喜欢这个答案。之前有一种说法：人一辈子永远无法梦到自己从未见过的颜色，人也永远无法想象出自己语言系统里没有对应对象的东西。所以我们的想象力到底有没有边界？想象力本身是不是有一个素材来源？边界又在哪里？这是接下来要展开的问题。接下来问秋阳。', 'I like that answer. It is said that a person can never dream a colour they have never seen, and can never imagine something with no counterpart in their language. Does imagination have a boundary? Does it have a source of material? Where is the boundary? That is for later. Now, Qiuyang.'),
        turn('host', '你中间有一段描述很动人，有一句话我印象很深：你的认知与可能数千年之外的另一个灵魂相遇，那一瞬间被捕捉、被感知、被共鸣，然后艺术就发生了。我的问题是：手表是机械、精密、极致的结合，在极小空间里有上千个零件，以不可思议的方式组合，不借助电力，只靠上弦，就描述出时间的轨迹和脚步。我可能很喜欢这种艺术形式；但如果它背后没有一个钟表匠、没有一个人类的灵魂，似乎也不影响我对这种艺术存在的共鸣和捕捉。我感受到那种精致就已经足够打动我。这是不是艺术？艺术是不是背后一定要有一个灵魂？那个灵魂必须是人类的吗？', 'Your description was moving, especially: your perception meets a soul from perhaps thousands of years away; in that instant it is caught, perceived, resonated, and art happens. My question: a watch is a mechanical, precise, extreme combination — thousands of parts in a tiny space, assembled incredibly, without electricity, wound by hand, describing the tracks and footsteps of time. I may love this art form; but if there is no watchmaker behind it, no human soul, it does not seem to affect my resonance. The precision alone moves me. Is it art? Must art have a soul behind it? Must that soul be human?'),
        turn('neg', '我先正面回答，再从三个角度解释这个现象。第一，艺术的背后一定要有灵魂；第二，那个灵魂目前来看只能是人类的，因为我们还没从别的地方发现过灵魂，虽然我们也不知道灵魂长什么样；第三，为什么我们会觉得钟表艺术有艺术性？', 'I will answer directly, then explain from three angles. First, art must have a soul behind it. Second, for now that soul can only be human, because we have not found souls elsewhere, though we do not know what a soul looks like. Third, why do we feel watchmaking is artistic?'),
        turn('neg', '“艺术”这个词的用法来自两个原因，但都不来自艺术性本身。第一个原因叫“语词的通货膨胀”。大家想，刚才哲耀学长前四分钟讲得熟练、凝练、高效、精准，是不是也想让我们赞叹“这真是好棒的辩论艺术”？梅西踢球时，我们是不是也赞叹他的盘带、射门、头球、站位、跑动“真是一幅精妙绝伦的足球艺术”？几百年来，“艺术”这个词被灌在各种形容之上，本质上不是因为这些活动都有艺术性——否则九大艺术不会不把它们纳入——而是一种语言学现象，像语词的通货膨胀。', 'The word “art” is used for two reasons, neither of which is artistry itself. The first is “verbal inflation.” When Zheyao spoke for four minutes with skill, concision, efficiency and precision, did we not want to praise “what great debating art”? When Messi plays, do we not praise his dribbling, shooting, headers, positioning, movement as “exquisite football art”? For centuries “art” has been poured over every kind of description, not because all these activities are artistic — otherwise the nine arts would include them — but because of a linguistic phenomenon, verbal inflation.'),
        turn('neg', '就好像古代小说、电视剧里我们喊官员叫“大人”，但“大人”在唐朝以前一段时间是用来称呼父亲的；我们为了表现格外恭敬，拿这个词称呼官员，沿用至今。又好像各种行业里，那边操控摄像机的同事，我们怎么称呼？摄像老师。说明我们真的想向他学点什么吗？不一定，他们也不一定愿意教。所以我们把钟表称为艺术，更多时候来自语词的通货膨胀，以及钟表背后的历史气息让我们联想到最熟悉的文艺复兴时期的威尼斯画派——众所周知瑞士表特别有名。', 'In old novels and dramas we call officials “daren,” but before the Tang “daren” was used for one’s father; to show extra respect we transferred it to officials and it stuck. In every industry, the colleague operating the camera — what do we call him? Teacher camera. Does that mean we really want to learn from him? Not necessarily, and he may not want to teach. So calling watches art comes more from verbal inflation and the historical aura that reminds us of the Renaissance Venetian school we know best — Swiss watches are famously European.'),
        turn('neg', '那手表什么时候可以成为艺术？很简单，当它脱离工具性的那一刻。如果单纯是为了计算时间的手表，抱歉，我第二部分再讲。谢谢。', 'When does a watch become art? Simple: when it leaves utility. If it is purely for measuring time, sorry — I will explain in my second speech. Thank you.'),
      ],
    ),
    stage(
      'second-aff',
      'cross',
      '正方第二轮陈词',
      'Affirmative second speech',
      '张哲耀 · 第二轮八分钟',
      'Zhang Zheyao · second eight-minute speech',
      '8:30',
      [
        turn(
          'aff',
          `各位好。我还有好几幅画，大家想看吗？想啊。先不看，先讲辩论。

刚才秋阳说：哲耀学长讲了那么多、吹牛，我们看来看去，那几幅画哪里看出艺术性？我都同意，肯定同意，因为我是打辩论的，不是搞艺术的，我水平不行。但我刚才做的示范，是要告诉大家：我认为 AI 的创造性、原创性，变成艺术的机理是怎么运作的。有 AI 这样创造艺术的工具放在我手上，因为我水平不行，所以只能做到那个程度；但艺术界还有无数聪明才智之士，交到他们手上，他们也会这样利用 AI 的创造性、原创性。我相信在不远的将来，很快他们就可以拿出一些举世公认的艺术杰作。我现在拿不出来，但大家可以理解这个机理。

再来，秋阳说人类不能缺席，我们要去想象背后的画家。我没有说人类可以缺席啊。我说的难道不是人类要跟 AI 大家一起合作、共同创作艺术吗？尤其是 AI 的地位跟以前普通的作画工具不一样，观念要改一改。以前我们把创作者跟创作工具有明确的主从之别；现在我们把创作者跟创作工具绑定在一起，作为一个创作共同体：创作者在驾驭工具，工具也回过头来塑造我们创作的观念和习惯。这是一种创作共同体。将来人类艺术家使用 AI 时，两者其实是互相绑定的，当然不会有缺席的问题；AI 在未来的艺术发展中也必不可少，绝不能缺席。

再来，秋阳觉得，我们去欣赏一件艺术品，不管什么艺术品，背后应该有一个灵魂，是我们跟另外一个灵魂的相知相遇，非常感人。确实，这是我们欣赏艺术的其中一面。但另外一面，不是看到灵魂与灵魂的相知相惜，而是产生了一种“看到灵魂”的错觉，看到灵魂的倒影。我们会说“触景生情”：这个景不是为你而生，是因为你自己心里有这个情，被这个景触动、勾起，所以你产生艺术上的情绪，不管是愉悦、不安、惊慌、哀伤。我们说“感时花溅泪，恨别鸟惊心”，花跟鸟何尝会溅泪、惊心？是杜甫以诗人的眼光，从没有灵魂、不是艺术品的东西里看出了艺术性。这就是诗人的眼光。

所以我们什么叫做“有限中的无限”？我翻译成另一句话，叫做“没灵魂中的有灵魂”。画家、艺术家、人类、爱好艺术的眼睛，就是要从本来好像没有艺术的地方，挖掘出它的美、它的感动、它的原创性。所以背后有灵魂是很棒；没有灵魂，我们这种“自我感动型”的艺术也很棒，也是人生中、艺术上不可或缺的一笔。

最后，我觉得秋阳有一点点贬低 AI 绘画、AI 艺术。他说：你看得很感动吧？那我报个价，看你满不满意；如果喜欢，我还有很多。基本上是这个样子。在我们的现实生活里，一件艺术品同时可能也是商品：一方面非常美、非常让人感动，另一方面确实可能有标价，这不是问题，它本来就同时有艺术和商业两种属性并存。我们要就艺术论艺术，就商业论商业。就艺术，我们看到很感动，它很棒；就商业，我们发现这幅画的所有者、画商或画家有一个“斯文”的嘴脸——说“四块”是比较难听的讲话，严格来说人家本来就要混饭，只是一个务实的态度，这也很正常。不要因为画家、画商需要吃饭、需要挣钱，就回过头否定它不是艺术；不然天底下就只有一无所求的人才能成为艺术家。请问大家想象一下，世界上能有这样的人吗？没有。`,
          `Hello. I have several more paintings; do you want to see them? Yes. Not yet — let us debate first.

Qiuyang said: Zheyao talked a lot, bragged; where is the artistry in those images? I agree, of course, because I debate, I am not an artist; my level is low. But my demonstration was to show the mechanism by which AI’s creativity and originality become art. With a tool like AI in my hands, my level limits the result; but the art world has countless talented people; in their hands, they will use AI’s creativity and originality. I believe soon they will produce works recognised as masterpieces. I cannot now, but you can understand the mechanism.

Qiuyang says humanity cannot be absent; we must imagine the painter behind it. I never said humanity can be absent. Did I not say humans and AI should collaborate, co-create art? Especially because AI’s status differs from an ordinary tool; our concept must change. We used to separate creator and tool in a clear hierarchy; now we bind creator and tool into a creative community: the creator drives the tool, and the tool reshapes the creator’s habits and ideas. In the future, when a human artist uses AI, the two are bound together; there is no absence. AI is indispensable to art’s future; it cannot be absent.

Qiuyang thinks that when we appreciate an artwork, whatever it is, there should be a soul behind it, an encounter with another soul — very moving. True, that is one side of art. But another side is not seeing soul meet soul, but the illusion of seeing a soul, a reflection of a soul. We say “the scene evokes feeling”: the scene was not made for you; the feeling was already in you and the scene touches it, draws it out — pleasure, unease, panic, sorrow. “The flowers shed tears when I grieve; the birds are startled at parting.” Do flowers and birds shed tears or startle? It is Du Fu, with a poet’s eye, seeing artistry in things without souls, things that are not art. That is the poet’s eye.

So what is “the infinite within the finite”? I translate it as “a soul within the soulless.” The eye of the painter, the artist, the human, the art lover, is precisely to dig out beauty, emotion and originality from places that seem to have no art. So a soul behind the work is great; without a soul, our “self-moving” art is also great, and indispensable to life and art.

Finally, Qiuyang belittles AI painting a little. He says: you were moved? Let me quote a price and see if you are satisfied; if you like it, I have many more. That is roughly it. In real life an artwork can also be a commodity: it is beautiful and moving, and it may have a price tag; that is not a problem — it has both artistic and commercial properties. Judge art as art, commerce as commerce. As art, it moves us and is great; as commerce, the owner, dealer or painter has a “civilised” face — “four dollars” is an ugly way to put it; strictly speaking, people need to eat, it is a pragmatic attitude, normal. Do not deny it is art because the painter or dealer needs to eat and earn. Otherwise only someone with no worldly wants could be an artist. Can you imagine such a person? No.`,
        ),
        turn(
          'aff',
          `不过我们的福音是什么？世界上搞不好有这样的 AI。我们以往的画家、艺术家受到很多现实条件、生活压力的摧残，可能不能充分、自由、尽情地挥洒艺术；但如果我们好好设定 AI，它其实就是一个纯自由的艺术家，它可以活在只为了创作而生、为创作而创作，一点都不担心吃饭，一点都不担心温饱，那个纯天然的艺术家。这不也是 AI 绘画、AI 艺术会比人类更优越的地方吗？我们这些会饿肚子的人，实在不能不羡慕 AI。

再来，很多人抱怨：AI 好像欠缺水平，因为你轻轻松松按几个按钮，就把整幅图画出来了。其实 AI 绘画也不是这么简单。因为我们要找对关键词，跟 AI 培养感情、好好沟通，让它能画出我们想要的东西。像刚才我做 AI 绘画创作的经验，我发现 AI 可能蛮容易画出“好像是及格”的作品，但其实也很难画出满意的作品。有很多话我百般跟它沟通、百般解释，它就是不听我的，我真的不知道要怎么样跟它解释我的创作理念、我脑海中的蓝图。我们要驾驭 AI，这也是需要很多技巧和方法的。就好像摄影师要驾驭摄影机、照相机，也不是“按按快门就轻轻松松得到成果”这么简单，人家也有很大的学问。

尤其大家回头真的去尝试用 AI 绘画玩玩看，真的是一个蛮有趣的经验。我在台湾教中学生打辩论教了十几年，自从不教中学生以后，已经很久没有遇到这样子“听不懂人话”的对象了，可以有一种重温旧梦的感觉。我鼓励大家也去试试看这样的创作。谢谢。`,
          `But our good news? Perhaps such an AI exists. Our painters and artists have been damaged by material conditions and life pressure, so they cannot fully, freely pour out art. But if we set up AI well, it is a purely free artist: it lives only to create, creates for creation’s sake, never worries about food or warmth — a natural artist. Is that not where AI painting, AI art, is superior to humans? We who go hungry cannot help envying AI.

Many complain: AI seems to lack skill because you press a few buttons and the whole picture appears. But AI painting is not that simple. You must find the right keywords, build a relationship with AI, communicate well, so it paints what you want. In my experience, AI easily produces a “passing” image, but it is hard to produce a satisfying one. I explained and explained, and it would not listen; I did not know how to convey my creative idea, the blueprint in my head. Driving AI takes skill and method, just as a photographer driving a camera is not “press the shutter and the result is effortless”; there is real knowledge.

If you go try AI painting, it is quite fun. I taught middle-school debate in Taiwan for over a decade; since I stopped, I have not met an object that “does not understand human speech” like this — it feels like an old dream. I encourage you to try this kind of creation. Thank you.`,
        ),
      ],
    ),
    stage(
      'second-neg',
      'cross',
      '反方第二轮陈词',
      'Negative second speech',
      '梁秋阳 · 第二轮八分钟',
      'Liang Qiuyang · second eight-minute speech',
      '8:20',
      [
        turn(
          'neg',
          `谢谢。刚才哲耀学长说得非常好。很多时候我们所谓的相遇、灵魂相通，歌德在回忆录里写的几百年前的一个灵魂，所谓“有感而发，居然和几百年后的灵魂完全吻合”，这些奇迹有可能都是幻觉。没错。可是一旦我知道它是 AI 画的，你就摧毁了这个幻觉的基础。

我举个例子大家就明白。如果你跟一个男生谈了几年的恋爱，最后因为外部原因不幸分手，可这几年的感情你非常珍惜，你认为它是美好回忆；然而有一天你发现，他其实早就出轨了。我问你：那几年的感情还美好吗？更可怕的是，你再把眼光投入这几年的回忆：当你知道它是 AI 随机生成的一幅画，我们再看这幅画，眼光都变了。曾经美好的回忆变得千疮百孔，每一个他不在场的时段仿佛都做贼心虚；你看到那幅画，那些曾经变成你想象材料的素材，成为粗陋的算法没有覆盖的粗糙空隙；那些曾经打动你的东西，变得如此怪异。所以感觉是什么？一念有，一念无。为什么 AI 绘画不是艺术？因为那正是一念之无。

接着讲创新。学长想讲，艺术性很多时候来自创新性。我们都听过杜尚的小便池：以前大家觉得艺术必须登大雅之堂、必须自己创作；杜尚拿了一个街上买的小便池，签上自己的名字，放在展览上，告诉你这就是艺术。仔细想想，好像还真有点艺术的感觉。杜尚还做了另一件更容易有艺术感觉的装置：他试着把房间里的每一个装置贴在原来不属于它的地方，比如把挂衣服的钩子安在地板上，把挂帽子的挂钩从天花板上垂下来。这个时候是不是产生了一些不同的感觉？

这件事证明两件事。第一，人本身就是会犯错、会创新、会改变方向的。古希腊艺术有公认的四个元素：高贵、单纯、安静、伟大。朱光潜先生翻译成特别美的一句话：“高贵的单纯，静谧的伟大。”可是这四个元素在后面一千多年的艺术史里，被人类一个一个推翻。我们有波德莱尔的《恶之花》，有康定斯基充满冲击感、甚至侵略性的红色色块和线条。人本身就会创新。

而 AI 就算创新，我告诉大家，AI 就算创新你都用不上。为什么？我举一个例子。很多年以前，有一位知名先锋作曲家约翰·凯奇，在美国做了一个非常有名的行为艺术，表演一首最新作品《4 分 33 秒》。这部作品的全部内容就是：他拎着琴走上舞台，在舞台中央沉默四分三十三秒，然后走下来。我问各位：如果有一天你的 AI 作曲软件生成了一段四分三十三秒的空白，你的第一反应是什么？“几千块买的电脑怎么就坏了？”重启，重启肯定没事；重启一遍，哎，这次有声音了，bug 修好了。你都不会发现，你可能与一次伟大的创新突破擦身而过。如果你的 AI 绘画软件给了你一个杜尚的小便池，你的感觉是什么？是不是素材库的数据出问题了，没把百货用品素材放进去，它怎么生成了这么个玩意？

所以你会发现，AI 和人最大的区别是什么？只有人具有“最终是不是艺术”的判断力。所以看上去 AI 可以创作出非常丰富的作品，可那些本质上都是素材，就好像大自然本身。刚才哲耀学长说得非常好：人可以从 AI 绘画中取材。这句话没错。就好像莫奈可以从睡莲中取材，画出属于自己的睡莲；梵高可以从向日葵中取材，画出属于自己的向日葵。可我们会觉得那一池睡莲、那一朵向日葵、那一天的日落、那一座雄奇的山峰是艺术吗？不是的。李泽厚先生把它归结为：大自然再美也不是艺术，因为艺术是“自然的人化”。

而“人画”是什么意思？它包含了一个非常非常重要的东西，叫做意图。当我们在看一幅画，我们其实在看什么？色彩、线条、结构、模样，第一时间就映照到视网膜上。为什么一幅画我们要驻足良久？为什么一个作品可以让人久久徘徊？我们真正考察的，是它背后的意图：他的目的是什么？他为了什么？`, `Thank you. Zheyao spoke very well. Often our so-called encounter, soul resonance — Goethe writing in his memoirs of a soul from centuries ago, “I felt something and it matches a soul centuries later” — these miracles may all be illusions. True. But once I know it was painted by AI, the foundation of the illusion is destroyed.

An example. Suppose you dated a man for years, and for external reasons you broke up; you treasured those years as a beautiful memory. Then one day you learn he had been cheating all along. Are those years still beautiful? Worse: you look back at the memories. When you learn a painting was randomly generated by AI, your gaze changes. The beautiful memory becomes full of holes; every period when he was absent seems guilty; the materials that once fed your imagination become rough gaps the crude algorithm did not cover; what once moved you becomes strange. So the feeling is: one thought has it, the next does not. Why is AI painting not art? Because that is precisely the “not” of one thought.

Next, innovation. Zheyao says artistry often comes from innovation. We all know Duchamp’s urinal: art used to be noble, handmade; Duchamp bought a urinal, signed it, exhibited it, and said this is art. Think about it — it does feel artistic. Duchamp also made an easier device: he tried to attach every object in a room where it did not belong — a coat hook on the floor, a hat hook hanging from the ceiling. Does that produce a different feeling?

This proves two things. First, humans err, innovate, change direction. Greek art had four elements: the noble, the simple, the quiet, the great. Zhu Guangqian translated them beautifully: “noble simplicity, quiet greatness.” In the next thousand years humans overturned them one by one: Baudelaire’s Flowers of Evil, Kandinsky’s aggressive red blocks and lines. Humans innovate.

But even if AI innovates, I tell you, you cannot use it. Why? An example. Years ago the avant-garde composer John Cage performed a famous piece, 4’33”. The entire content: he walked onstage with a piano, stood in silence for four minutes thirty-three seconds, and walked off. I ask: if your AI composition software generated four minutes thirty-three seconds of silence, your first reaction? “How did my several-thousand-yuan computer break?” Restart; restart will fix it; restart — ah, sound this time, bug fixed. You would never discover that you had passed by a great breakthrough. If your AI painting software gave you a Duchamp urinal, what would you feel? The material library is corrupted; it did not load the household goods; how did it generate this?

So the biggest difference between AI and humans: only humans have the judgment of whether something is finally art. AI can produce rich works, but they are essentially material, like nature itself. Zheyao said humans can take material from AI painting. True. Monet took material from water lilies and painted his own water lilies; Van Gogh took material from sunflowers and painted his own sunflowers. But do we think the pond of water lilies, that sunflower, that sunset, that magnificent mountain is art? No. Li Zehou concludes: nature, however beautiful, is not art, because art is “the humanisation of nature.”

And “human painting” contains something very important: intention. When we look at a painting, what are we looking at? Colour, line, structure, appearance first hit the retina. Why do we linger? Why does a work make us pace? We are examining the intention behind it: what was his purpose? For what?'`),
        turn(
          'neg',
          `这也可以回答刚才陈明学长的问题。钟表是精密机械，看上去有艺术感觉；可为什么没有人说单晶硅、没有人说十四纳米制程的芯片是艺术？我们都说那是科技，最多是很活，不会是艺术。为什么？因为它的每一个动作、每一个结构都是纯工具性的，没有体现任何工具以外的人的意图。什么时候钟表会变成艺术？就是当它内部的某些结构不是单纯为了提高使用寿命、不是为了更准确计时、不是为了符合产品技术参数，而是“我还想要做一些别的什么”。这些“别的什么”我也不知道是为了什么，但我觉得我应该在这里放置这么一个齿轮，应该在这里打磨这么一根铜块，应该在那里涂抹这么一点色彩。这个时候钟表有可能变成艺术。而且你会发现，这个时候这个钟表跟我们已知的某一个艺术门类特别像：它是不是很像一个微缩的建筑？所以为什么 AI 绘画不可能是艺术？特别简单：因为 AI 绘画的背后一片空白。

当我们在美术馆看到一个带着边框的画，那幅画带领我们走进苏珊·朗格所谓的“一个独立的空间”。在那个空间里，我们从现在这个世界步入那个艺术家和画的世界；所跋涉的那段路程，就是我们能感知到的风景。我们的风景都是在这段路上看到的，在画框背后到达那个地方的路上看到的。可是 AI 绘画那个画框背后什么都没有，只有主机、算法、芯片。

所以我在第一段讲的是感知的艺术，刚才想跟大家说的是认知的艺术。我们可能不会被杜尚的小便池感动，但我们一定会被挂在地上的衣服钩给启发；而这个启发来自人类“无所为”的意图。金字塔有什么用？不可以不建吗？泰姬陵有什么用？不可以不建吗？大教堂有什么用？不可以不建吗？可以。可是我们还是建了。这就是艺术。

就好像有一天，如果一个辩手已经不在乎输赢，打别人对他也没有什么好处，但他就是觉得想说点什么，那一刻是他最接近艺术家的时刻。谢谢大家。`,
          `This also answers Chen Ming’s question. A watch is precise machinery, it looks artistic; why does no one call monocrystalline silicon, or a 14-nanometre chip, art? We call it technology, at most clever, never art. Why? Because every action and structure is purely instrumental; it embodies no human intention beyond the tool. When does a watch become art? When some internal structure is not merely for longevity, accuracy, or product specs, but “I also want to do something else.” I do not know why I want that something else, but I feel I should place this gear here, polish this brass there, apply this colour there. Then a watch may become art. And you will notice it resembles a known art form: a miniature architecture. So why can AI painting not be art? Simple: behind AI painting there is a blank.

When we see a framed painting in a museum, it leads us into what Susanne Langer calls “an independent space.” In that space we walk from this world into the world of the artist and the painting; the road we traverse is the landscape we perceive. Our landscape is seen on that road, on the way behind the frame to that place. But behind the AI painting’s frame there is nothing but a host, algorithm, chip.

So my first speech was the art of perception; what I just described is the art of cognition. We may not be moved by Duchamp’s urinal, but we will be inspired by a coat hook on the floor; and that inspiration comes from human “useless” intention. What use is a pyramid? Could we not build it? What use is the Taj Mahal? Could we not build it? What use is a cathedral? Could we not build it? We could. But we built them. That is art.

As one day, if a debater no longer cares about winning or losing, gains nothing from beating others, but simply feels he must say something — that moment is when he is closest to being an artist. Thank you.`,
        ),
      ],
    ),
    stage(
      'host-q-two',
      'cross',
      '主席第二轮提问',
      'Host questions II',
      '主席再向双方各提一个问题',
      'The host questions each side again',
      '7:20',
      [
        turn('host', '先问秋阳。你刚才在认知艺术维度上讲，艺术背后有意图是一个必要条件，这一点很吸引人、很打动我。但我有一个小疑问：这个意图的主体只能是人吗？世界上是不是只有人有意图？', 'First, Qiuyang. You said intention behind art is necessary; that is compelling. But must the subject of intention be human? Is humanity the only thing with intention?'),
        turn('host', '第一个小问题：狗狗有没有意图？狗狗自己踩着油墨在画纸上踩出一幅画，是不是艺术创作？第二个问题：树有没有意图？如果狗狗和人一样属于动物，树是生物；花开花落、云卷云舒，树叶落回根部，完成一轮循环，我们该怎么判断它有没有意图？这也回应了最早的那个问题：为什么只有人有灵魂？狗狗、熊、树、花有没有灵魂？再远一步，无机物呢？石头听起来有点远，但我们怎么证明石头没有灵魂？那 AI 呢？我们能不能觉得 AI 是一个更大的造物、自然界在艺术上的一种表达，背后也有一个更稍远一步的灵魂主体？我甚至不需要得到“AI 本身有灵魂”，只要得出：让 AI 出现的这个空间背后的造物，如果有灵魂，是不是也有这样的艺术创作可能？所以，意图的主体和灵魂的主体，为什么只能是人？', 'First: do dogs have intention? If a dog steps in ink and makes a painting, is that artistic creation? Second: do trees have intention? If dogs are animals and trees are living things, and blossoming, falling leaves, clouds, the cycle of leaves returning to the root — how do we judge whether they have intention? This returns to the earliest question: why only humans have souls? Do dogs, bears, trees, flowers have souls? Further: inorganic matter? A stone sounds distant, but how do we prove a stone has no soul? And AI? Could AI be a larger creation, nature’s artistic expression, with a more distant soul-subject behind it? I do not even need AI itself to have a soul; I only need: the creation behind the space that produced AI, if it has a soul, might also have this artistic possibility. So why must the subject of intention and soul be human?'),
        turn('neg', '谢谢陈明学长，这个提问真的非常难，我已经以为我准备了这道辩题几乎所有的资料，居然资料里面没有。没关系，诚实回答您：狗有没有灵魂？灵魂的主体是不是非得是人、不能是 AI？最诚实的回答叫做：不知道。', 'Thank you, Chen Ming. This is very hard. I thought I had prepared almost all the material for this motion; apparently not. It is fine; I will answer honestly: do dogs have souls? Must the subject of a soul be human, not AI? The most honest answer is: I do not know.'),
        turn('neg', '但我可以反过来，用另一个方式来论证我的持方，叫做：当人类从另外一个造物身上感知到灵魂的时候，一定是因为他把那个东西想象为人。我们平时看大自然之美，什么时候会觉得这个东西好像是艺术品？中国有一句词叫“鬼斧神工”。什么叫鬼斧神工？背后有一个拿着斧头的人。当我们幻想出有一个造物主的时候，我们最容易被感动。为什么？因为那玩意有意图，那玩意有灵魂。', 'But I can argue my side another way: when a human perceives a soul in another creature, it is always because he imagines that thing as human. When do we find nature beautiful as if it were art? The Chinese phrase “ghostly axe, divine craft” — behind it there is a person holding an axe. When we imagine a creator, we are most easily moved. Why? Because that thing has intention, that thing has a soul.'),
        turn('neg', '我们看着一只狗，什么时候会觉得它那个涂鸦不是信手涂鸦？是因为我们把它想象成我们的家庭伙伴。狗的确有一定程度的智力，我们愿意用独立的意识去理解它的情绪、感知它的动作、解释它的做法；而它跟我们一样有身体、有大脑、有一些感知器官，所以我们比较容易把它理解成有灵魂的存在。从这个角度说，AI 绘画是最不可能有灵魂的东西。为什么？因为灵魂的生理学本质，是大脑皮层和身体的某些感受器互相交互所产生的情绪和一些其他思维。我们可以从动物身上观察到类似反应；为什么石头不行？为什么 AI 不行？因为 AI 的物理本质就是单晶硅。为什么 AI 不可以？很简单：因为它没有身体，也没有那个情绪。好，谢谢。', 'When do we see a dog’s doodle as more than a doodle? When we imagine it as our family companion. Dogs do have some intelligence; we are willing to use independent consciousness to understand its emotions, perceive its actions, explain its behaviour; and it has a body, a brain, sensory organs like ours, so we more easily understand it as a soul-bearing being. From this angle, AI painting is the least likely thing to have a soul. Why? The physiological essence of a soul is the interaction of the cerebral cortex and bodily receptors producing emotion and other thought. We can observe similar reactions in animals; why not stones? Why not AI? Because AI’s physical essence is monocrystalline silicon. Why can AI not? Simple: it has no body, and no such emotion. Thank you.'),
        turn('host', '接下来问哲耀。你刚才陈词后半段提到，AI 其实是最自由的创作，因为它没有客观物欲、没有金钱和社会规律的束缚，可以自由自在挥洒。后面你又提到，你要跟 AI 不断沟通你的意图，希望让它在素材上不断加以判断。我很好奇：当你提到 AI 进行自由创作的时候，在你的观点里，它能不能创作出“你人类未给 AI 的素材之外的任何一种可能性”？如果没有这种可能性，它能不能被称为自由的创作？还是只不过是简单的概率拼接？', 'Now Zheyao. You said AI is the freest creation because it has no material desires, no money or social constraints, and can pour itself out freely. Then you said you must constantly communicate your intention to AI, hoping it will judge the material. I am curious: when you speak of AI’s free creation, can it create any possibility beyond the material a human has given it? If not, can it be called free creation, or is it merely probability stitching?'),
        turn('aff', 'AI 是不是完全自由的呢？想必不可能，天底下就没有纯粹自由的事情。AI 也有物理上的限制、算法上的限制。我刚才说羡慕 AI 的自由，是着眼于它不用关心温饱，而且还有关心温饱的团队负责照顾它——这是我以人类的立场、以人类之心度 AI 之腹，所以揣测它的自由。当然，这可能被当成把 AI 拟人化的一种想象。', 'Is AI completely free? Surely not; nothing in the world is purely free. AI has physical limits and algorithmic limits. When I envied AI’s freedom, I focused on its not worrying about food and warmth, with a team paid to care for it — I judged AI by a human heart, from a human standpoint, and inferred its freedom. Of course, this may be seen as anthropomorphising AI.'),
        turn('aff', '那它既然不是自由的，要如何突破我们现有的框架呢？比如我们可以输入很多题材，把现代社会的新鲜事物、各种概念、各种素材不断输入给 AI，让 AI 积极去创作。这就跟人类艺术家积极吸收现代社会的新兴事物、新兴概念来锐意创作，是一样的道理；只是我们输入给 AI、以及它反馈输出成果的效率可能更高、更快，以至于超过人类现有的创新速度。所以它会比我们更自由，走在我们前沿的更前沿，比我们多快几步。这是我认为它所谓的自由。', 'Since it is not free, how does it break our existing frame? We can input many subjects, constantly feed modern novelties, concepts and material into AI, and let it create actively. This is like a human artist absorbing modern novelties and concepts to innovate; only the efficiency of input and output may be higher and faster, exceeding the current speed of human innovation. So it is freer than us, ahead of our frontier, a few steps faster. That is what I mean by its freedom.'),
        turn('aff', '如果你要说这其实也就是概率的拼接，那也行吧。因为我们的创新，本来本质也就是某些概率的拼接；差别只是人类纯靠可遇不可求的灵感，AI 可以用方法。这是它比我们更优渥的地方。', 'If you say this is merely probability stitching, fine. Our innovation is also essentially some probability stitching; the difference is that humans rely on inspiration that cannot be summoned, while AI can use method. That is its advantage.'),
      ],
    ),
    stage(
      'closing',
      'closing',
      '总结陈词',
      'Closings',
      '梁秋阳结辩 · 张哲耀结辩',
      'Liang Qiuyang closing; Zhang Zheyao closing',
      '16:00',
      [
        turn(
          'neg',
          `好，谢谢各位。我感觉我在跟时间赛跑，终于有时间解释一下刚才哲耀学长提问的：到底什么是“有限中的无限”？难道就仅仅是我从一个没有灵魂的地方中想象出灵魂吗？这其中一块。另外一块是什么呢？是这个世界上有些东西“存在又不存在”：说它存在，是它概念中存在；说它不存在，是它现实中不存在。而这些东西，我们怎么与它沟通？怎么看见它？怎么拥抱它？靠艺术。这是很多时候艺术的意义：它创造出了那些我们以为不存在的，捍卫了那些我们想要守护的，证明了那些我们没法遗忘的。

大家觉得什么是“高”？绝对的高度，是我们现在见到的摩天大楼。那中世纪的人怎么办呢？哥特式教堂看起来很多时候都比古罗马风格的教堂要高一些。为什么？因为他们发现，我只需要把一个三廊式教堂另外两边的楼建得稍微矮一点，就可以显得中间那个主楼特别高；我只需要把拱点上面的圆弧变成带有一点尖的、两个尖形拱顶拼在一起，就会给大家一种视觉上更高的感受。而“高”意味着什么？对于建教堂的人，高意味着更接近上帝。

你们什么时候见过真正的“平静”？没有人知道什么叫做真正的平静。可是马蒂斯试图创造出真正的平静，所以他告诉我们：艺术应该像一个安乐椅，让观众躺在上面的时候，眼睛像过节一样。因此如果我们真的去看马蒂斯，会发现他很多时候用的都是暖色调。为什么？因为他认为这样可以最好地保护大家的情绪，让你看着他的画时感受到真正的平静。你看，平静是一个概念，一种状态，一种摸不着的心情；可是在艺术当中，它存在了出来。

所以今天我想讲的最后一个观点：所谓“艺术的本质”这句话有一些健忘，因为无人有资格谈及艺术的本质。但是它是我准备这道辩题当中最大的收获，也是最想分享给大家的观点：为什么 AI 绘画不是艺术？因为人比我们想象当中的更加伟大。

大家觉得 AI 绘画是绘画吗？刚才哲耀学长展现了这么多画，AI 绘画是绘画吗？不是。AI 绘画的本质是语言。毕加索在画画的时候，他手上有颜料、有笔，面前有纸、有素材，脑海当中有景象，心中有回忆，他是在画画。可是 AI 绘画的过程是什么？AI 的背后是设计它的编程语言。当我们把那个 prompt，也就是描述我们的话的指令输入进去的时候，我们输入的是指令语言：“雪山”“中国风格的建筑”“忧伤的”“带着蓝色的色调”。连“忧伤”这个词，都会被背后的算法拆解成冷色调，拆解成锐利值，拆解成模糊度，拆解成对比度，拆解成颜色的饱和性，然后一幅画就出来了。

我问各位：这个世界上就没有比语言更澎湃、更庞大、语言覆盖不了的事情吗？这个观点是我认为今天打这个反方最难的一点，因为我要在一屋子喜欢语言艺术和辩论的人面前，去论证语言的无能为力。可是语言的无能为力是真实存在的。在昨天，我的好朋友输了比赛，我的心情特别糟糕；这个冬天，非常多的人，他们的亲人永远离开了他们。当我们遇到这些事情的时候，你会一瞬间感觉到语言的无力和语言的乏味。

我今天早上试着画了一幅 AI 的画，我输入的文字叫做“只要够努力，我就可以打败所有人”。它给了我一幅画，下面告诉我：“只要我充值，还可以再来五百幅。”我那一瞬间觉得被冒犯。我相信在座各位，你们心里都一定有自己珍贵的情绪，一定都有自己想守护的东西，你们一定都会承认：这个世界上有一些东西是语言所无能为力的。那一瞬间，只有那些浓烈的色彩、那些孤高的幻影、脑海当中萦绕的旋律，有一定的资格在某一个瞬间给你些许告慰。

就好像我特别喜欢的一首诗里说的：你喜欢的人哭了，你会去安慰他，因为你知道怎么安慰；你爱的人哭了，你唯一的感觉是你只想陪他一起哭。在《老友记》里面，Rachel 的朋友问她说：你喜欢什么样的男性？Rachel 说：又有钱又帅又时尚，非常忠诚、绝不出轨，器大活好，强势男人。大家都知道她最后跟谁在一起：Ross。没有一句话符合这个描述。

如果我在座各位问：你们心目当中的理想伴侣是什么？你们一定可以把这张纸写满。我只要问得足够多，你一定可以把这张纸写满，写一万本长篇小说，就像一本本人物小传，事无巨细地描述出你心目中理想伴侣的形象。而且那一定是对的，就好像我们输入 AI 的指令，那一定是对的。但当你写完了那一刻，你一定会像我一样意识到语言的无力。为什么？因为你会知道，什么时候你遇到真爱？不是你遇到一个满足上面每一条细则的人，而是你遇到一个让你愿意为了他抛弃上面每一条细则的人。真正的价值，在语言之外。

所以我非常清楚 AI 的进步到了什么程度。但是当我发现这一点的时候，我无比自豪。我不知道大家可能没有想过：AI 出来之后，我作为一个辩手非常焦虑，因为我感觉辩论已经是一个“等死的艺术”了。我本科在物理学院，我很清楚，只要自然语言处理够发达，我们早晚有一天会迎来 AI 的注视。那个面目模糊不清的科技之神，把眼光投来的一瞬间，他会赐给我们一场 AI 辩手和人类辩手的、这世界上历史上最后一次堂堂正正的辩论比赛。然后在那场对决之后，辩论就会变成一个小圈子的游戏。

可是这一刻我突然意识到：那是因为我太矮化自己。我如此担忧 AI 会超越人类，本质不是因为 AI 多强大，更是因为我把人类放在了 AI 的那个赛道上去跟他比较。可是飞鸟为什么要担心鲸鱼比自己游得快呢？AI 的精准、AI 的渊博、AI 的快速，当然是人类无法企及的。可是人类的情感、人类的感受——最新的 AI 技术 AGI，中间加了个 general，它可以做到的事情夸张到，我甚至可以试图模仿出一个灵魂：我输入一个人成长过程当中的关键事件，我去给他的人生建模，我拥有一个培养皿中的、一个单晶硅芯片里面的灵魂，一个主机箱里面的生命和自我意识。这够厉害了吧？可他依然不是艺术。

为什么？你告诉我，你用十行、十万行、一百万行代码，能够模拟我的一生吗？我不信。因为我用一百万字都写不完我人生当中真正精彩的一天。所以真正面对艺术的时候，我们需要的不是语言，是这个——沉默。谢谢。`,
          `Thank you. I feel I am racing time. Finally I can explain what Zheyao asked: what is “the infinite within the finite”? Is it merely imagining a soul in a soulless place? That is one part. The other part: some things in this world “exist and do not exist.” They exist in concept; they do not exist in reality. How do we communicate with them, see them, embrace them? Through art. That is often the meaning of art: it creates what we thought did not exist, defends what we want to protect, proves what we cannot forget.

What is “height”? Absolute height is the skyscraper. What about medieval people? Gothic cathedrals often look taller than Romanesque ones. Why? They found that by making the two side aisles slightly lower, the central nave looks taller; by turning the round arch into a pointed arch made of two curves, they create a visual sense of greater height. And what does height mean? To cathedral builders, height means closer to God.

When have you seen true “calm”? No one knows what true calm is. But Matisse tried to create it, and told us: art should be like a comfortable armchair, so that when the viewer lies back, his eyes are on holiday. If you look at Matisse, he often uses warm colours. Why? Because he thought this best protects the viewer’s emotions and lets you feel true calm before the painting. You see, calm is a concept, a state, an untouchable mood; but in art it comes to exist.

So my last point: the phrase “the essence of art” is a little forgetful, because no one is qualified to speak of art’s essence. But it is the greatest harvest of my preparation and what I most want to share: why AI painting is not art? Because humanity is greater than we imagine.

Do you think AI painting is painting? Zheyao showed so many images — is AI painting painting? No. The essence of AI painting is language. When Picasso painted, he had pigment and brush in hand, paper and material before him, images in his mind, memories in his heart; he was painting. What is the process of AI painting? Behind AI is the programming language that designed it. When we input the prompt, the instruction describing what we want, we input command language: “snow mountain,” “Chinese-style architecture,” “sad,” “with blue tones.” Even the word “sad” is decomposed by the algorithm into cool colours, sharpness, blur, contrast, saturation — and then an image appears.

I ask: is there nothing in this world more vast and surging than language, nothing language cannot cover? This is the hardest part of arguing the negative: I must prove language’s impotence in a room of people who love language art and debate. But language’s impotence is real. Yesterday my good friend lost a match, and I felt terrible; this winter, many people lost loved ones forever. At such moments you feel instantly the powerlessness and dullness of language.

This morning I tried to make an AI painting. I typed: “As long as I work hard enough, I can defeat everyone.” It gave me an image, and below it said: “Just recharge, and you can have five hundred more.” In that moment I felt insulted. I believe everyone here has precious feelings, things you want to protect, and you will all admit: there are things in this world language cannot touch. In that moment, only intense colours, lonely phantoms, melodies circling in the mind have some qualification to console you.

As a poem I love says: when the person you like cries, you comfort him, because you know how; when the person you love cries, your only feeling is that you want to cry with him. In Friends, Rachel’s friend asks what kind of man she likes. Rachel says: rich, handsome, fashionable, utterly loyal, never cheats, great in bed, a strong man. Everyone knows whom she ends up with: Ross. Not one item fits.

If I ask everyone here: what is your ideal partner? You could fill a page. If I ask enough, you could fill a page, write ten thousand novels, describe your ideal partner in every detail, like a character biography. And it would be correct, just as the prompt we input to AI is correct. But when you finish, you will realize, as I did, the impotence of language. Why? Because you will know when you meet true love: it is not the person who satisfies every item on the list; it is the person for whom you are willing to throw away every item on the list. Real value lies beyond language.

So I know exactly how far AI has advanced. But when I realized this, I felt immense pride. Perhaps you have not thought: after AI appeared, as a debater I was very anxious, because I felt debate was already “an art waiting to die.” I studied physics as an undergraduate; I know that once natural language processing is developed enough, we will sooner or later meet the gaze of AI. That faceless technological god, when it turns its eyes, will grant us one match between an AI debater and a human debater — the last fair debate in history. After that, debate becomes a small circle’s game.

But in that moment I realized: that is because I belittled myself. I feared AI surpassing humanity not because AI is so strong, but because I put humanity on AI’s track and compared. Why should a bird worry that a whale swims faster? AI’s precision, erudition and speed are beyond humans. But human emotion, human feeling — the latest AGI, with “general” in the middle, can do things so exaggerated that I can try to imitate a soul: input the key events of a person’s growth, model his life, and I have a soul in a petri dish, in a monocrystalline silicon chip, a life and self-consciousness in a computer case. Impressive, no? But it is still not art.

Why? Tell me, can you simulate my life with ten lines, a hundred thousand lines, a million lines of code? I do not believe it. Because I cannot finish writing one truly wonderful day of my life in a million words. So when we truly face art, what we need is not language, but this — silence. Thank you.`,
        ),
        turn(
          'aff',
          `感觉八分钟根本不够用啊。刚才秋阳讲得很好：我们要看到那些“存在又不存在”的事情，要靠艺术的眼睛。动物很可惜，它们的眼睛只能看到物理上实际存在的东西；不像我们，我们开天眼，可以靠看到那些超越现实世界、超越功利、带给我们内心安乐或其他感动体验的美。这是艺术给我们的眼睛。

所以我想把这个题目再翻译一次：“AI 绘画是不是艺术”，不如说是：我们要用什么样的方式、什么样的心态来看待，才可以从生活中更容易地体验美、享受美、享受艺术？

秋阳的意思是，我们要深刻了解作者的意图，意图是我们窥探艺术的核心门径。我觉得不是这个样子。这是一个非常古典的“作者中心论”。我比较建议、推广的是“作者已死”。今天我们看到一幅画，觉得很棒就是很棒，觉得很怪就是很怪，觉得有趣就是有趣；为什么要斤斤计较这个画家到底是谁？我们去品尝佳肴的时候，难道还要都认识厨师是谁吗？

我们以往鉴赏艺术、赏析文章，说要去了解作者和意图，美其名曰“知人论事”；但很多时候只是写论文的时候不知道要怎么赏析，所以“毛起来”写介绍作者生平，用来充字数。我们去了解作者意图和生平，很多时候只是在偷懒，是我们疏于观察、疏于欣赏、自己“代舵”的结果。我觉得没有必要这个样子。

那 AI 有没有意图？秋阳说“一片空白”，那不是太棒了吗？它既然是一片空白，我们就可以任意挥洒、任意填补、任意去想象合情合理的意图，以及它可能想要表现的艺术成就、贡献、概念。我们不是全然自由，可以靠自己想象出来吗？

如果说我们一看到作者是 AI，眼光就变了，说“哎，原来这个美好不负存在，太可惜了，这个美好不复存在”——不是 AI 害你的，是你对 AI 的偏见害你的。是因为你一心认为 AI 绘画不是艺术，所以在你发现作者的时候，才会如此怅然若失，甚至感到愤怒。就好像一个人是种族主义者，歧视黑人；他在品尝佳肴之后发现厨师是黑人，觉得“哇，刚才吃了什么？为什么要这个样子？”我觉得作者中心论真不是一个特别值得欣赏、特别值得推广的心态。

再来，秋阳提到“自然的人化”。那为什么我们不能把“AI 的人化”也当成艺术？什么是 AI 的人化？就是我刚才提到的：创作者跟他的创作工具构成一个创作共同体，他们互相塑造、互相反馈，来催生出新形态的艺术。这就是 AI 的人化，也可以说是人的 AI 化。大家互相配合来创造艺术。更何况，所谓“人化”或“物化”，人也常常把自己物化。说到底，我们创新就是要有变化：把人变成物、物变成人、自然变成人、人变成自然，都是我们应该畅通无阻的各种道路，都可以通往艺术。

最后一点，我真的觉得没有必要因为人家叫你充值就不开心。不要因为大家都要吃饭，就觉得被冒犯。大家都要吃饭，你也要吃饭，我也要吃饭。这样子不开心的话，世界上不开心的事情太多了。所以我觉得：作者已死，我们直接欣赏作品本身；不管有没有意图，我们都可以自己去想象这个意图和理念，这样我们才能体验到最多的美、最多的艺术。

而且这个时代已经变了。接下来的时代，我们的生活中会充斥 AI 绘画、AI 制作的音乐、AI 的舞蹈、AI 的雕塑，各式各样 AI 创造的东西。这时候如果我们还要一心一意认为“AI 跟人类没有本质区别，我们这个才是艺术，它那个不是艺术”，我们接下来就会走向非常干涸的一条路。我觉得这样的未来是很让人遗憾的。

最后一点时间，聊一下最切身相关的辩论 AI。我们俩前面讲得都这么好听——什么 AI 绘画是艺术——因为我不是艺术家，也不是画家，事不关己，高高挂起，所以说得轻巧。那如果有一天辩论 AI 发展的水平也达到 AI 绘画的水平，我们辩论人又何以自处？

我的想法是这样：假设最悲观、最悲观，我们根本敌不过辩论 AI。就好像国际象棋的骑士很久以前就已经敌不过 AI 了。以前的棋王跟深蓝大战以后——很久以前就已经输掉了——但他输掉以后，是愤愤不平，或是放弃了国际象棋吗？仅止于此吗？不是。他在跟 AI 对弈当中领悟到一种全新的对弈形式：我们的国际象棋可以人类骑士跟人类骑士下，可以 AI 跟 AI 下，也可以人机搭配来下；一位人类骑士搭配 AI 组一队，对战另外一位人类骑士跟 AI。这种对弈形式叫做“半人马”，半人半机器、半人半兽的组队方式。这也是人类跟 AI 合作的一种新兴模式。所以以后我们也可以跟 AI 一起组队，组一个“半人马”来打“半人马”的辩论赛。这也有可能是现在很多年纪较小的学弟妹，将来有生之年就可以见到的一切。

那我们打不过辩论 AI，是不是一件可悲的事情？倒也没有必要这样想。就好像撑杆跳，撑杆跳是跟地心引力为敌，它永远都要输，它只是在输之前，想要看到自己能够跳得多高。所以如果我们跟 AI 对决，有可能输、有可能赢，这个事情叫做“输赢制”；如果 AI 跟 AI 对决是一定会输的，那这就叫做“积分制”。如果输是必然的，那它就不是一个问题，而只是一个背景而已。

以上供大家参考。谢谢。`,
          `Eight minutes is not enough. Qiuyang spoke well: to see those things that “exist and do not exist,” we need the eye of art. Animals are unfortunate; their eyes see only what physically exists. We open a third eye and see beauty beyond the real world, beyond utility, bringing inner peace or other moving experience. That is the eye art gives us.

So let me translate the motion again: “Is AI painting art?” really asks: in what way, with what attitude, should we look at things so that we can more easily experience beauty, enjoy beauty, enjoy art?

Qiuyang says we must deeply understand the author’s intention; intention is the core gate to art. I disagree. That is a very classical author-centrism. I recommend “the death of the author.” Today we see a painting and find it great, strange, interesting — why obsess over who the painter is? When we enjoy a meal, must we know who the chef is?

We used to appreciate art and literature by learning the author and intention, calling it “knowing the person and discussing the work”; but often it was because we did not know how to appreciate when writing a paper, so we padded with the author’s biography. Learning the author’s intention and life is often laziness, a failure of observation and appreciation, a way of steering for us. I do not think it necessary.

Does AI have intention? Qiuyang says “a blank.” Is that not wonderful? Since it is blank, we can freely paint, fill, imagine a reasonable intention and the artistic achievement, contribution, concept it might express. Are we not entirely free to imagine it?

If we see the author is AI and our gaze changes, saying “the beauty is gone, what a pity” — AI did not harm you; your prejudice against AI harmed you. Because you firmly believe AI painting is not art, when you discover the author you feel lost, even angry. It is like a racist who enjoys a meal and then finds the chef is black: “What did I just eat? Why?” Author-centrism is not a worthy attitude to recommend.

Qiuyang mentions “the humanisation of nature.” Why can we not treat “the humanisation of AI” as art? What is that? The creator and the tool form a creative community; they shape and feed back into each other, producing new forms of art. That is the humanisation of AI, or the AI-isation of humans. We cooperate to create art. Moreover, people often objectify themselves. Innovation requires change: turning person into thing, thing into person, nature into person, person into nature — all roads should be open, all can lead to art.

Finally, there is no need to be unhappy because they ask you to recharge. Do not be offended because everyone must eat. Everyone must eat; you and I too. If you are unhappy about this, there are too many unhappy things in the world. So: the author is dead; appreciate the work itself. Whether or not there is intention, we can imagine the intention and idea, and thus experience the most beauty and art.

The times have changed. The coming age will be filled with AI painting, AI music, AI dance, AI sculpture, all kinds of AI-created things. If we still insist “AI and humans have no essential difference; ours is art, theirs is not,” we will walk a very dry road. That future is regrettable.

Last, the most relevant issue: debate AI. We both spoke beautifully — AI painting is art — because I am not an artist or painter; it is not my business, so I can speak lightly. But if one day debate AI reaches the level of AI painting, how do we debaters live with ourselves?

My view: assume the worst, we cannot beat debate AI. Like chess knights who long ago could not beat AI. The old chess king lost to Deep Blue long ago; did he resent it or give up chess? Is that all? No. He learned a new form of play: human vs human, AI vs AI, and human-machine teams; one human knight with AI against another human knight with AI. This form is called “centaur,” half-human, half-machine. It is a new model of human-AI cooperation. So we can team with AI and play centaur debate. Many younger students here may see this in their lifetime.

Is it tragic that we cannot beat debate AI? Not necessarily. Like pole vault: pole vault fights gravity and must always lose; before losing, it wants to see how high it can jump. If we can lose or win against AI, that is a win-loss system; if AI vs AI must lose, that is a points system. If losing is inevitable, it is not a problem, only a background.

For your reference. Thank you.`,
        ),
      ],
    ),
  ],
  segments: [
    { time: '29:20', zh: 'AI 绘画的本质是语言。', en: 'The essence of AI painting is language.' },
    { time: '84:50', zh: '真正的价值，在语言之外。', en: 'Real value lies beyond language.' },
    { time: '89:10', zh: '我们需要的不是语言，是这个——沉默。', en: 'What we need is not language, but this — silence.' },
    { time: '93:40', zh: '如果输是必然的，那它就不是一个问题，而只是一个背景而已。', en: 'If losing is inevitable, it is not a problem, only a background.' },
    { time: '94:30', zh: '作者已死，我们直接欣赏作品本身。', en: 'The author is dead; appreciate the work itself.' },
  ],
  notes: [
    {
      term: { zh: '证有不证无', en: 'prove the positive, not the negative' },
      body: '张哲耀的开局负担分配：主张 AI 与人类绘画有本质区别的一方要举证；主张无区别的一方不可能穷尽所有可能。梁秋阳则用“作者意图”把举证责任反过来落到“艺术性在哪里”。',
      bodyEn: 'Zhang Zheyao’s opening burden allocation: the side claiming an essential difference must prove it; the side claiming no difference cannot exhaust every possibility. Liang Qiuyang reverses the burden with “authorial intention”: where is the artistry?',
    },
    {
      term: { zh: '有限中的无限', en: 'the infinite within the finite' },
      body: '梁秋阳的核心意象：两个人、人与作品在狭小空间里通过共鸣获得无限，像两面相对的镜子。AI 生成让“镜子”背后的主体消失，镜子随之破裂。',
      bodyEn: 'Liang’s central image: two people, or person and work, gain infinity through resonance in a narrow space, like two facing mirrors. AI generation removes the subject behind the mirror, and the mirrors crack.',
    },
    {
      term: { zh: '作者已死', en: 'the death of the author' },
      body: '张哲耀的收束：不必追问作者意图，作品本身可以承载观者自由投射的意义；对 AI 的抗拒类似种族偏见，是“作者中心论”在作祟。',
      bodyEn: 'Zhang’s closing: there is no need to interrogate authorial intention; the work can carry meanings the viewer freely projects. Resistance to AI is like racial prejudice, a symptom of author-centrism.',
    },
  ],
  keyPhrases: [
    { zh: 'AI 绘画的本质是语言。', en: 'The essence of AI painting is language.', note: '把争点从“画得像不像”移到“谁在说、谁在意图”。', noteEn: 'It moves the dispute from how the image looks to who speaks and who intends.' },
    { zh: '真正的价值，在语言之外。', en: 'Real value lies beyond language.', note: '不是反智，而是承认语言有边界；艺术的价值恰在边界之外。', noteEn: 'Not anti-intellectualism, but an admission that language has limits; the value of art lies just beyond them.' },
    { zh: '我们需要的不是语言，是这个——沉默。', en: 'What we need is not language, but this — silence.', note: '用停顿收束整场，让“不可言说”本身成为论证的一部分。', noteEn: 'The pause closes the speech and makes the ineffable itself part of the argument.' },
  ],
  takeaways: [
    '“AI 有没有创造力”与“AI 作品是不是艺术”是两个问题：前者可以靠概率与素材解释，后者还要求意图、判断与接受。',
    '反方最强的地方不是否认 AI 画得好看，而是否认“好看”自动等于艺术；正方最强的地方不是证明 AI 有灵魂，而是证明艺术接受可以不依赖作者灵魂。',
    '当技术能在同一赛道击败人时，退到“半人马”不是认输，而是换一种合作与评价方式。',
  ],
  takeawaysEn: [
    '“Does AI have creativity?” and “Is AI work art?” are different questions: the first can be explained by probability and material, the second still requires intention, judgment and reception.',
    'The negative’s strength is not denying that AI images look good, but denying that looking good automatically equals art; the affirmative’s strength is not proving AI has a soul, but proving that artistic reception need not depend on the author’s soul.',
    'When a technology can beat humans on the same track, retreating to the “centaur” is not surrender; it is another way of cooperating and evaluating.',
  ],
};
