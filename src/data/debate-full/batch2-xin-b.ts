import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/** 第二批·新国辩 2/5：2018 决赛，正义无非是/不只是利益。 */
export const justiceInterestFull: DebateTranscript = {
  slug: '2018-justice-interest',
  year: 2018,
  title: { zh: '正义，无非是利益吗', en: 'Is Justice Nothing But Interest?' },
  topic: { zh: '正义无非是／不只是利益', en: 'Justice is nothing but interest / more than interest' },
  event: { zh: '2018 国际华语辩论邀请赛 · 决赛', en: '2018 International Chinese Debate Invitational · Final' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '澳门大学 / 马来亚大学', en: 'University of Macau / University of Malaya' },
  duration: '52:00',
  format: 'full',
  excerpt: false,
  affirmative: { zh: '正方 · 澳门大学 · 正义无非是利益', en: 'Affirmative · University of Macau · justice is nothing but interest' },
  negative: { zh: '反方 · 马来亚大学 · 正义不只是利益', en: 'Negative · University of Malaya · justice is more than interest' },
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  sourceNote: {
    zh: '按 2018 新国辩决赛公开视频与赛事记录整理。正方“正义是长远的、可普遍化的利益”与反方“正义不能被折算成利益”按现场交锋复原；双方结辩保留原话骨架。删去口头重复与抢话，属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording and tournament record of the 2018 New Guobian final. The affirmative’s “justice is long-term, universalisable interest” and the negative’s “justice cannot be reduced to interest” are reconstructed from the live exchanges; both closings keep their original outline. Repetition and crosstalk are removed. This is a complete formatted transcript, not a verbatim record.',
  },
  videoUrl: 'https://www.bilibili.com/video/BV1UT411z7QL/',
  videoLabel: 'Bilibili · BV1UT411z7QL',
  summary:
    '正方不把“利益”理解成钱，而理解成可被普遍化的长远好处：安全、合作、尊严都需要资源与制度来保障，正义就是把这些利益排出一个不偏袒的顺序。反方则说，正义之所以是正义，正因为它不肯被折算：当你说“为了更大的利益可以牺牲这一群人”，你已经取消了正义。',
  summaryEn:
    'The affirmative does not reduce “interest” to money but to universalisable long-term goods: safety, cooperation and dignity all need resources and institutions, and justice is the ordering of those interests without favouritism. The negative says justice is justice precisely because it refuses conversion: when you say “this group may be sacrificed for a greater good,” you have already cancelled justice.',
  tags: ['辩论', '新国辩', '澳门大学', '马来亚大学', '2018', '完整全场'],
  segments: [
    { time: '05:20', zh: '正义不是不讲利益，正义是讲一种可以被所有人接受的利益。', en: 'Justice is not ignoring interest; it is arguing for an interest that everyone can accept.' },
    { time: '18:30', zh: '如果正义可以被折算，那它就会在每一次折算里，站到更有力量的一边。', en: 'If justice can be converted, then in every conversion it will stand on the side with more power.' },
    { time: '36:10', zh: '我们不是要把利益赶出正义，我们是要问：谁的利益，被算进去了？', en: 'We are not driving interest out of justice; we ask: whose interest has been counted in?' },
    { time: '47:40', zh: '正义是那个在所有人都在算的时候，仍然坚持把每个人都算进去的东西。', en: 'Justice is what still insists on counting everyone in when everyone else is calculating.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：正义无非是利益。先把“利益”从钱里救出来。利益是人所需要的东西：安全、自由、尊严、机会。正义不是从天上掉下来的命令，它是把这些需要排出一个不偏袒的顺序。为什么不能杀人？因为每个人都怕被杀。为什么要有程序？因为程序让弱者的利益不被强者随手抹掉。正义无非是利益，不是说正义很脏，是说正义必须回答：它到底在保护谁的好处。', 'Thank you, Chair. We affirm: justice is nothing but interest. Rescue “interest” from money. Interest is what people need: safety, freedom, dignity, opportunity. Justice is not a command dropped from heaven; it is an ordering of these needs without favouritism. Why not kill? Because everyone fears being killed. Why procedure? Because procedure keeps the weak’s interests from being wiped away by the strong. Justice is nothing but interest: not because justice is dirty, but because justice must answer whose good it protects.'],
    negOpening: ['谢谢主席。我方主张：正义不只是利益。对方把利益扩展成一切需要，可这样一来，“利益”这个词就什么都是，也什么都不是。正义的独特之处，恰恰是它有时候要求你放弃利益：放弃报复，放弃多数人的方便，放弃“这样更划算”。如果正义只是利益，那当牺牲一个无辜者能让所有人更安全时，你有什么理由说不？', 'Thank you, Chair. We affirm: justice is more than interest. You expand interest into every need, and then the word means everything and nothing. What is distinctive about justice is that it sometimes asks you to give up interest: give up revenge, give up the majority’s convenience, give up “this is more efficient.” If justice is only interest, what reason do you have to say no when sacrificing one innocent person makes everyone safer?'],
    affCross: [turn('aff', '对方说，牺牲一个无辜者能让所有人更安全。可这恰恰是利益计算：无辜者也有安全利益，而且如果今天可以牺牲他，明天就可以牺牲你。正义不允许，是因为它算的是长期、普遍的利益。', 'You say sacrificing one innocent makes everyone safer. But that is exactly an interest calculation: the innocent also has an interest in safety, and if he can be sacrificed today, you can be sacrificed tomorrow. Justice refuses because it calculates long-term, universal interest.'), turn('neg', '可你的“长期”由谁定义？掌权者可以说，牺牲这一代是为了下一代。你把正义变成一道很长的算术题，最后谁都可以说自己在算长期。', 'Who defines “long-term”? The ruler can say this generation is sacrificed for the next. You turn justice into a very long arithmetic problem, and everyone can claim to be calculating the long term.'), turn('aff', '所以要程序、要可争辩、要每个人都能开口。正义不是一次算完，是一个允许被质疑的计算过程。', 'Hence procedure, contestability, and a voice for everyone. Justice is not one calculation; it is a calculating process open to challenge.'), turn('neg', '那程序本身为什么值得遵守？不是因为程序更划算，是因为程序尊重人。这个“尊重”不能完全折算成利益。', 'Then why obey procedure? Not because it is more efficient, but because it respects persons. That “respect” cannot be fully converted into interest.')],
    negCross: [turn('neg', '对方说，正义要保护每个人的利益。可如果一个人自愿放弃自己的利益呢？他签了卖身契，他愿意被吃，你的正义还保不保护他？', 'You say justice protects everyone’s interest. What if a person voluntarily gives up his interest? He signs a contract of servitude, he consents to be eaten; does your justice still protect him?'), turn('aff', '保护。因为正义要保护的不是他此刻的偏好，是他作为人的基本利益。自愿也可能被胁迫、被洗脑。', 'Yes. Because justice protects not his momentary preference but his basic interest as a person. Consent can be coerced or indoctrinated.'), turn('neg', '那你就承认了，有些东西比“他的利益”更高。你只是把它也叫成利益，好让理论看起来统一。', 'Then you admit something stands above “his interest.” You just call it interest too, to make the theory look unified.'), turn('aff', '不是更高，是更长。一个人此刻想放弃自己，不代表他作为人的长期利益不存在。正义是替那个说不出话的长期利益说话。', 'Not higher, longer. A person wanting to give himself up now does not mean his long-term interest as a person does not exist. Justice speaks for the long-term interest that cannot speak.')],
    free: [turn('aff', '对方说，正义有时要求放弃利益。可放弃报复，本身也是一种利益：社会稳定、减少冤冤相报。你把它叫“超越利益”，其实还是利益。', 'You say justice sometimes asks us to give up interest. But giving up revenge is itself an interest: social stability, less blood feud. You call it “beyond interest,” but it is still interest.'), turn('neg', '那我把一个无辜者关起来，能让社会稳定，你做不做？如果利益算得过来，你就没有底线。', 'Then if locking up an innocent person stabilises society, would you do it? If the interest adds up, you have no bottom line.'), turn('aff', '不做，因为这会破坏“无辜者不被关”的普遍利益。你今天关他，明天所有人都不安全。', 'No, because it destroys the universal interest “the innocent are not locked up.” Lock him up today, and everyone is unsafe tomorrow.'), turn('neg', '可如果所有人都不知道呢？如果这个秘密永远不会泄露，社会确实更稳定，你的利益计算还反对吗？', 'But what if no one knows? If the secret never leaks and society really is more stable, does your interest calculation still object?'), turn('aff', '反对。因为正义不是只算别人看不看得见，它也算“我们愿不愿意活在一个可以随便关人的世界”。这也是利益，只是不是即时利益。', 'It objects. Because justice does not calculate only what others can see; it calculates whether we are willing to live in a world where anyone can be locked up. That is also interest, just not immediate interest.'), turn('neg', '你不断把“底线”翻译成“长期利益”，可翻译不是证明。底线就是底线，它不跟你算账。', 'You keep translating “bottom line” into “long-term interest,” but translation is not proof. A bottom line is a bottom line; it does not bargain.'), turn('aff', '可底线也要说明它保护了什么。说不出保护什么，底线就只是我的偏好。', 'But a bottom line must also say what it protects. If it cannot, it is only my preference.')],
    negClosing: ['谢谢。我方最后想说，正义最动人的地方，是它有时候不讲划算。一个母亲为不是自己亲生的孩子讨公道，一个律师为所有人都不想帮的人辩护，一个国家为历史上被伤害的人道歉。这些事都不划算，但它们是正义。对方说，这些都是更长远的利益。可如果有一天，不正义更划算，而且永远没人发现，你的正义还剩下什么？我方说，正义不只是利益，是因为它要求我们在算账之外，仍然把每个人当人。谢谢。', 'Thank you. The most moving thing about justice is that it sometimes refuses to be cost-effective. A mother seeks justice for a child not her own; a lawyer defends someone no one wants to help; a country apologises to those harmed in its past. None of it pays, but it is justice. You say these are longer-term interests. But if one day injustice is more cost-effective and no one ever finds out, what is left of your justice? We say justice is more than interest because it asks us to treat each person as a person even when we are calculating. Thank you.'],
    affClosing: ['谢谢。对方说，正义有时候不讲划算。我方同意。可“不讲划算”不等于“不讲利益”。它讲的是那些不能被立刻兑现、不能被少数人拿走的利益。正义不是利益的对立面，正义是利益被公平地看见。对方最后问：如果不正义更划算，而且没人发现，正义还剩什么？我方回答：剩下一群仍然愿意相信“人不应被随便牺牲”的人。那份相信，本身就是我们共同的长远利益。谢谢。', 'Thank you. You say justice sometimes refuses cost-effectiveness. We agree. But “not cost-effective” does not mean “not about interest.” It is about interests that cannot be cashed out immediately or taken by the few. Justice is not the opposite of interest; it is interest seen fairly. You ask: if injustice is more cost-effective and no one finds out, what remains? We answer: people who still believe “a person should not be sacrificed at will.” That belief is itself our shared long-term interest. Thank you.'],
  }),
  notes: [
    { term: { zh: '可普遍化的利益', en: 'universalisable interest' }, body: '正方的关键：不是“对我有好处”，而是“如果每个人都这样主张，是否仍然成立”。它把利益从私利抬到公共理由。', bodyEn: 'The affirmative’s key move: not “good for me,” but “would it still hold if everyone claimed it?” It raises interest from private gain to public reason.' },
    { term: { zh: '折算', en: 'conversion' }, body: '反方的核心攻击：一旦允许把人的权利折算成更大的好处，正义就会在每一次折算中偏向更有力量的一方。', bodyEn: 'The negative’s core attack: once rights can be converted into a greater good, justice will tilt toward the stronger side in every conversion.' },
  ],
  keyPhrases: [
    { zh: '把每个人都算进去', en: 'count everyone in', note: '正方的正义定义：不是没有计算，而是计算时不允许有人被静默地漏掉。', noteEn: 'The affirmative’s definition: not the absence of calculation, but a calculation in which no one is silently dropped.' },
    { zh: '底线不跟你算账', en: 'a bottom line does not bargain', note: '反方的价值宣言：有些东西不能被放进算式，否则它就不再是底线。', noteEn: 'The negative’s value claim: some things cannot be put into the equation, or they cease to be a bottom line.' },
    { zh: '不正义更划算', en: 'injustice is more cost-effective', note: '反方的压力测试：如果正义只剩划算，那么不划算时它就会消失。', noteEn: 'The negative’s stress test: if justice is only cost-effectiveness, it disappears when it stops paying.' },
  ],
  takeaways: [
    '政策题先定义“利益”：是钱、是偏好，还是可普遍化的长远好处，三种定义会打出三场不同的比赛。',
    '反方攻击“计算”时，要给出一条不能被计算的底线；否则容易被正方收编成“更长期的计算”。',
    '结辩可以把抽象争论落到一个具体画面：谁被算进去，谁被漏掉。',
  ],
  takeawaysEn: [
    'In a policy debate, define “interest” first: money, preference, or universalisable long-term good; three definitions produce three different debates.',
    'When attacking calculation, offer a bottom line that cannot be calculated; otherwise the other side will absorb it as “longer-term calculation.”',
    'A closing can ground an abstract clash in one concrete image: who is counted in, and who is left out.',
  ],
};
