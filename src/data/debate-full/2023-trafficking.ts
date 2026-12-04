import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/** 2023 新国辩初赛 B 组第一场：拐卖妇女儿童应不应该“买卖同罪”。武汉大学 vs 北京大学。 */
export const traffickingFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '张依然 等', en: 'Zhang Yiran et al.' },
  duration: '51:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 武汉大学 · 应该“买卖同罪”',
    en: 'Affirmative · Wuhan University · buying and selling should carry the same penalty',
  },
  negative: {
    zh: '反方 · 北京大学 · 不应该“买卖同罪”',
    en: 'Negative · Peking University · buying and selling should not carry the same penalty',
  },
  summary:
    '正方把“买卖同罪”从情绪口号拉回刑法结构：买方并不是被动的接收者，收买之后的拘禁、强奸、殴打与长期控制，都是独立的侵害；现行收买罪刑罚过轻，传递出“人可以被买”的信号。反方不否认买方可恶，但主张“同罪”会抹平买卖双方在行为、动机与证据结构上的差异，反而让买家更倾向销毁证据、控制受害者、拒绝解救。交锋集中在：同罪是报应还是预防、数罪并罚是否已经足够、以及修法会不会让旧案买家更危险。',
  summaryEn:
    'The affirmative pulls “equal punishment” away from slogan and back to criminal-law structure: the buyer is no passive recipient; the confinement, rape, assault and long-term control after purchase are independent violations. The current crime of buying trafficked persons carries too light a penalty and sends the signal that a person can be bought. The negative does not deny that buyers are culpable, but argues that “equal punishment” flattens differences in conduct, motive and evidence between buyer and seller, making buyers more likely to destroy evidence, control victims and refuse rescue.',
  sourceNote: {
    zh: '按 2023 新国辩初赛 B 组第一场公开视频与赛事记录整理。正方张依然的“法不溯及既往”“买方市场”“小花梅/孙卓”等段落保留原话骨架；反方的“行为差异”“解救风险”“数罪并罚”按现场立论复原。删去口头重复与抢话，不补造法条与数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording and tournament record of Match 1, Group B, 2023 New Guobian preliminary. The affirmative’s passages on non-retroactivity, the buyer’s market and the names Xiaohuamei and Sun Zhuo keep their original outline; the negative’s arguments on differences in conduct, rescue risk and cumulative sentencing are reconstructed from the live case. Verbal repetition and crosstalk are removed, and no statutes or data are invented. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  tags: ['辩论', '新国辩', '张依然', '2023', '法律', '完整全场'],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张：当今中国，拐卖妇女儿童应该“买卖同罪”。先定义：我们不是把“买”和“卖”写进同一个罪名，而是主张买方与卖方在刑罚评价上不应出现结构性轻判。对方会说，现行刑法已经有收买罪，也有强奸、拘禁、伤害等罪，可以数罪并罚。可现实是，收买罪本身刑罚很轻，很多买方只要不阻碍解救，甚至可以从轻、减轻或者不追究。法律在这里告诉社会什么？它告诉每一个潜在买家：你可以买，代价不高。',
      'Thank you, Chair. We affirm that in China today, buying and selling trafficked women and children should carry the same penalty. Definition: we do not put “buying” and “selling” into one charge; we argue that buyers and sellers should not be structurally treated as different grades of wrongdoer in sentencing. You will say the criminal law already has the crime of buying trafficked persons, and rape, false imprisonment and assault can be cumulatively punished. But in reality the buying offence itself is light; many buyers who do not obstruct rescue may be given a lighter or reduced penalty, or even be exempted. What does the law tell society? It tells every potential buyer: you can buy, and the price is low.',
    ],
    negOpening: [
      '谢谢主席。我方不否认买方可恶，也不否认现行法有改进空间。但我方反对“买卖同罪”。第一，买方和卖方不是同一种行为。卖方是制造被拐卖状态的人，买方是进入这个状态的人；有的买方参与诱拐、转运，有的只是“收买”，还有的是家庭成员共同生活多年。把他们都按同一档刑罚处理，不是平等，是抹平。第二，刑法要考虑预防效果。买方往往是解救的突破口；如果买方与卖方同罪，他最有 incentives 去销毁证据、转移受害者、拒绝配合。第三，现行法不是没有重罚工具，强奸、拘禁、伤害都可以数罪并罚。问题在执法，不在罪名不够重。',
      'Thank you, Chair. We do not deny that buyers are culpable, nor that current law can be improved. But we oppose “equal punishment.” First, buying and selling are not the same act. The seller creates the state of being trafficked; the buyer enters it. Some buyers participate in abduction and transport; some merely “purchase”; some are family members who have lived with the victim for years. Punishing them all at the same level is not equality; it is flattening. Second, criminal law must consider prevention. Buyers are often the breakthrough point in rescue; if buyer and seller face the same sentence, the buyer has the strongest incentive to destroy evidence, move the victim and refuse to cooperate. Third, the current law is not without heavy tools: rape, false imprisonment and assault can be cumulatively punished. The problem is enforcement, not that the charge is too light.',
    ],
    affCross: [
      turn('aff', '对方说买方是解救的突破口。可如果买方知道，配合解救可以从轻，他为什麼还要配合？恰恰因为现在太轻，他才敢赌。你把“从轻”当成解救工具，可它也成了买方市场的定心丸。', 'You say the buyer is the breakthrough for rescue. But if the buyer knows that cooperation can reduce his sentence, why would he cooperate? It is precisely because the penalty is too light that he dares to gamble. You treat “leniency” as a rescue tool, but it also calms the buyer’s market.'),
      turn('neg', '因为配合解救能让他少坐几年牢，甚至不坐牢。这是现实激励。你把刑罚拉满，他为什么还要让受害者活着见到警察？', 'Because cooperation can mean fewer years, or no prison at all. That is a real incentive. If you maximise the penalty, why would he let the victim live to see the police?'),
      turn('aff', '所以我们要区分：解救前暴力控制，和归案后配合。前者该数罪并罚，后者可以在程序上从宽，但不能在立法上把收买罪本身定得那么轻。对方把“从宽处理”偷换成“罪名轻判”。', 'Then distinguish two things: violent control before rescue, and cooperation after arrest. The former deserves cumulative punishment; the latter can be treated leniently in procedure, but that does not justify making the buying offence itself so light in the statute. You have smuggled “lenient treatment” in for “a light offence.”'),
      turn('neg', '可立法上加重，谈判空间就小了。对方能保证每个买家都理性计算，而不是破罐破摔吗？', 'But a heavier statutory penalty shrinks the bargaining space. Can you guarantee every buyer calculates rationally instead of lashing out?'),
    ],
    negCross: [
      turn('neg', '对方说“买卖同罪”是平等。请问，一个参与拐骗、转运、殴打的人贩子，和一个在不知情的情况下买下被拐儿童、后来主动报警的家庭，他们应该同罪吗？', 'You say equal punishment is equality. Should a trafficker who abducts, transports and beats the victim receive the same punishment as a family that bought a trafficked child without knowing and later called the police?'),
      turn('aff', '不知情、主动报警，可能根本不构成收买罪，或者属于从宽情节。我方说的是“应当知道”或“知道”的买方。对方用极端个案否定整个制度，是偷换。', 'A family that did not know and actively called the police may not even commit the buying offence, or may have mitigating circumstances. We are talking about buyers who knew or should have known. You use an extreme case to reject the whole institution; that is a substitution.'),
      turn('neg', '好，那一个知道是拐卖、但把被拐儿童当亲生子女抚养多年、没有虐待的人呢？他该和一个人贩子同罪吗？', 'Fine. What about a buyer who knew the child was trafficked but raised the child as their own for years without abuse? Should that person receive the same punishment as a trafficker?'),
      turn('aff', '他仍然完成了“购买一个人”的行为。抚养事实可以在量刑时考虑，但不能改变行为性质。对方一直用“情节”来否定“定性”。', 'He still completed the act of buying a person. The fact that he raised the child can be considered at sentencing, but it does not change the nature of the act. You keep using “circumstances” to deny “classification.”'),
      turn('neg', '可“同罪”恰恰要求同档处罚。你一边说可以量刑考虑，一边说同罪，这不是自相矛盾吗？', 'But “equal punishment” requires the same sentencing range. You say circumstances can be considered, and also say equal punishment. Is that not contradictory?'),
    ],
    free: [
      turn('aff', '同罪不是每一个个案都判一样重，而是买方与卖方适用同一法定刑档，再由法官根据情节裁量。对方把“同罪”理解成“同一判决”，这是误解。', 'Equal punishment does not mean every case gets the same sentence. It means buyer and seller share the same statutory range, with judges adjusting for circumstances. You understand “equal punishment” as “identical sentence”; that is a misunderstanding.'),
      turn('neg', '可法律为什么要有不同的罪？因为不同行为有不同危害。卖方制造了拐卖，买方创造了需求。需求可恨，但和制造能一样吗？', 'Why does law have different offences? Because different conduct causes different harm. The seller creates trafficking; the buyer creates demand. Demand is hateful, but is it the same as creation?'),
      turn('aff', '没有需求，就没有制造。买方不是“创造了需求”这么轻。他把一个具体的人关进自己的家里，剥夺她的自由、身体和名字。对方把买方说成“消费者”，可受害者不是商品。', 'Without demand, there is no production. The buyer does not merely “create demand.” He locks a particular person inside his home and strips her of liberty, body and name. You describe the buyer as a “consumer,” but the victim is not a commodity.'),
      turn('neg', '可刑法已经能惩罚这些具体侵害。拘禁判拘禁，强奸判强奸。为什么还要把收买罪本身拉到和拐卖一样重？', 'But criminal law already punishes these concrete violations. Confinement is punished as confinement, rape as rape. Why raise the buying offence itself to the same level as trafficking?'),
      turn('aff', '因为很多受害者不敢报案，很多侵害无法单独举证。收买罪是唯一能直接抓住买方的手。你把这条路留得这么窄，就等于让大多数买方只承担很轻的后果。', 'Because many victims dare not report, and many violations cannot be separately proven. The buying offence is the one handle that directly catches the buyer. If you leave that handle so thin, most buyers bear only a very light consequence.'),
      turn('neg', '可你把刑罚拉高，受害者更不敢报案。她被买家控制，买家是她孩子的“父亲”、是她生活里的依靠。你让她去报警，等于让她毁掉整个生活。', 'But if you raise the penalty, victims become even more afraid to report. The buyer controls her; he is the “father” of her child, the person she depends on. Asking her to report means asking her to destroy her whole life.'),
      turn('aff', '所以我们同时需要庇护、救助、身份恢复、心理支持。刑罚不是唯一手段，但它是底线。对方不能因为救助不完善，就放弃底线。', 'That is why we also need shelters, rescue, identity restoration and psychological support. Punishment is not the only tool, but it is the baseline. You cannot abandon the baseline because rescue is imperfect.'),
      turn('neg', '可“买卖同罪”会把救助变得更难。买家一旦知道自己和卖家同罪，他最理性的选择是让受害者永远开不了口。', 'But “equal punishment” makes rescue harder. Once the buyer knows he faces the same penalty as the seller, his most rational choice is to make sure the victim can never speak.'),
      turn('aff', '这是对方最重的论点，但它是建立在“买家一定会更暴力”的假设上。可现在的轻刑并没有让买家更温柔，只让他更敢买。我们不能用“可能更糟”来维持“确定很轻”。', 'That is your strongest argument, but it rests on the assumption that buyers will necessarily become more violent. The current light penalty has not made buyers gentler; it has only made them more willing to buy. We cannot preserve a certainly light penalty because a worse outcome is possible.'),
    ],
    negClosing: [
      '谢谢。我方最后想讲清楚，我们不是替买家说话。买方当然该罚，而且该重罚。可“买卖同罪”是一个太整齐的口号，它把复杂的东西压平了。卖方可能拐骗、转运、殴打、多次贩卖；买方可能收买、拘禁、强奸，也可能只是“接手”。法律要做的，是让每一种恶都得到相应的惩罚，而不是把所有恶都塞进同一个格子里。更重要的是，受害者的安全是第一位的。一个被拐卖的女人，最想要的是被救出来，而不是看到买家和她的人贩子判得一样重。如果同罪让买家更倾向灭口、更不愿放人，那这个口号就是拿受害者的命去换一个漂亮的正义。谢谢。',
      'Thank you. Let me be clear: we are not speaking for buyers. Buyers should be punished, and heavily. But “equal punishment” is too neat a slogan; it flattens something complex. A seller may abduct, transport, beat and sell repeatedly; a buyer may purchase, confine and rape, or may simply “take over.” What law should do is give each kind of wrong its proportionate punishment, not stuff every wrong into the same box. More importantly, the victim’s safety comes first. A trafficked woman wants to be rescued, not to see the buyer sentenced exactly like the trafficker. If equal punishment makes buyers more likely to silence the victim or refuse to release her, then the slogan trades the victim’s life for a beautiful justice. Thank you.',
    ],
    affClosing: [
      '谢谢。我方首先必须提醒大家一件事情：对方第二个论点“解救”，在他方后来完全没有推进过。为什么？第一，在过去的案例当中，法不溯及既往，所以你调整量刑空间，并不会让旧案买方发得更重，也不会更不利于解救。第二，在未来的案例当中，双方都应该去解救。如果这个女孩、妇女或儿童能够被解救，最好的方式不是在让她进入之后怎么让她更好地生活，而是通过重刑的方式，根本不让她进入这个地方。买方市场如此猖獗，我看到隔壁老李昨天上庭了，今天可以下地，那你告诉我，这种买方市场你该怎么去打击？对于受害者而言，你都是把我关起来。凭什么在一开始你关我两个月，这叫控制人身自由；可是把我后来作为性欲的工具关两个月，就不是侵犯我的人身自由？你方没有论证。对于受害者而言，这两者没有任何区别。法律作为保障所有人价值观的底线。如果法律可以告诉你：我对人权的侵害可以视而不见，对那些非人的虐待可以网开一面，那我站在这里，我方觉得非常不寒而栗。我们希望看到立法者的积极作为，让立法能够成为一把利剑，去斩断小花梅们身上的铁链，去还所有孙卓们本应该在二十年前就给他们的思念。谢谢各位。',
      'Thank you. First I must remind everyone: the opposition’s second argument, “rescue,” was never advanced after their opening. Why? First, in past cases the law does not apply retroactively, so adjusting the sentencing range will not make buyers in old cases suffer more, nor make rescue harder. Second, in future cases both buyers and sellers should be rescued. If a girl, a woman or a child is to be rescued, the best way is not to improve her life after she has entered this system, but to use severe punishment so that she never enters it at all. The buyer’s market is so rampant: I see Old Li next door in court yesterday and walking free today. Tell me, how do you strike down that market? From the victim’s perspective, you are locking me up either way. Why is it “deprivation of liberty” when you lock me up for two months at the start, but not a violation of my liberty when you later lock me up for two months as a tool for sex? You have not argued that. To the victim, there is no difference. Law is the baseline that protects everyone’s values. If the law can tell you, “I will turn a blind eye to violations of human rights; I will make an exception for inhuman abuse,” then standing here, I find it deeply chilling. We hope to see legislators act: let legislation become a sharp sword that cuts the chains from women like Xiaohuamei, and returns to all the Sun Zhuos the reunion they should have had twenty years ago. Thank you.',
    ],
  }),
};
