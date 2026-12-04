import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第二季：该不该向父母出柜。蔡康永持“不要轻易出柜”。 */
export const comingOutFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '蔡康永 等', en: 'Cai Kangyong et al.' },
  duration: '57:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 该向父母出柜',
    en: 'Affirmative · come out to your parents',
  },
  negative: {
    zh: '反方 · 不要轻易出柜',
    en: 'Negative · do not come out lightly',
  },
  summary:
    '正方说出柜是停止撒谎：你不是向父母“坦白一个错误”，而是让他们认识真实的你；长期隐瞒会把亲密关系变成表演。蔡康永则说，他唯一能建议的是“不要轻易出柜”，因为他自己走过这条路，知道代价；出柜不是一次勇敢，是漫长的、没有回头路的日常。父母接不接受，不取决于你有多勇敢，取决于他们有没有准备。',
  summaryEn:
    'The affirmative says coming out ends a lie: you are not confessing a fault but letting your parents meet the real you; long concealment turns intimacy into performance. Cai Kangyong says the only advice he can give is “do not come out lightly,” because he has walked that road and knows the cost; coming out is not one act of courage but a long daily life with no way back. Whether parents accept it depends not on how brave you are, but on whether they are prepared.',
  sourceNote: {
    zh: '按《奇葩说》第二季公开视频与节目记录整理。蔡康永“不要轻易出柜”“我们不是妖怪”等段落保留原话骨架与情绪；正方“停止撒谎”“让父母认识真实的你”按现场发言复原。这是一个涉及真实人群的题目，整理时保留双方对代价与尊严的讨论，不把任何一方写成笑话。综艺节目没有新国辩式赛制，这里按完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 2. Cai Kangyong’s “do not come out lightly” and “we are not monsters” keep their original outline and emotion; the affirmative’s “stop lying” and “let your parents meet the real you” are reconstructed from the live speeches. This topic concerns real people; the compilation preserves both sides’ discussion of cost and dignity and does not turn either side into a joke. A variety show has no New Guobian-style format; this follows the complete segment flow and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '蔡康永', '2015', '身份', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方主张：该向父母出柜。先说，出柜不是把一种“错误”告诉父母，是停止撒谎。你每次被问“有没有对象”，每次过年被安排相亲，每次在电话里说“我很好”，你都在演一个他们以为的你。演得越久，你越不敢回家。出柜当然有风险，可不出柜的风险是：你和父母之间，永远隔着一个他们不认识的人。',
      'Thank you. We affirm: come out to your parents. First, coming out is not telling them about a “fault”; it is stopping a lie. Every time you are asked “do you have a partner,” every New Year blind date, every phone call saying “I am fine,” you perform a version of you they think is real. The longer you perform, the less you dare go home. Coming out has risks, but the risk of not coming out is that between you and your parents there is always someone they do not know.',
    ],
    negOpening: [
      '谢谢。我方主张：不要轻易出柜。请注意“轻易”两个字。我方不反对出柜，我方反对把出柜讲成一次勇敢的、一劳永逸的行动。出柜不是一次，是每一次：每一次新同事问起，每一次父母介绍给亲戚，每一次在医院填表。你以为你说完就自由了，其实你只是开始了一条没有回头路的日常。',
      'Thank you. We affirm: do not come out lightly. Note the word “lightly.” We do not oppose coming out; we oppose describing it as one brave, once-and-for-all act. Coming out is not once; it is every time: every new colleague, every relative your parents introduce, every hospital form. You think you will be free after saying it; in fact you begin a daily life with no way back.',
    ],
    affCross: [
      turn('aff', '对方说，出柜是没有回头路的日常。可隐瞒也是日常，而且是更累的日常。你要记住每一句谎，防每一个亲戚，这就不累吗？', 'You say coming out is a daily life with no way back. But concealment is also daily, and more exhausting. You must remember every lie, guard against every relative; is that not tiring?'),
      turn('neg', '累，但安全。对一个经济不独立、还在读书的孩子，出柜可能意味着被赶出家门、被断学费。你让他“勇敢”，谁承担后果？', 'Tiring, but safe. For a student who is not financially independent, coming out may mean being thrown out, having tuition cut. You tell him to be “brave”; who bears the consequences?'),
      turn('aff', '所以我方不是让所有人明天就出柜。我方说的是“该”，是一种方向：在你有能力保护自己的时候，你应该停止撒谎。', 'So we are not telling everyone to come out tomorrow. We say “should,” a direction: when you can protect yourself, you should stop lying.'),
      turn('neg', '可“有能力”的标准谁来定？很多人以为自己有能力，出柜后才发现，父母的反应用的是他们最脆弱的地方。', 'Who sets the standard of “can”? Many think they can, and after coming out discover their parents strike at their most vulnerable point.'),
    ],
    negCross: [
      turn('neg', '对方说，出柜是让父母认识真实的你。可父母想认识的，是一个“正常”的你。你出柜，不是介绍自己，是打碎他们的世界。你有没有想过，他们也需要时间？', 'You say coming out lets parents meet the real you. But what they want to meet is a “normal” you. Your coming out is not an introduction; it shatters their world. Have you considered that they need time?'),
      turn('aff', '我想过。所以我方说出柜不是一次性通知，是一个过程。你可以先让他们看到你过得好，再慢慢说。但你不能永远不说。', 'I have. So we say coming out is not a one-time notice but a process. You can let them see you are doing well, then say it slowly. But you cannot never say it.'),
      turn('neg', '可“慢慢说”也可能是一辈子。有些人就是不能说。你不能因为他们没说，就判他们不勇敢、不诚实。', 'But “slowly” can be a lifetime. Some people simply cannot say it. You cannot judge them cowardly or dishonest because they do not.'),
      turn('aff', '我没有判他们。我说的是“该”，是理想状态。现实里做不到，不代表这个方向是错的。', 'I do not judge them. I say “should,” an ideal. Not being able to do it in reality does not make the direction wrong.'),
      turn('neg', '可你的“理想状态”，对很多人是一把刀。他们已经够难了，还要被说“你不该撒谎”。', 'But your “ideal” is a knife for many. They are already struggling, and you tell them “you should not lie.”'),
    ],
    free: [
      turn('aff', '对方一直说代价。可代价不全是出柜带来的，是歧视带来的。我们不能因为歧视存在，就要求被歧视的人永远躲起来。', 'You keep talking about cost. But the cost is not caused by coming out; it is caused by discrimination. We cannot demand that the discriminated hide forever because discrimination exists.'),
      turn('neg', '我同意。可改变歧视，需要社会一起努力，不是让一个孩子用自己的人生去撞墙。', 'I agree. But changing discrimination needs society’s effort, not one child smashing his life against the wall.'),
      turn('aff', '可如果没有人撞墙，墙永远不会倒。每一个出柜的人，都在让下一个孩子少一点害怕。', 'But if no one hits the wall, it never falls. Every person who comes out makes the next child a little less afraid.'),
      turn('neg', '这句话很动人，但也很残忍。你为什么要求一个孩子去当那面墙的第一块砖？', 'That is moving and cruel. Why demand that a child be the first brick against the wall?'),
      turn('aff', '我没有要求。我是在说，那些愿意站出来的人，值得被看见。你可以不出柜，但你不要说出柜是错的。', 'I do not demand. I say those willing to stand up deserve to be seen. You may not come out, but do not say coming out is wrong.'),
      turn('neg', '我没有说出柜是错的。我说的是“不要轻易”。这两个字，是给那些还没有准备好的人，留一条活路。', 'I do not say coming out is wrong. I say “not lightly.” These two words leave a way to live for those not ready.'),
      turn('aff', '可“不要轻易”很容易变成“不要”。父母会说，社会会说，最后连你自己都会说：再等等吧。等到什么时候？', 'But “not lightly” easily becomes “do not.” Parents say it, society says it, and finally you say it: wait a little longer. Until when?'),
      turn('neg', '等到你能养活自己，等到你有可以依靠的朋友，等到你知道最坏的结果也能承受。这个“等到”，不是永远，是负责。', 'Until you can support yourself, until you have friends to rely on, until you know you can bear the worst. This “until” is not forever; it is responsibility.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，我今天站在这里，不是以一个有资格教别人勇敢的人的身份。我走过这条路，我知道它有多难。我唯一能建议的是：不要轻易。不是不要，是不要轻易。因为出柜不是一次演讲，是你之后每一天的生活。你要先让自己站稳，再去面对那些你爱的人。你可以晚一点，但你不要因为晚，就看不起自己。我们不是妖怪。我们只是需要时间，让他们也看见，我们不是妖怪。谢谢。',
      'Thank you. I stand here not as someone qualified to teach courage. I have walked this road; I know how hard it is. The only advice I can give is: not lightly. Not “do not,” but “not lightly.” Because coming out is not a speech; it is every day after. Stand firm first, then face those you love. You can be late, but do not despise yourself for being late. We are not monsters. We only need time, so that they too can see we are not monsters. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，不要轻易。我方同意，不要轻易。可“不要轻易”不等于“不要”。我方今天想说的是：如果你已经准备好了，如果你已经能养活自己、有朋友、能承受最坏的结果，那你可以走出那扇门。你不必一辈子演一个他们以为的你。出柜不是向父母宣战，是邀请他们认识一个更完整的你。他们可能拒绝，可能愤怒，可能需要很多年。但你至少给了他们一个机会，也给了自己一个机会。谢谢。',
      'Thank you. You say “not lightly.” We agree, not lightly. But “not lightly” does not mean “do not.” What we say today is: if you are ready, if you can support yourself, have friends, and can bear the worst, then you may walk through that door. You need not spend your life performing a version they think is you. Coming out is not a declaration of war on your parents; it is an invitation to meet a more complete you. They may refuse, be angry, need years. But you give them a chance, and you give yourself one. Thank you.',
    ],
  }),
};
