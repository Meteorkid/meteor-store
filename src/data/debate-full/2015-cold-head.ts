import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { stage, turn } from './helpers';

/**
 * 2015 国际华语辩论邀请赛决赛：台湾大学 vs 东吴大学。
 *
 * 2026-12-06 按赛事全场视频（Bilibili av3279731）重新离线转写、逐段校对，
 * 替换此前与现场论证不符的整理稿。原视频 1:47:10，辩论本体约 00:00–51:12。
 */
export const coldHeadFull: DebateTranscript = {
  slug: '2015-cold-head-warm-heart',
  year: 2015,
  date: '2015-11-22',
  title: { zh: '当代社会更需要冷头脑／热心肠', en: 'Does Modern Society Need a Cool Head or a Warm Heart?' },
  topic: { zh: '当代社会更需要冷头脑／热心肠', en: 'Modern society needs a cool head / a warm heart more' },
  event: { zh: '2015 国际华语辩论邀请赛 · 决赛', en: '2015 International Chinese Debate Invitational · Final' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '台湾大学 vs 东吴大学', en: 'National Taiwan University vs Soochow University' },
  team: { zh: '台湾大学 vs 东吴大学', en: 'National Taiwan University vs Soochow University' },
  duration: '51:12',
  format: 'full',
  excerpt: false,
  affirmative: { zh: '正方 · 台湾大学 · 当代社会更需要冷头脑', en: 'Affirmative · National Taiwan University · modern society needs a cool head more' },
  negative: { zh: '反方 · 东吴大学 · 当代社会更需要热心肠', en: 'Negative · Soochow University · modern society needs a warm heart more' },
  formatLabel: { zh: '2015 新国辩 · 4v4 完整全场', en: '2015 New Guobian · full 4v4 debate' },
  sourceNote: {
    zh: '据 2015 国际华语辩论邀请赛决赛全场视频（Bilibili av3279731，1:47:10；辩论本体约 03:00–51:12）离线转写整理。已校正人名、术语、口头重复和明显识别错误；删去主持串场、计时提示、评委点评与颁奖环节。正反双方从一辩陈词到四辩结辩的论证顺序保留，抢话与重复有压缩，属于完整赛制整理稿，不是出版级逐字稿；引用请以原视频为准。',
    en: 'Transcribed and edited from the full match video of the 2015 International Chinese Debate Invitational final (Bilibili av3279731, 1:47:10; about 03:00–51:12 of debate). Names, terms, verbal repetition and obvious recognition errors were corrected; host talk, time signals, judges’ remarks and the award ceremony were removed. The order from first constructives to fourth-speaker closings is preserved. Crosstalk and repetition are compressed; this is a complete formatted transcript, not a publishing-grade verbatim record. Check the original video for quotation.',
  },
  summary:
    '2015 新国辩决赛，台湾大学夺冠，东吴大学四辩张哲耀获最佳辩手。正方从贝克“风险社会”与鲍曼“挂钉社群”出发，主张复杂风险与短暂热潮使社会更缺冷头脑；反方从亚当·斯密的自私人性与全球贫富差距出发，主张热心肠才是稀缺的起点，且真正的热心会逼人长出冷头脑。自由辩论围绕贫富差距、ISIS、禁酒令、孟山都与雀巢展开，最后收束到“社会要不要多一些愿意为陌生人吃亏的傻子”。',
  summaryEn:
    'National Taiwan University won the 2015 New Guobian final; Soochow University fourth speaker Zhang Zheyao was named best debater. The affirmative drew on Beck’s “risk society” and Bauman’s “peg communities” to argue that complex risks and fleeting enthusiasms leave society short of cool heads. The negative drew on Adam Smith’s self-interested human nature and global inequality to argue that a warm heart is the scarce starting point, and that genuine warmth forces people to grow a cool head. The free debate ranged over poverty, ISIS, Prohibition, Monsanto and Nestlé, closing on whether society needs more “fools” willing to take a loss for strangers.',
  tags: ['新国辩', '台湾大学', '东吴大学', '张哲耀', '2015', '完整全场'],
  videoUrl: 'https://www.bilibili.com/video/av3279731/',
  videoLabel: 'Bilibili · 2015 新国辩决赛全场',
  stages: [
    stage(
      'opening-aff',
      'opening',
      '正方立论',
      'Affirmative opening',
      '正方一辩陈词',
      'Affirmative first speaker: constructive',
      '3:30',
      [
        turn(
          'aff',
          `谢谢主席，各位好。热心肠的人有很直觉的道德观，遇到不公不义的事情会立刻挺身而出；冷头脑的人头脑冷静，想清楚之后再做行动。回到辩题，我们要清楚当代社会面临怎样的处境，才知道我们更需要热心肠还是冷头脑。

德国社会学家贝克指出，随着科技进步，人类扩大了对自然世界与社会生活的干预，带来无比的风险，使当代社会进入所谓的“风险社会”。风险突破时空界限，难以计算，常常超出事前预警能力，产生无法弥补的灾害。2008 年英国女王视察伦敦政经学院时问教授：为什么当初没有人预测到金融危机？不久，英国一批最顶尖的经济学家写了一封长达三页的信向女王解释：对不起，由于国际专业人士的集体失误，忽略了系统性风险，所以没有预测到。光是一个金融问题，就令全球专家措手不及；何况当代还面临全球变暖、恐怖主义、核能危机、贫富不均等综合复杂的问题。

另外，社会学家鲍曼提出“挂钉社群”理论：当人们摆脱束缚、个体化带来的流动性成为当代社会的结构特征，或许可以通过社会仪式形成连带，但这样的年代必然短暂。人们从不缺乏热情，所以迅速集结成各种热潮，不久又散去，追求下一个热潮、下一个名牌、下一个议题。这是当代社会流动的特性。

基于风险社会与个体快速流动两个特性，我方论证：

第一，当代社会的个体化现象养成人们追求热潮的习性，社会其实不缺乏热心肠的快速集结。网络时代大量信息刺激容易激发同理心。去年太阳花运动，网络号召快速集结许多彼此认识的人，互相帮忙、自愿提供资源、付出时间、走向街头。但网络过度刺激也造成人肉搜索：2013 年广东一名少女被老板怀疑偷窃，老板在网上抱怨后，少女迅速被热心网友人肉搜索，不堪指指点点而跳河自杀。

第二，当代社会面临政治、经济、生态、伦理等问题，必须更谨慎地面对复杂风险。传染病怎么防治？核灾怎么应变？都要靠冷头脑分析，热心肠反而可能帮倒忙。台湾曾发生江国庆冤案：民众看到小女孩遭到奸杀，群情激愤、舆论沸腾，迫使当局加速破案，用非法手段逼供并快速枪决，造成不可挽回的冤狱。发生恐怖攻击时，法国民众第一时间上街示威，要求强力打击恐怖组织，却忽略西方帝国主义长期扶持中东独裁政权的历史因素；今天的恐怖攻击只是昨天的历史共业。冤冤相报何时了？如果缺乏冷头脑判断，热心肠的呼吁只会造成下一个巴黎。

综上，当代社会个体化、快速流动，人人都是热血青年；但真实社会不像少年漫画，热血只会造成流血，冷静才能看透真相。所以当代社会更需要冷头脑。谢谢。`,
          `Thank you, Chair. Hello, everyone. A warm-hearted person has an immediate moral intuition and rushes forward when he sees injustice; a cool-headed person stays calm, thinks it through, and then acts. To answer the motion, we must first understand the condition of modern society.

The German sociologist Ulrich Beck points out that as technology advances, human beings expand their intervention in nature and social life, producing enormous risks and turning modern society into a “risk society.” Risks cross the boundaries of time and space, resist calculation, exceed our early-warning capacity, and often cause irreversible damage. In 2008, Queen Elizabeth visited the London School of Economics and asked the professors: why did no one foresee the financial crisis? Soon afterward, a group of Britain’s leading economists wrote a three-page letter to the Queen: we are sorry; because the international professional community collectively failed and ignored systemic risk, we did not predict it. One financial problem alone left the world’s experts flat-footed, let alone the combined problems of global warming, terrorism, nuclear crisis and inequality.

The sociologist Zygmunt Bauman proposes the idea of “peg communities”: when people are released from old bonds, the mobility produced by individualization becomes a structural feature of modern society. Solidarity may be summoned by social ritual, but such moments are necessarily brief. People are never short of enthusiasm: they gather quickly around a cause, disperse, and move on to the next trend, the next brand, the next issue. That is the mobility of modern society.

From these two features — risk society and fluid individualism — we argue:

First, individualization trains people to chase fashions and fleeting causes; society is not short of warm hearts that can be mobilized quickly. The internet bombards us with stimuli that easily trigger empathy. Last year’s Sunflower Movement gathered, through online calls, many people who knew one another, volunteering resources and time and taking to the streets. But the same overload also produces online manhunts. In 2013, in Guangdong, a girl was suspected by her boss of theft; after the boss complained online, warm-hearted netizens quickly tracked her down, and she jumped into a river and died under the pointing and gossip.

Second, modern society faces political, economic, ecological and ethical problems that require cautious handling of complex risk. How do we prevent epidemics? How do we respond to a nuclear disaster? These require a cool head; a warm heart may make things worse. Taiwan’s Jiang Guoqing case is an example: after a young girl was raped and murdered, public outrage boiled over, the authorities were pressed to solve the case quickly, extracted a confession by illegal means, and executed him — an irreversible wrongful death. After terrorist attacks, passionate French citizens took to the streets demanding a hard strike against terrorist organizations, while ignoring the history of Western imperialism’s long support for dictatorial regimes in the Middle East. Today’s terrorism is yesterday’s historical karma. When does the cycle of revenge end? Without a cool head, the call of a warm heart only produces the next Paris.

In sum, modern society is individualized and fast-moving; everyone is a hot-blooded youth. But real society is not a shonen manga: hot blood only draws blood; calmness sees the truth. Modern society therefore needs a cool head more. Thank you.`,
        ),
      ],
    ),
    stage(
      'opening-neg',
      'opening',
      '反方立论',
      'Negative opening',
      '反方一辩陈词',
      'Negative first speaker: constructive',
      '4:00',
      [
        turn(
          'neg',
          `谢谢主席，各位好。所谓的冷头脑，指的是理智思考、工具理性、冷静分析；所谓的热心肠，指的是社会关怀、急公好义、古道热肠。两者都是我们要追求的价值；当代社会更需要哪一个，就要先了解当代社会的性质。

从普遍人性来看，自私自利是与生俱来的本能。我们总是容易高估自己的需求与付出，低估别人的感受与痛苦。亚当·斯密在《道德情操论》里有一个例子：当听到远方有一亿陌生人死于大地震，一般人当然非常同情，可是表示哀悼过后，晚上还是会安然入睡，因为那离你太遥远；但如果是你需要动手术切除小指头，保证你会彻夜难眠。一个陌生人的死跟你的小指头比，好像那么渺小。正常人临睡前挂念的是小指头，人就是难以待人如己。

再从时代特征来看，社会不公、贫富不均古已有之，于今为烈。经济全球化之后，瑞士信贷银行报告指出，贫富差距恶化已经空前未有：全球最富的 1% 人口拥有全球一半的财富，较贫穷的 50% 人口只拥有 1%。强国财团日进斗金，弱国百姓三餐不济。雀巢公司在象牙海岸拥有超过十万童工，他们没有工资、缺乏食物、睡在工地、超时劳动，许多人还没有长大就过劳死；反观富裕的美国，却浪费了四成食物。当代社会就是这样生活两极化，朱门酒肉臭，路有冻死骨。

当代社会之所以更需要热心肠，理由有二：

第一，两种价值我们当然都需要，但要比较需要追求哪一种。我方认为要提倡追求热心肠。因为一个人就算再笨，也知道变聪明是有利可图的，会自动去追求冷头脑，甚至追求金头脑；可是急公好义、古道热肠往往是自讨苦吃。天下熙熙皆为利来，天下攘攘皆为利往；如果不积极鼓励，恻隐之心就会变成利欲熏心。

第二，头脑过冷、心肠过热当然都有流弊；但太热会盲动、鲁莽，太冷才会唯利是图、压迫他人、对社会冷漠。心肠过热比较容易降温，头脑过冷却很难升温。热心肠有两种平衡机制可以抑制过热：一是人的自私与懒惰，在你热血行动之前，小恶魔会在耳边说“干嘛管他，反正跟我没关系”，这恰好平衡掉热心肠的盲动；第二，一个人如果热心公益，他自己也会明白要救助社会，冷头脑不可或缺，于是会努力锻炼自己的冷头脑，避免盲动。像史怀哲 25 岁发愿到非洲行医，历时多年学成医术才成行。反观冷头脑，如果过冷、自私，不会帮他悬崖勒马，反而会推波助澜；工具理性不能抑制工具理性作恶。过冷的结果，不是对远方的苦难充耳不闻，就是像雀巢公司一样有效率地残害无辜。这怎么会是我们所乐见的呢？谢谢。`,
          `Thank you, Chair. Hello, everyone. A cool head means rational thought, instrumental reason and calm analysis; a warm heart means social concern, a readiness to act for justice, and generosity. Both are values we pursue. To know which modern society needs more, we must understand the nature of modern society.

In universal human nature, selfishness is an innate instinct. We tend to overestimate our own needs and sacrifices and underestimate others’ feelings and pain. Adam Smith gives an example in The Theory of Moral Sentiments: when we hear that a hundred million strangers have died in an earthquake far away, we naturally feel sympathy, but after expressing our condolences we sleep soundly, because it is so remote. Yet if you need surgery to remove your little finger, you will be awake all night. The death of a stranger seems tiny next to your little finger. What normal people worry about before sleep is the little finger; human beings find it hard to love others as themselves.

Look at the character of the age. Social injustice and inequality are ancient, but worse today. After economic globalization, a Credit Suisse report found inequality worse than ever: the richest one percent own half the world’s wealth, while the poorer fifty percent own one percent. Strong nations’ conglomerates earn daily fortunes; weak nations’ people cannot afford three meals. Nestlé has over a hundred thousand child labourers in Ivory Coast: no wages, little food, sleeping on the work site, working overtime, many dying of exhaustion before adulthood. Meanwhile wealthy America wastes forty percent of its food. Modern society is polarized: meat rots behind rich doors while frozen bodies lie in the street.

Modern society needs a warm heart more, for two reasons.

First, we need both values, but we must ask which one should be pursued. We say warmth. Even a fool knows it pays to be smart and will pursue a cool head, even a “golden head.” But acting for justice and helping others usually costs you. Everyone comes for profit and goes for profit; unless we actively encourage warmth, the heart of compassion will turn into greed.

Second, both a too-cold head and a too-hot heart have abuses, but a hot heart acts rashly and recklessly, while a cold head becomes mercenary, oppressive and indifferent. A hot heart is easier to cool; a cold head is very hard to warm. Warmth has two balancing mechanisms. One is our selfishness and laziness: before you act on hot blood, a little demon whispers, “Why bother? It’s none of your business,” and that balances rashness. The other is that a person who cares for the public good understands that a cool head is indispensable to helping society, so he trains his cool head to avoid blind action. Albert Schweitzer vowed at twenty-five to go to Africa to practise medicine, and spent years acquiring a medical degree before he could go. A cold head, by contrast, will not pull itself back from selfishness; it pushes itself forward. Instrumental reason cannot restrain instrumental reason. The result of excessive coldness is either deafness to distant suffering or, like Nestlé, efficient harm to the innocent. Is that what we want? Thank you.`,
        ),
      ],
    ),
    stage(
      'cross-one',
      'cross',
      '质询一',
      'Cross-examination I',
      '反方四辩质询正方一辩 · 正方四辩质询反方一辩',
      'Negative fourth questions affirmative first; affirmative fourth questions negative first',
      '9:00',
      [
        turn('neg', '先厘清定义：您说热心肠，指的是受到强烈的道德感、正义感驱动而去行动，对不对？', 'Let us clarify the definition. When you say a warm heart, you mean acting under a strong sense of morality or justice, correct?'),
        turn('aff', '是，热心肠不是普通的心理驱动力，而是被道德感、正义感驱动。', 'Yes. A warm heart is not an ordinary psychological drive; it is driven by a sense of morality and justice.'),
        turn('neg', '那您告诉大家“当今社会不缺热心肠的人”，举的却是追热潮、赶流行的心态。这跟热心肠有什么关系？', 'You tell us society does not lack warm-hearted people, but your examples are people chasing trends and fashions. What does that have to do with a warm heart?'),
        turn('aff', '网络上看到不义之事，乡民因为正义感想帮忙，这就是热心肠；问题在于这种热心很容易被点燃，也很容易散去。', 'When people see injustice online and want to help because of a sense of justice, that is a warm heart. The problem is that this warmth is easily ignited and easily dispersed.'),
        turn('neg', '所以您要做的是人数比较：热心肠的人很多，冷头脑的人很少。您做了这个比较吗？', 'So you need a numerical comparison: many warm-hearted people, few cool-headed people. Have you made that comparison?'),
        turn('aff', '我方不是做人数的比较，而是从风险社会的逻辑论证“更需要哪一个”。热心的行动很多，但面对复杂风险，光有热心不够。', 'We are not comparing numbers. We argue from the logic of risk society which one is needed more. There is plenty of warm action, but complex risk requires more than warmth.'),
        turn('neg', '您举的江国庆、人肉搜索、太阳花、恐怖攻击，恰恰证明有太多人没有古道热肠、没有关怀社会的心，所以才需要更多热心肠，不是吗？', 'Your examples — Jiang Guoqing, online manhunts, the Sunflower Movement, terrorist attacks — precisely show that too many people lack a warm heart and social concern. So we need more warmth, don’t we?'),
        turn('aff', '不是。那些人恰恰是出于热心才聚集起来，想要解决问题；问题是他们缺乏冷头脑，热心用错了地方。人肉搜索的网友不觉得自己在作恶，他们觉得自己在伸张正义。', 'No. Those people gathered precisely out of warmth, wanting to solve problems. What they lacked was a cool head; their warmth was misdirected. The online mob did not think it was doing evil; it thought it was delivering justice.'),
        turn('neg', '那解决这些问题，是要靠冷头脑，还是冷头脑加上热心肠一起？如果两者一起最好，您凭什么说“更需要”冷头脑？', 'Then solving these problems requires a cool head, or a cool head plus a warm heart? If both together are best, why say we need the cool head more?'),
        turn('aff', '因为热心肠已经被大量生产，冷头脑却没有。风险社会里，热心的行动越多，如果没有冷头脑排序，造成的伤害越大。', 'Because warmth is already mass-produced; cool heads are not. In a risk society, the more warm action there is without a cool head to set priorities, the greater the harm.'),
        turn('aff', '换我问您：您说人性自私，所以热心肠需要被鼓励。可人也是群居动物，也有正义感、有同情心，这算不算人性？', 'Let me ask you: you say human nature is selfish, so warmth must be encouraged. But humans are also social animals with a sense of justice and compassion. Is that not also human nature?'),
        turn('neg', '算。但人性里自私的部分更强、更普遍。您看劳工为自己冷静计算的多，义工相对少，这就是自私的普遍性。', 'It is. But the selfish part is stronger and more universal. Look at how many workers calculate coolly for themselves and how few volunteer; that is the universality of selfishness.'),
        turn('aff', '那法律能不能规范自私？老板压榨员工有劳动法，危害消费者有食品安全法。如果可以，您方“人性自私所以更需要热心肠”的论证是不是被削弱了？', 'Can law regulate selfishness? There is labour law for bosses who exploit workers, food-safety law for those who harm consumers. If so, does your argument “human nature is selfish, therefore we need warmth” not weaken?'),
        turn('neg', '法律当然可以规范行为，但法律本身也要有人去制定、去推动。一个只有冷头脑、没有热心肠的人，制定出来的法律会公平吗？', 'Law can regulate behavior, but someone must make and promote the law. Will a person with only a cool head and no warm heart make a fair law?'),
        turn('aff', '法律可以出于自利而制定：我怕被打，所以制定一套大家讲道理的规则。这不需要热心肠。', 'Law can be made out of self-interest: I fear being beaten, so I make rules that let us reason together. That does not require a warm heart.'),
        turn('neg', '但您不能否认，推动一部保护弱者的法律，往往需要有人愿意为陌生人吃亏。您方把法律当成纯冷头脑的产物，太窄了。', 'But you cannot deny that promoting a law to protect the weak often requires someone willing to take a loss for strangers. You make law a pure product of the cool head; that is too narrow.'),
      ],
    ),
    stage(
      'cross-two',
      'cross',
      '陈词二与质询二',
      'Second constructives and cross',
      '正方二辩陈词、反方三辩质询 · 反方二辩陈词、正方三辩质询',
      'Affirmative second constructive and negative third cross; negative second constructive and affirmative third cross',
      '13:00',
      [
        turn(
          'aff',
          `谢谢主席。对方说冷头脑会导致自私自利，可是从上一轮质询我们已经发现，自私这件事可以通过法律解决：一个老板自私地压榨员工，我们有劳动法；他危害消费者，我们有食品安全法。

对方说热心肠有冷却机制，冷头脑没有平衡机制。可大家想一下，一个企业在做坏事的时候，也不会做得真的太坏，因为有一个平衡机制：如果我做坏人做到底，没有人会来买我的东西，没有人再相信我，我无利可图。所以这个平衡机制也不是不能比较。

对方整篇论证在偷换概念：把热心肠讲成做好事的人，把冷头脑讲成没有任何道义或道德可言。可是注意，如果对方要这样比较，我们可不可以也把热心肠说成都是没有脑袋的笨蛋？那他们自以为在帮助别人，其实也在害人。这样的比较没有意义。双方还是回归来看：都是有道德的人、都是有基本思考的人，我们比较的是“要大家多想一点”还是“多做一点”。多想一点叫冷头脑，马上去做叫热心肠。

今天的判准应该是看谁更能够解决问题。热心肠的人不一定解决问题：他们可能出于冲动，导致更不好的结果，比如人肉搜索出于正义，却造成一个人跳河身亡；因为热心肠热度很高，他做一件事可能只看到眼前、只治标，或者马上捐点钱觉得解决完了，热度又移到下一个地方，没有办法根本性地解决问题。冷头脑相反，当代社会需要解决的是结构性问题，结构性问题当然要靠思考才能进一步解决。与对方讲的小恩小惠比起来，结构性问题还是更重要。

金融风暴的例子也告诉我们：没有预测到金融风暴，就代表社会上欠缺冷头脑。所以不论是在人数比较，还是在解决问题上，我方都得证。因此当代社会更需要冷头脑。谢谢大家。`,
          `Thank you, Chair. The other side says a cool head leads to selfishness, but in the last cross we already found that selfishness can be handled by law: labour law for a boss who exploits workers, food-safety law for one who harms consumers.

You say warmth has a cooling mechanism and the cool head has no balancing mechanism. But think: even a firm doing wrong will not go all the way, because there is a balance: if I do evil to the end, no one will buy from me, no one will trust me, and I lose money. So that mechanism can also be compared.

Your whole case smuggles in a definition: warmth means people who do good, and a cool head means people with no morality at all. But if we may compare that way, may we not also say warmth means brainless fools who think they are helping while actually harming? That comparison is meaningless. Let us return to the real comparison: both sides are moral people with basic thinking; the question is whether we need people to think more or to act more. Thinking more is a cool head; acting at once is a warm heart.

The criterion should be who solves problems better. Warm-hearted people do not necessarily solve problems. Out of impulse they may make things worse: the online manhunt acted out of justice and drove a person to jump into a river. Because warmth runs hot, a person may see only the immediate symptom, donate some money, feel the problem is solved, and move to the next trend; he cannot address the root. A cool head is the opposite. What modern society must solve are structural problems, and structural problems require thought. Compared with your small charities, structural problems matter more.

The financial crisis also tells us: failure to predict it means society lacked cool heads. So whether we compare numbers or problem-solving, we win. Modern society therefore needs a cool head more. Thank you.`,
        ),
        turn('neg', '您说不要比“没头脑的好人”和“聪明的坏人”，可我们能不能比？您愿不愿意比较“没有头脑的好人”和“聪明绝顶的坏人”？', 'You say we should not compare the brainless good person with the clever villain. But can we? Are you willing to compare the brainless good person with the brilliantly clever villain?'),
        turn('aff', '我方认为这不是题目想讨论的意思。冷头脑推到极端是聪明绝顶的坏人，热心肠推到极端是没有头脑的好人；这种极端比较没有意义。', 'We do not think that is what the motion is about. Pushed to the extreme, a cool head is a brilliant villain, and warmth is a brainless good person; that extreme comparison is meaningless.'),
        turn('neg', '那我继续问：孟山都就是一个聪明绝顶的坏人，它的 25 万劳工死于非命。您能不能举一个“没有头脑的好人”造成这么大问题的例子？', 'Then let me press: Monsanto is a brilliantly clever villain; 250,000 of its workers died. Can you name one brainless good person who caused harm on that scale?'),
        turn('aff', '比如尘爆的时候，有人拿粉末性灭火器去喷，结果尘爆更大，造成更多人死亡。这也是一种例子。', 'For example, during a dust explosion, someone uses a powder extinguisher and makes the explosion worse, causing more deaths. That is one example.'),
        turn('neg', '那只是尘爆的例子，规模不能跟孟山都害 25 万人相比。您方说结构性问题只有冷头脑能解决，我问：象牙海岸的童工跟我无关，如果我只是一个冷静的经济学家或法律学者，我为什么要管他们？', 'That is only a dust explosion; it cannot compare with Monsanto harming 250,000 people. You say structural problems can be solved only by a cool head. I ask: the child labourers in Ivory Coast have nothing to do with me. If I am merely a calm economist or legal scholar, why should I care about them?'),
        turn('aff', '因为象牙海岸的劳工市场影响全世界，美国的金融风暴会影响台湾、影响中国，这本来就是联动的。', 'Because the labour market in Ivory Coast affects the whole world; America’s financial crisis affects Taiwan and China. The system is interconnected.'),
        turn('neg', '您在偷换概念。剥削弱势劳工当然有助于强国经济；我问的是，强国的经济学家或法律学者为什么要去帮助弱国劳工？', 'You are changing the subject. Exploiting weak labour certainly benefits strong economies; I ask why a strong country’s economist or legal scholar should help weak-country labourers.'),
        turn('aff', '基于道义、基于道德，也基于他们的专业素养。', 'Out of duty, out of morality, and out of their professional integrity.'),
        turn(
          'neg',
          `谢谢主席。先跟对方厘清：热心肠的定义，在首轮质询答辩之后，我们就要达成共识——热心肠指的不是一般的动力，不是那种赶流行，而是一种道义感、道德性的东西。所以对方如果只是拿普通的动力或赶流行来说，对我们而言都不是讨论的重点；对方所说的太阳花那些例子，充其量也就只是热心肠不够罢了。

第二，对方的论证逻辑是告诉我们：因为现在热心肠的人已经很多了，所以不需要了。可是当对方要拿人数跟我们比，他们又没有做出实质的比较；在人数方面，对方没有比较。

第三点，对方讲金融风暴，说要“多想想”；可是对方没有在解决方面真的要去解决问题，只说要想想。我方要用热心肠去解决金融风暴。

再来看自私的天性。从亚当·斯密到达尔文都告诉我们，人类就是有这种天生自私的天性，对方辩友其实也承认了这件事情。对方说可以靠公平的制度来解决；可是我们试想，一个只有冷头脑而没有热心肠的人，创建出来的法律制度会是公平的制度吗？如果你要创建一个公平的制度，是不是必定要有热心肠的存在？换句话说，如果你要有一个公平良好的制度来保护大家，那你必定要有热心肠，也要有冷头脑。

最后，法律的制定过程如此漫长，而且法律就是拿来保护弱者的；既然要保护弱者，那也必定要有热心肠的存在。谢谢各位。`,
          `Thank you, Chair. Let us first settle the definition with the other side. After the first cross, we should agree that a warm heart is not an ordinary drive or a fashion; it is a sense of duty and morality. So when you cite ordinary drives or trends, that is not our topic; your Sunflower examples at most show that warmth is insufficient.

Second, your logic is: because there are already many warm-hearted people, we no longer need them. But when you try to compare numbers, you make no substantive comparison. On numbers, you have not compared.

Third, you talk about the financial crisis and say we should “think more”; but you never actually solve it. You only say “think.” We want to use a warm heart to solve the financial crisis.

Now selfish human nature. From Adam Smith to Darwin, we are told that human beings are born selfish, and you concede it. You say a fair institution can solve it. But think: will a person with only a cool head and no warm heart create a fair legal system? To create a fair institution, must there not be a warm heart? In other words, if you want a fair and good institution to protect everyone, you must have both warmth and a cool head.

Finally, lawmaking is slow, and law exists to protect the weak. If it protects the weak, it must have a warm heart behind it. Thank you.`,
        ),
        turn('aff', '先确认：您方今天的判准，是“谁更能解决问题”，不是人数比较，对不对？', 'Let me confirm: your criterion today is “who solves problems better,” not a numerical comparison, correct?'),
        turn('neg', '对，我们比的是谁更能解决问题；人数不是重点。', 'Yes, we compare who solves problems better; numbers are not the point.'),
        turn('aff', '那您方把冷头脑推到“聪明绝顶的坏人”，我们是不是也可以把热心肠推到“没有头脑的笨蛋”？您方愿不愿意把“绝顶聪明的好人”也纳进来比，比如林肯？', 'Then if you push the cool head to the “brilliant villain,” may we not push warmth to the “brainless fool”? Are you willing to include the “brilliant good person,” such as Lincoln, in the comparison?'),
        turn('neg', '可以，林肯也是热心肠。但您不能只拿最好的好人比最坏的坏人，这样不公平。', 'Yes, Lincoln was also warm-hearted. But you cannot compare the best good person with the worst villain; that is unfair.'),
        turn('aff', '好，那我们都把好人和坏人纳进来。再问：热心肠是不是由自我判断、自我价值观决定的？ISIS 的圣战士也觉得自己在奉献生命，这算不算热心肠？', 'Good, then let us include both good and bad. Next: is a warm heart determined by one’s own judgment and values? ISIS fighters also think they are sacrificing their lives; is that a warm heart?'),
        turn('neg', '当然不是。我们从第一轮就说了，热心肠是基于道德和正义感，不是基于私欲。ISIS 强暴妇女、屠杀同信仰者，那不是正义，是私欲。', 'Of course not. We said from the first round: warmth is based on morality and justice, not private desire. ISIS rapes women and massacres people of its own faith; that is not justice, it is desire.'),
        turn('aff', '可对他们而言，那就是他们的正义。您用谁的正义去判断？', 'But to them, that is their justice. By whose justice do you judge?'),
        turn('neg', '用普世的道德标准，不是自封的正义。否则孟山都也可以说它在实践企业道德。', 'By universal moral standards, not self-proclaimed justice. Otherwise Monsanto could say it is practising corporate ethics.'),
        turn('aff', '那贫富差距怎么解决？靠热心肠看到穷人就给钱、看到乞丐就施舍吗？', 'Then how do you solve inequality? By warm-heartedly giving money to every poor person and alms to every beggar?'),
        turn('neg', '当然不是。要靠热心肠加上冷头脑。一个真正热心的人，会知道自己不能只凭一腔热血，会去想办法、找方法，比如史怀哲先学医再进非洲。', 'Of course not. It takes warmth plus a cool head. A truly warm person knows he cannot rely on passion alone; he finds a method. Schweitzer studied medicine before going to Africa.'),
        turn('aff', '所以最后还是要靠冷头脑想出对的方案。光有热心肠，无法解决结构性问题。', 'So in the end you still need a cool head to find the right plan. Warmth alone cannot solve structural problems.'),
        turn('neg', '但如果没有热心肠，你根本不会开始想办法。冷头脑是工具，热心肠是启动器。', 'But without warmth, you would never start looking for a way. The cool head is the tool; the warm heart is the starter.'),
      ],
    ),
    stage(
      'midpoint',
      'closing',
      '质询小结',
      'Cross summaries',
      '反方三辩小结 · 正方三辩小结',
      'Negative third and affirmative third summaries',
      '5:00',
      [
        turn(
          'neg',
          `先处理 ISIS 的例子。ISIS 强暴妇女，连同样信仰伊斯兰的反对者也屠杀，那不是为了宗教，是为了自己的私欲。他们不应该用自己的道德来论证热心肠，否则孟山都也可以说“我基于企业道德，我在为企业的道德做事”。我们会说孟山都是一个热心肠的公司吗？不会。我们谈的本来就是一个普世的道德。

对方说不要谈最坏的情况，可为什么不能谈？我们把两边最坏的情况切分得很明白：我方是没有头脑的好人，他做坏事，顶多笨；对方最坏的情形是什么？是聪明绝顶的冷头脑去做坏事。那会造成什么？孟山都让 25 万农民去自杀，雀巢想办法疏通象牙海岸的法规，让 16 万童工每天工作 16 个小时，甚至金融风暴，也是这些自私自利的聪明人弄出来的。所以在最坏的比较上，我方得证。

第二种比较，哪一者可以得到最好的情形？两边都承认，最好的情形是又有冷头脑又有热心肠。我方已经举证：如果一个人有热心肠，像史怀哲、南丁格尔，他们会去学习医术、学习统计学；为了帮助别人，他们会充实自己的涵养。可是一个单纯很聪明的人，为什么要帮助别人？对他而言，冷静分析之后，帮助别人绝对不划算。冷头脑到底为什么可以生出热心肠？对方没有继续举证。

第三，对方说所有解决问题的方法叫制度。可制度难道只有冷头脑吗？我刚讲得很清楚：象牙海岸的童工都是合法的，为什么？因为制定法案的人没有正义感，做出来的法规就是不正义的。罗尔斯说，正义的法规必须要有正义感才能制定。制定制度之后，没有热心肠，人们不遵守，也没有任何意义。多少人费尽一生心力创造出公平贸易的制度，如果在座各位不想多花那五毛钱去买公平交易的咖啡，我们又怎么帮到那些人？所以制度本来就是热心肠与冷头脑并重，而且需要热心肠来确保结果。

最后，现在这些社会问题，对方突然说只要用头脑解决；可用头脑解决，恰恰是造就这些社会问题的原因。所有资本家就是当初用了冷头脑，才造出今天世界的贫富差距。谢谢各位。`,
          `Let me deal with the ISIS example first. ISIS rapes women and massacres even those who share its Islamic faith. That is not religion; it is private desire. They should not use their own morality to argue for a warm heart, or Monsanto could say, “I act on corporate ethics; I am serving corporate ethics.” Would we call Monsanto a warm-hearted company? No. We are talking about universal morality.

You say we should not discuss the worst case, but why not? We distinguish the worst cases clearly. Our worst case is a good person without a brain; when he does harm, he is at most clumsy. Your worst case is a brilliantly clever cool head doing evil. What does that produce? Monsanto drives 250,000 farmers to suicide; Nestlé works to weaken Ivory Coast’s regulations and puts 160,000 children to work sixteen hours a day; even the financial crisis was created by these selfish clever people. So on the worst-case comparison, we win.

The second comparison: which side produces the best case? Both agree the best case is having both a cool head and a warm heart. We have shown that a person with a warm heart, like Schweitzer or Nightingale, will study medicine or statistics; to help others, they enrich their own capacities. But why would a merely clever person help others? After calm analysis, helping others is simply not cost-effective for him. How does a cool head generate a warm heart? You have not shown us.

Third, you say every solution is an institution. But are institutions only a cool head? I said clearly: the child labour in Ivory Coast is legal because the people who wrote the law lacked a sense of justice; the law they produced was unjust. Rawls says a just law must be made with a sense of justice. After the institution is made, without a warm heart, people will not obey it, and it means nothing. How many people spend their lives creating fair-trade institutions; if no one here is willing to pay that extra five cents for fair-trade coffee, how do we help those people? Institutions themselves require both warmth and a cool head, and warmth is needed to secure the result.

Finally, you suddenly say these social problems can be solved by the head alone. But solving them with the head is precisely what created them. Every capitalist used the cool head in the first place, and that is how today’s inequality was made. Thank you.`,
        ),
        turn(
          'aff',
          `谢谢主席。对方要把世界上的人分成好人和坏人，那我们就来分。

好人如果是绝顶聪明的好人，他会怎样？他是林肯，能够解放黑奴；他是马丁·路德·金，为黑人发声。如果只是一个普通的热心肠的好人，他确实可以帮助一个个案，可能扶老太太过马路；但两者能够带来的社会变革，或者能够帮助的人数，显然有差别。对方为什么不比？

你要比坏人，我也可以跟你比。女巫审判，就算比坏人也可以比，因为对一个古道热肠的人而言，他相信自己做的正是正义。你口口声声谴责 ISIS 的圣战士，我方当然也谴责；但他们是基于我们自身的价值观去判断。如果在他们的世界里，对方提倡“我们有古道热肠”，会怎么热心？路见不平，拔刀相助；在那个路见不平的圣战士眼里，西方国家就是恶棍。所以你要比坏人，怎么不比比圣战者造成的巴黎恐怖攻击，以及你方所说的重大危害？你方也没有比。

回到一个很简单的问题。对方一开始提出人性自私等等，但要注意：当今社会不只是风险社会，还是一个法治健全的社会。应该解决重大的问题，可父母会被遗弃、低收入户到底该怎么办，这些重大社会议题，法律都已经规定进去了；剩下的说穿了就是一些锦上添花、法律上的漏洞。最重要的部分如果法律都已经完成，显然它就不是今天最重要讨论的命题。谢谢大家。`,
          `Thank you, Chair. You want to divide the world into good people and bad people; let us do that.

If the good person is brilliantly clever, what does he do? He is Lincoln, who emancipates the slaves; he is Martin Luther King, who speaks for Black Americans. If he is merely an ordinary warm-hearted good person, he can indeed help one case at a time, perhaps help an old lady cross the road. But the social change they can produce, or the number of people they can help, is obviously different. Why do you refuse to compare?

If you want to compare villains, I can compare villains too. The witch trials: even villains can be compared, because a person who thinks he is warm-hearted believes he is doing justice. You keep condemning ISIS fighters; of course we condemn them too. But you judge them by our values. In their world, when you advocate “a warm heart,” what does warmth mean? Seeing injustice and drawing a sword. In the eyes of that ISIS fighter, Western countries are the villains. So if you compare villains, why not compare the Paris attacks committed by those fighters, the great harm you yourself mention? You do not compare that either.

Back to a simple point. You began with selfish human nature, but note: contemporary society is not only a risk society; it is a society with a sound legal system. Major problems — abandoned parents, what to do about low-income households — are already covered by law. What remains is, frankly, window dressing and legal gaps. If the most important part has already been completed by law, then it is obviously not the most important question for us today. Thank you.`,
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
      '7:30',
      [
        turn('aff', '请教对方：贫富不均到底要怎么靠热心肠来解决问题？', 'Let me ask: how exactly does a warm heart solve inequality?'),
        turn('neg', '显然要靠热心肠加上冷头脑一起。可我们有热心肠的人，因为热心，会知道要找方法、要有效率，自然想办法锻炼冷头脑；相反，有冷头脑的人却觉得“热心多麻烦，为什么要顾忌这么多”，冷头脑不能自然而然产生热心肠。', 'It obviously takes warmth plus a cool head. But a warm-hearted person, because he cares, knows he must find a method and be effective, so he naturally trains a cool head. A cool-headed person, by contrast, thinks “warmth is such a hassle, why worry about others,” and a cool head cannot spontaneously produce warmth.'),
        turn('neg', '再请教：您说热心肠的定义包含 ISIS，请问热心肠可以自封吗？还是要看普世道德标准？如果热心肠可以自封，那冷头脑是不是也可以自封？我明明很笨，可是在我的智力范围里，我也觉得自己绝顶聪明，这种说法你能接受吗？', 'Another question: you say the definition of warmth includes ISIS. Can warmth be self-proclaimed, or must it meet a universal moral standard? If warmth can be self-proclaimed, can a cool head be self-proclaimed too? I am plainly foolish, but within my own intellectual range I think I am brilliant. Do you accept that?'),
        turn('aff', '我方没有说 ISIS 是热心肠。我方说的是：他们自己认为自己在伸张正义。你方用普世道德去谴责，可以；但你要解决当代种族问题，靠斥责“他们是畜生、人渣、该死”就够了吗？', 'We did not say ISIS is warm-hearted. We said they think they are delivering justice. You may condemn them by universal morality, but does solving contemporary ethnic conflict consist of shouting “they are beasts, scum, they deserve to die”?'),
        turn('neg', '所以你也承认要回到普世标准。那我们就来比极端：你只有冷头脑、没有热心肠，聪明绝顶的坏人造成的孽，是不是比没有头脑、做事有点蠢的好人造成的孽更大？', 'So you agree we must return to a universal standard. Then let us compare extremes: a brilliant villain with only a cool head and no warm heart — does he not cause more harm than a foolish good person with no head?'),
        turn('aff', '没有热心肠就等于坏人吗？那叫黑心肠。你方把没有热心肠直接等同于坏人，这是偷换概念。', 'Does lacking a warm heart make someone a villain? That is a black heart. You equate “lacking warmth” with “being a villain”; that is a definitional sleight of hand.'),
        turn('neg', '好，那你的热心肠要热到什么程度？热完之后还要再加一副冷头脑，才叫够热吗？我再问一次：孟山都和一个想帮助别人但比较笨的人，到底哪一个造成的危害更大？', 'Fine. Then how warm must your warmth be? After it is hot, must you add a cool head before it counts as warm enough? Let me ask again: Monsanto and a person who wants to help but is rather foolish — which causes greater harm?'),
        turn('aff', '如果所有人都只有热心肠、没有头脑，当然会形成汉娜·阿伦特所说的“平庸的恶”，危害可能更大。可要克服平庸的恶，难道不是因为关怀社会，才产生理想目标，再去批判和思考吗？', 'If everyone had only warmth and no head, of course we would get what Hannah Arendt called the “banality of evil,” and the harm could be greater. But to overcome that banality, is it not care for society that generates an ideal and then drives critique and thought?'),
        turn('neg', '你举的那些脑子不太灵光的好人，做坏事不过是人家骨折时不小心害他伤得更重，或尘爆时灭火失败造成一定伤亡。你有没有跟孟山都导致印度 25 万农民陆续自杀比？有没有跟雀巢压迫 10 万童工比？做错事有伤害，做坏事也有伤害，但做坏事的规模显然更大。', 'Your clumsy good people at worst worsen a fracture or fail to put out a dust explosion and cause some casualties. Have you compared that with Monsanto driving 250,000 Indian farmers to suicide? With Nestlé oppressing 100,000 child labourers? Doing wrong causes harm, but deliberate evil operates on a far larger scale.'),
        turn('aff', '如果那个笨坏人很不幸站在执政者的位置，不就会成为种族屠杀吗？但那是热心肠的问题吗？我再问你：孟山都这种有组织、有冷头脑的侵害，跟热心肠地去拯救尘爆、却因无心之过伤害更多人，这两种伤害程度，你可以说热心肠比较严重吗？', 'If that foolish bad person unfortunately held power, would he not commit genocide? But is that a problem of warmth? I ask again: organized harm by Monsanto with a cool head, versus a warm-hearted attempt to rescue a dust explosion that unintentionally hurts more people — can you really say warmth is more harmful?'),
        turn('neg', '美国 1919 年因为热心肠，依据新教徒教义颁布禁酒令，结果造成黑帮滋生、黑市问题泛滥，至今美国黑帮都难以扫除。热心肠的伟大，解决了什么问题？', 'In 1919 America, warmth led to Prohibition, enacted on Protestant moral grounds. It produced gangsters, a black market, and a gang problem America still cannot clean up. What great problem did that warmth solve?'),
        turn('aff', '颁布禁酒令，一定是热心肠加上冷头脑的结合，你怎么能都怪到热心肠头上？而且黑帮问题怎么靠热心肠解决？我去救助那些被毒品控制的人，黑帮没有卖毒品的对象，就不会壮大，就这么简单。', 'Prohibition must have been a combination of warmth and a cool head; how can you blame it all on warmth? And how does warmth solve the gang problem? I help the people controlled by drugs; if the gangs have no customers, they cannot grow. Simple.'),
        turn('neg', '所以我们要靠制度规避毒品，靠一个公平的制度、有热心肠也有冷头脑去解决黑帮问题。可制定法律时，站在无知之幕后面，不可以带着主观感受，这难道是热心肠吗？', 'So we need institutions to control drugs, a fair institution with both warmth and a cool head, to solve the gang problem. But when making law behind the veil of ignorance, you must not bring subjective feeling. Is that warmth?'),
        turn('aff', '现在社会资源有限、议题那么多，有轻重缓急，这个时候是否就需要冷静的头脑来分析、分配资源？没错，正是因为冷头脑，我们才看见结构性问题，才能根本解决。如果到头来解决问题都要扯到冷头脑，这场比赛我们比什么？', 'Social resources are limited and there are many issues, some urgent and some not. Does that not require a calm head to analyze and allocate? Exactly: it is the cool head that lets us see structural problems and solve them at the root. If every solution ends up requiring a cool head, what are we comparing?'),
        turn('neg', '如果无知之幕指向的是一个人撇除感性、撇除主观、撇除社会角色之后的公平，那为什么这是热心肠？更何况我前面举过例子：现在其实不太缺热心肠。面对社会议题，很多人愿意走向街头向政府抗争，路人跌倒也有人愿意帮助，这不正证明社会同时有冷头脑和热心肠，而热心肠不需要更多吗？', 'If the veil of ignorance points to fairness after stripping away emotion, subjectivity and social role, why is that warmth? Moreover, I gave examples: we are not short of warmth. Many people take to the streets over social issues; passers-by help those who fall. Does that not prove society has both cool heads and warm hearts, and does not need more warmth?'),
        turn('aff', '我方告诉你，从社会学来看，现代社会的特色就是热潮短暂。信息爆炸，我一次只能关注一个议题，关注完这个就关注下一个。在这种情况下，热心肠怎么产生冷头脑？如果你方倡导社会要有更多热心肠，代表要求在座各位都多热心一点；可当弱势需要被关注时，照顾弱势的责任到底在人民身上，还是政府身上？凭什么要求一些人牺牲自己的时间、心力，去帮国家完成未完成的义务？', 'Sociology tells us that modern society is defined by brief enthusiasms. With an information explosion, I can attend to only one issue at a time, then move on. In that condition, how does warmth generate a cool head? If you advocate more warmth, you are asking everyone here to care more. But when the vulnerable need attention, does the duty to care fall on the people or on the government? Why demand that some people sacrifice their time and energy to finish the state’s unfinished obligations?'),
      ],
    ),
    stage(
      'closing',
      'closing',
      '总结陈词',
      'Closings',
      '反方四辩结辩 · 正方四辩结辩',
      'Negative fourth and affirmative fourth closings',
      '7:00',
      [
        turn(
          'neg',
          `各位好。先厘清定义：我们都知道，热心肠是出于道德正义感的一种驱动力，而且当然是以普世标准，不是我自己说我热心肠我就算热心肠；冷头脑也是以普世的智力标准，不可能我说我聪明绝顶我就变成聪明绝顶。所以对方讲的出于宗教狂热，或者明明自私自利却打着公益旗号的例子，麻烦不要往热心肠身上扣。

接着我们假设比较极端。往坏处比：你徒有冷头脑，聪明绝顶，可惜没有热心肠，没有道德、对社会的关怀，最后会导致什么？像孟山都压迫农奴，像雀巢压迫童工。对方说“好人愣头愣脑也会做错事，害人骨折，尘爆时反而让伤害扩大”。可好人做错事是无心之过，坏人做坏事是蓄意为之，而且有效率、有计谋、有计划。你能一不小心屠杀 600 万犹太人吗？这个“不小心”也太不小心了。所以好人不小心和坏人坏心，做出来的成效、对社会的影响，完全不能相提并论。往坏处比，当然是我们更需要热心肠。

再往好处比。最好的情况是两者兼具、冷热调剂，又有冷头脑又有热心肠。对方举了很多例子，其实都是这个样子：讲人讲林肯，讲事讲法律。可林肯明明就是两者兼具，你怎么能贪天之功为己有，光说是冷头脑的功劳？

就算讲法律，也要讲无知之幕。对方可以参考罗尔斯的原著：我们要建构一个正义的法律，仍然要每个人都秉持正义感。推动法律时，如果我们不是秉持公平正义的理念，只是为自己的阶级发声、维护私人利益，法律的设计本身当然就是不公义的。推动一个法案旷日废时，如果是要照顾远在天边的陌生人，而不是维护近在眼前的贸易利益，谁有闲工夫这样耽搁自己的时间、耽搁自己的生意？法律颁布之后，如果大家不是秉持公义理念愿意遵守，而是上有政策下有对策、道高一尺魔高一丈，法律也不能实施。所以一个善的法律，不论是设计、推动还是遵守，在在都有热心肠的参与。冷头脑充其量在设计上尽到力量，怎么能跟热心肠这种全程全勤的参与相提并论？

再从个人角度讲。冷头脑和热心肠也需要两者兼具，但主次不同。如果我们先掌握的是热心肠，我们愿意助人，也像对方所说的担心做错事，所以当然要了解他的需要、了解做事的方法、知道怎么把钱用在刀口上、有限资源做优化配置。一个真正热心肠的人，真热起来的话，他会催生自己的头脑。史怀哲 25 岁发大愿去非洲行医，花了七年拿到医学博士才顺利成行；南丁格尔为了去克里米亚救助伤患、获得英国政府援助，苦心研究统计学，做出好的研究报告，才得到支持。热心肠的人真热起来，会催生自己的头脑，想方设法让自己变聪明。

相反的，冷头脑、工具理性本身既不会抑制工具理性，也会知道：功利的计算下，热心肠真是自讨苦吃。明明不干我的事，为什么要帮他？你今天认识任何一个象牙海岸的童工吗？不可能。雀巢去压迫那些童工，才可以攻击我们更廉价的商品。所以从冷头脑的角度讲，与我无干、对我有利，我当然纵容雀巢继续压迫童工。这不是很显而易见吗？

所以对现在这个社会，你如果只有冷头脑，却不能垂身热心肠，重则变成压迫，轻则变成冷漠。这是我们乐见的现象吗？我们希望的是大家都能够舍己为人。即使要做抉择，我们也宁愿傻一点、蠢一点。社会上多一些傻子，社会才会有救。谢谢各位。`,
          `Hello, everyone. First, the definition: a warm heart is a drive rooted in moral justice, and it is judged by universal standards; I cannot simply declare myself warm-hearted. A cool head is judged by universal standards of intelligence; I cannot simply declare myself brilliant. So please do not pin examples of religious fanaticism, or of selfish people waving a public-interest flag, on warmth.

Now let us compare extremes. Compare the bad case: you have only a cool head, brilliant but without a warm heart, without morality or social concern. What does that produce? Monsanto oppressing farmers, Nestlé oppressing child labourers. You say a good person without a head also does harm: he worsens a fracture, or makes a dust explosion worse. But a good person’s harm is unintentional; a villain’s harm is deliberate, efficient, calculated, planned. Can you accidentally massacre six million Jews? That would be an awfully large accident. So the good person’s carelessness and the villain’s malice produce consequences, and social effects, that cannot be compared. On the bad case, we need warmth more.

Compare the good case. The best case is both: a cool head and a warm heart in balance. Your examples are actually all like this — Lincoln as a person, law as an institution. Lincoln was both; how can you claim all the credit for the cool head?

Even law requires the veil of ignorance. You may consult Rawls: to construct a just law, everyone must still hold a sense of justice. If we promote law without a commitment to fairness, only speaking for our class and protecting private interest, the design of the law itself will be unjust. Promoting a bill takes enormous time; if it is to care for strangers far away rather than protect nearby trade interests, who has the leisure to delay his own business? After the law is passed, if people do not obey it out of a sense of justice, but evade it — one rule from above, one counter-rule below — the law cannot be implemented. So a good law, in design, promotion and compliance, involves warmth throughout. The cool head at most contributes to design; how can that compare with warmth’s full-time participation?

From the individual’s perspective, both are needed, but the order differs. If we first acquire a warm heart, we want to help, and, as you say, we worry about doing it badly, so we learn the other’s needs, the method, how to spend money where it counts, how to allocate limited resources. When a truly warm-hearted person really burns, that warmth forces his mind to grow. Schweitzer vowed at twenty-five to go to Africa and spent seven years earning a medical doctorate before he could go. Nightingale, to help the wounded in Crimea and win British government support, painstakingly studied statistics and produced a good report before she got support. Warmth, once truly hot, forces the mind to grow and find ways to become smart.

By contrast, a cool head and instrumental reason cannot restrain instrumental reason. Under a utilitarian calculation, warmth is simply a bad bargain. It is none of my business, so why help? Do you know a single child labourer in Ivory Coast? Of course not. Nestlé oppresses them so it can attack our cheaper goods. From the cool head’s perspective, it is none of my business and it benefits me, so of course I let Nestlé keep oppressing children. Is that not obvious?

So in this society, if you have only a cool head and cannot extend warmth, at worst you become an oppressor, at least you become indifferent. Is that what we want? We hope people will give of themselves for others. Even when a choice must be made, we would rather be a little foolish, a little naive. Only when society has more fools like that can society be saved. Thank you.`,
        ),
        turn(
          'aff',
          `谢谢主席！各位好。社会多一点傻子，社会才会有救？可能是我跟学长年代不一样了，我们对于当代社会的理解、对社会议题的看法都不再一样。

如果我们前面告诉大家，现在这个社会是个风险社会，这个风险社会的意思其实包含：你与你之间相连带的东西越来越多了。对方举的那些例子，你以为象牙海岸不关你的事，你以为雀巢公司不关你的事；曾经我们也都认为巴西的热带雨林不关我们的事。对于这些东西而言，这就是在当代社会最可怕的东西：没有什么东西不关你的事。在这个风险不断蔓延的时代，用冷头脑确实可以去抑制对方所谓的那一些雀巢公司。因为纵然我不出于爱心，我也会出于台湾市场的利益、大陆市场的公益、国际竞争的贸易，去考量这个市场之间企业的平衡。

回头讨论对方讨论的主次。在当初那个年代，可能对南丁格尔而言、对史怀哲而言，他们所接触到的议题没有那么多；就算多，可能也不如同灾民严重，不如同他所看到的疾病严重。可是在现在当代议题里面，你说哪个议题不严重？宗教议题不严重？贫富差距不严重？天灾人祸不严重？不可能。所以挂钉社会理论发现的东西就是：在这个年代，你想凭着以前那种小国寡民的思想，去照顾你看到的地方、维持你社区的利益，这不可能继续延续。时代已经不一样了。

在这个年代，如果我们都能够凭着一股热血、凭一个梦想，凭对方所讲的“我们想当好人”，当好人就能救世，那这个世界上不会有坏人。谈对方没有谈的东西：所谓制度的建立，这个东西始终是好的吗？有一本书在讲南北战争，后面有一句话很好笑、很有意思：打完南北战争之后，美国人意识到一件事——奴隶不需要放在国内，奴隶不需要养在国内，他们能够透过其他方式去打压你、欺压你。这种东西你用热心肠去劝他们、说服他们、改造他们……学长，如果他们都跟我们一样在这边听你的演说，或许可以；但这不可能实现。

起码在这个年代，我方想提醒大家一件事：我们如果都有想要救世的心、想要解决问题的感情，当然可以；但是我们得先知道敌人是谁，先知道问题是谁，先知道我们要克服、要打击的对象是谁。人类文明的成长，从来靠的可能都不是热血；可能有几次意外，可是这些文明之所以能够成功转折，能够成功克服、征服当代所害怕的危机与灾难，靠的就是背后每一个人在面对问题的过程里，他在思考、在理性。人之所以为人，可能有他善的成分、有感情冲动的成分；可是我们与动物不同，就在于我们能够动动我们的大脑。谢谢大家。`,
          `Thank you, Chair. Hello, everyone. “More fools, and society will be saved”? Perhaps my generation and yours differ; our understanding of contemporary society and social issues is no longer the same.

We said earlier that this is a risk society. What that means is that more and more things are interconnected with you. You think Ivory Coast has nothing to do with you; you think Nestlé has nothing to do with you. We once thought the Brazilian rainforest had nothing to do with us. That is the most terrifying thing about contemporary society: nothing is unrelated to you. In an age of spreading risk, a cool head can indeed restrain the Nestlés of the world. Even if I do not act out of love, I will act out of Taiwan’s market interests, the mainland market’s public interest, international trade competition, and consider the balance among firms in the market.

Return to the question of priority. In that earlier era, perhaps for Nightingale or Schweitzer, the issues they encountered were fewer; even if many, perhaps not as severe as the disaster victims or the diseases they saw. But among contemporary issues, which one is not severe? Religious conflict? Inequality? Natural and man-made disasters? Impossible. That is what peg-community theory reveals: in this era, you cannot continue the old small-community mentality of caring only for what you can see and protecting your local interests. The times have changed.

In this era, if we could all rely on hot blood, a dream, and your “we want to be good people,” and being good could save the world, there would be no bad people. Let me discuss what you have not: is institution-building always good? There is a book on the Civil War with a telling line: after the war, Americans realized that slaves did not need to be kept inside the country; they could oppress and exploit you through other means. You use warmth to persuade, to convince, to reform them — but if they were all sitting here listening to your speech, perhaps; that is impossible.

At least in this era, we want to remind everyone: it is fine to have a heart that wants to save the world and feelings that want to solve problems. But we must first know who the enemy is, who the problem is, what we must overcome and strike. The growth of human civilization has never relied on hot blood. There may be accidents, but the reason civilizations made successful turns, overcame and conquered the crises and disasters of their age, is that behind each problem stood people who thought, who reasoned. What makes us human may include goodness and emotional impulse; but what separates us from animals is that we can use our brains. Thank you.`,
        ),
      ],
    ),
  ],
  segments: [
    { time: '00:00', zh: '真实社会不像少年漫画，热血只会造成流血，冷静才能看透真相。', en: 'Real society is not a shonen manga: hot blood only draws blood; calmness sees the truth.' },
    { time: '11:04', zh: '天下熙熙皆为利来，天下攘攘皆为利往；如果不积极鼓励，恻隐之心就会变成利欲熏心。', en: 'Everyone comes for profit and goes for profit; unless we actively encourage warmth, compassion will turn into greed.' },
    { time: '18:35', zh: '一个真正热心肠的人，真热起来的话，他会催生自己的头脑。', en: 'When a truly warm-hearted person really burns, that warmth forces his mind to grow.' },
    { time: '46:30', zh: '没有什么东西不关你的事。', en: 'There is nothing that is not your business.' },
    { time: '47:30', zh: '社会上多一些傻子，社会才会有救。', en: 'Only when society has more fools like that can society be saved.' },
  ],
  notes: [
    {
      term: { zh: '风险社会', en: 'risk society' },
      body: '贝克用来描述现代性的一对概念：科技与制度制造了超出事前预警能力的系统性风险，金融危机、核灾、传染病都是例子。正方用它说明“热心”必须经过冷头脑排序。',
      bodyEn: 'Beck’s concept describes a modernity whose technology and institutions produce systemic risks beyond early-warning capacity: financial crises, nuclear accidents, epidemics. The affirmative uses it to argue that warmth must be ordered by a cool head.',
    },
    {
      term: { zh: '挂钉社群', en: 'peg communities' },
      body: '鲍曼的比喻：个体化社会中，人们像衣服挂在钉子上一样，围绕一个个临时议题短暂聚集，热潮过去便散开。正方用它解释“社会不缺热心，缺的是持续的判断”。',
      bodyEn: 'Bauman’s image: in an individualized society people briefly gather around temporary causes, like clothes on pegs, then disperse. The affirmative uses it to argue that society does not lack warmth but sustained judgment.',
    },
    {
      term: { zh: '工具理性', en: 'instrumental reason' },
      body: '只计算手段是否有效、不计目的是否正当的理性。反方提醒：工具理性不能自我约束，效率越高，作恶时伤害越大。',
      bodyEn: 'Reason that calculates the effectiveness of means without judging the legitimacy of ends. The negative warns that instrumental reason cannot restrain itself: the more efficient it is, the greater the harm when it serves evil.',
    },
  ],
  keyPhrases: [
    { zh: '热血只会造成流血', en: 'hot blood only draws blood', note: '正方的警句：把“热血”从美德变成需要被校准的力量。', noteEn: 'The affirmative’s warning: it turns “hot blood” from a virtue into a force that must be calibrated.' },
    { zh: '热心肠会催生自己的头脑', en: 'warmth forces the mind to grow', note: '反方的核心因果：不是善良导致愚蠢，而是真正的善良逼你寻找办法。', noteEn: 'The negative’s core causality: kindness does not produce stupidity; genuine kindness forces you to find a way.' },
    { zh: '社会上多一些傻子', en: 'society needs more fools', note: '把“傻”重新定义为愿意为陌生人吃亏，是反方结辩的价值落点。', noteEn: 'Redefining “foolish” as willingness to take a loss for strangers is the value landing of the negative’s closing.' },
  ],
  takeaways: [
    '比较“冷/热”时，先拆成“能力”与“动机”两个维度，否则很容易把对方推到极端坏人、自己站在极端好人。',
    '事实例子要能回答“规模”和“机制”：孟山都、雀巢的伤害为什么大，人肉搜索的伤害为什么也不能忽略。',
    '结辩可以用一个具体人物或画面收束，但画面必须服务于论证，而不是替代论证。',
  ],
  takeawaysEn: [
    'When comparing “cool” and “warm,” separate competence from motivation; otherwise you push the other side into the extreme villain and yourself into the extreme saint.',
    'Examples must answer questions of scale and mechanism: why Monsanto and Nestlé cause great harm, and why online manhunts are not negligible either.',
    'A closing can land on an image or a person, but the image must serve the argument, not replace it.',
  ],
};
