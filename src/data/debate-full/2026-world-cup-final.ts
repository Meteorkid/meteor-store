import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { worldCupFinal2026 } from '@/data/debate-transcripts/2026-world-cup-final';
import { stage, turn } from './helpers';

/**
 * 2026 华语辩论世界杯总决赛：中国人民大学 vs 澳门大学。
 *
 * 这是目前唯一一篇按官方全场视频逐段转写、重新校正的“完整全场”。
 * 原 6 段报道节选保留在 `2026-world-cup-final.ts` 作为引用底稿；
 * 本文件在它之上补七段赛制，不重复定义 slug。
 */
export const worldCupFinalFull: DebateTranscript = {
  ...worldCupFinal2026,
  format: 'full',
  excerpt: false,
  side: {
    zh: '完整全场 · 正反双方',
    en: 'Full debate · both sides',
  },
  speaker: {
    zh: '中国人民大学 vs 澳门大学',
    en: 'Renmin University of China vs University of Macau',
  },
  team: {
    zh: '中国人民大学 vs 澳门大学',
    en: 'Renmin University of China vs University of Macau',
  },
  duration: '50:00',
  affirmative: {
    zh: '正方 · 中国人民大学 · 人生需要证明自己',
    en: 'Affirmative · Renmin University of China · life requires proving yourself',
  },
  negative: {
    zh: '反方 · 澳门大学 · 人生不需要证明自己',
    en: 'Negative · University of Macau · life does not require proving yourself',
  },
  formatLabel: {
    zh: '2026 华语辩论世界杯 · 4v4 完整全场',
    en: '2026 Chinese Debate World Cup · full 4v4 debate',
  },
  sourceNote: {
    zh: '据 2026 华语辩论世界杯总决赛官方全场视频（Bilibili BV18bK26hEwf；页面标注 56:01，实际下载 110:07，辩论本体约 50:00）离线转写整理。已校正人名、术语和明显识别错误，删去主持串场、战术暂停解说与评委环节；保留正反双方立论、质询、二辩小结、四辩对辩、三辩盘问、中场小结、自由辩论、结辩的论证顺序。口语重复和互相打断的碎片有压缩，不是出版级逐字稿；引用请以原视频为准。',
    en: 'Transcribed and edited from the official full video (Bilibili BV18bK26hEwf; page label 56:01, downloaded 110:07, about 50:00 of debate). Names and obvious recognition errors were corrected; host talk, timeout commentary and judges’ remarks were removed. The order of openings, cross-examination, summaries, duel, probing, midpoint, free debate and closings is preserved. Repetition and overlaps are compressed; not a publishing-grade verbatim record. Check the original video for quotation.',
  },
  summary:
    '2026 华语辩论世界杯总决赛，中国人民大学 5:0 战胜澳门大学。正方把“证明自己”定义为用行动为自我认知提供证据，反方则把它视为一种向外部标准交代的心态，主张热爱本身足以支撑人生。',
  summaryEn:
    'Renmin University of China defeated the University of Macau 5–0 in the 2026 Chinese Debate World Cup final. The affirmative defined proving yourself as offering evidence for self-knowledge through action; the negative treated it as a mindset of reporting to external standards and argued that love itself is enough to sustain a life.',
  stages: [
    stage(
      'opening-aff',
      'opening',
      '立论',
      'Openings',
      '正反方一辩立论',
      'Affirmative and negative first speakers: constructives',
      '6:00',
      [
        turn(
          'aff',
          '谢谢主席，各位好。证明自己，是指通过实际行动或结果，向自己或他人展示自己的价值、立场或能力。人生需要证明自己，不意味着每时每刻都要证明，也不意味着要证明给所有人看。它意味着：当我们对自己有所判断、对人生有所选择、对社会有所主张时，应当愿意用行动去检验它、承担它、实现它。\n第一，人生需要证明自己，才能真正认识自己、确定方向。人不是一出生就知道自己是谁、适合什么、能走多远。我们对自己的认识，往往只是猜测：我可能擅长表达，我也许适合科研，我希望成为一个勇敢的人。但未经行动检验的判断，只是一种想象。认知失调理论告诉我们，人必须在具体的行动和结果中验证自身，才能获得真正稳定的自我认知。只有真正站上讲台，才知道自己是否善于表达；只有在困难面前做出选择，才知道自己是否拥有所相信的勇气。所以，证明自己不是给人生增加一道外部的考题，而是为自我认知提供证据。你说自己重视某种价值，就要看你付出代价时是否坚持；你说自己能完成目标，就要看能否把愿望转化为行动。这正与王阳明的知行合一相契合：人必须在知与行的互动中完成自我确认。取消证明的环节，所谓的自我认知不过是悬浮的自我想象。\n第二，人生需要证明自己，才能把个人理想凝聚成推动共同体发展的现实力量。马克思指出，人的本质是一切社会关系的总和。当我们通过证明自己获得某种认知和方向之后，要推动社会共同体发展，还需要向其他人证明自己，凝聚社会共识，用行动展示方案的可行性，用结果回应质疑与观望。近代中国千年未有之大变局中，许多仁人志士对如何救中国都有自己的理论。但想要救中国，就不能只在书斋里苦思冥想，而要走进田间地头、深入工厂矿洞，向广大民众证明自己的道路选择与理想信念，最终唤醒民众、凝聚力量，推动中国从沉沦走向新生。如果他们只是躲进小楼，号召自我感受，拒绝向他人证明，等着别人自己领悟，那么再美好的蓝图也只能沦为无人响应的独白。\n所以，证明自己不是脱离群众的空想，恰恰是进入共同体、赢得公众信任的方式。与其在虚无主义中走向自由的眩晕，不如主动检视自己、证明自我。谢谢。',
          'Thank you, Chair. Good evening. To prove yourself is to show, through concrete action or result, your value, stance or ability to yourself or to others. A life that requires proving yourself does not mean proving yourself every minute, nor proving yourself to everyone. It means that when you make a judgment about yourself, a choice about your life, or a claim about society, you should be willing to test it, bear it and realise it through action.\nFirst, only by proving yourself can you truly know yourself and set a direction. No one is born knowing who they are, what they are suited for, or how far they can go. Our self-knowledge is often guesswork: I may be good at speaking, perhaps suited to research, I hope to become a brave person. But a judgment untested by action is only imagination. Cognitive dissonance theory tells us that people must verify themselves in concrete actions and results before they can gain stable self-knowledge. Only when you truly stand on a podium do you know whether you are good at speaking; only when you choose in the face of difficulty do you know whether you have the courage you believe you have. So proving yourself is not an external exam added to life; it is evidence for self-knowledge. If you say you value something, we look at whether you hold to it when it costs you; if you say you can achieve a goal, we look at whether you can turn the wish into action. This is exactly Wang Yangming’s unity of knowing and acting: self-confirmation is completed in the interaction between knowing and acting. Remove the step of proof, and so-called self-knowledge is only suspended self-imagination.\nSecond, only by proving yourself can a personal ideal become a real force that moves the community forward. Marx said that the essence of man is the sum of all social relations. After we gain a certain understanding and direction by proving ourselves, we still need to prove ourselves to others, build social consensus, show the feasibility of our plan through action, and answer doubts and waiting with results. In modern China’s unprecedented transformation, many patriots had their own theories about how to save the country. But to save China, they could not merely brood in a study; they had to go into the fields, into factories and mines, and prove their chosen path and ideals to the people. Only then could they awaken the people, gather strength, and move China from decline to rebirth. If they had hidden in a small room, called on their own feelings, refused to prove anything to others, and waited for others to understand by themselves, the most beautiful blueprint would have become a monologue no one answered.\nSo proving yourself is not empty talk detached from the people; it is precisely how one enters the community and wins public trust. Rather than walk into the dizziness of freedom inside nihilism, we should actively examine and prove ourselves. Thank you.',
        ),
        turn(
          'neg',
          '谢谢主席，大家好。再次讨论这道辩题，我方想和对方辩友诚恳地从更有社会意义和人生指导价值的视角进行探讨。如果论证人生需要证明自己，我们每个人最起码需要一张身份证进行日常生活；同时，任何智力正常的人决策中都难免有推理的思维回路。在纯逻辑层面，对方同学就已经赢了。但我方不想用“人无欲无求、离群索居也死不了”来论证，这样的破题思路并非这道辩题所想讨论的应有之意，更愧对于今日决赛的舞台。\n我方认为，所谓证明自己，是一种主观心态，而非客观结果。人生是否需要证明自己，是在探讨种种选择背后究竟是什么样的心态在驱动我们过更好的人生：是为了向某个标准报告和交代，以换取认可、获得好评；还是这一生究竟有没有遵循热爱、活出自我。我方认为不需要证明自己，论证如下。\n第一，人常常无法真正证明自己。我要证明自己是一个勇敢的人，什么叫勇敢？敢蹦极，但害怕课堂发言，勇敢吗？临危不惧、勇斗歹徒，但不敢和喜欢的人表白，不勇敢吗？再看怎么证明自己是一个优秀的辩手：有人在乎逻辑严密，有人欣赏口才出众，有人喜欢临场稳定。选哪一个？如何量化权重？看战绩吗？哪一个赛事含金量更高？哪一个评审阵容更加权威？以上问题如果都没有一个统一固定的答案，连证明的标准都没有办法确定，又如何证明呢？更何况乔纳森·海特早就揭示过，我们日常大多数的社交劝服并非基于理性，而是基于情感、直觉和道德基础。所以，执于证明自己，最终如竹篮打水，虚耗心力。\n第二，执于证明自己，容易造成动作的异化与扭曲，往往与初心背道而驰。为了证明自己能比别人考更高的分数，就没有办法享受破解难题本身带来的畅快与愉悦；为了证明自己值得被爱，就错过了真心投入的沉浸与纯粹。诺贝尔奖得主阿瑟·肖洛也曾指出，最成功的科学家往往不是最有天赋的，而是那些被好奇心驱使、渴望找到答案的人。爱因斯坦也将科学研究的内在动机形容为“看到与探索的乐趣”。乔布斯做 iPhone，也从来不是要向谁证明自己能做好手机；在自传中，他坦诚忠实于自己内心的审美与直觉，反而能走出一条前所未有的道路。\n第三，不需要证明自己的人生，更能够跳脱出世俗的成功范式，活出独一无二的自我。拥有名校光环的高材生，也可以无视外界的不解与偏见，沉浸于自己的热爱：北大毕业的鸟鸟、计算机博士张骏、哲学系的于祥宇，都在脱口秀的舞台上大放异彩；00 后入殓师汤木檀泽，靠风趣幽默的墓地工作日常深受欢迎，在驱除大众对殡葬行业的偏见中找到了自己生活的意义与快乐。还有很多未必常见的生活方式或小众群体，比如大理新移民、数字游民、青旅背包客，在多元包容的今天，都能找到属于自己的舒适区。\n综上，我方认为人生不需要证明自己。谢谢。',
          'Thank you, Chair. Hello everyone. Discussing this motion again, we want to engage our opponents honestly from a perspective with more social significance and more guidance for life. If you argue that life requires proving yourself, then at the very least each of us needs an ID card for daily life; and any person of normal intelligence inevitably uses inferential loops in decision-making. On pure logic, our opponents have already won. But we do not want to argue from “a person can survive without desires and away from society.” That way of breaking the motion is not what this question is meant to discuss, and it would be unworthy of a final stage.\nWe hold that so-called proving yourself is a subjective mindset, not an objective result. Whether life requires proving yourself asks what kind of mindset drives our choices toward a better life: is it reporting to some standard and accounting to it in exchange for recognition and praise, or is it whether this life has followed love and lived out the self? We argue that life does not require proving yourself, as follows.\nFirst, people often cannot truly prove themselves. I want to prove I am brave. What counts as brave? Bungee jumping, but being afraid to speak in class — is that brave? Standing unflinching before a criminal, but not daring to confess to someone you like — is that not brave? Or consider proving you are an excellent debater: some care about rigorous logic, some admire eloquence, some prefer calmness under pressure. Which one do you choose? How do you weight them? Do you look at your record? Which tournament is more prestigious? Which judging panel is more authoritative? If none of these questions has a unified, fixed answer, then even the standard of proof cannot be determined. How, then, can you prove it? Jonathan Haidt has long shown that most everyday social persuasion is not based on reason but on emotion, intuition and moral foundations. So clinging to proving yourself is like drawing water with a bamboo basket: it drains your strength.\nSecond, clinging to proving yourself easily distorts your actions and twists them away from your original intention. To prove you can score higher than others, you lose the joy of solving a difficult problem for its own sake; to prove you are worthy of love, you miss the immersion and purity of genuine commitment. Nobel laureate Arthur Schawlow once said that the most successful scientists are often not the most gifted, but those driven by curiosity and the desire to find answers. Einstein described the inner motive of scientific research as “the joy of seeing and exploring.” Steve Jobs did not make the iPhone to prove to anyone that he could make a good phone; in his own account, fidelity to his inner aesthetic and intuition led him down a road no one had walked before.\nThird, a life that does not need to prove itself can escape the secular paradigm of success and live a unique self. A top student with a prestigious-school halo can ignore outside incomprehension and prejudice and immerse himself in what he loves: Niao Niao, a Peking University graduate; Zhang Jun, a computer science PhD; Yu Xiangyu from philosophy — all shone on the stand-up stage. Tang Mutanze, a post-00s female undertaker, became popular through humorous accounts of funeral work and found meaning and joy in dispelling prejudice against the funeral industry. There are also less common ways of living and small communities — Dali newcomers, digital nomads, backpackers in youth hostels — who can find their own comfort zone in today’s plural and tolerant world.\nIn sum, we hold that life does not require proving yourself. Thank you.',
        ),
      ],
    ),
    stage(
      'cross-one',
      'cross',
      '质询一',
      'Cross I',
      '反二质询正一 · 正二质询反一',
      'Negative second speaker questions the affirmative first; affirmative second questions the negative first',
      '6:00',
      [
        turn(
          'neg',
          '同学你好。你的“证明”有对错吗？我想证明我是一个好辩手，最后没有证明成功，在您方看来也是证明吗？如果成功也是证明、失败也是证明，您方的证明跟实践有什么区别？一个医生很想证明自己，他是不是该拼了命？比如一个患者有另一个更经验丰富的医生可以救好他，为了证明自己，是不是说我必须自己治，不转给那个老医生？我想证明自己是医术最厉害的人，要不要转移那个病人？',
          'Hello. Does your “proof” have a standard of right and wrong? I want to prove I am a good debater, but in the end I fail to prove it — in your view, is that still proof? If success is proof and failure is also proof, how is your proof different from practice? A doctor desperately wants to prove himself. Should he risk everything? Suppose a patient could be saved by a more experienced doctor. To prove himself, must he insist on operating himself and not transfer the patient? If I want to prove I am the most skilled doctor, should I transfer that patient?',
        ),
        turn(
          'aff',
          '证明当然要看结果，所以我们认为要用一个外部结果去验证我到底有没有成功。没有证明成功，可以继续努力；如果发现自己根本不适合打辩论，那也是一种证明。人生是一道又一道循序渐进的证明题，先从最简单的做起，这是每个人学数学时就养成的本能。',
          'Of course proof looks at results; that is why we say an external result verifies whether I have succeeded. If I fail, I can keep trying; if I discover I am simply not suited to debate, that too is a kind of proof. Life is a series of progressive proof problems: start with the simplest, as everyone learns to do when studying mathematics.',
        ),
        turn(
          'neg',
          '所以您方说，我做所有事情、所有实践都要看结果跟现实的差距，这就叫证明？那我质询打得还行、陈词一团糟，我是不是一个好辩手？您方说我是“质询很好的辩手”，再退到“质询很好的攻辩手”。公辩手不是辩手吗？您方的标准一退再退，证明了什么？',
          'So you say that in everything I do, every practice, I must compare the result with reality — that is proof? Then if my cross-examination is decent but my speeches are a mess, am I a good debater? You say I am “a debater good at cross-examination,” then retreat to “a debater good at attacking.” Is an attacking debater not a debater? Your standard retreats again and again — what has it proved?',
        ),
        turn(
          'aff',
          '我的标准没有一退再退。我想证明的是一个完整的生命体，可所有人做证明题就是一道一道做，从一加一做到高等数学。所以您方的证明要么没有意义，要么永无止境，这不是正常人会做的选择。',
          'My standard has not retreated. What I want to prove is a whole living person, but everyone does proof problems one by one, from one plus one to advanced mathematics. So your proof is either meaningless or endless; that is not a choice a normal person would make.',
        ),
        turn(
          'aff',
          '同学你好，你认为人生需要证明自己是一个不好的人生态度，对吧？所以你觉得人应该过一种不需要证明自己的人生？那如果你认为很多时候我们会被要求证明自己，而你执着于过一种不需要被证明的人生，执着的坏处你要不要同样承担？你说要破除心中的执念，可为什么执念只有我会有，而你不会有？你也不能够被“我不要过一种需要证明自己的人生”的执念所控制。',
          'Hello. You think the belief that life requires proving yourself is a bad attitude toward life, right? So you think people should live a life that does not need proof? But if we are often asked to prove ourselves, and you cling to a life that needs no proof, do you not also bear the cost of clinging? You say you want to break the obsession in the heart. But why is obsession only mine and never yours? You too can be controlled by the obsession “I must not live a life that needs proof.”',
        ),
        turn(
          'neg',
          '我方讲的是要破除自己心中的执念，而不是被执念控制。可你也不能被“我不要过一种需要证明的人生”的执念控制。这个部分好像不是独属于我方。',
          'We are talking about breaking the obsession in one’s own heart, not being controlled by it. But you cannot be controlled by the obsession “I must not live a life that needs proof” either. This problem does not seem to belong only to our side.',
        ),
        turn(
          'aff',
          '那我再问你：汤木檀泽发视频的初衷，是想清除一些对殡葬行业的偏见，她是不是需要通过观众反馈来检验自己有没有完成这个目标？如果一个人要检查自己有没有满足初心，这不就是一个典型的三段论证明过程吗？我的初心是大前提，我做了什么、有没有符合这个初心，最后得出我有没有满足初心的结论。',
          'Let me ask again: Tang Mutanze made videos to dispel prejudice against the funeral industry. Does she not need audience feedback to check whether she has achieved that goal? If a person checks whether he has fulfilled his original intention, is that not a classic syllogism of proof? My original intention is the major premise; what I did and whether it matched that intention is the minor premise; the conclusion is whether I fulfilled it.',
        ),
        turn(
          'neg',
          '不，这不是证明，这是推理。因为大前提、小前提有可能出错，您方根本没有证明您方的大前提、小前提是对的。',
          'No, that is not proof; it is inference. The major and minor premises may be wrong. You have not proved that your premises are true.',
        ),
        turn(
          'aff',
          '推理就是证明的一种方式。如果人生需要推理，是不是就说明人生需要证明自己？数学用推理来证明，我方承认；可问题在于，你大学、小学是怎么一步步学上来的？',
          'Inference is a form of proof. If life requires inference, does that not mean life requires proving yourself? We agree that mathematics uses inference to prove; but how did you get through primary school and university, step by step?',
        ),
      ],
    ),
    stage(
      'summary-duel',
      'cross',
      '小结与对辩',
      'Summaries and duel',
      '二辩小结 · 四辩对辩',
      'Second-speaker summaries; fourth-speaker one-on-one',
      '10:00',
      [
        turn(
          'neg',
          '对方第一个误区，是把热爱和证明一致的时候拿来做文章；可两边一致时，两边都不能完成论述。我们要做的，是当热爱和证明发生矛盾时，以哪一种心态面对当下的问题，能够把人生走得更好、更幸福，这才是双方在态度上的差别。\n对方今天的第一个点叫“认识你自己”，他用了哪些词？反思、思考、实践——不论做对做错，先去做一做，然后再想一想。这本质上无非是我去做了一件事，然后我再想了想。我方觉得这不是证明，这是实践。每个人生活在这个世界上都要去做，我方更加推荐你因为热爱去实践，而不是因为想证明自己的执念。\n第二点，证明这个东西通常不太可行。通过那一轮“什么是好辩手”的质询，我们会发现，对于一个好辩手的认识，大家有各种不同的多元评价标准：你认为质询好可以，他认为陈词好可以，他认为情感语境上的渲染才可以。所以你要证明自己是个好辩手，你要用哪个标准？不知道。第二，当你有了具体标准之后，你能够穷尽吗？我想要质询好，可是什么样是质询好？我就当一个质询好的辩手行不行？我就当一个质询好的攻辩手行不行？当你的证明论域一步一步被缩限的时候，你又证明了什么？证明到最后，OK，我是一个普通人。这样的证明有什么意义？\n最后，何者对自己的发展和社会的合作更有益处？医生那个例子已经讲得很清楚：一位重症患者，医院里有一位更加德高望重的老医生能够更好地做好这个手术，这个时候我方的态度是，不要为了证明自己而把那个病人留在自己手里。',
          'The first mistake is to build a case on cases where love and proof agree. When they agree, neither side can complete the argument. What we must compare is the moment when love and proof conflict: which mindset lets a person face the problem and live a better, happier life? That is the real difference in attitude.\nThe first point is “know yourself.” What words did they use? Reflection, thinking, practice — no matter right or wrong, first go do it, then think about it. In essence, that is just doing something and then thinking about it. We say that is not proof; it is practice. Everyone in the world has to act. We recommend acting because of love, not because of an obsession with proving yourself.\nSecond, proof is often impracticable. From the cross-examination about “what makes a good debater,” we saw that people have many different standards: you may value cross-examination, another values speeches, another values emotional resonance. So which standard do you use to prove you are a good debater? You do not know. And once you have a standard, can you exhaust it? I want to be good at cross-examination — but what counts as good? Is it enough to be a debater good at cross-examination? Or a debater good at attacking? As the domain of your proof is narrowed step by step, what have you proved? In the end: “OK, I am an ordinary person.” What is the point of that proof?\nFinally, which attitude is better for one’s development and for social cooperation? The doctor example is clear. A critically ill patient could be better operated on by a more senior, more respected doctor. Our attitude is: do not keep the patient in your own hands just to prove yourself.',
        ),
        turn(
          'aff',
          '你把病人留在手术室里，你医师资格证被吊销了，你拿什么证明你自己？对方讨论的一些场景非常奇怪，他认为证明自己就是要当天下第一。那我确实觉得没有必要所有人都想当天下第一，这个我还坦然承认。但我们觉得这跟证明自己完全不冲突，也完全不是一回事。\n对方觉得热爱这件事情是更好的，可问题在于，你的持方并不是说“我们今天是更需要热爱”，而是“人生是更需要热爱，还是人生更需要证明自己”。你完全没有论证到人生是不需要证明自己的。你说实践出真知，是每个人都会做的事情；可首先，实践出真知本来就是一种证明的过程；第二，实践出真知并不是每个人都会做。王阳明讲知行合一，有些人知行就是不合一。其次，如果实践出真知每个人都会做，那为什么我们还有关于真理检验标准问题的大讨论？这不就是一种全社会的证明过程吗？所以恰恰说明，实践出真知这件事情不是每个人都一定会懂得和执行的，这才是我们讨论的意义所在。\n第二，对方完全不在事实层面上否认人生需要证明自己，对方只是说，在人生需要证明自己的时候，我不把它视为一种证明。可问题在于，如果你把一种需要的东西视为一种不需要，你就会把它认知成为一种冗余、一种负担，然后你就会在心态上给自己加重对这种行为的抵触跟排斥。如果你能够知道，这本身就是你证明自己的过程中必须的一种东西，你就可以更好地悦纳这个过程。\n你方讲很多人可以纯粹地热爱，可这种例子恰恰说明，有些人可能已经充分地证明了自己，那种人才能完全地享受热爱。一个好辩手在赛场上能够充分享受比赛、充分展现自己，往往是因为他已经在很多场比赛中印证了自己是一个好辩手。你说证明必须得有一个结果、必须有一个成功和失败，我就讲你天下第一的例子：陈凌岳说，只要他足够努力就能打败所有人；那场比赛他输了，可是谁会觉得陈凌岳没有证明自己呢？',
          'If you keep the patient in the operating room and lose your licence, what will you use to prove yourself then? Some of the scenarios our opponents discuss are strange. They think proving yourself means being number one in the world. I readily admit that not everyone needs to want to be number one. But that has nothing to do with proving yourself; they are not the same thing.\nOur opponents think love is better. But your side is not “today we need love more”; it is “does life need love more, or does life need proof more?” You have not argued that life does not need proof at all. You say practice gives true knowledge, and everyone does it. First, practice giving true knowledge is itself a process of proof. Second, not everyone does it. Wang Yangming spoke of the unity of knowing and acting; some people’s knowing and acting simply do not unite. Moreover, if everyone did it, why would we still have great debates about the criterion of truth? Is that not a society-wide process of proof? This precisely shows that practice giving true knowledge is not something everyone understands and performs — that is why our discussion matters.\nSecond, our opponents do not deny at the level of fact that life requires proving yourself. They only say: when life requires proof, I do not regard it as proof. But if you regard something necessary as unnecessary, you will experience it as redundant, as a burden, and you will add to your own resistance and rejection of it. If you know that this is a necessary part of proving yourself, you can better accept the process.\nYou say many people can love purely. But these examples precisely show that some people may have already proved themselves sufficiently; only such people can fully enjoy love. A good debater who can fully enjoy the game and fully express himself has often already confirmed across many matches that he is a good debater. You say proof must have a result, a success or failure. Then take your “number one in the world” example: Chen Lingyue said that as long as he worked hard enough he could defeat everyone. He lost that match — but who would say Chen Lingyue did not prove himself?',
        ),
        turn(
          'neg',
          '你对证明的定义好像离现实生活很远。我今天出门前刚看到一条推送，说今天早上英格兰 6 比 4 法国，姆巴佩梅开二度，再次证明自己。证明为什么是个不可能的事儿？是您方的定义离常识太远。我们就举足球例子：C 罗这场世界杯踢得不太好，提前淘汰了，按照对方的定义，就是他发现自己确实不太适合踢足球了。然后我们日常语言会说“C 罗证明了自己”是这么用的吗？C 罗当然早就证明过自己。昨天姆巴佩只要一场比赛打进两个球，就证明了自己；一个辩手可能拿了一场最佳辩手，大家就说“你终于证明了自己”。现在生活中，“证明”这个词就是一个门槛很低的词。我第二个问你：你要不要告诉我，没有证明的热爱长什么样子？',
          'Your definition of proof seems far from real life. Before I left home today I saw a push notification: England beat France 6–4, Mbappé scored twice and “proved himself again.” Why would proof be impossible? It is your definition that is far from common sense. Take football: Ronaldo did not play well in this World Cup and was eliminated early. On your definition, he discovered that he was really not suited to football. But is that how we normally use “Ronaldo proved himself”? Of course Ronaldo proved himself long ago. Yesterday Mbappé only needed one match and two goals to prove himself; a debater wins one best-debater award and everyone says, “You finally proved yourself.” In ordinary life, “proof” is a very low-threshold word. My second question: can you tell me what love without proof actually looks like?',
        ),
        turn(
          'aff',
          'C 罗早就证明了自己，因为他在欧冠拿了很多冠军。这说明我们在日常生活里面讨论“证明”这个词，是以成功为导向的。所以发现自己不适合，不叫证明自己，这是定义的偏误。第二个，您方讲个人理想和社会这个点：请问救国爱国这个志士们，梁启超、康有为，他们是要证明“我的学说对中国好”，还是证明“自己是对的”？证明我的学说对中国好，为什么不是一种证明？证明中国人不比别人差，为什么不是一种证明？不只是成功为导向。你没有回答我的问题：没有证明的热爱到底长什么样子？你可以告诉我吗？证明自己的学说是对的，叫证明自己吗？比如我们都要做数学题，我要证明我算的是对的，这叫证明自己吗？如果我们抱着证明自己的心去推广自己的学说，是不是希望你们都来崇拜我这个人、我这个 IP、我这个英雄，而不是关注我的学说本身呢？',
          'Ronaldo proved himself long ago by winning many Champions League titles. This shows that in ordinary language, “proof” is oriented toward success. So discovering that you are not suited to something is not proving yourself; that is a mistaken definition. Second, on personal ideals and society: when patriots such as Liang Qichao and Kang Youwei tried to save the country, were they proving “my theory is good for China” or proving “I am right”? Why is proving that my theory is good for China not a kind of proof? Why is proving that Chinese people are not inferior to others not a kind of proof? It is not only about success. You have not answered my question: what does love without proof actually look like? Can you tell me? Is proving that my theory is correct “proving myself”? For example, we all do maths problems; if I prove my answer is correct, is that proving myself? If we promote our theories with the mindset of proving ourselves, do we not want you to worship me, my personal brand, my heroism, rather than attend to the theory itself?',
        ),
      ],
    ),
    stage(
      'probe',
      'cross',
      '盘问',
      'Probing',
      '正三盘问反四 · 反三盘问正四',
      'Affirmative third speaker probes the negative fourth; negative third probes the affirmative fourth',
      '6:00',
      [
        turn(
          'aff',
          '第一个问题：在您方看来，是因为热爱和证明自己经常冲突，是这样的吗？往往在冲突的时候，我们才考虑这个问题。谢谢。“生，亦我所欲也；义，亦我所欲也；舍生而取义”，能说明我不需要生吗？说明义比生更重要，尤其在冲突的时候比生重要；但对方没有反对生也是我所需的。冲突并不代表我不需要，反而恰恰是我的需要。所以比较无法证明我需要还是不需要。第二件事情，你的医生例子，在这个场景下最多能证明：在此时此刻，患者的生命比我能不能在此时证明我有没有那个医术更重要。凭什么能证明我不需要证明自己？',
          'First question: in your view, the problem arises because love and proving yourself often conflict, is that right? We consider the question precisely when they conflict. Thank you. “Life is what I want; righteousness is also what I want; if I cannot have both, I will give up life and take righteousness.” Does that show I do not need life? It shows righteousness is more important than life, especially in conflict. But you do not deny that life is also something I need. That they conflict does not mean I do not need both; it is precisely that I need both. So the comparison cannot prove whether I need it or not. Second, your doctor example can at most prove that at this moment the patient’s life matters more than whether I can prove my skill. How does that prove I do not need to prove myself?',
        ),
        turn(
          'neg',
          '我的意思是以错解我的例子。医生那个例子是：如果此时此刻这个手术对我高风险，但是它是我最有可能证明自己的机会。您方说太多，不愿把他推出去，要证明“证明自己不是最高价值”；但是“证明自己我们不需要”，还是没有证明到位。在这个场景之下，你知道医生是要宣誓以拯救生命为天职的吗？所以在此时，我选择以拯救生命为我更高的价值排序。有没有在证明我依旧在遵守我的天职？',
          'You are misreading my example. The doctor case is this: the operation is high-risk for me, but it is my best chance to prove myself. You say too much about not wanting to transfer the patient, trying to prove “proving yourself is not the highest value.” But you still have not proved “we do not need to prove ourselves.” In this situation, do you know that doctors swear an oath to save life as their duty? So at this moment I choose saving life as the higher value. Does that not prove that I am still keeping my oath?',
        ),
        turn(
          'aff',
          '一个坚持于证明自己的人，是不愿意做一个隐姓埋名的人的。面对这种艰难的抉择，我也要继续我的理想。我想请问，在这种情况之下，我是不是才确定了这确实是我的理想？我说过了，确定不代表自我证明。如果照您方的立场，那些隐没在罗布泊、不被记住的两弹元勋是没有价值的？这才是您方应该证明的东西。他们向自己证明了自己，所以这也是一个确定，恰恰是通过自我证明来完成的。第三件事情，你的意思是我要证明我是一个好辩手，我就必须要是一个被所有人标准所认可的辩手，是不是？因为人的贪欲是无穷无限的，人会在得到一个之后再想得到下一个。我是好，无止境。在此场景之下，错误的是证明自己是一个完美的辩手，还是证明自己？你每打进一轮就希望下一轮，自我就是在不断膨胀的，这是人心里的惯性。',
          'A person committed to proving himself is unwilling to remain anonymous. Faced with such a difficult choice, I still want to continue my ideal. I ask you: in that situation, have I not confirmed that this really is my ideal? I have already said that confirmation is not self-proof. On your position, are the two-bomb founders who disappeared into Lop Nur and were never remembered worthless? That is what you need to prove. They proved themselves to themselves; that is also a confirmation, and it was completed precisely through self-proof. Third, do you mean that to prove I am a good debater I must be recognised as good by everyone’s standards? Because human greed is endless: after getting one thing, people want the next. I am good, without end. In that situation, is the mistake proving you are a perfect debater, or proving yourself at all? Every time you advance a round you want the next; the self expands. That is the inertia of the human heart.',
        ),
        turn(
          'neg',
          '这是一句断言，你的举证证明是什么？所以在这个场景之下，错的是追求完美的执念，而不是追求证明自己的执念。你从来没有证明的一件事情是：为什么证明自己会导向追求完美？',
          'That is an assertion. What is your evidence? So in this situation, the mistake is the obsession with perfection, not the obsession with proving yourself. You have never proved why proving yourself leads to the pursuit of perfection.',
        ),
        turn(
          'neg',
          '推理是一种证明，对吗？举一个三段论：危险的时候不要出门，外面下暴雨，今天很危险，所以今天不要出门。这是三段论，这叫证明对吗？你的人生有不证明的时候吗？人睡觉的时候不思考，所以不证明；人只要思考、做选择，就是正方立场，你是这个意思？很多人没有怎么做呀。我主动捍卫了生，能不能给我举一个不证明自己的人？你刚才说“下雨不出门还真不是证明自己”，这就是你方应该讲的。这不是你方二辩说的三段论吗？三段论是证明的三段论，可“自己”在哪儿呢？所以发现没有：单纯思考的证明，你方一边说是认知自己的过程、做选择，跟证明没关系，这是人的思考。第二件事情，您方说举不出来一个没有证明自己的热爱，对吗？不是我方说的。我方说的是“三段论加自己等于证明自己”；你举了一个三段论，没有“自己”，你跟我说这不叫证明自己？所以人在脑中思考，是跟证明自己没关系的。我问你：在座的观众是不是没有证明自己的纯粹热爱？',
          'Inference is a kind of proof, right? Take a syllogism: when it is dangerous, do not go out; it is pouring outside; today is dangerous; therefore do not go out today. That is a syllogism — is that proof? Is there any moment in your life when you are not proving yourself? When people sleep they do not think, so they do not prove; whenever a person thinks and chooses, that is the affirmative position — is that what you mean? Many people do not do that. I actively defend my life; can you give me one person who does not prove himself? You just said “not going out in the rain is really not proving yourself” — that is exactly what your side should say. Is that not the syllogism your second speaker talked about? A syllogism is a proof-syllogism, but where is the “self” in it? So notice: you say pure thinking is the process of knowing yourself, that making choices has nothing to do with proof — that is just human thought. Second, you say we cannot produce a love that does not prove itself, right? We did not say that. We said “syllogism plus self equals proving yourself.” You gave a syllogism without the self, and you tell me that is not proving yourself? So thinking in the mind has nothing to do with proving yourself. I ask you: are the audience members here not examples of pure love that does not prove itself?',
        ),
        turn(
          'aff',
          '比如我的朋友从上海飞来北京看我比赛，我觉得他证明了对我的爱；那门口拦了就不证明，来了也证明啊。你心中有没有不证明的热爱？我纯粹享受竞技辩论，为什么不是一种不证明的热爱？竞技真的是跟证明强绑定。你为什么会享受竞技？不就是你享受“我不在乎表现，我只想享受思考”？不在乎胜负、不在乎表现，你就不爱竞技。人不是每时每刻都要在乎胜利，享受思考的过程也很有价值。可是你不能把热爱退格成一种单纯的身体感受，应该跟社会、跟竞技结合起来。',
          'For example, my friend flew from Shanghai to Beijing to watch my match; I think that proves his love for me. If he were stopped at the door, would it not prove? If he comes, it proves. Do you have a love in your heart that does not prove itself? I purely enjoy competitive debate — why is that not a love that does not prove itself? Competition is really bound up with proof. Why do you enjoy competition? Is it not because you enjoy “I do not care about performance, I only want to enjoy thinking”? If you do not care about winning or losing, if you do not care about performance, you do not love competition. People do not have to care about victory every minute; enjoying the process of thinking is valuable too. But you cannot downgrade love to a mere bodily sensation; it should connect with society and with competition.',
        ),
        turn(
          'neg',
          '你方二辩说客观证明会让你产生心理抵触，对吗？身份证是不是客观证明？如果你拒绝使用身份证、拒绝这套户籍系统，所以抱着反方心态的人，每天因为兜里揣着这个身份证特难受，你是这个意思吗？面对客观证明，即使心态上是“我不想这样证明”，他也不会有你方所谓的心理抵触。最后一个问题：功成不必在我的前提是不是成功？',
          'Your second speaker said objective proof makes you psychologically resistant, right? Is an ID card objective proof? If you refuse to use an ID card, refuse the household registration system, then a person with the negative mindset would feel uncomfortable every day because there is an ID card in his pocket — is that what you mean? Faced with objective proof, even if the attitude is “I do not want to prove this way,” he will not have the psychological resistance you describe. Last question: is “success does not have to be attributed to me” premised on success?',
        ),
        turn(
          'aff',
          '可以是。世界杯上没有成功的人，就没有被大家记住吗？功成必定有我，我不是唯一证明自己的方式。你没有举证。',
          'It can be. Are those who did not succeed at the World Cup not remembered? “Success must include me” — proving yourself is not the only way. You have offered no evidence.',
        ),
      ],
    ),
    stage(
      'midpoint',
      'closing',
      '中场小结',
      'Midpoint summaries',
      '正三中场小结 · 反三中场小结',
      'Affirmative third speaker’s midpoint summary; negative third speaker’s midpoint summary',
      '4:00',
      [
        turn(
          'aff',
          '什么人会如此抵触这种证明？在您方看来，证明自己会推向极端，证明自己就是不断证明自己、就是追求完美。那你当然会抵触简单的用身份证证明自己这种情况。所以这是您方的问题；我方不这么看待证明，所以我方不会产生这样的人生的纠结。\n第二件事情，对方其实只是复述了这道题。今天你打开小红书、打开各种各样的社交媒体，会看到有很多人的文章标题叫“人生不需证明自己”。点进去你会发现，他阐述的是“人生不需每时每刻证明自己”“人生不需要给错误的人证明自己”“人生不要在错误的时间证明自己”。为什么会出现这道辩题？这道题在问的是：我们要不要因为这些特殊情况之下人不应该证明自己，就得出一个结论叫“人生不应该证明自己”？而对方复述了这个问题，没有回答这个问题。正方来回答这个问题。\n对方的态度是什么呢？他说，很多时候，只要我们放下了证明自己的执念，问题就烟消云散了，问题就不复存在了，我对自己的怀疑就在此刻消失了。可首先第一步，你这个概念的建立、自我概念的确立本身就要靠证明。刚刚我方讲的三段论是什么意思？勇敢是一个概念，我们知道怎么样的人是勇敢的；然后我告诉大家我的行为是什么，而这件事情符合这个行为，我得出了我是勇敢的。这是一个在三段论之下用证明的方式来达成自我认知的样态。所以这是为什么自我认知只能靠我们。\n第二件事情是，人生当中有一个最重要的问题，这个问题无法通过对方的这种抛弃来解决，就是怀疑自己人生值不值得的问题。因为这个问题根植于现实的苦痛。有一个例子：有一个游戏主播，他全身瘫痪，他的妈妈跟他说“我就希望你平安快乐就好了”，可是他对他妈妈说“我想证明自己”。为什么？因为一个充满了残破和苦难的人生，或许是让我们最怀疑自己值不值得活的时候。而在这个时候，他选择用嘴叼着那个手柄，去通关了正常人的通关的游戏。他在这个时候向自己证明了：我的人生值得一活。',
          'Who would be this resistant to proof? In your view, proving yourself leads to extremes; proving yourself means endlessly proving yourself, pursuing perfection. Of course you resist something as simple as proving yourself with an ID card. That is your problem. We do not see proof that way, so we do not have this life dilemma.\nSecond, our opponents are only restating the question. Open Xiaohongshu or any social media today and you will see articles titled “Life does not need to prove itself.” Click in, and they are actually saying “life does not need to prove itself every minute,” “life does not need to prove itself to the wrong people,” “life does not need to prove itself at the wrong time.” Why does this motion appear? It asks: should we conclude from these special cases, where a person should not prove himself, that “life should not prove itself”? Our opponents restate the question and do not answer it. The affirmative will answer it.\nWhat is their attitude? They say that once we let go of the obsession with proving ourselves, the problem dissolves, it ceases to exist, and self-doubt disappears in that moment. But the first step — the construction of the concept, the establishment of the self-concept — itself depends on proof. What did our syllogism mean? Courage is a concept; we know what kind of person is brave. Then I state what my action is; my action matches that concept; therefore I conclude I am brave. That is a form of self-knowledge achieved through proof under a syllogism. That is why self-knowledge can only come from us.\nSecond, there is one most important question in life that cannot be dissolved by their abandonment: the question of whether my life is worth living. This question is rooted in real suffering. There is a game streamer who is paralysed from the neck down. His mother says, “I only hope you are safe and happy.” But he tells her, “I want to prove myself.” Why? Because a life full of brokenness and suffering is exactly when we most doubt whether life is worth living. At that moment, he chose to hold the controller in his mouth and clear a game that ordinary people clear. He proved to himself: my life is worth living.',
        ),
        turn(
          'neg',
          '人什么时候会怀疑自己？有冲突的时候会怀疑自己。对方告诉我说那个主播很励志，可他如果没有挑战成功，怀疑就开始了。证明自己，是给自己的圆满自足设计一道限制：到了叫证明，不到，“那我是不是不够好呢？”这才是怀疑的开始。\n对方告诉我，说我的三段论认知也叫证明。我举个例子：我今天也许一个辩手，不在乎胜利、不在乎表现，他只在乎享受思考的过程。这总该是很热爱、也不在乎证明自己的人吧？可也是证明自己哦——你的初心是不是享受？你是不是成功得到了享受？那我成功证明了自己的初心。在对方看来，就没有不证明自己的人，因为人是无时无刻不在思考与自我有关的问题。因此反方认为，这在常识里叫思考、叫认知，总归不该叫证明。\n证明是有方向的，而人的探索是依靠自己内心感受而来，是没有预设的答案的。这是第二件事情。第三件事情，对方不要告诉我说，那些为中国奉献的先贤们、那些为个人理想而战斗的先贤们，不是证明自己吗？恰恰不是。你说他们的目标是要证明“我很厉害”，还是“我要救中国”？是要证明“我的理论是对的”，还是“我希望中国兴富”？那些在罗布泊忘记他们姓名的人，“你们都不需要记住我的姓名，只要我们能成功就好了”。他们是在证明自己吗？不，他们恰恰放下了这种执念，才达致了最后的成功。这是我方觉得，即便是团队协作上，不是证明自己就能带来成功的。\n再往下，对方没有告诉我们说，很多时候人感受到成功，就是人感受到成功是需要证明自己的这种执念；可恰恰是这种执念才造成了一方的限制。很多时候，你所谓那是证明，其实是你内心的阴影。各位都知道范进，范进是一个特别特别想证明自己的人，这就是我方四辩讲的贪欲。他一直考试一直考试，考到最后他终于成功证明自己了，他也终于发疯了。所以这就是正方告诉我们的：如果你一直深陷证明自己的过程之中，你才是往往可以自己的人生加上了一层层的限制。',
          'When do people doubt themselves? They doubt themselves when there is a conflict. Our opponents say the streamer is inspiring, but if he had not succeeded, the doubt would have begun. Proving yourself designs a limit for a person who is already complete and self-sufficient: reach it and it counts as proof; fall short and “am I not good enough?” That is where doubt begins.\nThey tell me that my syllogistic cognition is also proof. Let me give an example. Suppose a debater does not care about winning or performance; he only cares about enjoying the process of thinking. Surely he is a person who loves debate and does not care about proving himself? But that is also proving himself — was your original intention enjoyment? Did you successfully obtain enjoyment? Then I have successfully proved my original intention. In their view, no one exists who does not prove himself, because people are always thinking about questions related to the self. Therefore the negative holds that in ordinary language this is called thinking, cognition — not proof.\nProof has a direction; human exploration comes from one’s own inner feeling and has no preset answer. That is the second point. Third, do not tell me that the sages who gave themselves to China, who fought for personal ideals, were not proving themselves. Precisely not. Was their goal to prove “I am impressive,” or “I want to save China”? Was it to prove “my theory is correct,” or “I hope China becomes strong”? Those who forgot their names in Lop Nur said, “You do not need to remember my name; as long as we succeed, that is enough.” Were they proving themselves? No — they let go of that obsession, and only then reached their final success. That is why we say that even in teamwork, proving yourself is not what brings success.\nFurther, our opponents never tell us that the feeling of success is itself the obsession with needing to prove oneself; yet it is precisely this obsession that creates limitation. Much of what you call proof is the shadow in your own heart. Everyone knows Fan Jin. Fan Jin desperately wanted to prove himself; this is the greed our fourth speaker mentioned. He kept taking the exam, again and again, until he finally succeeded and proved himself — and then he went mad. So this is what the affirmative tells us: if you remain trapped in the process of proving yourself, you are the one who adds layer after layer of limitation to your life.',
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
      '6:00',
      [
        turn(
          'aff',
          '对方刚刚说，想证明自己的人就一定不会隐姓埋名。可我们发现，邓稼先恰恰为了证明自己作为一个中国人，没有苏联人和美国人的帮助也能造出原子弹，而选择了隐姓埋名。所以您方的证明是不是不成立？',
          'Our opponents just said that anyone who wants to prove himself will never remain anonymous. But Deng Jiaxian chose anonymity precisely to prove that a Chinese person, without help from the Soviet Union or the United States, could build an atomic bomb. So does your account of proof fail?',
        ),
        turn(
          'neg',
          '不是这个意思。我方的态度是：不证明自己的人生是值得过的，所以那些隐姓埋名的人，他们的人生价值没有因此而折损，这才是我方的态度。苏轼在被贬之后就不执着于证明自己了，能住苏堤就住苏堤，住不了苏堤就“日啖荔枝三百颗”，不妨长做岭南人。他的人生为什么是不值得过的呢？问题就在于，你要论证的是一个需要证明自己的人生是不值得过的。刚才我举的那些例子，你要告诉邓稼先，你要告诉那些修苏堤的苏轼：你这样没必要，你不应该修苏堤，你不应该造原子弹，你不要证明自己，享受生活就好了。你要这么说吗？',
          'That is not what we mean. Our attitude is: a life that does not prove itself is worth living, so the value of those anonymous lives is not diminished. That is our position. After Su Shi was exiled, he stopped clinging to proving himself. If he could live by Su Causeway, he lived there; if not, he ate three hundred lychees a day and stayed in Lingnan. Why is his life not worth living? The problem is that you must prove that a life which needs to prove itself is not worth living. With the examples I just gave, you would have to tell Deng Jiaxian, you would have to tell Su Shi who built the causeway: this is unnecessary, you should not build the causeway, you should not build the atomic bomb, do not prove yourself, just enjoy life. Is that what you want to say?',
        ),
        turn(
          'aff',
          '他的目标是造原子弹，还是目标是证明“我很厉害”？苏轼的目标是造福一方百姓，还是证明“我苏轼是个好官”？邓稼先的目标，是证明他作为一个中国人，在没有苏联人和美国人帮助的情况下，也可以造出原子弹。',
          'Was his goal to build the atomic bomb, or to prove “I am impressive”? Was Su Shi’s goal to benefit the people of one region, or to prove “I, Su Shi, am a good official”? Deng Jiaxian’s goal was to prove that a Chinese person, without Soviet or American help, could also build an atomic bomb.',
        ),
        turn(
          'neg',
          '等等，等会儿，我都没听清楚，大家就鼓掌。您方说他证明了我们可以抵抗苏联、中国伟大，这叫证明自己吗？你想证明自己吗？他是因为热爱中国，所以才去奉献了这份事业。你想证明自己吗？一般吧。你要是不想证明自己，你为什么连大家鼓掌都不让呢？',
          'Wait, wait — I could not even hear clearly before everyone applauded. You say he proved that we could stand up to the Soviet Union, that China is great — is that proving himself? Do you want to prove yourself? He gave himself to this work because he loved China. Do you want to prove yourself? Not really. If you did not want to prove yourself, why would you stop people from applauding?',
        ),
        turn(
          'aff',
          '不是因为鼓掌我们听不清。我接着问你：如果说“救中国”这个理念，按您方来讲应该不是在证明自己吧？他自己难道是中国本身吗？同学，自我本来就是社会关系的总和，你不能一直跟我强调一个空溜溜的自我。我想问你的态度：你是不是说，中华民族作为一个民族需要证明自己，可是中华民族里面的每个个体，你会觉得不需要了？',
          'It is not about stopping applause; we could not hear. Let me ask again: if the ideal is “save China,” then on your account it should not be proving oneself, right? Is he himself China? The self is the sum of social relations; you cannot keep insisting on an empty, hollow self. I want to ask your attitude: are you saying that the Chinese nation, as a nation, needs to prove itself, but each individual within it does not?',
        ),
        turn(
          'neg',
          '所以这才是大家隐姓埋名的原因，没有人会觉得邓稼先是在证明自己。所以自己和集体本来就是紧密相连的，我在此刻也证明了我对于集体的热爱、我对于国家的热爱、我对于国家的奉献之心，为什么在你方看来这两件事情是对立的？集体需要证明，不能论证个人需要证明。按照您方的逻辑，就是澳大拿了荣誉，大家都分享荣誉，是这个意思吗？逻辑推理不是这样做的。\n第二个例子，王阳明，您方自己举的例子。他当年从儒学转向心学，他是自己发现了心外无物、岩中花树，过去的儒学不值得信。请问他为什么叫证明自己？王阳明一生都在证明自己：写《传习录》立言，开创心学；平定宁王叛乱立功，符合儒家圣人的标准。所以王阳明从小想当圣人，长大想当圣人，证明了自己成为一个圣人。可王阳明继承了陆九渊的志向，他认为不应该做圣人，不应追求做圣人。如果我的学说是对的，那你们接受不对的也没关系。反倒是那些坚持证明自己的程朱理学，才让宋朝文人陷入苦大，让明朝文人陷入苦难。',
          'That is precisely why people remained anonymous: no one would say Deng Jiaxian was proving himself. The self and the collective are tightly connected. In that moment I also proved my love for the collective, my love for the country, my devotion to the country. Why do you see these two things as opposed? The collective needing proof cannot establish that the individual needs proof. On your logic, when the University of Macau wins an honour, everyone shares the honour — is that what you mean? That is not how logical inference works.\nSecond example, Wang Yangming — your own example. He turned from Confucianism to the School of Mind; he discovered that nothing exists outside the mind, that the flower in the rock exists only in the mind, and that earlier Confucianism was not trustworthy. Why do you call that proving himself? Wang Yangming spent his life proving himself: he wrote Instructions for Practical Living and founded the School of Mind; he pacified the rebellion of Prince Ning and established merit; he met the Confucian standard of a sage. So Wang Yangming wanted to be a sage as a child, wanted to be a sage as an adult, and proved that he had become a sage. But Wang Yangming inherited Lu Jiuyuan’s aspiration and held that one should not be a sage, should not pursue sagehood. If my theory is right, it is fine if you do not accept the wrong one. It was precisely those who clung to proving themselves, the Cheng-Zhu school, who made Song and Ming literati miserable.',
        ),
        turn(
          'aff',
          '我很好奇：如果他对于证明自己的学说没有一点点想法，为什么他后来要讲学呢？为什么他要试图向大家告诉大家“我的学说才是对的，我的学说是值得你们加入的”？如果他不试图证明自己的话。因为他相信我的学说好。可一个只相信自己学说好的人，和一个认为学说好也要证明的人，会导向完全不同的结果。认为证明的人会出现王阳明认为自己学术好却什么也不做，我们不知道他是谁。那我继续追问你：你是不是认为一个民族需要证明自己，那一个民族需要证明自己，里面的个体就不需要证明自己了吗？而且如果你认为民族需要证明自己，为什么不会出现你方所说证明自己的那些弊端呢？',
          'I am curious: if he had not the slightest thought of proving his theory, why did he later lecture? Why did he try to tell everyone, “My theory is the right one, my theory is worth joining”? If he did not try to prove himself. Because he believed my theory was good. But a person who only believes his theory is good, and a person who believes a good theory still needs to be proved, lead to completely different results. On the proof view, Wang Yangming would believe his scholarship was good and do nothing; we would not know who he was. Let me press: do you think a nation needs to prove itself? If a nation needs to prove itself, do the individuals within it no longer need to prove themselves? And if a nation needs to prove itself, why would the abuses you describe not appear at the national level?',
        ),
        turn(
          'neg',
          '在救亡图存的道路上，我们不非得证明自己，这才可能导致一些国际上的问题。您方说王阳明这样的人也叫证明自己，因为他在推广他的学说；那我退一步，我们这个时代为什么每个人都要推广自己的学说呢？不是我必须得说，王阳明这个事情我一定要做一个详细的解释。王阳明一生都在著书立说，在著书立说的过程中，他本身就在检证自己的学说。恰恰是谁不觉得不需要证明自己？恰恰是王阳明后学泰州学派，觉得心外无物，到最后他们就发展出来各种各样奇奇怪怪的思想。正是因为他们拒绝在现实中检证自己的思想，才会导致这样的后果。如果别人不接受他的学说，证明自己的人是什么心态？你会不会感到难受？',
          'On the road to national salvation, we do not have to prove ourselves; insisting on proof can even create international problems. You say Wang Yangming was also proving himself because he promoted his theory. Let me step back: why must everyone in our era promote his own theory? I must explain Wang Yangming in detail. Wang Yangming spent his life writing and establishing his teachings; in the very process of writing, he was testing his theory. Who exactly did not think he needed to prove himself? It was Wang Yangming’s later followers, the Taizhou school, who believed nothing exists outside the mind and eventually developed all kinds of strange ideas. Precisely because they refused to test their thought in reality, they produced those consequences. If others do not accept his theory, what is the mindset of the person proving himself? Would you not feel uncomfortable?',
        ),
        turn(
          'aff',
          '苏炳添跑进 9 秒 99，我们说他证明自己的同时也证明了黄种人，这两者难道不是一体的吗？你会不会难受？所以你会发现自己做的事情是没价值的。',
          'When Su Bingtian ran 9.99 seconds, we said that in proving himself he also proved something about East Asian people. Are these not one and the same? Would you feel uncomfortable? Then you would conclude that what he did was worthless.',
        ),
        turn(
          'neg',
          '庄子著书立说，老子五千言不愿意传道，他们不追求别人非得看懂自己，请问他们的人生是逍遥的还是困窘的？我没有达成我的理想，我很痛苦；我没有遵循我的热爱，我很痛苦，所以人生不需要理想、不需要热爱，是吗？人生需要细水长流的热爱，不需要非得追求什么目标、达到什么理想；我们享受当下生活，“日啖荔枝三百颗”有何不可？恰恰是因为你把人生建立在热爱之上，所以在你难受的时候，你才会觉得没意义。如果你的生活建立在对于证明自己的信念和目标之上，在你难受的时候，你不会觉得这是没意义的。恰恰就是你的人生太困惑于那些标准、困惑于外部的那些合格，才会导致你根本不快乐。',
          'Zhuangzi wrote books and established his teaching; Laozi wrote five thousand words and was unwilling to preach. They did not demand that others understand them. Were their lives free and easy, or cramped and distressed? I did not achieve my ideal, I am in pain; I did not follow my love, I am in pain — so life does not need ideals, does not need love, is that right? Life needs a long, steady love; it does not need to pursue some goal or reach some ideal. We enjoy the present; what is wrong with “three hundred lychees a day”? It is precisely because you build life on love that when you suffer, you do not feel it is meaningless. If your life is built on the belief and goal of proving yourself, when you suffer, you will not feel it is meaningless. It is precisely because your life is too puzzled by those standards, too puzzled by external qualifications, that you are fundamentally unhappy.',
        ),
        turn(
          'aff',
          '您方的标准是什么？要当圣人，圣人的标准又是什么呢？我没有标准，热爱才是恐怖；没有热爱、没有标准，热爱就像孔乙己一样，无限地重复“茴”字的四种写法，不需要跟社会进行交互。为什么没有标准？热爱是不是虚设？如果热爱没有标准，那热爱就只是孔乙己。现场的观众非常热爱辩论，他们要什么标准？热爱本身就好了。您方拼了命地想要证明每一个人都是合格的打工人吗？如果你一辈子一场辩论赛不看，怎么能声称你是热爱辩论的吗？孔乙己就是最想证明自己的人，他幸福吗？',
          'What is your standard? To be a sage — what is the standard of a sage? “I have no standard, love is enough” is terrifying. Without love, without a standard, love becomes like Kong Yiji, endlessly repeating the four ways of writing the character hui, with no need to interact with society. Why is there no standard? Is love a dormitory? It is Kong Yiji. The audience here loves debate deeply — what standard do they need? Love itself is enough. Are you desperately trying to prove that every person is a qualified worker? If you never watch a single debate match in your life, can you really claim to love debate? Kong Yiji is the person who most wanted to prove himself — was he happy?',
        ),
      ],
    ),
    stage(
      'closing',
      'closing',
      '结辩',
      'Closings',
      '反四结辩 · 正四结辩',
      'Negative fourth speaker’s closing; affirmative fourth speaker’s closing',
      '7:00',
      [
        turn(
          'neg',
          '谢主席，各位好。这场比赛在逻辑框架之上，对方的证明大概是以这样的方式完成的：他偷换了一个概念，他说证明自己就等于探索自己、发现自己喜欢什么、不喜欢什么。我在前面的定义里面打了很多轮，这不叫证明自己。当我们在日常生活里面夸一个球员、一个学者“他证明了自己”，是在说他在往成功的方向逼近，而不是发现自己不适合。所以检证、探索自己种种自我认识，根本上不合题。\n但是我在这一步愿意进一步攻防。因为对方的证明自己和检证自己、自修也能成立，是因为他们认为自我就是一根柱子，我要判断它值不值、歪不歪，它是定在那里的，这是一个传统的心理学观念对自我的认知。我恰恰要反对的是，其实自我在我方看来是一个流动的概念、一个圆融的概念、一个变化的概念。你去问庄子什么是自己，他会说这个蝴蝶是我、我是蝴蝶，自我只是物化而已。你去问佛家，他说五色五蕴因缘聚会，自我都是在流转自明。你去问法国生命哲学家柏格森，他会说如果让我有一个词来概括自己，它应该叫“绵延”。因为我们的人生从来都不限在某一个角度。对方说我们要发现自己是否是真爱、是不是真的喜欢这个活动，可我们的人不是在爱与不爱之间反复跳动，我们是在爱与不爱的光谱之下不断反复、延绵、流转。所以不要纠结自己是爱或不爱、前进或后退，享受和专注当下的过程，尊重当下的感受，就是我们现代人对自我认知更好的概念和更好的发现方式。\n所以不要轻信对方的叙事。当我在不断反思“我今天来看辩论赛是不是爱辩论赛”的时候，不要这样想问题。今天来的每一刻都在为你的人生丰富素材，它使你的人生变得更加丰盈，而不是一直陷入自己的探索里面。\n第二，对方说人生就是一个推理题、三段论。不，人生是一道开放式命题，它不需要你来来回回地为自己打分。第二件事，对方在中场说，为什么证明自己的人一定会推极端？我就不能在适当的时候证明自己吗？不能。这是人的大脑机制、生理机制决定的。这个道理非常简单：人的所有激素分泌、多巴胺、内啡肽，对“爽”的认知都会有一个阈值，这个阈值会因为你达到了之后而不断上升、不断变化。所以当你达到了一个成就、满足这个阈值，你就觉得不再刺激了，所以我要证明更高的自己。所以我方说，证明自己是一个无穷的猜疑链。当你想要证明自己的时候，你心里的那只小恶魔又会跳出来说“你还有地方做得不够好”，你就会一直天人交战，你心里的小恶魔和小天使永远不能和解。这是我们人的大脑机制。\n最后处理对方所谓讲的英雄崇拜这个点。他们说推广自己的学说就是为了证明自己。我方反对这种推广学说的方法，因为这会把所有推广学说改成对自我的崇拜、对我这个人的判断。我们既然已经离开了一个神坛倒塌的时代、一个偶像摔倒的时代，那我们就不要再重复过去走过的错路。我们相信学说、相信道理，但请不要相信一个自己、一个个人。这是我方最后的回应。\n最后，我方为什么说要靠热爱生活？一个证明自己的人，往往会抛弃很多不适合于证明自己的东西，他的人生会越来越窄，就像《士兵突击》里的成才一样。他为了证明自己抛弃了老连队、抛弃了战友，可他最后说什么？我的人生缺少了枝枝蔓蔓。当我们以热爱的时候，我们在追求自己人生的枝枝蔓蔓。谢谢。',
          'Thank you, Chair. Hello everyone. On the logical framework of this debate, our opponents’ proof is completed roughly like this: they substitute one concept, saying that proving yourself equals exploring yourself, discovering what you like and dislike. I have fought over the definition for several rounds: that is not proving yourself. When we praise a player or a scholar in ordinary life and say “he proved himself,” we mean he is approaching success, not that he discovered he was unsuited. So testing and exploring one’s self-knowledge is fundamentally off the motion.\nBut I am willing to go one step further. Their claim that proving yourself, testing yourself and self-cultivation all hold rests on treating the self as a pillar: I judge whether it is straight or crooked, but it is fixed there. That is a traditional psychological view of the self. What I oppose is precisely this: in our view the self is fluid, rounded, changing. Ask Zhuangzi what the self is, and he says this butterfly is me, I am the butterfly; the self is only objectification. Ask the Buddhists: the five aggregates meet through causes and conditions, and the self is always flowing. Ask the French life philosopher Bergson, and he says if one word must summarise the self, it is “duration.” Because our lives are never fixed at one angle. Our opponents say we must discover whether this is true love, whether we really like this activity. But we do not jump back and forth between love and non-love; we move repeatedly, continuously, fluidly along a spectrum of love and non-love. So do not agonise over whether you love or do not love, whether you are advancing or retreating. Enjoying and attending to the present process, respecting the present feeling, is a better modern concept and a better way of discovering the self.\nSo do not lightly believe their narrative. When I keep reflecting, “Did I come to this debate today because I love debate?”, do not think that way. Every moment you are here enriches the material of your life; it makes your life fuller, rather than trapping you in endless self-exploration.\nSecond, they say life is an inference problem, a syllogism. No: life is an open-ended proposition; it does not need you to grade yourself back and forth. Second, they ask at the midpoint: why must a person who proves himself push to extremes? Can I not prove myself at the appropriate time? No. This is determined by the brain and physiological mechanisms. The reason is simple: all hormone secretion, dopamine, endorphins, the perception of “pleasure,” has a threshold. That threshold rises and changes as you reach it. So when you achieve something and satisfy the threshold, it no longer stimulates you, and you want to prove a higher self. That is why we say proving yourself is an infinite chain of suspicion. When you want to prove yourself, the little demon in your heart pops up and says, “There is still something you are not good enough at,” and you are forever at war with yourself; the little demon and the little angel never reconcile. This is our brain mechanism.\nFinally, their point about hero worship. They say promoting one’s theory is proving oneself. We oppose that way of promoting a theory, because it turns all promotion of a theory into worship of the self, a judgment about me as a person. We have already left an era of fallen altars and fallen idols; let us not repeat the wrong road. We believe in theories, in reasons, but please do not believe in a self, a person. That is our final response.\nFinally, why do we say life should rely on love? A person who proves himself often discards many things that do not fit his proof; his life becomes narrower and narrower, like Chengcai in Soldiers Sortie. To prove himself he abandoned his old company, abandoned his comrades, and what did he say in the end? “My life is missing its branches and vines.” When we live by love, we pursue the branches and vines of our own lives. Thank you.',
        ),
        turn(
          'aff',
          '最开始的时候我访问对面：这个世界上证明自己的人，你们要反对吗？他说要反对。从头到尾，我方举出非常多证明自己的人。我们说有些运动员说“我今天证明自己，也证明了我的国家”，邓稼先说“我证明了自己，就是说我是一个没有苏联也能够造出原子弹的人”。我们举出很多日常生活中点点滴滴、在一次一次的运动、一次一次的活动中充分证明了自己的人。对于这些人，对方没有任何一句反对，对方只是说“他们不叫证明自己”。\n那我就有一个问题了：对于常识语境来说，证明自己到底是证明自己是天边的一朵花、是哲学中一个虚妄的概念，还是简简单单就是证明我今天过好这一天、或者打赢了这个比赛本身呢？你方的问题就是你方太多哲学家了。你方在解题时跟我列举了五到六个哲学家，可是没有人是像哲学家这么生活的，而哲学家究竟是怎么生活，你其实也不知道。就比如说卢梭，或者写《瓦尔登湖》的那位，他写了很多很多动人的东西，可是他其实需要他的妈妈和他的妹妹给他不停地去送衣服。所以哲学本质是一种叙事，你不能用这种叙事去直接指导你自己的生活。这是我方今天想说的第一点。\n第二点，为什么你方没有意义做这个“证明与不证明自己”的切割呢？是因为你方好像很害怕直接去进入这个社会。你方给了我一个替代，你方说人需要热爱就好。可是你方第二部分的论证仅仅聚焦在“有些人热爱的时候是一件好事”，可是你从来没有告诉我，这些热爱的人的人生中没有那些需要证明自己的时刻。比如说苏轼，他一生中有没有各式各样的追求？他这种证明自己各式各样的追求，是不是给我们带来了影响？就比如说你方所说今天各种各样的观众，我们作为辩手，是不是每天都在尝试在这个台上进行证明自己的举动？那如果你说我今天想再拿一层、再拿一层，又有什么所谓呢？我方本来就说，证明自己可以有欢心、可以有痛苦，这种痛苦恰是我们存在的证明。\n所以，你方今天通过简单地割除“证明自己”这个概念，以及简单地说“热爱有一些好处”，是不能完成对我方的攻击的。这是我方前面想讲的第一点。第二点是什么？确实，这个社会有很多各种各样的叙事，把这个社会讲得很可怕。可是我方今天想说的是：不要做一个那么愤世嫉俗的人，不要做一个那么恐惧的人，不要觉得打赢了一场比赛就不是证明了你自己，不要觉得为了理想的事业所做一些贡献就不是你自己，不要觉得你的工作、你的人生、你的成就、你的国家、你的民族、你的队友、你的欢喜、你的爱情、你的朋友不是你自己，不要觉得只有那个高高在上的哲学在念，或者天边的那朵云，才是你自己。\n如果我们最后要比，就要比两种心态，哪种人能够帮助我们更好地在这个社会上生活下去。为什么人生是需要锚点的？你从头到尾没有跟我描述过一种只有热爱、没有证明的生活是怎么做的。因为实际上我们在热爱一件事情的时候，就像攀岩一样，一个一个一个点地攀上去。我今天多打了一场比赛，我今天多见了一个人。有非常多年轻人在工作受挫之后说“我通过健身，对吧，确定了这个尺度，来找到我自己还存在”。像你方一辩稿结到后来再也没有讲过那些多元生活方式，他说我去寺庙做义工，就是证明我对别人还有用。当别人跟我说“你对我很有用”的时候，我深刻地感到自己被需要。所以不要怕成为一个俗人，不要怕成为一个跟世界贴得更近的人，不要羞于承认自己就是需要证明、需要认可、需要一个一个点帮助你在世界上走下去。因为你方的那个自己是一个漫长的虚无，构成“我”的，从来不是虚无，而是一步一个脚印。构成“我”的，是我的朋友、我的家人、我的工作、我的职业、我的民族、我的国家、我的梦想、我的理想以及我的一切。感谢。',
          'At the very beginning I asked our opponents: in this world, do you oppose people who prove themselves? They said they oppose it. From beginning to end, we gave many examples of people who prove themselves. We said some athletes say, “Today I proved myself, and I also proved my country.” Deng Jiaxian said, “I proved myself — that is, I proved that a person without the Soviet Union could still build an atomic bomb.” We gave many people who, in the little things of daily life, in one sport after another, in one activity after another, fully proved themselves. To all these people our opponents offered no objection; they only said, “That is not proving yourself.”\nThen I have a question: in ordinary language, is proving yourself proving that you are a flower at the edge of the sky, a illusory concept in philosophy, or is it simply proving that I lived this day well, or won this match? Your problem is that you have too many philosophers. In unpacking the motion you listed five or six philosophers for me, but no one lives the way philosophers do, and you do not actually know how philosophers live. Take Rousseau, or the one who wrote Walden: he wrote many moving things, but he actually needed his mother and sister to keep sending him clothes. Philosophy is essentially a narrative; you cannot use that narrative to directly guide your own life. That is the first point we want to make today.\nSecond, why is your distinction between proving and not proving yourself meaningless? Because you seem very afraid to enter society directly. You give me a substitute: you say people only need love. But your second part of the argument focuses only on “it is a good thing when some people love something.” You never tell me that the lives of these people who love have no moments when they need to prove themselves. Take Su Shi: did he not have all kinds of pursuits in his life? Did those pursuits of proving himself not leave an influence on us? Take the audience here today: as debaters, are we not every day trying to prove ourselves on this stage? If I say I want to take one more layer, one more layer, what is wrong with that? We have always said that proving yourself can bring joy and can bring pain; that pain is precisely proof that we exist.\nSo by simply cutting out the concept of “proving yourself” and simply saying “love has some benefits,” you cannot complete your attack on us. That is the first point. What is the second? Indeed, this society has many narratives that make it sound terrifying. But what we want to say today is: do not be so cynical, do not be so fearful. Do not think that winning a match is not proving yourself; do not think that contributing to an ideal cause is not yourself; do not think that your work, your life, your achievements, your country, your nation, your teammates, your joys, your love, your friends are not yourself; do not think that only the lofty philosophy recited above, or that cloud at the edge of the sky, is yourself.\nIf we are to compare in the end, we must compare two mindsets: which one helps us live better in this society? Why does life need an anchor? From beginning to end you never described to me what a life of only love, without proof, actually looks like. Because in reality, when we love something, it is like rock climbing: one point, one point, one point up. Today I played one more match; today I met one more person. Many young people, after a setback at work, say, “Through fitness, right, I established this measure and found that I still exist.” Your first speaker’s case, by the end, no longer talked about those diverse ways of life; he said I went to a temple to volunteer, which proves I am still useful to others. When someone says to me, “You are useful to me,” I deeply feel that I am needed. So do not be afraid to become an ordinary person, do not be afraid to become someone closer to the world, do not be ashamed to admit that you need proof, need recognition, need one point after another to help you walk on in this world. Because your self is a long nothingness. What constitutes “me” is never nothingness but one step after another: my friends, my family, my work, my profession, my nation, my country, my dreams, my ideals and everything I have. Thank you.',
        ),
      ],
    ),
  ],
};
