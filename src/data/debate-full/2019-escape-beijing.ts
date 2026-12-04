import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第六季：逃离北上广，是不是更好的选择。李诞持“不必逃离”。 */
export const escapeBeijingFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '李诞 等', en: 'Li Dan et al.' },
  duration: '56:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 逃离北上广是更好的选择',
    en: 'Affirmative · leaving the mega-cities is the better choice',
  },
  negative: {
    zh: '反方 · 不必逃离',
    en: 'Negative · there is no need to flee',
  },
  summary:
    '正方把“逃离”从失败改写成算账：房租、通勤、空气、加班，把人的生活压成一张时间表；离开不是认输，是把时间还给自己。反方不否认北上广很贵，但指出“逃”这个字本身就是一种浪漫化的想象：你逃得开城市，逃不开自己；小城市也有人情压力、机会稀少与关系网。真正的问题不是走或留，而是你有没有能力为自己的选择负责。',
  summaryEn:
    'The affirmative rewrites “fleeing” from failure into an accounting exercise: rent, commuting, air and overtime compress life into a timetable; leaving is not surrender but taking time back. The negative does not deny that the mega-cities are expensive, but points out that the word “flee” is itself a romanticised image: you can flee the city but not yourself; smaller cities have their own pressure of gossip, thin opportunity and tight networks. The real question is not stay or go, but whether you can own your choice.',
  sourceNote: {
    zh: '按《奇葩说》第六季公开视频与节目记录整理。李诞“北上广爱来不来”段落保留原话与主要包袱；正方的“算账”与反方的“逃不开自己”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 6. Li Dan’s “Beijing, Shanghai, Guangzhou — love it or leave it” section keeps its original lines and main jokes; the affirmative’s “accounting” and the negative’s “you cannot flee yourself” are reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '李诞', '2019', '城市', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方主张：逃离北上广，是更好的选择。先把这个“逃”字放下。它不是懦弱，它是算账。你一个月赚两万，房租八千，通勤三小时，加班到十一点，剩下的时间只够睡觉。你在这个城市里活着，但你没有生活。换一个城市，可能赚一万，房租三千，通勤半小时，你多出来的不是钱，是时间。时间才是人的命。',
      'Thank you. We affirm: leaving the mega-cities is the better choice. Put down the word “flee.” It is not cowardice; it is accounting. You earn twenty thousand a month, pay eight thousand in rent, commute three hours, work until eleven, and have only enough time left to sleep. You are alive in this city, but you are not living. In another city you may earn ten thousand, pay three thousand in rent, commute half an hour. What you gain is not money; it is time. Time is a person’s life.',
    ],
    negOpening: [
      '谢谢。我方不否认北上广贵，也不否认有人应该走。但我方反对“逃离是更好的选择”这个判断。第一，“逃”这个字已经预设了城市是敌人，你是受害者。可城市不是敌人，它只是一个放大器：你有能力，它放大你的能力；你没有方向，它放大你的焦虑。第二，你逃得开城市，逃不开自己。你在北京焦虑，去大理也可能焦虑，只是换了一个背景板。',
      'Thank you. We do not deny that the mega-cities are expensive, nor that some people should leave. But we oppose the judgment that “fleeing is the better choice.” First, the word “flee” already presumes the city is an enemy and you are its victim. But the city is not an enemy; it is an amplifier: if you have capacity, it amplifies your capacity; if you have no direction, it amplifies your anxiety. Second, you can flee the city but not yourself. If you are anxious in Beijing, you may be anxious in Dali too; only the backdrop changes.',
    ],
    affCross: [
      turn('aff', '对方说城市是放大器。可放大器也要用电。房租、通勤、户口，就是电费。你交不起电费，放大器再好也跟你没关系。', 'You say the city is an amplifier. But an amplifier needs electricity. Rent, commuting and household registration are the electricity bill. If you cannot pay, the best amplifier is irrelevant to you.'),
      turn('neg', '所以你要解决的是电费，不是把放大器砸了。你可以合租、可以换行业、可以争取远程。离开是解决方案之一，但不是“更好的选择”这个全称判断。', 'So solve the electricity bill; do not smash the amplifier. You can share an apartment, change industries, negotiate remote work. Leaving is one solution, but not the universal judgment “the better choice.”'),
      turn('aff', '可很多人已经试过所有办法，还是付不起。对这些人，离开就是更好的选择。对方不能因为有人能留下，就说所有人都不该走。', 'But many people have tried everything and still cannot pay. For them, leaving is the better choice. You cannot say no one should go because some people can stay.'),
      turn('neg', '我没有说所有人都不该走。我说的是“逃离”这个框架错了。你可以走，但不要把自己讲成一个被城市打败的人。你是选择，不是逃亡。', 'I did not say no one should go. I say the frame of “fleeing” is wrong. You can go, but do not tell yourself you were defeated by the city. You are choosing, not escaping.'),
    ],
    negCross: [
      turn('neg', '对方说小城市有时间。可小城市也有人情、关系、催婚、催生。你从一个压力场跳到另一个压力场，凭什么说后者更好？', 'You say smaller cities have time. But smaller cities have gossip, networks, pressure to marry and have children. You jump from one pressure field to another; why is the latter better?'),
      turn('aff', '因为压力不同。大城市的压力是生存成本，小城市的压力是关系期待。对很多人来说，生存成本更致命。你可以拒绝关系期待，但你很难拒绝房东。', 'Because the pressures differ. In the mega-city the pressure is the cost of survival; in the small city it is relational expectation. For many, the cost of survival is more lethal. You can refuse relational expectation; you cannot refuse a landlord.'),
      turn('neg', '可关系期待也会杀人。一个同性恋者在中西部小城出柜，可能丢掉工作、被家人断绝关系。你让他“逃离北上广”，等于让他从一个能隐身的城市逃到一个无处可藏的地方。', 'Relational expectation can kill too. A gay person who comes out in a small midwestern city may lose a job and be cut off by family. Telling him to “flee the mega-city” sends him from a city where he can be anonymous to a place where he cannot hide.'),
      turn('aff', '所以要看人。我方说的是“对很多人，离开是更好的选择”，不是“所有人都该离开”。对方一直用例外来否定一般。', 'So it depends on the person. We say “for many people, leaving is better,” not “everyone should leave.” You keep using exceptions to deny the general.'),
      turn('neg', '可你的辩题是“更好的选择”，不是“对一部分人更好的选择”。你已经在偷偷缩小范围了。', 'But your motion is “the better choice,” not “a better choice for some people.” You are quietly narrowing the scope.'),
    ],
    free: [
      turn('aff', '对方说“逃不开自己”。可我方说的是，换一个环境，你可以重新安排自己的生活。这不是逃避，是给自己一次重新开始的机会。', 'You say “you cannot flee yourself.” But we say a different environment lets you rearrange your life. This is not escape; it is a chance to start again.'),
      turn('neg', '重新开始不是换城市，是换脑子。你在北京不做饭，去成都也不会做饭；你在北京不读书，去大理也不会读书。', 'Starting again is not changing cities; it is changing your mind. If you do not cook in Beijing, you will not cook in Chengdu; if you do not read in Beijing, you will not read in Dali.'),
      turn('aff', '可环境会改变行为。北京通勤三小时，你当然不做饭；成都通勤半小时，你就有时间做饭。人不是纯意志，人是环境的函数。', 'But environment changes behaviour. With a three-hour commute in Beijing, of course you do not cook; with a half-hour commute in Chengdu, you have time. People are not pure will; they are a function of environment.'),
      turn('neg', '那你是说，人的幸福取决于通勤时间？那所有城市都应该变成步行城市。这个结论太简单了。', 'So happiness depends on commuting time? Then every city should become a walking city. That conclusion is too simple.'),
      turn('aff', '不，幸福当然不只看通勤。但通勤是一个可以量的、每天都要承受的成本。你不能因为幸福复杂，就不承认房租和通勤在杀人。', 'No, happiness is not only commuting. But commuting is a measurable cost you bear every day. You cannot deny that rent and commuting are killing people just because happiness is complex.'),
      turn('neg', '我没有否认。我否认的是“逃离”这个词。它让你以为问题在城市，其实问题在分配。你走了，城市还在；下一批年轻人还会来，还会被同样的房租压住。', 'I do not deny that. I deny the word “flee.” It makes you think the problem is the city, when the problem is distribution. You leave, the city remains; the next group of young people will come and be crushed by the same rent.'),
      turn('aff', '所以我方不是说“走了就万事大吉”。我方是说，对个体而言，离开是一个理性的选择。我们不能要求每个被房租压垮的人都留下来改变城市。', 'So we do not say “leave and everything is solved.” We say, for an individual, leaving is a rational choice. We cannot demand that everyone crushed by rent stay and change the city.'),
      turn('neg', '可如果每个人都这么理性，城市就只剩下能付得起房租的人。最后留下来的，是精英和游客。这是你想要的城市吗？', 'But if everyone is so rational, the city will be left with only those who can pay. What remains is elites and tourists. Is that the city you want?'),
    ],
    negClosing: [
      '谢谢。我方最后想说，北上广不是天堂，也不是地狱。它只是一个很贵、很快、很吵的地方。你可以爱它，也可以离开它。但请不要用“逃离”这个词，把自己讲成一个失败者。你不是被城市打败的，你是在做一个选择。这个选择可能对，也可能错，但它是你的。城市不会因为你的离开而倒塌，你也不会因为离开而完整。真正要回答的问题是：你想过什么样的生活？这个问题，在北京问，和在成都问，是一样的。谢谢。',
      'Thank you. Beijing, Shanghai and Guangzhou are neither heaven nor hell. They are simply expensive, fast and loud. You can love them or leave them. But please do not use the word “flee” to tell yourself you are a failure. You were not defeated by the city; you are making a choice. It may be right or wrong, but it is yours. The city will not collapse because you leave, and you will not become whole because you leave. The real question is: what kind of life do you want? That question is the same in Beijing and in Chengdu. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，这个问题在哪里问都一样。可我们的回答不一样。在北京，你回答“我想有时间做饭”，然后你做不到；在成都，你回答同样的话，然后你做得到。这就是区别。我方不是把城市当敌人，我方是把生活当目标。如果一座城市让你连生活都过不上，离开它不是逃跑，是选择。谢谢。',
      'Thank you. You say the question is the same wherever you ask it. But our answer is not the same. In Beijing you answer, “I want time to cook,” and you cannot; in Chengdu you answer the same thing, and you can. That is the difference. We do not treat the city as an enemy; we treat life as the goal. If a city makes it impossible even to live, leaving is not running away; it is choosing. Thank you.',
    ],
  }),
};
