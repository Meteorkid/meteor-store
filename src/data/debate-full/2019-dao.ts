import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/** 2019 新国辩决赛：道可道 / 道不可道。东吴大学 vs 马来亚大学。 */
export const daoFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '林圣伟 等', en: 'Lin Shengwei et al.' },
  duration: '52:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 东吴大学 · 道可道',
    en: 'Affirmative · Soochow University · the Dao can be expressed',
  },
  negative: {
    zh: '反方 · 马来亚大学 · 道不可道',
    en: 'Negative · University of Malaya · the Dao cannot be expressed',
  },
  summary:
    '这场决赛把《道德经》开篇六个字拆成三个战场：什么是“道”、什么算“可”、以及“道”是否只指语言。正方把道从帝王垄断的终极真理拉回可传递的实践，主张绘画、音乐、开车、教学都是道；反方坚持道是世界的终极秩序，语言只能处理公共认知，无法抵达没有共同指称的“全”。自由辩论围绕“上士闻道”“开车”“小和尚吐痰”展开，最后落在知识人究竟该沉默还是该冒险表达。',
  summaryEn:
    'This final turns six words from the opening of the Daodejing into three battlegrounds: what “Dao” is, what counts as “can be expressed,” and whether Dao is only language. The affirmative pulls Dao down from a ruler’s monopoly on ultimate truth into transmissible practice — painting, music, driving and teaching are all Dao. The negative insists that Dao is the ultimate order of the world, while language can only handle public, shared cognition and cannot reach a “whole” with no common referent. Free debate moves through “the superior person hears the Dao and practices it,” the driving example and the young monk spitting on a Buddha.',
  sourceNote: {
    zh: '按 2019 新国辩决赛公开视频、赛事记录与林圣伟结辩原话整理。正方立论、质询与自由辩论按现场交锋复原；反方论证参照马来亚大学公开立论与评委复盘。删去口头重复与抢话，不替双方补造数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording, tournament record and Lin Shengwei’s original closing in the 2019 New Guobian final. The affirmative opening, cross-examination and free debate are reconstructed from the live exchanges; the negative case follows the University of Malaya’s public opening and judges’ post-match analysis. Verbal repetition and crosstalk are removed, and no data is invented for either side. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  tags: ['辩论', '新国辩', '林圣伟', '2019', '老子', '完整全场'],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张：道可道。先处理定义。对方把“道”锁死为宇宙终极真理，然后说语言只能描述现象，所以道不可道。可这不是老子的全部意思。老子说“道可道，非常道”，紧接着讲的是“名可名，非常名”。他警惕的是把某一种被权力固定下来的说法当成永恒，不是禁止一切传达。道在日常里就是路径：开车有开车的道，教书有教书的道，画画有画画的颜色与笔触之道。你当然不能把整条路塞进对方脑子里，但你可以告诉他方向、路况、哪里转弯。不能完全传递，不等于不能传递。',
      'Thank you, Chair. We affirm: the Dao can be expressed. First, definition. The other side locks “Dao” into the ultimate truth of the universe, then says language can only describe appearances, therefore Dao cannot be expressed. But that is not all Laozi means. “The Dao that can be spoken is not the eternal Dao” is followed immediately by “the name that can be named is not the eternal name.” What he warns against is mistaking one version of the truth, fixed by power, for the eternal. He is not banning all transmission. In ordinary life, Dao is a path: there is a way to drive, a way to teach, a way to paint with colour and brush. You cannot stuff the whole road into another person’s head, but you can tell them the direction, the traffic, where to turn. Incomplete transmission is not no transmission.',
    ],
    negOpening: [
      '谢谢主席。我方主张：道不可道。对方把道拆成开车、教书、画画，听起来很亲切，但那已经不是辩题里的“道”。辩题问的是那个作为世界终极根据的道。语言是什么？语言是公共约定的符号系统，它要求一个词在说话者和听者之间有稳定的共同指称。可“道”没有这样的共同指称。你说“道是规律”，他说“道是自然”，第三个人说“道是不可说”。你们三个人都用了同一个字，却从来没有指向同一个对象。语言能处理的是已被公共认知切分过的世界；道恰恰是切分之前的整全。你可以用比喻靠近它，但比喻不是它。',
      'Thank you, Chair. We affirm: the Dao cannot be expressed. The other side breaks Dao into driving, teaching and painting. That sounds warm and practical, but it is no longer the “Dao” in this motion. The motion asks about the ultimate ground of the world. What is language? A system of public conventions; it requires a stable shared referent between speaker and listener. “Dao” has no such referent. You say Dao is law, he says Dao is nature, a third says Dao is the ineffable. All three use the same character, but they never point to the same object. Language can handle a world already carved up by public cognition; Dao is precisely the whole before the carving. You may approach it with metaphor, but the metaphor is not it.',
    ],
    affCross: [
      turn('aff', '对方说语言必须有共同指称。可“爱”也没有唯一指称，为什么我们可以谈爱？是不是只要一个词能在使用中被不断校正，它就已经“可道”了？', 'You say language needs a shared referent. But “love” has no single referent either. Why can we talk about love? If a word can be corrected through use, is it not already expressible?'),
      turn('neg', '爱可以被谈，是因为每个人都能指向自己的经验；道的问题恰恰是没有人能指向一个共同对象。你们谈的始终是各自的道，不是那个整全。', 'Love can be discussed because each person can point to their own experience. The problem with Dao is that no one can point to a common object. You are always talking about your Dao, not the whole.'),
      turn('aff', '那我只要求“有任一解”，不要求“唯一解”。我告诉你前面左转，你可能理解成左前方，但你至少知道不是右转。这个传递发生了没有？发生了。对方不能因为不能百分百，就说零。', 'Then I ask only for “some correct understanding,” not “the unique understanding.” I tell you to turn left ahead; you may hear “front-left,” but you at least know it is not right. Did transmission occur? Yes. You cannot go from “not one hundred percent” to “zero.”'),
      turn('neg', '你传递的是路线，不是道。路线可以被画成地图，道不行。你举开车，恰恰证明日常技艺可道；可辩题问的是那个让万物如此运行的道。', 'You transmitted a route, not Dao. A route can be drawn as a map; Dao cannot. Your driving example proves that everyday technique can be expressed. The motion asks about the Dao that makes things run as they do.'),
    ],
    negCross: [
      turn('neg', '对方说道包含日常规则。那请问，杀人也有“杀人的道”，诈骗也有“诈骗的道”，这些也算道吗？如果什么都算，道这个字还剩下什么？', 'You say Dao includes everyday rules. Then there is a way to kill, a way to defraud. Do those count as Dao too? If everything counts, what is left of the word?'),
      turn('aff', '道有大小，不等于没有边界。杀人的方法可以叫术，不叫道，因为它只解决“怎么做”，不回答“为什么活”。我们说的道，是让人和理解世界得以成立的那套秩序。日常规则是它的入口，不是它的全部。', 'That there are greater and lesser Dao does not mean there is no boundary. A method of killing may be a technique, not a Dao, because it answers only “how” and never “why live.” The Dao we mean is the order that makes human life and understanding possible. Everyday rules are its entrance, not its whole.'),
      turn('neg', '可你刚刚用“为什么活”来划界，这已经是价值判断，不是道本身。你是在用一套你认可的价值筛选什么算道。那别人用另一套价值筛选，你怎么办？', 'But you just used “why live” to draw the boundary. That is already a value judgment, not Dao itself. You are using a set of values you endorse to decide what counts as Dao. What if someone uses another set?'),
      turn('aff', '所以我方从来没有说“所有说法都同样对”。道可道，意味着我们可以在公共讨论里争论哪一套更接近、更有解释力、更能让人活得像人。如果道不可道，我们连这场争论都不该开始。', 'That is why we never said all accounts are equally right. That Dao can be expressed means we can argue publicly over which account is closer, more explanatory, more capable of letting people live as persons. If Dao cannot be expressed, we should not even begin this argument.'),
    ],
    free: [
      turn('neg', '老子说“知者不言，言者不知”。如果道可道，老子为什么自己写完五千言就走？', 'Laozi says, “Those who know do not speak; those who speak do not know.” If Dao can be expressed, why did he write five thousand characters and then leave?'),
      turn('aff', '因为他还是写了五千言。他如果真认为不可道，连这五千言都不该留下。他写，是因为他知道不写更糟：不写，道就真的只剩帝王和祭司手里的秘密。', 'Because he still wrote five thousand characters. If he truly believed it could not be expressed, he should have left nothing. He wrote because he knew silence was worse: without writing, Dao would remain a secret in the hands of rulers and priests.'),
      turn('neg', '写，不代表写全。地图不是领土。他写五千言，是给你一个路标，不是把道交给你。', 'Writing does not mean writing the whole. A map is not the territory. His five thousand characters are a signpost, not a delivery of Dao.'),
      turn('aff', '对，地图不是领土。可地图仍然可读、可教、可修正。对方把“不能完全”偷换成“不能”。如果只有完全传递才算可道，那世界上没有任何东西可道，连对方现在说的话也不可道。', 'Right, the map is not the territory. But a map is still readable, teachable and correctable. You have smuggled “not completely” in for “not at all.” If only complete transmission counts, nothing in the world can be expressed — including what you are saying now.'),
      turn('neg', '那你要不要承认，有些东西只能体会，不能转述？比如你站在山顶看到的那片云。', 'Will you at least admit that some things can only be felt, not retold? The cloud you see from a mountain top, for example.'),
      turn('aff', '我承认体会不可替代。可“你需要自己体会”不等于“我无法告诉你那是什么”。我告诉你山上有云、云是冷的、风很大，你上山时就会看见不同的东西。传递不是替代，是给你一双更能看见的眼睛。', 'I admit that experience cannot be replaced. But “you must experience it yourself” does not mean “I cannot tell you what it is.” I tell you there are clouds on the mountain, that they are cold, that the wind is strong; when you climb, you will see something different. Transmission does not replace experience; it gives you eyes that can see more.'),
      turn('neg', '可当你说“道是规律”，你已经把它变成了一个可以被检验的对象。真正的道，恰恰在你开口的那一刻退开了。', 'But when you say “Dao is law,” you have already turned it into an object that can be tested. The true Dao withdraws at the very moment you open your mouth.'),
      turn('aff', '它退开，不代表它没有留下痕迹。我们讨论道，不是拿尺子量它，而是在一次次说错、被纠正、再说的过程里靠近它。可道不是一次说全，是愿意继续说。', 'Its withdrawal does not mean it leaves no trace. We discuss Dao not to measure it with a ruler, but to approach it through saying, being corrected, and saying again. “Can be expressed” is not “expressed once and for all”; it is the willingness to keep speaking.'),
    ],
    negClosing: [
      '谢谢。我方最后不想再争“道”这个字，只想谈一种态度。对方说，如果不道，知识就会变成帝王和祭司的秘密。可我们担心的恰恰相反：当每个人都急着把道说出来，最先被牺牲的，是那些还没有被语言准备好的人。历史上多少暴力，是以“我已经掌握了历史规律”的名义进行的？多少伤害，是以“我这是为你好”的名义进行的？道不可道，不是让我们闭嘴，而是让我们在开口之前保留一点敬畏：你手里的话，可能不是全部。承认不可道，才会不断修正；承认不可道，才不会把某一种说法变成唯一真理。对方最后讲小和尚吐痰，说哪里没有佛。可我要问：如果你连自己不是佛都不知道，你凭什么往佛脸上吐痰？谢谢。',
      'Thank you. I will not fight over the character “Dao” any more. I want to talk about an attitude. The other side says silence turns knowledge into a secret of rulers and priests. Our worry is the opposite: when everyone rushes to speak the Dao, the first casualties are those whom language is not yet ready to hold. How much violence in history has been carried out in the name of “I have grasped the law of history”? How much harm has been done in the name of “I am doing this for your own good”? That Dao cannot be expressed does not tell us to shut up; it asks us to keep a little awe before we speak: what you hold may not be the whole. Admitting that it cannot be expressed is what keeps us correcting ourselves; admitting it is what prevents one account from becoming the only truth. The other side ends with the young monk spitting on the Buddha and saying, “Where is there no Buddha?” But I ask: if you do not even know that you are not the Buddha, what gives you the right to spit on the Buddha’s face? Thank you.',
    ],
    affClosing: [
      '谢谢。对方最后说，承认不可道，才会保持敬畏。我方同意要敬畏，但敬畏不等于沉默。第一，对方对“道”太苛刻了。他的意思是，我们要完全依赖他才叫道。可他自己举的开车例子，我明明不能完全依赖车，还要上车、下车、开门、发动引擎。他根本没有证明，在他的标准里，什么事情是可以的。第二，如果定义不成立，反方的论证就不成立。他说所有实践都需要体会；我告诉你怎么开，你仍然要自己上手，但你不能说开车不可教。第三，老子为什么说不要道？他其实是跟帝王说的。如果每一个掌握知识的人都说“我们不要说了”，每一个掌握知识的人都不愿意分享，我们就没有表达学院，没有思维课。知识是什么？知识就是我们迎风撒出一把沙，每一个前行的人都沾到一点。我们每个人都掌握着一些道，可以透过这些去跟别人交流。有一个故事：老和尚往菩萨口中吐了一口痰，小和尚说，师父，你可以不要吐在菩萨上吗？老和尚说，小和尚，这世间哪里没有佛呢？如果你懂了，那就是道可道。谢谢。',
      'Thank you. The other side says that admitting inexpressibility keeps us in awe. We agree about awe, but awe is not silence. First, you are far too demanding about “Dao.” You say only total dependence counts. But take your own driving example: I cannot depend on the car completely; I still have to get in, get out, open the door, start the engine. You have never proved what, by your standard, could ever count. Second, if the definition does not hold, your argument does not hold. You say all practice requires personal experience. I can tell you how to drive, and you still must take the wheel; that does not make driving unteachable. Third, why did Laozi say not to speak? He was speaking to rulers. If every person who holds knowledge says, “We will not speak,” if no one who holds knowledge is willing to share, there is no school of expression, no course in thought. What is knowledge? It is a handful of sand thrown into the wind: every passer-by catches a little. Each of us holds some part of the Dao and can use it to communicate. There is a story: an old monk spits into the mouth of a Buddha statue. The young monk says, “Master, could you not spit on the Buddha?” The old monk replies, “Young monk, where in this world is there no Buddha?” If you understood that, then the Dao can be expressed. Thank you.',
    ],
  }),
};
