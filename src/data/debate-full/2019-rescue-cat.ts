import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { stage, turn } from './helpers';

/**
 * 《奇葩说》第六季第 4 期：美术馆着火，一幅名画和一只猫，只能救一个。
 *
 * 依据爱奇艺官方正片三段（第 4 期一/二/三）重做。原稿把八位发言人全部匿名、
 * 用通用论证冒充现场发言；这一版按实际“一辩—开杠—二辩—开杠—三辩—导师结辩—投票”
 * 流程复原，保留主要原话与包袱，删去广告、重复回看和部分串场。
 */
export const rescueCatFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: {
    zh: '《奇葩说》第六季第 4 期 · 正反全程',
    en: 'I Can I BB S6E4 · Full segment, both sides',
  },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: {
    zh: '傅首尔、詹青云、许吉如、黄执中、李诞、罗振宇、薛兆丰、蔡康永',
    en: 'Fu Shouer, Zhan Qingyun, Xu Jiru, Huang Zhizhong, Li Dan, Luo Zhenyu, Xue Zhaofeng, Cai Kangyong',
  },
  duration: '95:00',
  excerpt: false,
  date: '2019-11-09',
  affirmative: {
    zh: '正方 · 救画：詹青云、黄执中、罗振宇、蔡康永',
    en: 'Affirmative — save the painting: Zhan Qingyun, Huang Zhizhong, Luo Zhenyu, Cai Kangyong',
  },
  negative: {
    zh: '反方 · 救猫：傅首尔、许吉如、李诞、薛兆丰',
    en: 'Negative — save the cat: Fu Shouer, Xu Jiru, Li Dan, Xue Zhaofeng',
  },
  summary:
    '《奇葩说》第六季第 4 期把经典思想实验打成一场“文明记忆”与“具体生命”的对决。正方詹青云、黄执中、罗振宇、蔡康永守画：画承载一代代人的凝视与守护，救画是接住历史递来的接力棒。反方傅首尔、许吉如、李诞、薛兆丰救猫：猫的痛就在眼前，近处的哭声都不管，凭什么去管想象中的远方。李诞以“燃烧的蒙娜丽莎”解构艺术神话，蔡康永以“人类文明的诺亚方舟”把票拉回。全场八人完整发言、开杠与结辩。',
  summaryEn:
    'In I Can I BB S6E4, a classic thought experiment becomes a duel between the memory of civilisation and the life in front of you. Zhan Qingyun, Huang Zhizhong, Luo Zhenyu and Cai Kangyong defend the painting: it carries the gaze and protection of generations, and saving it is taking history’s relay baton. Fu Shouer, Xu Jiru, Li Dan and Xue Zhaofeng save the cat: its pain is here and now; if you cannot answer the cry nearby, why claim to answer an imagined cry far away? Li Dan dismantles the myth of art with “the burning Mona Lisa”; Cai Kangyong pulls votes back with “the museum is the Noah’s Ark of civilisation”. Every speech, cross-examination and closing from all eight speakers is included.',
  sourceNote: {
    zh: '据《奇葩说》第六季第 4 期爱奇艺官方正片三段（2019-11-09，约 101 分钟）整理。按实际“一辩—开杠—二辩—开杠—三辩—导师结辩—投票”流程复原，保留八位发言人主要论证与原话；删去贴片广告、重复回看与部分串场。开杠与转场依据节目记录整理，是完整赛制整理稿，不是出版级逐字稿。',
    en: 'Compiled from the three official iQiyi segments of I Can I BB Season 6, Episode 4 (9 Nov 2019, c. 101 minutes). It follows the show’s actual flow — first speakers, cross-examinations, second speakers, third speakers, mentor closings and the vote — and keeps the main arguments and original wording of all eight speakers, while removing ad breaks, recaps and some host transitions. Cross-examinations and transitions are arranged from the programme record: this is a complete format reconstruction, not a publisher-grade verbatim transcript.',
  },
  tags: ['辩论', '奇葩说', '2019', '艺术', '生命', '完整全场'],
  videoUrl: 'https://search.bilibili.com/all?keyword=%E5%A5%87%E8%91%A9%E8%AF%B4%E7%AC%AC%E5%85%AD%E5%AD%A3%E7%AC%AC%E5%9B%9B%E6%9C%9F%E6%95%91%E7%94%BB%E6%95%91%E7%8C%AB',
  videoLabel: 'Bilibili · 第六季第 4 期检索',
  stages: [
    stage(
      'opening-aff',
      'opening',
      '正方立论',
      'Affirmative opening',
      '正方一辩 詹青云 · 我们割舍的是什么',
      'Affirmative first speaker, Zhan Qingyun: what are we giving up?',
      '8:00',
      [
        turn(
          'host',
          '奇葩星球美术馆着火了。一幅名画和一只猫，只能救一个，你救谁？本场正反双方各四位，先由一辩立论，再进入开杠。',
          'The museum on Planet Qipa is on fire. You can save only one — a famous painting or a cat. Which do you save? Each side has four speakers. We begin with the first speakers, then go into cross-examination.',
        ),
        turn(
          'aff',
          '谢谢。这道题问的是你救什么，救猫还是救画。可是当我们实际选择的时候，我们选择的不是救什么，而是我能够割舍什么。当我选择割舍这只猫的时候，我割舍的是什么？我割舍的是一个鲜活的生命，我割舍的是它的哀嚎，我割舍的是可能对它的主人的一点愧疚之情。而当我选择割舍这幅画的时候，我在割舍什么呢？我在割舍一个作者已死的人留下的一幅酒后的涂鸦吗？我在割舍一点薄薄的纸、一点点的油彩吗？当我站在这个火场之后，放眼望去，我觉得我的周围是空无一人，我是孤身一人在救这幅画。可是我站在这幅画面前，在时间历史这条轴上，我并不孤单。你说这样的责任有什么意义？大家都知道，在 1930 年代，日本侵华战争期间，我们国家的故宫运出了最为珍贵的一万三千多箱文物，在十四年的时间里，这些文物辗转两万多里，分三路南下，几乎没有一件损坏。这个伟大的奇迹是怎么发生的？就是那一代故宫人，他们表示，这些文物比人命更重要。你说，值得吗？一个正在面临战争、丧乱，连自身的存亡都无法保证的国家，去保护那些没有生命的文物，那些作者肯定已死而且湮没无闻的东西，那些厚重的石鼓、那些青铜器，那些已经褪色的丝帛和刺绣，那些我可能看不懂的宋画和唐体，值得吗？值得。越是在丧乱之中，越是在火灾之中，越是在灾难之中，我们越要记得那是祖先遗留给我们的文化的符号，是他们在历史里，在丧乱里，在一个民族艰难的时刻在凝聚着我们。而此时此刻，在这片火场里，它落在你的肩上。你说，一幅画而已，不是什么文物。我们今天这个时代已经不再相同于 1930 年代，今天我们有非常成熟的 3D 扫描技术，可以把很多很多的画，那些珍贵的信息、最清晰的细节，都用电子存档的方式记录下来。而且我可能只是一个普通人，要不是因为它挂在这个博物馆里，我可能都感觉不到，都看不出来它到底哪儿好看。是的，艺术的价值很多时候就是构建出来的，艺术的价值不是只存在于那个绘画创造这个艺术的人，它属于那些一代一代仰望凝视过、保护过这个艺术的人。如果今天我说，一幅画而已，它认得我我也不认得它；一幅画而已，除了这幅画世界上还有很多其他的画；作者已经死了，一幅画而已。当我们把艺术拉下神坛的那一天，所有构建的意义就消失不见了。那些在民间寻找遗失的珍宝的人，他们的努力；那些在海外想要把国宝带回家的人，他们付出的努力；所有这一切的意义就被消解了。就像我当初是听了那个故宫的故事，所以我那么想要看看这些文物。这就是一个普通人对艺术好奇的开始，对了解自己的民族历史好奇的开始。在我之前，在这幅画所走过的漫长的历史里，有许多的人曾经追寻并且保护、拯救过它。他们当中的任何人，只要心中有稍微的心念一动，选择了救猫，这幅画就已经不在这里了。我是这个接力棒当中的一棒，我承担了落到我身上的这份责任。此时站在火场之间，我的抉择只是一瞬间，可是在这幅画延伸出去的那条历史长线上，是无数个生离死别。谢谢。',
          'Thank you. The question asks what you save — the cat or the painting. But when we actually choose, what we are choosing is what we can bear to give up. If I give up the cat, what do I give up? A living creature. Its cries. The guilt I will feel toward whoever loved it. If I give up the painting, what do I give up? A doodle left by a dead man after a few drinks? A thin sheet of paper and a little oil paint? When I stand in this fire and look around, I am alone, saving this painting. But standing before it, on the axis of time and history, I am not alone. You ask what such responsibility means. In the 1930s, during the Japanese invasion of China, the Palace Museum shipped out more than 13,000 crates of its most precious artifacts. Over fourteen years they travelled more than twenty thousand li, south by three routes, and almost nothing was damaged. How did that miracle happen? That generation of Palace Museum staff said these artifacts mattered more than human lives. Was it worth it? A country at war, in chaos, unable even to guarantee its own survival, protecting objects with no life — objects whose makers were long dead and forgotten; heavy stone drums, bronzes, faded silk and embroidery, Song paintings and Tang calligraphy I may not even understand. Was it worth it? Yes. Precisely in chaos, in fire, in disaster, we must remember the cultural symbols our ancestors left us. They held us together in history, in upheaval, at the hardest moments of a nation. And now, in this fire, that responsibility falls on your shoulders. You say it is only a painting, not a relic. Our age is not 1930. We have mature 3D scanning; we can record the most precious information, the finest details, in digital archives. And I may be an ordinary person. If it were not hanging in this museum, I might not feel it, might not see what is beautiful about it. Yes, the value of art is often constructed. It does not live only in the person who made it; it belongs to the generations who looked up at it, gazed at it, protected it. If today I say, “It is only a painting; it does not know me and I do not know it; there are many other paintings; the author is dead; it is only a painting” — the day we drag art off its altar, all the meaning we built around it disappears. The efforts of those who search for lost treasures among ordinary people, of those overseas trying to bring national treasures home — all of it loses its meaning. I first wanted to see these artifacts because I heard the story of the Palace Museum. That was the beginning of an ordinary person’s curiosity about art, about her own people’s history. Before me, along the long history this painting has travelled, many people sought it, protected it, saved it. If any one of them had felt the slightest impulse and chosen the cat, this painting would not be here. I am one leg of that relay. I carry the responsibility that has fallen to me. Standing in this fire, my choice lasts a single moment, but along the long line of history this painting extends, there are countless partings and deaths. Thank you.',
        ),
      ],
    ),
    stage(
      'opening-neg',
      'opening',
      '反方立论',
      'Negative opening',
      '反方一辩 傅首尔 · 我读不懂画，但我读得懂人情',
      'Negative first speaker, Fu Shouer: I cannot read paintings, but I can read human feelings',
      '7:00',
      [
        turn(
          'neg',
          '我的观点仍然一样：我要救猫。因为我不确定那幅画是不是真的值得我救，但我肯定认识猫。我这个人就是一个感情用事的人，跟谁熟我就救谁。世界上所有的猫都可能叫咪咪或者喵喵，我叫一声咪咪，它跳到我怀里；我叫一声《蒙娜丽莎》，我被烧死了。因为名画的名字大部分都很长，想跟它们熟真的很难。我知道大家都是非常理性的人，拿到这个题目肯定会想：救画还是救猫，当然看救哪个的把握大。但我的脑回路不一样，我不这么想问题。我是一个悲观的人，因为也很有可能逃不出去，所以我必须考虑的是临终体验：在生命的最后关头，你是抱着一只猫舒服，还是抱着《戴珍珠耳环的少女》舒服？答案显而易见。我使劲摸它的毛，手感好舒服，而且我还能撒个娇：咪咪，你先走吧，我死了没关系。咪咪说不要不要，你不走我就不走。你看，连梦都是温馨的。但如果我抱的是那幅画，我怎么可能做梦？我会时刻保持清醒，怕它被人抢走，毕竟我财迷心窍，坚信谁救出去就是谁的。可转念一想，救出去的也未必是你的。那我就好笑了，我为什么要救它呢？我读不懂画，但我读得懂人情。画对作者有意义，猫对主人有意义。我救猫，不只是救一条命，我还把猫送还给它的主人。我为人类的文明出不了力，但我可以为人类的爱出一份力。救猫，是一个普通人能做的最有价值的事。我抱着猫，在那一刻，我就是艺术本身。谢谢。',
          'My view is the same: save the cat. Because I am not sure that painting is really worth saving, but I definitely know cats. I am an emotional person: I save whoever I am familiar with. Every cat in the world can be called Mimi or Meow. I call “Mimi”, and it jumps into my arms. I call “Mona Lisa”, and I burn to death. Most famous paintings have very long names; it is really hard to get familiar with them. I know you are all very rational people. When you get this question, you will think: save the painting or the cat? Whichever I have a better chance of saving. But my brain works differently. I am a pessimist. There is a good chance I cannot escape at all, so I must consider the dying experience: at the last moment of life, is it more comfortable to hold a cat, or to hold “Girl with a Pearl Earring”? The answer is obvious. I stroke its fur; it feels so good. And I can act spoiled: “Mimi, you go first. It’s okay if I die.” Mimi says, “No, no, if you don’t go, I won’t go.” See, even the dream is warm. But if I hold the painting, how could I dream? I would stay awake, afraid someone would snatch it. After all, I am greedy for money and firmly believe whoever carries it out owns it. But then I think: the one who carries it out may not be you. Then I would be ridiculous. Why should I save it? I cannot read paintings, but I can read human feelings. A painting means something to its maker; a cat means something to its owner. Saving the cat is not just saving a life; I am also returning the cat to its owner. I cannot contribute to human civilisation, but I can contribute to human love. Saving the cat is the most valuable thing an ordinary person can do. I am holding the cat; in that moment, I am art itself. Thank you.',
        ),
      ],
    ),
    stage(
      'cross-aff',
      'cross',
      '首轮开杠（记录整理）',
      'First cross-examination (arranged from the record)',
      '傅首尔 × 詹青云 · 壁画、人情与割舍',
      'Fu Shouer vs Zhan Qingyun: murals, human feeling and what we give up',
      '5:00',
      [
        turn(
          'neg',
          '如果那是一幅壁画呢？壁画你搬得走吗？你救得了吗？',
          'What if it is a mural? Can you carry a mural out? Can you save it at all?',
        ),
        turn(
          'host',
          '詹青云没有展开追击，开杠在笑声中结束。她赛后说，对方讲的段子，我也想不出什么可以开杠的地方。',
          'Zhan Qingyun did not press the attack; the exchange ended in laughter. Afterwards she said, “The jokes she told — I could not think of any way to cross-examine them.”',
        ),
      ],
    ),
    stage(
      'cross-neg',
      'cross',
      '反方二辩',
      'Negative second speaker',
      '反方二辩 许吉如 · 艺术是看见人',
      'Negative second speaker, Xu Jiru: art is seeing the human being',
      '8:00',
      [
        turn(
          'neg',
          '一只猫和一幅名画。不要慌，今天的现场就有一幅名画，大家请看杨启涵——蒙娜丽莎的微笑。我们都知道这是一幅名画，对吧？名在哪里？美在哪里？美在这个女人吗？我觉得未必。让我们回到五百年前的意大利佛罗伦萨。那个时候的欧洲依然沉浸在黑暗的中世纪氛围里，人们画神不画人，人们对身外之物、财富名利的关注远超于对人本身的关注。有一个商人把达芬奇请到家中，说请给我的太太画一幅画吧。然后达芬奇用画笔留下了这幅《蒙娜丽莎的微笑》。蒙娜丽莎为什么笑？是开心的笑吗？好像看着有点忧郁；是失落的笑吗？又有点喜悦。其实她为什么笑不重要，重要的是我在看这个女人笑，我看到了笑，我就是看到了这个女人；我看到了这个女人，我就是看到了人。那个年代的人，第一次在画作上从神开始看到了人。看见人、关注人、关注生命本身的价值，由此而生的悲悯之心、同理心、不忍、善良，是艺术家想告诉我们的事情。今天在画馆里，你的面前就有一条活生生的生命对你呼喊，你能够做到对他视若无睹，说我要去救艺术？你凭什么觉得你看懂了？你真的看懂了那个艺术品里面的意义吗？扔下那只猫，你救下的并不是艺术，是艺术品。但是它并不是画廊里的艺术品，也不是如你所说历史长河里的艺术品，它是拍卖行里的艺术品，商品世界里有金钱价值的艺术品。可是抱起那只猫，你所捍卫的才是艺术的价值。可是呢，一幅画被烧毁终究很可惜。那我们看一看，今天世界上那些已经不在、但是又还在的东西。巴比伦空中花园已经消失了；巴黎圣母院就在今年毁于一场大火；我读书以前的那个校园，外面出去就是圆明园的废墟。没错，青云，如果这些文物文明被保存下来，保留得很好，但有的时候，即便是不在了，它才更在我的心中。因为它不在，我更能感受它，我更怀念它，我更想创造出新的文明。文明的载体和外在可以被消灭，但是文明的精神只要在，只要我们抱有对生命的敬畏，我们就拥有文明的灵魂。而此刻，你拥有文明灵魂的方式，就是抱起那只猫。以上我讲的很有力量，为什么？因为在这个场景里，我是谁？我是一个决定者、裁决者，我来决定这只猫的去留。可是我在想，万一我是那只猫呢？我又为什么不可能是那只猫呢？你也可能是那只猫。你的办公室，你是一个新人，勾心斗角的人际关系里，你不知道该怎么办，你希望有个人帮帮你，你甚至发出了呼叫，没有人理你。因为在他们眼中，有更值得、更宏大的事情要去做；在他们眼里，你还不如一只猫。所以，我今天想抱起这只猫的原因非常简单：我保不准哪天我怕我是猫；当我是猫的时候，我想有人能够抱起我。谢谢。',
          'One cat and one famous painting. Do not panic — there is a famous painting right here today. Everyone, look at Yang Qihan: the Mona Lisa. We all know this is a famous painting. But where is its fame? Where is its beauty? Is it in this woman? I am not so sure. Let us go back five hundred years to Florence, Italy. Europe then was still sunk in the atmosphere of the Dark Middle Ages. People painted gods, not people. Their attention to external things — wealth, fame — far exceeded their attention to human beings themselves. A merchant invited Da Vinci to his home and said, please paint a portrait of my wife. Da Vinci left this Mona Lisa with his brush. Why does Mona Lisa smile? Is it a happy smile? It looks a little melancholy. Is it a lost smile? There is a little joy too. Why she smiles does not matter. What matters is that I am watching this woman smile; I see the smile; I see this woman; I see this woman, and I see a human being. People of that era, for the first time in a painting, moved from god to human. Seeing people, attending to people, attending to the value of life itself — the compassion, empathy, unwillingness to harm, kindness born from that — is what the artist wanted to tell us. Today, in the gallery, right in front of you, a living life is crying out to you. Can you turn a blind eye and say, I am going to save art? What makes you think you understand? Do you really understand the meaning inside that work of art? If you leave the cat behind, what you save is not art; it is an art object. But it is not the art object in a gallery, nor the art object in the long river of history as you say; it is the art object in an auction house, an art object with monetary value in the commodity world. But if you pick up the cat, what you defend is the value of art. Still, it is a pity for a painting to be destroyed. Let us look at the things in the world today that are gone yet still here. The Hanging Gardens of Babylon have disappeared. Notre-Dame de Paris was destroyed by a fire this very year. The campus where I studied had the ruins of the Old Summer Palace just outside. Yes, Qingyun, if these artifacts and civilisations were preserved and kept very well — but sometimes, even if it is gone, it is more in my heart. Because it is gone, I can feel it more, miss it more, and want to create new civilisation more. The carrier and outward form of civilisation can be destroyed, but as long as the spirit of civilisation remains, as long as we hold reverence for life, we possess the soul of civilisation. And at this moment, the way you possess the soul of civilisation is to pick up that cat. What I said just now is powerful — why? Because in this scene, who am I? I am a decider, an adjudicator. I decide whether this cat stays or goes. But I am thinking: what if I am that cat? Why could I not be that cat? You could also be that cat. Your office — you are a newcomer; in the intrigues of workplace relationships, you do not know what to do. You hope someone will help you. You even send out a call, and no one answers. Because in their eyes, there are more worthwhile, grander things to do. In their eyes, you are not even as good as a cat. So the reason I want to pick up this cat today is very simple: I cannot be sure that one day I will not be the cat; and when I am the cat, I want someone to pick me up. Thank you.',
        ),
      ],
    ),
    stage(
      'free-debate',
      'free',
      '二辩、三辩与开杠',
      'Second speakers, third speakers and cross-examination',
      '黄执中 · 许吉如 × 黄执中 · 李诞 · 罗振宇',
      'Huang Zhizhong · Xu Jiru vs Huang Zhizhong · Li Dan · Luo Zhenyu',
      '25:00',
      [
        turn(
          'aff',
          '不是因为我冷血，是因为随着你对世界的认知越高，你听到的哭声越遥远。对方告诉我们，这只猫很可怜、很脆弱，它会发出呼喊跟哀嚎。可是我不知道大家有没有意识到，在今天这个题目里头，猫不是最弱的，那幅画才是最弱的。那幅画不会呼嚎，那幅画不会求救，那幅画不会移动，那幅画没有办法喊 help。对方辩友意识到了那只猫很可怜，她说万一你是那只猫呢？万一你是那幅画呢？今天这道题不是猫在面临考验，也不是画在面临考验，这道题考验的是另一个层次的东西。恰恰是对方前面都提过的几个字：他希望为人类的爱尽一份力。他也提到了同理心跟不忍心。我们来聊聊同理心跟不忍心。各位要了解，人的同理心跟不忍心，他是有范围的，而他范围的大小，跟你对这个世界的认识的高低很有关系。我们听过一个在小学教语文的朋友跟我们分享，他在小学里教小孩子，课文里念到朱自清的那篇著名的文章叫《背影》，里头提到，因为父亲是个胖子，当他弯下腰去捡橘子的时候，全班好多同学哈哈大笑，“胖子捡橘子”。他一开始很错愕，转念也就懂了，不是这些小孩冷血，是因为他们太年轻了，他对这个世界的认识很有限，他没有办法理解到那一段《背影》里面所提到的伤感。所以他们的同理心范围很窄，不是冷血，是因为他们听不到更遥远的哭声。同样的道理，这世界上，我们的同情心是跟我们对这个世界的认知相关。亲人的离去你会难过，隔壁村的死活关我屁事。你看你们还会笑，就是什么？听不到遥远的哭声。而一个人如果能够做到“人饥己饥，人溺己溺”，我说这个人了不起，因为他对这个世界的认识不在周遭而已。猫的叫声跟婴儿是很像的，它很触及心灵，它挑动的都是人类最本能的反应。看到一只猫被烧死，我好难过，光想都不敢想象。那至于这幅画呢？八大山人？人名还是画名啊？烧掉怎么样？不是八个人吗？另外七个再画一幅嘛。他没感觉，不是因为他冷血，是他听不到遥远的哭声。今天这道题是一个对我们的考验，猫跟画都是想象概念，它考验的是你期待自己对这个世界的理解到什么层次。在那一刻，你期待你只能听得懂猫叫，看不懂八大山人，就去救猫；在那一刻，你期待我是看得懂这幅画的价值的，我是知道它并不只是叫我们珍惜生命而已。我看懂这一切，我就会去救它。不是因为我冷血，是因为随着你对世界的认知越高，你听到的哭声越遥远。',
          'Not because I am cold-blooded, but because the higher your understanding of the world, the more distant the crying you can hear. Our opponents tell us this cat is pitiful, fragile; it cries and wails. But I wonder whether anyone has noticed: in this question, the cat is not the weakest. The painting is the weakest. The painting cannot cry out. It cannot call for help. It cannot move. It cannot shout “help”. Our opponent realised the cat is pitiful and said, “What if you were the cat?” What if you were the painting? Today this question is not testing the cat, nor the painting. It is testing something on another level — exactly the words our opponent used earlier: he hopes to do his part for human love. He mentioned empathy and compassion. Let us talk about empathy and compassion. Everyone must understand: human empathy and compassion have a range. The size of that range is closely related to the height of your understanding of the world. We heard a friend who teaches Chinese in a primary school share this. He was teaching children the famous essay by Zhu Ziqing, “Back View”. It describes how the father is a fat man, and when he bends down to pick up an orange, the whole class burst out laughing: “Fat man picking oranges!” At first he was stunned, then he understood. These children are not cold-blooded; they are too young. Their understanding of the world is limited. They cannot grasp the sadness in that passage. So their range of empathy is very narrow — not because they are cold-blooded, but because they cannot hear a more distant cry. In the same way, our sympathy is related to our understanding of the world. When a relative dies, you grieve; whether a village next door lives or dies — what business is it of mine? You laugh, which shows exactly what? You cannot hear the distant cry. But a person who can feel “when others are hungry, I am hungry; when others drown, I drown” — that person is remarkable, because their understanding of the world is not limited to their surroundings. A cat’s cry sounds very much like a baby’s. It touches the heart; it triggers our most instinctive reactions. Seeing a cat burned alive — I feel terrible; I cannot even imagine it. But that painting? Badashanren? Is that a person’s name or a painting’s name? So what if it burns? Aren’t there eight people? The other seven can paint another one. He feels nothing — not because he is cold-blooded, but because he cannot hear the distant cry. Today this question is a test. The cat and the painting are both imaginative concepts. It tests what level you expect your understanding of the world to reach. In that moment, do you expect that you can only understand a cat’s cry, cannot understand Badashanren, and therefore save the cat? Or in that moment do you expect that you can understand the value of this painting, that you know it is not merely telling us to cherish life? If I understand all this, I will save it. Not because I am cold-blooded, but because the higher your understanding of the world, the more distant the crying you hear.',
        ),
        turn(
          'neg',
          '学长，遥远的哭声一定比近在咫尺的哭声更值得聆听吗？',
          'Senior, is a distant cry necessarily more worth listening to than a cry right next to you?',
        ),
        turn(
          'aff',
          '这个值不值得，本来就是你决定，你想要让自己成为什么样的人。',
          'Whether it is worth it is exactly what you decide: what kind of person do you want to become?',
        ),
        turn(
          'neg',
          '我想要我自己成为，对于眼前发生的苦难不要视而不见，并且用优越感去说服自己的人，不可以吗？',
          'I want to become someone who does not turn a blind eye to suffering right in front of her, and who does not use a sense of superiority to persuade others — is that not allowed?',
        ),
        turn(
          'aff',
          '当然可以。也有人希望自己成为只有亲人死掉才难过、隔壁死活关我屁事的人。你当然可以这么做。',
          'Of course it is allowed. There are also people who hope to become the kind who grieve only when their own family dies, and to whom whether the neighbours live or die is none of their business. You are certainly free to do that.',
        ),
        turn(
          'neg',
          '但是这只猫其实之前跟我没有任何关系，它对我来说就是一只陌生的猫，就像一个陌生的人。所以我不同意你认为，因为它离我距离更近，所以我对它的感情也已经很近。',
          'But this cat had nothing to do with me before. To me it is a strange cat, like a stranger. So I disagree that because it is closer to me in distance, my feeling for it is already closer.',
        ),
        turn(
          'aff',
          '因为八大山人对你而言太遥远。',
          'Because Badashanren is too distant for you.',
        ),
        turn(
          'neg',
          '不是这样的。就是问懵了我。我觉得是因为怕，或者就是那种紧张的情绪确实会锁住你的思维。八大山人里面有它的价值，但是这只猫身上也有它的价值。所以我不希望因为那个价值看起来好像更高级，就忽视了眼前在我面前正在发生的生命的流逝。我并不认为历史、文化这些所有美好的东西，可以给一个东西价值，或者超越一个最真实的生命存在。你如果真的认识八大山人的价值，你就不会说……',
          'That is not it. You simply stunned me. I think it was fear, or that nervous tension really does lock up your thinking. There is value in Badashanren, but there is also value in this cat. So I do not want, just because that value looks more elevated, to ignore the life that is slipping away right in front of me. I do not believe that history and culture — all these beautiful things — can give something value, or surpass the most real existence of a life. If you truly understood the value of Badashanren, you would not say…',
        ),
        turn(
          'aff',
          '我不认为这两个可以相提并论。',
          'I do not think the two can be mentioned in the same breath.',
        ),
        turn(
          'neg',
          '执中学长，那我请问你艺术的价值是什么？',
          'Senior Zhizhong, then let me ask you: what is the value of art?',
        ),
        turn(
          'aff',
          '我期待我是一个可以理解、而且回答你的人。',
          'I hope I am someone who can understand you — and answer you.',
        ),
        turn(
          'host',
          '好，时间到。',
          'All right, time is up.',
        ),
        turn(
          'neg',
          '轻松一点，搞这么沉重对不对，干什么。黄执中刚刚聊什么艺术的价值，我来回答你这个问题。艺术的价值，艺术最大的价值就是永远地活在人们的心中；而生命最大的价值是活着。对不对？漂亮，漂亮。什么叫艺术的价值？我觉得咱们聊艺术嘛，我觉得名画最好的归宿就是烧了。比蒙娜丽莎更美的就是正在燃烧的蒙娜丽莎；比神秘的微笑更神秘的就是烧没了的微笑。讨论艺术的价值，我的天呐。康永哥收藏了很多画，买很多艺术品投资，他给我讲过一个道理：艺术品的价值都是人们赋予的，就是谁的故事越多，谁就越值钱，哪幅名画的故事越多，哪幅名画就越有价值。还有什么比烧掉更好的故事？尤其还救了一只猫。你去问，说蒙娜丽莎烧了，为什么烧了？是为了救一只小猫啊。达芬奇听了都会流眼泪。所以我救猫，不光拯救了一条生命，我还成就了一件艺术品。这个是我的第一个论点。我的第二个论点呢，就是完全从自身出发。我是一个很自私的人。他们呢，想着文明，想着理性，没有，我就想我自己。很奇怪，好像只有我是这样的人。我不明白为什么大家都想着别人。我就是一个很自私的人。我就想我在大火中镇定地思考，我就想哎呀，我救画好还是救猫好？救画肯定是更好的。救蒙娜丽莎有什么好处？又不是我的，我救出来之后还不是要上交卢浮宫。法国人给我发一个法国锦旗对不对？给我一顿夸，有什么好处？没有好处。而且大家很快就会忘掉这件事。大家都用社交网络，没有人会记着一件事超过一周。李诞救火，救蒙娜丽莎的英雄，你刚刚还在刷这个热搜，下一条罗振宇深夜买醉，你的注意力就转移了。是不是？评论也很搞笑：“罗振宇就用贩卖焦虑的钱去买醉呀！”我说完这个，你们可能都不知道我们在辩论什么了。这个社会就是这样的，大家会忘得很快，所有人都会忘掉这件事。而我在无数个无人的深夜，都会梦到一只炭烤小猫。你们谁管我？我长此以往活在这样的精神压力下，轻则抑郁自杀，重则报复社会。你们谁管我？没有人管我。而我救猫，救猫的好处太多了，太多了。它每天我肯定会养着它的嘛，对不对？它每天，你们被猫踩过奶吗？我每天都被猫的踩奶唤醒，每一脚都踩在我的良心上。这个猫的每一脚都在提醒我：李诞，你是个好人。这还是猫吗？这是我养在我们家的道德之眼。我救了这只猫，我还怎么做坏事？每天它都在拷问着我，对不对？所以我救了这只猫，这个世界上不光多了一只猫，还多了一个好人。这是我的第二个论点。其实我的论点到这结束了，但是我来了奇葩说之后发现你们到最后有一个环节叫“上价值”。就是有一个像黄执中这样的人，会告诉你们：这道题我们辩的是救画还是救猫吗？不是。我们辩的是你能不能识别远方的哭声。远方的哭声当然也很可怜，我觉得我们每个人还是要从朴素的地方做起。我们先近处的哭声你都不管，你管得了远处的哭声吗？而且在奇葩说这个舞台，我看了很多大家打辩论，我有更深的这样的感受：大家都是很聪明的头脑，在这里舞弄一些很高级的概念，理念拯救人类，拯救奇葩星球。各位也都是奇葩说的观众，你们都还记得吗？我最终记得的只有黄执中和颜如晶关系不错，我最终记得的只有肖骁和他妈关系时好时坏。对不对？人最后记得的就是这个。你说这个没有价值吗？不是的。你说黄执中的论点对你们的人生有什么帮助？他那个论点就是他编的，他自己都不一定这么想。黄执中这个人还是很可爱的，是不是？最后记得的只有这个。远方的哭声和近处的哭声，我觉得还是可以辩一辩的。那这道题究竟真的在考什么？这也很像画中的画。我还真的面对过这个问题。我的一个记者朋友问过我，而李诞，我在采访生涯中有一个很大的困扰，就是我经常采访一个当事人，他把他的故事告诉了我，我觉得我报道出去会帮助更多的人，让更多的人意识到这个社会的一些阴暗。但是我报道之后，这个人的人生可能就完了。因为那些残害他的人也会看到，他就死定了。那你说这个报道我要不要发？我要不要为了更多人牺牲这一个人？我要不要为了人类的文明牺牲这一只小猫？我当时听完什么反应？我差点一脚踹在他脸上。不要这样想问题，朋友们，不要这样想问题。因为那不是远方的哭声，那是你想象中的哭声。你为了一个想象中的哭声，你就把一个活生生的人牺牲掉了。当然我知道黄执中是个好人，我那个朋友也是个好人。我有很多这样的知识分子朋友，他们知识多了之后，就觉得天将降大任于斯人，他也不苦其心志，也不劳其筋骨，他就天天想怎么牺牲别人。他每天都在想，我怎么牺牲这个去救那个，我怎么牺牲小的去救大的，我怎么牺牲这个近的去救那个远的。你们疯了吗？不要这样。历史已经告诉我们了，这个世界维系的靠的是我这样自私的人。我们这样自私地活着，但是我们不伤害别人，这个世界才能运转。而正是这些，为了一些所谓宏伟的事业，为了一些远大的目标，去不计后果地牺牲别人、牺牲别的小猫的人，频频地让我们这个世界陷入大火。谢谢。',
          'Relax. Why so heavy? What are you doing? Huang Zhizhong just talked about the value of art. Let me answer that. The value of art — the greatest value of art is to live forever in people’s hearts; and the greatest value of life is to be alive. Beautiful, beautiful. What is the value of art? Since we are talking about art, I think the best ending for a famous painting is to burn. More beautiful than the Mona Lisa is the Mona Lisa burning; more mysterious than her mysterious smile is a smile burned away. Discussing the value of art — my God. Brother Kangyong collects many paintings, buys a lot of art as investment. He told me a principle: the value of art is assigned by people. The more stories a work has, the more it is worth; the more stories a famous painting has, the more valuable it is. What better story is there than burning? Especially if a cat is saved as well. You ask: the Mona Lisa burned — why? To save a little cat. Da Vinci would weep to hear it. So by saving the cat, I do not only save a life; I complete a work of art. That is my first point. My second point comes entirely from myself. I am a very selfish person. They are thinking about civilisation, about reason — no, I think about myself. It is strange that I seem to be the only one like this. I do not understand why everyone is thinking about others. I am a very selfish person. I just imagine myself thinking calmly in the fire: should I save the painting or the cat? Saving the painting is surely better. What do I get from saving the Mona Lisa? It is not mine. After I carry it out, I still have to hand it over to the Louvre. The French give me a French flag, right? They praise me. What do I get? Nothing. And everyone forgets very quickly. Everyone uses social media; no one remembers anything for more than a week. “Li Dan saves the Mona Lisa” — you are still scrolling that trending topic, and the next item is “Luo Zhenyu gets drunk late at night”; your attention has already moved. The comments are hilarious too: “Luo Zhenyu used the money he made selling anxiety to get drunk!” That is how this society is. People forget very quickly. Everyone will forget this. But in countless empty late nights, I will dream of a charcoal-roasted kitten. Who among you cares about me? If I live under that mental pressure for long, at best I become depressed and kill myself; at worst I take revenge on society. Who among you cares? No one cares. But if I save the cat, the benefits are too many, too many. I will definitely keep it, right? Every day — have you ever been kneaded by a cat? I am woken every day by the cat’s kneading. Every step it presses is on my conscience. Every step reminds me: Li Dan, you are a good person. Is this still a cat? This is the eye of morality I keep in my home. If I save this cat, how can I still do bad things? Every day it interrogates me, right? So by saving this cat, the world gains not only a cat but a good person. But after I came to I Can I BB, I discovered that at the end you have a segment called “adding value”. A person like Huang Zhizhong will tell you: are we really debating saving the painting or the cat? No. We are debating whether you can recognise the cry from afar. The cry from afar is of course pitiful. But I think each of us should start from the simplest place. If you cannot even attend to the cry nearby, can you attend to the cry far away? And on this stage, having watched so many people debate, I have an even deeper feeling: everyone is a very clever mind, playing with very advanced concepts here — ideas saving humanity, saving Planet Qipa. All of you are also viewers of I Can I BB. Do you still remember? In the end, all I remember is that Huang Zhizhong and Yan Rujing get along well; all I remember is that Xiao Xiao and his mother are sometimes on good terms and sometimes not. Right? That is what people remember in the end. Is that worthless? No. You ask what Huang Zhizhong’s point does for your life. His point is something he made up; he may not even believe it himself. Huang Zhizhong is still very lovable, isn’t he? In the end, that is all you remember. The cry from afar and the cry nearby — I think they are still worth debating. So what is this question really testing? It is also like a painting within a painting. I have actually faced this question. A journalist friend once asked me — and Li Dan, in my interview career I have had a great trouble: I often interview a subject, and he tells me his story. I think if I report it, it will help more people, make more people aware of some darkness in society. But after I report it, this person’s life may be over, because the people who harmed him will also see it, and he is finished. So should I publish the report? Should I sacrifice this one person for more people? Should I sacrifice this one little cat for human civilisation? What was my reaction when I heard it? I almost kicked him in the face. Do not think this way, friends. Do not think this way. Because that is not the cry from afar; that is a cry in your imagination. For an imagined cry, you sacrifice a living person. Of course I know Huang Zhizhong is a good man; my friend is a good man too. I have many intellectual friends like this. Once they acquire knowledge, they feel heaven is about to place a great burden on them — except they do not suffer hardship or labour their bones and muscles; they just think every day about how to sacrifice others. He thinks every day: how do I sacrifice this one to save that one, how do I sacrifice the small to save the great, how do I sacrifice the near to save the far. Insane? Do not do this. History has already told us: the world is held together by selfish people like me. We live selfishly, but we do not harm others, and that is how the world can run. And it is precisely those who, for some so-called grand cause, for some distant goal, sacrifice others without consequence, sacrifice other little cats, who keep setting our world on fire. Thank you.',
        ),
        turn(
          'aff',
          '我不太会开玩笑，我说不出类似他那么才华横溢的段子。但是我特别想模仿蛋总，我也扮演一个自私的角色好了。救一幅名画还是救那只猫？请问在今天这个现场，谁能比我更能理解那只猫？大小是条性命，凭什么不能得救？好歹也是导师，凭什么我只有八票？猫要得救，我也要得救。是生命就有求生欲，这很正常，何况猫那么可爱。我们再看那幅画。我特别同意你刚才说的，烧了就烧了嘛，有什么了不得，活在我们的记忆中。可是请问，这是我们今天要讨论的话题吗？如果我们只是在价值排行榜上给一幅名画和一只猫排行，那他为什么不问你眼前有一堆火，你是把画丢进去还是把猫丢进去？他为什么要告诉你是奇葩星球的火灾？这是这道题真正的体验：火灾。你知道美国的消防队员的牺牲比例是多少吗？每八百个人要死掉一个。那是高薪水、严筛选、残酷的训练训练出来的美国消防员。我这样的小白，在火场里生还的机会应该远远低于他们。孙子兵法讲，未虑胜，先虑败；未虑生，先虑死。我这个时候面对的选择，难道是救画还是救猫吗？不，我们真正的选择是：我们有可能陪谁去死啊。这是这一刻真正的选择。蛋总这个事推演到这儿，就变得严重了。死后元知万事空，还有什么价值排序可言？死了呗。蒙娜丽莎都可以死，猫也可以死，我也可以死。死了之后没有价值。我死了是无所谓，但是那些还在乎我的人呢？我的妻子、我的女儿、我的父母、我的合作者。我此刻定格给他们的那个背影，对他们还有点价值。我这一刻可能不能选择自己的生和死，我也不能决定一幅画和一只猫谁能存留，但是我最后定格的这个背影，我还有那么一丢丢的选择权。请大家跟我一起去思考：我的老父老母风烛残年，突然接到噩耗，说儿子烧死了。请问我是因为救一幅名画而牺牲，还是因为救一只猫而被烧死？我当然知道这对他们没有区别。但是，各位，你们替我评判评判，我此刻的哪一个选择，稍稍能帮他们减轻一点哀愁？记住，你不是在当上帝去选择救人、救画还是救猫；你救的是你自己的那些挚爱亲人。你这个时候只有这点权利了，想什么猫和画？请问我的父母为什么会觉得救画好像能减低一点点伤痛？感觉到了吗？为什么？他们不是不喜欢猫，他们有我们人类最本能、最纯良的那一点点期待：就是生命要跟永恒一点的东西在一起。对于永恒这种东西的渴望，它是人类文明的本质。大家都在这样想。前不久我去以色列旅游，我们同行的梁宁老师问了我一个问题：这个推动人类文明的总是技术，可为什么留下来的总是艺术？原因很简单，就是因为艺术稍稍寄托了一点人这个物种关于永恒的期待。不是我们要救什么艺术品，我们要拯救的就是自己内心这么一点点永恒的期待。这是我们的选择。谢谢。',
          'I am not good at jokes. I cannot produce the kind of brilliant routines he does. But I really want to imitate Brother Dan; let me play a selfish role too. Save a famous painting or save that cat? Tell me, on this stage today, who understands that cat better than I do? A life is a life, no matter its size — why should it not be saved? I am at least a mentor; why do I only get eight votes? The cat deserves to be saved, and I deserve to be saved too. Every living thing wants to live; that is normal. Besides, the cat is so cute. Now look at the painting. I quite agree with what you said: if it burns, it burns; what is the big deal? It lives in our memory. But is that really the question we are discussing today? If we are only ranking a famous painting and a cat on a value leaderboard, why does he not ask you: there is a fire in front of you — do you throw the painting in or the cat in? Why does he tell you it is a fire on Planet Qipa? That is the real experience of this question: fire. Do you know the fatality rate of American firefighters? One in every eight hundred dies. Those are American firefighters trained with high pay, strict selection and brutal training. A novice like me would have a far lower chance of surviving a fire than they do. The Art of War says: before considering victory, consider defeat; before considering life, consider death. At that moment, is the choice in front of me really painting or cat? No. Our real choice is: who might we die with? That is the real choice in that moment. Once Brother Dan’s argument is pushed this far, it becomes serious. After death, all is empty; what value ranking is there left to speak of? Dead is dead. The Mona Lisa can die; the cat can die; I can die. After death there is no value. It does not matter if I die. But what about those who still care about me? My wife, my daughter, my parents, my collaborators. The last image of me I leave them — that still has some value to them. In that moment I may not be able to choose my own life or death, and I cannot decide whether a painting or a cat survives, but the last image I leave behind — I still have a tiny bit of choice over that. Please think with me. My elderly parents, in the twilight of their lives, suddenly receive the terrible news: their son burned to death. Tell me: did he die to save a famous painting, or did he die to save a cat? Of course I know that makes no difference to them. But all of you, judge for me: which choice of mine would slightly ease their grief? Remember, you are not God choosing whether to save a person, a painting or a cat. You are saving the people you love. That is the only power you have left in that moment. Why think about cat and painting? Why would my parents feel that saving the painting eases their pain a little? Do you feel it? Why? It is not that they dislike cats. They have the most instinctive, purest hope of our species: that life should be joined to something more eternal. This longing for eternity is the essence of human civilisation. Everyone thinks this way. Not long ago I travelled to Israel. A teacher travelling with us, Liang Ning, asked me: technology is always what drives human civilisation forward, so why is it always art that remains? The reason is simple: art entrusts a little of this species’ hope for eternity. It is not that we are saving a work of art; we are saving that little bit of hope for eternity inside ourselves. That is our choice. Thank you.',
        ),
      ],
    ),
    stage(
      'closing-neg',
      'closing',
      '反方结辩',
      'Negative closing',
      '反方导师结辩 薛兆丰 · 远的时候讲理性，近的时候讲恻隐',
      'Negative mentor closing, Xue Zhaofeng: reason at a distance, compassion up close',
      '10:00',
      [
        turn(
          'neg',
          '大家先看看你们坐在旁边的人，看一眼。然后我们设想这样一个场景：假如我是一个强盗，手里拿着一把刀，走到你的身边，我说我给你个选择：我要用这把刀切断你一根手指，或者切断你身边那个人一根手指，你选择哪个？我想大多数人会指指身边的人说：切他吧。对不对？那是因为你还不够爱他。但是我问你，你在生命当中有没有至少有一个人、两个人，你会说：切我吧。有没有这样的人？有。你的孩子，你最亲的亲人。这就是经济学看人性的角度。两百多年前，经济学之父亚当·斯密曾经对人性说过三句话。第一，他说人是自私的。一个人如果不自私，连自己都不爱，自暴自弃的话，那么我们社会上其他人不会看得起他的。但是亚当·斯密紧接着说第二句话：他说人也是有同情心的。他会把别人的快乐当作自己快乐的一部分，把别人的痛苦感受为自己痛苦的一部分。他是天生有这种能力的，这叫共情的能力，这也是我们所有爱心的基础。他说的第三句话：我们这种爱的基础，这种共情的能力，会随着人与人之间的距离的拉远而迅速下降，迅速减少。当人与人之间的距离——我说的是心理的距离——够远的时候，我们讲的是理性，讲的是效率，讲的是算计。但是当人与人之间的距离，我说的是心理的距离，足够近的时候，我们讲的是同情、共鸣和恻隐之心。泰坦尼克号是个悲剧。好多人认为它是个意外，但它其实不完全是个意外。因为历史的数据表明，乘客的存活率跟他们所在的舱位紧密关联。舱位越好，安全系数越高，存活率越高。人的制度、时间的制度是这么设计的：当我们撇去具体的人的时候，没有人的背景、性别、年龄、收入的时候，我们是可以这样去设计的。但是因为足够远。但是如果近的话呢？如果船马上要沉了，甲板上出现一个富翁和一个贫穷的小孩，你会怎么做？没有人这个时候说，我们算一算他们的身价吧，我们算一算他们的价值吧，我们来一次周全的拍卖吧。如果只能救一个人，一定会救那个弱小的生命。因为这个是我们爱、我们的共情能力发挥作用的空间。回到我们今天的辩题：艺术馆里面发生了火灾，名画和小猫就在我们眼前，很近。我们自己怎么做这个选择？两个结局。第一，救那幅画。不论你的理由是什么，永恒或者艺术价值，所有的后人在参观这幅名画的时候，他们永远会记得那个场面：弱小的生命被活活地烧死。这个场面藏在每一个人的心里，挥之不去。另外一个结局，我们选择救那只小猫。名画烧掉了，不管背后的意义是什么。然后那只小猫呢？当然它也度过它平凡的一生，最后也死去了。所有的后人在参观这幅名画的复制品的时候，他们不仅能够欣赏这幅名画的艺术价值，他还能够欣赏这幅名画的人文价值，因为这幅名画为一个弱小的生命让了路。我想说的是一个简单的逻辑：这是我们这个世界上所有规则、所有的安排、制度的安排，它背后的一个重要的标准，这就是远和近。远的时候，足够远的时候，我们讲理性、讲算计；近的时候，我们讲同情、讲恻隐。只有这样，我们这个世界才会变得更美好。所以美术馆发生火灾，在这个具体的场景里面，我一定会毫不犹豫地救小猫。谢谢大家。',
          'First, look at the person sitting next to you. Now imagine this: I am a robber with a knife. I walk up to you and say, I give you a choice — I will cut off one of your fingers with this knife, or one of the fingers of the person beside you. Which do you choose? Most people will point at the person beside them and say, “Cut him.” Right? That is because you do not love him enough. But let me ask you: is there at least one person, maybe two, for whom you would say, “Cut me”? Is there? Yes. Your child, your closest family. This is how economics looks at human nature. More than two hundred years ago, the father of economics, Adam Smith, said three things about human nature. First, man is selfish. If a person is not selfish at all, does not even love himself, gives himself up, then others in society will not respect him. But Adam Smith immediately said a second thing: man also has sympathy. He treats another’s happiness as part of his own happiness, and another’s pain as part of his own pain. He is born with this capacity. It is called empathy, and it is the foundation of all our love. His third sentence: the foundation of this love, this capacity for empathy, declines rapidly as the distance between people grows. When the distance between people — I mean psychological distance — is great enough, we talk about reason, efficiency, calculation. But when the distance between people — psychological distance — is close enough, we talk about sympathy, resonance and compassion. The Titanic was a tragedy. Many people think it was an accident, but it was not entirely an accident. Historical data shows that passengers’ survival rates were closely tied to their cabin class. The better the cabin, the higher the safety factor, the higher the survival rate. That is how human institutions, how the institutions of the time, were designed. When we abstract away from concrete people — no background, no gender, no age, no income — we can design things that way. But that is because the distance is great enough. What if it is close? If the ship is about to sink and a rich man and a poor child appear on deck, what do you do? No one says, let us calculate their net worth, let us calculate their value, let us hold a thorough auction. If only one can be saved, you will certainly save the weak life. Because that is the space where our love and empathy operate. Back to today’s question: a fire breaks out in an art museum. The famous painting and the kitten are right in front of us, very close. How do we choose? Two endings. First, save the painting. Whatever your reason — eternity or artistic value — all future generations, when they look at this painting, will always remember that scene: a weak life burned alive. That scene is hidden in everyone’s heart and will not go away. The other ending: we choose to save the kitten. The painting burns, whatever its meaning. And the kitten? Of course it lives an ordinary life and eventually dies too. All future generations, when they look at a reproduction of the painting, will not only appreciate its artistic value; they will also appreciate its human value, because the painting made way for a weak life. What I want to say is a simple logic. This is the important standard behind all the rules, all the arrangements, all the institutions of our world: far and near. When far enough, we talk about reason and calculation; when close, we talk about sympathy and compassion. Only in this way can our world become better. So when a fire breaks out in a museum, in this concrete situation, I will save the kitten without hesitation. Thank you.',
        ),
      ],
    ),
    stage(
      'closing-aff',
      'closing',
      '正方结辩',
      'Affirmative closing',
      '正方导师结辩 蔡康永 · 博物馆是人类文明的诺亚方舟',
      'Affirmative mentor closing, Cai Kangyong: the museum is the Noah’s Ark of civilisation',
      '12:00',
      [
        turn(
          'aff',
          '我一开始先请问杨超越几个问题。有一个男生说他非常爱你，想要跟你在一起。他提出的条件是：每一顿饭你都不能够决定你自己要吃什么，由他来决定，而且他每天都喂你吃同样的东西。你觉得这是你要的爱吗？不是。他说他爱你，可是他要求你的头发不能照你自己的意思剪，由他来决定你的头发时长时短，剃掉哪里、留下哪里。这是你要的爱吗？不是。我相信你的答案跟在场所有正常的人一样，你不会要这样的爱。有一个女人说爱你，她爱你的方法是，你爱她的第一天，她就把你送去给阉了。你要这样的爱吗？这不是我要来问的问题。刚才这个问题的过程，大家都觉得理所当然，有什么好问的？是理所当然，有什么好问的？我在问什么？我在问的本质就是：那不是爱啊。你觉得它的毛要剃哪里，你觉得它每一顿吃什么，它跟你在一起的第一天你就把它给阉了，这不是爱。这是我们对宠物的爱。这就是我们以为我们对宠物付出的爱，它长的真实面貌，长成这么残忍的样子。这就是我们很尴尬：我们自以为我们爱，可是那个爱是我们人类有特定立场的爱，不是什么普遍的爱。我跟各位介绍一个古希腊哲学家，他叫做普罗泰戈拉。很遗憾他作品流传下来的非常少，可是他很奇妙地有一句话千古流传，一直引起共鸣，到现在还不断有人引用。这句话是：人是万物的尺度。讲起来很神气，但跟白话讲就是人是衡量一切的标准。我说你存在你就在，我说你不存在就不存在。这句话听起来很傲慢。可是傲慢吗？其实它很渺小。因为人只能用自己的尺度去衡量万物，人做不到成为救世主。艺术为什么伟大？因为人知道自己的生命如此脆弱、如此渺小，所以我们要呼唤一种不朽的可能。博物馆是什么？博物馆就是人类文明的诺亚方舟。你有资格走进一家博物馆，而选择救猫，你懂不懂你走进的是什么地方啊！我们希望记得我们人类曾经达到的高度，而不是我们现在这么堕落的样子。我们把那些最好的东西放进去，希望它们能穿过灾难，穿过时间。假设有一天，世界真的灭亡了，外星文明来到地球，他们看到那些不朽的艺术品，会知道：曾经有一群人，在这个星球上美好过。这就是艺术的力量。谢谢。',
          'Let me begin by asking Yang Chaoyue a few questions. A man says he loves you very much and wants to be with you. His condition is that at every meal you cannot decide what to eat; he decides, and he feeds you the same thing every day. Is that the love you want? No. He says he loves you, but he requires that you cannot cut your hair as you wish; he decides whether your hair is long or short, what is shaved and what is kept. Is that the love you want? No. I believe your answer is the same as every normal person here: you would not want that love. A woman says she loves you. The way she loves you is that on the first day you love her, she has you neutered. Do you want that love? That is not what I came to ask. In the process of that question, everyone felt it was obvious — what is there to ask? It is obvious; what is there to ask? What am I asking? What I am asking is: that is not love. You decide where its fur should be shaved, you decide what it eats at every meal, and on the first day it is with you, you have it neutered. That is not love. That is our love for pets. That is the true face of the love we think we give our pets — it looks this cruel. This is our embarrassment: we think we love, but that love is a love with a specifically human standpoint, not a universal love. Let me introduce a Greek philosopher, Protagoras. Unfortunately very little of his work survives, but he has one sentence that has travelled through the ages, always resonant, still quoted today: “Man is the measure of all things.” It sounds magical, but in plain speech it means man is the standard by which everything is measured. I say you exist, and you exist; I say you do not exist, and you do not. That sounds arrogant. But is it arrogant? It is actually very small. Because man can only measure all things by his own measure; man cannot become the saviour. Why is art great? Because man knows his life is so fragile, so small, that he calls out for the possibility of immortality. What is a museum? A museum is the Noah’s Ark of human civilisation. You are entitled to walk into a museum and choose to save the cat — do you even understand what place you have walked into? We want to remember the heights humanity once reached, not how degraded we are now. We put the best things inside, hoping they will pass through disaster, pass through time. Suppose one day the world really ends and an alien civilisation comes to Earth. They see those immortal works of art and know: there once were people who were beautiful on this planet. That is the power of art. Thank you.',
        ),
        turn(
          'neg',
          '教授，你去逛动物园，动物园着火了，你救哪个动物？',
          'Professor, you visit a zoo. The zoo is on fire. Which animal do you save?',
        ),
        turn(
          'aff',
          '救离我最近的动物。',
          'The animal closest to me.',
        ),
        turn(
          'neg',
          '如果是蟑螂呢？',
          'What if it is a cockroach?',
        ),
        turn(
          'aff',
          '动物园里不展览蟑螂。',
          'Zoos do not exhibit cockroaches.',
        ),
        turn(
          'neg',
          '教授，博物馆里也不展览猫。',
          'Professor, museums do not exhibit cats either.',
        ),
        turn(
          'host',
          '本轮投票结束：李诞个人赢黄执中 41 票；全场最终正方救画获胜。',
          'The vote for this round is closed: Li Dan beats Huang Zhizhong by 41 votes; on the final count, the affirmative side, saving the painting, wins.',
        ),
      ],
    ),
  ],
};
