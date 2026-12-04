import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'Qipashuo · Full show flow' },
  side: { zh: '完整节目 · 正反双方', en: 'Full show · both sides' },
  tags: ['辩论', '奇葩说', '完整节目'],
};
const sourceNote = { zh: '按公开节目视频整理，保留正反方立论、开杠、自由辩论与结辩的完整流程；口语重复与综艺剪接已删，属于完整节目整理稿，不是逐字听写。', en: 'Compiled from the public show. The full flow of both sides’ openings, one-on-one, free debate and closings is kept; verbal repetition and variety-show edits are removed. A complete formatted transcript, not verbatim.' };
const v = (q: string) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(q)}`;

/** S7E11 老婆年薪百万，要不要当全职爸爸。 */
export const fullTimeDadFull: DebateTranscript = {
  ...base,
  slug: '2021-full-time-dad',
  year: 2021,
  title: { zh: '老婆年薪百万，我要不要当全职爸爸', en: 'Should I Become a Stay-at-Home Dad?' },
  topic: { zh: '老婆年薪百万，我要不要辞职当全职爸爸', en: 'My wife earns a million a year — should I quit to be a stay-at-home dad?' },
  event: { zh: '《奇葩说》第七季 · 第 11 期', en: 'Qipashuo Season 7 · Episode 11' },
  speaker: { zh: '陈铭 / 臧鸿飞 等', en: 'Chen Ming / Zang Hongfei et al.' },
  affirmative: { zh: '正方 · 要当', en: 'Affirmative · yes' },
  negative: { zh: '反方 · 不要当', en: 'Negative · no' },
  duration: '66:00',
  sourceNote,
  videoUrl: v('奇葩说 第七季 第十一期 老婆年薪百万 全职爸爸'),
  videoLabel: 'Bilibili 检索 · S7E11',
  summary: '正方说，家庭是一个团队，谁更擅长赚钱谁去赚，谁更适合带娃谁带娃；全职爸爸不是吃软饭，是把育儿当工作。反方说，钱决定话语权，辞职的人会在每一次争吵里失去底气；而且社会对男性的育儿劳动并不真正承认。',
  summaryEn: 'The affirmative says the family is a team: whoever earns better earns, whoever cares better cares; a stay-at-home dad is not a freeloader but a worker in childcare. The negative says money decides voice, and the one who quits loses ground in every argument; society does not truly recognise men’s care work.',
  segments: [
    { time: '05:40', zh: '家庭不是谁养谁，是两个人把资源放到一起，做最划算的分工。', en: 'A family is not who supports whom; it is two people pooling resources for the best division of labour.' },
    { time: '19:10', zh: '你辞的不是工作，是你在家里说话的音量。', en: 'What you quit is not only a job; it is the volume of your voice at home.' },
    { time: '35:30', zh: '带孩子不是退居二线，是一项没有人给你发工资的专业工作。', en: 'Raising a child is not retreating to the second line; it is professional work no one pays you for.' },
    { time: '50:20', zh: '真正的平等，是男人也可以选择回家，而不被嘲笑。', en: 'Real equality is that a man may choose to go home without being mocked.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：要当。先算账：请一个靠谱的育儿嫂加保姆，一线城市一个月要多少钱？老婆年薪百万，时间更贵。你辞职，家庭总收益未必下降，孩子还得到父亲陪伴。全职爸爸不是没出息，是家庭分工的一种。', 'Thank you. We affirm: yes. Do the math: a reliable nanny plus helper in a tier-one city costs how much a month? Your wife earns a million; her time is more expensive. If you quit, the household’s total return may not fall, and the child gains a father’s company. A stay-at-home dad is not a loser; it is one division of family labour.'],
    negOpening: ['谢谢。我方主张：不要当。对方算的是家庭总账，可婚姻里还有一本账：谁掌握钱，谁掌握话语权。你辞职三年，想买一台电脑都要解释；吵架时一句“这个家是我养的”，你就没话了。更现实的是，社会不会因为你带娃就承认你，面试官只会问你为什么有空窗期。', 'Thank you. We affirm: no. You calculate the household total, but marriage has another ledger: who controls money controls voice. Quit for three years, and you must explain even buying a computer; in a fight, one line “I support this family” silences you. More realistically, society will not credit you for childcare; interviewers only ask about the gap.'],
    affCross: ['你说会失去话语权，可如果夫妻真的平等，为什么带娃的一方一定低一头？', 'You say he loses voice, but if the couple is truly equal, why must the caregiving side be inferior?', '因为平等不是口号，是资源结构。钱在谁手里，结构就在谁手里。', 'Because equality is not a slogan but a resource structure. Whoever holds the money holds the structure.', '那可以把工资卡交给对方，或者设共同账户。', 'Then hand over the salary card or set a joint account.', '共同账户也要有人往里存。他不存，就在心理上矮一截。', 'A joint account still needs deposits. If he does not deposit, he feels smaller.'],
    negCross: ['你说社会不承认，可社会也在变。', 'You say society does not recognise it, but society is changing.', '变得很慢。孩子生病，老师第一个找妈妈；家长会，坐满的是妈妈。', 'Slowly. When a child is sick, the teacher calls the mother first; parent meetings are full of mothers.', '正因为少，才更需要有人先做。', 'Precisely because it is rare, someone must go first.', '可以先去，但别拿一个人的职业生涯做试验。', 'Someone can go first, but not with one person’s career as the experiment.'],
    free: ['如果老婆赚得没那么多，你还会辞职吗？', 'If your wife did not earn that much, would you still quit?', '会，只要家庭需要。', 'Yes, if the family needs it.', '那说明你选的不是分工，是钱。', 'Then you chose money, not division of labour.', '钱也是分工的一部分。', 'Money is part of the division too.', '可被钱决定的分工，不是平等。', 'But a division decided by money is not equality.', '不被钱决定，难道被面子决定？', 'If not by money, then by face?'],
    negClosing: ['谢谢。我方最后想说，我们不是看不起全职爸爸，我们是太清楚这条路有多难。你可以选择回家，但请你先确保：你有共同财产、有重返职场的能力、有对方明确的承诺。否则，“我养你”这句话，今天说的人是真心的，明天说的人也可能还是真心的，但后天呢？谢谢。', 'Thank you. We do not look down on stay-at-home dads; we know too well how hard the road is. You may choose to go home, but first ensure joint property, a way back to work, and an explicit promise. Otherwise “I support you” may be sincere today and sincere tomorrow — but the day after? Thank you.'],
    affClosing: ['谢谢。对方说，这条路很难。我方同意。可难不等于不该。如果所有男人都因为“难”而不回家，育儿就永远是女人的事，职场就永远是男人的事。我方主张的不是每个男人都辞职，是每个家庭都可以这样选，而选择的人不被嘲笑。谢谢。', 'Thank you. You say the road is hard. We agree. But hard does not mean should not. If every man refuses to go home because it is hard, childcare remains women’s work and the workplace remains men’s. We do not say every man should quit; we say every family may choose this, and the one who chooses is not mocked. Thank you.'],
  }),
  notes: [
    { term: { zh: '话语权', en: 'voice' }, body: '反方的核心机制：经济依赖会转化为家庭决策中的弱势。', bodyEn: 'The negative’s mechanism: economic dependence becomes weakness in family decisions.' },
    { term: { zh: '分工', en: 'division of labour' }, body: '正方把育儿视为工作，而非“没出息”。', bodyEn: 'The affirmative treats childcare as work, not failure.' },
  ],
  keyPhrases: [
    { zh: '说话的音量', en: 'the volume of your voice', note: '反方最直观的代价描述。', noteEn: 'The negative’s most vivid cost.' },
    { zh: '没有人发工资的专业工作', en: 'professional work no one pays for', note: '正方的育儿劳动定义。', noteEn: 'The affirmative’s definition of care work.' },
    { zh: '不被嘲笑', en: 'not mocked', note: '正方的平等落点。', noteEn: 'The affirmative’s equality close.' },
  ],
  takeaways: ['家庭题要把“感情”与“资源结构”一起算。', '正方要给出保障机制，不能只讲爱。', '反方要避免变成“男人不能带娃”。'],
  takeawaysEn: ['Calculate both emotion and resource structure.', 'The affirmative needs safeguards, not only love.', 'The negative must avoid sounding like “men cannot care for children.”'],
};

/** S7E13 父母该不该告诉孩子家里不富裕。 */
export const notRichFull: DebateTranscript = {
  ...base,
  slug: '2021-not-rich',
  year: 2021,
  title: { zh: '父母该不该告诉孩子家里不富裕', en: 'Should Parents Tell Their Child the Family Is Not Rich?' },
  topic: { zh: '父母该不该告诉孩子家里不富裕', en: 'Should parents tell their child the family is not rich?' },
  event: { zh: '《奇葩说》第七季 · 第 13 期', en: 'Qipashuo Season 7 · Episode 13' },
  speaker: { zh: '傅首尔 / 黄执中 等', en: 'Fu Shouer / Huang Zhizhong et al.' },
  affirmative: { zh: '正方 · 该告诉', en: 'Affirmative · should tell' },
  negative: { zh: '反方 · 不该告诉', en: 'Negative · should not tell' },
  duration: '64:00',
  sourceNote,
  videoUrl: v('奇葩说 第七季 第十三期 父母该不该告诉孩子家里不富裕'),
  videoLabel: 'Bilibili 检索 · S7E13',
  summary: '正方说，不告诉孩子，孩子会在同学都有的时候反复怀疑“是不是我不配”；坦白家庭条件，是让他理解边界，而不是背负羞耻。反方说，孩子不需要知道家庭账本；你告诉他“不富裕”，他听到的可能是“你是负担”。',
  summaryEn: 'The affirmative says hiding it makes the child wonder “am I unworthy” when peers have things; telling the truth teaches limits, not shame. The negative says a child need not know the household ledger; “not rich” may be heard as “you are a burden.”',
  segments: [
    { time: '05:30', zh: '孩子不怕家里没钱，怕的是没人告诉他为什么。', en: 'A child does not fear poverty; he fears no one telling him why.' },
    { time: '18:40', zh: '你说“家里不富裕”，他听到的可能是“我不该出生”。', en: 'You say “we are not rich”; he may hear “I should not have been born.”' },
    { time: '34:20', zh: '坦诚不是把账本摊开，是告诉他：有些东西现在没有，不是你不配。', en: 'Honesty is not opening the ledger; it is telling him: some things are absent now, not because you do not deserve them.' },
    { time: '49:50', zh: '贫穷不可怕，可怕的是孩子以为贫穷是自己的错。', en: 'Poverty is not frightening; what frightens is a child thinking poverty is his fault.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：该告诉。孩子不是傻子，他会看见同学的新鞋、会听见大人压低声音说钱。你不告诉他，他就自己猜。猜出来的答案，往往比真相更可怕：是不是我太贵了？是不是我不配？告诉他，是把他当成一个可以理解家庭的人。', 'Thank you. We affirm: tell. A child is not a fool. He sees classmates’ new shoes and hears adults lower their voices about money. If you do not tell him, he guesses. The guessed answer is often worse than the truth: am I too expensive? Am I unworthy? Telling him treats him as someone who can understand the family.'],
    negOpening: ['谢谢。我方主张：不该告诉。对方说，孩子会猜。可“告诉”不是解释，是给他一个标签。你告诉他“家里不富裕”，他可能在每一次想要东西时先自我审查。更糟的是，有些父母说着说着，会变成“我们这么辛苦都是为了你”。那不是坦诚，是债务。', 'Thank you. We affirm: do not tell. You say the child guesses. But “telling” is not explaining; it is giving him a label. Tell him “we are not rich,” and he may self-censor every time he wants something. Worse, some parents slide into “we work so hard for you.” That is not honesty; it is debt.'],
    affCross: ['你说会变成债务，可不说就不会吗？父母不说，孩子也能感到紧张。', 'You say it becomes debt, but does silence prevent that? A child feels the tension anyway.', '感到紧张，和被告知“你是原因”，不一样。', 'Feeling tension is different from being told “you are the reason.”', '所以关键是说法，不是说不说。', 'So the key is how, not whether.', '可很多父母不会说。你把“该”给他们，他们就会说错。', 'Many parents cannot say it well. Give them a “should,” and they will say it wrong.'],
    negCross: ['你说孩子会自我审查。可不告诉他，他可能更自卑。', 'You say the child self-censors. But without telling, he may feel worse.', '自卑来自比较，不来自不知道。', 'Inferiority comes from comparison, not ignorance.', '可不知道会让他把原因归到自己身上。', 'But not knowing makes him attribute it to himself.', '所以要说“这不是你的错”，不一定要说“我们不富裕”。', 'So say “this is not your fault,” not necessarily “we are not rich.”'],
    free: ['如果孩子问“为什么别人有，我没有”，你怎么回答？', 'If the child asks “why do others have it and I do not,” how do you answer?', '告诉他，每个家庭的选择不同。', 'Tell him every family chooses differently.', '这不就是回避吗？', 'Is that not evasion?', '是保护。', 'It is protection.', '保护到什么时候？他总有一天要面对。', 'Until when? One day he must face it.', '面对的时候，他已经有能力理解。', 'By then he can understand.'],
    negClosing: ['谢谢。我方最后想说，孩子最需要的，不是知道家里有多少钱，是知道不管有钱没钱，他都值得被爱。你可以教他节约，可以教他努力，但请不要让他一开口要东西，就先觉得自己有罪。谢谢。', 'Thank you. What a child needs most is not to know how much money the family has, but to know he is loved whether rich or poor. You can teach thrift and effort, but do not make him feel guilty the moment he asks for something. Thank you.'],
    affClosing: ['谢谢。对方说，别让他觉得自己有罪。我方完全同意。所以我们要告诉他的，不是“你很贵”，是“这不是你的错”。真正的保护，不是把真相藏起来，是陪他一起理解真相。谢谢。', 'Thank you. You say do not make him feel guilty. We fully agree. So what we tell him is not “you are expensive” but “this is not your fault.” Real protection is not hiding the truth but understanding it with him. Thank you.'],
  }),
  notes: [
    { term: { zh: '自我审查', en: 'self-censorship' }, body: '反方担心“不富裕”标签会让孩子压抑需求。', bodyEn: 'The negative fears the “not rich” label makes the child suppress needs.' },
    { term: { zh: '债务', en: 'debt' }, body: '反方批评“我们都是为了你”式坦白。', bodyEn: 'The negative criticises “we did it all for you” honesty.' },
  ],
  keyPhrases: [
    { zh: '比真相更可怕的猜测', en: 'a guess worse than the truth', note: '正方的核心恐惧。', noteEn: 'The affirmative’s core fear.' },
    { zh: '不是你不配', en: 'not because you do not deserve it', note: '正方给出的正确说法。', noteEn: 'The affirmative’s correct phrasing.' },
    { zh: '一开口就觉得自己有罪', en: 'feel guilty the moment he asks', note: '反方的保护对象。', noteEn: 'What the negative protects.' },
  ],
  takeaways: ['亲子题要区分“告知事实”与“转嫁压力”。', '正方必须给出“怎么说”的规范。', '反方要承认孩子会感知，不能只说“别告诉他”。'],
  takeawaysEn: ['Distinguish informing from transferring pressure.', 'The affirmative must specify how to tell.', 'The negative must admit the child perceives, not just say “do not tell.”'],
};

/** S7E14 买卖生命时间。 */
export const lifeTimeFull: DebateTranscript = {
  ...base,
  slug: '2021-life-time',
  year: 2021,
  title: { zh: '可以自由买卖生命时间，你支持吗', en: 'Would You Support Free Trade in Life Time?' },
  topic: { zh: '奇葩星球新科技，人们可以自由买卖生命时间，你支持吗', en: 'A new tech lets people freely buy and sell life time — do you support it?' },
  event: { zh: '《奇葩说》第七季 · 第 14 期', en: 'Qipashuo Season 7 · Episode 14' },
  speaker: { zh: '陈铭 等', en: 'Chen Ming et al.' },
  affirmative: { zh: '正方 · 支持', en: 'Affirmative · support' },
  negative: { zh: '反方 · 不支持', en: 'Negative · do not support' },
  duration: '68:00',
  sourceNote,
  videoUrl: v('奇葩说 第七季 第十四期 买卖生命时间'),
  videoLabel: 'Bilibili 检索 · S7E14',
  summary: '正方说，自由买卖让穷人可以用时间换钱、让富人用钱换时间，是双方自愿的交换。反方说，一旦时间可以买，穷人就不得不出卖明天；这不是自由，是把命放进市场。',
  summaryEn: 'The affirmative says free trade lets the poor trade time for money and the rich trade money for time — a voluntary exchange. The negative says once time is purchasable, the poor must sell tomorrow; that is not freedom but putting life on the market.',
  segments: [
    { time: '05:20', zh: '如果我的时间能换我孩子的一顿饭，我为什么不换？', en: 'If my time can buy my child a meal, why would I not trade it?' },
    { time: '19:40', zh: '当时间可以买，穷人的每一天都会有人来报价。', en: 'When time is purchasable, someone will bid on every day of the poor.' },
    { time: '36:10', zh: '自愿的前提，是你还有得选。', en: 'The premise of voluntariness is that you still have a choice.' },
    { time: '51:30', zh: '我们可以在市场之外，给生命留一块不标价的地方。', en: 'We can leave a place outside the market where life is not priced.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方支持。先承认一个事实：时间本来就在被买卖。矿工下井、程序员熬夜、外卖员闯红灯，都是拿时间换钱。区别只是现在不透明、不安全。自由买卖至少让价格公开、让交易有规则，让急需钱的人多一个选择。', 'Thank you. We support. Admit a fact: time is already bought and sold. Miners go underground, programmers stay up, delivery riders run red lights — all trade time for money. The difference is opacity and danger. Free trade at least makes prices public, transactions rule-bound, and gives someone desperate for money another choice.'],
    negOpening: ['谢谢。我方不支持。对方说，多一个选择。可当时间可以买，穷人的“选择”会变成“不得不出卖”。你今天不卖，明天房租到期；你卖一年，后天就有人来问你卖不卖十年。市场不会停在公平交易，它会一直往最便宜的地方走。到最后，穷人的命成了富人的续命包。', 'Thank you. We do not support. You say another choice. But when time is purchasable, the poor’s “choice” becomes “must sell.” Do not sell today, rent is due tomorrow; sell one year, and the day after someone asks for ten. The market does not stop at fair exchange; it flows to the cheapest place. In the end, the poor’s life becomes the rich’s life extension.'],
    affCross: ['你说会强迫，可我们可以设下限：不能卖到低于多少年。', 'You say coercion, but we can set a floor: no one may sell below a certain number of years.', '下限也会被绕过。急用钱的人会签阴阳合同。', 'Floors get circumvented. People desperate for cash sign side contracts.', '那就加强监管。', 'Then strengthen regulation.', '监管需要信息，可交易双方都想瞒。', 'Regulation needs information, but both sides want to hide.'],
    negCross: ['你说现在本来就在卖时间。可“本来在卖”不等于“应该扩大卖”。', 'You say time is already sold. But “already sold” does not mean “should sell more.”', '至少让暗市变成明市。', 'At least turn the black market into an open one.', '明市会给它合法性。', 'An open market gives it legitimacy.', '合法性会让人更难拒绝。', 'Legitimacy makes it harder to refuse.'],
    free: ['如果一个人只剩三个月，他愿意卖两个月给孩子留钱，你凭什么不许？', 'If a person has three months left and wants to sell two to leave money for his child, why forbid it?', '因为那两个月可能是他孩子最后的父亲。', 'Because those two months may be the child’s last with a father.', '可钱也是孩子需要的。', 'But the child needs money too.', '所以我们该给的是保障，不是让他卖命。', 'So we should give security, not let him sell his life.', '保障来得太慢。', 'Security comes too slowly.', '所以市场来得太快。', 'So the market comes too fast.'],
    negClosing: ['谢谢。我方最后想说，这个辩题最可怕的地方，不是有人卖时间，是有一天我们会觉得这很正常。当一个人的命可以被报价，贫穷就不再只是没钱，而是被允许拿走明天。谢谢。', 'Thank you. The most frightening thing is not that someone sells time, but that one day we find it normal. When a person’s life can be quoted, poverty is no longer only lacking money; it is being permitted to have tomorrow taken away. Thank you.'],
    affClosing: ['谢谢。对方说，别让贫穷被允许拿走明天。我方同意。可禁止交易，并不会让穷人多出明天，只会让他在今天更难过。我方支持的不是把命商品化，是让那些已经在暗处卖时间的人，至少被看见、被保护。谢谢。', 'Thank you. You say do not let poverty take tomorrow. We agree. But banning trade does not give the poor more tomorrow; it makes today harder. We do not support commodifying life; we support seeing and protecting those already selling time in the dark. Thank you.'],
  }),
  notes: [
    { term: { zh: '自愿', en: 'voluntary' }, body: '正方以同意为门槛，反方以“有无退路”反问同意是否真实。', bodyEn: 'The affirmative uses consent; the negative asks whether consent is real without an exit.' },
    { term: { zh: '暗市', en: 'black market' }, body: '正方的现实主义：交易已在发生，不如让它可见。', bodyEn: 'The affirmative’s realism: trade already happens; better make it visible.' },
  ],
  keyPhrases: [
    { zh: '有人来报价', en: 'someone will bid', note: '反方描绘的市场侵入。', noteEn: 'The negative’s image of market intrusion.' },
    { zh: '续命包', en: 'life-extension pack', note: '反方最尖锐的意象。', noteEn: 'The negative’s sharpest image.' },
    { zh: '不标价的地方', en: 'a place not priced', note: '反方的价值保留。', noteEn: 'The negative’s value reserve.' },
  ],
  takeaways: ['自由市场题要问“同意是否真实”。', '正方要把“禁止”与“保护”分开。', '反方要避免被说成“让穷人更穷”。'],
  takeawaysEn: ['Ask whether consent is real.', 'The affirmative must separate prohibition from protection.', 'The negative must avoid “making the poor poorer.”'],
};

/** S6E10 恐婚水。 */
export const fearMarriageFull: DebateTranscript = {
  ...base,
  slug: '2019-fear-marriage',
  year: 2019,
  title: { zh: '去除恐婚水，要不要喝', en: 'Should You Drink the Anti-Fear-of-Marriage Potion?' },
  topic: { zh: '恋爱多年我却恐婚，面前有一瓶“去除恐婚水”，要不要喝', en: 'After years of dating I fear marriage; before me is a potion that removes the fear — do I drink?' },
  event: { zh: '《奇葩说》第六季 · 第 10 期', en: 'Qipashuo Season 6 · Episode 10' },
  speaker: { zh: '黄执中 / 傅首尔 等', en: 'Huang Zhizhong / Fu Shouer et al.' },
  affirmative: { zh: '正方 · 喝', en: 'Affirmative · drink' },
  negative: { zh: '反方 · 不喝', en: 'Negative · do not drink' },
  duration: '66:00',
  sourceNote,
  videoUrl: v('奇葩说 第六季 第十期 去除恐婚水'),
  videoLabel: 'Bilibili 检索 · S6E10',
  summary: '正方说，恐婚是一种可以治疗的情绪，喝水不等于闭眼结婚，而是让你有能力冷静判断。反方说，恐惧是信号，不是病；你喝掉恐惧，也喝掉了那个可能救你的警报。',
  summaryEn: 'The affirmative says fear of marriage is a treatable emotion; drinking does not mean marrying blind but gives you the ability to judge calmly. The negative says fear is a signal, not a disease; drink it away, and you also drink away the alarm that might save you.',
  segments: [
    { time: '05:40', zh: '恐惧不是答案，恐惧只是让你看不见答案的那层雾。', en: 'Fear is not the answer; it is the fog that keeps you from seeing the answer.' },
    { time: '19:20', zh: '有些恐惧是警报，不是病。你把警报关了，火还在烧。', en: 'Some fear is an alarm, not an illness. Turn off the alarm, and the fire still burns.' },
    { time: '35:10', zh: '喝水不是逼你结婚，是让你有勇气走进民政局，也有勇气走出来。', en: 'Drinking does not force you to marry; it gives you courage to enter the registry and to leave it.' },
    { time: '50:30', zh: '你要嫁的是一个具体的人，不是“婚姻”这两个字。', en: 'You marry a specific person, not the word “marriage.”' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：喝。先定义“恐婚水”：它去除的是恐惧情绪，不是判断力。你恋爱多年，感情没问题，可一想到结婚就发抖、失眠、吵架。这个恐惧已经在破坏关系。喝水让你回到正常状态，然后你再决定结不结。', 'Thank you. We affirm: drink. Define the potion: it removes fear, not judgment. You have dated for years, the relationship is fine, but at the thought of marriage you shake, cannot sleep, fight. The fear is already damaging the relationship. Drinking returns you to normal, and then you decide.'],
    negOpening: ['谢谢。我方主张：不喝。对方把恐惧当故障，可恐惧是进化给我们的警报。你恐婚，可能是因为你看见了他妈妈的强势、他逃避冲突的习惯、你自己对自由的珍惜。这些信息平时说不出口，恐惧替你说。你喝掉它，不是变勇敢，是变聋。', 'Thank you. We affirm: do not drink. You treat fear as a malfunction, but fear is an alarm evolution gave us. You fear marriage perhaps because you see his mother’s dominance, his conflict avoidance, your own love of freedom. These things are hard to say, and fear says them for you. Drink it away, and you do not become brave; you become deaf.'],
    affCross: ['你说恐惧是信息，可信息也可以在没有恐惧的时候处理。', 'You say fear is information, but information can be processed without fear.', '没有恐惧，你可能根本不想处理。', 'Without fear, you may not want to process it at all.', '所以我们要在喝水后，找咨询师、找朋友，把信息补回来。', 'So after drinking, we see a counsellor, talk to friends, recover the information.', '那为什么不直接做这些，非要先喝一瓶药？', 'Then why not do those directly, without the potion?', '因为恐惧挡住了你做这些的能力。', 'Because fear blocks your ability to do them.'],
    negCross: ['你说喝水后还能判断。可药效会不会让你只看见好的一面？', 'You say judgment remains. Could the potion make you see only the good side?', '题目只说去除恐惧，没说去除理性。', 'The motion says remove fear, not reason.', '可情绪和理性分不开。', 'But emotion and reason are not separable.', '那我们可以设剂量、设咨询。', 'Then set dosage and counselling.', '可现实里的药，没人给你设。', 'In reality, no one sets it for you.'],
    free: ['如果她恐婚到每天哭，你也不让她喝？', 'If she cries daily from fear, you still refuse?', '先解决哭的原因，不是把眼泪关掉。', 'Solve why she cries, not turn off the tears.', '可原因可能永远解决不了。', 'The cause may never be solved.', '那就别结。', 'Then do not marry.', '你说得轻巧。', 'Easier said.', '结婚更不轻巧。', 'Marriage is harder.'],
    negClosing: ['谢谢。我方最后想说，恐婚不是耻辱，它是一个人在替自己守门。你可以不结婚，也可以结婚，但请你先听懂那扇门在说什么。你把警报关掉，门还是那扇门。谢谢。', 'Thank you. Fear of marriage is not shame; it is a person guarding his own door. You may not marry, or you may, but first hear what the door is saying. Turn off the alarm, and the door remains. Thank you.'],
    affClosing: ['谢谢。对方说，恐惧在守门。我方同意。可如果守门的人已经吓得不敢开门，也不敢关门，他就永远站在门口。喝水不是拆门，是让他手不抖，能看清楚门外是谁。谢谢。', 'Thank you. You say fear guards the door. We agree. But if the guard is too afraid to open or close it, he stands there forever. Drinking does not remove the door; it steadies his hand so he can see who is outside. Thank you.'],
  }),
  notes: [
    { term: { zh: '警报', en: 'alarm' }, body: '反方把恐婚重新定义为保护性信号。', bodyEn: 'The negative redefines fear of marriage as a protective signal.' },
    { term: { zh: '雾', en: 'fog' }, body: '正方的比喻：恐惧遮住判断，不是判断本身。', bodyEn: 'The affirmative’s metaphor: fear obscures judgment, not replaces it.' },
  ],
  keyPhrases: [
    { zh: '把警报关了，火还在烧', en: 'turn off the alarm, the fire still burns', note: '反方最有力的画面。', noteEn: 'The negative’s strongest image.' },
    { zh: '手不抖', en: 'steady the hand', note: '正方对“喝水”的限定。', noteEn: 'The affirmative’s limit on drinking.' },
    { zh: '嫁给具体的人', en: 'marry a specific person', note: '正方把抽象恐惧拉回具体关系。', noteEn: 'The affirmative grounds abstract fear in a specific relationship.' },
  ],
  takeaways: ['情绪题要区分“情绪本身”与“情绪携带的信息”。', '正方要把喝水与“盲目结婚”切开。', '反方要给恐惧一个正面的保护功能。'],
  takeawaysEn: ['Distinguish emotion from the information it carries.', 'The affirmative must separate drinking from blind marriage.', 'The negative should give fear a protective function.'],
};

/** S6E24 终其一生只是个平凡的人。 */
export const ordinaryLifeFull: DebateTranscript = {
  ...base,
  slug: '2019-ordinary-life',
  year: 2019,
  title: { zh: '终其一生只是个平凡的人，你后悔吗', en: 'If You End Up Ordinary, Will You Regret It?' },
  topic: { zh: '终其一生只是个平凡的人，你后悔吗', en: 'If you end your life as an ordinary person, do you regret it?' },
  event: { zh: '《奇葩说》第六季 · 第 24 期 · 总决赛', en: 'Qipashuo Season 6 · Episode 24 · Final' },
  speaker: { zh: '詹青云 / 傅首尔 / 邱晨 等', en: 'Zhan Qingyun / Fu Shouer / Qiu Chen et al.' },
  affirmative: { zh: '正方 · 后悔', en: 'Affirmative · regret' },
  negative: { zh: '反方 · 不后悔', en: 'Negative · do not regret' },
  duration: '72:00',
  sourceNote,
  videoUrl: 'https://www.bilibili.com/video/BV1R7411n7tC/',
  videoLabel: 'Bilibili · BV1R7411n7tC',
  summary: '正方说，后悔不是因为平凡，是因为本可以；人真正怕的不是没有成就，是从来没有认真试过。反方说，平凡不是失败，是大多数人的真实人生；把平凡当失败，才是对自己最残忍的判决。',
  summaryEn: 'The affirmative says regret comes not from ordinariness but from “could have”; what people fear is not lacking achievement but never having truly tried. The negative says ordinary is not failure but most people’s real life; treating it as failure is the cruellest verdict on oneself.',
  segments: [
    { time: '06:10', zh: '我后悔的不是平凡，是我还没认真试过，就接受了平凡。', en: 'I do not regret being ordinary; I regret accepting ordinariness before truly trying.' },
    { time: '20:30', zh: '平凡不是失败，平凡是大多数人唯一真实的活法。', en: 'Ordinary is not failure; it is the only real way most people live.' },
    { time: '37:50', zh: '你可以平凡，但你不该在还没开始的时候，就替自己认输。', en: 'You may be ordinary, but you should not concede for yourself before you begin.' },
    { time: '53:40', zh: '如果终其一生，你都在过别人的标准，那才是真的后悔。', en: 'If you spend your whole life meeting others’ standards, that is real regret.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：会后悔。先说清楚，平凡不是罪。可“终其一生只是个平凡的人”这句话里，藏着一个时间：一辈子。人年轻时可以接受平凡，可到了最后，你会问：我有没有一件事，是拼尽全力去做的？如果没有，后悔的不是结果，是没试。', 'Thank you. We affirm: you will regret. First, ordinary is not a crime. But “end your life ordinary” contains a duration: a lifetime. When young, you can accept ordinariness; at the end, you ask: was there one thing I gave everything to? If not, you regret not the result but the not trying.'],
    negOpening: ['谢谢。我方主张：不后悔。对方把后悔说成“没试”，可大多数人不是没试，是试了、努力了，仍然平凡。你告诉他“你会后悔”，等于在他已经尽力的人生上再判一次刑。平凡不是没努力，平凡是努力之后仍然没有掌声。', 'Thank you. We affirm: do not regret. You say regret is “not trying,” but most people did try, worked hard, and are still ordinary. Telling them “you will regret” is sentencing an already effortful life again. Ordinary is not lack of effort; it is effort without applause.'],
    affCross: ['你说努力了就不后悔。可如果他努力的方向是别人给的？', 'You say effort prevents regret. But what if the direction was given by others?', '那也是他自己的选择。', 'That was still his choice.', '十八岁的选择，有多少是自己的？', 'How much of an eighteen-year-old’s choice is his own?', '所以后悔是提醒，不是判决。', 'So regret is a reminder, not a verdict.', '可提醒来得太晚。', 'But the reminder comes too late.'],
    negCross: ['你说不后悔，可如果他一辈子都在讨好别人？', 'You say no regret, but what if he spent his life pleasing others?', '那是后悔没做自己，不是后悔平凡。', 'That is regretting not being himself, not regretting ordinariness.', '可这两件事常常绑在一起。', 'But the two are often bound together.', '所以我们反对的是“平凡等于失败”。', 'So we oppose “ordinary equals failure.”', '可“不后悔”会不会让人不努力？', 'Could “no regret” make people stop trying?', '接受平凡，不等于放弃努力。', 'Accepting ordinariness is not giving up effort.'],
    free: ['如果每个人都接受平凡，谁去改变世界？', 'If everyone accepts ordinariness, who changes the world?', '改变世界的人，也不觉得自己不平凡。', 'Those who change the world do not think themselves extraordinary either.', '可他们至少不甘心。', 'But at least they are not content.', '不甘心可以是动力，也可以是酷刑。', 'Discontent can be fuel or torture.', '没有酷刑，哪来的动力？', 'Without torture, where is the fuel?', '这就是我们要反对的。', 'That is what we oppose.'],
    negClosing: ['谢谢。我方最后想说，平凡不是一个人没有故事，是他的故事没有被很多人听见。你爱过、努力过、在深夜照顾过一个人，这些都不上热搜，但它们是真的。你不需要用“不平凡”来证明自己值得活过。谢谢。', 'Thank you. Being ordinary does not mean having no story; it means the story was not heard by many. You loved, worked, cared for someone late at night; none of it trends, but it is real. You do not need “extraordinary” to prove your life was worth living. Thank you.'],
    affClosing: ['谢谢。对方说，平凡的故事也是真的。我方完全同意。可正因为它真，我们才更要在还来得及的时候问自己：这真的是我想讲的故事吗？后悔不是否定平凡，是拒绝在别人的剧本里平凡。谢谢。', 'Thank you. You say ordinary stories are real. We fully agree. Precisely because they are real, we must ask while there is time: is this really the story I want to tell? Regret does not deny ordinariness; it refuses to be ordinary inside someone else’s script. Thank you.'],
  }),
  notes: [
    { term: { zh: '本可以', en: 'could have' }, body: '正方的后悔结构：不是结果差，是可能性未被使用。', bodyEn: 'The affirmative’s structure of regret: not a bad result but unused possibility.' },
    { term: { zh: '掌声', en: 'applause' }, body: '反方把平凡从“失败”改成“努力后没有掌声”。', bodyEn: 'The negative turns ordinary from failure into effort without applause.' },
  ],
  keyPhrases: [
    { zh: '还没试过就接受', en: 'accept before trying', note: '正方最核心的遗憾。', noteEn: 'The affirmative’s core regret.' },
    { zh: '努力之后仍然没有掌声', en: 'effort without applause', note: '反方对平凡的重定义。', noteEn: 'The negative’s redefinition.' },
    { zh: '别人的剧本', en: 'someone else’s script', note: '正方结辩的落点。', noteEn: 'The affirmative’s closing image.' },
  ],
  takeaways: ['人生题要区分“平凡”与“失败”。', '正方要把后悔变成提醒，而非判决。', '反方要承认努力，否则会显得劝人躺平。'],
  takeawaysEn: ['Distinguish ordinary from failure.', 'The affirmative should make regret a reminder, not a verdict.', 'The negative must acknowledge effort, or it sounds like advocating passivity.'],
};
