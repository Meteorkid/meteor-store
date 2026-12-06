import type { DebateQuote } from '@/lib/debate-transcripts/types';
import { additionalDebateQuotes } from './quotes-new';
import { batch2DebateQuotes } from './quotes-batch2';
import { zhanPangThirtyQuotes } from './quotes-zhan-pang-30';
import { zhanPangThirtyRecentQuotes } from './quotes-zhan-pang-30-recent';
import { worldCupFinal2026Quotes } from './quotes-2026-world-cup-final';

/**
 * 每篇辩论稿末尾的「金句赏析」。
 * 中文金句均为对应文稿中的逐字连续子串，英文为该句的独立翻译；
 * 生成后按 slug 与正文对齐，页面只读这一份静态数据。
 */
export const debateQuotes: Record<string, DebateQuote[]> = {
  "2003-adversity-growth": [
    {
      zh: "如果我们从小到大衣食总是足的，我们怎么知道荣辱这种事情会在衣食不足的时候消失呢？",
      en: "If we always had enough food and clothing from childhood, how would we know that honor and shame can disappear when they are lacking?",
      noteZh: "以反问拆解“衣食足而知荣辱”的前提：顺境中人无从察觉道德的脆弱条件。问句把对方引用的古训反转为逆境必要性的论据，逻辑收束干净。",
      noteEn: "A rhetorical question that dismantles the premise of 'sufficiency brings honor': those raised in comfort never perceive how fragile morality is. It turns the opponent's own classical citation into evidence for adversity.",
    },
    {
      zh: "我在顺境当中父母帮我解决衣食问题，老师帮我解决课业问题，同学帮我抄笔记，解决了可能会被老师点到名的问题，在这样的顺境当中我问题是解决了，可是我的解决吗？",
      en: "In prosperity, my parents solve my food and clothing problems, teachers solve my academic problems, classmates copy notes for me, solving the problem of possibly being called on by the teacher. In such prosperity, my problems are solved, but are they solved by me?",
      noteZh: "三组排比铺陈“被解决”的日常场景，层层递进后以一句短促反问收束，把“问题解决”与“我解决”劈成两半，顺境的价值被当场抽空。",
      noteEn: "Three parallel everyday scenes of being rescued, then a short, sharp question splits 'problems solved' from 'solved by me,' hollowing out the value of prosperity on the spot.",
    },
    {
      zh: "他们看的到光鲜的门面，我们看的到厕所，他们看的到锦衣浴室，我们看的到收水桶，这样眼界的不同，难道不是一种成长",
      en: "They see the polished facade; we see the toilets. They see the silks and jades; we see the water buckets. Isn't this difference in perspective a kind of growth?",
      noteZh: "用“门面与厕所”“锦衣与收水桶”的粗粝对照构成排比，把抽象的“眼界”落到具体物象上，再以反问把落差直接定义为成长，画面感与说服力兼具。",
      noteEn: "Crude paired images—facade versus toilets, silks versus water buckets—ground abstract 'perspective' in concrete things, and a closing question defines that gap as growth itself.",
    },
  ],
  "2003-cross-examination": [
    {
      zh: "可是在这个过程当中我失去了什么？我失去了看看其他杯子里的东西。",
      en: "But what do I lose in this process? I lose the chance to see what's in the other cups.",
      noteZh: "用“杯子”承接开场的猜喉糖实验，把抽象的机会成本落成可感的画面；一问一答的短句制造停顿，让“失去”二字成为全场第一个情感落点。",
      noteEn: "The cup image extends the opening lozenge-guessing experiment, turning abstract opportunity cost into something tangible; the short question-and-answer rhythm creates a pause, making 'lose' the first emotional landing point of the speech.",
    },
    {
      zh: "顺利的人有一个特色，就他永远都吃到他最喜欢吃的那盒巧克力。可是呢，他永远不知道其他巧克力是什么味道，他也永远不知道别的路途会有什么样的风景。",
      en: "People who are always fortunate have a characteristic: they always get to eat their favorite box of chocolates. But they never know what the other chocolates taste like, and they never know what scenery other paths might offer.",
      noteZh: "借《阿甘正传》的巧克力比喻反向使用：顺境不是幸运而是封闭。两个“永远不知道”构成排比，把“得”翻转为“失”，完成论证的转折。",
      noteEn: "It inverts the Forrest Gump chocolate metaphor: favorable circumstances are not luck but enclosure. The parallel 'never know' clauses flip gain into loss, completing the argument's turn.",
    },
    {
      zh: "我们都知道人体为什么会产生对病菌的抗体，就因为是我们生过病才会有抗体的。如果从来就没有生过病，一场病就把你击倒了，这怎么会是顺境的发展的。",
      en: "We all know why the human body produces antibodies against pathogens: it's because we've been sick that we have antibodies. If you've never been sick, one illness will knock you down—how is that development in favorable circumstances?",
      noteZh: "用生理常识作类比论证，把“逆境促成成长”从抽象命题变成人人可验证的经验；末句反问收束，直接拆掉对方“顺境利于生理发展”的前提。",
      noteEn: "It uses common physiological knowledge as an analogy, turning 'adversity fosters growth' from an abstract claim into verifiable experience; the closing rhetorical question directly dismantles the premise that favorable circumstances aid physical development.",
    },
  ],
  "2003-tech-comprehensive": [
    {
      zh: "可是东方不败现在的问题，如果他是欲练神功，挥刀自宫，那我们发觉，我们会说，葵花宝典，这一点促进了东方不败的全面发展吗？",
      en: "But Dongfang Bubai's problem is that if he practiced the art by castrating himself, then we would ask: did the Sunflower Manual promote Dongfang Bubai's all-round development?",
      noteZh: "用武侠典故把“小瑕疵”与“根本代价”的界线一刀切开：白发是可修补的损耗，自宫是不可逆的牺牲。反问收尾，逼对方承认“有发展”不等于“全面发展”，比喻与诘问合力，比抽象论证更锋利。",
      noteEn: "A martial-arts allusion draws a sharp line between a minor flaw and a fundamental cost: white hair is a repairable loss, castration an irreversible sacrifice. The closing rhetorical question forces the opponent to admit that 'development' is not 'all-round development'—metaphor and interrogation working together, sharper than abstraction.",
    },
    {
      zh: "可是我们今天这场辩论比赛不是辩论对方辩友你相信什么，是辩论我们今天面对的是什么，",
      en: "But today's debate competition is not about what you believe, but about what we face today.",
      noteZh: "一句“不是……是……”的对照，把战场从信念拉回现实，直接拆掉对方“相信科技”的立足点。句式短促、结构对称，是典型的定义权争夺：谁规定辩题范围，谁就掌握主动。",
      noteEn: "A single 'not... but...' contrast drags the ground of argument from belief back to reality, undercutting the opponent's 'trust technology' stance. Short and symmetrical, it is a classic fight over the right to define the motion: whoever sets the scope controls the debate.",
    },
    {
      zh: "可是难道我们在面对一部分人牺牲他的发展机会，而成就知识精英，白领新贵的时候，不能怀着一点怜悯之心，不能够承认我的发展是不完全的，是因为是牺牲一部分人的吗？",
      en: "But when facing the fact that some people sacrifice their development opportunities to make knowledge elites and white-collar nouveaux riches successful, can we not have a little compassion? Can we not admit that my development is incomplete because it comes at the expense of some people?",
      noteZh: "连用两个“难道……不能”的反问，把冷冰冰的科技议题落到具体的人身上：有人被牺牲，才有人成为新贵。排比式追问层层加压，情感落点与论证落点重合，让“全面发展”的说法显得冷漠。",
      noteEn: "Two stacked 'can we not' questions bring the cold topic of technology down to concrete people: some are sacrificed so others become nouveaux riches. The parallel questioning builds pressure, aligning emotional force with argument, making 'all-round development' sound callous.",
    },
  ],
  "2004-national-debate": [
    {
      zh: "能够代替并不意味着要取之舍之",
      en: "Being able to replace does not mean we must take one and discard the other.",
      noteZh: "核心反驳，区分“能代替”与“必须代替”。",
      noteEn: "Core rebuttal distinguishing 'can replace' from 'must replace.'",
    },
    {
      zh: "对方有内外在美是人为的一种划分方法。",
      en: "The opposing side's distinction between inner and outer beauty is an artificial division.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "在我们的日常生活中审美本身就是一个整体，您会那么理性地告诉我，我审一个人的时候就只看外在不看内在，或者只看内在不看外在吗？",
      en: "In our daily lives, aesthetics itself is a whole. Would you so rationally tell me that when I evaluate a person, I look only at the outside and not the inside, or only at the inside and not the outside?",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
  ],
  "2005-high-salary": [
    {
      zh: "运动有助于强身是说运动的人比较不容易生病，不是说运动的人刀枪不入，水火不侵啊。",
      en: "That exercise helps strengthen the body means people who exercise are less likely to get sick, not that they are invulnerable to weapons, fire, or water.",
      noteZh: "用“刀枪不入，水火不侵”的夸张比喻，将对方对高薪养廉的绝对化要求类比为荒谬标准，生动揭示其逻辑苛刻，反驳有力。",
      noteEn: "Using the exaggerated metaphor of being 'invulnerable to weapons, fire, and water,' it analogizes the opponent's absolute standard for high salary to an absurd criterion, vividly exposing the harshness of their logic and making a powerful rebuttal.",
    },
    {
      zh: "人的心是很复杂的，他的心头有一个天平，你去贪的时候，天平是会权衡，矛盾是会挣扎的。",
      en: "The human heart is very complex; in the heart there is a balance. When you consider corruption, the balance weighs, contradictions struggle.",
      noteZh: "以“天平”为喻，形象说明人心在诱惑与抗拒间的权衡过程，为后文“加筹码”的论证奠定基础，使抽象心理具象化。",
      noteEn: "Using the metaphor of a 'balance,' it vividly illustrates the weighing process between temptation and resistance in the human heart, laying the foundation for the later argument of 'adding chips' and making abstract psychology concrete.",
    },
    {
      zh: "我们并没有说鞭子没有效果，可是不是说你就要可以否认胡萝卜的效果。",
      en: "We are not saying the whip has no effect, but that does not mean you can deny the effect of the carrot.",
      noteZh: "用“鞭子”与“胡萝卜”的经典比喻对比惩罚与激励，以让步句式承认对方部分合理，同时强调己方主张，辩证而有力。",
      noteEn: "Using the classic metaphor of 'whip' and 'carrot' to contrast punishment and incentive, it acknowledges part of the opponent's reasonableness with a concessive structure while emphasizing one's own claim, making the argument dialectical and powerful.",
    },
  ],
  "2006-globalization-competition": [
    {
      zh: "最后赚来的那个苹果，我们两个人一起爬上去当苹果，我在底下撑够累了吧？你在上面摘够累了吧？结果你摘完还放口袋里，让我下来以后分给我一个就说谢谢，谢谢合作。",
      en: "The apple we earn in the end—we two climb up together for the apple. I'm exhausted holding you up from below, right? You're exhausted picking from above, right? But after picking, you put it in your pocket, and when I come down, you give me one and say 'thanks, thanks for cooperating.'",
      noteZh: "用摘苹果的日常场景把抽象的\"合作\"具象化：撑的人与摘的人付出对等，分配却悬殊。反问句\"够累了吧\"拉观众入戏，最后一句\"谢谢合作\"的讽刺收尾，让不公平感落在情感上而非说理上。",
      noteEn: "It concretizes abstract \"cooperation\" through an apple-picking scene: equal effort, unequal distribution. The rhetorical \"exhausted, right?\" pulls the audience in, and the sarcastic \"thanks for cooperating\" lands the unfairness emotionally rather than argumentatively.",
    },
    {
      zh: "他让许多表面的合作隐藏着竞争的暗潮汹涌。",
      en: "It allows many surface cooperations to hide surging undercurrents of competition.",
      noteZh: "全篇的论点浓缩句。\"表面\"与\"暗潮汹涌\"构成表里对照，把合作与竞争从并列选项改写成显隐两层，一句话完成对辩题的定义争夺，也为后文\"事实性辩题\"的立场铺路。",
      noteEn: "The thesis in miniature. \"Surface\" against \"surging undercurrents\" sets up a visible/hidden contrast, recasting cooperation and competition not as alternatives but as two layers—seizing the definition and paving the way for the later \"factual motion\" stance.",
    },
    {
      zh: "我们不是在辩论你想要发生什么事，我们是在辩论这个世界上真实在发生什么事。如果我们不能认清真实，我们怎么可以保持想象呢？或者如果我们因为想象而误认真实，这不是很危险的吗？",
      en: "We are not debating what you want to happen; we are debating what is actually happening in this world. If we cannot recognize reality, how can we maintain imagination? Or if we mistake imagination for reality, isn't that very dangerous?",
      noteZh: "用\"想要发生\"与\"真实发生\"的对举把战场从价值拉回事实，再用两个反问层层递进：先问不认清真实何以想象，再问误认想象为真实何其危险。排比式反问形成压迫感，是全场立论的收束点。",
      noteEn: "The \"want to happen\" versus \"actually happening\" pairing shifts the ground from values to facts, then two stacked rhetorical questions escalate: how can we imagine without facing reality, and how dangerous is mistaking imagination for reality. The parallel questions build pressure—a fitting close to the case.",
    },
  ],
  "2007-generalist": [
    {
      zh: "因为任何领域你要往下去，卓越下去，中间的痛苦，中间的投入，都是不容许你再去心有旁骛的。",
      en: "Because in any field, if you want to go deeper and achieve excellence, the pain and investment involved won't allow you to be distracted.",
      noteZh: "用“痛苦”“投入”两个并列短语把“卓越”的代价具体化，再用“不容许”下判断，语气斩钉截铁。它把通才的“多学一门”反衬成逃避瓶颈，论证由描述转向定性，是全篇的转折支点。",
      noteEn: "Two parallel phrases—'the pain' and 'the investment'—make the price of excellence concrete, and 'won't allow' delivers a blunt verdict. It recasts the generalist's 'learn another subject' as an escape from bottlenecks, turning description into judgment and anchoring the whole argument.",
    },
    {
      zh: "一个人为什么要有专业能力，就是因为专业能力，是一个人的核心竞争力",
      en: "Why should a person have professional ability? Because professional ability is a person's core competitiveness.",
      noteZh: "自问自答的短句，把抽象命题压缩成一句可记住的定义。“核心竞争力”一词在此被反复回收，成为后面医生、律师、乔丹等例子的统一标尺，修辞上起到钉桩作用。",
      noteEn: "A short question-and-answer exchange compresses an abstract claim into a memorable definition. 'Core competitiveness' is picked up again and again, becoming the single yardstick for the doctor, lawyer, and Jordan examples—a rhetorical stake driven into the ground.",
    },
    {
      zh: "可是没有人尊敬爱因斯坦，是因为他会拉小提琴，一个人没有自己的核心竞争力，他得不到卓越，也得不到尊重",
      en: "But no one respects Einstein because he can play the violin. If a person doesn't have his own core competitiveness, he cannot achieve excellence or respect.",
      noteZh: "先以“没有人……是因为”拆掉对方最爱的名人例证，再以“得不到卓越，也得不到尊重”作双重排比收束。否定句式干净利落，把全篇从竞争层面抬到价值层面，情感落点很稳。",
      noteEn: "First it dismantles the opponent's favorite celebrity example with 'no one… because,' then closes on the double parallel 'cannot achieve excellence or respect.' The clean negations lift the debate from competition to values, landing the emotional point firmly.",
    },
  ],
  "2010-longevity": [
    {
      zh: "如果长寿是福，难道这些老人都是生在福中不知福吗？",
      en: "If longevity is a blessing, are these elders simply unaware of their good fortune?",
      noteZh: "以反问承接新加坡、日本老人自杀的数据，把抽象命题逼到具体生命面前：若长寿真是福，为何受福者反以死相抗？反问不给出答案，却让听众自己完成归谬，开篇即立住情感与逻辑的双重支点。",
      noteEn: "A rhetorical question follows the suicide statistics from Singapore and Japan, forcing an abstract claim before concrete lives: if longevity truly were a blessing, why would its recipients answer with death? The question supplies no answer, letting the audience complete the reductio—anchoring both logic and emotion at the outset.",
    },
    {
      zh: "诚然，我们每个人都珍爱生命，但是生命的价值，生命的福，绝对不在于它的长度，而在于它的质量。",
      en: "Admittedly, we all cherish life, but the value of life—its blessing—lies absolutely not in its length but in its quality.",
      noteZh: "先以“诚然”让一步，承认珍爱生命这一共识，再用“但是”翻转，把“长度”与“质量”对举成一组短促的对照。让步—转折—对偶三重结构，使价值判断显得克制而非偏激，是全篇的论点枢纽。",
      noteEn: "A concessive 'admittedly' grants the shared love of life, then 'but' pivots, setting length against quality in a tight antithesis. Concession, turn, and parallelism together make the value judgment seem measured rather than extreme—the argumentative hinge of the whole speech.",
    },
    {
      zh: "就像我们祝人，福如东海，寿比南山，这前提是福如东海。如果没有东海的福，哪里来南山的寿啊？",
      en: "Just as we wish people 'may your fortune be as boundless as the Eastern Sea and your life as long as the Southern Mountain'—the prerequisite is fortune like the Eastern Sea. Without the fortune of the Eastern Sea, where does the longevity of the Southern Mountain come from?",
      noteZh: "把人人熟悉的祝寿套语拆成条件句：福在寿先，无福则寿无所附。以俗语作论据，亲切而有说服力；末句反问借“东海”“南山”的对仗收束，把“福寿一体”的常识反转为“福为寿之前提”的论证。",
      noteEn: "A familiar birthday blessing is recast as a conditional: fortune precedes longevity, and without fortune, longevity has nothing to rest on. Folk idiom becomes evidence—warm and persuasive—while the closing rhetorical question, riding the East Sea/Southern Mountain parallel, flips the commonplace 'fortune and longevity are one' into the claim that fortune is longevity's precondition.",
    },
  ],
  "2010-network-language": [
    {
      zh: "语言存在最根本的目的是什么？传达信息，承载思想。如果今天增加进去的成分已经影响了语言的功能，它怎么能是丰富？绝对是污染啊。",
      en: "What is the most fundamental purpose of language? To convey information and carry thought. If the elements added today have already impaired the function of language, how can it be enrichment? It is absolute pollution.",
      noteZh: "以设问开篇，自问自答，将语言的根本目的锚定为“传达信息，承载思想”，随即用反问“怎么能是丰富？”形成逻辑闭环，最后以“绝对是污染”斩钉截铁收束，论证干净利落，气势逼人。",
      noteEn: "Opens with a rhetorical question and answers it, anchoring language's fundamental purpose as conveying information and carrying thought. Then a rhetorical question 'how can it be enrichment?' creates a logical loop, ending with the decisive 'absolute pollution'—clean, forceful argumentation.",
    },
    {
      zh: "只要读音相近可以随便替换，只要字形相近可以刻意更改，只要娱乐至上可以随意地调侃。这样我们的语言思维的承载方式是语言，语言会直接影响到我们的思维。当语言不清晰的时候，好思维就会错漏百出，实在是污染。",
      en: "As long as the pronunciation is similar, they can replace at will; as long as the character form is similar, they can deliberately change; as long as entertainment is supreme, they can joke at will. In this way, the carrier of our language thinking is language, and language directly affects our thinking. When language is unclear, good thinking will be full of errors and omissions, which is truly pollution.",
      noteZh: "三个“只要……可以……”排比，层层递进地揭露网络用语的随意性，节奏感强。随后从语言上升到思维层面，指出语言不清晰会直接导致思维错漏，将论证从语言功能推进到认知影响，深化了“污染”的后果。",
      noteEn: "Three parallel 'as long as... can...' clauses progressively expose the randomness of Internet language with strong rhythm. Then it elevates from language to thinking, arguing that unclear language directly causes flawed thinking, deepening the consequences of 'pollution' from function to cognition.",
    },
    {
      zh: "今天写三个数字就能代表了名字，以后我们的美丽的诗句都变成了一串符号，这是您说的丰富吗？",
      en: "Today writing three numbers can represent a name, and in the future our beautiful poems will all become strings of symbols—is this what you call enrichment?",
      noteZh: "用“三个数字代表名字”与“美丽诗句变成一串符号”构成鲜明对比，以夸张的想象描绘语言退化的未来图景，最后以反问“这是您说的丰富吗？”将对方观点推向荒谬，情感与逻辑双重发力。",
      noteEn: "Contrasts 'three numbers representing a name' with 'beautiful poems becoming strings of symbols,' using exaggerated imagination to depict a future of linguistic degradation. The closing rhetorical question 'is this what you call enrichment?' pushes the opponent's view to absurdity, combining emotion and logic.",
    },
  ],
  "2010-world-university-debate": [
    {
      zh: "无论是客观报道还是非客观报道，都会造成这个假消息的出现。",
      en: "Both objective and non-objective reporting can produce fake news.",
      noteZh: "以简洁的并列结构直接反驳对方将假新闻归咎于非客观报道的论点，逻辑清晰，语气果断。",
      noteEn: "This concise parallel structure directly refutes the opposition's claim that fake news is caused by non-objective reporting, with clear logic and a decisive tone.",
    },
    {
      zh: "如果没有他们这些加入个人观点的报道，我们今天会不会知道日本的精力是多么悉悍？我们今天会不会知道我们地球的情况是怎样？我们今天会不会知道车程材料会是怎样？",
      en: "Without these reports that include personal viewpoints, would we know today how ferocious Japan's energy is? Would we know what our Earth's situation is like? Would we know what the war zone materials are like?",
      noteZh: "连续三个反问构成排比，层层递进地强调非客观报道在揭示真相中的不可替代作用，气势充沛，富有感染力。",
      noteEn: "Three consecutive rhetorical questions form a parallel structure, progressively emphasizing the irreplaceable role of non-objective reporting in revealing the truth, full of momentum and persuasive power.",
    },
    {
      zh: "新闻就如我们生命里的一盏灯，它让我们去看开这个屋颇，破拍这个屋里，看看里面的内幕。",
      en: "News is like a lamp in our lives. It lets us open this house, break into this room, and see the inside story.",
      noteZh: "用“灯”的比喻形象地说明新闻照亮内幕的功能，将抽象概念具象化，使论点生动易懂。",
      noteEn: "The metaphor of a 'lamp' vividly illustrates the function of news in illuminating inside stories, making an abstract concept concrete and the argument lively and easy to understand.",
    },
  ],
  "2014-cannabis": [
    {
      zh: "第一，中国是全球重要的工业大麻种植国，但我们的法律不区分工业大麻和毒品大麻。农民种的是低毒品种，收的是麻皮和麻籽，却可能按照毒品犯罪来处理。",
      en: "First, China is one of the world’s important producers of industrial hemp, yet our law does not distinguish industrial hemp from drug cannabis. Farmers grow a low-THC variety and harvest fibre and seed, but they can be prosecuted as drug criminals.",
      noteZh: "用“低毒品种、麻皮麻籽”与“毒品犯罪”的强烈反差，把抽象的法条缺陷落到具体农民身上，构成事实与后果的落差，让“法律不区分”这一论点有了可感的痛处。",
      noteEn: "The sharp contrast between a low-THC crop and a drug-crime charge grounds an abstract legal flaw in the fate of real farmers, giving the argument a concrete, felt sting.",
    },
    {
      zh: "第二，云南种的是低毒大麻，其他一些地方种的是高毒大麻；同样的植物，在不同的经纬度，毒性不同，法律却用同一把尺子。",
      en: "Second, Yunnan grows low-THC cannabis while some other regions grow high-THC varieties. The same plant has different potency at different latitudes, but the law uses one ruler for all of them.",
      noteZh: "“同一把尺子”是精准的比喻：把地理差异与法律的一刀切并置，用尺子量不同之物的荒谬感，直接指向规则缺乏区分度的问题。",
      noteEn: "The “one ruler” metaphor is precise: setting geographic difference against a blanket rule exposes the absurdity of measuring unlike things alike, and points straight at the law’s failure to differentiate.",
    },
    {
      zh: "合法化不是鼓励吸食，而是把种植、加工、销售、医疗使用放进一个可登记、可征税、可追责的框架。",
      en: "Legalisation is not an encouragement to consume. It places cultivation, processing, sale and medical use inside a framework that can be registered, taxed and held accountable.",
      noteZh: "先用“不是……而是……”拆掉对方预设的道德指控，再用“可登记、可征税、可追责”三连排比给出制度方案，把辩论从价值之争拉回治理技术。",
      noteEn: "The “not… but…” construction dismantles the moral charge, and the triple “registered, taxed, held accountable” offers an institutional design, shifting the debate from values to governance.",
    },
  ],
  "2014-civil-violence": [
    {
      zh: "对方说，合法的暴力就不叫以暴制暴了——这等于先规定“暴力一定不合法”，再说“不合法所以不正义”，这是循环论证。",
      en: "They say lawful force would not count as meeting violence with violence — which is simply to stipulate that force is unlawful, and then conclude that it is unjust because it is unlawful. That is circular.",
      noteZh: "把对方的论证压缩成两步，用“先规定……再说……”的句式让循环论证的结构一目了然，短句收尾“这是循环论证”干脆有力，是全场最清晰的一击。",
      noteEn: "It compresses the opposing case into two steps; the “first stipulate… then conclude…” frame exposes the circularity at a glance, and the blunt closing clause lands like a verdict.",
    },
    {
      zh: "我们是带着对正义的追求创建出法，而不是等法来替这个世界发明正义。",
      en: "We created law carrying that pursuit; we did not wait for law to invent justice for the world.",
      noteZh: "用“创建”与“发明”、“带着”与“等”两组对照，把法治与正义的先后关系翻转为价值命题，既回应恶法之问，也把对方“合法即正义”的前提抽空。",
      noteEn: "The paired contrasts — create versus invent, carry versus wait — reverse the priority between law and justice, answering the bad-law question while hollowing out the premise that legality equals justice.",
    },
    {
      zh: "这不是教我们怎样正义，而是当暴行发生、我们因为分不清防卫过当而不敢行动时，给我们一个为自己的不义心安理得的理由。",
      en: "That does not teach us justice. When violence breaks out and we hesitate because we cannot tell self-defence from excessive defence, it hands us a comfortable excuse for our own injustice.",
      noteZh: "结尾从论证转向情感落点，用“不是……而是……”把抽象的法理之争落到“不敢行动”的具体处境，最后一句直指人心，让听众感到被指责的正是自己的迟疑。",
      noteEn: "The close shifts from argument to emotional landing: the “not… but…” structure grounds an abstract legal dispute in the concrete moment of hesitation, and the final clause turns the accusation inward, making the audience feel implicated in their own inaction.",
    },
  ],
  "2014-civil-violence-con": [
    {
      zh: "可人类文明要进步到什么时候？进步到当我举起拳头、明明有能力以暴制暴的时候，我忍住了。我学会了克制。",
      en: "But how far has civilisation advanced? Far enough that when I raise my fist, when I clearly have the power to hit back, I hold myself back. I have learned restraint.",
      noteZh: "先用反问把“文明进步”变成可衡量的标尺，再用“举起拳头—忍住”的具体动作给出答案，把抽象命题落到身体经验上，收尾短句“我学会了克制”干脆有力，为全篇立下价值基调。",
      noteEn: "A rhetorical question turns “civilisational progress” into a measurable standard, then a concrete gesture — raising a fist, holding back — answers it in bodily terms. The short closing line lands cleanly and sets the speech’s value baseline.",
    },
    {
      zh: "当判断“应得”、判断“正义”、判断“怎样制裁才算应该”的标准，全部被交给个人，这个社会会变成什么样？每个人都可以有一套自己的正义旗帜。",
      en: "When the standards for judging what is deserved, what is just, and what kind of punishment is warranted are all handed to individuals, what happens to society? Everyone can have a flag of their own justice.",
      noteZh: "三重叠用“判断……”构成排比，把“交给个人”的后果层层加码；随后以“正义旗帜”作喻，把抽象的多元标准变成人人可举的旗，顺势引出下文“一百零八波梁山好汉”的荒诞图景。",
      noteEn: "A triple parallel on “judging…” escalates the consequences of handing standards to individuals, and the metaphor of a “flag of justice” turns abstract pluralism into something anyone can hoist — setting up the absurd image of a hundred and eight Liangshan bands.",
    },
    {
      zh: "你做这件事，是因为你不忍人类的苦难，所以你要停止暴行，而不是以正义自居，打着正义的旗号说“他们是坏人，人人得而诛之”，然后代表正义去审判他们。",
      en: "You do it because you cannot bear human suffering, and so you stop the violence — not because you set yourself up as justice, raise its banner, declare “they are bad people, anyone may kill them”, and then sit in judgment on justice’s behalf.",
      noteZh: "用“是因为……而不是……”的对照结构，把“人道主义干预”与“以正义自居”切开；后半句连缀“自居—打旗号—宣判—审判”四个动作，层层推进，暴露出借正义之名行私刑之实的危险。",
      noteEn: "The “because… not because…” contrast separates humanitarian intervention from self-appointed justice; the second half chains four moves — posing, hoisting the banner, declaring, judging — exposing how justice-talk can license private vengeance.",
    },
  ],
  "2014-cynicism": [
    {
      zh: "如果我只是一个批判者，我心中是想要把这个社会变得更好，我有一个可追求的目标，我才批判。可是嘲讽是一种什么口吻？是你再努力也没有用，你再做傻事，我来嘲讽。",
      en: "If I am only a critic, I want to make this society better; I have a goal worth pursuing, and that is why I criticise. But what is the tone of mockery? It says: no matter how hard you try, it is useless; go on, do something foolish, and I will mock you.",
      noteZh: "用连续追问把“批判”与“嘲讽”切开：前者有目标，后者取消行动意义。设问加对比，把抽象概念落到口吻上，短句收束有力。",
      noteEn: "A run of questions drives a wedge between critique and mockery: one has a goal, the other cancels the meaning of action. The rhetorical question plus contrast grounds an abstract concept in tone, and the short closing line lands hard.",
    },
    {
      zh: "犬儒主义的不甘心，不只是对社会不满；是实践过、追求过、理想幻灭以后，觉得“我一切看透了”，又不甘心放下自己的聪明，来嘲讽你们这些还在奋斗的人。",
      en: "The cynic’s resentment is not simply dissatisfaction with society. It comes after having tried, having pursued, having seen an ideal collapse: “I have seen through everything.” And yet the cynic cannot bear to give up the comfort of being clever, so he mocks those of you who are still striving.",
      noteZh: "三个“过”字排比铺出理想幻灭的历程，再以“不甘心放下聪明”点出犬儒的心理机制：嘲讽不是清醒，而是舍不得优越感。",
      noteEn: "The triple “having tried, having pursued, having seen” builds the arc of a collapsed ideal, then “cannot bear to give up being clever” names the cynic’s mechanism: mockery is not clarity but a refusal to surrender superiority.",
    },
    {
      zh: "犬儒主义者抱着这种不相信，又阻碍那些想要改变社会的人。到头来他们自我实现了：看我阻碍你，你实现不了，证明我是对的，我聪明。",
      en: "The cynic clings to disbelief and blocks those who want to change society. In the end the cynic is self-fulfilled: look, I blocked you, you could not achieve it — which proves I was right, and I am clever.",
      noteZh: "把“自我实现”这个正面词反用来描述犬儒的闭环：先阻碍，再以失败为证。归谬式收尾让弊病的社会后果一目了然。",
      noteEn: "It turns the positive term “self-fulfilled” against the cynic’s closed loop: block first, then cite the failure as proof. The reductio ending makes the social cost of the disease unmistakable.",
    },
  ],
  "2014-enter-world": [
    {
      zh: "这个超可怕：我们是不知不觉中就拿起了这么多东西，走到了今天。这个拿起的过程很容易，因为它在不知不觉中，社会就在方方面面、无时不刻地影响你。可是你今天要把它放下，就变得超难了。",
      en: "This is terrifying: we picked up so many things without realizing it, and that is how we got here today. The picking up is easy, because it happens without your noticing — society is shaping you in every aspect, at every moment. But putting it all down today becomes extraordinarily hard.",
      noteZh: "用“拿起”与“放下”的对比，将“入世容易，出世难”的抽象命题具象化。前半句以“超可怕”制造情感冲击，后半句用“方方面面、无时不刻”的排比强化社会影响的无所不在，最后以“超难”收束，形成强烈反差，使论证既有画面感又有说服力。",
      noteEn: "The contrast between “picking up” and “putting down” concretizes the abstract claim that entering the world is easy while leaving it is hard. The emotional punch of “terrifying” and the parallel phrasing “in every way, at every moment” reinforce society’s pervasive influence, ending with “extremely hard” to create a sharp contrast that is both vivid and persuasive.",
    },
    {
      zh: "这个时候，我那么努力地打辩论，是为了给自己一个不再打辩论的理由；我那么努力地在城市中工作和入世，是为了给自己一个很好的出世的理由。",
      en: "At this point, I debate so hard in order to give myself a reason to stop debating; I work so hard in the city and engage with the world in order to give myself a good reason to withdraw from it.",
      noteZh: "用对称的排比句式揭示了一个深刻的悖论：入世的努力反而成了出世的借口。前半句以“打辩论”为例，后半句扩展到“城市中工作和入世”，层层递进，将个人经验升华为普遍困境，语言节奏感强，情感落点沉重，极具感染力。",
      noteEn: "The symmetrical parallel structure reveals a profound paradox: efforts to enter the world become an excuse for leaving it. The first half uses debating as an example, the second expands to “working in the city, in the world,” elevating personal experience into a universal dilemma. The rhythmic language and heavy emotional landing make it deeply moving.",
    },
    {
      zh: "你说诸葛亮一生求什么？他最终想求的是“归去来兮，田园将芜胡不归”，他是想出世的。可是为了达到这个夙愿，又放不下心中的牵挂。他说我必须先做到“鞠躬尽瘁，死而后已”，为民拨下太平春之后才可以。可是他最后就没做到啊。很难。谢谢大家。",
      en: "What did Zhuge Liang seek in his life? In the end he wanted to go home: “Let me return; the fields are overgrown — why not return?” He wanted to leave the world. But to reach this wish he could not put down his attachments. He said he first had to “bend his back to the task until his dying day”, and only after bringing peace to the people could he go. In the end, he never made it. It is hard. Thank you.",
      noteZh: "以诸葛亮为例，用“归去来兮”与“鞠躬尽瘁”的对比，展现出世理想与入世牵挂的矛盾。反问句“你说诸葛亮一生求什么？”引发思考，最后以“可是他最后就没做到啊。很难。”短句收尾，戛然而止，余味悠长，将“出世难”的主题推向高潮。",
      noteEn: "Using Zhuge Liang as an example, the contrast between “Let me return” and “bend his back to the task” shows the conflict between the ideal of leaving and the attachments of entering. The rhetorical question “What did Zhuge Liang seek?” provokes reflection, and the abrupt ending “In the end, he never made it. It is hard.” leaves a lingering resonance, bringing the theme of “leaving is hard” to a climax.",
    },
  ],
  "2014-pang-youth": [
    {
      zh: "即使没有实验定论的科学也值得辩论，因为我们可以通过逻辑的推演来看谁更接近真，谁更接近这个世界的真相。",
      en: "Even science without experimental conclusions is worth debating, because we can use logical reasoning to see who is closer to the truth, who is closer to the truth of this world.",
      noteZh: "以让步开场，承认科学无定论却仍可辩论，随即用“逻辑推演”将战场从实验证据转向理性比较，为后续实然层面的交锋铺路，语气坚定而克制。",
      noteEn: "Opens with a concession: science without conclusive findings is still debatable, then pivots to 'logical reasoning' to shift the battleground from experimental evidence to rational comparison, setting up the empirical clash with a firm yet restrained tone.",
    },
    {
      zh: "你每提出一个你不知道的，我就可以给你提出一个客观因素跟你今天的行为是有因果关系的。",
      en: "Every time you mention something you don't know, I can propose an objective factor that has a causal relationship with your behavior today.",
      noteZh: "用“每……就……”的排比句式构建攻防节奏，将对方举证逐个消解为未知的客观因素，以因果链条的无限性反证自由意志的举证不能，逻辑压迫感极强。",
      noteEn: "Uses the parallel structure 'every time... I can...' to build an attacking rhythm, dissolving each opposing example into an unknown objective factor. The infinite causal chain turns the burden of proof against free will, creating strong logical pressure.",
    },
    {
      zh: "因为我的意志是自由的，所以我的爱是有意义的；",
      en: "Because my will is free, my love is meaningful;",
      noteZh: "以因果句式将自由意志与爱的意义直接挂钩，用最日常的情感经验为抽象哲学命题作结，短促有力，在结辩尾声留下情感落点，引发共鸣。",
      noteEn: "Links free will directly to the meaning of love through a causal sentence, grounding an abstract philosophical claim in everyday emotional experience. Brief and powerful, it leaves an emotional resonance at the close of the rebuttal.",
    },
  ],
  "2014-xiao-first": [
    {
      zh: "首先一个，我真的是那种没有巨星的命，但我得了一身巨星的病。",
      en: "First of all, I really am the type who doesn't have the fate of a superstar but suffers from all the ailments of one.",
      noteZh: "用“命”与“病”的对仗自嘲，把“巨星”一词拆成命运与毛病两面，一句立住人设：既无资格又满身脾气。反差制造笑点，也为后文“容易累、不耐烦”埋下伏笔。",
      noteEn: "The parallel between \"fate\" and \"ailments\" splits \"superstar\" into destiny and defect, establishing the persona in one line: no credentials, plenty of attitude. The contrast lands the joke and sets up the later confession of being tired and impatient.",
    },
    {
      zh: "就算我拿了第一名之后，我的演艺道路就被定型了，我再想转型当花瓶就有点不太可能了。",
      en: "Even if I take first place, my acting career would be pigeonholed, and it would be a bit impossible for me to transition into being a vase (a pretty face).",
      noteZh: "把“冠军”说成职业枷锁，又用“转型当花瓶”这种反向志向收尾，逻辑故意倒置：别人怕被定型为花瓶，他怕当不成花瓶。荒诞感正是其辩手式幽默的锋芒。",
      noteEn: "He frames the championship as a career trap, then caps it with the reverse ambition of \"transitioning into a vase.\" The logic is deliberately inverted: others fear being typed as a pretty face, he fears failing to become one. The absurdity is the edge of his debater's humor.",
    },
    {
      zh: "我刚才在外面看到一群穿的跟神经病似的选手，我就觉得，我们这个节目再怎么样，我觉得也是文化圈的事吧，我希望三位导师可以保证一下我们这个知识分子队伍的纯洁性，谢谢。",
      en: "Just now outside, I saw a bunch of contestants dressed like lunatics, and I thought, no matter what, this show is still a matter of the cultural circle, right? I hope the three mentors can guarantee the purity of our intellectual team. Thank you.",
      noteZh: "先以“神经病似的选手”制造敌我，再抬出“文化圈”“知识分子队伍的纯洁性”这类大词，用夸张的自我抬举完成反讽。越正经越可笑，攻击性与综艺感同时到位。",
      noteEn: "He first draws a line against \"contestants dressed like lunatics,\" then invokes grand terms like \"the cultural circle\" and \"the purity of our intellectual team.\" The exaggerated self-elevation is pure irony: the more earnest the tone, the funnier the attack, blending aggression with variety-show charm.",
    },
  ],
  "2014-xiao-single": [
    {
      zh: "而仅仅是我们有属于自己的一套选择伴侣的贵族标准。",
      en: "But simply because we have our own noble standards for choosing a partner.",
      noteZh: "这句把“贵族”从出身血统偷换为择偶标准，完成全篇最关键的概念翻转：贵族不是被赐予的身份，而是主动设定的门槛。定义一改，前面的“被迫单身”指控便不攻自破。",
      noteEn: "This line quietly swaps 'noble' from bloodline to standards of choosing a partner—the debate's key conceptual turn. Nobility becomes not a title bestowed but a threshold one sets oneself, which dismantles the earlier charge of being 'forced' into singlehood.",
    },
    {
      zh: "你要找一个人在一起摆脱单身是一件非常easy的事情，但是如果你要找到一个你愿意跟他相伴到老，那才是真的难。",
      en: "Finding someone to be with and escape being single is very easy, but if you want to find someone you're willing to spend the rest of your life with, that's truly difficult.",
      noteZh: "用“摆脱单身”与“相伴到老”构成轻重的对照，把辩题从“该不该单身”拉到“愿不愿将就”。前半句故意用 easy 放低姿态，后半句的“难”才砸得下来。",
      noteEn: "A contrast in weight between 'escaping singlehood' and 'growing old together' shifts the debate from whether to be single to whether to settle. The casual 'easy' lowers the guard so the closing 'difficult' lands hard.",
    },
    {
      zh: "亲爱的，你要相信，总有一天，有一个人会穿越拥挤的人潮，走到你面前，牵着你的手，这个人，你要等。",
      en: "Darling, believe that one day someone will cross the crowded crowd, come to you, hold your hand—this person, you must wait for.",
      noteZh: "整场最抒情的一句，用“穿越人潮—走到面前—牵起手”三个连续动作铺出画面，短句收尾的“你要等”把安慰变成命令，情绪落点极稳。",
      noteEn: "The most lyrical line of the speech: three successive actions—crossing the crowd, arriving, taking your hand—build a picture, and the clipped 'you must wait' turns comfort into command, landing the emotion firmly.",
    },
  ],
  "2015-elite-emigration": [
    {
      zh: "对方把一个人成为精英、得到今天的一切，完全看成了个人的东西：我成为精英，是靠我的天赋、我的奋斗。",
      en: "But they treat becoming an elite, and everything one has today, as entirely personal: I became an elite through my talent and my hard work.",
      noteZh: "先复述对方立场再拆解，是辩论中典型的“归谬铺垫”。用“完全”一词把个人奋斗论推到极端，为下文追问“国情”留出空间，反问尚未出手，张力已起。",
      noteEn: "Restating the opponent's position before dismantling it is a classic setup for reductio. The word \"entirely\" pushes the self-made narrative to its extreme, opening room for the coming question about national conditions; the tension rises before any question is asked.",
    },
    {
      zh: "这个国家倾其所有，帮助你成为今天的精英。可当改革开放走到这一步，想要转变生产方式、缩小贫富差距、让利还利于社会的时候，这些精英留给社会的回答是什么？",
      en: "This country gave everything it had to help you become the elite you are today. But now that reform has reached a point where it must change the growth model, narrow the gap and return some gains to society, what answer do these elites give?",
      noteZh: "“倾其所有”与“留给社会的回答”形成恩义与背弃的对照，排比三项政策目标后骤然收束为一句反问，把结构性的亏欠感压到听众面前，情感落点极重。",
      noteEn: "\"Gave everything\" is set against \"what answer do these elites give,\" contrasting beneficence with betrayal. Three parallel policy goals collapse into a single rhetorical question, pressing a sense of structural debt onto the audience with heavy emotional force.",
    },
    {
      zh: "我们今天的谴责，无非是弱者最后的一点声音：就是因为拦不住你，就想请你回头看看，你的背后还有故土。",
      en: "Our condemnation today is the last voice of the weak: because we cannot stop you, we ask you to turn around and see that there is still a homeland behind you.",
      noteZh: "以“无非是”主动示弱，反而卸掉道德审判的锋芒，把谴责转化为恳求。“回头看看”与“背后还有故土”构成空间意象，让抽象的家国责任落到一个可回望的方向上。",
      noteEn: "By conceding \"merely,\" the speaker disarms moral judgment and turns condemnation into entreaty. \"Turn around\" and \"a homeland behind you\" form a spatial image, grounding abstract national duty in a direction one can look back toward.",
    },
  ],
  "2015-xiao-confidence": [
    {
      zh: "他说：肖骁，你不是幽默，你是滑稽。你就是这桌上的一盘花生米，有没有你我根本不会去在意。",
      en: "He said, 'Xiao Xiao, you're not humorous—you're comical. You're just a plate of peanuts on this table; whether you're here or not, I couldn't care less.'",
      noteZh: "引用对手原话，用“幽默/滑稽”的一字之差和“一盘花生米”的轻贱比喻，把否定推到极致，为后文反转蓄势，也让“被去掉的最低分”有了回击的靶心。",
      noteEn: "By quoting the critic verbatim, the one-word gap between 'humorous' and 'comical' and the dismissive peanut metaphor push rejection to its extreme, setting up the later reversal and giving the 'lowest score' comeback a target.",
    },
    {
      zh: "但是我依然相信，他看到了我的不可替代；我依然相信，我让他看到了一盘花生米的价值。",
      en: "But I still believe he saw that I was irreplaceable; I still believe I showed him the value of a plate of peanuts.",
      noteZh: "两个“我依然相信”构成排比，把对方的贬语“花生米”原样接住并翻转成自我价值的证明，不靠攻击而靠重新定义，情绪落点稳而有力。",
      noteEn: "The parallel 'I still believe' twice takes the insult 'peanuts' and flips it into proof of self-worth—winning not by attack but by redefinition, landing the emotion firmly.",
    },
    {
      zh: "但其实，我们干嘛要抢着去做别人生活里的配角？我们干嘛总想着去复刻别人的成功？",
      en: "But really, why rush to be a supporting role in someone else's life? Why always think about replicating others' success?",
      noteZh: "连用两个反问，把“自卑—模仿”的惯性一把扭断，从个人故事抬升到普遍处境；“配角”与“复刻”两个词精准刺中比较心理，为下文“独一无二”铺路。",
      noteEn: "Two rhetorical questions snap the habit of feeling inferior and imitating, lifting a personal story to a universal condition; 'supporting role' and 'replicate' precisely target comparison, paving the way for 'uniqueness.'",
    },
  ],
  "2016-ai-work": [
    {
      zh: "工作本身不一定等于受苦。",
      en: "Work itself does not necessarily equal suffering.",
      noteZh: "短句收束前文对乔布斯的分析，把对方“工作即受苦”的隐含前提直接拆开。判断句干净利落，为后文“AI 接管机械部分、人保留创造部分”的论证腾出空间。",
      noteEn: "This short sentence caps the Jobs analysis and splits open the opponent's hidden premise that work means suffering. The clean declarative clears room for the later claim that AI takes the mechanical part while humans keep the creative part.",
    },
    {
      zh: "你认为人生所有的价值都寄托在那个拧瓶盖的过程里吗？",
      en: "Do you think all the value of a life rests in the process of tightening caps?",
      noteZh: "用反问把对方“不工作即无价值”推到荒谬处：若价值只在劳动，那价值就只剩拧瓶盖式的重复。具象意象加质问语气，情感落点很重，也顺势引出“养家糊口可敬但不止于此”的让步。",
      noteEn: "The rhetorical question pushes the opponent's “no work, no value” to absurdity: if value lies only in labour, it shrinks to cap-tightening repetition. A concrete image plus an accusing tone lands emotionally and sets up the concession that supporting a family is admirable but not the whole of value.",
    },
    {
      zh: "人类历史上的任何一次科技进步，从来都不是只替代人、把人舒舒服服变成动物，而是让人成为可以主宰这些、更强的人。",
      en: "No technological advance in human history has ever merely replaced people and comfortably turned them into animals. It has made people stronger — capable of mastering these forces.",
      noteZh: "用“不是……而是……”的对比句式重述历史规律，把对方的技术悲观论反转为乐观论据。“舒舒服服变成动物”是带讽刺的比喻，画面感强，又暗指享乐不等于堕落，为结辩的价值主张铺路。",
      noteEn: "The “not… but…” contrast restates a historical pattern and flips the opponent's technological pessimism into evidence for optimism. “Comfortably turned into animals” is a sardonic image that also hints pleasure is not degradation, paving the way for the closing value claim.",
    },
  ],
  "2016-baike-duel": [
    {
      zh: "在这个时代，已经没有大百科全书式的学问家了。就是一个信息爆炸的时代。没有人知道所有的学问。而我们只是要知道，对我们最有用的知识就可以了。",
      en: "In this era, there are no more scholars who know everything like a great encyclopedia. It is an age of information explosion. No one knows all there is to know; we only need to know the knowledge that is most useful to us.",
      noteZh: "先以“没有大百科式的学问家”拆掉“求全”的预设，再把立场收到“只要最有用的知识”。由破到立，一句话完成战场收缩。",
      noteEn: "It first removes the premise of omniscience—“no more encyclopedic scholars”—then narrows the stance to “only the most useful knowledge.” A single sentence moves from refutation to position.",
    },
    {
      zh: "事实上，你所想要接触到的知识，远远超过你所能够接触到的知识。",
      en: "In fact, the knowledge you want to access far exceeds the knowledge you are able to access.",
      noteZh: "用“想要接触”与“能够接触”的错位，把辩题从“速度不够”挪到“吸收不了”，为后文“深度与准确更重要”让出逻辑空间。",
      noteEn: "The mismatch between “want to access” and “able to access” shifts the motion from “speed is insufficient” to “we cannot absorb it all,” making room for the later claim that depth and accuracy matter more.",
    },
    {
      zh: "速度已经快到了一个你自己的理解力跟不上。相反，对你而言最重要的是如何精准地找到你需要的那一块。",
      en: "Speed has already outrun your own capacity to understand. What matters most, then, is how precisely you can find the piece you need.",
      noteZh: "承认速度已经足够，再把“精准找到”立为真正稀缺的能力；不否定对方事实，而是换掉衡量标准，是典型的议题重置。",
      noteEn: "It concedes that speed is sufficient, then presents “finding the right piece precisely” as the real scarcity. Rather than denying the opponent’s facts, it changes the yardstick—a clean reset of the issue.",
    },
  ],
  "2016-good-person": [
    {
      zh: "对方辩友今天实在是太聪明了。他们鼓励我们去做的人，并不是好人，是去做聪明人。聪明人就是知道在什么时候该做好人，什么时候不该做好人。",
      en: "Opponent, you are far too clever today. The person you encourage us to become is not a good person but a clever one — someone who knows when to be good and when not to.",
      noteZh: "开篇用“聪明”一词反打对方，把“做好人”偷换为“做聪明人”，一句话拆掉对方立论的道德外衣。三个短句层层递进，先扬后抑，讽刺锋利而不失礼貌，迅速夺回定义权。",
      noteEn: "Opening with “clever” as a counter-thrust, the speaker reframes “be good” as “be clever,” stripping the opponent’s stance of its moral cover in one stroke. Three short clauses build and then deflate, sharp yet polite, seizing the power to define terms.",
    },
    {
      zh: "题目问的不是“好人有没有可能被回报”，而是“在没有回报、甚至一定没有好下场的时候，你还要不要当好人”。",
      en: "The question is not “might goodness be rewarded” but “when there is no reward — indeed, when a bad end is certain — will you still be good?”",
      noteZh: "用“不是……而是……”的对照句式，把辩题从“回报概率”拉回“无回报时的选择”，精准点出对方回避题设。两个引号并置，让偷换与正解一目了然，是全场最清晰的论证锚点。",
      noteEn: "The “not… but…” construction pulls the motion back from “probability of reward” to “choice without reward,” pinpointing the opponent’s evasion. Two quoted formulations side by side expose the substitution and the true question — the clearest argumentative anchor of the speech.",
    },
    {
      zh: "这个时候，你还要求一个人去做那个白白送死的好人，这不是道德，这是残忍。",
      en: "To demand that a person still be the good person who dies for nothing is not morality; it is cruelty.",
      noteZh: "结尾用“不是……这是……”的否定判断完成情感落点，把对方的高调道德反转为“残忍”，一词定性，力量极重。短句收束，不留退路，是整篇最锋利的道德反诘。",
      noteEn: "The closing “not… it is…” judgment lands the emotional blow, recasting the opponent’s lofty morality as “cruelty” — one word that redefines everything. The short sentence leaves no exit, making it the sharpest moral rebuke in the piece.",
    },
  ],
  "2016-hate-memory": [
    {
      zh: "我们之所以觉得恨普遍，是因为新闻报道里、记忆深刻处留下的印象全都是恨。这恰恰证明恨给人的冲击很强，让我们觉得很普遍。",
      en: "We think hate is common because the news, and the places where memory runs deepest, are full of hatred. That proves only that hate strikes us hard, which makes it feel common.",
      noteZh: "以因果倒置拆解对方前提：不是恨普遍才被记住，而是恨冲击强才显得普遍。把“印象”与“事实”切开，一句完成归谬。",
      noteEn: "It reverses cause and effect to dismantle the opponent's premise: hate is not remembered because it is common; it feels common because it strikes hard. Separating impression from fact, one line completes the reductio.",
    },
    {
      zh: "如果对方真的对这些人类的苦难习以为常，我觉得这恰恰是人心的麻木，是你对同胞的爱已经淡漠了，你才会觉得这些恨是习以为常的。",
      en: "If the other side really has become used to this human suffering, I think that shows a numbness of the heart: your love for your fellow human beings has grown faint, and that is why hatred feels routine to you.",
      noteZh: "把对方的“习以为常”反手定义为麻木，并将麻木归因于爱的淡漠。借对方论据反证己方立场，语带道德重量而不失克制。",
      noteEn: "It turns the opponent's “routine” into numbness and traces that numbness to a fading of love. The opponent's own evidence is reversed to support the speaker's side, carrying moral weight without losing restraint.",
    },
    {
      zh: "你就是有一种念念不忘：心头有一件事情没有了，这叫做恨。所以恨总是有一件事情需要你去做。",
      en: "You cannot stop thinking about it: something in your heart is unfinished. That is hate. So hate always gives you something to do.",
      noteZh: "用“未完成”定义恨，把抽象情绪落到具体的心头悬事，再推出“总有事要做”的结论。短句收束，定义即论证，干净有力。",
      noteEn: "It defines hate as “unfinished business,” grounding an abstraction in a concrete lingering task, then draws the conclusion that hate always leaves you something to do. Short clauses make the definition itself the argument — clean and forceful.",
    },
  ],
  "2016-love-memory": [
    {
      zh: "爱是刻写在基因深处的，人必须去爱；恨是一种理性判断和思考，人不是一定要去恨。",
      en: "Love is written deep in the genes, and human beings must love; hate is a rational judgment and calculation, and human beings need not hate.",
      noteZh: "用“刻写在基因深处”与“理性判断”对举，把爱与恨从情绪层面提升到存在层面：爱是必然，恨是选择。对偶句式短促有力，为全篇立下价值基调。",
      noteEn: "By opposing “written deep in the genes” to “rational judgment,” the line lifts love and hate from emotion to existence: love is necessity, hate is choice. The balanced clauses are crisp and set the debate’s value baseline.",
    },
    {
      zh: "英国军队攻入柏林的时候，要把威廉二世教堂的圆顶拆掉，把十字架上钉满从考文垂带来的钉子，那是多么深的仇。",
      en: "When British troops entered Berlin, they wanted to tear down the dome of the Kaiser Wilhelm Memorial Church and cover its cross with nails brought from Coventry. What a deep hatred.",
      noteZh: "用“拆圆顶”“钉满考文垂的钉子”这一具体到近乎残酷的细节，把抽象的国仇具象化；随后以反问收束，让“多么深的仇”有了可触摸的重量，也为下文“十年即和解”蓄势。",
      noteEn: "The concrete, almost brutal detail — tearing down the dome, studding the cross with nails from Coventry — makes abstract national enmity tangible. The closing exclamation gives “how deep” real weight and sets up the coming reversal: reconciliation within a decade.",
    },
    {
      zh: "在海地地震的废墟中，救援人员七十二小时之后突然听到一声婴儿的啼哭，抱着他，像爱自己的孩子一样爱他，是不是也让你觉得刻骨铭心？",
      en: "In the ruins of the Haiti earthquake, rescue workers suddenly heard a baby cry after seventy-two hours; they held the child and loved it as their own. Does that not also engrave itself on you?",
      noteZh: "以“废墟”“七十二小时”“一声啼哭”构成强烈画面，再用“像爱自己的孩子一样”把陌生人的爱推到亲情高度；末句反问直接叩问听众，把“突如其来的爱同样刻骨”这一论点变成共情体验。",
      noteEn: "“Ruins,” “seventy-two hours,” “a baby’s cry” build a vivid image, and “loved it as their own” raises strangers’ love to kinship. The final rhetorical question turns the claim that sudden love also engraves itself into shared feeling.",
    },
  ],
  "2016-pang-ethics": [
    {
      zh: "只有有强制力才能被称之为伦理",
      en: "Only with coercive force can it be called ethics",
      noteZh: "庞颖引用对方一辩的回答，揭示其循环论证。",
      noteEn: "Pang Ying quotes the opposing first debater's response, revealing circular reasoning.",
    },
    {
      zh: "伦理要求的东西没有被完全地包在法律里面，所以它不可能是一个子集",
      en: "What ethics requires is not completely encompassed by law, so it cannot be a subset",
      noteZh: "核心反驳，用具体例子论证伦理与法律的关系。",
      noteEn: "Core rebuttal, using concrete examples to argue the relationship between ethics and law.",
    },
    {
      zh: "伦理只是一个非常单一的考量",
      en: "Ethics is just one very single consideration",
      noteZh: "强调市场禁区划定需综合考量，不能仅凭伦理。",
      noteEn: "Emphasizes that delineating market forbidden zones requires comprehensive consideration, not just ethics.",
    },
  ],
  "2016-pang-gun-free": [
    {
      zh: "您方这个时候禁掉良民手里的枪，那个犯罪人手里的枪怎么禁？",
      en: "If you ban guns from law-abiding citizens, how do you ban the guns in criminals' hands?",
      noteZh: "以反问直击对方禁枪方案的核心漏洞：无法收缴犯罪者手中的非法枪支。",
      noteEn: "A rhetorical question that strikes at the core flaw of the opponent's ban plan: it cannot confiscate illegal guns from criminals.",
    },
    {
      zh: "两者获得黑枪的难度哪个更大？",
      en: "Which is harder: obtaining a black gun in each world?",
      noteZh: "通过对比禁枪与控枪世界获取黑枪的难度，论证禁枪能抬高犯罪成本。",
      noteEn: "By comparing the difficulty of obtaining black guns in a ban versus control world, she argues that a ban raises the cost of crime.",
    },
    {
      zh: "十年的代价换来长治久安值不值得？",
      en: "Is a ten-year cost worth long-term peace and stability?",
      noteZh: "将过渡期成本框架为一次性代价，换取长期安全收益，回应对方对过渡期的质疑。",
      noteEn: "Frames the transition cost as a one-time price for long-term safety benefits, responding to the opponent's concerns about the transition period.",
    },
  ],
  "2016-pang-rights-free": [
    {
      zh: "来自人的错人可以改，来自天的错我就只能认命",
      en: "Human errors can be corrected, but Heaven's errors I can only accept as fate",
      noteZh: "对比两种权利观的可修正性。",
      noteEn: "Contrasts the corrigibility of the two views of rights.",
    },
    {
      zh: "善恶不是先天的，是社会的，是人类本身的",
      en: "Good and evil are not innate; they are social, they are human themselves",
      noteZh: "庞颖以此反驳权利天赋。",
      noteEn: "Pang Ying uses this to rebut natural rights.",
    },
    {
      zh: "为什么在以前的时代，我想要贪我就可以抢，在现在的时代不可以？",
      en: "Why in earlier times could I rob if I wanted to be greedy, but in modern times I cannot?",
      noteZh: "用历史变化追问天意是否自我改变。",
      noteEn: "Uses historical change to ask whether Heaven's will changes itself.",
    },
  ],
  "2016-pang-rights-inquiry": [
    {
      zh: "正当性的来源应该看社会共识",
      en: "The source of legitimacy should depend on social consensus",
      noteZh: "对方辩友的核心主张，庞颖随后质疑无共识时如何适用。",
      noteEn: "The opposing debater's core claim; Pang Ying then questions how it applies without consensus.",
    },
    {
      zh: "契约是人达成的思想上的共识",
      en: "Contracts are intellectual consensus reached by humans",
      noteZh: "庞颖概括对方第一个论点，并追问契约背后的理念可否不同。",
      noteEn: "Pang Ying summarizes the opponent's first argument and asks whether the ideas behind contracts can differ.",
    },
    {
      zh: "是不是权利天赋也能带来积极的改变",
      en: "Doesn't this show that Heaven-endowed rights can also bring positive change?",
      noteZh: "庞颖用美国宪法第十四条修正案为例，反驳对方改革只能靠人赋权利的观点。",
      noteEn: "Pang Ying uses the Fourteenth Amendment as an example to refute the opponent's claim that reform requires human-endowed rights.",
    },
  ],
  "2016-xiao-friend-betrayal": [
    {
      zh: "请尊重我可以独立处理好自己感情问题的权利",
      en: "Please respect my right to handle my own emotional problems independently",
      noteZh: "核心论点：朋友应尊重当事人的自主权。",
      noteEn: "Core argument: friends should respect the person's autonomy.",
    },
    {
      zh: "刚你发现你的朋友被恋人背叛，你会不会告诉你的朋友？",
      en: "Just now, if you discover your friend has been betrayed by their partner, would you tell your friend? Let me tell you the drawbacks of doing so.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "比如说我和甜甜两口子，你告诉我：哎呀，肖骁，甜甜出轨了。",
      en: "For example, with me and Tiantian as a couple, you tell me: 'Oh, Xiao Xiao, Tiantian cheated.' What's my first reaction? I go home and ask him: 'Sister Fan, Zhou Sicheng told me you went into a district with a man whose back and pants were cursing wildly.'",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
  ],
  "2016-xiao-tell-partner": [
    {
      zh: "这件事情不说，会在你的心里埋下一颗种子。",
      en: "Not saying this plants a seed in your heart.",
      noteZh: "把“隐瞒”这一抽象行为具象为一颗种子，为后文“种子发达”的推演埋下伏笔。比喻轻巧却带威胁感，让听众自行想象后果，比直接说“会出问题”更有说服力。",
      noteEn: "It turns the abstract act of concealment into a concrete seed, setting up the later image of the seed growing. The metaphor is light but ominous, letting the audience imagine the consequences instead of being told outright.",
    },
    {
      zh: "又在你的人生当中以后经历任何的争吵，这个种子会发达。",
      en: "And later in your life, through any argument, this seed will grow.",
      noteZh: "承接“种子”比喻并推向生长，把一次隐瞒与未来无数次争吵串成因果链。句式虽口语，但“发达”一词带着夸张的民间色彩，反而强化了隐患不断膨胀的压迫感。",
      noteEn: "It extends the seed metaphor into growth, linking one concealment to countless future arguments in a causal chain. The colloquial word for “flourish” adds a folk exaggeration that heightens the sense of an expanding threat.",
    },
    {
      zh: "因为当我跟你在一起的时候，我为你戴上了紧箍咒，我们两个共同度过那九九八十一难。",
      en: "Because when I am with you, I put the golden headband on for you, and together we endure the eighty-one trials.",
      noteZh: "借《西游记》的紧箍咒与八十一难，把恋爱中的约束与共苦转成神话图景。前半句说自我约束，后半句说共同承担，一收一放之间把“修行者心态”落成可感的画面。",
      noteEn: "Borrowing the golden headband and the eighty-one trials from Journey to the West, it recasts romantic restraint and shared hardship as mythic imagery. Restraint in the first half, shared endurance in the second, turning the “cultivator's mindset” into a vivid picture.",
    },
  ],
  "2016-xiao-women-pursue": [
    {
      zh: "我不让你们追，不是怕你们追不到，而是怕你们每次都追到，但永远追不到真爱。",
      en: "I'm telling you not to pursue, not because I'm afraid you won't succeed, but because I'm afraid you'll succeed every time yet never catch true love.",
      noteZh: "用“不是怕……而是怕……”的递进转折，把“追不到”与“追到却得不到真爱”对置，制造反直觉落差；两个“追到”重复又反转，短句收束，情感落点锋利。",
      noteEn: "The 'not because...but because...' turn sets up a counterintuitive contrast between failing to win someone and winning every time yet never finding true love. The repeated 'succeed' twists into its opposite, and the short closing lands with emotional force.",
    },
    {
      zh: "一个女生可以尽情地享受别人追求她的快乐，可是当你们顺不顺身去追求一个男生的时候，她感受到的是尴尬不是快乐。",
      en: "A woman can fully enjoy the happiness of being pursued, but when you pursue a man, whether smoothly or not, what he feels is awkwardness, not joy.",
      noteZh: "以“快乐”与“尴尬”正反对照，把男女在被追时的心理差异摆上台面；前半句铺陈女生的享受，后半句急转直下，用“不是快乐”否定收尾，论证有落差感。",
      noteEn: "The contrast between 'happiness' and 'awkwardness' lays out the psychological gap between men and women when being pursued. The first half builds up a woman's enjoyment, then the second half pivots sharply, ending on the negation 'not joy'—an argument with real落差.",
    },
    {
      zh: "勇敢残忍地拒绝一个女生，才是对她最大的温柔。",
      en: "Bravely and cruelly rejecting a girl is the greatest tenderness you can show her.",
      noteZh: "“残忍”与“温柔”看似矛盾，却被“勇敢”焊接成一句悖论式判断；短句斩钉截铁，把拒绝从伤害重新定义为担当，是全篇情感与立场的收束点。",
      noteEn: "'Cruel' and 'tender' seem contradictory, yet 'bravely' welds them into a paradoxical judgment. The short, decisive sentence redefines rejection from harm into responsibility—the emotional and argumentative landing point of the whole speech.",
    },
  ],
  "2017-opportunity-vision": [
    {
      zh: "外部机遇，我觉得就是两件事：第一件叫时势，第二件叫环境。",
      en: "External opportunity, I think, comes down to two things: the times, and the environment.",
      noteZh: "用「两件事」把抽象的「机遇」拆成时势与环境，先立框架再展开，让后面的时代变化有处安放。短句干净，定义式开头在演讲里最能抓住听众。",
      noteEn: "By splitting the abstract idea of “opportunity” into two things — the times and the environment — she sets up a framework before elaborating, giving the later examples a place to land. The short, definitional opening is one of the most gripping moves in a speech.",
    },
    {
      zh: "一个人能不能够抓住机遇，有的时候真的不怪他自己，而怪机遇。",
      en: "Whether a person can seize an opportunity sometimes has nothing to do with the person. The fault lies with the opportunity itself.",
      noteZh: "把日常归因「怪自己不努力」整个翻转成「怪机遇」，一句完成立场反转，是全场的论点支点。口语的「怪」字重复使用，反而让转折更锋利、更好记。",
      noteEn: "She flips the everyday blame — “you didn’t try hard enough” — into “blame the opportunity,” reversing the stance in a single sentence; this is the fulcrum of the whole speech. The colloquial repetition of “blame” makes the turn sharper and more memorable.",
    },
    {
      zh: "这个世界上很无奈的，有一种东西，你无论怎么靠自身的努力改变不了，而需要一个人点醒。",
      en: "There is something very helpless about this world: some things you cannot change, no matter how hard you try on your own. You need someone to wake you up to them.",
      noteZh: "先承认「无奈」，再引出「需要一个人点醒」，用让步把论点推向情感落点，避免说教感。长句蓄势，紧接「这个东西叫眼界」的短句收束，节奏对比极强。",
      noteEn: "She first concedes the helplessness, then introduces the need for someone to wake you up, using concession to carry the argument to an emotional landing rather than sounding preachy. The long build-up is closed by the short line “that thing is called breadth of vision,” creating a strong rhythmic contrast.",
    },
  ],
  "2017-xiao-borrow": [
    {
      zh: "往往最打动我们现代人的，是我们内心最朴实的情感波动。",
      en: "What often moves us modern people most are the most simple emotional fluctuations in our hearts.",
      noteZh: "强调朴实情感的力量，'情感波动'译为'emotional fluctuations'保留原词形象。",
      noteEn: "Emphasizes the power of simple emotions; 'emotional fluctuations' retains the original imagery.",
    },
    {
      zh: "借天地，敬众生，见自己，不外如是。",
      en: "Borrowing heaven and earth, respecting all beings, seeing oneself—that's exactly it.",
      noteZh: "排比句式，'不外如是'意为'不过如此'，用破折号连接，简洁有力。",
      noteEn: "Parallel structure; '不外如是' means 'that's exactly it', connected with a dash for conciseness and impact.",
    },
    {
      zh: "他实现的不是他一个人的音乐梦想，他实现的是所有平凡人的英雄梦想。",
      en: "He is not just realizing his own musical dream; he is realizing the heroic dream of all ordinary people.",
      noteZh: "对比结构，'不是……而是……'，译文用'not just... but...'保留对比。",
      noteEn: "Contrastive structure 'not... but...', rendered as 'not just... but...' to preserve the contrast.",
    },
  ],
  "2018-anxiety-marketing": [
    {
      zh: "广告说“我的产品更好，你可以买”；焦虑营销说“你不买，你的人生就要完蛋”。这两句话之间，隔着一整个伦理问题。",
      en: "Advertising says, “my product is better; you may buy it.” Anxiety marketing says, “if you do not buy, your life is over.” Between those two sentences lies an entire ethical question.",
      noteZh: "用两句对仗的引语把“激发需求”与“制造恐惧”并置，落差一目了然；末句以“隔着一整个伦理问题”收束，把具体对比抬升为道德命题，短促有力。",
      noteEn: "Two parallel quotations set “stimulating demand” against “manufacturing fear”, making the gap visible at a glance; the closing line lifts a concrete contrast into a moral question, brief and forceful.",
    },
    {
      zh: "这不是在解决问题，这是在把“担心”升级成“恐惧”，再把“恐惧”包装成“必须立即购买”。",
      en: "This is not solving a problem. It is upgrading “worry” into “fear”, and then packaging “fear” as “you must buy now”.",
      noteZh: "先以“不是……而是……”否定对方框架，再用“升级”“包装”两个动词串起情绪加工的链条，把抽象的营销机制写成可追踪的步骤，节奏递进。",
      noteEn: "A “not… but…” construction rejects the opposing frame, then two verbs, “upgrading” and “packaging”, chain the emotional process into traceable steps, giving the argument momentum.",
    },
    {
      zh: "焦虑营销做的，就是先把人推到悬崖边，再卖给他一根绳子。你说这根绳子有价值，可如果没有人推他，他根本不需要这根绳子。",
      en: "Anxiety marketing pushes people to the edge of a cliff and then sells them a rope. You say the rope has value; but if no one pushed them, they would not need the rope at all.",
      noteZh: "悬崖与绳子的比喻把“制造恐惧再卖解药”具象化；随后主动替对方承认“绳子有价值”，再以反事实一刀切断，让步后反击，逻辑闭合。",
      noteEn: "The cliff-and-rope image concretizes “manufacture fear, then sell the cure”; the speaker concedes the rope “has value” and then cuts it away with a counterfactual, a concession-and-rebuttal that closes the argument.",
    },
  ],
  "2018-burn-money-con": [
    {
      zh: "如果烧钱本身能创造效率，那世界上所有亏损企业早就都成了效率典范。",
      en: "If burning money by itself created efficiency, every loss-making company in the world would long ago have become a model of efficiency.",
      noteZh: "用归谬法把对方前提推到荒谬处：若烧钱即效率，亏损企业岂非效率典范？一句反问式假设，轻巧拆掉整条论证地基。",
      noteEn: "A reductio ad absurdum: if burning money meant efficiency, loss-makers would be efficiency models. This single hypothetical collapses the opponent's premise without raising the voice.",
    },
    {
      zh: "这不是在建立品牌，这是在租用户。租金一停，用户就退租。",
      en: "This is not building a brand; it is renting users. When the rent stops, the tenants move out.",
      noteZh: "把补贴获客重新命名为“租用户”，一个比喻完成概念偷换的揭穿；后半句顺势延伸“退租”，短促对仗，收束干脆，令人过耳不忘。",
      noteEn: "Reframing subsidy-driven acquisition as “renting users” exposes the conceptual sleight of hand; the follow-up “tenants move out” extends the metaphor in clipped parallel clauses that land hard.",
    },
    {
      zh: "你有好产品，烧不起，你死；你没有好产品，烧得起，你活。",
      en: "You have a good product but cannot burn, you die; you have a bad product but can burn, you live.",
      noteZh: "两组排比正反对照，把“资本成为唯一变量”的荒谬压缩成四短句；节奏如判决书，情感落点直指市场规则被扭曲的核心。",
      noteEn: "Two parallel antitheses compress the absurdity of capital as the sole variable into four short clauses; the verdict-like rhythm drives home how the market's rules are distorted.",
    },
  ],
  "2018-burn-money-pro": [
    {
      zh: "这些都不是“烧完就死”，而是“烧出一个基础设施”。",
      en: "None of these “burned to death”; they burned an infrastructure into existence.",
      noteZh: "用“烧完就死”与“烧出基础设施”构成对仗式反转，把对方“不可持续”的指控直接翻成建设性成果，短句收束前文四个案例，节奏干脆，落点有力。",
      noteEn: "The antithesis between “burned to death” and “burned an infrastructure into existence” flips the sustainability charge into a constructive result. The short closing line caps four examples and lands with clean rhythm.",
    },
    {
      zh: "它的问题不是“烧钱”，而是“烧完之后有没有留下东西”。",
      en: "The problem is not “burning money” but “whether anything is left after the burning”.",
      noteZh: "以“不是……而是……”的句式重新划定争点，把浪费指控从手段转移到结果，为后文“留下习惯与网络”的排比铺路，是典型的定义权争夺。",
      noteEn: "The “not… but…” construction redraws the issue, shifting the waste charge from means to outcome. It sets up the later parallel of habits and networks and contests the definition itself.",
    },
    {
      zh: "烧钱营销当然有风险，可它不是“中国式”的耻辱，它是“中国式”的速度。",
      en: "Burn-money marketing carries risks, certainly. But it is not the shame of the “China-style”; it is the speed of the “China-style”.",
      noteZh: "结句用“耻辱”与“速度”的对举完成价值翻转，先承认风险再反打标签，把对方扣上的贬义帽子夺回为褒义，情感落点强而收束全篇。",
      noteEn: "The closing line reverses the value by opposing “shame” to “speed”. It concedes risk, then reclaims the pejorative label as praise, ending the speech on a strong emotional beat.",
    },
  ],
  "2018-celebrity-congruence": [
    {
      zh: "我们愿意彼此包装自己，所以我们才能够相合的相处。",
      en: "We are willing to package ourselves for each other, and that is why we can get along harmoniously.",
      noteZh: "此句以因果句式点明“包装”的正面价值，将通常被贬低的“表里不一”转化为社会合作的必要条件，反转有力。",
      noteEn: "This sentence uses a causal structure to highlight the positive value of 'packaging,' turning the usually derogated 'inconsistency' into a necessary condition for social cooperation—a powerful reversal.",
    },
    {
      zh: "我内心深处，为什么不能告诉我自己，我其实真的很讨厌他。",
      en: "Deep inside, why can't I tell myself that I actually really dislike him?",
      noteZh: "以反问句直击内心真实情感的合理性，挑战社会对“表里如一”的绝对要求，情感落点鲜明，引发共鸣。",
      noteEn: "With a rhetorical question, it directly challenges the absolute demand for 'consistency' by affirming the legitimacy of inner true feelings, creating a vivid emotional impact and resonance.",
    },
    {
      zh: "我不要把我的储藏室清空，我不要被社会格式化一模一样。",
      en: "I don't want to clear out my inner storage room; I don't want to be formatted exactly the same as society.",
      noteZh: "运用“储藏室”和“格式化”的比喻，形象地捍卫个人内心空间的独立性，排比句式强化了拒绝被同化的坚定立场。",
      noteEn: "Using metaphors of a 'storage room' and 'formatting,' it vividly defends the independence of one's inner space, and the parallel structure reinforces the firm stance against assimilation.",
    },
  ],
  "2018-environment-human-1": [
    {
      zh: "提倡一个正确的价值，对这个社会是有用的，因为价值是行为的引导。",
      en: "Advocating a correct value is useful to society, because values guide behavior.",
      noteZh: "以因果句式点明价值与行为的关系，为后续论证奠定基础，简洁有力。",
      noteEn: "This causal sentence clarifies the relationship between values and behavior, laying a foundation for the argument with concision and force.",
    },
    {
      zh: "我们讨论“以人为本”的概念的时候，都是在于冲突当中才要讨论“本”的概念。",
      en: "We discuss the concept of 'people-oriented' only when there is a conflict.",
      noteZh: "揭示“本”的讨论源于冲突，将抽象概念拉回现实困境，具有转折与深化论证的作用。",
      noteEn: "It reveals that discussions of 'the fundamental' arise from conflict, grounding an abstract concept in real dilemmas and deepening the argument with a turn.",
    },
    {
      zh: "可是猪跟老虎再珍贵，我都不敢站在这里告诉大家他比你的父母珍贵。",
      en: "But no matter how precious pigs and tigers are, I dare not stand here and tell everyone they are more precious than your parents.",
      noteZh: "用对比和情感冲击强调人伦优先，以“不敢”凸显道德底线，极具感染力。",
      noteEn: "Through contrast and emotional impact, it emphasizes the priority of human ties, using 'dare not' to highlight a moral bottom line with great power.",
    },
  ],
  "2018-environment-human-2": [
    {
      zh: "以人为本不是好的选择，是我们唯一的选择",
      en: "Being people-oriented is not a good choice; it is our only choice.",
      noteZh: "强调唯一性，加强论证力度。",
      noteEn: "Emphasizes uniqueness, strengthening the argument.",
    },
    {
      zh: "我现在谈的是活不活，不是发展不发展",
      en: "I am talking about living or not, not development or not.",
      noteZh: "通过对比区分生存底线与发展问题。",
      noteEn: "Contrasts survival bottom line with development issues.",
    },
    {
      zh: "我们遇到的是无奈，可是我们有办法",
      en: "What we encounter is helplessness, but we have a way.",
      noteZh: "承认无奈但坚持选择，体现辩证。",
      noteEn: "Acknowledges helplessness while insisting on a choice, showing dialectical thinking.",
    },
  ],
  "2018-globalization-cooperation": [
    {
      zh: "人们当然有合作，也有竞争，可是在竞争当中，我们从竞争当中之所以能够获得利益，比如说这场辩论比赛，我们借由跟对方竞争，我们能够自我提升。",
      en: "People certainly have cooperation and competition, but in competition, the reason we can benefit—for example, in this debate competition, by competing with our opponents, we can improve ourselves.",
      noteZh: "以现场辩论赛为例，把抽象的“竞争获益”落到双方自我提升的具体经验上，用切身场景消解“竞争即零和”的直觉，为后文“竞争以合作为基础”铺路。",
      noteEn: "By using the live debate itself as an example, it grounds the abstract claim that competition benefits both sides in concrete self-improvement, dissolving the zero-sum intuition and paving the way for \"competition rests on cooperation.\"",
    },
    {
      zh: "我们之所以能够双方都执生正硬，因为我们双方都愿意遵守一个更公平、更稳固的基础。",
      en: "The reason both sides can achieve positive-sum outcomes is that both are willing to abide by a fairer, more stable foundation.",
      noteZh: "用“公平稳固的基础”把正和结果归因于共同遵守的规则，是全场论证的枢纽句：先立条件，再反推无规则则沦为弱肉强食，逻辑链条由此展开。",
      noteEn: "It attributes positive-sum outcomes to shared adherence to fair, stable rules—the pivot of the whole case: establish the condition first, then argue that without it we fall into the law of the jungle.",
    },
    {
      zh: "你们不是我们的敌人，我们也不是你们的敌人，从某一个层次来看，我们在竞争，从更高阶层来看，我们是在为真理而合作",
      en: "You are not our enemies, and we are not yours. From one level, we are competing; from a higher level, we are cooperating for truth",
      noteZh: "排比加层递，把“敌人/对手”与“竞争/合作”两组对立并置，再用“某一层次—更高阶层”抬升视角，情感落点强，收束全场价值。",
      noteEn: "Parallelism plus escalation sets enemy/opponent and competition/cooperation side by side, then lifts the view from one level to a higher one—an emotionally strong close to the case's value.",
    },
  ],
  "2018-god-proof": [
    {
      zh: "科学之所以脱离巫术而存在，之所以从神学这种自带解释体系的学科里脱离出来，就是因为它承认自己有可证伪性。如果对方今天说科学万能，这是在神化科学。",
      en: "Science became science by separating itself from magic, and from theology with its ready-made explanatory system, precisely because it admits its own falsifiability. If you now say science is omnipotent, you are mythologising science.",
      noteZh: "用“之所以……之所以……就是因为”的排比句，把科学的自我限定讲成它区别于巫术与神学的根本。末句反手一击：把“科学万能”判为神化科学，等于用对方的武器反打对方，转折干净有力。",
      noteEn: "The parallel “precisely because” clauses define science by its self-limitation, the very thing that separates it from magic and theology. The closing turn is sharp: calling science omnipotent is itself mythologising it, turning the opponent’s weapon against them.",
    },
    {
      zh: "可是你怎么样向我证明，你的头顶上没有悬着一个三维的球？只有那个三维世界的人能告诉你。",
      en: "But how would you prove to me that there is no three-dimensional sphere suspended above your head? Only someone from that three-dimensional world can tell you.",
      noteZh: "用二维生物无法证明头顶悬着三维球的比喻，把“维度之外不可证”这个抽象认识论问题变成可感的画面。反问逼人自省，末句给出唯一答案，逻辑闭环又留有余味。",
      noteEn: "The flatlander who cannot prove a sphere hangs overhead turns an abstract epistemological point into a vivid image. The rhetorical question forces self-examination, and the final line supplies the only answer, closing the argument while leaving an aftertaste.",
    },
    {
      zh: "我们仿佛以为神在决定我们的命运，是一种束缚；可是你仔细想就会发现，一个完全没有神的世界，也是一个完全没有自由的世界。",
      en: "We assume that a God who decides our fate is a constraint. But look closely: a world with absolutely no God is also a world with absolutely no freedom.",
      noteZh: "结辩的悖论式收束：先复述常识“神是束缚”，再用“可是你仔细想”翻转，把无神世界等同于无自由世界。两个“完全没有”对称落地，把全场的可知与不可知之争收成一句警句。",
      noteEn: "A paradoxical closing: first restating the common view that God is a constraint, then reversing it with “look closely” to equate a godless world with a freedomless one. The symmetrical “absolutely no” phrases compress the whole knowable/unknowable debate into one aphorism.",
    },
  ],
  "2018-immortality-disaster": [
    {
      zh: "一个人生活得精不精彩，有没有价值，就像邱岑刚才提到过的，而不是由长度来判断，是由宽度来判断，而更大的弧度是由自我的认知来判断。",
      en: "Whether a person's life is wonderful and valuable—as Qiu Cen just mentioned—is not judged by length but by breadth, and the greater arc is judged by self-perception.",
      noteZh: "用“长度／宽度／弧度”三层递进把抽象的价值观变成可丈量的空间意象，先立标准再谈长生，为全场论证搭好地基。",
      noteEn: "A three-step progression—length, breadth, arc—turns an abstract value judgment into measurable spatial imagery, setting the standard before discussing immortality and laying the groundwork for the whole case.",
    },
    {
      zh: "我们的人在我们身边，我们朋友们聚在一起是这么有限，亲人在我们陪在旁边的时间是这么有限，求学的时间是这么有限，拼事业的时间是这么有限，所以才会产生动力。",
      en: "The people around us, the time friends gather together is so limited, the time we spend beside loved ones is so limited, time for education is so limited, time to strive in our careers is so limited—that's why motivation arises.",
      noteZh: "四个“是这么有限”排比叠加，把“时间有限”从命题压成切身感受，最后一句“所以才会产生动力”完成因果收束，节奏与说服力同时到位。",
      noteEn: "Four parallel clauses of “so limited” press the premise of limited time into felt experience, and the closing “that's why motivation arises” completes the causal chain—rhythm and persuasion arrive together.",
    },
    {
      zh: "时间、岁月、衰落是我们的退场机制。剥夺了这个退场机制，一辈子一路年轻到老死，痛苦死了，累死了。",
      en: "Time, years, and decline are our exit mechanism. Deprive us of this exit mechanism, and being young all the way until old death—it's agonizing, exhausting.",
      noteZh: "把衰老重新定义为“退场机制”，一个词翻转了全场的价值判断：衰老不是损失而是慈悲。末句用口语化的“痛苦死了，累死了”收尾，情绪落点极重。",
      noteEn: "By redefining aging as an “exit mechanism,” one phrase overturns the debate's value judgment: decline is not loss but mercy. The colloquial close—“agonizing, exhausting”—lands the emotional punch.",
    },
  ],
  "2018-innocence-worldliness": [
    {
      zh: "我们人人都不得不世故，就像对方所讲的，因为世故是手段，世故是工具，可是你要的是什么？你要的是天真，不要这时候误以为你要的是世故。",
      en: "We all have to be sophisticated, as the other side said, because sophistication is a means, a tool. But what do you want? You want innocence. Don't mistakenly think you want sophistication.",
      noteZh: "以让步开场，承认世故的必要性，随即用“手段/工具”与“目的”的区分完成转折，再用反问逼出价值选择，逻辑清晰且富有煽动力。",
      noteEn: "Opens with a concession, acknowledging the necessity of sophistication, then pivots by distinguishing 'means/tool' from 'goal,' and uses a rhetorical question to force a value choice—clear logic with strong persuasive force.",
    },
    {
      zh: "要世故，马戏团的狗熊都可以世故。我看马戏团，一个狗熊为了一块饼干，可以学着去骑小车，走钢索，带着个红鼻头，摇摇晃晃踩气球。",
      en: "To be sophisticated—even a circus bear can be sophisticated. I've seen a circus: a bear, for a cookie, can learn to ride a small bike, walk a tightrope, wear a red nose, wobble and step on a ball.",
      noteZh: "用马戏团狗熊的比喻将“世故”贬为条件反射式的驯化，画面滑稽而尖锐，让听众在笑声中接受对世故的讽刺，修辞效果极强。",
      noteEn: "Uses the circus bear metaphor to reduce 'sophistication' to conditioned training. The comic yet sharp imagery makes the audience laugh while accepting the satire on worldliness—highly effective rhetoric.",
    },
    {
      zh: "如果一个人到六十岁，还能相信世间有公理，人间要有正义，我羡慕死你。那才是我们要的。",
      en: "If a person at sixty can still believe there is justice in the world and that humanity should have righteousness, I'd envy you to death. That's what we want.",
      noteZh: "将“天真”从私人情感提升到公共理想，用“六十岁”与“公理正义”形成反差，情感落点崇高而有力，直接呼应辩题价值。",
      noteEn: "Elevates 'innocence' from personal emotion to public ideal, creating contrast between 'sixty years old' and 'justice and righteousness.' The emotional landing is noble and powerful, directly echoing the debate's value.",
    },
  ],
  "2018-love-restraint": [
    {
      zh: "爱是没分寸。你说爱为什么会没分寸呢？都听过那句话，将我俩一起打破，祸水掺火，再说一个你，再说一个我。我中有你，你中有我，也就是说对爱的人而言，我们俩是一体的，还分什么？",
      en: "Love is having no sense of boundaries. Why does love have no boundaries? You've all heard the saying: break us both together, mix water with fire, then say one you, then say one me. I am in you, you are in me—that is, for people in love, we are one, so what's there to separate?",
      noteZh: "先用短句下定义“爱是没分寸”，再引“打破重塑、我中有你”的意象把抽象命题具象化，最后以反问收束，把“一体”推到无可辩驳，节奏由断到连，气势递进。",
      noteEn: "It defines love in a blunt short sentence, then uses the image of breaking and remaking two people into one to make the abstraction concrete, closing with a rhetorical question that leaves 'being one' undeniable—short clauses building into a surge.",
    },
    {
      zh: "这是为什么你很多的痛苦都来自于你爱的人。你妈妈进你的门是不用敲门的，为什么？他觉得他超爱你。他可以干涉你的婚姻，干涉你的工作，干涉你的成绩。为什么？因为他觉得他爱你。",
      en: "This is why much of your pain comes from the people you love. Your mother doesn't knock when entering your room—why? She thinks she loves you so much. She can interfere with your marriage, your job, your grades. Why? Because she thinks she loves you.",
      noteZh: "用“不敲门”这一日常细节切入，再以“干涉婚姻、工作、成绩”三连排比层层加码，两次“为什么”自问自答，把“爱即压力”的论点砸进听众的生活经验里。",
      noteEn: "It starts from the everyday detail of not knocking, then escalates through a three-part parallel of interfering with marriage, job, and grades, with repeated 'why?' questions driving the claim that love is pressure straight into lived experience.",
    },
    {
      zh: "为什么要克制？就是因为爱本身是放肆才要克制。为什么我们要说节制饮酒？",
      en: "Why restrain? Because love itself is indulgent, that's why we need restraint. Why do we say drink in moderation?",
      noteZh: "以反问自答完成因果翻转：不是爱需要克制，而是正因为爱放肆才需克制；随即用“节制饮酒”作类比过渡，把抽象伦理问题落到可感的日常经验上，逻辑干净有力。",
      noteEn: "A self-answered question flips the causality: restraint is needed precisely because love is indulgent. The analogy to drinking in moderation then grounds an abstract ethical claim in everyday experience—clean and forceful reasoning.",
    },
  ],
  "2018-reading-con": [
    {
      zh: "以前人为什么要读书破万卷？因为他们的自然条件有限嘛，有很多的观念它之所以出现是因为受限于当时的自然环境嘛。以前说能吃就是福，因为以前食粮不足，现在我们会说吃的多就是好吗？",
      en: "Why did people read ten thousand books in the past? Because their natural conditions were limited. Many ideas emerged because they were constrained by the natural environment at the time. People used to say that being able to eat is a blessing because food was scarce. Now we ask: is eating a lot really good?",
      noteZh: "用“能吃是福”到“吃多好吗”的类比翻转，把“读书破万卷”从美德还原为匮乏时代的权宜之计，类比通俗却直击前提，让对方的传统权威瞬间变成待检验的旧习惯。",
      noteEn: "By flipping the analogy from \"being able to eat is a blessing\" to \"is eating a lot good?\", he reduces \"reading ten thousand books\" from a virtue to an expedient of scarcity. The plain analogy strikes the premise directly, turning the opponent's tradition into an old habit awaiting scrutiny.",
    },
    {
      zh: "你要从中找到你要的知识，读书破万卷，对方朋友，这是这个标准的叫大海捞针。你连他掉在印度洋还是太平洋都不知道。",
      en: "To find the knowledge you need from this, reading ten thousand books, my friend on the other side, is what we call looking for a needle in a haystack. You don't even know if it's dropped in the Indian Ocean or the Pacific.",
      noteZh: "先立“大海捞针”的比喻，再用“印度洋还是太平洋”把夸张推进一步：不是难找，而是连搜索范围都无法确定。比喻层层加码，把信息过载下的盲目感说得具体可感。",
      noteEn: "He sets up the \"needle in a haystack\" metaphor, then pushes it further with \"Indian Ocean or the Pacific\": it's not just hard to find, but the search space itself is unknown. The escalating metaphor makes the blindness of information overload concrete and vivid.",
    },
    {
      zh: "在网路上书本的概念，卷，那个卷，书本这个单位的概念被拆散了，知识变成汇合成一条汪洋，你本身下来是没有什么起点跟终点的概念。",
      en: "Online, the concept of the volume—the unit of the volume—is broken apart. Knowledge merges into a vast ocean; you yourself have no concept of a starting or ending point.",
      noteZh: "“卷”被拆散、“知识汇成汪洋”的意象，把“解构”这个抽象术语落成画面；起点终点的消失又回扣前文作者系统的瓦解，是全篇论证的收束性比喻。",
      noteEn: "The imagery of the \"volume\" being broken apart and knowledge merging into a vast ocean turns the abstract term \"deconstruction\" into a picture. The loss of start and end points echoes the earlier collapse of the author's system, making this a culminating metaphor for the whole argument.",
    },
  ],
  "2018-reading-pro": [
    {
      zh: "对方辩友，你有没有感觉到，一个人没有知识，是不能做自己的主人的？",
      en: "Opposing side, don't you feel that a person without knowledge cannot be their own master?",
      noteZh: "以反问收束数据攻防，把“真假难辨”的窘境提升为“不能做自己主人”的命题，从举证层面跃到主体性层面，落点高而有力。",
      noteEn: "It closes the data skirmish with a rhetorical question, elevating the inability to judge true from false into the claim that one cannot be one's own master—shifting from evidence to autonomy with a high, forceful landing.",
    },
    {
      zh: "当今天你的一个身为一个母亲看到自己家的小孩，从学校冲过来书包一扔就碰，就坐在这个荧幕上，双眼苍白，然后蹬着那个荧幕看的时候，你应该要觉得很害怕。",
      en: "When a mother sees her child rush home from school, toss the backpack, and plop down in front of the screen, eyes pale, staring at the screen—you should be very scared.",
      noteZh: "用母亲视角的白描堆出画面：扔书包、双眼苍白、蹬着荧幕，细节具体到令人不适，再以“应该要觉得很害怕”收束，把抽象数据转成可感的恐惧。",
      noteEn: "A mother's-eye sketch piles up concrete images—tossed backpack, pale eyes, staring at the screen—uncomfortably specific, then lands on 'you should be very scared,' turning abstract data into felt fear.",
    },
    {
      zh: "网路让我们有了答案，没有过程。",
      en: "The internet gives us answers without process.",
      noteZh: "八字短句作全篇枢纽，把前文关公搜索的例子压缩成对仗式判断，“有答案”与“没有过程”形成落差，简洁到几乎像格言，便于记忆与回击。",
      noteEn: "An eight-character pivot for the whole speech, compressing the Guan Gong search example into an antithetical judgment: 'answers' set against 'no process.' Terse, almost aphoristic, easy to remember and to strike back with.",
    },
  ],
  "2018-strait-anniversary": [
    {
      zh: "因为人生是很多阶段，阶段性成功跟获得的阶段性快乐。那自然也会有下一个阶段的不成功，因此会有下一段的饥渴。",
      en: "Life has many stages: stage success brings stage happiness. Naturally, there will also be the next stage of failure, and thus the next stage of hunger.",
      noteZh: "用“阶段”叠词推进，把成功与快乐绑成一组循环，又立刻用“不成功”“饥渴”翻转，节奏紧凑，先立后破，为后文区分主观成功埋下伏笔。",
      noteEn: "The repeated word \"stage\" builds a rhythm, binding success and happiness into a cycle, then instantly flips it with \"failure\" and \"hunger.\" The tight cadence sets up the later distinction between objective and subjective success.",
    },
    {
      zh: "难道我会有一个客观标准，说一定要有房有车、有家有业，才叫成功的人生？一定要有房产、有职业，才叫做人生？没有。",
      en: "Would there be an objective standard saying one must own a house and a car, have a family and a career, to call it a successful life? Must one have property and a profession to be called a life? No.",
      noteZh: "连用两个反问，把“有房有车”的世俗标准推到荒谬处，再用一个“没有”斩断，排比加短句收束，主观论的立场因此显得不容置疑。",
      noteEn: "Two rhetorical questions push the worldly standard of house and car to absurdity, then a blunt \"No\" cuts it off. Parallel questions plus a short closing make the subjectivist stance feel unassailable.",
    },
    {
      zh: "人要怎么快乐，往下离就快乐。看开一点的快乐，不执着，不计较，计较少一点就快乐。人生怎么快乐，不是得到的多，是计较少。",
      en: "How does one become happy? By moving downward one becomes happy. Being a bit more open-minded brings happiness: not clinging, not calculating; calculating less brings happiness. How to be happy in life? Not by getting more, but by calculating less.",
      noteZh: "以“往下”对“往上”，用“不执着、不计较、计较少”层层递减的排比收束，最后一句“不是得到的多，是计较少”对仗干净，把全篇的快乐观压成一句可记的格言。",
      noteEn: "\"Downward\" is set against \"upward,\" and the parallel chain \"not clinging, not calculating, calculating less\" narrows step by step. The final antithesis—\"not by getting more, but by calculating less\"—compresses the whole view of happiness into one memorable maxim.",
    },
  ],
  "2018-student-startup": [
    {
      zh: "可是为什么要浇他冷水呢？50岁的人干嘛熄灭20岁的人的火焰呢？",
      en: "But why pour cold water on him? Why should a 50-year-old extinguish the flame of a 20-year-old?",
      noteZh: "连用两个反问，把“劝阻创业”从理性权衡扭转为代际压制。“冷水”与“火焰”构成冷热对照的比喻，让听众直觉地站到年轻人一边，情感落点极准。",
      noteEn: "Two rhetorical questions in a row reframe 'talking someone out of it' from rational weighing into generational suppression. The cold-water/flame metaphor makes the audience instinctively side with the young, landing the emotional point precisely.",
    },
    {
      zh: "一个人做了孝顺的儿子就不能做一个尽责的丈夫吗？",
      en: "Can a person be a filial son and not a responsible husband?",
      noteZh: "以反问收束多重身份的排比，把对方“二者不可得兼”的前提直接击穿。句式简短、指向具体，用日常伦理经验反驳抽象论证，比空谈道理更有说服力。",
      noteEn: "A rhetorical question caps the parallelism on multiple identities, piercing the opponent's premise that one cannot have both. Short and concrete, it rebuts abstract argument with everyday ethical experience, which persuades more than empty reasoning.",
    },
    {
      zh: "因为失败的人永远比成功的人多太多了，可是失败的人不会什么都没有的",
      en: "Because there are always far more failures than successes, but those who fail won't have nothing",
      noteZh: "先承认对方最有力的事实——失败者居多，随即用“可是”转折，把功利成败的账本换成人生收获的账本。让步加反转的结构，使论证显得诚实而非强辩。",
      noteEn: "It first concedes the opponent's strongest fact—failures outnumber successes—then pivots with 'but,' swapping the ledger of utilitarian success for that of life's gains. Concession plus reversal makes the argument seem honest rather than forced.",
    },
  ],
  "2018-subtraction": [
    {
      zh: "信息是过载的，机会是过剩的，注意力是稀缺的。",
      en: "Information is overloaded, opportunities are excessive, attention is scarce.",
      noteZh: "三个短句排比，把时代诊断压缩成节奏鲜明的判断：前两句铺陈“多”，末句陡然收紧到“稀缺”，为“减法”立论制造了逻辑支点。",
      noteEn: "Three parallel clauses compress a diagnosis of the age into a crisp rhythm: the first two pile up excess, the last snaps tight to scarcity, giving the case for subtraction its logical pivot.",
    },
    {
      zh: "做加法的人，把生命摊成一张薄饼；做减法的人，把生命收成一束光。",
      en: "The person who adds spreads life out like a thin pancake; the person who subtracts gathers life into a beam of light.",
      noteZh: "用“薄饼”与“光束”两个反差强烈的比喻对举，把抽象的取舍变成可见的形象：摊开则薄，收拢则亮，情感落点与论证结论同时到位。",
      noteEn: "Two sharply contrasting images—a thin pancake versus a beam of light—turn an abstract trade-off into something visible: spread out it thins, gathered it shines, landing argument and emotion at once.",
    },
    {
      zh: "可这张清单是谁写的？你真正想要的，和清单上写的，是一回事吗？",
      en: "But who wrote this checklist? Is what you actually want the same as what is on it?",
      noteZh: "连续两个反问，把“标配人生”从理所当然的常识变成可疑之物；追问作者与归属，直接动摇了对方论证赖以成立的社会默认前提。",
      noteEn: "Two questions in a row turn the “standard life” from common sense into something suspect; asking who wrote it and whether it is yours undermines the social default the other side relies on.",
    },
  ],
  "2018-time-no-return": [
    {
      zh: "佛陀之所以要轮回，是要历经世间的各种苦。你之所以时光倒转，你是要避开世间的各种苦。然后你把它相提并论。",
      en: "The Buddha underwent reincarnation in order to experience all kinds of suffering in the world. You, on the other hand, want to reverse time to avoid all kinds of suffering. And then you equate the two.",
      noteZh: "用“历经”与“避开”一组对照，把对方援引佛陀的类比当场拆穿：同一套轮回叙事，被扭成相反方向。短句排比推进，最后一句“相提并论”收束成反问式指控，逻辑落差一目了然。",
      noteEn: "A single contrast—'undergo' versus 'avoid'—exposes the opposing analogy on the spot: the same reincarnation story is turned in opposite directions. The short parallel clauses build pressure, and 'equate the two' lands as an accusation, making the logical gap unmistakable.",
    },
    {
      zh: "你想挽回的悲剧，有没有可能是另一个喜剧的开端？你想保留的喜剧，你想创造的喜剧，有没有可能是更大悲剧的来历？",
      en: "Could the tragedy you want to recover be the beginning of another comedy? Could the comedy you want to preserve or create be the source of an even greater tragedy?",
      noteZh: "连续反问构成对称排比，“悲剧—喜剧”互换位置，把“重来一定更好”的预设翻转成不确定。句式整齐而层层加码，从“开端”推到“更大悲剧的来历”，压迫感递增。",
      noteEn: "Twin rhetorical questions form a symmetrical parallel, swapping 'tragedy' and 'comedy' to turn the premise 'redo means better' into uncertainty. The structure is neat yet escalates from 'beginning' to 'source of an even greater tragedy,' tightening the pressure.",
    },
    {
      zh: "所有会让你痛的痛苦，都是为了让你爽更爽。什么意思？你的父亲逝世，你很痛苦。你用的地方，有。他让你珍惜身边的人。",
      en: "All the pain that makes you hurt is there to make your pleasure more pleasurable. What does that mean? Your father passes away, you're in pain. There's a use for it. It makes you cherish the people around you.",
      noteZh: "先抛一句近乎粗直的口语格言，再用“什么意思”自问自答，把抽象命题落到丧父之痛的具体场景。以最不讨巧的例子承担论证，反而让“痛有功用”这一反直觉主张显得诚恳有力。",
      noteEn: "It opens with a blunt colloquial maxim, then answers its own 'what does that mean?' by grounding the abstraction in the concrete pain of losing a father. Choosing the least comfortable example makes the counterintuitive claim that pain has a use feel sincere and forceful.",
    },
  ],
  "2018-world-cup-final": [
    {
      zh: "那些历史上真正收获了豁达心态的人，杨慎「是非成败转头空」，王维「行到水穷处，坐看云起时」的时候，他们是在什么时候收获这种豁达？",
      en: "The people in history who truly attained that kind of equanimity — Yang Shen, who wrote, \"Right and wrong, success and failure — all turn to nothing in the turn of a head\"; Wang Wei, who wrote, \"Walk to where the water ends; sit and watch when the clouds rise\" — when did they attain it?",
      noteZh: "以杨慎、王维两个典故为证，再用反问收束，把「豁达」从凭空看开拉回到遍历沧桑之后。反问逼对方回答，典故又让抽象的幸福观有了历史重量，论证与修辞同时发力。",
      noteEn: "Two classical allusions — Yang Shen and Wang Wei — are marshalled as evidence, then sealed with a rhetorical question that pulls \"equanimity\" away from armchair resignation and back to a life of weathered vicissitudes. The question forces an answer; the allusions give an abstract view of happiness historical weight, so argument and rhetoric strike together.",
    },
    {
      zh: "既然这个世界号称它是多元而包容的，我们就应该去试，去让它实践自己的诺言。既然这个世界多元而包容，既然这个社会告诉我们「人不轻狂枉少年」，就没有人应该天然地觉得「轻狂」是一个贬义词。",
      en: "If this world claims to be plural and inclusive, then we should try — we should make it keep its promise. If this world is plural and inclusive, if this society tells us that \"a youth without recklessness is a youth wasted\", then no one should take it for granted that \"recklessness\" is a dirty word.",
      noteZh: "两个「既然」构成排比，把对方的「多元包容」前提接过来反用：你既然这么说，就得兑现。最后一句为「轻狂」正名，是价值翻转的落点，气势层层递进，收得干脆。",
      noteEn: "Two parallel \"if\" clauses seize the opponents' own premise of pluralism and turn it against them: if you say it, honour it. The final line rehabilitates \"recklessness\", a reversal of value that lands the passage. The momentum builds clause by clause and closes cleanly.",
    },
    {
      zh: "那个唯一带不走的东西，不就是青春本身吗？",
      en: "The one thing you cannot carry away with you — isn't it youth itself?",
      noteZh: "紧接两句古诗之后，用一个短促的反问把全篇收束到「青春」二字。前面铺陈「欲买桂花同载酒」的怅惘，此处陡然点题，短句反问比长段说理更有情感冲击，也为结尾「偏要勉强」蓄势。",
      noteEn: "Coming right after two lines of classical verse, this short rhetorical question gathers the whole speech into the single word \"youth\". After the melancholy of the osmanthus-and-wine line, the abrupt turn to the point hits harder than any long argument, and it sets up the closing \"forcing a way through\".",
    },
  ],
  "2018-wuda-extra": [
    {
      zh: "所有的新技术使用，它初期必然会有挑战。",
      en: "Every new technology, in its early stage, inevitably faces challenges.",
      noteZh: "用“必然”把对方的风险论据反转为普遍规律，一句话卸掉新技术被苛责的前提，为后文汽车撞死人的类比铺路。",
      noteEn: "The word “inevitably” turns the opponent’s risk argument into a universal rule, defusing the premise that new technology should be judged by its early failures and setting up the later analogy about early cars.",
    },
    {
      zh: "需要不是发明之母，发明为需要之母，为什么？",
      en: "Necessity is not the mother of invention; invention is the mother of necessity. Why?",
      noteZh: "直接改写“需要为发明之母”的谚语，用倒装制造记忆点，再以反问收束，把整场辩论的因果方向一次性扭转过来。",
      noteEn: "It reverses the proverb “necessity is the mother of invention,” using inversion to make the line memorable and a closing question to flip the causal direction of the whole debate.",
    },
    {
      zh: "第一辆车子不能解决任何实际的需要，他只想造出来，造出来之后，再慢慢想，这玩意也怎么玩？",
      en: "The first car could not solve any practical need. Its maker just wanted to build it; only afterward would people slowly figure out what this thing could do.",
      noteZh: "用“先造出来，再想怎么玩”的日常语气，把“发明先于需要”的抽象命题落成可感的历史场景；反问收尾，带一点调侃，削弱对方的目的论。",
      noteEn: "The everyday phrasing—“build it first, figure out how to use it later”—grounds the abstract claim that invention precedes necessity in a concrete historical scene. The closing question, with a touch of mockery, weakens the opponent’s teleology.",
    },
  ],
  "2018-xiao-dinner": [
    {
      zh: "人，没有什么就想要什么。",
      en: "People want what they lack.",
      noteZh: "肖骁以自嘲方式解释自己为何选择面子，暗示自己缺乏面子。",
      noteEn: "Xiao Xiao self-deprecatingly explains why he chooses face, implying he lacks it.",
    },
    {
      zh: "有钱咱就走出门，没钱咱就在家，又饿了吗帮你营造出一个辉煌的人生。",
      en: "With money, we go out; without money, we stay home, and Ele.me helps create a glorious life for you.",
      noteZh: "对仗句式，强调无论贫富都能通过外卖平台获得面子。",
      noteEn: "A parallel structure emphasizing that face can be achieved via delivery platform regardless of wealth.",
    },
    {
      zh: "面子这个东西是要自己给的。",
      en: "Face is something you give yourself.",
      noteZh: "肖骁反驳对方，强调面子的自我赋予性。",
      noteEn: "Xiao Xiao rebuts the opponent, stressing that face is self-given.",
    },
  ],
  "2018-xiao-parents-home": [
    {
      zh: "谁的儿子工资高，谁的孙子考得好。去了养老院，你知道他们比什么吗？探望的次数。我怎么能让我妈输呢？",
      en: "Whose son earns more, whose grandchild does better in school. When they go to a nursing home, do you know what they compare? The number of visits. How can I let my mom lose?",
      noteZh: "用攀比对象的置换完成论证转折：从比儿子孙子到比探望次数，把抽象的孝心变成可量化的输赢，再用反问收束，情感与逻辑同时落地。",
      noteEn: "The pivot turns on swapping the object of comparison—from sons and grandchildren to visit counts—making filial love quantifiable as a contest, then closing with a rhetorical question that lands both logically and emotionally.",
    },
    {
      zh: "我小的时候他怎么没有让我去追求我想要的生活？我小的时候我想学这个唱歌跳舞，我妈非让我学这个钢琴啊，什么五子棋啊，毛笔字。现在家里我掌权，我就让你感受一下什么叫健康老年生活。",
      en: "When I was little, why didn't she let me pursue the life I wanted? When I was little, I wanted to learn singing and dancing, but my mom made me learn piano, gobang, calligraphy. Now I'm in charge at home, I'll let you experience what a healthy elderly life is like.",
      noteZh: "以反问起手，用童年学琴的细节做排比铺陈，再以“现在家里我掌权”翻转权力关系，把“自由”的抽象争论变成一场带笑点的角色互换。",
      noteEn: "It opens with a rhetorical question, piles up childhood piano-lesson details, then flips the power dynamic with 'now I'm in charge'—turning an abstract debate about freedom into a comic role reversal.",
    },
    {
      zh: "妈，你去养老院，一点都没有减轻我的负担。",
      en: "Mom, you going to a nursing home doesn't reduce my burden at all.",
      noteZh: "一句直呼母亲的否定判断，正面拆掉“去养老院是为子女减负”的前提，短促有力，为后文连串反问和算账式论证定下基调。",
      noteEn: "A blunt negation addressed straight to his mother dismantles the premise that a nursing home lightens the children's load; its brevity sets the tone for the barrage of rhetorical questions and cost-accounting that follows.",
    },
  ],
  "2018-xiao-roast": [
    {
      zh: "我觉得人生只有两条路：要不你就红得像张雨绮，要不你就和产品经理坐一起。",
      en: "I think there are only two paths in life: either you're as famous as Zhang Yuqi, or you sit with the product managers.",
      noteZh: "用“只有两条路”的极端二分法制造荒诞感，把娱乐圈的咖位焦虑压缩成一句选择题；后半句突然落到“产品经理”这个圈外符号，反差越突兀，讽刺越锋利。",
      noteEn: "The extreme either/or framing creates absurdity, compressing entertainment-industry status anxiety into a single choice; the sudden drop to the outsider figure of the 'product manager' makes the contrast sharper and the satire keener.",
    },
    {
      zh: "两室一厅的房子，一个住张雨绮，一个住张雨绮的鞋。",
      en: "A two-bedroom apartment: one room for Zhang Yuqi, one for Zhang Yuqi's shoes.",
      noteZh: "排比式重复“一个住”把人和鞋放进同一语法位置，荒诞感不靠形容词而靠结构本身；随后“他住鞋柜”再翻一层，是典型的递进式夸张。",
      noteEn: "The parallel repetition of 'one for' places a person and her shoes in the same grammatical slot, producing absurdity through structure rather than adjectives; the follow-up 'she lived in the shoe cabinet' adds another turn, a classic escalating exaggeration.",
    },
    {
      zh: "你们能不能自己回去决定一下，要不要建个微信群发个红包，手气最好的就是周星驰第二。",
      en: "Can you all go back and decide among yourselves? Maybe create a WeChat group and send a red envelope; whoever gets the most is Stephen Chow the Second.",
      noteZh: "把“周星驰第二”这个自封头衔降格为抢红包游戏，用生活化场景消解明星光环；反问加具体动作，让讽刺落地，比直接骂“你们都不配”更有喜剧张力。",
      noteEn: "It demotes the self-awarded title 'Stephen Chow the Second' to a red-envelope game, dissolving star aura with an everyday scene; the rhetorical question plus concrete action lands the mockery and yields more comic tension than a direct insult.",
    },
  ],
  "2019-absurdity": [
    {
      zh: "当你把它包装成坚强的时候，它看上去是忍；但是另一方面，这个硬币的另一面，他们就是在逃避。",
      en: "When you package it as strength, it looks like endurance. But the other side of the coin is escape.",
      noteZh: "用“硬币的另一面”翻转对方“忍即坚强”的包装，把同一行为从美德重判为逃避，转折干净、意象具体，是全场论证的支点。",
      noteEn: "The coin image flips the opponent's packaging of endurance-as-strength, recasting the same act as escape. The turn is clean and concrete, and it anchors the whole case.",
    },
    {
      zh: "我用“描述现实状况的荒谬”来表示自己的无能为力，这种方式不仅是在逃避这个现实，也是在逃避自己内心的逃避。这是双重的懦弱。",
      en: "I used “describing the absurdity of reality” to express my powerlessness. That was not only escaping reality; it was escaping my own escape. That is double weakness.",
      noteZh: "以自身退学经历作证，“逃避自己的逃避”层层套叠，把抽象的懦弱落到可感的自我剖析上，收束于“双重”二字，诚实而有杀伤力。",
      noteEn: "Using her own quitting as evidence, the nested phrase “escaping my own escape” turns an abstraction into felt self-scrutiny, landing on “double” — honest and cutting.",
    },
    {
      zh: "所有的人类在面对这些荒谬的时候，我们选择的是：那些不愿意把它单纯地当作荒谬去接受的人，发展出艺术、宗教、神话；这些神话和宗教，起初可能是巫术，到后来变成哲学、变成科学。",
      en: "When human beings faced these absurdities, those who refused to accept them as merely absurd developed art, religion and myth. Myth and religion, perhaps magic at first, later became philosophy and science.",
      noteZh: "用艺术—宗教—哲学—科学的递进排比拉出文明史纵深，把“不接受荒谬”从个人态度升格为人类文明的起点，格局骤然打开。",
      noteEn: "The progression art–religion–philosophy–science opens a deep historical vista, elevating “refusing absurdity” from personal stance to the origin of civilisation.",
    },
  ],
  "2019-busy-leisure": [
    {
      zh: "真正决定你幸不幸福的，不是你在忙还是在闲，而是你用什么样的心态进入这个状态。",
      en: "What determines your happiness is not whether you are busy or at leisure, but the frame of mind with which you enter that state.",
      noteZh: "这句用“不是……而是……”的对比句式，把辩题从“忙与闲”的状态之争，直接扭转到“心态”这一价值层面，一句话完成了立论重心的转移，干净有力。",
      noteEn: "With a clean “not… but…” contrast, this line shifts the debate from the states of busy and leisure to the level of mindset, relocating the argument’s center of gravity in a single sentence.",
    },
    {
      zh: "很多时候，我们不是从忙里逃到了闲，我们只是从一种忙，换到了另一种更碎片、更失控的忙。",
      en: "Often we do not escape from busyness into leisure; we merely switch from one kind of busy to another, more fragmented and less controlled.",
      noteZh: "这句用“不是……只是……”拆穿对方“闲即解脱”的预设，把刷手机、回消息这些“假闲”重新定义为更失控的忙，反问铺垫之后落点锋利，极具说服力。",
      noteEn: "Using “not… merely…”, it exposes the assumption that leisure means release, redefining scrolling and replying to messages as a more失控 kind of busyness; after the rhetorical questions, the landing is sharp and persuasive.",
    },
    {
      zh: "享受的本质，是你在这件事里感到自己是活着的、是有力量的、是在成长的。",
      en: "The essence of enjoyment is feeling alive, capable and growing in what you are doing.",
      noteZh: "这句用三个并列短语“活着的、有力量的、在成长的”层层递进，把抽象的“享受”落到可感的生命体验上，排比节奏让定义既好记又有情感重量。",
      noteEn: "Three parallel phrases — alive, capable, growing — build in progression, grounding the abstract idea of enjoyment in felt experience; the parallel rhythm makes the definition memorable and emotionally weighted.",
    },
  ],
  "2019-busy-leisure-xi": [
    {
      zh: "因为我觉得当你得到一份喜欢的工作并且在享受的时候，你的态度应该是感激，你的态度应该是庆幸。因为这个社会上遇不到自己喜欢的事，得不到自己喜欢的人，是一件多么正常的事情啊。",
      en: "Because I think when you get a job you like and are enjoying it, your attitude should be gratitude, your attitude should be feeling lucky. Because in this society, not encountering things you like, not getting people you like, is such a normal thing.",
      noteZh: "以“感激”“庆幸”的排比强调喜欢的工作是幸运而非理所当然，再用“遇不到喜欢的事、得不到喜欢的人”的普遍现实形成反差，有力反驳对方将“喜欢”视为可强求的倡导。",
      noteEn: "The parallel 'gratitude' and 'feeling lucky' emphasize that a liked job is a stroke of luck, not an entitlement. The contrast with the common reality of not encountering liked things or people powerfully rebuts the opposing side's advocacy that 'liking' can be forced.",
    },
    {
      zh: "不是我们没有闲暇的时间，是因为当我们学不会闲暇的时候，我们就不会把时间放在闲暇上了。",
      en: "It's not that we don't have leisure time, but because when we haven't learned to enjoy leisure, we won't allocate time to leisure.",
      noteZh: "用“不是……是因为……”的因果倒置句式，直接拆解对方“没时间享受闲暇”的前提，将问题从客观时间转向主观能力，逻辑转折干净有力。",
      noteEn: "The 'not... but because...' structure reverses causality, directly dismantling the opposing premise of 'no time for leisure' and shifting the issue from objective time to subjective ability, making a clean and forceful logical turn.",
    },
    {
      zh: "闲暇的时光本来是用来消除疲惫感的，可是我觉得我疲惫感在剧增，我的紧张感也在剧增。",
      en: "Leisure time is supposed to eliminate fatigue, but I feel my fatigue is increasing sharply, my tension is also increasing sharply.",
      noteZh: "以自身决赛前的真实体验构成“应然”与“实然”的强烈反差，用“剧增”的重复强化情感落点，将抽象论点化为可感的焦虑，极具说服力。",
      noteEn: "The sharp contrast between the 'ought' and the 'actual' is built from personal pre-final experience. The repetition of 'increasing sharply' reinforces the emotional climax, turning an abstract argument into palpable anxiety with great persuasive power.",
    },
  ],
  "2019-cat-painting": [
    {
      zh: "可当我们实际选择的时候，我们选择的是：我能够割舍什么。",
      en: "But when we actually choose, what we are choosing is: what can I bear to lose?",
      noteZh: "开篇即完成一次概念偷换：把“救什么”的正面选择，翻转为“割舍什么”的代价权衡。这一转，让全场的讨论从抽象价值之争落到具体失去之痛，为后文层层递进的割舍清单铺路。",
      noteEn: "The opening performs a clean conceptual swap: it turns “what do I save” into “what can I bear to lose.” That pivot drags the debate from abstract value to concrete loss, setting up the escalating inventory of sacrifices that follows.",
    },
    {
      zh: "可是我站在这幅画的面前，在时间历史的这条轴上，我并不孤单。",
      en: "But standing before this painting, on the axis of time and history, I am not alone.",
      noteZh: "用“空无一人”与“并不孤单”构成空间与时间的对照：火场里孤身一人，历史轴上却与无数前人对齐。一个“轴”字把抽象的历史感变成可站立的坐标，孤独感被瞬间转化为使命感。",
      noteEn: "A spatial-temporal contrast: alone in the fire, yet not alone on the axis of history. The word “axis” turns an abstract sense of history into a place one can stand, converting isolation into mission in a single line.",
    },
    {
      zh: "此时站在火场之间，我的抉择只是一瞬间。可是在这幅画延伸出去的那条历史的长线上，是无数个生离死别。",
      en: "Here in the fire, my choice lasts an instant. But along the long line of history that this painting extends, there are countless partings and deaths.",
      noteZh: "结尾以“一瞬间”对“长线”收束，把个人抉择压缩成历史接力中的一棒。短句与长句节奏对比，让“无数个生离死别”落在轻描淡写处，反而最重，情感落点极稳。",
      noteEn: "The close sets an instant against a long line, shrinking one person’s choice into a single leg of a relay. The clipped sentence against the long one lets “countless partings and deaths” land softly — and therefore heaviest.",
    },
  ],
  "2019-entertainment-abuse": [
    {
      zh: "真实的东西如果是错的，它就还是错的。",
      en: "If something authentic is wrong, it is still wrong.",
      noteZh: "这句用极简的短句完成一次价值判断的收束：先承认对方“真实”的前提，再一刀切断“真实即正当”的推论。重复“错的”形成回环，语气冷静却不容退让，是全篇最锋利的一句反驳。",
      noteEn: "A short, spare sentence that lands a moral verdict: it grants the other side's premise of authenticity, then severs the inference that authentic equals legitimate. The repetition of \"wrong\" creates a closed loop, cool in tone yet utterly unyielding — the sharpest rebuttal in the speech.",
    },
    {
      zh: "不把艺人当人，他永远是错的。",
      en: "Treating an entertainer as anything less than a human being is always wrong.",
      noteZh: "把整场辩论从产业逻辑拉回人的底线，用“永远”二字封死一切功利计算。句式短促、判断绝对，前面层层拆解“情绪劳动”之后落到这句，情感与论证同时抵达顶点。",
      noteEn: "It pulls the debate out of industry logic and back to the baseline of personhood, with \"always\" sealing off every utilitarian calculation. The sentence is terse and absolute; after the layered dismantling of \"emotional labour,\" it arrives as both emotional and argumentative climax.",
    },
    {
      zh: "不是钱可以买到一切，就可以合理化一切。这个世界还应该有一条底线：还应该至少把人当成人。",
      en: "The fact that money can buy everything does not make everything reasonable. There should still be a bottom line in this world: at the very least, we should treat people as people.",
      noteZh: "用“买到”与“合理化”的词语错位揭穿对方的逻辑偷换，再以“底线”收束全篇。结尾“把人当成人”是同语反复，却因前面的层层铺垫而显得沉重有力，留下情感落点。",
      noteEn: "The slippage between \"buy\" and \"justify\" exposes the other side's logical substitution, and \"bottom line\" closes the speech. The final \"treat people as people\" is a tautology, yet after the accumulated build-up it lands with weight, leaving the emotional resting point.",
    },
  ],
  "2019-pang-zhanyou": [
    {
      zh: "谁了解这个市场、谁了解客户，这就是一种市场竞争。所以在全职儿女，我跟詹青云跟我父母市场竞争的这个时候，因为我比较了解我爸妈爱吃什么、作息习惯，所以我在跟詹青云的市场竞争中赢了，这代表我是走后门拿到了这份工作的吗？",
      en: "Whoever understands the market and the clients—that's market competition. So as a full-time child, when I compete with Zhan Qingyun in the market for my parents, because I know better what my parents like to eat and their daily routines, I win in the market competition against Zhan Qingyun. Does that mean I got the job through the back door?",
      noteZh: "用类比将家庭照顾转化为市场竞争，以反问收尾，逻辑层层递进，把“走后门”的指控巧妙消解于市场逻辑中。",
      noteEn: "Uses analogy to turn family care into market competition, ending with a rhetorical question; the logic builds step by step, neatly dissolving the accusation of 'back door' within market logic.",
    },
    {
      zh: "你知道我爱吃什么吗？你知道我几点睡觉几点起床吗？你给了他机会，你给了他机会，为什么不给我机会？人人生而平等。",
      en: "Do you know what I like to eat? Do you know what time I sleep and wake up? You gave him the opportunity, you gave him the opportunity, why not give me the opportunity? All men are created equal.",
      noteZh: "连续反问与重复句式形成强烈排比，情感层层递进，最后以“人人生而平等”收束，将个人质问提升为普遍价值诉求。",
      noteEn: "Consecutive rhetorical questions and repeated sentence patterns create a strong parallelism, building emotional intensity and culminating in 'All men are created equal,' elevating a personal challenge to a universal value claim.",
    },
    {
      zh: "职业化带来专业的服务，带来服务的升级，带来消费的升级，这恰恰恰恰解决了我们市场上老人没人照顾、年轻人工作岗位不够的现状啊。",
      en: "Professionalization brings specialized service, service upgrades, and consumption upgrades. This precisely solves the current situation in our market where the elderly have no one to care for them and young people don't have enough jobs.",
      noteZh: "用排比句“带来……带来……带来……”强化职业化的多重效益，并以“恰恰”强调其现实针对性，将辩论提升到社会问题解决的高度。",
      noteEn: "The parallel structure 'brings... brings... brings...' reinforces the multiple benefits of professionalization, while 'precisely' emphasizes its real-world relevance, elevating the debate to the level of solving social problems.",
    },
  ],
  "2019-partner-city": [
    {
      zh: "放下从来不是成长的代价，放下就是成长本身。",
      en: "Letting go is never the price of growth; letting go is growth itself.",
      noteZh: "这句话用否定与肯定的对比，将“放下”从被动的牺牲翻转为主动的成长，简洁有力，是全篇的论点核心。",
      noteEn: "This line uses a contrast between negation and affirmation to flip 'letting go' from passive sacrifice to active growth. It is concise and forceful, serving as the core argument of the speech.",
    },
    {
      zh: "这世界上到底有什么东西是我们放不下的？这世界上到底有哪条路有这么难走？要让我们把所有的青春、秋天，都错过？",
      en: "What in this world is so impossible for us to let go of? What road in this world is so hard to walk that we have to miss all of our youth, all of our autumns?",
      noteZh: "连续两个反问句构成排比，层层递进，最后以“青春、秋天”的意象收束，将抽象的“放下”具象为错过美好时光的遗憾，情感冲击强烈。",
      noteEn: "Two consecutive rhetorical questions form a parallel structure that builds momentum, ending with the imagery of 'youth, autumns' to concretize the abstract act of 'letting go' as the regret of missing beautiful times. The emotional impact is strong.",
    },
    {
      zh: "我知道放下一切很难，可是我相信这个世界上没有什么一切是不可以通过个人的努力和奋斗去得到的，除了人，除了那个人，除了你。",
      en: "I know that letting go of everything is hard. But I believe there is nothing in this world that cannot be earned through personal effort and struggle — except a person. Except that person. Except you.",
      noteZh: "结尾用“除了……除了……除了……”的排比递进，将一切可努力获得之物与不可替代的人形成对比，最后直呼“你”，情感落点精准而动人。",
      noteEn: "The ending uses the parallel progression 'except... except... except...' to contrast everything that can be earned through effort with the irreplaceable person, culminating in a direct address to 'you.' The emotional landing is precise and moving.",
    },
  ],
  "2019-refined-poverty": [
    {
      zh: "你不是在为你喜欢的东西花钱，你是在为「精致」这个概念花钱。",
      en: "You are not spending on what you love; you are spending on the idea of refinement.",
      noteZh: "用「不是……而是……」的对照拆开消费动机，把「我喜欢」还原为被建构的概念，一句话完成反驳，干净有力。",
      noteEn: "A clean \"not X but Y\" reversal splits the motive for spending and reduces \"what I love\" to a constructed concept — the rebuttal lands in a single stroke.",
    },
    {
      zh: "为什么有的人去某地的湖上发呆，就叫做发呆；去另一片湖上发呆，就叫做浪漫？是因为有一个声音，不停地用流量和网红告诉我们：这就叫精致。",
      en: "Why is staring at one lake called staring into space, while staring at another is called romance? Because a voice keeps telling us, through traffic and influencers: this is refinement.",
      noteZh: "以同构反问排比制造荒诞感，把「精致」的任意性暴露出来，再点出流量与网红这个定义者，讽刺中带论证。",
      noteEn: "Parallel rhetorical questions expose the arbitrariness of \"refinement\" through absurdity, then name its definer — traffic and influencers — so the irony carries an argument.",
    },
    {
      zh: "我们是这个体系的受害者，却也是这个体系的构建者。然后还一边告诉自己：我是无辜的。",
      en: "We are the victims of this system — and also its builders. And all the while we tell ourselves: I am innocent.",
      noteZh: "「受害者／构建者」的对举把批判从商家转向自身，末尾「我是无辜的」形成反讽落点，让听众无处躲藏。",
      noteEn: "The victim/builder pairing turns the critique from sellers onto ourselves, and the closing \"I am innocent\" lands as irony, leaving the audience nowhere to hide.",
    },
  ],
  "2019-revive-loved-one": [
    {
      zh: "它并没有改变死亡的本质，它改变的是我们对“人为什么会死”这个问题的回答。从此以后，死亡不再是每个人的宿命，它成了某些人的责任。",
      en: "It does not change the nature of death. It changes our answer to the question “why do people die?” From now on, death is no longer everyone’s fate. It becomes a responsibility that some people bear.",
      noteZh: "这句话用对比和转折揭示政策的核心影响：死亡从宿命变为责任。前半句否定技术改变本质，后半句肯定观念转变，逻辑严密；最后一句将抽象概念具体化为“某些人的责任”，引发听众对道德负担的思考。",
      noteEn: "This sentence uses contrast and a turn to reveal the policy's core impact: death shifts from fate to responsibility. The first half denies that technology changes the essence, while the second half affirms a conceptual shift, creating tight logic; the final clause concretizes an abstract idea as 'a responsibility that some people bear,' prompting reflection on moral burden.",
    },
    {
      zh: "当我身边的爱人又一个个地离去，可我已经没有了复活权利的时候，我会怪我自己。我觉得是我一次次永远地杀死了他们。因为死亡不是宿命，死亡是我的责任。我会一生活在这种愧疚里。",
      en: "When the people I love leave me one by one, and I no longer have the right to revive anyone, I will blame myself. I will feel that I killed them, again and again, forever. Because death is not fate; death is my responsibility. I will live the rest of my life inside that guilt.",
      noteZh: "这段话以第一人称的假设场景，将政策后果具象为个人终生的愧疚。通过“一次次永远地杀死”的矛盾修辞和“死亡是我的责任”的重复强调，层层递进地渲染情感，使听众感同身受，极具感染力。",
      noteEn: "This passage uses a first-person hypothetical scenario to concretize the policy's consequence as lifelong guilt. Through the paradoxical phrase 'killed them, again and again, forever' and the repeated emphasis 'death is my responsibility,' it builds emotional intensity layer by layer, making the audience empathize strongly.",
    },
    {
      zh: "人生的 KPI 变成了：你能不能找到并留住一个愿意复活你的人。以后我妈催婚，她的论点是“不然会死”。人还有单身的权利吗？人还有独立、不依附于他人而活的自由吗？",
      en: "The KPI of a life becomes: can you find and keep someone willing to revive you? In the future, when my mother pressures me to marry, her argument will be: “Otherwise you will die.” Do people still have the right to be single? Do they still have the freedom to be independent, to live without depending on someone else?",
      noteZh: "这句话用“KPI”这一现代职场比喻，将复活政策对人际关系的扭曲生动呈现；接着以“不然会死”的夸张催婚理由制造黑色幽默，最后连用两个反问句，尖锐质疑个人自由是否被剥夺，修辞上层层推进，发人深省。",
      noteEn: "This sentence uses the modern workplace metaphor 'KPI' to vividly present how the revival policy distorts relationships; then it creates dark humor with the exaggerated marriage pressure argument 'Otherwise you will die,' and finally uses two consecutive rhetorical questions to sharply question whether individual freedom is stripped away, advancing layer by layer rhetorically and provoking thought.",
    },
  ],
  "2019-superman": [
    {
      zh: "只有乱世才渴求英雄，和平的盛世不需要英雄",
      en: "Only times of chaos yearn for heroes; a peaceful and prosperous age has no need for them.",
      noteZh: "对仗句式，强化平凡生活的可贵。",
      noteEn: "Antithetical structure reinforcing the value of ordinary life.",
    },
    {
      zh: "我觉得先要澄清一个误解，就是不是只有秒哥可以一打四，我的对面也可以一打四。",
      en: "I think I should first clear up a misunderstanding: it is not only Miao-ge who can take on four alone—the other side can do it too.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "所以我跟你讲，没有必要研究秒哥，是因为研究了秒哥，我们所有人都变成了罗秒；但因为不研究罗秒，我才不会成为席瑞。",
      en: "So I tell you, there is no need to study Miao-ge, because if we studied Miao-ge, all of us would become Luo Miao; but because we do not study Luo Miao, I will not become Xi Rui.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
  ],
  "2019-verbal-destiny": [
    {
      zh: "对方论证的是：在沙漠当中画出了一片绿洲，有一种语言战胜了被误解；可是从来没有认真审视“表达者”这个概念。",
      en: "You have drawn an oasis in the desert: one language has defeated misunderstanding. But you have never examined the concept of the expresser.",
      noteZh: "用“沙漠画绿洲”的比喻把对方的理想语言方案贬为幻象，随即指出其论证跳过了“表达者”这一核心概念，比喻与逻辑转折合为一体，攻击精准。",
      noteEn: "The oasis-in-the-desert metaphor reduces the opponent's ideal language to an illusion, then pins the flaw on a skipped concept—the expresser. Image and logical turn strike together.",
    },
    {
      zh: "海子为什么要因为没有人能够理解他而选择自杀？为什么北岛说“我和这个世界无法交流，我不懂他的语言，他不懂我的沉默”？",
      en: "Why did Hai Zi choose suicide because no one could understand him? Why did Bei Dao write, “I cannot communicate with this world; I do not understand its language, and it does not understand my silence”?",
      noteZh: "连用两个反问，以诗人的死亡与诗句作证，把抽象的“表达者使命感”落到血肉之上；北岛诗句本身即是对误解宿命的绝佳注脚，情感冲击极强。",
      noteEn: "Two rhetorical questions turn abstract mission into flesh and blood, invoking a poet's death and Bei Dao's line—itself a perfect footnote to the fate of being misunderstood.",
    },
    {
      zh: "我们所能做的，是让自己觉察到这种偏见的存在，而在表达的时候，明白我们所说的话可能被他人误解。",
      en: "All we can do is become aware that the bias exists, and understand, while speaking, that our words may be misunderstood.",
      noteZh: "在承认第一系统偏见不可消除后，以“所能做的”收束，把宿命论转为清醒的自觉：不承诺消除误解，只要求表达者带着这份觉察说话，落点克制而有力。",
      noteEn: "After conceding System 1 bias is ineradicable, the line converts fatalism into lucid awareness: not eliminating misunderstanding but speaking with that awareness—restrained yet forceful.",
    },
  ],
  "2019-xiao-beauty-bullying": [
    {
      zh: "但其实我不太鼓励她这个心态，因为我觉得要去改变的，应该是那些霸凌别人的人。",
      en: "But I don't really encourage her mindset, because I think it's the bullies who should change.",
      noteZh: "用“不鼓励”而非“反对”，语气克制却立场鲜明；后半句把“改变”的主语从受害者转向霸凌者，一句话完成归责反转，是全篇论点的定调句。",
      noteEn: "The mild \"don't encourage\" sounds restrained yet firm; the second half shifts the subject of \"change\" from victim to bully, reversing blame in one line and setting the speech's thesis.",
    },
    {
      zh: "他们才真的是内心自卑的人，所以他们需要武力去告诉这个世界：你看吧，虽然我长得不怎么样，我学习不怎么样，但是我力量强过你。",
      en: "They are the ones who are truly insecure, so they need force to tell the world: Look, even though I'm not good-looking and not good at studying, I'm stronger than you.",
      noteZh: "先下判断再模拟霸凌者口吻，用“你看吧”的自我辩解暴露其虚弱；三个“不怎么样”与“强过你”形成反差，把施暴动机还原为自卑的补偿。",
      noteEn: "A verdict followed by an imagined bully's voice: the defensive \"Look\" exposes weakness, and the contrast between repeated \"not good\" and \"stronger than you\" recasts violence as compensation for insecurity.",
    },
    {
      zh: "如果我们要去选择做一个人眼里好的自己，那那个人应该是你爱的人，而不是霸凌者眼中那个好的你。",
      en: "If we want to be a good version of ourselves in someone's eyes, that someone should be the person you love, not the good version of you in the eyes of bullies.",
      noteZh: "用“那个人应该是……而不是……”的对举结构，把“讨好谁”这个模糊问题变成一道明确的选择题；重复“好的你”制造语义落差，温柔中带锋芒。",
      noteEn: "The parallel \"that someone should be… not…\" turns a vague question of whom to please into a clear choice; repeating \"good version of you\" creates a semantic gap, gentle yet pointed.",
    },
  ],
  "2019-xiao-cheating": [
    {
      zh: "这个时候你居然被他拿来跟一个性工作者进行比较，这是肉体出轨第一大不能原谅。",
      en: "At that moment, you're being compared to a sex worker. This is the number one reason physical infidelity is unforgivable.",
      noteZh: "把抽象的“不能原谅”落到一个具体而刺人的比较场景上：被拿去和性工作者比。羞辱感瞬间具象化，论证从道德判断转为切身痛感，观众很难不被击中。",
      noteEn: "It grounds the abstract \"unforgivable\" in one sharp, concrete comparison—being measured against a sex worker. The humiliation becomes tangible, turning a moral claim into felt pain the audience cannot easily dismiss.",
    },
    {
      zh: "可是你满足不了我，我既不想给你，也不想给你，这是对男人的一种侮辱，你们知道吗？",
      en: "But you can't satisfy me—I neither want to give you nor give you—this is an insult to a man, you know?",
      noteZh: "用“既不想给你，也不想给你”的重复制造语塞感，把难以启齿的挫败演成现场情绪；末句反问“你们知道吗”直接拉观众入局，攻击性与自嘲同时成立。",
      noteEn: "The repeated \"neither want to give you nor give you\" performs the speaker's own stammering frustration, turning an unspeakable defeat into live emotion; the closing \"you know?\" pulls the audience in, so the line is aggressive and self-mocking at once.",
    },
    {
      zh: "因为你曾经肉体出轨过，所以你会不自觉的拿来跟它对比，这种对比就是对你的伴侣的侮辱，你知道吗？",
      en: "Because you've had physical infidelity before, you'll unconsciously compare. This comparison is an insult to your partner, you know?",
      noteZh: "用“不自觉”点出伤害的自动发生：无需恶意，比较本身即成侮辱。因果链清晰，把“出轨后遗症”从一次性事件推成持续伤害，论证收束有力。",
      noteEn: "\"Unconsciously\" shows the harm happens on its own: no malice needed, the comparison itself is the insult. The causal chain is clean, extending infidelity from a one-time act into ongoing damage—a tight, forceful close.",
    },
  ],
  "2019-xiao-revive": [
    {
      zh: "往往最诱惑你的选择，不是上帝给你的机会，而是恶魔给你的考题。",
      en: "Often the most tempting choice is not an opportunity from God, but a test from the devil.",
      noteZh: "用“上帝的机会”与“恶魔的考题”对举，把诱惑重新定义为考验，一句话完成价值翻转，为后文“能否接受离开”的论点埋下伏笔。",
      noteEn: "By contrasting 'God's opportunity' with 'the devil's test,' it redefines temptation as a trial, flipping the value in one sentence and setting up the later argument about accepting departure.",
    },
    {
      zh: "有的人是被迫离开，他尊重的是奇葩星球的规则；有的人是主动离开，他坚守的是自己内心的选择。",
      en: "Some are forced to leave, respecting the rules of the Qipa Planet; some leave voluntarily, holding fast to their inner choices.",
      noteZh: "排比句式勾勒两种离开姿态，节奏整齐又暗含对比，把“离开”从伤感事件升华为不同价值观的主动选择，为结尾的抒情蓄势。",
      noteEn: "The parallel structure sketches two ways of leaving with rhythmic symmetry and implicit contrast, elevating 'departure' from a sad event to active choices of different values, building momentum for the lyrical ending.",
    },
    {
      zh: "子弹射穿胸膛不会死，得了绝症不会死，只有被遗忘才是真正的死亡。",
      en: "Being shot through the chest won't kill you, a terminal illness won't kill you; only being forgotten is true death.",
      noteZh: "用递进排比层层剥开“死亡”的物理定义，最后以“被遗忘”收束，把整场辩论的按钮之争转化为记忆与爱的哲学命题，情感落点极重。",
      noteEn: "Through progressive parallelism, it peels away the physical definition of death, concluding with 'being forgotten' to transform the entire debate over the button into a philosophical proposition about memory and love, landing with heavy emotional impact.",
    },
  ],
  "2019-xiao-roast-audience": [
    {
      zh: "我没有初心，我一直都觉得保持初心是一件挺难的事情。你眼睛看到的东西都不一样，你要怎么保持初心？",
      en: "I don't have an original aspiration. I've always felt that staying true to one's original aspiration is quite difficult. The things you see are different, so how can you stay true to your original aspiration?",
      noteZh: "先以“我没有初心”破题，制造反差，再用反问收束：既然所见之物不断变化，初心如何固定？反问把抽象命题落到具体经验上，逻辑简洁而有锋芒。",
      noteEn: "It opens with the blunt 'I don't have an original aspiration,' creating a jolt, then closes with a rhetorical question: if what you see keeps changing, how can an aspiration stay fixed? The question grounds an abstract claim in lived experience, making the argument sharp and economical.",
    },
    {
      zh: "你不能说人家本来就是这么说话的，你不能说因为你这么说了，你就要逼着人家换一种方式吧。",
      en: "You can't say that someone originally talks this way, and you can't say that because you talk this way, you have to force others to change their way.",
      noteZh: "用“你不能说……你不能说……”的排比叠加，把“风格模仿”的指控逐层拆解，最后以反问收尾，语气克制却把对方逻辑的荒谬点直接顶回去。",
      noteEn: "The parallel 'you can't say... you can't say...' peels apart the charge of stylistic imitation layer by layer, ending on a rhetorical question. The tone stays measured while pushing the opponent's logic back at them, exposing its absurdity.",
    },
    {
      zh: "他们是觉得一个金句或者一个段子好笑就摁了，还是就是一定是被观念说服去了。",
      en: "Do they press the button just because a golden quote or a joke is funny, or are they definitely persuaded by the idea?",
      noteZh: "用“是……还是……”的选择问句，把投票行为拆成“被逗笑”与“被说服”两种动机，既是对观众心态的追问，也暗含对金句式辩论的自我反省。",
      noteEn: "The either/or question splits voting into two motives—being amused versus being persuaded. It probes the audience's mindset while quietly turning a critical eye on quote-driven debate itself.",
    },
  ],
  "2020-involution-xi": [
    {
      zh: "系统这个词非常有魔力，就是你不知道是谁的问题。那我问你，然后呢？",
      en: "The word 'system' is very magical—you don't know whose problem it is. So I ask you, then what?",
      noteZh: "先用“魔力”一词把“系统”这个抽象归因拆穿，指出它只是把责任稀释到无人可寻；紧接着一个短促反问“然后呢”，把批判的舒适感当场打断，逼对方从控诉转向解法，转折干净有力。",
      noteEn: "Calling 'system' 'magical' exposes it as an abstraction that dilutes blame until no one is responsible; the terse follow-up 'then what?' cuts off the comfort of critique and forces the opponent from complaint to solution—a clean, forceful turn.",
    },
    {
      zh: "没有人会觉得自己不是能为这个世界创造价值的，你知道吗？可是，不好意思，舞台有限，机会有限，聚光灯有限，你们聆听我发言的时间有限。",
      en: "No one would think they cannot create value for this world, you know? But, sorry, the stage is limited, opportunities are limited, the spotlight is limited, and the time you listen to my speech is limited.",
      noteZh: "先肯定人人的价值意愿，再用四个“有限”排比层层收紧，最后一句把听众此刻的聆听时间也纳入其中，让“资源稀缺”从抽象命题变成现场可感的处境，说服力极强。",
      noteEn: "It affirms everyone's will to create value, then tightens with four parallel 'limited' clauses, ending by counting the audience's own listening time—turning scarce resources from abstraction into a felt, present condition.",
    },
    {
      zh: "如果社会观念不先改变，如果高考的指挥棒不改变，如果分配体制不改变，你有什么资格让他别内卷？你有什么能力让他先走？谁敢呢？",
      en: "If social perceptions don't change first, if the college entrance exam baton doesn't change, if the distribution system doesn't change, what right do you have to tell them not to involute? What ability do you have to make them go first? Who dares?",
      noteZh: "三个“不改变”的条件排比先铺出结构性前提，再用“资格”“能力”两问直指劝人退出者的伪善，末句“谁敢呢”短问收束，把道德劝诫的无力感推到顶点。",
      noteEn: "Three parallel 'doesn't change' clauses lay out structural preconditions, then two questions about 'right' and 'ability' expose the hypocrisy of urging others to opt out; the closing 'who dares?' drives home the impotence of moral exhortation.",
    },
  ],
  "2020-supermom": [
    {
      zh: "而你去强调一个身份的本能，就是在漠视所有个体的付出和牺牲，就是在用一套标准去要求所有人。",
      en: "And when you emphasise the instinct of an identity, you erase the effort and sacrifice of every individual; you use one standard to demand the same thing from everyone.",
      noteZh: "这句用“就是……就是……”的排比结构，把“强调本能”的后果层层剥开：先漠视个体付出，再强加统一标准。逻辑递进清晰，将赞美背后的压迫性一语道破，极具说服力。",
      noteEn: "This sentence uses the parallel structure “is to... is to...” to peel back the consequences of emphasising instinct: first erasing individual effort, then imposing a uniform standard. The logical progression is clear and exposes the oppressive nature behind the compliment, making it highly persuasive.",
    },
    {
      zh: "如果“妈妈是超人”真的是一句赞美，赞美应该是可以拒绝的，然后我们还允许妈妈回头做一个普通人。",
      en: "If “mum is a superhero” were really a compliment, a compliment should be refusable, and we should allow a mother to turn back into an ordinary person.",
      noteZh: "这里用“如果……真的……”的反问式假设，先立后破：真正的赞美应可拒绝，而现实却不容妈妈退回普通人。对比强烈，直指“超人”标签的强制性，情感落点沉重。",
      noteEn: "Here a hypothetical “if... really...” sets up and then breaks down the premise: a true compliment should be refusable, yet reality does not allow mothers to return to being ordinary. The sharp contrast directly targets the coercive nature of the “superhero” label, with a heavy emotional impact.",
    },
    {
      zh: "这就好像在超级英雄的电影里，我们总是有问题出现的时候，才期待超级英雄的出现；而当问题解决的时候，电影就结束了。",
      en: "It is like a superhero film: we expect the superhero only when a problem appears; when the problem is solved, the film ends.",
      noteZh: "用超级英雄电影的比喻收束论证，将社会对妈妈的“工具化”期待具象化：需要时呼唤，问题解决后便遗忘。比喻贴切，画面感强，余味悠长。",
      noteEn: "The argument closes with a superhero-film metaphor that concretises society's instrumental expectation of mothers: called upon when needed, forgotten once the problem is solved. The analogy is apt, vivid, and lingering.",
    },
  ],
  "2020-xiao-award": [
    {
      zh: "然后我就没有吃过压力这么大的一顿饭，就边吃他们就一直在放这些小孩的PPT。",
      en: "And I've never had such a stressful meal. While eating, they kept showing PPTs of these children.",
      noteZh: "用“压力这么大的一顿饭”把慈善晚宴的荒诞感具体化：吃饭本是放松，却被孩子的影像压得喘不过气。日常场景与道德重负并置，自嘲中带出真实的愧疚，比直接说“我很感动”有力得多。",
      noteEn: "Calling it \"such a stressful meal\" makes the charity dinner's absurdity concrete: eating should be relaxing, yet the children's images press down on him. The everyday scene collides with moral weight, and the self-mockery carries genuine guilt—far stronger than saying \"I was moved.\"",
    },
    {
      zh: "因为我觉得其实大家在做善事这件事情聪明是非常重要的，一定要选一个好的平台，然后你信任的平台。",
      en: "Because I think when doing good deeds, being smart is very important. You must choose a good platform, a platform you trust.",
      noteZh: "这句把“善良”与“聪明”并置，构成一次观念转折：行善不只需要好心，还需要判断力。后半句用“好的平台”“你信任的平台”递进重复，把抽象原则落成可操作的选择标准，语气笃定。",
      noteEn: "Pairing kindness with smartness creates a conceptual turn: doing good needs not only a good heart but judgment. The second half repeats and escalates—\"a good platform,\" \"a platform you trust\"—turning an abstract principle into a workable criterion, delivered with conviction.",
    },
    {
      zh: "然后我希望这个小女孩就是快快长大，然后变成像我一样优秀的人。然后我也会就是为了这个小女孩努力赚钱，这样我才能努力捐钱。",
      en: "Then I hope this little girl grows up quickly and becomes an outstanding person like me. And I will also work hard to make money for this little girl, so that I can donate money.",
      noteZh: "“变成像我一样优秀的人”是典型的肖骁式自恋幽默，紧接着却把“努力赚钱”与“努力捐钱”用因果链扣在一起，玩笑话里藏着承诺。自夸与善意同框，情感落点轻巧而不煽情。",
      noteEn: "\"Become an outstanding person like me\" is classic Xiao Xiao narcissistic humor, yet he immediately links \"work hard to make money\" to \"work hard to donate\" in a causal chain—a promise hidden in a joke. Self-praise and goodwill share the frame, landing lightly without sentimentality.",
    },
  ],
  "2021-gaze-xi": [
    {
      zh: "你看在男性眼里面凝视是一个玩笑，是一个笑话，他生怕你不凝视，是注意力的争夺。可是在女性这里，那是生命不能承受之轻的无法言说。",
      en: "You see, in men's eyes the gaze is a joke, a laughing matter; he's afraid you won't gaze at him—it's a competition for attention. But for women, it's an unbearable lightness of life, an unspeakable thing.",
      noteZh: "通过男女视角的尖锐对比，揭示凝视对男性是玩笑、对女性却是无法言说的重负，引用昆德拉的‘生命不能承受之轻’强化了女性经验的沉重与失语，情感冲击力强。",
      noteEn: "Through a sharp contrast between male and female perspectives, it reveals that the gaze is a joke for men but an unspeakable burden for women. The allusion to Kundera's 'unbearable lightness of life' intensifies the weight and voicelessness of women's experience, creating a strong emotional impact.",
    },
    {
      zh: "因为在这个过程中性是带有占有欲望的，所以为什么女性害怕？因为性是带有攻击行为的。",
      en: "Because in this process, sex carries possessive desire, so why are women afraid? Because sex carries aggressive behavior.",
      noteZh: "以自问自答的方式，直指性凝视背后的占有欲与攻击性，逻辑链条清晰，将抽象的权力关系具象为女性日常恐惧的根源，论证有力且发人深省。",
      noteEn: "Using a self-questioning and answering approach, it directly points to the possessiveness and aggressiveness behind sexual gaze. The logical chain is clear, concretizing abstract power relations as the root of women's everyday fear, making the argument powerful and thought-provoking.",
    },
    {
      zh: "要让男性懂女性的痛，绝对不是说我必须也让他痛，这种同态复仇的方法早就不适用。用什么？用教育和文艺作品。",
      en: "To make men understand women's pain, it's absolutely not about making him feel pain too—this method of homomorphic revenge is long outdated. What to use? Education and artistic works.",
      noteZh: "先破后立，否定同态复仇的无效性，转而提出教育与文艺作品的解决路径，转折干脆，排比设问增强节奏，为平权运动提供了建设性方向。",
      noteEn: "It first refutes then establishes, negating the ineffectiveness of homomorphic revenge and proposing education and artistic works as the solution. The transition is crisp, and the parallel rhetorical questions enhance rhythm, offering a constructive direction for the equality movement.",
    },
  ],
  "2021-pang-one-v-three": [
    {
      zh: "她赢了之后，评论区说的是“我可不敢娶这样的女人”。这是不是把张伟丽的可嫁性当作了对她最高的评价？是不是把女性的价值捆绑在了婚姻和家庭之上，而不是独立的一个人的价值？",
      en: "After she won, the comments said, 'I wouldn't dare marry such a woman.' Isn't this treating Zhang Weili's marriageability as the highest praise? Isn't this tying a woman's value to marriage and family rather than to her value as an independent person?",
      noteZh: "用真实评论作引子，连用两个反问把“可嫁性”与“人的价值”对撞，让听众先感到荒谬再接受论点，比直接下定义更有冲击力。",
      noteEn: "It opens with a real comment and stacks two rhetorical questions, colliding 'marriageability' with 'a person's value.' The audience feels the absurdity before accepting the argument, which hits harder than a bare definition.",
    },
    {
      zh: "因为权利首先第一性是被天赋的，然后我们再讨论后一个阶段她需不需要做出行为努力独立。独立是不是一个动词？是不是要自己要做出来的？",
      en: "Because rights are first innate, and then we discuss the next stage: whether she needs to make behavioral efforts to be independent. Is 'independent' a verb? Does it require one to act?",
      noteZh: "先立“权利天赋”的前提，再用“独立是不是一个动词”的反问拆解对方把独立当成女性义务的预设，层层递进，把举证责任推回对手。",
      noteEn: "It first establishes that rights are innate, then uses the question 'is independent a verb?' to dismantle the premise that independence is a woman's duty. The step-by-step move shifts the burden of proof back to the opponent.",
    },
    {
      zh: "解放女性是让女性做选择，而独立女性是告诉女性她应该怎么选择。今天这是两者之间最大的区别。",
      en: "Liberated women allow women to make choices, while independent women tell women how they should choose. This is the biggest difference between the two today.",
      noteZh: "用一组对仗句把两个近义概念切开：一个给选择权，一个给标准答案。句式短而对称，收束全场的概念之争，便于评委记住。",
      noteEn: "A paired antithesis splits two near-synonyms: one grants the right to choose, the other hands down the right answer. Short and symmetrical, it crystallizes the conceptual clash and is easy for judges to remember.",
    },
  ],
  "2021-xiao-talk": [
    {
      zh: "会讲话可能你们观众会接受，但是如果想要谈恋爱的话，另一半眼中你就是会吵架。",
      en: "Being a good talker might be accepted by you, the audience, but if you want to date, in your partner's eyes, you're just good at arguing.",
      noteZh: "通过对比观众与伴侣的不同视角，揭示“会讲话”在亲密关系中的负面标签，转折犀利，引发共鸣。",
      noteEn: "By contrasting the audience's perspective with a partner's, it reveals the negative label of being a 'good talker' in intimate relationships, with a sharp twist that resonates.",
    },
    {
      zh: "当他觉得你拥有了这项技巧的时候，他觉得你所有表达的东西都是不真诚的，都是有包装的。",
      en: "When they think you have this skill, they feel everything you express is insincere and packaged.",
      noteZh: "直指“会讲话”标签带来的信任危机，用“不真诚”“有包装”层层递进，深刻剖析社会偏见。",
      noteEn: "It directly addresses the trust crisis caused by the 'good talker' label, using 'insincere' and 'packaged' to progressively dissect social prejudice.",
    },
    {
      zh: "自嘲不是自贬，这两者是有区别的。",
      en: "Self-deprecation is not self-depreciation; there's a difference.",
      noteZh: "简洁有力的辨析句，区分自嘲与自贬，点明沟通中自我调侃的积极意义，发人深省。",
      noteEn: "A concise and powerful distinction between self-deprecation and self-depreciation, highlighting the positive role of self-mockery in communication and provoking thought.",
    },
  ],
  "2022-god-above": [
    {
      zh: "可是你怎么样向我证明：没有，你的头顶上没有悬着一个三维的球？只有那个三维世界的人能告诉你。",
      en: "But how would you prove to me that there is no three-dimensional sphere hanging above your head? Only someone from that three-dimensional world can tell you.",
      noteZh: "用二维生物无法证明三维球体作类比，把“证无”的认知边界具象化。反问收束，逼对方承认维度限制，逻辑锋利又不失画面感。",
      noteEn: "A two-dimensional creature cannot prove a three-dimensional sphere is absent; the analogy makes the limits of proving a negative vivid. The rhetorical question forces the opponent to concede a dimensional limit, sharp yet concrete.",
    },
    {
      zh: "科学之所以脱离巫术而存在，之所以从神学这种自带话语体系的学科里脱离出来，就是因为它承认自己有可证伪性。",
      en: "Science exists as science by breaking away from magic; it broke away from theology, a discipline with its own closed discourse, precisely because it admits its own falsifiability.",
      noteZh: "用“之所以……之所以……就是因为”的排比递进，把科学精神归结为可证伪性，反手指出对方“科学万能”才是反科学，完成攻守转换。",
      noteEn: "The parallel “by breaking away… precisely because” reduces the scientific spirit to falsifiability, then turns it back: claiming science is omnipotent is itself anti-scientific. A clean reversal of attack and defence.",
    },
    {
      zh: "我们仿佛以为神在决定着我们的命运，是一种束缚。可是你仔细想就会发现，一个完全没有神的世界，也是一个完全没有自由的世界。",
      en: "We assume that a god deciding our fate is a kind of bondage. But think carefully: a world with no God at all may also be a world with no freedom at all.",
      noteZh: "结尾用“仿佛以为……可是……也是”的转折翻出新意，把无神与无自由并置，颠覆常识直觉，留下悖论式的情感落点，收束全篇。",
      noteEn: "The closing turn — “we assume… but think carefully” — pairs no God with no freedom, overturning common intuition. It leaves a paradoxical emotional landing that gathers the whole speech.",
    },
  ],
  "2023-e-i": [
    {
      zh: "谢谢这个世界上的标签已经很多了，艺人也会有需要独处的时刻，爱人也会有朋友不强定义这个世界上的环境都可以诠释。",
      en: "Thank you. There are already far too many labels in this world. Artists, too, have moments when they need solitude; lovers, too, have friends. I won't insist on defining every circumstance in this world as something that can all be interpreted.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "你说是天空，我说是海洋，我不打算在这件事情上跟你争。",
      en: "You say it's the sky; I say it's the ocean. I don't intend to argue with you over this.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "我很想接着你的话题继续讨论，来辩论赛场上都是在找自己，没有问题，核心是期待一个更精彩、更独特的自己。",
      en: "I'd very much like to continue the discussion along your line. Coming to a debate competition is all about finding oneself—no problem there; the core is expecting a more brilliant and more unique self.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
  ],
  "2023-emotional-value": [
    {
      zh: "我尽量不让大家转钟啊然后呢我觉得这个辩题呢我觉得坦白来讲双方打的呢不值得我们花这么多时间点评但是呢因为我介于我坐在这呢大家有疑惑我还是要点评说一下这个辩题我先说我看到有很多人吐槽这道题不好围绕着辩题可变性在我这呢",
      en: "I'll try not to let everyone stay up too late. Then, I think this motion—frankly speaking, the debate between both sides is not worth spending so much time commenting on. But since I'm sitting here and everyone has doubts, I still need to comment on this motion. Let me first say what I see—many people complain that this motion is not good, around the variability of the motion, in my view...",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "今天的反方走的就是这么一条路线我认为今天反方的立论跟我的思路跟我对这道辩题我自己的思路是差不多的但是你们对自己的立论的就是接收肯定是没有我对你们论的理解深刻的但我不会把我的补证放到我的评判里面去所以我的票是一定分走了的但是这个分走并不亏",
      en: "Today the opposition is taking exactly this route. I think the opposition's case today is similar to my own thinking, my own approach to this motion. But your reception of your own case is certainly not as deep as my understanding of your argument. However, I will not put my supplementary judgment into my evaluation. So my vote is definitely split, but this split is not a loss.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "你知道吧播放量基本要上亿它才会点赞到一百零八万所以你接下来去想一想那为什么所有的人都会觉得我其实刚才也查了一下就是我渴望得到一个什么样的伴侣能理解我凌晨三点想看日出能理解我凌晨五点不想睡觉能理解我凌晨七点想在海滩散步废话谁都想得到这样一个人",
      en: "You know, right? The views basically need to reach a hundred million for it to get 1.08 million likes. So think about it next—why does everyone feel... I actually just checked: what kind of partner do I desire? Someone who understands me wanting to watch the sunrise at 3 a.m., who understands me not wanting to sleep at 5 a.m., who understands me wanting to walk on the beach at 7 a.m. Nonsense, who wouldn't want such a person?",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
  ],
  "2023-fatalism": [
    {
      zh: "可悲是一个具有海拔的生命理想，它站在高处俯视众神，它掌握标准，它控制秩序，它明白对错。",
      en: "Pitiful is a life ideal with altitude; it stands high, looking down on all gods, it grasps standards, controls order, and knows right from wrong.",
      noteZh: "用“海拔”比喻“可悲”的居高临下，将抽象概念空间化；排比“掌握标准、控制秩序、明白对错”层层递进，揭示其独断本质，为后文“打掉可悲”蓄势。",
      noteEn: "The metaphor of 'altitude' spatializes 'pitiful,' and the parallel clauses 'grasps standards, controls order, knows right from wrong' progressively expose its dogmatic nature, setting up the later call to 'strip away the pitiful.'",
    },
    {
      zh: "辩论要磨掉他的这种生命高度，让你在每一个立场的旋转当中去找到，也许所有的立场当中都有可取之处吧，所有的观点当中都有为难之处吧，所有的立场当中尽是黑芒也会有微弱灯光吧。",
      en: "Debate must grind away this life height, so that in the spinning of each stance, you find that perhaps all stances have merit, all viewpoints have difficulties, and all stances, even full of black light, also have faint lights.",
      noteZh: "以“磨掉”呼应前文“海拔”，动词有力；三个“也许……吧”排比，语气渐缓，传递开放与谦卑；末句“黑芒”与“微弱灯光”对比，意象鲜明，点明辩论的慈悲底色。",
      noteEn: "The verb 'grind away' echoes the earlier 'altitude'; the triple 'perhaps...' parallel softens the tone, conveying openness and humility; the contrast between 'black light' and 'faint lights' is vivid, highlighting debate's compassionate core.",
    },
    {
      zh: "我们不是八面玲珑，我们是相信每一面都有可能有玲珑之处，我们是那群找玲珑之处的人。而这种观念不是可悲，而是慈悲。",
      en: "We are not smooth and slick; we believe that every side may have its own intricacy, and we are the ones who seek that intricacy. And this mindset is not pitiful, but compassionate.",
      noteZh: "巧用“八面玲珑”的贬义转出新解，将“玲珑”拆为“每一面都有玲珑之处”，化贬为褒；末句“不是可悲，而是慈悲”以一字之差完成价值翻转，简洁有力，收束全篇。",
      noteEn: "It cleverly reinterprets the derogatory 'smooth and slick' by splitting 'intricacy' into 'every side may have its own intricacy,' turning a negative into a positive; the final line 'not pitiful, but compassionate' flips the value with a one-character difference, concise and powerful, concluding the piece.",
    },
  ],
  "2023-fulltime-child": [
    {
      zh: "和父母的相处，是一件多么难的事情。什么样的家庭能够走进全职儿女？一定是关系良好、可以协商，双方都放下了「一个人要出人头地、走得更高、飞得更远」的执念。",
      en: "Getting along with your parents is extraordinarily hard. What kind of family can actually arrive at “full-time child”? It has to be a family with a good relationship, capable of negotiation, where both sides have let go of the obsession that a person must rise above others, go higher, fly farther.",
      noteZh: "以反问句“什么样的家庭能够走进全职儿女？”引出条件，再用排比“关系良好、可以协商、放下执念”层层递进，将全职儿女从“后门上位”的污名中剥离，赋予其家庭协商与情感成熟的内涵，论证转折有力。",
      noteEn: "The rhetorical question sets up the conditions, then a parallel structure—good relationship, capable of negotiation, letting go of obsession—strips away the stigma of “backdoor privilege” and redefines the choice as one of family negotiation and emotional maturity, making a strong argumentative turn.",
    },
    {
      zh: "你都瞧不上他，连对人的根本的尊重都没有，你谈何关心？",
      en: "If you look down on them, if you do not even have basic respect for them as people, how can you claim to care?",
      noteZh: "以反问收束，将“瞧不上”与“关心”对立，逻辑上揭示对方所谓关心实为居高临下的伪善，情感上直击人心，短促有力，是全文对“不尊重”最锋利的反驳。",
      noteEn: "The rhetorical question pits contempt against care, exposing the other side’s supposed concern as condescending hypocrisy. It is short, sharp, and emotionally resonant—the sharpest rebuttal of “disrespect” in the speech.",
    },
    {
      zh: "不是钱构成了一个人能不能成为全职儿女的门槛，是这个家庭是不是能够放下一个孩子必须得有出息、必须走得够远、必须在大城市生活、说出去倍有面子的那种执念。",
      en: "It is not money that sets the threshold. It is whether the family can let go of the obsession that a child must amount to something, must go far, must live in a big city, must be impressive when you mention them.",
      noteZh: "用“不是……是……”的对比句式，配合“必须……必须……必须……”的排比，将门槛从经济条件转向家庭观念，有力驳斥“富人选择论”，并揭示东亚家庭执念的荒诞。",
      noteEn: "The “not… but…” contrast, reinforced by the parallel “must… must… must…”, shifts the threshold from money to family mindset, effectively refuting the “rich person’s choice” claim and exposing the absurdity of East Asian family obsession.",
    },
  ],
  "2023-give-up-persist": [
    {
      zh: "坚持的敌人不是眼前的痛苦，而是别处的美好。",
      en: "The enemy of persistence is not present pain, but beauty elsewhere.",
      noteZh: "这句话以对比结构颠覆常识：人们常以为坚持难在忍受痛苦，但作者指出真正的动摇来自对“别处美好”的想象。用“敌人”一词将抽象诱惑拟人化，简洁有力，直击人心。",
      noteEn: "This sentence overturns common sense with a contrast: people often think persistence is hard because of enduring pain, but the author points out that the real wavering comes from imagining 'beauty elsewhere.' Using the word 'enemy' personifies abstract temptation, making it concise and powerful, striking directly at the heart.",
    },
    {
      zh: "当全世界都在鼓励坚持的时候，说明这个世界真正在奖赏的是放弃。",
      en: "When the whole world is encouraging persistence, it shows that what the world truly rewards is giving up.",
      noteZh: "这句话运用反讽与悖论：表面鼓励坚持，实则揭示奖赏放弃。通过“全世界”与“真正”的对比，制造认知冲突，迫使听众反思社会话语背后的逻辑，极具批判力度。",
      noteEn: "This sentence uses irony and paradox: on the surface it encourages persistence, but in fact reveals that giving up is rewarded. Through the contrast between 'the whole world' and 'truly,' it creates cognitive conflict, forcing the audience to reflect on the logic behind social discourse, and is highly critical.",
    },
    {
      zh: "没有什么叫做命中注定，什么叫做终身之爱，是你蒙着眼睛克服所有困难坚持到了最后，你才知道就是他了。",
      en: "There is no such thing as 'destined' or 'lifelong love'; it is when you are blindfolded, overcoming all difficulties and persisting to the end, that you know it is him.",
      noteZh: "这句话用“蒙着眼睛”的比喻生动刻画了坚持的盲目性与事后性，否定“命中注定”的浪漫幻想，强调坚持本身创造意义。口语化的“就是他了”收尾，情感落点扎实，令人信服。",
      noteEn: "This sentence uses the metaphor of being 'blindfolded' to vividly depict the blindness and retrospectiveness of persistence, negating the romantic fantasy of 'destined' and emphasizing that persistence itself creates meaning. The colloquial ending 'it is him' lands the emotional point solidly and convincingly.",
    },
  ],
  "2023-huang-absurdity": [
    {
      zh: "心中充满了怨念，充满了不平，可是因为打不过体制，打不过士兵跟警察，以至于不得不委屈求全，这绝对就不叫坦然。",
      en: "But if your heart is full of resentment and injustice, and you have to compromise because you cannot fight the system, the soldiers, or the police—that is absolutely not calm acceptance.",
      noteZh: "通过对比定义，将“坦然”与被迫屈服区分开，用排比“打不过”强化无力感，最后斩钉截铁否定，为后文批判虚假坦然奠定基础。",
      noteEn: "By contrasting definitions, it distinguishes 'calm acceptance' from forced submission. The parallel 'cannot fight' intensifies helplessness, and the decisive negation sets the stage for critiquing false acceptance.",
    },
    {
      zh: "如果今天不是辩论赛的胜负靠硬币决定，是一个人有没有罪、有没有杀人靠硬币决定的时候，他还能讲得这么理直气壮吗？",
      en: "If today it were not a debate competition's victory decided by a coin toss, but a person's guilt or whether they killed someone decided by a coin toss, could they still speak so righteously?",
      noteZh: "用反问将辩论赛的荒谬类比到生死判决，形成强烈反差，迫使对方反思立场，增强论证的冲击力和情感张力。",
      noteEn: "The rhetorical question analogizes the absurdity of a debate competition to a life-or-death verdict, creating a sharp contrast that forces the opponent to reflect and heightens the argument's impact and emotional tension.",
    },
    {
      zh: "如果今天国家今天要收多少税，明天多少岁，看早上国王起来的心情而定，我们还当顺民，那我们是人还是畜生？",
      en: "If today the state decides how much tax to collect, or at what age, based on the king's mood when he wakes up, and we still act as obedient subjects—are we humans or beasts?",
      noteZh: "以夸张的假设和尖锐的反问，将荒谬统治与人的尊严对立，激发听众的羞耻感与反抗意识，是全文情感与论证的高潮。",
      noteEn: "With an exaggerated hypothetical and a sharp rhetorical question, it pits absurd rule against human dignity, arousing shame and resistance—a climax of both emotion and argument.",
    },
  ],
  "2023-huang-ai-memory": [
    {
      zh: "历史长河漫漫，天上星星无数，无论如何每一个星星都应该拥有同等的机会，等待一双眼睛不是吗？而终究会有眼睛看上他的，终究会有人探索的，终究会有人好奇的。",
      en: "History is long, and the sky has countless stars. No matter what, every star should have an equal chance to wait for a pair of eyes, shouldn't it? And eventually, someone will look at it, someone will explore it, someone will be curious.",
      noteZh: "以星星比喻记忆，用反问和排比强调每个平凡生命都值得被看见。'终究'的重复营造出坚定而温暖的信念感，将抽象价值具象化。",
      noteEn: "Using stars as a metaphor for memory, the rhetorical question and parallelism emphasize that every ordinary life deserves to be seen. The repetition of 'eventually' creates a firm and warm sense of belief, making abstract value concrete.",
    },
    {
      zh: "为什么？因为记忆就是一个人活着的证据，就是他活在这个世间留下的痕迹。",
      en: "Why? Because memory is the evidence that a person lived, the trace they left in this world.",
      noteZh: "用设问引出核心论点，将记忆定义为'活着的证据'和'留下的痕迹'，简洁有力，直击人心，为后文对比帝王与士兵的遗忘埋下伏笔。",
      noteEn: "A rhetorical question introduces the core argument, defining memory as 'evidence of having lived' and 'trace left behind.' Concise and powerful, it strikes at the heart and sets up the later contrast between emperors and soldiers being forgotten.",
    },
    {
      zh: "我留下他的记忆，而不留下我对他的爱的原因，就是因为他可以凭他自己，让下一个小男孩或小女孩，再次怀念那里有一颗星星。",
      en: "The reason I keep her memory but not my love for her is that she, by herself, can make the next little boy or girl once again cherish that there was a star.",
      noteZh: "以'不留下爱'与'留下记忆'的对比，凸显爱人独立存在的价值。'星星'的意象回扣全文，将个人情感升华为普世传承，余韵悠长。",
      noteEn: "The contrast between 'not keeping love' and 'keeping memory' highlights the value of the loved one's independent existence. The 'star' imagery echoes the entire speech, elevating personal emotion to universal legacy with lasting resonance.",
    },
  ],
  "2023-huang-apology": [
    {
      zh: "我所见过那些道歉失败的人几乎都有共同的特征。道歉的人最容易犯的一个错叫做什么？急着让对方别生气。",
      en: "Almost all the people I've seen who fail at apologizing share a common trait. What is the most common mistake an apologizer makes? Rushing to make the other person stop being angry.",
      noteZh: "以设问引出核心论点，先归纳共同特征再抛出具体错误，层层递进，让听众自然聚焦于“急着让对方别生气”这一反常识的道歉误区。",
      noteEn: "Uses a rhetorical question to introduce the core argument, first summarizing common traits then pinpointing the specific mistake, leading the audience to focus on the counterintuitive apology pitfall of rushing to stop the other's anger.",
    },
    {
      zh: "叫人家别生气，意思就是我不打算承担你的情绪。我道歉完了，希望这件事情就了了，你不要再把情绪扔给我了。那就是道歉一定会失败。",
      en: "Telling someone not to be angry means I don't plan to bear your emotions. I've finished apologizing, I hope this matter is over, don't throw your emotions at me anymore. That means the apology is bound to fail.",
      noteZh: "将“别生气”翻译为“拒绝承担情绪”，用平实语言揭示道歉者隐秘的逃避心理，逻辑链条清晰，最后以“一定会失败”斩钉截铁收束，极具说服力。",
      noteEn: "Translates 'don't be angry' as 'refusing to bear emotions,' revealing the apologizer's hidden avoidance in plain language. The logical chain is clear, ending decisively with 'bound to fail,' which is highly persuasive.",
    },
    {
      zh: "我说我因为道歉最重要是什么？承担情绪。拒绝承担情绪，不可能成功。",
      en: "I say, what is the most important thing about apologizing? Bearing emotions. Refusing to bear emotions, it's impossible to succeed.",
      noteZh: "自问自答，短促有力，将道歉的核心提炼为“承担情绪”，并用双重否定强化因果，形成全篇的情感落点与论证支点。",
      noteEn: "Self-questioning and answering, short and powerful, distills the core of apology into 'bearing emotions' and reinforces causality with double negation, forming the emotional climax and argumentative fulcrum of the entire speech.",
    },
  ],
  "2023-huang-clarify": [
    {
      zh: "人争一口气，佛争一炷香。我小时候看这段的时候，我们都以为什么叫人争一口气？我们天天向上要努力，要争气。不是的，实际上有些事情就不能咽下去，佛都咽不下去。",
      en: "People fight for their dignity, and Buddha fights for a stick of incense. When I read this passage as a child, we all thought: what does it mean to fight for your dignity? We strive upward every day, we must win honor. No—actually, some things simply cannot be swallowed, even Buddha cannot swallow them.",
      noteZh: "引用俗语后立刻拆解其日常理解，用“不是的”转折，把“争气”从励志话语扭转为“咽不下这口气”的生理性憋屈，最后以“佛都咽不下去”收束，层层递进，赋予澄清一种近乎本能的正当性。",
      noteEn: "He cites a proverb, then immediately dismantles its everyday meaning with 'No,' turning 'fighting for dignity' from motivational talk into the physical suffocation of being unable to swallow an insult. The closing line 'even Buddha can't swallow them' escalates the argument, giving clarification an almost instinctive legitimacy.",
    },
    {
      zh: "为一种景象，那种觉得要受冤屈的、受无诽谤的、无处申诉的人，拿个大纸板，把他受的冤枉写上去，密密麻麻的写。",
      en: "It is a scene: people who feel they have been wronged, slandered without cause, with nowhere to appeal, take a large piece of cardboard and write down the injustices they have suffered, densely, line after line.",
      noteZh: "用“大纸板”“密密麻麻”的视觉细节，把抽象的“无处申诉”具象为街头告地状的画面，排比“受冤屈的、受诽谤的、无处申诉的”层层叠加，让听众瞬间看见那种沉默的呐喊，为后文“发帖”的类比铺路。",
      noteEn: "With visual details like 'big cardboard' and 'densely,' he concretizes the abstract 'nowhere to appeal' into a street scene of public complaint. The parallel phrases 'wronged, slandered, with nowhere to appeal' pile up, letting the audience instantly see that silent cry and paving the way for the later analogy to posting online.",
    },
    {
      zh: "什么是六月雪？人生在世，拖淘难定，有口难言，清白难生。可是你说出来，给你下一场洁白的雪，把你心里的崎岖暂时遮住。有没有用？前提是说出来。说出来，有时候不甘心，你说出来，是不是都会听？不知道。可是呢，你心里下过一场雪。",
      en: "What is June snow? In this life, fate is hard to determine, it's hard to speak out, innocence is hard to prove. But if you speak out, a pure white snow will fall for you, temporarily covering the ruggedness in your heart. Is it useful? The premise is to speak out. Speak out—sometimes you're unwilling to give up. If you speak out, will everyone listen? I don't know. But, a snow has fallen in your heart.",
      noteZh: "以设问“什么是六月雪”开启，用“有口难言，清白难生”的排比点出困境，再以“下一场洁白的雪”的比喻将澄清转化为自我疗愈。连续反问“有没有用？”“是不是都会听？”制造不确定感，最后用“你心里下过一场雪”收束，把功利问题悬置，落在情感落点上，余味悠长。",
      noteEn: "He opens with the question 'What is June snow?' uses the parallel 'hard to speak out, innocence hard to prove' to frame the dilemma, then turns clarification into self-healing through the metaphor of 'a pure white snow.' Repeated questions—'Is it useful?' 'Will everyone listen?'—create uncertainty, and the final line 'a snow has fallen in your heart' suspends the utilitarian question, landing on an emotional note that lingers.",
    },
  ],
  "2023-huang-confrontation": [
    {
      zh: "我说你信息来源，你说保密，这不是耍流氓吗？",
      en: "I ask for your information source, and you say it's confidential—isn't that acting like a hooligan?",
      noteZh: "用反问收束论证，把“要证据却拒答来源”的逻辑漏洞直接定性为“耍流氓”，口语化的重词让抽象的程序问题变得可感，反问句逼听众自己得出结论，比陈述更有压迫感。",
      noteEn: "A rhetorical question closes the argument, branding the logic gap—demanding evidence while refusing to name a source—as 'hooliganism.' The colloquial, blunt word makes an abstract procedural issue tangible, and the question forces listeners to reach the conclusion themselves, which is more forceful than a statement.",
    },
    {
      zh: "我可以说昨天晚上我见过你六个私生子，然后你说你这个有什么证据，我说我要保密，这不就是赤裸裸的耍流氓吗？",
      en: "I could say that last night I saw your six illegitimate children, and then you ask what evidence I have, and I say I need to keep it confidential—isn't that blatant hooliganism?",
      noteZh: "用极端荒诞的假设把对方的举证逻辑推到荒谬处：若“保密”可当挡箭牌，任何离谱指控都能成立。归谬法加具体画面，让听众在笑中看清双重标准，比抽象驳论更难忘。",
      noteEn: "An absurd hypothetical pushes the opponent's burden-of-proof logic to its ridiculous extreme: if 'confidential' can shield you, any outrageous accusation stands. Reductio ad absurdum plus a concrete image lets the audience see the double standard through laughter—more memorable than abstract refutation.",
    },
    {
      zh: "高高的，不是这件坏事被做成了，而且它居然取得了好事的名义。",
      en: "High above, it's not that this bad thing was done, but that it actually gained the name of a good thing.",
      noteZh: "用“不是……而且……”的递进结构把批判从“做了坏事”抬到“坏事盗用好事之名”，点出更深的伪善。短句收尾，判断干脆，把整场对质的核心矛盾压缩成一句可复述的警句。",
      noteEn: "The escalating 'not… but…' structure lifts the critique from 'a bad thing was done' to 'a bad thing stole the name of a good thing,' exposing deeper hypocrisy. The short closing clause delivers a crisp verdict, compressing the whole confrontation's core conflict into one repeatable aphorism.",
    },
  ],
  "2023-huang-death-time": [
    {
      zh: "我相信你面对的，不是一个必然到来的数字，你会战胜病魔，你的一切改变都是有意义的，没有什么注定的。",
      en: "I believe that what you face is not an inevitable number; you will overcome the illness, and all your changes are meaningful—nothing is predestined.",
      noteZh: "用“不是……而是……”的隐含转折，把死亡从宿命改写为可抗争的过程，再以“没有什么注定的”短句收束，语气坚定，给听众一个情感落点。",
      noteEn: "An implicit not-but turn reframes death from fate into a struggle, then the short closing clause lands with conviction, giving the audience an emotional anchor.",
    },
    {
      zh: "是因为我们想要用不同的角度，来重新理解一次我们所熟悉的现实。",
      en: "Because we want to use a different perspective to re-understand the reality we are familiar with.",
      noteZh: "以自问自答点明脑洞题的方法论：不是猎奇，而是借假设反观现实。句子干净利落，为后文“数字会变/不变”的两难铺好论证地基。",
      noteEn: "A question-and-answer move states the method of the hypothetical: not novelty but re-reading reality. Clean and crisp, it lays the argumentative groundwork for the later dilemma.",
    },
    {
      zh: "每一个起心，每一个动念，每一个小小的改变，它都会转。",
      en: "Every thought, every intention, every tiny change, it would spin.",
      noteZh: "三组“每一个”构成排比，节奏层层加快，把蝴蝶效应的抽象因果落到“起心動念”的日常尺度，最后“它都会转”短促收尾，画面感极强。",
      noteEn: "Three 'every' phrases form a parallelism that accelerates, grounding butterfly-effect causality in everyday thoughts, then the short 'it would spin' snaps shut with vivid imagery.",
    },
  ],
  "2023-huang-good-bad": [
    {
      zh: "好人、坏人是活在社会的舆论中的。我再强调一遍，好人、坏人是活在社会的舆论中的。",
      en: "Good and bad people live in public opinion. Let me emphasize again: good and bad people live in public opinion.",
      noteZh: "用重复句式把核心命题钉进听众耳朵：好坏不由自证，而由舆论裁定。一次陈述、一次强调，形成回环节奏，把传播学视角的立论从抽象判断变成可记住的口号。",
      noteEn: "The repeated sentence hammers the core claim into the audience's ear: goodness is not self-certified but decided by public opinion. One statement, one emphatic repetition, creates a refrain that turns a communication-studies thesis into a memorable slogan.",
    },
    {
      zh: "什么叫做好事不出门，坏事传千里？都是围在一起喜欢说人家不堪的那一面。",
      en: "What does it mean that good deeds don't leave the door, but bad deeds spread a thousand miles? People gather together and love to talk about the unsavory side of others.",
      noteZh: "借俗语发问再自答，把“舆论偏爱坏消息”这一判断落到日常场景。“围在一起”四个字有画面感，让抽象的传播机制变成可想象的人群围观，论证因此有了情感温度。",
      noteEn: "A proverb is posed as a question and then answered, grounding the claim that public opinion favors bad news in everyday life. The phrase “gather together” paints a picture, turning an abstract media mechanism into an imaginable crowd of onlookers, giving the argument emotional warmth.",
    },
    {
      zh: "因为只有这样的时候，当我们回来看我们自己的时候，我会觉得 feel good。",
      en: "Because only then, when we look back at ourselves, I will feel good.",
      noteZh: "这句是全场的情感落点：看别人不堪，是为了回头确认自己还行。用“feel good”这个口语词收尾，反而比大词更刺人，把幸灾乐祸的隐秘心理机制一语道破。",
      noteEn: "This is the emotional landing point: watching others' disgrace is a way to look back and confirm we are fine. Ending with the colloquial “feel good” stings more than grand words, exposing the hidden psychology of schadenfreude in one stroke.",
    },
  ],
  "2023-huang-highlight-1": [
    {
      zh: "极端引发极端，极端塑造极端。",
      en: "Extremism triggers extremism; extremism shapes extremism.",
      noteZh: "八个字用顶真式重复把因果闭环钉死：不是极端被中庸化解，而是极端自我繁殖。短句节奏如锤击，前句讲触发，后句讲塑造，层层递进，为下文“只有极端能泄愤”铺路。",
      noteEn: "Eight characters lock the causal loop with repetition: extremism is not dissolved by moderation but reproduces itself. The short, hammering rhythm moves from triggering to shaping, setting up the claim that only extremism can vent anger.",
    },
    {
      zh: "从来不是中庸弥平极端，你会发觉只有极端的，就跟宗教战争一样，只有这边的极端能够让我泄出心头之火来教训你那边的极端。",
      en: "It is never the moderate that smooths out the extreme. You will find that only the extreme—just like religious wars—only extremism on this side can vent my anger to teach your extremism a lesson.",
      noteZh: "先以否定句推翻常识，再用宗教战争的比喻把抽象对抗具象化。“泄出心头之火”带出情绪落点，让听众感到极端不是理论问题，而是每个人被点燃的冲动，反问前的铺垫因此格外有压迫感。",
      noteEn: "A negation overturns common sense, then the religious-war analogy makes the abstract clash concrete. 'Vent my anger' supplies the emotional landing, making extremism feel like a personal impulse rather than a theory—heightening the pressure before the rhetorical questions.",
    },
    {
      zh: "我们法律本来就不是保护像周帅这样的人，我们是保护脆弱的、残缺的、不自信的人。",
      en: "Our law was never meant to protect people like Zhou Shuai. We protect the fragile, the incomplete, the insecure.",
      noteZh: "用“不是……而是……”的对照把法律的功能重新定义，三个并列形容词“脆弱的、残缺的、不自信的”形成排比，把宏大命题落到具体弱者身上，情感与论证同时收束，极具说服力。",
      noteEn: "The 'not... but...' contrast redefines law's function, and the triad 'fragile, incomplete, insecure' turns a grand proposition into concrete vulnerable people. Argument and emotion converge at once, making the line highly persuasive.",
    },
  ],
  "2023-huang-love-brain": [
    {
      zh: "从某种角度来说，你爱的其实不是他，你爱的是爱上他的那个你自己。",
      en: "From a certain angle, what you love isn't actually them; you love the you who loves them.",
      noteZh: "这句用“你—他—你自己”的镜像结构，把“为爱牺牲”翻转成自恋，一句话完成论证转折。重复“你爱”制造回环，听感上像揭穿，而非说教。",
      noteEn: "The mirror structure of you—them—yourself flips self-sacrifice into narcissism in one turn. The repeated “you love” creates a loop that feels like exposure rather than preaching.",
    },
    {
      zh: "凡是没有受益者的付出，那感动的都是自己。亲情如此，友情如此，爱情亦如此。",
      en: "Any giving with no beneficiary only moves yourself. This is true of family love, friendship, and romantic love alike.",
      noteZh: "前半句是冷峻判词，后半句用三项排比把结论从亲情推到友情、爱情，收束干净。短句加排比，让“自我感动”的指控有了普遍性。",
      noteEn: "The first half is a cold verdict; the triad then extends it from family to friendship to romance. Short clauses plus parallelism give the charge of self-moved sacrifice a universal reach.",
    },
    {
      zh: "你所谓的不讲道理，只是因为你听不懂那个道理。",
      en: "What you call unreasonable is just because you don't understand that reason.",
      noteZh: "这句用“不讲道理”与“听不懂道理”的谐音回环，把浪漫话术降格为认知盲区。前后半句只换一字，反问意味藏在陈述里，收得极利落。",
      noteEn: "The echo of “unreasonable” and “not understanding the reason” demotes romantic rhetoric to a cognitive blind spot. One word changes between halves, and the rebuttal lands as quiet statement.",
    },
  ],
  "2023-huang-love-imprint": [
    {
      zh: "什么叫自律？自律的本质其实就是刚硬，翻译成白话，叫做我选择让我在这一点没选择。",
      en: "What is self-discipline? Its essence is actually rigidity—in plain terms, it means I choose to have no choice on this point.",
      noteZh: "用“翻译成白话”把抽象概念落到一句悖论式短句上，“我选择让我没选择”自相矛盾却一读就懂，为后文“意志力托管”埋下定义性伏笔。",
      noteEn: "By translating an abstract idea into plain speech, the speaker lands on a paradoxical line—\"I choose to have no choice\"—that is instantly graspable and quietly sets up the later term \"willpower delegation.\"",
    },
    {
      zh: "如果一个全然自由的人生，我跟你讲他反而不自由，因为你每一个貌似自由的选择，其实都在消耗一个人的意志力。",
      en: "If a life is completely free, I tell you, it's actually not free, because every seemingly free choice is actually consuming a person's willpower.",
      noteZh: "以“自由反而不自由”的翻转制造论证转折，再用“貌似自由”与“消耗意志力”对照，把价值命题转成可感的成本账，反问式张力自然带出。",
      noteEn: "The reversal—freedom that is not free—creates the argumentative turn, and the contrast between \"seemingly free\" and \"consuming willpower\" turns a value claim into a tangible cost, carrying the rhetorical force of a challenge.",
    },
    {
      zh: "被绑在桅杆上不可怕，天天吃鸡胸肉与西兰花也不可怕，这世界上最可怕的是，你发觉你终其一生，抵达不了你的伊萨卡。",
      en: "Being tied to the mast is not scary, eating chicken breast and broccoli every day is not scary; the scariest thing in the world is realizing that you can never reach your Ithaca in your entire life.",
      noteZh: "排比加“不可怕……最可怕的是”的递进，把前文两个具体意象收束到奥德修斯神话的终点，情感落点从手段转向目的，收尾有重量。",
      noteEn: "Parallelism plus the escalation \"not scary… the scariest\" gathers the two concrete images into the mythic endpoint of Odysseus, shifting the emotional landing from means to purpose for a weighty close.",
    },
  ],
  "2023-huang-material": [
    {
      zh: "你能买到的是那个人，你买不到的是一种感觉。",
      en: "What you can buy is the person, but what you cannot buy is a feeling.",
      noteZh: "用“买到/买不到”的对举把辩题从物质层面一刀切到情感层面，短句干净、对称，像格言一样立住反方核心：钱能交易人，却交易不了感觉。",
      noteEn: "The parallel 'can buy / cannot buy' cuts the motion from the material to the emotional in one stroke. Short, symmetrical, aphoristic—it plants the negative's core: money trades persons, not feelings.",
    },
    {
      zh: "钱是一个不断用钱不断地换来不断地得到得到的越来越多的这么一个过程。",
      en: "Money is a process of constantly using money to exchange for and obtain more and more.",
      noteZh: "用“不断……不断……越来越”的递进排比，把“钱”从静态物品重新定义成一种无止境的获取过程，为下文“向外求不得解脱”的转折铺路，节奏上有压迫感。",
      noteEn: "The escalating repetition 'constantly… constantly… more and more' redefines money from a static object into an endless process of acquisition, setting up the turn that outward seeking cannot bring liberation—with a driving, pressing rhythm.",
    },
    {
      zh: "佛要搞一辈子做到的事情，有钱人今天下午就可以做得到。",
      en: "What the Buddha spent a lifetime achieving, a rich person can do this afternoon.",
      noteZh: "用“一辈子”与“今天下午”的极端时间对比制造反差与讽刺，把“放下、宽心”这种看似超脱的境界直接归因于财富，是全篇最锋利的情感落点。",
      noteEn: "The extreme contrast between 'a lifetime' and 'this afternoon' creates irony, attributing the seemingly transcendent states of letting go and ease directly to wealth—the sharpest emotional landing in the speech.",
    },
  ],
  "2023-huang-misunderstood": [
    {
      zh: "误解本身就是启迪、创意、不一样的来源，幽默感的来源。",
      en: "Misunderstanding itself is a source of inspiration, creativity, difference, and humor.",
      noteZh: "将误解从负面重新框定为创造力的源泉，用排比列举启迪、创意、幽默，层层递进，扭转常识，为后续演化比喻奠基。",
      noteEn: "Reframes misunderstanding from a negative to a source of creativity, using parallelism (inspiration, creativity, humor) to build momentum and set up the evolutionary metaphor.",
    },
    {
      zh: "误解是表达者的宿命，这句话就有点像是变异是生物一代一代繁殖当中演化的必然现象，因此才会有多种多样的生物。",
      en: "Misunderstanding is the fate of expressers—this is somewhat like mutation being an inevitable phenomenon in evolution through generations, which is why there are diverse organisms.",
      noteZh: "用生物演化中的突变类比误解，将宿命论转化为必然的多样性来源，比喻贴切，逻辑链条清晰，使抽象命题具象化。",
      noteEn: "Uses biological mutation as an analogy for misunderstanding, turning fatalism into a source of diversity; the metaphor is apt and the logic clear, making an abstract claim concrete.",
    },
    {
      zh: "我们后面有好多变异的解法，每一个解法搞不好都比原始的版本更精彩。",
      en: "We have many mutated interpretations later, and each one might be more brilliant than the original version.",
      noteZh: "以“变异”指代后人的多元解读，用“搞不好”的口语化表达留下余地，既肯定误解的创造性价值，又避免绝对化，修辞上举重若轻。",
      noteEn: "Uses 'mutation' for later interpretations, with the colloquial 'might' leaving room for possibility; it affirms the creative value of misunderstanding without absolutism, a light rhetorical touch.",
    },
  ],
  "2023-huang-money-everything": [
    {
      zh: "财富自由就是心灵自由，就是我不用出卖我自己，懂我意思吧？但我必须，由于财富不自由，我必须要为一个我讨厌的人打工的时候，我的心灵就不自由。",
      en: "Financial freedom is spiritual freedom: it means I don't have to sell myself, you know what I mean? But I must—because of financial unfreedom, when I have to work for someone I hate, my spirit is not free.",
      noteZh: "用“不用出卖自己”把抽象的财富自由落到具体处境，再以“为讨厌的人打工”作反证，正反一夹，概念被重新定义，收束有力。",
      noteEn: "It grounds the abstract idea of financial freedom in \"not having to sell myself,\" then reverses it with \"working for someone I hate,\" redefining the concept through contrast.",
    },
    {
      zh: "一个人心中没有挂碍，断绝一切欲念是一种方法，满足一切欲念也是一种方法。后者买得到，前者呢？有钱人不需要，懂吗？",
      en: "A person having no worries and cutting off all desires is one method; satisfying all desires is another method. The latter can be bought. The former? Rich people don't need it, you know?",
      noteZh: "先并列两条路径，再用“后者买得到，前者呢？”的反问制造转折，最后一句“有钱人不需要”反将一军，把对方的精神优势直接消解。",
      noteEn: "It sets two paths side by side, then pivots with the rhetorical question \"the former?\", and the closing \"rich people don't need it\" turns the opponent's spiritual high ground against itself.",
    },
    {
      zh: "那一箪食一瓢饮哪来的？天上掉下来的？要有钱在背后撑着。",
      en: "Where does that single dish and gourd come from? Fall from the sky? There must be money supporting it behind the scenes.",
      noteZh: "连用两个反问逼出答案，再把“安贫乐道”的典故翻转为“背后要有钱撑着”，以短句收尾，四两拨千斤地拆掉清贫的道德光环。",
      noteEn: "Two quick rhetorical questions force the answer, then the classic image of noble poverty is flipped into \"money supporting it behind the scenes\"—a short closing line that dismantles poverty's moral halo.",
    },
  ],
  "2023-huang-obsession": [
    {
      zh: "世间万象都不足以让你苦，生老病死都不足以让你苦，只有你自己才能折磨你自己。",
      en: "Nothing in the world is enough to make you suffer—not birth, aging, sickness, or death. Only you can torment yourself.",
      noteZh: "先用“不足以”两次排比把外因逐一排除，再用“只有你自己”陡然收束，把苦的归因从外部世界扭回自身，一句话完成论证转向，也为全篇定下基调。",
      noteEn: "Two parallel negations sweep away external causes one by one, then 'only you' snaps the argument inward. The pivot from outside world to self is what gives the line its force and sets the theme for the whole talk.",
    },
    {
      zh: "给你发财药，你还要爱情药；给你爱情药，你还要权利药；给你权利药，让你就像这个印度王子一样拥有一切，他他妈的还是苦嘛。",
      en: "Give you the elixir of wealth, you'll want the elixir of love; give you the elixir of love, you'll want the elixir of power; give you the elixir of power, letting you possess everything like this Indian prince—he'd still be miserable as hell.",
      noteZh: "顶针式排比层层递进，欲望每被满足一次就立刻生出下一个，节奏越来越快，最后用一句粗口式的“还是苦嘛”急刹，把“满足贪欲不能解苦”的论点砸实。",
      noteEn: "Anadiplosis chains each desire to the next, accelerating as every wish is granted only to spawn another, then slams to a halt with the blunt 'still miserable as hell'—driving home that satisfying greed cannot end suffering.",
    },
    {
      zh: "刀只是傀儡拿在人手上，所以你不会恨啊，你恨人。可是来众生啊，我们都是傀儡，都是一连串因果链下的傀儡。",
      en: "The knife is just a puppet in someone's hand, so you don't hate it—you hate the person. But come, sentient beings, we are all puppets, puppets under a chain of causality.",
      noteZh: "以“刀是傀儡”这一日常直觉作类比支点，再顺势把“傀儡”一词移到众生身上，类比与结论共用同一意象，使“万物无自性”的抽象佛理变得可感可信。",
      noteEn: "The everyday intuition that a knife is a puppet becomes the fulcrum; the same image is then shifted onto sentient beings. Sharing one metaphor between analogy and conclusion makes the abstract doctrine of selflessness tangible and persuasive.",
    },
  ],
  "2023-huang-poor-family": [
    {
      zh: "我们中国人的家庭关系最里巴的一点，就叫做当面拒绝沟通，背后默默奉献，然后把这种一方被瞒在鼓里的情况当作感动。",
      en: "The most tangled aspect of Chinese family relationships is refusing to communicate face-to-face while silently sacrificing behind the scenes, and then treating the situation where one party is kept in the dark as moving.",
      noteZh: "用“当面拒绝沟通，背后默默奉献”对举，精准概括中国家庭沟通的悖论；再将“被瞒在鼓里”与“感动”并置，形成反讽，直指情感错位。",
      noteEn: "The parallel structure 'refusing to communicate face-to-face while silently sacrificing behind the scenes' precisely captures the paradox of Chinese family communication; juxtaposing 'kept in the dark' with 'moving' creates irony that exposes emotional displacement.",
    },
    {
      zh: "这句抱怨最大的问题是，它无意间让孩子在亲情里面充满了亏欠感。而一个有亏欠的孩子，不然就是对家庭越来越抗拒、越来越逃避，不然呢，就是努力去证明自己。",
      en: "The biggest problem with this complaint is that it inadvertently fills children with a sense of indebtedness in family bonds. A child with such indebtedness will either become increasingly resistant and avoidant toward the family, or strive to prove themselves.",
      noteZh: "先点明“亏欠感”这一核心伤害，再用“不然……不然……”的排比展开两种极端后果，逻辑清晰，层层递进，揭示抱怨的隐性代价。",
      noteEn: "It first identifies the core harm of 'indebtedness,' then uses the parallel 'either... or...' to unfold two extreme consequences, logically progressive and revealing the hidden cost of complaints.",
    },
    {
      zh: "我觉得正常的人应当是有欲望但是没有亏欠感，我不知道为什么，我从来不敢有欲望，还充满了亏欠感。",
      en: "I think normal people should have desires without a sense of indebtedness. I don't know why, but I never dared to have desires, and I'm full of a sense of indebtedness.",
      noteZh: "以“正常的人”与“我”对比，用“有欲望但没有亏欠感”的理想状态反衬自身“不敢有欲望还充满亏欠感”的扭曲，自嘲中透出深切悲哀，情感落点极强。",
      noteEn: "Contrasting 'normal people' with 'I,' it uses the ideal of 'having desires without indebtedness' to highlight the speaker's twisted state of 'never daring to have desires and full of indebtedness,' conveying deep sorrow through self-mockery with strong emotional impact.",
    },
  ],
  "2023-huang-rescue": [
    {
      zh: "那幅画不会呼号，那幅画不会求救，那幅画不会移动，那幅画没有办法喊help。",
      en: "The painting cannot cry out, the painting cannot ask for help, the painting cannot move, the painting cannot shout 'help.'",
      noteZh: "四重排比层层递进，把“画”从被保护的客体转成最沉默的弱者；末句突然插入英文“help”，在庄重节奏里制造一丝荒诞，反而强化了画的无助。",
      noteEn: "A fourfold parallel structure builds momentum, recasting the painting from protected object to the most silent of the weak. The sudden English 'help' breaks the solemn rhythm with a touch of absurdity, sharpening the painting's helplessness.",
    },
    {
      zh: "不是这些小孩冷血，是因为他太年轻了，他不太可能去理解他对这个世界的认识很有限，他没有办法理解到就是那一段背影里面所提到的伤感。",
      en: "It's not that these children are cold-blooded, but that they are too young; it's unlikely they can understand—their understanding of the world is very limited. They cannot comprehend the sadness mentioned in that passage of 'Back View.'",
      noteZh: "用《背影》课堂哄笑的真实场景作类比，把“冷血”重新定义为“认知未及”，为后面“听不到遥远的哭声”这一核心命题铺好了经验台阶。",
      noteEn: "Using the real classroom laughter at 'Back View' as an analogy, it redefines 'cold-blooded' as 'cognition not yet reached,' laying an experiential step for the core claim about not hearing distant cries.",
    },
    {
      zh: "在那一刻你期待你只能听得懂猫叫，看不懂八大山人就去救猫；在那一刻你期待我是看得懂这幅画的价值，我是知道它并不是只是叫我们珍惜生命而已，我看懂这一切我就会去救它。",
      en: "At that moment, if you expect that you can only understand a cat's cry and cannot understand Badashanren, then you save the cat. At that moment, if you expect that I can understand the value of this painting, that I know it's not just about cherishing life—if I understand all this, I will save it.",
      noteZh: "两个“在那一刻”构成对照排比，把救猫还是救画的选择从道德题改写成自我期待题，收束全篇论证，也把价值判断的责任交回听众。",
      noteEn: "Two 'at that moment' clauses form a contrastive parallel, reframing the choice from a moral question into a question of self-expectation. It closes the argument and hands the burden of judgment back to the audience.",
    },
  ],
  "2023-huang-terminal": [
    {
      zh: "人性在最后那个时刻就是那么脆弱，就是那么摇摆的。",
      en: "Human nature at that final moment is just that fragile, just that wavering.",
      noteZh: "用两个“就是那么”叠出排比，把“脆弱”和“摇摆”并置，不辩解、不美化，直接承认人性的动摇。短句收束前文“含着眼泪说再试试”的叙事，情感落点极重，也为后文“鼓励只是推一步”埋下伏笔。",
      noteEn: "The repeated 'just that' builds a parallel rhythm, placing 'fragile' beside 'wavering' without excuse or idealization—a blunt admission of human instability. The short sentence caps the earlier image of patients in tears asking to try again, landing an emotional blow and setting up the later claim that encouragement only pushes one step.",
    },
    {
      zh: "我去的地方不需要勇气，你们才需要勇气。",
      en: "The place I'm going doesn't need courage; you are the ones who need courage.",
      noteZh: "一句反转，把“勇气”从临终者身上夺回，掷还给送别的人。前半句否定、后半句肯定，结构对称而锋利，既拆穿了“你要有勇气”这类鼓励的错位，也把全场的道德重量悄悄换了方向。",
      noteEn: "A single reversal wrests 'courage' away from the dying and throws it back to those left behind. Negation then affirmation in symmetrical, cutting form—it exposes the mismatch in 'you must have courage' and quietly shifts the moral weight of the whole speech.",
    },
    {
      zh: "人生不是在刚硬有无之间做选择，是在不同的刚硬当中做选择。",
      en: "Life is not a choice between having rigidity and not having it; it's a choice among different rigidities.",
      noteZh: "用“不是……是……”的对照句式，把对方“可以没有刚硬”的前提整个抽掉，逼听众承认人人皆有立场。前半句设靶、后半句立论，一句话完成归谬与重建，是全场论证的支点。",
      noteEn: "The 'not... but...' construction removes the opponent's premise that one can be free of rigidity, forcing listeners to admit everyone has a stance. It sets up a target then rebuilds in one breath—demolition and reconstruction at once, the pivot of the entire argument.",
    },
  ],
  "2023-huang-truth-world": [
    {
      zh: "你可以在充满罪恶的世间中活，可是你没有办法在失去希望的世间中哪怕多活一天。希望是什么？希望是世界上最大的谎言。",
      en: "You can live in a world full of sin, but you cannot live even one more day in a world devoid of hope. What is hope? Hope is the greatest lie in the world.",
      noteZh: "以对比句式将“罪恶”与“失去希望”并置，突出希望之于生存的绝对必要；随后用设问自答，将希望定义为“最大的谎言”，完成从常识到反常识的转折，为全场立论奠基。",
      noteEn: "The contrast between a sinful world and a hopeless one underscores hope as essential to survival; the rhetorical question then defines hope as 'the greatest lie,' flipping common sense and anchoring the case.",
    },
    {
      zh: "人要达成欲望、发泄仇恨、消弥嫉妒，不能巧取那就豪夺。",
      en: "To fulfill desires, vent hatred, or dissolve jealousy, if you can't use trickery, you'll resort to force.",
      noteZh: "用“巧取”与“豪夺”的对比，简洁有力地论证谎言只是犯罪手段而非动机；排比列举欲望、仇恨、嫉妒，揭示人性根源，使反驳对方“无谎言则无犯罪”的观点更具说服力。",
      noteEn: "The contrast between 'trickery' and 'force' concisely argues that lies are a means, not a motive, for crime; the parallel listing of desire, hatred, and jealousy exposes root causes, effectively rebutting the claim that no lies means no crime.",
    },
    {
      zh: "这世界上罪恶从来不会消失，你我都要习惯与罪恶共处。可是就算它是个罪恶的世界，它好歹得是个漂亮的世界。",
      en: "Sin in this world will never disappear; you and I must learn to coexist with sin. But even if it's a sinful world, at least it should be a beautiful world.",
      noteZh: "先以退为进承认罪恶无法消除，再用“可是”转折，用“好歹得是个漂亮的世界”这一口语化表达，将论点从犯罪拉回“美”的价值，情感落点鲜明，引发共鸣。",
      noteEn: "Conceding that sin is ineradicable, the speaker pivots with 'but' and the colloquial 'at least it should be a beautiful world,' shifting from crime to the value of beauty with an emotionally resonant close.",
    },
  ],
  "2023-huang-ubiquitous": [
    {
      zh: "问题是一个人期待跟现实之间的落差。",
      en: "A problem is the gap between a person's expectations and reality.",
      noteZh: "这句把日常口语里的“问题”重新定义，用“期待与现实之间的落差”替换“出毛病”的常识理解，一句话完成概念翻转，为后文“问题可以被创造”埋下论证支点。定义短促有力，是全篇的逻辑地基。",
      noteEn: "This line redefines the everyday word \"problem,\" replacing \"something going wrong\" with \"the gap between expectation and reality.\" One sentence flips the common-sense concept and plants the premise for the later claim that problems can be created. Brief, forceful, and the logical foundation of the whole talk.",
    },
    {
      zh: "所谓问题不是一个客观存在的事物，它是一个可以被人创造的。",
      en: "A so-called problem is not an objectively existing thing; it can be created by people.",
      noteZh: "承接前面的衣服与男朋友之喻，这里把结论推到最锋利处：问题不是被发现，而是被制造。判断句干脆利落，带有颠覆常识的冲击力，也顺势引出“问题学生”其实是老师说“我我我”的精彩反讽。",
      noteEn: "Following the clothes and boyfriend examples, this pushes the conclusion to its sharpest point: problems are not discovered but manufactured. The declarative sentence is crisp and counterintuitive, and it sets up the fine irony that a \"problem student\" really means the teacher saying \"I, I, I.\"",
    },
    {
      zh: "它可以帮助你想得更清楚。而事实上大多数的时候，遇到人生的困难，只要想得够清楚，那其实就够了。",
      en: "It can help you think more clearly. And in fact, most of the time, when encountering life's difficulties, as long as you think clearly enough, that's actually enough.",
      noteZh: "这是全篇的情感落点。前面承认“人生太多问题本质上没有答案”，此处不承诺答案，只承诺“想清楚”，用退一步的谦逊反而增强了说服力，把辩论的价值从胜负拉回到思维本身。",
      noteEn: "This is the emotional landing point of the talk. Having admitted that many of life's problems have no answers, the speaker promises not answers but clarity. The modest step back actually strengthens the persuasion, pulling debate's value away from winning and back to thinking itself.",
    },
  ],
  "2023-huang-young": [
    {
      zh: "没有一个女生会说我爱上这个男的是为他的钱，我都是爱上他个性大方。为什么个性大方？我爱上的是这个男的见多识广。",
      en: "No girl would say she loves a man for his money; she loves his generosity. Why generosity? She loves that he is well-informed.",
      noteZh: "用“女生择偶”这一日常场景做归谬：先立一个否认金钱的动机，再层层追问“大方”“见多识广”从何而来，让听众自己走到“背后还是钱”的结论。反问短促，节奏像连珠，把抽象命题落成可感的画面。",
      noteEn: "It reduces the abstract claim to a familiar dating scene: first a motive that denies money, then repeated 'why' questions that trace generosity and worldliness back to money. The short rhetorical questions create a rapid chain, letting the audience reach the conclusion themselves.",
    },
    {
      zh: "你以为的无瑕之物，其背后恰恰是由物质堆砌出来的。",
      en: "The flawless things you imagine are precisely built on materiality.",
      noteZh: "“无瑕”与“堆砌”形成尖锐反差：前者是精神化的纯洁想象，后者是粗粝的物质动作。一句判断句收束前文所有举例，把“钱在背后”的论点压缩成格言式落点，便于记忆与转述。",
      noteEn: "The sharp contrast between 'flawless' and 'built up' sets a pure spiritual image against a coarse material act. This single judgment sentence gathers all the preceding examples and compresses the argument into an aphorism that is easy to remember and repeat.",
    },
    {
      zh: "反之生活拮据会使人的心胸变得狭隘，因为自己的生活已然一地鸡毛，拿了多余的宽厚去反哺世界。",
      en: "Conversely, a tight life makes people narrow-minded, because their own life is already a mess, and they have no extra generosity to give back to the world.",
      noteZh: "用“一地鸡毛”这一口语化比喻写尽窘迫，再以“反哺世界”拔高，形成从琐碎到宏大的落差。正反对比让“物质基础决定宽厚”不只是断言，而有了可想象的生活质感。",
      noteEn: "The colloquial image of a life 'already a mess' captures hardship, while 'give back to the world' lifts the scale, creating a fall from the petty to the grand. The contrast makes 'material basis shapes generosity' more than an assertion—it acquires an imaginable texture of life.",
    },
  ],
  "2023-human-descent": [
    {
      zh: "我以为你们最终甚至要给我呈现的不仅是人性当中善与恶力量的合理化，而是下坠了又怎么了，这个价值底色你往下一路推下去。",
      en: "I thought you would ultimately present not just the rationalization of the forces of good and evil in human nature, but also 'so what if there's a downward pull?'—pushing this value foundation all the way down.",
      noteZh: "用“不仅是……而是……”的递进结构把期待值抬高，再用“下坠了又怎么了”的口语反问把抽象价值底色一下拉得锋利，既点出反方立论不够彻底，又示范了什么叫把立场推到底。",
      noteEn: "The 'not just... but also' escalation raises expectations, and the colloquial retort 'so what if there's a downward pull?' sharpens an abstract value foundation into a blade—showing both that the negative side didn't push far enough and what pushing a stance to the end looks like.",
    },
    {
      zh: "其实高手过招胜负在什么呢？第一个细节诠释，第二个就是整体的策略。",
      en: "What determines victory when experts compete? First, detailed interpretation; second, overall strategy.",
      noteZh: "自问自答加序数排比，把整场点评的评判框架压缩成一句可复述的口诀。它既是修辞上的节奏控制，也是论证上的提纲挈领，后面所有例子都挂在这两根柱子上。",
      noteEn: "A self-posed question answered with ordinal parallelism compresses the whole judging framework into a memorable formula. It controls rhythm rhetorically and structures the argument, with every later example hanging on these two pillars.",
    },
    {
      zh: "因为在音乐和政治高度关联的时刻，个人思欲完全不能流露，我们用了几十年才明白了这个道理。人性当中有一部分欲望不代表人性的下坠，其实你是可以把它完全收回来作结的。",
      en: "Because at a time when music and politics were highly linked, personal desires could not be expressed at all, and it took us decades to understand this truth. Some desires in human nature do not represent a downward pull; you can actually pull it back completely to conclude.",
      noteZh: "先以历史代价“用了几十年”制造情感重量，再落到“不代表下坠”的判断上，把对方“欲望即堕落”的前提直接拆掉。这是全篇少见的正面价值落点，收束有力。",
      noteEn: "The historical cost—'it took us decades'—first adds emotional weight, then lands on the judgment 'do not represent a downward pull,' dismantling the opponent's premise that desire equals degradation. A rare positive value claim that closes with force.",
    },
  ],
  "2023-independent-woman": [
    {
      zh: "是不是因为流量的焦点会失焦？是不是因为营销号会引导大家去关注一些不该关注的话题，我们两个人就应该放弃这套话语叙事，从此不再出现在辩论场上？",
      en: "Does it mean that because traffic loses focus, because content farms steer people toward the wrong subjects, the two of us should abandon this way of speaking and never appear on a debate stage again?",
      noteZh: "连用两个“是不是”构成反问排比，把对方“热搜即民意”的隐含前提推到荒谬处：若流量能定义价值，辩论者就该退场。归谬收束，气势逼人。",
      noteEn: "Two parallel rhetorical questions push the opponent's premise—that trending topics equal legitimacy—to its absurd end: if traffic defines value, debaters should simply exit. The reductio lands with force.",
    },
    {
      zh: "是，在一个平等的美好的世界上，谁不愿意说人人平等？谁不愿意说人人独立？谁不愿意说人人的命都是命？为什么要说「黑人的命也是命」？还未独立，强调这件事，才能真正对症下药，解决不平等的问题。",
      en: "Yes — in a beautiful, equal world, who would not want to say everyone is equal? Who would not want to say everyone is independent? Who would not want to say every life matters? Why then say “Black lives matter”? When a group is not yet independent, naming that fact is precisely how you diagnose the illness and treat it.",
      noteZh: "先以三重“谁不愿意”让步，承认普世口号的理想性，再借“黑人的命也是命”反问翻转：强调特定群体恰恰因为尚未平等。先扬后抑，用类比完成论证。",
      noteEn: "Three concessive “who would not” lines grant the ideal of universal slogans, then the Black Lives Matter analogy flips it: naming a specific group is needed precisely because equality is not yet real. Concession followed by reversal.",
    },
    {
      zh: "不是一个人的某一个行为决定了她是不是一个更平等的人，而是每个人都带着这种平等的、我是一个主体的观念，去做人生的选择，我们就能够推动女性整体走向新的独立。",
      en: "It is not one person’s single act that decides whether she is a more equal person. It is when each person makes her life choices carrying the conviction that she is equal, that she is a subject, that we can move women as a whole toward a new independence.",
      noteZh: "用“不是……而是……”的对照句把个体行为与结构观念分层，将“独立”从考核个人的标尺转为集体推进的信念，正面回应“枷锁”指控，是全篇立论的落点。",
      noteEn: "The “not… but…” contrast separates individual acts from structural conviction, recasting independence from a yardstick for judging women into a shared belief that moves them collectively—the speech's constructive answer to the “cage” charge.",
    },
  ],
  "2023-love-brain": [
    {
      zh: "所有的恋爱，开始的契机不都是恋爱脑在脑中开始生长的瞬间吗？如果没有恋爱脑的感性冲动，哪来的恋爱的发生？",
      en: "Doesn't every love begin with the moment when 'love brain' starts growing in the mind? Without the emotional impulse of 'love brain,' how could love ever happen?",
      noteZh: "连用两个反问，把对方“恋爱不等于恋爱脑”的切割反推回去：先承认区分，再指出发生学上二者不可分。反问比陈述更有逼迫感，逼听众自己补出答案。",
      noteEn: "Two rhetorical questions in a row turn the opponent's distinction back on itself: grant the separation, then show that genetically the two cannot be split. The questions force the audience to supply the answer themselves, which is more pressing than assertion.",
    },
    {
      zh: "因为爱本身除了幸福，爱的本质还是伤害。他者对我的存在一直都是一个伤害。但没有伤害，就没有真实的主体间关系，就没有真实的交往。",
      en: "Because love itself, beyond happiness, its essence is still harm. The other's existence is always a harm to me. But without harm, there is no real intersubjective relationship, no real interaction.",
      noteZh: "用“伤害—主体间关系”的悖论结构翻转“甜甜的恋爱”这一流行期待，再以“没有……就没有……”的排比递进，把痛苦论证成真实交往的必要条件，情感与逻辑同时落地。",
      noteEn: "The paradox of harm and intersubjectivity overturns the popular ideal of 'sweet romance,' and the parallel 'without... there is no...' escalates pain into a necessary condition for genuine interaction, landing emotionally and logically at once.",
    },
    {
      zh: "我觉得我的人生不能没有辩论，但是我觉得活成人生只有辩论也是挺悲哀的，也是挺悲哀的。",
      en: "I think my life cannot be without debate, but I think living a life with only debate is quite sad, quite sad.",
      noteZh: "“不能没有”与“只有”构成精巧的对举，把正方“反对单一价值覆盖其他价值”的立场落到自身经验上。末句重复“挺悲哀的”，是口语的顿挫，也是情感落点。",
      noteEn: "The pairing of 'cannot be without' and 'only' neatly translates the government's case against one value swallowing others into personal experience. The repeated 'quite sad' is a spoken pause and an emotional landing point.",
    },
  ],
  "2023-pang-busy-inquiry": [
    {
      zh: "即使老师和家长可能让我选择热门的选择、赚钱多的选择、光宗耀祖的，但是我学会选择一个能令我自己享受的，这是不是学习享受忙的一种方式？",
      en: "Even if teachers and parents might want me to choose a popular one, a lucrative one, one that brings honor to the family, I learn to choose one that I myself can enjoy. Isn't this a way of learning to enjoy being busy?",
      noteZh: "用“热门／赚钱多／光宗耀祖”三连排比堆出外部压力，再以“能令我自己享受”一转，把“享受忙”落到具体选择上，反问收尾逼对方表态。",
      noteEn: "A three-part parallel of external pressures—popular, lucrative, family-honoring—sets up the turn to \"one that I myself can enjoy,\" grounding \"enjoying busyness\" in a concrete choice and closing with a question that forces a stance.",
    },
    {
      zh: "无论是在我忙着工作，还是我忙着做蛋糕的时候，我可以达到一种专注心流的状态。",
      en: "Whether I am busy with work or busy making a cake, I can achieve a state of focused flow.",
      noteZh: "“忙着工作／忙着做蛋糕”的对举把高雅与日常并置，消解“忙”的苦感；引入“心流”概念，把享受从情绪转为可操作的心理状态，论证更扎实。",
      noteEn: "Pairing \"busy with work\" and \"busy making a cake\" levels the lofty with the everyday, dissolving the drudgery of busyness; \"flow\" turns enjoyment from a feeling into an operational mental state, strengthening the argument.",
    },
    {
      zh: "所以我们这个社会应该学习如何限制资本家，不能让资本家无限制地压榨他的雇员、他的年轻人，所以让我们的工作可以享受，不必吃屎，而是让我们把屎升级成巧克力。",
      en: "So our society should learn how to restrict capitalists, not allow them to unlimitedly exploit their employees and young people, so that our work can be enjoyed—not having to eat shit, but upgrading shit into chocolate.",
      noteZh: "粗俗比喻“把屎升级成巧克力”制造强烈反差与记忆点，前面“限制资本家”的规范主张因此不显说教；情绪落点与论证主张同时到位。",
      noteEn: "The crude metaphor \"upgrading shit into chocolate\" creates sharp contrast and a memorable image, so the normative call to \"restrict capitalists\" avoids sounding preachy; emotional punch and argument land together.",
    },
  ],
  "2023-pang-cabinet": [
    {
      zh: "他选择和大多数人一样是怎么样？把自己的取向藏起来，永远不能向别人展示真我，甚至在中国这样的社会，他大概率要选择形婚，骗自己、伤害别人一辈子。他省力了吗？",
      en: "What does choosing the same as the majority mean? Hiding one's orientation, never being able to show one's true self to others, and even in a society like China, most likely choosing a sham marriage, deceiving oneself and hurting others for a lifetime. Is that easier?",
      noteZh: "先用设问把“和多数人一样”拆成藏取向、形婚、骗人骗己的具体代价，最后以“他省力了吗”短促反问收束，把对方“省力”的前提反转为更沉重的消耗，逻辑与情绪同时落地。",
      noteEn: "A rhetorical question first unpacks 'same as the majority' into concrete costs—hiding, sham marriage, deceiving self and others—then closes with the terse 'Is that easier?' The reversal turns the opponent's premise of ease into a heavier drain, landing logic and emotion together.",
    },
    {
      zh: "我们这里说的只是让他不要去违背自己的心，去形婚去一辈子骗自己家人、骗自己，而不是说他一定要站起来对大众说我是LGBT、我厉害、我和大家与众不同。",
      en: "What we are saying here is simply that he should not go against his heart, enter a sham marriage, and deceive his family and himself for a lifetime—not that he must stand up and tell the public, 'I am LGBTQ, I am awesome, I am different from everyone.'",
      noteZh: "用“只是……而不是……”的对照句式划清立场边界，先排除对方强加的“标新立异”稻草人，再回到“不违背内心”的最小诉求，排比短语层层递进，防守中带反击。",
      noteEn: "The 'simply…not that…' contrast draws a clear boundary: it first rules out the straw man of 'being different for its own sake,' then returns to the minimal demand of not betraying one's heart. The parallel phrases build in layers, making defense double as counterattack.",
    },
    {
      zh: "人不是因为自己特别不平凡才有资格去选自己的路，而是因为我做了选择我才活成了我自己。",
      en: "A person does not have the right to choose their own path because they are extraordinary; rather, because I made a choice, I have lived as myself.",
      noteZh: "以“不是因为……而是因为……”的因果倒置完成价值翻转：选择权不来自“不平凡”的资格，而来自选择本身塑造自我。短句收尾干净，把整场辩论从“省力与否”抬到“成为谁”的层面。",
      noteEn: "The inverted causality—'not because…but because…'—flips the value: the right to choose comes not from being extraordinary but from choice itself shaping the self. The short closing clause lifts the debate from 'is it easier' to 'who do I become.'",
    },
  ],
  "2023-pang-destroy-inquiry": [
    {
      zh: "条约没有强制力，管不住疯子，管不住谎话。",
      en: "Treaties have no binding force; they can't control madmen, they can't control lies.",
      noteZh: "用“管不住疯子，管不住谎话”两个短句排比，把抽象的国际条约失效问题落到具体、可感的形象上，节奏干脆，反问前的铺垫因此有了情绪重量。",
      noteEn: "The parallel short clauses 'can't control madmen, can't control lies' turn the abstract failure of international treaties into concrete, vivid images; the crisp rhythm gives emotional weight to the question that follows.",
    },
    {
      zh: "科学家有可能出错，科学家有可能出错，不一定。为什么呢，因为科学家有可能出错。",
      en: "Scientists might be wrong, scientists might be wrong, not necessarily. Why? Because scientists might be wrong.",
      noteZh: "三次重复同一句并插入自问自答，形成回环式排比，把“科学结论未必确定”这一论点用近乎执拗的重复砸实，语气上的固执本身就是一种修辞力量。",
      noteEn: "The same sentence is repeated three times with a self-posed question inserted, forming a circular parallelism that hammers home the claim that scientific conclusions are not certain; the stubborn tone itself becomes rhetorical force.",
    },
    {
      zh: "很多事情没有办法被证伪，比如说黑天鹅。",
      en: "Many things cannot be falsified, such as the black swan.",
      noteZh: "以“黑天鹅”这一广为人知的隐喻收束，把“不可证伪”的抽象逻辑瞬间具象化，既简洁又留有余味，是整段质询中少见的轻巧落点。",
      noteEn: "Closing with the widely known 'black swan' metaphor instantly concretizes the abstract logic of unfalsifiability; concise yet resonant, it is a rare light touch in this cross-examination.",
    },
  ],
  "2023-pang-free-will-inquiry": [
    {
      zh: "我们还是得判断一下这个意志的属性，或者这个东西的属性，才能给它扣这个概念的名字，比如说叫自由或者不自由。",
      en: "We still have to judge the attributes of this will, or of this thing, before we can attach that concept name—for example, whether it is free or not free.",
      noteZh: "用“扣名字”这一口语化比喻，把命名问题还原为属性判断问题，暗设前提：概念不能凭空贴标签。反问句收尾，逼对方先交代属性标准，为后文“电脑有没有自由意志”的类比埋下伏笔。",
      noteEn: "The colloquial metaphor of 'attaching a name' reduces naming to a question of attributes, quietly assuming concepts cannot be labels pasted on at will. The closing question forces the opponent to state a criterion, setting up the later computer analogy.",
    },
    {
      zh: "那比如说人脑今天像电脑一样，在您方看来电脑叫做有自由意志吗？",
      en: "For example, the human brain today is like a computer—in your view, does a computer have free will?",
      noteZh: "这是全篇最锋利的类比：先把人脑与电脑并置，再用一个只需回答“有或没有”的封闭问句逼对方表态。对方一旦否认电脑有自由意志，就必须指出人脑与电脑的科学差异，而这正是质询者预设的举证责任。",
      noteEn: "The sharpest analogy in the exchange: the brain is placed alongside a computer, then a closed yes-or-no question forces a stance. Denying free will to computers obliges the opponent to name a scientific difference—exactly the burden the questioner has set up.",
    },
    {
      zh: "如果今天您不从科学上论证人脑跟电脑不一样，你就不能给人脑起一个名字叫做自由意志。",
      en: "If today you do not scientifically prove that the human brain is different from a computer, then you cannot give the human brain the name 'free will.'",
      noteZh: "以“如果不……就不能……”的条件句收束整轮质询，把前文的属性论、命名论和电脑类比拧成一条举证链。它不直接否定自由意志，而是把论证失败的代价明确归给对方，落点干净有力。",
      noteEn: "A conditional closes the whole inquiry, braiding the attribute argument, the naming argument, and the computer analogy into one chain of burden. It does not deny free will outright; it assigns the cost of failed proof to the opponent, ending on a clean, forceful point.",
    },
  ],
  "2023-pang-inquiry": [
    {
      zh: "我们以后只能只去表达那些数学能表达的东西，您方是放弃了其他的表达，您方是认命了，是不是？",
      en: "In the future, we can only express things that mathematics can express. You have given up other expressions, you have accepted your fate, haven't you?",
      noteZh: "用“只能只去”的递进和连续反问，把对方立场逼到“放弃表达、认命”的墙角。反问收尾不给退路，把抽象论证转成价值抉择，压迫感强。",
      noteEn: "The stacked 'only' and the chain of rhetorical questions corner the opponent into 'giving up expression, accepting fate.' The closing question leaves no exit, turning abstract argument into a value choice with real pressure.",
    },
    {
      zh: "是不是因为现状下我们很多年轻人不知道自己享受什么，不知道自己喜欢什么，不敢去换一个自己享受的工作，所以我们才认为这个是非常重要的、我们人应该学习的东西？",
      en: "Isn't it because many young people today don't know what they enjoy, don't know what they like, and dare not change to a job they enjoy, that we believe this is very important and something we should learn?",
      noteZh: "三个“不知道/不敢”排比铺出现实困境，再用“是不是因为……所以”的反问把结论反推回听众自身。修辞上由描述转向归因，让主张显得是被现实逼出来的。",
      noteEn: "Three parallel clauses of not knowing and not daring lay out the real predicament, then a 'isn't it because... that' question pushes the conclusion back onto the audience. The rhetoric moves from description to causation, making the claim seem forced by reality.",
    },
    {
      zh: "这些东西你凭主观意愿是割舍不掉的。你必须在这些东西达到了之后，你才能享受那些无所求的时光。",
      en: "These things cannot be discarded by willpower alone. You must achieve these things before you can enjoy times of seeking nothing.",
      noteZh: "用“必须……才能”的条件句锁死因果，把“享受闲暇”从主观心态改写成有前提的达成。短句斩钉截铁，借马斯洛层级为论证垫底，逻辑落点清晰。",
      noteEn: "The 'must... before' construction locks the causality, rewriting 'enjoying leisure' from a subjective attitude into a conditional achievement. The clipped sentences are decisive, backed by Maslow's hierarchy, with a clear logical landing.",
    },
  ],
  "2023-pang-lgbt-1": [
    {
      zh: "选择多数人的人生很辛苦，可是少数人选择了少数人的路，你从来不交代。",
      en: "Choosing the majority's life is hard, but when a minority chooses a minority path, you never address that.",
      noteZh: "用“多数人/少数人”的对照构成排比式转折，前半句先让一步承认辛苦，后半句立刻指出对方论证的盲区，一句话把辩论焦点从“辛苦与否”扭到“为谁计算辛苦”。",
      noteEn: "The parallel contrast between majority and minority first concedes the hardship, then immediately exposes the opponent's blind spot, shifting the debate from whether hardship exists to whose hardship gets counted.",
    },
    {
      zh: "恰恰是不是大多数人认为跟着大多数人就可以了，我们才缺少这方面的教育。",
      en: "Isn't it precisely because most people think following the majority is enough that we lack this education?",
      noteZh: "以反问句把因果倒置：不是教育缺失导致盲从，而是盲从本身造成了教育缺失。反问语气既逼对方回应，又暗含“你们正是问题的一部分”的锋芒。",
      noteEn: "The rhetorical question inverts cause and effect: conformity itself produces the educational gap. It forces a response while implying the opponent is part of the problem.",
    },
    {
      zh: "他从来在用世俗意义上的正反馈，也就是成就，来评价一个人省力与否。这恰恰是对方自己都被儒家思想打上了一个思想钢印。",
      en: "He always uses worldly positive feedback, that is, achievement, to evaluate whether someone's life is effort-saving. This is precisely the other side being stamped with an ideological brand by Confucianism.",
      noteZh: "先归纳对方标准为“世俗正反馈”，再用“思想钢印”这一比喻反手扣帽，把对方的评价体系本身变成被审判对象，完成从防守到反击的转折。",
      noteEn: "It first reduces the opponent's standard to 'worldly positive feedback,' then turns 'ideological brand' against them, putting their entire evaluative framework on trial and converting defense into counterattack.",
    },
  ],
  "2023-pang-lgbt-2": [
    {
      zh: "她在自己跳楼的遗书上写着：想想也没什么，其实你们爱的不是我，而是冲进班级前十的我，是考得满分的我。",
      en: "In her suicide note, she wrote: 'On second thought, it's nothing. Actually, you don't love me; you love the me who rushes into the top ten of the class, the me who scores full marks.",
      noteZh: "用遗书原话作证词，把抽象的“优绩主义”落到一个14岁女孩的自我否定上。“不是……而是……”的对比句式，让“爱”被分数替换的残酷一目了然，情感冲击极强。",
      noteEn: "The suicide note serves as testimony, grounding abstract meritocracy in a 14-year-old's self-negation. The 'not... but...' contrast makes the substitution of love by scores brutally clear, landing a powerful emotional blow.",
    },
    {
      zh: "我们这个社会有一种非常浓重的对于大多数人的厌弃跟歧视。比如说大多数人喜欢看的漫画叫什么？民工漫，对吧？大多数人喜欢听的音乐呢？QQ音乐三巨头。",
      en: "Our society has a very strong disdain and discrimination against the majority. For example, what are the comics most people like called? 'mainstream manga,' right? What about the music most people like? 'The Big Three of QQ Music.'",
      noteZh: "先下判断，再用两个连续反问举出日常标签，把“厌弃多数”从抽象指控变成听众熟悉的经验。反问加举例的节奏，让歧视变得可感、难以反驳。",
      noteEn: "A claim followed by two rhetorical questions with everyday labels turns 'disdain for the majority' from abstract accusation into familiar experience. The rhythm of question and example makes the discrimination tangible and hard to refute.",
    },
    {
      zh: "说白了，这实际上背后是一种学生思维，认为就像我在打一张人生的考题一样，我只能自己独立完成这张考卷。但这是一场开放的考试，你可以跟别人探讨，你可以跟别人交流，他人的经验，这个世界很大，可以成为你的有效帮助。",
      en: "To put it plainly, behind this is actually a student mindset—thinking that life is like an exam paper I must complete independently. But this is an open-book exam: you can discuss with others, you can exchange ideas, others' experience—the world is big—can be effective help for you.",
      noteZh: "用“闭卷考试”与“开放考试”的比喻完成转折，把“独立选择人生”的执念重新命名为学生思维，既形象又带轻微反讽，最后落到“世界很大”的开放收束，说服力强。",
      noteEn: "The closed-exam versus open-exam metaphor drives the turn, renaming the obsession with independent life choices as a student mindset—vivid and gently ironic—then closes on the expansive 'the world is big,' making the argument persuasive.",
    },
  ],
  "2023-pang-lgbt-3": [
    {
      zh: "竞争制造的只是对手，可是如果你和世界站到对立面，你制造的是敌人。",
      en: "Competition creates only rivals, but if you stand opposed to the world, you create enemies.",
      noteZh: "用“对手”与“敌人”的对举完成概念翻转：把对方“多数人道路拥堵”的功利担忧，转成“与世为敌”的生存代价。短句对仗、收束干脆，是全场第一个立论支点。",
      noteEn: "The paired contrast of 'rival' and 'enemy' flips the frame: the other side's worry about crowded paths becomes the existential cost of standing against the world. Terse, parallel, and decisive—the first load-bearing beam of the case.",
    },
    {
      zh: "所以走多了之后，连失败的路，连败者组本身都会成为一条新的路。",
      en: "So after many have walked it, even the path of failure, even the losers' bracket itself, becomes a new path.",
      noteZh: "“败者组”这个赛制比喻把“失败”从终点改写成一条有攻略、有同伴的路，直接消解对方“怕输”的前提。重复“连……连……”形成递进节奏，画面感强。",
      noteEn: "The 'losers' bracket' metaphor recasts failure from a dead end into a path with guides and companions, dissolving the other side's fear of losing. The repeated 'even... even...' builds momentum and gives the line a vivid, concrete image.",
    },
    {
      zh: "人不是因为自己特别不平凡才有资格去选自己的路，而是因为我做了选择，我才活成了我自己。",
      en: "A person doesn't qualify to choose their own path because they are extraordinarily extraordinary; rather, because I made a choice, I became myself.",
      noteZh: "用“不是……而是……”的句式反转因果：资格不是选择的前提，选择才是自我的来源。回应了对方“平凡人没能力特立独行”的论点，也是全篇情感落点。",
      noteEn: "The 'not... but rather...' construction reverses the causal order: qualification is not the precondition of choice; choice is the source of selfhood. It answers the other side's claim that ordinary people lack the capacity to be mavericks, and lands the speech's emotional punch.",
    },
  ],
  "2023-pang-ordinary": [
    {
      zh: "在每一个人生关键的抉择上，如果我都选择那个标准答案是很稳妥。可是我这一辈子如果每一个人生重大的选择，我都选择那个标准答案呢？",
      en: "At every key life decision, if I always choose that standard answer, it's very safe. But what if, in this whole life, at every major life choice, I always choose that standard answer?",
      noteZh: "先承认标准答案的稳妥，再用反问转折，揭示其代价：人生失去个性与可能。对比强烈，引发听众反思。",
      noteEn: "It first acknowledges the safety of the standard answer, then uses a rhetorical question to reveal its cost: life loses individuality and possibility. The contrast is sharp and prompts reflection.",
    },
    {
      zh: "我们究竟是在用什么定义不平凡啊？当我们说谁不平凡的时候，我们想起的是谁？我们想起的是世界五百强，甚至是五十强五强的CEO。",
      en: "What exactly are we using to define extraordinariness? When we say someone is extraordinary, who do we think of? We think of Fortune 500 CEOs, or even Fortune 50 or 5.",
      noteZh: "连续反问引出对“不平凡”定义的质疑，并以具体例子（世界五百强CEO）揭示其功利化、狭隘化，为后文批判铺垫。",
      noteEn: "A series of rhetorical questions challenges the definition of 'extraordinary', using concrete examples (Fortune 500 CEOs) to expose its utilitarian and narrow nature, setting up the later critique.",
    },
    {
      zh: "我们是不是一个平凡的人，这不是我们的出生决定的，这不是我们的天赋决定的，他是由我们每一个寻常人的选择决定。",
      en: "Whether we are ordinary is not determined by our birth, not by our talent; it is determined by the choices of each of us ordinary people.",
      noteZh: "用排比否定先天因素，强调选择决定平凡与否，将主动权交还个人，富有鼓舞性，是全文核心论点。",
      noteEn: "Parallel negation of innate factors emphasizes that choices determine ordinariness, returning agency to the individual. It is inspiring and serves as the core argument.",
    },
  ],
  "2023-pang-support": [
    {
      zh: "如果我是一个无心工作的人，您强加这个社会责任也没有任何意义，因为即使强加了我也只是凑合一下。",
      en: "If I am a person with no motivation to work, imposing social responsibility on me is meaningless, because even if imposed, I will just go through the motions.",
      noteZh: "以假设句拆解对方“强加责任”的论证前提，指出外在要求无法替代内在动机，把论辩拉回“心态驱动行为”的核心，逻辑干净有力。",
      noteEn: "A hypothetical dismantles the opponent's premise that responsibility can be imposed: external demands cannot replace inner motivation, pulling the debate back to how mindset drives action.",
    },
    {
      zh: "我方不需要在能力的提升上超越您方，原因很简单：我们减法的目的是为了追求，我方只需要论证减法有专注，所以提升能力的优势，而您方就要提出一个相抗的优势来和我方进行比较。",
      en: "Our side does not need to surpass yours in enhancing abilities. The reason is simple: our subtraction aims at pursuit, and we only need to prove that subtraction brings focus, thus an advantage in enhancing abilities, while you need to propose a counterbalancing advantage to compare with ours.",
      noteZh: "典型的举证责任分配：先降低己方论证门槛，再把“提出相抗优势”的负担推给对方，用“专注”这一具体机制锚定减法优势，攻守转换清晰。",
      noteEn: "A textbook burden-shift: lower one's own threshold, then push the duty to offer a counterbalancing advantage onto the opponent, anchoring subtraction's edge in the concrete mechanism of focus.",
    },
    {
      zh: "恰恰是那些高欲求的人，他觉得这个比赛不能赢他就不打，他觉得这个比赛不行他就不打。",
      en: "It is precisely those with high desires who, feeling they can't win, won't participate; feeling the competition is not good, they won't participate.",
      noteZh: "用排比式重复句刻画高欲求者的退缩心理，把“加法”从积极进取反转为患得患失，形成修辞上的反差，为“低欲求享受纯粹乐趣”张本。",
      noteEn: "Repetition paints the high-desire person as retreating when victory is uncertain, reversing addition from ambition into anxiety and setting up the case for pure pleasure under low desire.",
    },
  ],
  "2023-pang-sweat-inquiry": [
    {
      zh: "很多时候是失去的痛感让我重新做了人生的价值排序。",
      en: "Many times, it is the pain of loss that makes me re-order the values in life.",
      noteZh: "这句把抽象的“成长”落到“痛感”与“价值排序”上，用因果句把失去转化为主动的重估，既回应对方“成长即获得”的预设，又为后文“标准太低”埋下伏笔。",
      noteEn: "It grounds abstract \"growth\" in \"pain\" and \"re-ordering values,\" turning loss into active revaluation. The causal phrasing rebuts the opponent's premise that growth equals gain and sets up the later charge that their standard is too low.",
    },
    {
      zh: "就像今天世界把我抛入了冷水，我的触觉让我知道这个水是冷的，我不知道我为什么进入了冷水，我不知道我要不要跳出这个冷水，我不知道在冷水里怎么生活。",
      en: "Just like today the world throws me into cold water, my sense of touch lets me know the water is cold, I don't know why I entered the cold water, I don't know whether I should jump out of the cold water, I don't know how to live in the cold water.",
      noteZh: "冷水比喻加三重“我不知道”的排比，把“仅感知到处境”与“真正理解并应对处境”切开；感知越具体，越显出对方成长标准的单薄，收束时“标准太低”的判词因此有了画面支撑。",
      noteEn: "A cold-water metaphor plus a triple \"I don't know\" anaphora separates merely sensing a situation from understanding and coping with it. The more vivid the sensation, the thinner the opponent's standard looks, giving the closing verdict \"too low\" concrete backing.",
    },
    {
      zh: "正是因为被丢掉了，丢到了冷水当中去，我才知道世界原来是有冷水的。因为还有一种幸存者偏差，是觉得世界的所有人都在享受冷水。",
      en: "It is precisely because I was thrown into the cold water that I know the world has cold water. Because there is also a survivor bias, thinking that everyone in the world is enjoying cold water.",
      noteZh: "承接冷水意象反打一耙：承认“知道有冷水”也算收获，却立刻用“幸存者偏差”指出这种认知的局限，把对方的让步转化为对其标准过低的又一佐证，转折干净有力。",
      noteEn: "It picks up the cold-water image and turns it back: conceding that knowing cold water exists counts as gain, then invoking \"survivor bias\" to expose the limits of that knowledge, converting the opponent's concession into further proof their standard is too low. The turn is clean and forceful.",
    },
  ],
  "2023-pang-vs-chong": [
    {
      zh: "现实是一个没有意识的东西。引力今天在那里，它不是为了把你吸引在地球上而产生的，它只是恰恰出现了。",
      en: "Reality is something without consciousness. Gravity is there today; it didn't come into being to pull you onto the Earth—it just happened to appear.",
      noteZh: "用引力为例，将“现实无目的”这一抽象命题具象化，通过“不是为了……只是恰恰”的对比，有力反驳对方赋予客观规律以主导性的观点。",
      noteEn: "Using gravity as an example, it concretizes the abstract claim that reality has no purpose. The contrast 'not to... just happened to' effectively rebuts the opposing view that objective laws dominate.",
    },
    {
      zh: "大自然、客观的规律就像那个不是导师的导师一样，其实它根本不care我们在这个世界上生还是死，它只是存在。而我们人的世界是我们自己构建、自己主宰的。",
      en: "Nature and objective laws are like that mentor who is not really a mentor—it simply doesn't care whether we live or die in this world; it just exists. But our human world is constructed and dominated by ourselves.",
      noteZh: "以“不是导师的导师”作比，生动揭示客观规律的无目的性，再通过对比强调人类世界由自己主宰，比喻与对比双重修辞增强说服力。",
      noteEn: "The metaphor of 'a mentor who is not really a mentor' vividly reveals the purposelessness of objective laws. The subsequent contrast emphasizes that the human world is dominated by ourselves, combining metaphor and contrast for persuasive effect.",
    },
    {
      zh: "我们讨论这么多不过是希望人类在现实和在自然面前稍微谦卑一些，唯有如此我们才能找准我们自己的定位啊。",
      en: "All our discussion is merely to hope that humans can be a bit more humble before reality and nature; only in this way can we find our own position.",
      noteZh: "以谦卑呼吁收束，将辩论提升至人类自我定位的哲学高度，情感真挚，引发共鸣，为全场论证落下有力注脚。",
      noteEn: "Closing with a call for humility elevates the debate to a philosophical level about human self-positioning. The sincere emotion resonates with the audience and provides a powerful conclusion to the argument.",
    },
  ],
  "2023-pang-vs-jingjing": [
    {
      zh: "人类现有的核武器，就已经可以有足够的威力，把地球整个炸掉七遍，这是我们现有的威力。",
      en: "Existing nuclear weapons alone are powerful enough to blow up the Earth seven times over—that is our current capacity.",
      noteZh: "用“炸掉七遍”这一具体而夸张的数字，把抽象的“杀伤力”瞬间具象化，听众无需推理就能感到毁灭能力的量级，为后续概率论证提供了沉重的情感与事实支点。",
      noteEn: "The concrete, hyperbolic figure of \"blowing up the Earth seven times over\" turns an abstract \"lethality\" into an immediate image, letting the audience feel the scale of destructive capacity without inference and anchoring the later probability argument.",
    },
    {
      zh: "因为科学家有可能出错，我们也可能在五十亿年前宇宙的能量会被耗尽这件事，一定",
      en: "Because scientists may be wrong, and we might also—before five billion years, the universe's energy will be exhausted—this matter, definitely",
      noteZh: "这句以“科学家有可能出错”的重复和未完成的追问制造出逼问节奏，把对方依赖的“科学必然性”拖入不确定之中，反问式推进让论证压力直接落在对手身上。",
      noteEn: "The repetition of \"scientists may be wrong\" and the unfinished question create a pressing rhythm, dragging the opponent's reliance on \"scientific inevitability\" into uncertainty; the interrogative push places argumentative pressure directly on the other side.",
    },
    {
      zh: "为什么连一个杀人犯都管不了，可以管得了一个手中握有核武器的国家领袖？",
      en: "Why can't we even control a murderer, but can control a national leader with nuclear weapons in hand?",
      noteZh: "用“杀人犯”与“核武领袖”的极端对比构成反问，把制度约束力的漏洞压缩成一个无法回避的诘问，逻辑上直接拆解对方“规则可靠”的前提。",
      noteEn: "The extreme contrast between \"a murderer\" and \"a nuclear-armed leader\" forms a rhetorical question, compressing the loophole in institutional control into an unavoidable challenge that directly dismantles the premise that \"rules are reliable.\"",
    },
  ],
  "2023-pang-wife": [
    {
      zh: "我怎么反驳你？我会想问一下你：你是哪一刻确定你拥有的这段爱是真爱的？",
      en: "How would I refute you? I would want to ask you: at which moment did you become certain that this love you have is true love?",
      noteZh: "以反问起笔，把抽象的“真爱”逼到一个具体的时间点上，用追问代替驳斥，让对手不得不自证。这种“以问代答”的修辞，把论证压力轻巧地推回给对方。",
      noteEn: "It opens with a rhetorical question and pins the abstract idea of \"true love\" to a specific moment, replacing refutation with interrogation so the opponent must justify themselves. This \"answer with a question\" move neatly pushes the burden of proof back.",
    },
    {
      zh: "听别人的故事的时候，就容易产生很多的质疑很多的不理解。",
      en: "When listening to others' stories, it's easy to have many doubts and misunderstandings.",
      noteZh: "用“很多……很多……”的叠用形成排比节奏，把旁观者的怀疑与隔膜并置，为后文“我凭什么告诉你”的爆发蓄势，是情绪转折前的铺垫句。",
      noteEn: "The repeated \"many... many...\" builds a parallel rhythm, placing the bystander's doubt and estrangement side by side. It sets up the later outburst of \"why should I tell you\" and prepares the emotional turn.",
    },
    {
      zh: "你一个答题觉得你凭什么问别人？我凭什么告诉你啊？他凭什么问我啊？我的妻子很好，你知道吗？",
      en: "You, as a questioner, think you have the right to ask others? Why should I tell you? Why should he ask me? My wife is great, you know?",
      noteZh: "连续三个“凭什么”构成排比反问，层层加码，把被冒犯的私人边界推到顶点；最后一句突然收束成一句宣告，反问转成情感落点，张力十足。",
      noteEn: "Three consecutive \"why should\" rhetorical questions escalate in parallel, pushing the violated private boundary to its peak. The final line suddenly resolves into a declaration, turning interrogation into an emotional landing with real tension.",
    },
  ],
  "2023-sincerity": [
    {
      zh: "如果他一直是一个跳动的人、一个灵活的人，有时真诚、有时不真诚，你根本不知道他此刻是真诚还是不真诚，那个真诚的功就破了。这就是为什么你只能把它当成永远的必杀技，才能留住这个必杀技。",
      en: "If she had always been slippery, always flexible, sincere sometimes and insincere other times, you would never know whether she was sincere in that moment — and the power of her sincerity would be broken. That is why you can only treat it as an unconditional move, and only then does the move survive.",
      noteZh: "用“有时……有时……”的排比把“灵活”推到自毁的境地：真诚一旦可切换，就无法被辨认，其力量随之瓦解。由此逼出“只能当成永远”的结论，是典型的归谬加收束。",
      noteEn: "The parallel \"sometimes... sometimes...\" drives flexibility to self-destruction: once sincerity is switchable it cannot be recognised, and its power collapses. The reductio forces the conclusion that it must be unconditional — a clean argumentative close.",
    },
    {
      zh: "我们算出来了：从一个人人生的长期来看，你捡这一次小便宜没有用。那个永远的必杀技是真诚地对待，无论它暂时给你带来好处还是坏处。算那个永远的账，那才是人生的回答。",
      en: "We have done the maths: over the long run of a life, that one small gain is worth nothing. The unconditional move is to treat people sincerely, whether it brings you an advantage or a disadvantage in the moment. Settle the account over the whole of a life — that is the answer.",
      noteZh: "承接抄袭、AI 代写等具体诱惑，用“算账”的比喻把短期利益与长期人生对置。“无论……还是……”的让步结构让结论不依赖运气，而依赖时间尺度，收句短促有力。",
      noteEn: "After concrete temptations like plagiarism and AI ghostwriting, the accounting metaphor sets short-term gain against a whole life. The concessive \"whether... or...\" makes the conclusion depend on timescale rather than luck, and the short final clause lands hard.",
    },
    {
      zh: "有的人设是自己给自己的：我必须永远告诉我，我是一个高知女性、一个诚恳的人。可是有的时候我偶尔想显得很蠢一点，偶尔想显得很油腻一点，我们就会认知失调。",
      en: "Other personas are self-imposed: I must always tell myself that I am a highly educated woman, a sincere person. But sometimes I want to look a little foolish, sometimes a little slick — and then we become self-estranged.",
      noteZh: "把萨特的人设论落到自己身上，用“高知女性”与“想显得很蠢、很油腻”的落差制造自嘲式反差，抽象概念立刻变得可感，也为“真诚即自由”的立论铺路。",
      noteEn: "Sartre's persona theory is turned on the speaker herself: the gap between \"highly educated woman\" and wanting to seem \"foolish\" or \"slick\" creates self-mocking contrast, making an abstract idea tangible and setting up the case that sincerity is freedom.",
    },
  ],
  "2023-superman": [
    {
      zh: "人能知道人能弄明白这个事情是为什么，而一旦你弄明白这个事情是为什么，你就能比那个天然不知道为什么就能做这个事情的人更是厉害的人。",
      en: "Humans can know and understand why things happen. Once you understand why something happens, you become more powerful than someone who can do it naturally without knowing why.",
      noteZh: "用“知道为什么”与“天然能做”对照，把人的超越性落在理解力上，而非能力本身。顶针式重复“为什么”形成推进节奏，最后一句收束成价值判断，为“通过人性论证”立住支点。",
      noteEn: "It contrasts knowing why with merely being able to do, grounding human transcendence in understanding rather than raw power. The repeated why creates a stepping rhythm, and the closing value judgment anchors the shift to arguing through human nature.",
    },
    {
      zh: "人类的福祉的增加跟人类社会的整体风险性的降低永远是矛盾的。",
      en: "The increase in human welfare and the reduction of overall risk in human society are always in conflict.",
      noteZh: "一句反直觉的判断，把对方“超人有害”的立场逼到“人类越弱越好”的荒谬结论上。用“永远”强化绝对性，短句收束前文水稻、安检的例证，形成论证落点。",
      noteEn: "A counterintuitive claim that pushes the opponent's Superman-is-harmful stance toward the absurd conclusion that weaker humanity is better. The word always hardens it, and the short sentence lands the preceding examples of rice and airport security.",
    },
    {
      zh: "正是因为我们身在平凡中，我们才不知道平凡的可贵，我们才觉得平凡不幸福。",
      en: "It is precisely because we are in the ordinary that we don't know its value, that we feel ordinary life is unhappy.",
      noteZh: "用“正是因为……才……才……”的排比把日常的盲点说透，把“无聊的平凡”翻转为多年努力换来的幸福。情感落点温和却有力，直接反驳对方“找刺激”的立场。",
      noteEn: "The parallel because-so-so structure exposes the blind spot of daily life, recasting boring ordinariness as a happiness won through years of effort. The emotional landing is gentle yet forceful, directly answering the opponent's call for excitement.",
    },
  ],
  "2023-teacher": [
    {
      zh: "我长大了我明白，这四个字对中华民族无比隆重，它用来专门修饰那些我们这个文明的人格典范和精神导师。",
      en: "When I grew up, I understood that these four characters are immensely solemn to the Chinese nation; they are reserved for those who are the paragons of character and spiritual mentors of our civilization.",
      noteZh: "从童年记忆转入文明尺度的定义，把一块牌位上的四个字抬升为整个民族的人格标尺。“专门修饰”四字下得极重，等于给后文的追问预设了门槛：谁配得上，就成了全篇的悬念。",
      noteEn: "The speech pivots from childhood memory to a definition on the scale of a civilization, elevating four characters on a plaque into a measuring rod for an entire people. The phrase 'reserved for' sets the bar high, turning the later question—who deserves it—into the suspense that drives the whole piece.",
    },
    {
      zh: "你会不会有时候有点迟疑，就是这世上除了那些教人成功的人，还会不会有一种不一样的人，他以他的生命质量重新撑起导师这两个字的隆重分量，他与他自己的生命光亮重新点亮导师这两个字的生命光华。",
      en: "Don't you sometimes hesitate, wondering: besides those who teach success, is there another kind of person who, through the quality of their life, restores the solemn weight of the word 'mentor,' and through the light of their own life, rekindles the luster of the word 'mentor'?",
      noteZh: "先用反问把听众拉进共同的疑虑，再用“撑起分量”“点亮光华”两组对仗把抽象的价值问题落成可感的动作。成功学导师与生命导师的对照，在此完成论证的转折。",
      noteEn: "A rhetorical question draws the audience into a shared doubt, then two parallel phrases—'restores the weight' and 'rekindles the luster'—turn an abstract question of value into tangible action. The contrast between mentors of success and mentors of life completes the argument's turn.",
    },
    {
      zh: "我拿到导师这个题目，进入我头脑的便是那大别山深处的朗朗书声，便是孩子们的眼睛，便是求知的精神，以及在那个小小的校园当中的白墙上，一句让我难以忘怀的话。",
      en: "When I received the topic 'mentor,' what came to my mind was the sound of reading deep in the Dabie Mountains, the children's eyes, the spirit of seeking knowledge, and a phrase on the white wall of that small campus that I can never forget.",
      noteZh: "三个“便是”连成排比，把书声、眼睛、求知精神层层叠加，节奏由听觉推到视觉再推到精神，最后收束到墙上那句话，为陶行知的出场铺好情感落点。",
      noteEn: "Three parallel clauses stack the sound of reading, the children's eyes, and the spirit of learning, moving from hearing to sight to spirit, then settling on the phrase on the wall—preparing an emotional landing for Tao Xingzhi's entrance.",
    },
  ],
  "2023-tech-replace": [
    {
      zh: "我们是多健忘，我们是多健忘我们才会忘记，这人力与科技之间的此消而彼长。我们是多健忘才会忘记，我们中的一部分人，或者我们每一个人身上的一部分，已经被科技取代。",
      en: "How forgetful we are, how forgetful we are, that we forget the ebb and flow between human labor and technology. How forgetful we are, that we forget that some of us, or a part of each of us, has already been replaced by technology.",
      noteZh: "用重复的“我们是多健忘”构成排比，层层递进地强调人类对科技替代的麻木。从“一部分人”到“每一个人身上的一部分”，范围扩大，让听众感到危机近身，修辞上极具冲击力。",
      noteEn: "The repeated phrase 'how forgetful we are' forms a parallel structure that progressively emphasizes human numbness to technological replacement. The scope expands from 'some of us' to 'a part of each of us,' bringing the crisis close to the audience with strong rhetorical impact.",
    },
    {
      zh: "如果面前有一个硕大的镜子，你站在面前，你和你镜中的自己对视，你看一看，你身体的哪一部分能量居然可以战胜科技而有所保存？我告诉你你会失望的。",
      en: "If there is a huge mirror in front of you, and you stand before it, looking at yourself, take a look: which part of your body's energy can actually defeat technology and be preserved? I tell you, you will be disappointed.",
      noteZh: "用“镜子”比喻自我审视，以连续反问引导听众检视自身，再以“你会失望的”陡然转折，制造情感落差。这种先扬后抑的手法，让科技替代的威胁变得具体可感。",
      noteEn: "The 'mirror' metaphor invites self-examination, and the series of rhetorical questions leads the audience to inspect themselves. The sudden turn with 'you will be disappointed' creates an emotional drop. This rise-and-fall technique makes the threat of technological replacement concrete and palpable.",
    },
    {
      zh: "因为只有你在灵魂在往上走，你才可能不去惧怕那逐渐上涨的水位。如果把时间养护你的心，你会发现在未来，即使在那个人工智能喧嚣和掠夺的时代里头，你仍然可以保全一个足满幸福而自由的灵魂。",
      en: "Because only when your soul is moving upward can you possibly not fear the gradually rising water level. If you invest time in nurturing your heart, you will find that in the future, even in that era of AI noise and plunder, you can still preserve a soul full of happiness and freedom.",
      noteZh: "以“上涨的水位”比喻科技浪潮，将抽象威胁具象化；再用“灵魂往上走”形成空间对照，指出精神教养是抵御替代的路径。比喻与条件句结合，既有画面感又有说服力。",
      noteEn: "The 'rising water level' metaphor concretizes the technological tide, while 'soul moving upward' creates a spatial contrast, pointing to spiritual cultivation as the way to resist replacement. The combination of metaphor and conditional sentence is both vivid and persuasive.",
    },
  ],
  "2023-voice-era": [
    {
      zh: "当我们沉下心回头去看，我们发现什么东西我们都不记得。",
      en: "When we calm down and look back, we find we remember nothing.",
      noteZh: "以“沉下心”与“回头”形成动作对照，揭示信息狂欢后的记忆空洞，用平实语言制造反差，为后文引用孔子铺垫。",
      noteEn: "The contrast between 'calm down' and 'look back' exposes the memory void after information frenzy, creating a plain but striking reversal that sets up the Confucius quote.",
    },
    {
      zh: "如果每一条资讯是一百个字，如果你每天能够读一百条，这并不算多，这意味着你一个月的时间，你可以积累三十万字的阅读量。",
      en: "If each piece of information is a hundred characters, and you read a hundred pieces a day, that's not much. It means in a month you can accumulate a reading volume of three hundred thousand characters.",
      noteZh: "用具体数字层层推演，将碎片阅读量化为惊人字数，再与经典著作对比，形成强烈反讽，论证碎片化阅读的虚幻积累。",
      noteEn: "Concrete numbers build a chain of reasoning, quantifying fragmented reading into a startling word count, then contrasting it with classics to create sharp irony about illusory accumulation.",
    },
    {
      zh: "如果每一个人都只是奔涌而上地去参加一些狂欢，而没有自我的定力、灵魂的成熟和独立的声音，这怎么会是为时代发声？这不过是一次一次又一次的盲从。",
      en: "If everyone just surges forward to join some carnival, without self-composure, without maturity of the soul and an independent voice, how can that be speaking for the era? It is nothing but blind conformity, again and again.",
      noteZh: "以反问句强化批判，再用“盲从”定性，形成排比式否定，直指缺乏定力的集体狂欢，情感与逻辑双重发力。",
      noteEn: "A rhetorical question intensifies the critique, then 'blind conformity' delivers the verdict. The parallel negation targets herd carnival lacking composure, striking with both emotion and logic.",
    },
  ],
  "2023-xi-best-first": [
    {
      zh: "我方觉得爱情作用的方式不在于一段又一段的恋爱关系，而在于它为人类群体提供了一种路径，叫证明自己尊严存在的路径。",
      en: "We believe love's way of acting is not through one romantic relationship after another, but that it provides humanity with a path—a path to prove one's dignity exists.",
      noteZh: "以“不在于……而在于……”的对比句式，将爱情从具体关系提升为群体性路径，赋予抽象概念以尊严维度，论证层次分明。",
      noteEn: "Using the contrastive structure 'not through... but through...', it elevates love from specific relationships to a collective path, endowing an abstract concept with a dimension of dignity and demonstrating clear argumentative layers.",
    },
    {
      zh: "世界上有哪一个必需品是我们人类的个体有一个没有了，然后其他人是不会去救济它的？能举例吗？都没有。",
      en: "Is there any necessity in the world where if one individual lacks it, others won't provide relief? Can you give an example? None.",
      noteZh: "以反问句和“能举例吗”的挑战，将对方逼入举证困境，同时用“都没有”强化己方立场，形成有力的归谬。",
      noteEn: "Through a rhetorical question and the challenge 'Can you give an example?', it corners the opponent into a burden-of-proof dilemma, while 'None' reinforces the speaker's stance, creating a powerful reductio ad absurdum.",
    },
    {
      zh: "但唯有爱情，他告诉你没有任何东西可以定义，没有任何东西可以阻挡，所以他才有那个勇气去穿透这一切又一切的阻碍。",
      en: "But only love tells you that nothing can define, nothing can block, so it gives the courage to penetrate all these obstacles.",
      noteZh: "用“没有任何东西可以定义，没有任何东西可以阻挡”的排比，配合“穿透这一切又一切的阻碍”的比喻，将爱情的超越性具象化，情感与逻辑并重。",
      noteEn: "With the parallelism 'nothing can define, nothing can block' and the metaphor 'penetrate all these obstacles', it concretizes love's transcendence, balancing emotion and logic.",
    },
  ],
  "2023-xi-gen-z": [
    {
      zh: "改变从来都不是一蹴而就的巨变，往往也是水滴石穿的渗透",
      en: "Change is never a sudden, overnight upheaval; more often, it is a gradual, water-dripping-through-stone kind of permeation.",
      noteZh: "强调改变的渐进性。",
      noteEn: "Emphasizes the gradual nature of change.",
    },
    {
      zh: "首先，我们想要跟反方说的一件事情是：90后改变职场、80后改变职场和00后改变了职场，并不冲突。",
      en: "First, there is one thing we want to say to the opposing side: the post-90s changing the workplace, the post-80s changing the workplace, and the post-00s changing the workplace are not mutually exclusive.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "然后反方一直在强调一件事情是：现在我们要保护00后，他们要保守，然后等他们90后、80后30岁40岁时候再去改变。",
      en: "Then the opposing side keeps stressing one thing: right now we must protect the post-00s, they should be conservative, and only when they become post-90s or post-80s, at 30 or 40, should they go and change things.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
  ],
  "2023-xi-highlight-6": [
    {
      zh: "有人竞技辩论坚持赢，我坚持精彩和内容输出。我们坚持的标准不同，所以不用赞美我很潇洒。",
      en: "Some persist in winning competitive debates; I persist in brilliance and content output. Our standards of persistence differ, so you don't need to praise me as cool.",
      noteZh: "通过对比两种坚持，将潇洒重新定义为对内容输出的执着，转折自然，消解了他人赞美，凸显自我标准。",
      noteEn: "By contrasting two kinds of persistence, it redefines coolness as dedication to content output, naturally turning the praise aside and highlighting personal standards.",
    },
    {
      zh: "我在努力地过一种不那么坚持的生活。这个是我要学习的。我觉得很多优秀的人可能要学习的，恰恰不是坚持。",
      en: "I am striving to live a life that is less about persistence. This is what I need to learn. I think many outstanding people might need to learn precisely not persistence.",
      noteZh: "用‘不那么坚持’反转优绩主义惯性，排比式重复‘学习’形成节奏，把反思落点放在放弃过度努力上，出人意料。",
      noteEn: "It reverses the meritocratic habit with 'less about persistence,' using repetitive 'learn' to create rhythm and landing the reflection on giving up overstriving, which is unexpected.",
    },
    {
      zh: "两条路，一念之间其实是同一条。我觉得对于我经验的成长来说，我要学会怎么从问津者之路走向愚人之路。",
      en: "Two paths, in a single thought, are actually the same. I think for my experiential growth, I need to learn how to move from the path of the seeker to the path of the fool.",
      noteZh: "借《桃花源记》两条路作比，将成长困惑凝练为‘问津者’到‘愚人’的转向，比喻收束全篇，余味悠长。",
      noteEn: "Using the two paths from 'The Peach Blossom Spring' as a metaphor, it condenses growth confusion into a turn from 'seeker' to 'fool,' closing the piece with lingering resonance.",
    },
  ],
  "2023-xi-highlights-1": [
    {
      zh: "而你知道什么叫观念的水位？就是当你赋予一个人能力越强的时候，他必须同时抬高他道德的要求和他智慧的要求。",
      en: "Do you know what the water level of ideas means? It means that the stronger the ability you grant a person, the more you must simultaneously raise the requirements for their morality and wisdom.",
      noteZh: "用“水位”作喻，把能力、道德、智慧三者的联动关系讲成一个可感的物理意象：能力上涨，道德与智慧的水位必须同步抬高，否则失衡。比喻与论证合一，抽象模型因此落地。",
      noteEn: "The metaphor of a 'water level' turns an abstract model into something physical: as ability rises, the levels of morality and wisdom must rise with it or the balance breaks. Image and argument fuse, making the triangle model concrete.",
    },
    {
      zh: "正是因为我们身在平凡中，我们才不知道平凡的可贵，我们才觉得平凡不幸福。",
      en: "It is precisely because we are in the ordinary that we don't know its value, and we think the ordinary is unhappy.",
      noteZh: "用“身在……才不知道……”的因果反转，把“平凡不幸福”这一常识判断翻转为认知盲区：不是平凡不可贵，而是身处其中看不见。排比句式收束前文的“无聊、琐碎、日常”，情感落点扎实。",
      noteEn: "The causal reversal 'because we are in it, we don't know its value' flips the common-sense verdict that ordinariness is unhappy into a blind spot of perception. The parallel rhythm gathers the earlier 'boring, trivial, everyday' into a firm emotional landing.",
    },
    {
      zh: "当你们每个人都在反抗想要做超人的时候，敌人在哪里？敌人在哪里？",
      en: "When each of you is rebelling and wanting to be a superman, where is the enemy? Where is the enemy?",
      noteZh: "连续两问“敌人在哪里”，以反问拆掉“正义打败邪恶”的叙事前提：当人人都自命超人，敌人便无处安放。重复不是口吃，而是逼问，把抽象概念逼回复杂现实。",
      noteEn: "The doubled question 'where is the enemy?' dismantles the premise of 'justice defeats evil': if everyone casts themselves as superman, there is nowhere to place the enemy. The repetition is not a stumble but pressure, forcing an abstract concept back into complex reality.",
    },
  ],
  "2023-xi-highlights-2": [
    {
      zh: "各位，什么是平权？平权绝对不是女性沿着父权制社会男性走出的老路，学会相互报复相互堕落，而是我们要走一条自己的新路。",
      en: "Everyone, what is equality? Equality is absolutely not women strictly following the old path men took in a patriarchal society, learning to retaliate and degrade each other, but rather we must walk a new path of our own.",
      noteZh: "以设问引出定义，先否定后肯定，形成鲜明对比。用“老路”与“新路”的比喻，将平权从报复逻辑中剥离，赋予其建设性方向，语言简洁有力。",
      noteEn: "The rhetorical question introduces a definition, first negating then affirming, creating a sharp contrast. The metaphor of 'old path' versus 'new path' separates equality from revenge logic and gives it a constructive direction, concise and powerful.",
    },
    {
      zh: "父权制非常狡猾，他在这么分的过程中掌握资源的是谁啊？他逼着男性进步。",
      en: "The patriarchy is very cunning. In this division, who controls resources? He forces men to progress.",
      noteZh: "用“狡猾”拟人化父权制，揭示其通过资源分配操控两性。连续反问引发听众思考，将抽象结构具象为压迫机制，逻辑层层递进。",
      noteEn: "Personifying patriarchy as 'cunning' reveals its manipulation of gender through resource distribution. Consecutive rhetorical questions provoke thought, concretizing an abstract structure into an oppressive mechanism with progressive logic.",
    },
    {
      zh: "他生怕你不凝视，是注意力的争夺。可是在女性这里，那是生命不能承受之重的无法言说。",
      en: "He's afraid you won't gaze at him; it's a competition for attention. But for women, it's an unbearable, unspeakable burden.",
      noteZh: "通过男女对比，揭示凝视对两性意义的悬殊。引用“生命不能承受之重”强化女性承受的压迫感，短句收束，情感冲击强烈。",
      noteEn: "Through gender contrast, it reveals the disparity in the meaning of gaze. The allusion to 'the unbearable lightness of being' intensifies the oppression women endure, with a short concluding sentence delivering strong emotional impact.",
    },
  ],
  "2023-xi-highlights-3": [
    {
      zh: "如果这个高地你不占领别人就会把它搞臭凭什么不要呢恰恰是因为这个东西这么好我们才需要去修正我们要告诉民众真正的道德审判是怎么做出来的而不是告诉民众你们就不要做了因为它太容易被滥用了越容易被滥用的东西其实往往是越宝贵的东西",
      en: "If you don't occupy this high ground, others will ruin it. Why not take it? Precisely because it is so good, we need to correct it. We should tell the public how true moral judgment is made, not tell them to stop doing it because it is too easily abused. Things that are more easily abused are often more precious.",
      noteZh: "先以“高地”设喻，再连用“不是……而是……”的对比句式，把对方“因易滥用而弃用”的逻辑反转为“越易滥用越宝贵”，最后落到“争夺武器”的行动号召，层层递进，气势逼人。",
      noteEn: "It opens with the metaphor of 'high ground,' then uses a 'not... but...' contrast to reverse the opponent's logic: what is easily abused is precisely what is precious. The argument builds toward a call to fight for the weapon, giving the passage escalating force.",
    },
    {
      zh: "所有对你说你不掌握全貌就不能评论的人本质上都是不想让你说话本质上都是所以我说我们要敢于做出道德评判还需要怎么样不断去修正道德评判",
      en: "Everyone who tells you 'you can't comment without the whole picture' essentially doesn't want you to speak. Essentially. So I say we must dare to make moral judgments, and we need to constantly revise them.",
      noteZh: "用“本质上都是”的重复句式剥开对方“全貌论”的伪装，把认识论要求还原为压制发言的动机，一针见血；随后以“敢于……还需要……不断修正”收束，既破又立，立场鲜明。",
      noteEn: "The repeated 'essentially' strips the mask off the opponent's 'whole picture' requirement, reducing an epistemological demand to a motive for silencing speech. The follow-up 'dare to... and constantly revise' both refutes and affirms, leaving a clear stance.",
    },
    {
      zh: "我说中华人民共和国的法律应该是中华人民共和国的人民说了算是服务于中华人民共和国的人民而不是服务于你们这群法学生的",
      en: "I said, the law of the People's Republic of China should be decided by the people of the People's Republic of China, serving the people of the People's Republic of China, not serving you law students.",
      noteZh: "借“人民”一词的三次复沓形成排比，把专业主义的傲慢顶回“人民主权”的常识；末句“而不是服务于你们这群法学生”陡然收窄对象，反差强烈，情感落点极重。",
      noteEn: "The triple repetition of 'the people' forms a parallel structure that pushes professional arrogance back to the common sense of popular sovereignty. The final clause sharply narrows the target to 'you law students,' creating strong contrast and an emotional landing point.",
    },
  ],
  "2023-xi-highlights-4": [
    {
      zh: "如果社会观念不先改变，如果高考的指挥棒不改变，如果分配体制不改变，你有什么资格让他别内卷？你有什么能力让他先走？谁敢呢？谁敢呢？",
      en: "If social attitudes don't change first, if the gaokao baton doesn't change, if the distribution system doesn't change, what right do you have to tell them not to involute? What ability do you have to let them go first? Who dares? Who dares?",
      noteZh: "三个“如果”排比铺出结构性前提，再以两记反问和叠句“谁敢呢”收束，把“劝人别卷”的道德优越感当场击穿，气势与逻辑同时到位。",
      noteEn: "Three parallel 'if' clauses lay out structural preconditions, then two rhetorical questions and the repeated 'who dares?' puncture the moral superiority of telling others to stop competing—force and logic land together.",
    },
    {
      zh: "因为内卷是表征，它是问题的癥结。问题在哪儿？问题在分配体制之上。如果你把所有的眼光都放在内卷上，你就不会看到分配体制。",
      en: "Because involution is a symptom; it's the crux of the problem. Where is the problem? The problem lies in the distribution system. If you focus all your attention on involution, you won't see the distribution system.",
      noteZh: "用“表征”与“癥结”做概念切割，再以自问自答把视线从现象强行扭向体制，最后一句因果句点明“盯错对象”的代价，是全场论证的枢纽。",
      noteEn: "It separates 'symptom' from 'crux,' then uses a self-posed question to wrench attention from phenomenon to system; the final causal line names the cost of looking at the wrong target—the hinge of the whole case.",
    },
    {
      zh: "可是那是理想国。理想国就是什么呢？你擅长什么我就把你安排在哪。可是问题是，如果有一天我喜欢的东西就是我不擅长的东西，今天最大的自由市场分配最大的自由不就是你终于可以选择你不擅长的东西了吗？",
      en: "But that's the ideal state. What is the ideal state? I arrange you wherever you are good at. But the problem is, if one day what I like is exactly what I'm not good at, isn't the greatest freedom of today's free market distribution that you can finally choose something you're not good at?",
      noteZh: "先以“理想国”设一个看似圆满的模型，再用“喜欢却不擅长”制造裂缝，末句反问把“自由”翻转为反讽，短句层层递进，收得干净有力。",
      noteEn: "It sets up an apparently perfect 'ideal state,' cracks it with 'what I like is what I'm not good at,' then turns 'freedom' ironic in a closing rhetorical question—short clauses building to a clean, forceful close.",
    },
  ],
  "2023-xi-judge-1": [
    {
      zh: "比较学的本质就是在都是好的价值观里面怎么找到那个更好的，那个才能逼到语言的极限或者是思维的极限，而不是在纯粹对立当中去做一个选择。",
      en: "The essence of comparative studies is how to find the better among good values—that's what pushes language or thought to its limits, rather than choosing between pure opposites.",
      noteZh: "以“不是……而是……”的对比结构，将比较学从简单对立提升到价值排序的思维极限，为后续论证奠定方法论基础。",
      noteEn: "Using a 'rather than' contrast, it elevates comparative studies from simple opposition to the limits of thought in ranking values, laying a methodological foundation for the argument.",
    },
    {
      zh: "水是无形的，大象无形，大音希声，你只能找到海，因为每个人的海不一样，都在找海，每个人海不一样。",
      en: "Water is formless—'the great image has no form, the great sound is barely audible'—you can only find the sea, because everyone's sea is different; everyone is finding the sea, and each person's sea is different.",
      noteZh: "引用古典哲学并重复“每个人海不一样”，以回环修辞强调海的不可定义性，将抽象美学转化为可感的生命体验。",
      noteEn: "Citing classical philosophy and repeating 'each person's sea is different,' the circular rhetoric emphasizes the indefinability of the sea, turning abstract aesthetics into a tangible life experience.",
    },
    {
      zh: "但没有人告诉你在成为山失败之后，你还能干什么。于是有些人选择是在痛苦中沉沦，有些人是选择在临死之前也放不下心头的那个虚心积极放明山的那种执念。",
      en: "Yet no one tells you what you can do after failing to become a mountain. So some choose to sink in pain, some choose before death not to let go of the obsession with the mountain.",
      noteZh: "以反问式陈述揭示“成为山”这一社会标准的残酷性，并用“沉沦”与“执念”的排比展现失败后的两种生命困境，情感落点沉重有力。",
      noteEn: "The rhetorical statement exposes the cruelty of the social standard of 'becoming a mountain,' and the parallelism of 'sinking' and 'obsession' presents two life dilemmas after failure, landing with emotional weight.",
    },
  ],
  "2023-xi-judge-2": [
    {
      zh: "你不能用极其复杂的理论去阐明一个非常简单的事实。",
      en: "You cannot use extremely complex theories to explain a very simple fact.",
      noteZh: "这句话以否定祈使句直击正方立论的要害，把“理论堆砌”与“事实简单”形成鲜明反差，一句话就完成了对表达方式的批评，简洁有力，便于记忆。",
      noteEn: "This negative imperative strikes at the heart of the affirmative's case, contrasting 'piled-up theory' with 'simple fact.' In one sentence it delivers the critique of expression—concise, forceful, memorable.",
    },
    {
      zh: "社会评价至于自我评价的一个最大不同就在于你能听到相反的声音。",
      en: "The biggest difference between social evaluation and self-evaluation is that you can hear opposing voices.",
      noteZh: "用“最大不同”作对比锚点，把抽象的社会评价落到“听到相反的声音”这一可感经验上，既回应了对方对负面评价的担忧，又为“磨砺自我”的论证铺路。",
      noteEn: "Anchoring the comparison on 'the biggest difference,' it grounds abstract social evaluation in the tangible experience of 'hearing opposing voices,' answering the opponent's worry about negative feedback while paving the way for the 'tempering the self' argument.",
    },
    {
      zh: "英雄要成为英雄，一定有一个反派，一定要遇到很多很多不好的评委，才能珍惜打到国际赛的机会，对不对？",
      en: "For a hero to become a hero, there must be a villain; you must encounter many, many bad judges to cherish the chance to compete internationally, right?",
      noteZh: "借“英雄—反派”的叙事母题作比喻，把“坏评价磨砺自我”讲成有画面感的故事，再用反问收束，既生动又带现场感，比抽象说理更能说服听众。",
      noteEn: "Using the 'hero–villain' narrative motif as metaphor, it turns 'bad evaluations temper the self' into a vivid story, closing with a rhetorical question. Lively and scene-specific, it persuades better than abstract reasoning.",
    },
  ],
  "2023-xi-judge-3": [
    {
      zh: "因为自我绝对不是排除掉他人。如果你要打一个高端的自我，你应该打的是自我的主体性能够把他者包容进去，这是一个更强大的自我观，而不是拒斥一个他者观。",
      en: "Because the self absolutely does not exclude others. If you want to argue a high-end self, you should argue that the subjectivity of the self can include the other—this is a stronger view of self, rather than rejecting the other.",
      noteZh: "用“绝对不是”先斩断退路，再以“包容/拒斥”的对举把抽象概念拉成两条可比较的路线，评委不是在听定义，而是在看哪种自我观更强、更能立住。",
      noteEn: "The blunt 'absolutely does not' cuts off retreat, then the contrast of 'include' versus 'reject' turns an abstract concept into two comparable routes—the judge is not hearing a definition but weighing which view of self is stronger.",
    },
    {
      zh: "那真正我觉得有意义的攻防在哪里了？是，你恰恰你认可的人，他不认可你给你造成的绝大的打击，那是更惨重的，因为那是你自己所选取的认可对象，这是单恋啊，对吧？这是你的不稳定性啊。",
      en: "Then where is the truly meaningful attack? It's that the very person you recognize does not recognize you, causing you a huge blow—that's even more severe, because that's the recognition object you chose yourself. This is unrequited love, right? This is your instability.",
      noteZh: "先用反问把“有意义的攻防”悬起来，再用“单恋”这个日常比喻把伤害机制讲得可感：痛不来自外界否定，而来自自己选的人否定自己，论证因此有了情感落点。",
      noteEn: "A rhetorical question suspends what counts as meaningful attack, then the everyday metaphor of 'unrequited love' makes the harm tangible: the pain comes not from outside rejection but from the chosen person's rejection, giving the argument an emotional landing.",
    },
    {
      zh: "要不你勾勒心路历程，要不你勾勒它的结局。你懂我的意思吗？如果这两个都不勾勒，这个是没有办法做出诠释的。",
      en: "Either outline the psychological journey or outline the ending. Do you understand what I mean? If neither is outlined, there's no way to make an interpretation.",
      noteZh: "用“要不……要不……”的排比给出两条可执行路径，再用“两个都不勾勒”封死退路，把抽象的“后果论证”压缩成评委能立刻检验的操作标准。",
      noteEn: "The parallel 'either…or…' offers two workable paths, then 'if neither' closes the exit, compressing abstract consequence-argument into an operational standard a judge can immediately check.",
    },
  ],
  "2023-xi-moving": [
    {
      zh: "文学里面经常歌颂离别，我们觉得非常凄美，那是因为我们非常无奈，我们不得不面对离别。",
      en: "Literature often praises parting, and we find it very poignant, but that's because we are very helpless—we have to face parting.",
      noteZh: "此句以因果逻辑拆解文学中“凄美离别”的浪漫表象，揭示其无奈本质，为后文科技“让人不必坚强”的论点埋下伏笔，转折犀利。",
      noteEn: "This sentence uses causal logic to dismantle the romantic facade of 'poignant partings' in literature, revealing their helpless essence. It sets up the later argument that technology lets us avoid being strong, with a sharp turn.",
    },
    {
      zh: "回忆是最后的堡垒，最后的家园，最后的归程，也是老人家最后也最宝贵的东西。",
      en: "Memory is the last fortress, the last home, the last journey back, and the last and most precious thing for the elderly.",
      noteZh: "连用三个“最后的”构成排比，层层递进，将回忆比作堡垒、家园、归程，赋予抽象记忆以坚实的情感重量，极具感染力。",
      noteEn: "The triple repetition of 'the last' forms a parallelism that builds layer by layer, comparing memory to a fortress, home, and journey back. This gives abstract memory a solid emotional weight and is highly moving.",
    },
    {
      zh: "在现实里我们受到的所有创伤都能在回忆里面得到治愈和补偿，而保留这些回忆就是所有科技努力的目的。",
      en: "All the traumas we suffer in reality can be healed and compensated in memories, and preserving these memories is the purpose of all technological efforts.",
      noteZh: "此句将回忆定位为创伤的治愈所，并顺势推导出科技的根本目的，完成从情感到价值的论证闭环，逻辑严密且富有感召力。",
      noteEn: "This sentence positions memory as a healing ground for trauma and smoothly deduces the fundamental purpose of technology, completing an argumentative loop from emotion to value. It is logically rigorous and inspiring.",
    },
  ],
  "2023-xiong-anxiety": [
    {
      zh: "在古代的社会，圣人像天上的太阳，我们为太阳旋转，不需自转。这种状态也许让你不舒适、不自由，但没有困扰。",
      en: "In ancient society, the sage was like the sun in the sky, and we revolved around the sun without needing to rotate ourselves. This state might make you uncomfortable and unfree, but it brought no perplexity.",
      noteZh: "用“太阳—公转—自转”的比喻把古典时代的价值依托讲得可视：不自由却无困扰，恰好反衬现代人自由却焦虑的悖论，比喻与论证严丝合缝。",
      noteEn: "The sun-and-orbit metaphor makes the classical reliance on fixed values visible: unfree yet unperplexed. It sharply sets up the modern paradox of freedom without certainty, so the image does real argumentative work.",
    },
    {
      zh: "你想一想，各位，背后支撑我们的背景在凋落，而我们的选择却被释放得越来越多。面对此情此景，你怎么可能不焦虑？",
      en: "Think about it, everyone: the background that supports us is fading, while our choices are being unleashed more and more. Facing this, how could you not be anxious?",
      noteZh: "“背景凋落”与“选择释放”构成一降一升的对仗，把焦虑的成因压缩成一句可感的张力；反问收尾，把分析转成对听众的当面追问，逼人自认。",
      noteEn: "The falling background and the rising choices form a neat antithesis, compressing the cause of anxiety into felt tension. The closing rhetorical question turns analysis into a direct challenge, making the audience own the diagnosis.",
    },
    {
      zh: "但是当你真正做这件事，你就会发现你无意间居然推开了一扇门，这扇门叫独立思考；你无意间居然上了一条路，这条路叫自我决定。",
      en: "But when you truly do this, you'll find you've inadvertently pushed open a door called independent thinking; you've inadvertently set foot on a path called self-determination.",
      noteZh: "“门—路”两个意象排比推进，把抽象的教育目标落成可走可推的动作；“无意间居然”的重复制造惊喜感，让行动先于信心的主张有了情感落点。",
      noteEn: "The parallel door-and-path images turn abstract educational goals into walkable, pushable actions. The repeated 'inadvertently' creates surprise, giving emotional force to the claim that action precedes confidence.",
    },
  ],
  "2023-xiong-confusion": [
    {
      zh: "夫子是在教导我们说，任何一个人在天地之间，若不蝇营狗苟，想成为一个顶天立地之人，想承担一点不一样的力量与使命，你肩膀上得有分量。有肩膀上的分量，你才会有眼中的目光。",
      en: "The Master teaches us that anyone in this world who does not scrape by for petty gains, who wants to become a person standing tall between heaven and earth, who wants to shoulder a different kind of strength and mission, must have weight on his shoulders. With weight on your shoulders, you will have vision in your eyes.",
      noteZh: "用“蝇营狗苟”与“顶天立地”构成人格对照，再以“肩膀的分量”递进到“眼中的目光”，把抽象的担当落成可感的身体意象，因果链条清晰，是全篇题眼的第一次点明。",
      noteEn: "It contrasts a petty, scraping existence with standing tall between heaven and earth, then moves from 'weight on the shoulders' to 'vision in the eyes,' turning abstract responsibility into a bodily image. The causal chain is clean, and this is where the speech's central thesis first lands.",
    },
    {
      zh: "因为说到底嘛，迷茫是因为渺茫，而渺茫是因为一个人的生命没有重点。",
      en: "Because in the end, confusion is due to vagueness, and vagueness is because a person's life has no focus.",
      noteZh: "两个“是因为”层层剥开，把“迷茫”这个情绪词一路追到“生命没有重点”的结构性根源，短句收束全篇论证，读来像一记定音锤，干净有力。",
      noteEn: "Two 'because' clauses peel the word 'confusion' back to its structural root: a life without focus. The short sentence closes the argument like a final hammer blow—clean and forceful.",
    },
    {
      zh: "难道这首深入人心的歌曲，不是在讲我刚才讲过的道理吗？因为有太阳，因为有月亮，你把天地放在心中，你才会获得某种淡定的宽广。",
      en: "Isn't this deeply moving song talking about the very principles I just discussed? Because there is the sun, because there is the moon, when you hold heaven and earth in your heart, you gain a certain calm breadth.",
      noteZh: "先用反问把流行歌词拉回自己的论证轨道，再用“因为有太阳，因为有月亮”的排比把天地意象铺开，让抽象的道理借大众熟悉的旋律落地，亲切而不失气势。",
      noteEn: "A rhetorical question pulls a pop lyric back onto the argument's track, then the parallel 'because there is the sun, because there is the moon' unfolds the imagery of heaven and earth. Abstract principle lands through a melody the audience already knows—warm yet forceful.",
    },
  ],
  "2023-xiong-debate-duel": [
    {
      zh: "我认为辩论可以帮我们活跃思维锻炼口才，但是跟真理没有关系。因为真理它就在那里，不因为你辩或者不辩而增减。",
      en: "I believe debate can help us stimulate thinking and hone eloquence, but it has nothing to do with truth. Because truth is simply there, it neither increases nor decreases whether you debate or not.",
      noteZh: "先承认辩论的实用价值，再一刀切断它与真理的关联，构成让步转折。后半句把真理拟作恒定不动之物，用“不增不减”收束，立场干净利落，也为反方立论划出边界。",
      noteEn: "It first concedes debate's practical value, then severs its link to truth—a concessive turn. Truth is figured as something fixed, closed by 'neither increases nor decreases,' drawing a clean boundary for the negative case.",
    },
    {
      zh: "就在微博上我们不是看到真理被辩明，而是谣言对真理的逆袭。",
      en: "On Weibo, we do not see truth being clarified through debate, but rather rumors counterattacking truth.",
      noteZh: "用“不是……而是……”的对比句式翻转对方预期，把抽象的“真理越辩越明”落到微博这一具体场景。“逆袭”一词带竞技色彩，让谣言反压真理的画面骤然生动，攻击性强而不失形象。",
      noteEn: "The 'not…but…' construction overturns the opponent's expectation, grounding an abstract claim in the concrete arena of Weibo. 'Counterattacking' lends a competitive vividness, making rumors overpowering truth a striking image.",
    },
    {
      zh: "当你看到不同的声音，当你发现不一样的意见，你要走进真理，最重要的不是辩论，而是聆听。",
      en: "When you see different voices, when you discover different opinions, to approach truth, the most important thing is not debate, but listening.",
      noteZh: "两个“当你”排比铺陈情境，节奏层层推进，最后以“不是辩论，而是聆听”落点，把整场辩论的价值主张压缩成一句可记住的口号，情感与论点同时到位。",
      noteEn: "Two parallel 'when' clauses build rhythm and scene, landing on 'not debate, but listening.' The whole case is compressed into one memorable slogan, delivering argument and emotion at once.",
    },
  ],
  "2023-xiong-hand-in-hand": [
    {
      zh: "合作性的人，他所关心的不是存量的划分，而是增量的创造。它所紧盯的不是眼前的现实，而是未来的可能。",
      en: "A collaborative person cares not about dividing the existing stock, but about creating incremental value. What he fixes his eyes on is not the reality before him, but the possibilities of the future.",
      noteZh: "用两组“不是……而是……”构成对偶排比，把“存量/增量”“现实/可能”两对概念并置，一句话就把合作型的价值取向讲透，节奏干净，便于记忆。",
      noteEn: "Two parallel 'not... but...' constructions set 'stock vs. increment' and 'reality vs. possibility' side by side, defining the collaborative orientation in a single crisp, memorable stroke.",
    },
    {
      zh: "圣堂之所以是圣堂，在于他有这样的雅量、胸襟和力气，而让所有的一切都可以与自己携手。",
      en: "The reason the sacred Tang is sacred lies in its such magnanimity, breadth of mind, and strength, allowing all things to join hands with itself.",
      noteZh: "以“之所以……在于……”的因果句式收束长安段落，“雅量、胸襟和力气”三词递进，把开放从道德姿态提升为一种实力，回扣全篇“携手”主题。",
      noteEn: "The causal 'the reason... lies in...' frame closes the Chang'an passage, while the triad 'magnanimity, breadth of mind, and strength' elevates openness from a moral stance to a form of power, echoing the speech's theme.",
    },
    {
      zh: "携手不仅仅关乎手拉起手，而关乎眼光，能不能看到更大的版图和更大的语境。",
      en: "Joining hands is not merely about hand holding hand, but about vision—whether one can see a larger map and a larger context.",
      noteZh: "用“不仅仅……而……”完成语义升格，把“携手”从动作转译为“眼光”，并以“版图”“语境”两个空间隐喻收尾，为结尾的“抵达”埋下伏笔。",
      noteEn: "The 'not merely... but...' turn upgrades the meaning of joining hands from gesture to vision, and the spatial metaphors 'map' and 'context' plant the seed for the closing image of arrival.",
    },
  ],
  "2023-xiong-poetry": [
    {
      zh: "告知是选择的后果嘛。就好像大家现在在我们的背后看到一个硕大的屏幕，屏幕呈现了你一些东西，但同时它遮挡了屏幕之后的世界嘛。所以告知与遮挡是同时发生的。",
      en: "Informing is a consequence of selection. Just as you now see a huge screen behind us; the screen presents something to you, but at the same time it blocks the world behind the screen. So informing and obscuring happen simultaneously.",
      noteZh: "用现场大屏幕作比，把“告知即遮挡”的抽象命题瞬间具象化，让听众抬头即见，论证与场景合一，说服力极强。",
      noteEn: "Using the on-site screen as a metaphor, it instantly concretizes the abstract proposition that 'informing is obscuring,' letting the audience see it by looking up, merging argument and scene with strong persuasive force.",
    },
    {
      zh: "我揣度来揣度去，我发现这根本不是个逻辑问题，这是一个情绪感受。你有没有可能调动你的身躯，把它放到别人的灵魂旁边去，看他的世界和他在世界中邂逅的挑战？",
      en: "I've pondered back and forth and found that this is not a logical issue at all; it's an emotional feeling. Can you possibly transport your body next to someone else's soul to see their world and the challenges they encounter in the world?",
      noteZh: "先否定逻辑、转向情绪，再用“把身躯放到别人灵魂旁边”的奇崛想象发出反问，逼听众换位共情，完成论证转折。",
      noteEn: "It first denies logic and turns to emotion, then uses the striking image of 'transporting your body next to someone else's soul' to pose a rhetorical question, forcing the audience into empathy and completing the argumentative turn.",
    },
    {
      zh: "三年时间足够让生怕这种情绪注入你的骨髓。所以别去怪人心变得复杂，是他们的心上有一条三年未曾痊愈的伤疤。",
      en: "Three years are enough to inject this emotion of fear into your marrow. So don't blame human hearts for becoming complicated; it's that they have a scar on their hearts that hasn't healed in three years.",
      noteZh: "“注入骨髓”与“未痊愈的伤疤”两个身体化比喻叠加，把时代创伤写得可感可触，并为“生怕”提供集体语境，情感落点沉重有力。",
      noteEn: "The two embodied metaphors—'injected into marrow' and 'unhealed scar'—stack together to make the era's trauma palpable and provide a collective context for 'fear,' landing with heavy emotional force.",
    },
  ],
  "2023-xiong-social-clock": [
    {
      zh: "本来宽广无垠的生命竟然霎时间变成了一条窄窄的单行道，而所谓的人生居然沦为了一个定点打卡的机械过程。",
      en: "Life, originally vast and boundless, suddenly becomes a narrow one-way street, and so-called life is reduced to a mechanical process of clocking in at fixed points.",
      noteZh: "用“宽广无垠”与“窄窄的单行道”形成空间对比，再以“定点打卡的机械过程”强化异化感，比喻层层递进，把社会时钟对生命的压缩写得触目惊心。",
      noteEn: "The spatial contrast between 'vast and boundless' and 'a narrow one-way street,' reinforced by 'a mechanical process of clocking in at fixed points,' creates a layered metaphor that vividly captures how the social clock compresses life.",
    },
    {
      zh: "伟大的人文典籍就是这样，他永远能够隔着千百年的光阴，给现实中的你一个暖暖的拥抱。",
      en: "Great humanistic classics are like this: they can always reach across thousands of years to give you a warm embrace.",
      noteZh: "将抽象的人文典籍拟人化为跨越时空的拥抱者，用“千百年的光阴”与“暖暖的拥抱”形成时间与温度的张力，情感落点温暖而有力，直接回应了前文“与己为敌”的孤独。",
      noteEn: "By personifying abstract classics as an embracer across time, the line creates tension between 'thousands of years' and a 'warm embrace,' delivering an emotional payoff that directly answers the loneliness of being at war with oneself.",
    },
    {
      zh: "冲突中的情绪其实是一把把钥匙。如果你能握住这把钥匙，抓住情绪的锁链往前面拽，往前面拽，拽到这个情绪锁链的尽头处，你就会发现它连接着你真实的热望，由衷的自己，自己特别在意的那些在乎。",
      en: "Emotions in conflict are actually keys. If you can grasp this key, grab the chain of emotion and pull forward, pull to the end of the chain, you will find it connects to your true aspirations, your heartfelt self, the things you deeply care about.",
      noteZh: "以“钥匙”和“锁链”的比喻将情绪重构为探索自我的工具，重复“往前面拽”形成动作的延展感，引导听众跟随意象抵达“真实的热望”，把抽象的内观方法具象为可操作的画面。",
      noteEn: "The metaphors of 'key' and 'chain' reframe emotion as a tool for self-discovery, while the repeated 'pull forward' creates a sense of extended action, guiding listeners through a concrete image to 'true aspirations' and making inner observation tangible.",
    },
  ],
  "2023-xiong-sunrise": [
    {
      zh: "日照金山是太阳把自己的光辉借给了雪山，于是雪山顶上那个澄澈的白，你突然变成了辉耀万方的金黄。",
      en: "'Sunlight on the golden mountain' is the sun lending its glory to the snow mountain, so the clear white on the peak suddenly turns into radiant gold.",
      noteZh: "用“借”字把自然现象写成一场馈赠，赋予雪山人格与温度；“澄澈的白”到“辉耀万方的金黄”是色彩的骤变，也是情绪的骤亮，为全篇“治愈”主题定下视觉基调。",
      noteEn: "The verb 'lend' turns a natural phenomenon into a gift, giving the mountain personality and warmth; the shift from 'clear white' to 'radiant gold' is a sudden change of color and of mood, setting the visual key for the whole theme of healing.",
    },
    {
      zh: "生怕不会被解决，只能被新的美好治愈。",
      en: "Fear cannot be resolved; it can only be replaced by new beauty.",
      noteZh: "一句短促的判断句，用“不会被解决”与“只能被治愈”构成对举，把抽象的“生怕”与具体的“美好”直接对撞，语气斩截，是全文论证的支点。",
      noteEn: "A short, decisive judgment: 'cannot be resolved' is set against 'can only be replaced,' colliding the abstract 'fear' with concrete 'beauty.' The clipped tone makes it the pivot of the whole argument.",
    },
    {
      zh: "这些层层叠叠的美好，像雪一样落在你的身上，最终他们合力来治愈各位，不管你是在爱情中还是生活中。",
      en: "These layers upon layers of beauty fall on you like snow, and ultimately they join forces to heal you, whether in love or in life.",
      noteZh: "“层层叠叠”与“像雪一样落下”把前文罗列的美好收束成一个温柔的比喻，“合力”二字点出治愈不是单点奇迹而是累积，结尾的“不管……还是……”把范围从爱情扩至生活，收得开阔。",
      noteEn: "'Layers upon layers' and 'fall like snow' gather the previously listed beauties into one gentle metaphor; 'join forces' shows healing as accumulation rather than a single miracle, and the closing 'whether... or...' widens the scope from love to life.",
    },
  ],
  "2023-xiong-voice-thinking": [
    {
      zh: "一群人在既定的规则当中，有秩序的争吵。",
      en: "A group of people arguing in an orderly manner within established rules.",
      noteZh: "用“有秩序的争吵”这一矛盾修辞，把辩论的日常偏见（吵架）与规则文明并置，一句话完成去污名化，也为后文“拓展心智”埋下张力。",
      noteEn: "The oxymoron 'orderly arguing' sets the everyday prejudice against debate side by side with rule-bound civility, rehabilitating it in one stroke and planting the tension that the later 'expanding the mind' argument will resolve.",
    },
    {
      zh: "与其说我们是在为法海辩护，不如说我们是在为所有文学与艺术的真的生命力量在做辩解。",
      en: "Rather than saying we are defending Fahai, we are defending the true life force of all literature and art.",
      noteZh: "以“与其说……不如说”完成论证跃升：从替一个反派角色辩护，抬升到为文学冲突的生命力辩护，把具体辩题变成认知边疆的宣言，是全篇最有力的转折。",
      noteEn: "The 'rather than... we are' construction performs the argument's leap: from defending a villain to defending the life force of literary conflict, turning a concrete motion into a manifesto for the cognitive frontier—the speech's strongest turn.",
    },
    {
      zh: "你依旧迷茫、痛苦、焦虑，但你容易达观。你突然懂了张爱玲的那句话，叫因为懂得，所以慈悲。",
      en: "You are still confused, pained, anxious, but you can more easily be broad-minded. You suddenly understand Zhang Ailing's words: 'Because I understand, I am compassionate.'",
      noteZh: "先承认痛苦不减，再用“但”转折出达观，避免廉价乐观；末句借张爱玲名言收束，把换位思考的情感落点凝成一句可记诵的慈悲。",
      noteEn: "It first concedes that pain is not lessened, then turns on 'but' toward broad-mindedness, avoiding cheap optimism; the closing quote from Zhang Ailing crystallizes the emotional payoff of perspective-taking into a memorable compassion.",
    },
  ],
  "2023-xiong-yunnan": [
    {
      zh: "舞蹈这件事不是一个人的放纵，而是与神灵在做沟通。",
      en: "Dancing is not self-indulgence but communication with the gods.",
      noteZh: "用“不是……而是……”的对比句式，把舞蹈从个人宣泄提升为与神灵沟通的仪式，一句话立住了杨丽萍艺术观的根基，也为后文“万物有灵”埋下伏笔。",
      noteEn: "The 'not... but...' contrast lifts dance from personal release to a ritual of communion with the gods, grounding Yang Liping's artistic creed in a single line and foreshadowing the 'all things have spirits' motif.",
    },
    {
      zh: "那些年她特立独行，她活成一道孤立的光。",
      en: "In those years, she was unconventional, living as an isolated light.",
      noteZh: "“孤立的光”是全文最凝练的比喻：既写出她与群舞、芭蕾潮流格格不入的孤独，又把这份孤独转化为照亮他人的光源，短句收束，情感落点极稳。",
      noteEn: "'An isolated light' is the speech's most condensed metaphor: it captures her solitude against the tide of group dance and ballet while turning that solitude into a source of illumination, closing the passage with a firm emotional landing.",
    },
    {
      zh: "被自然洗过的人才是真人。不是吗？被自然洗过的心方是真心。",
      en: "Only those washed by nature are true human beings. Isn't it true? Only a heart washed by nature is a true heart.",
      noteZh: "“洗过”把自然写成净化的仪式，两组排比加反问层层递进，从“人”推到“心”，句式短促有力，是全篇情感与论证的双重高潮。",
      noteEn: "'Washed' turns nature into a rite of purification; the parallel structures and rhetorical questions build from 'person' to 'heart,' and the short, forceful cadence makes this the emotional and argumentative climax of the whole speech.",
    },
  ],
  "2023-xiong-zen": [
    {
      zh: "而这些问题，这些召唤——你到底爱什么、恨什么、想要什么、绝不能错过什么、什么东西让你由衷的遗憾、而什么东西让你由衷向往的东西——值得你跟随着你自己情绪的那个线头，向上去找，向上去找。",
      en: "And these questions, these callings—what do you truly love, what do you hate, what do you want, what must you never miss, what makes you sincerely regret, and what makes you sincerely yearn for—are worth following the thread of your own emotions upward to find, upward to find.",
      noteZh: "用一连串排比追问逼出内心真正的渴望，再用“情绪的线头”这一比喻把抽象的内省变成可操作的线索，重复“向上去找”强化行动感，情感层层递进。",
      noteEn: "A series of parallel questions forces out true inner desires, then the metaphor of the 'thread of emotions' turns abstract introspection into a tangible clue; the repetition of 'upward to find' reinforces the call to action, building emotional momentum.",
    },
    {
      zh: "一个人不知道他的热爱，在本质上反映出一个人对自己非常陌生。",
      en: "A person not knowing their passion essentially reflects that they are very unfamiliar with themselves.",
      noteZh: "用“陌生”定义“不知道热爱”，把常见的迷茫翻转成自我关系的疏离，判断干脆有力，为后文“回到真心”的呼吁提供了逻辑支点。",
      noteEn: "By defining 'not knowing one's passion' as being 'unfamiliar with oneself,' the speaker flips common confusion into a matter of self-alienation. The crisp judgment provides a logical anchor for the later call to 'return to the true mind.'",
    },
    {
      zh: "当我焦灼这些事情的时候，我关闭我的手机，我把我的主要的注意力向内收敛，去阅读我最近的情绪：什么事情让我最近极为开心，什么事情让我最近极为的失落。",
      en: "When I'm anxious about these things, I turn off my phone, converge my main attention inward, and read my recent emotions: what has made me extremely happy recently, what has made me extremely lost recently.",
      noteZh: "以“关闭手机”“向内收敛”“阅读情绪”三个具体动作，把“应无所住”的抽象禅理落为可模仿的日常实践，真诚的自我暴露消解了说教感。",
      noteEn: "Three concrete actions—'turn off my phone,' 'converge attention inward,' and 'read my emotions'—ground the abstract Zen idea of 'non-dwelling' in imitable daily practice. The honest self-disclosure dissolves any preachiness.",
    },
  ],
  "2023-xuanxue-1": [
    {
      zh: "结构是一个抽象的词，说起来简单，机理的阐释是需要下功夫的，很难几分钟之内把一个抽象而宏大的概念要勾连起现实背景解释，很难。",
      en: "Structure is an abstract word—easy to say, but explaining the mechanism requires effort. It's very hard to connect an abstract and grand concept to real-world background within a few minutes.",
      noteZh: "先承认“结构”一词的抽象，再用“说起来简单／需要下功夫”的对照把评委的评判标准摆上台面：不是概念不够深，而是阐释成本被低估。重复“很难”形成节奏，落点在“勾连现实背景”，把抽象与具体的张力说透。",
      noteEn: "It concedes the abstraction of 'structure,' then contrasts 'easy to say' with 'requires effort,' putting the judging standard on the table: the concept isn't shallow, the cost of explanation is underestimated. The repeated 'very hard' builds rhythm, landing on 'connect to real-world background.'",
    },
    {
      zh: "这不是方法，这是世界观。你像模像样就是做自己、找自我、探寻自己的内心，拜托，至少给我一个可以持操一点的方法论。",
      en: "This is not a method; it's a worldview. You pretend to say 'be yourself, find yourself, explore your inner self'—come on, at least give me a slightly more operable methodology.",
      noteZh: "用“不是……这是……”的判断句一刀切开方法与世界观，随即以排比复述对方的空洞口号，再用“拜托”的口语转折把讽刺推到顶点。修辞上先立标准再拆台，让“解脱之道”失去可操作性。",
      noteEn: "A 'not… but…' judgment severs method from worldview, then a parallel list mimics the opponent's empty slogans, and 'come on' pushes the irony to its peak. It sets the standard first, then dismantles it, stripping the 'path to liberation' of operability.",
    },
    {
      zh: "认命是把你自己镶嵌到一个更宏大的世界秩序当中，而在这个秩序当中你终于可以豁免掉自己的责任。",
      en: "Accepting fate is embedding yourself into a grander world order, and in this order you can finally exempt yourself from responsibility.",
      noteZh: "用“镶嵌”这一空间化比喻把抽象的“认命”变成可感的动作，再以“终于可以豁免”点出情感落点：解脱不是成功，而是卸责。比喻与转折合一，把全场的价值主张收束成一句可记住的话。",
      noteEn: "The spatial metaphor 'embedding' turns abstract 'accepting fate' into a tangible act, and 'finally exempt yourself' delivers the emotional landing: liberation is not success but release from blame. Metaphor and turn combine to compress the whole case into one memorable line.",
    },
  ],
  "2023-xuanxue-2": [
    {
      zh: "仪式的本质是分享，分享是越分越多，占有是越占越少。",
      en: "The essence of ritual is sharing; sharing increases with sharing, possession decreases with possession.",
      noteZh: "用对比句式揭示仪式与占有的本质差异，将抽象概念具象化，为后续论证超越性奠定基础，语言凝练有力。",
      noteEn: "This contrastive sentence reveals the essential difference between ritual and possession, concretizing abstract concepts and laying the foundation for the subsequent argument on transcendence. The language is concise and powerful.",
    },
    {
      zh: "这个困境是他不努力造成的吗？这个困境是他不努力造成的吗？",
      en: "Is this predicament caused by their lack of effort? Is this predicament caused by their lack of effort?",
      noteZh: "连续反问形成强烈排比，以具体事例直击对方论点核心，情感与逻辑双重施压，引发听众共鸣与反思。",
      noteEn: "The consecutive rhetorical questions form a strong parallelism, directly attacking the core of the opponent's argument with concrete examples. It applies both emotional and logical pressure, arousing the audience's empathy and reflection.",
    },
    {
      zh: "当这一代的年轻人面对着孔一己的困境的时候，我最后拥抱一下玄学，我觉得你要打的是这种委屈感。",
      en: "When this generation of young people faces the predicament of Kong Yiji, I finally embrace metaphysics. I think what you want to hit is this sense of grievance.",
      noteZh: "借用孔乙己的文学意象，将当代青年的困境具象化，并以“拥抱玄学”的动作传递无奈与自嘲，情感落点鲜明。",
      noteEn: "By borrowing the literary image of Kong Yiji, it concretizes the predicament of contemporary youth and conveys helplessness and self-mockery through the action of 'embracing metaphysics,' creating a vivid emotional landing point.",
    },
  ],
  "2023-yang-guifei": [
    {
      zh: "在臣的眼中，那是无数前提、无数机缘、无数因果如此密密匝匝拧成的一条纤细的死线。",
      en: "In my eyes, it is countless preconditions, countless chances, countless causes and effects tightly twisted into a thin, fragile thread of death.",
      noteZh: "用“无数前提、无数机缘、无数因果”的排比层层累积，再以“密密匝匝拧成”收束，最后用“纤细的死线”形成强烈反差，将荔枝背后庞大而脆弱的因果链具象化，极具冲击力。",
      noteEn: "The parallel structure of 'countless preconditions, chances, causes and effects' builds up layer by layer, then converges with 'tightly twisted,' and finally contrasts sharply with 'a thin, fragile thread of death.' This vividly concretizes the vast yet fragile chain of causation behind the lychee, creating a powerful impact.",
    },
    {
      zh: "人可以死，长安的荔枝绝不能停。",
      en: "People may die, but the lychees for Chang'an must never stop.",
      noteZh: "短句对仗，以“人死”与“荔枝不停”形成极端对比，凸显权力意志的冷酷与荒诞，语言简洁有力，情感落点沉重。",
      noteEn: "The short, antithetical sentence contrasts 'people may die' with 'lychees must never stop,' highlighting the coldness and absurdity of power. The language is concise and forceful, with a heavy emotional impact.",
    },
    {
      zh: "这刚硬般很久的爱恋不过只是一枚暗恋的荔枝。",
      en: "This love, as hard as iron and long-lasting, is nothing but a lychee of secret love.",
      noteZh: "比喻收束全篇，将“刚硬般很久的爱恋”比作“一枚暗恋的荔枝”，既呼应前文荔枝的象征，又以“暗恋”双关点破虚幻，余味悠长。",
      noteEn: "This metaphor concludes the piece, comparing 'love as hard as iron and long-lasting' to 'a lychee of secret love.' It echoes the lychee symbol and uses the pun on 'secret love' to reveal the illusion, leaving a lingering aftertaste.",
    },
  ],
  "2023-zhan-xi-duel": [
    {
      zh: "人生的竞技恐怕也从来不是战胜自己，而是和自我和解，可是没有赢过的人不配谈自我和解。",
      en: "The competition of life is perhaps never about defeating oneself, but about reconciling with oneself. However, those who have never won are not qualified to speak of self-reconciliation.",
      noteZh: "先立后破：把“和解”抬为终点，又用“没赢过的人不配谈”一刀切回竞技的残酷前提，转折短促有力，收束全篇且留下情感余震。",
      noteEn: "It sets reconciliation up as the endpoint, then cuts back with 'those who have never won are not qualified'—a sharp turn that restores competition's harsh premise and ends the speech on an emotional aftershock.",
    },
    {
      zh: "竞技里面不是输家天然被苛责，是菜的人被苛责。一个人怎么不菜？只有在输赢当中才能学会练习",
      en: "In competition, it's not that losers are naturally blamed—it's the weak who are blamed. How does one avoid being weak? Only through winning and losing can one learn to practice.",
      noteZh: "用“输家/菜的人”的重新定义拆掉对方的前提，再以反问逼出“输赢是练习的唯一入口”，口语短句连环推进，论证节奏极快。",
      noteEn: "It dismantles the opponent's premise by redefining 'loser' as 'the weak,' then uses a rhetorical question to force the claim that wins and losses are the only entry to practice—rapid, colloquial, relentless.",
    },
    {
      zh: "自我从来都是一个不断被形塑，不断敞开，不断变化的流动的过程，而永远不是一个终点。",
      en: "The self is always a fluid process, constantly being shaped, constantly opening up, constantly changing—never a destination.",
      noteZh: "三个“不断”构成排比，把“自我”从名词改写成动词性的流动过程，直接瓦解“战胜自我”的静态靶子，是全场比喻论证的支点。",
      noteEn: "Three parallel 'constantly' phrases rewrite the self from a noun into a fluid process, dissolving the static target of 'defeating the self'—the fulcrum of the whole metaphorical argument.",
    },
  ],
  "2024-alternative-life": [
    {
      zh: "对方只是告诉我，这个世界上有的人注定无法省力，没有告诉我：像大多数人一样，你就能省力。",
      en: "The other side has only told me that some people in this world are destined not to have an easy path. They have not told me that being like most people will make your path easier.",
      noteZh: "这句用“只是……没有……”的对照，把对方的举证责任一刀切开：承认例外存在，不等于证明通则成立。短句收尾干脆，反问的锋芒藏在陈述里。",
      noteEn: "The parallel \"only told me... have not told me\" cuts the opponent's burden of proof cleanly: admitting exceptions exist is not proving the rule. The clipped ending hides a question inside a statement.",
    },
    {
      zh: "可是你这个时候穿着这双鞋合脚，是因为它是你的码，不是因为它算出来的均码。",
      en: "But the shoe fits you because it is your size, not because it was calculated as a universal size.",
      noteZh: "用“鞋”与“均码”的日常比喻，把抽象的从众概率落到身体感受上。合脚与否只能由穿鞋的人判断，这一句因此把“大众选择”的合理性悄悄反转成个人尺度。",
      noteEn: "The everyday image of a shoe and a \"universal size\" grounds abstract probability in bodily feeling. Only the wearer can tell if it fits, so the line quietly turns the authority of the majority into a personal measure.",
    },
    {
      zh: "人不是因为他自己特别、不平凡，才有资格去选自己的路；而是因为我做了选择，我才活成了我自己。",
      en: "A person does not earn the right to choose their own path by already being special or extraordinary. It is because I made the choice that I became myself.",
      noteZh: "先否定“资格论”，再用“因为……才……”给出正面命题，因果方向被彻底调转：不是先特别才有资格选，而是选了才成为自己。句式对称，落点有力。",
      noteEn: "It first rejects the \"qualification\" logic, then states the positive case with \"because... that...\", reversing the causal arrow: one does not choose because one is special; one becomes oneself because one chose. Balanced syntax, strong landing.",
    },
  ],
  "2024-bouquet": [
    {
      zh: "在善园街的路口，我见到他的第一刻，我知道我完蛋了，因为爱是自由意志的沉沦。",
      en: "At the intersection of Shanyuan Street, the first moment I saw him, I knew I was doomed, because love is the sinking of free will.",
      noteZh: "用“完蛋了”的口语化表达制造情感落差，随即以“爱是自由意志的沉沦”点题，将个人瞬间升华为对爱情本质的哲学概括，短促有力，令人过耳不忘。",
      noteEn: "The colloquial 'I was doomed' creates an emotional drop, immediately followed by 'love is the sinking of free will,' elevating a personal moment into a philosophical insight about love. Brief and powerful, it lingers.",
    },
    {
      zh: "奖项可以刻在奖杯上，可是爱人的名字只能刻在我心里。",
      en: "Awards can be engraved on trophies, but the name of a lover can only be engraved in my heart.",
      noteZh: "通过“奖杯”与“心”的对比，将抽象的爱情记忆具象化，反驳“曾经拥有就够”的论调，强调爱的不可替代与内在性，比喻精警而深情。",
      noteEn: "By contrasting 'trophies' with 'the heart,' the speaker concretizes abstract memories of love, rebutting the claim that 'having had it is enough' and stressing love's irreplaceability and interiority. The metaphor is sharp and tender.",
    },
    {
      zh: "一段美好的感情，会衬得你往后的人生满是荒漠。",
      en: "A beautiful relationship will make the rest of your life seem like a desert.",
      noteZh: "以“荒漠”比喻失去美好感情后人生的荒芜感，形象地表达了遗憾的持久与深刻，为后文“知足”的转折蓄势，修辞极具张力。",
      noteEn: "The desert metaphor vividly conveys the barrenness of life after losing a beautiful relationship, expressing the lasting depth of regret and setting up the later turn to 'contentment.' The rhetoric is full of tension.",
    },
  ],
  "2024-competition-self": [
    {
      zh: "竞技体育看上去最像是这个世界上最标准的有限游戏。它有规则，它有裁判，它有底线，它有比分。可是它不该只是有限游戏。",
      en: "Competitive sport looks like the most standard finite game in the world. It has rules, referees, boundaries, a score. But it should not be only a finite game.",
      noteZh: "先用四个短句排比，把竞技体育的“有限”特征钉死：规则、裁判、底线、比分，节奏紧凑，几乎不容反驳。紧接着一个“可是”急转，用“不该只是”把论辩重心从“是什么”推向“应当是什么”，为后文的价值升华留出空间。",
      noteEn: "Four short parallel clauses nail down the “finite” features of sport — rules, referees, boundaries, score — in a tight, almost unanswerable rhythm. Then a single “but” pivots sharply: “should not be only” shifts the argument from what sport is to what it ought to be, opening room for the value claim that follows.",
    },
    {
      zh: "竞技体育有多少不可控，有多少「既生瑜，何生亮」的故事。可是为什么伟大的对手们，他们最后不是彼此仇恨，而是惺惺相惜？",
      en: "Competitive sport is full of things beyond our control, full of stories of “why must Zhou Yu exist, if Zhuge Liang exists?” And yet why do great rivals end up not hating each other, but recognising something of themselves in each other?",
      noteZh: "借“既生瑜，何生亮”这一典故，把竞技中“既生我何生他”的宿命感一语道尽，文化共鸣极强。随后用“不是……而是……”的反问收束，把仇恨与惺惺相惜对举，逼听众自己得出答案，比直接断言更有说服力。",
      noteEn: "The classical allusion condenses the fatalism of rivalry — “why must he exist, if I do?” — into a single resonant phrase. The rhetorical question then sets hatred against mutual recognition in a “not… but…” frame, letting the audience supply the answer themselves, which persuades more than assertion would.",
    },
    {
      zh: "他们证明的是，人可以战胜伤病，战胜质疑，战胜癌症；人可以超越历史的仇恨，人甚至可以超越输赢。",
      en: "They show that a person can overcome injury, overcome doubt, overcome cancer; that a person can rise above historical hatred; that a person can even rise above winning and losing.",
      noteZh: "三个“战胜”连用构成排比，从伤病、质疑到癌症层层加码，情绪逐步推高；再以“超越”递进到历史仇恨与输赢，格局由个人身体扩展到人类价值。末句“甚至超越输赢”正面回应辩题，是全篇的论点落点。",
      noteEn: "Three “overcome” clauses build in parallel, escalating from injury to doubt to cancer and lifting the emotional pitch. “Rise above” then widens the frame from the individual body to historical hatred and finally to winning and losing itself — a direct answer to the motion and the speech's argumentative landing point.",
    },
  ],
  "2024-laoyou-xi-1": [
    {
      zh: "如果你希望纠正一个行为，最坏的方法就是否认这个行为的真实性。",
      en: "If you want to correct a behavior, the worst method is to deny the authenticity of this behavior.",
      noteZh: "以悖论式判断句立论：纠正行为反而要先承认它，把常识倒转，制造论证张力，也为后文“承认打游戏快乐”铺路。",
      noteEn: "A paradoxical thesis: to correct a behavior, one must first acknowledge it. This inverts common sense, creates argumentative tension, and paves the way for admitting that gaming is genuinely pleasurable.",
    },
    {
      zh: "因为当小孩发在打游戏那一刻他体会到了快乐的时候，他就不相信你了，他就知道你在骗他，你整个的戒网瘾的途径全部都会崩塌。",
      en: "Because when the child feels happiness at the moment of playing games, he will not believe you, he will know you are lying to him, and your entire path of curing internet addiction will collapse.",
      noteZh: "用“崩塌”这一形象化收束，把抽象论证落到亲子信任的具体场景：否认快乐会反噬说服者自身，因果链清晰有力。",
      noteEn: "The vivid word 'collapse' grounds an abstract argument in a concrete parent-child scene: denying pleasure backfires on the persuader, and the causal chain lands with force.",
    },
    {
      zh: "真和假的问题是优先于一切道德判断的事实判断的问题。",
      en: "The question of true and false is a factual judgment that takes priority over all moral judgments.",
      noteZh: "以“优先于”确立层级，把真假问题抬到道德评判之前，是整场立论的核心命题，句式凝练，适合作为结辩的定调句。",
      noteEn: "By asserting priority, it places the true/false question above moral judgment—the core proposition of the whole case, stated in a compact sentence that sets the closing tone.",
    },
  ],
  "2024-laoyou-xi-2": [
    {
      zh: "因为过得很苦的人只要一丝乐就能填满了，所以我们不放过生活中任何细小的琐碎的，即便要攻击别人的快乐，因为稍稍攻击一下我就变得开心起来了吗？",
      en: "Because for those who suffer greatly, even a trace of joy can fill them up. So we don't let go of any tiny, trivial moments in life—even if it means attacking others' happiness, because a slight attack makes me happy?",
      noteZh: "用反问句将“乐子人”的快乐解构为代偿：先承认苦，再揭示攻击他人只是填补空虚的廉价手段，逻辑层层递进，情感落点尖锐。",
      noteEn: "The rhetorical question deconstructs the joker's happiness as compensation: first acknowledging suffering, then revealing that attacking others is a cheap way to fill emptiness. The logic builds layer by layer with a sharp emotional landing.",
    },
    {
      zh: "快乐本质上就是一种想象。所以我昨天想了好久什么是快乐，因为我这两年过得超不快乐，然后我就想我们队里面有谁过得特别快乐，所以我就不发言嘛。",
      en: "Happiness is essentially an imagination. So yesterday I thought for a long time about what happiness is, because I've been extremely unhappy these past two years. Then I wondered who in our team is particularly happy, so I didn't speak.",
      noteZh: "先给出哲学判断“快乐是想象”，随即用自嘲式的个人经历拉回现场，形成抽象与具体的张力，让听众在笑声中反思快乐的主观性。",
      noteEn: "It first offers a philosophical judgment—'happiness is imagination'—then pulls back to the scene with a self-deprecating personal anecdote, creating tension between abstract and concrete, making the audience reflect on the subjectivity of happiness through laughter.",
    },
    {
      zh: "为什么痛苦应该被看见？我们不应该戴着面具苦中作乐。我过得不开心，我痛苦，所以梁秋阳我拥抱你，承认需要拥抱不羞耻。",
      en: "Why should pain be seen? We shouldn't wear masks and force joy. I'm unhappy, I'm in pain, so Liang Qiuyang, I embrace you—admitting the need for a hug is not shameful.",
      noteZh: "连续反问与直接呼告结合，将论证推向情感高潮；用“拥抱”这一具体动作打破社会对痛苦的遮掩，使“不羞耻”的宣言极具感染力。",
      noteEn: "Combining rhetorical questions with direct address, it pushes the argument to an emotional climax. The concrete act of 'embracing' breaks through society's concealment of pain, making the declaration 'not shameful' highly infectious.",
    },
  ],
  "2024-laoyou-xi-3": [
    {
      zh: "我绝对不想成为大多数，但是你让我选成为我自己，我就是没法成为我自己，这是一种我觉得可以探讨的问题。",
      en: "I absolutely don't want to become the majority, but if you ask me to choose to be myself, I just can't be myself. This is a problem I think is worth exploring.",
      noteZh: "用“绝对不想”与“没法成为”构成强烈转折，揭示现代人身份认同的困境：既抗拒从众，又无力成为自我。矛盾修辞直击人心，引发共鸣。",
      noteEn: "The sharp contrast between 'absolutely don't want' and 'just can't' reveals the modern identity dilemma: resisting conformity yet unable to become oneself. The paradoxical phrasing strikes a chord and invites reflection.",
    },
    {
      zh: "活成大多数人的样子吧，他确实会有无意义感，但是成为少数人他就会有孤独感啊，因为孤独感也是无意义感一个很重要的来源啊。",
      en: "Living like the majority does bring a sense of meaninglessness, but becoming the minority brings loneliness, because loneliness is also an important source of meaninglessness.",
      noteZh: "通过对比“无意义感”与“孤独感”，并指出孤独感也是无意义感的来源，巧妙揭示少数派同样面临精神困境，论证层次丰富，逻辑严密。",
      noteEn: "By contrasting 'meaninglessness' with 'loneliness' and noting that loneliness is also a source of meaninglessness, the speaker cleverly reveals that the minority faces its own spiritual predicament. The argument is layered and logically tight.",
    },
    {
      zh: "好的戏剧啊还真蛮有意思的，就是它满世冲突玉碎将碎但又藕断丝连牵扯不清。",
      en: "A good drama is actually quite interesting—it's full of conflict, like jade about to shatter yet still connected, entangled and unclear.",
      noteZh: "用“玉碎将碎但又藕断丝连”的比喻，形象描绘好戏剧中冲突的张力与未决状态，语言生动，意象丰富，将抽象戏剧理论具象化，极具感染力。",
      noteEn: "The metaphor of 'jade about to shatter yet still connected' vividly depicts the tension and unresolved state of conflict in good drama. The language is lively and imagery rich, making abstract dramatic theory concrete and compelling.",
    },
  ],
  "2024-public-resource": [
    {
      zh: "我们除了在过私人的生活，也在过公共的生活；我们除了是你和我，也是我们。",
      en: "We live not only private lives but public lives; we are not only you and me, but also “we”.",
      noteZh: "用“私人／公共”“你和我／我们”两组对照构成排比，把抽象的“公共性”落到身份认同上。前半句讲生活，后半句突然收束为一个人称转换，把听众从个体拉进共同体，情感落点很稳。",
      noteEn: "Two parallel contrasts — private/public, you-and-me/we — turn an abstract idea of publicness into a question of identity. The shift in pronoun lands the argument on the audience as a community rather than a crowd of individuals.",
    },
    {
      zh: "我和你看到的这个舆论市场，早已经不是一个自由市场，而是一个被普遍操纵的市场。",
      en: "The opinion market you and I see is no longer a free market; it is a pervasively manipulated market.",
      noteZh: "先复述对方“自由市场”的前提，再用“不是……而是……”一刀切开，完成论证转折。用“你和我”拉近距离，让“被操纵”的判断不像指控，而像共同处境，说服力更强。",
      noteEn: "It restates the opponent’s premise of a free market, then cuts it with a not-X-but-Y turn. The phrase “you and I” makes manipulation sound like a shared condition rather than an accusation, which strengthens the persuasion.",
    },
    {
      zh: "因为舆论场的资源如此珍贵，它在凝聚起来的时候可以做成那么多的事；但是它又如此脆弱，它又可以如此轻易地被操纵。",
      en: "The resource of public attention is so precious: when it gathers, it can accomplish so much. Yet it is also so fragile, so easily manipulated.",
      noteZh: "“珍贵／脆弱”对举，加上“如此……如此……”的重复，形成节奏上的张力。前一分句给出希望，后一分句立刻收回，正好呼应“凝聚”与“操纵”的博弈，是全篇情感与论证的收束点。",
      noteEn: "The precious/fragile pairing, reinforced by repeated “so… so…”, creates rhythmic tension. The first clause offers hope, the second withdraws it at once, mirroring the contest between gathering and manipulation — a fitting close to the argument.",
    },
  ],
  "2024-ragtag-troupe": [
    {
      zh: "我们今天看到的世界，不是因为战争、冲突太过离奇。不是。是这个剧团里面的人，他们甚至不愿意配合一场好好的演出。",
      en: "The world we see today is not unbelievable because it has wars and conflicts. No. It is because the people in this company are not even willing to cooperate for one decent performance.",
      noteZh: "先用“不是……不是……”连下两次否定，把听众的惯性归因推开，再以“是这个剧团里面的人”陡然转折，把宏大世界问题收束到“不愿配合演出”这一具体动作上，比喻与否定叠加，落点干脆。",
      noteEn: "Two quick negations sweep away the expected explanation, then a sharp turn lands the whole problem on one concrete act: refusing to cooperate. The theatre metaphor and the double denial make the pivot feel like a verdict.",
    },
    {
      zh: "可是世界终究不是剧啊。一场剧有战争、有冲突、有暴力、有流血、有爱恨情仇，精彩。可是这个世界可以被这样随意地操弄、玩弄吗？",
      en: "But the world is not a play. A play can have war, conflict, violence, blood, love and hate — exciting. But can the world be manipulated and played with like that?",
      noteZh: "先承认对方“精彩”之说，用排比罗列剧中的战争、流血、爱恨，把“精彩”推到刺眼处，再以反问“可以被这样随意地操弄、玩弄吗”收束，先扬后抑，反问逼人自省。",
      noteEn: "She grants the opponent's word “exciting,” then piles up war, blood, love and hate until the word turns ugly, and closes with a question. The concessive build makes the final rhetorical question land hard.",
    },
    {
      zh: "人类没有从这些过往的错误当中，学到真正有价值的东西，我们还在犯这些低级错误。",
      en: "Humanity has not learned anything truly valuable from its past mistakes. We are still making these elementary errors.",
      noteZh: "这是全篇反复回旋的核心句，以“过往的错误”与“低级错误”首尾呼应，把两千年环境问题、两百年疫苗阴谋论压成一句判断，短促、克制，却承担了整场反方的论证重量。",
      noteEn: "The refrain of the whole speech: past mistakes and elementary errors frame a single verdict that compresses two thousand years of environmental crisis and two centuries of vaccine conspiracy into one quiet, weight-bearing claim.",
    },
  ],
  "2024-true-love": [
    {
      zh: "如果一件事情、一个主观体验上的概念、一种抽象的感觉，是没有办法被证伪的，它就不应该被叫做谎言。",
      en: "If something — a concept rooted in subjective experience, an abstract feeling — cannot be falsified, it should not be called a lie.",
      noteZh: "用可证伪性作标尺，把「真爱是谎言」的命题直接拆掉：无法证伪的东西谈不上真假。排比式列举层层收束，逻辑干净，一句话完成概念清场。",
      noteEn: "It uses falsifiability as the yardstick and dismantles the proposition outright: what cannot be falsified cannot be true or false. The parallel list narrows to a clean logical conclusion, clearing the conceptual ground in one sentence.",
    },
    {
      zh: "还是这就是我忠诚于内心感受的冲动？又有那么多的时候，我的内心感受、冲动已经出现了，可是我出于一个工具人的理性，我出于一个经济人的理性，我选择了克制。",
      en: "Or is it the impulse of loyalty to what you feel inside? And so often, the feeling, the impulse, is already there — but out of the rationality of a tool, the rationality of homo economicus, I choose restraint.",
      noteZh: "先以反问逼出「忠诚于内心」的选项，再用「工具人」「经济人」两个并置的称呼自嘲式地揭示克制。反问与排比相接，把抽象的经济理性落到具体的自我压抑上，情感落点很准。",
      noteEn: "A rhetorical question forces the option of loyalty to feeling, then the paired labels 'a tool' and 'homo economicus' expose restraint through self-mockery. The question flows into parallelism, grounding abstract economic rationality in concrete self-suppression with a precise emotional landing.",
    },
    {
      zh: "而爱是一个爱的感觉和爱的行动不断知情合一、不断强化的过程。我不断地去质问，我为爱付出的这些行动是否有意义，慢慢地我甚至会丧失爱的能力。",
      en: "But love is a process in which feeling and action are repeatedly integrated and reinforced. If I keep questioning whether the actions I take for love are meaningful, I will slowly lose the capacity to love at all.",
      noteZh: "先给出「感觉与行动相互强化」的正向定义，再翻转出反复质问会侵蚀爱的能力，形成因果递进。把「爱是谎言」的自我实现机制说得具体可感，是全场论证的枢纽句。",
      noteEn: "It first defines love as feeling and action reinforcing each other, then reverses into how constant questioning erodes the capacity to love, building causal momentum. It makes the self-fulfilling mechanism of 'love is a lie' concrete — the hinge of the whole argument.",
    },
  ],
  "2024-wuxia-dream": [
    {
      zh: "如果所有的个人都能够得到保障，世间再无不平之事，有了不平之事永远可以找警察解决，谁要干武侠？",
      en: "If every individual is protected and there is no injustice in the world, and whenever injustice arises one can always call the police, who would engage in wuxia?",
      noteZh: "用连续假设把“太平盛世”推到极致，再以反问收束，逻辑上把武侠的存在条件反证出来：武侠之所以必要，恰因保障并不完备。",
      noteEn: "It pushes the premise of a perfectly governed world to its limit through a chain of hypotheticals, then closes with a rhetorical question, proving by negation the very condition that makes wuxia necessary.",
    },
    {
      zh: "因为永远埋下了一个因子，叫做必要的时候非常时期，会有非常手段。",
      en: "Because there is always a factor buried deep: in necessary times, in extraordinary times, there will be extraordinary means.",
      noteZh: "“因子”把武侠抽象为潜伏的社会机制，“非常时期—非常手段”的顶针式重复制造紧迫节奏，将浪漫叙事转成对权力的现实警告。",
      noteEn: "The word 'factor' abstracts wuxia into a latent social mechanism, while the anaphoric repetition of 'extraordinary times, extraordinary means' builds urgency and turns romance into a warning to power.",
    },
    {
      zh: "所有看似绵羊的人，撕开羊皮，底下都是什么？都可以是狼。",
      en: "Everyone who looks like a sheep, tear off the sheepskin, what is underneath? Can all be a wolf.",
      noteZh: "绵羊与狼的比喻承接前文“不退去爪牙”，以自问自答撕开温驯表象，把武侠精神落到普通人身上，收束有力。",
      noteEn: "The sheep-and-wolf metaphor extends the earlier image of not retracting one's claws; a self-posed question strips away docility and locates the wuxia spirit in ordinary people, ending with force.",
    },
  ],
  "2024-xi-culture": [
    {
      zh: "因为一旦形式改变，它就必然不是中华文化。",
      en: "Because once the form changes, it is necessarily no longer Chinese culture.",
      noteZh: "用“一旦……就必然……”的紧缩条件句，把“形式即内核”的立场压成一句不容退让的判断，直接封死对方“换壳保核”的退路，短促有力。",
      noteEn: "The compressed conditional \"once... necessarily...\" turns \"form is the core\" into an uncompromising verdict, closing off the opponent's escape route of \"change the shell, keep the core.\" Short and forceful.",
    },
    {
      zh: "因为中国的哲学不是按概念化，更不是按认识论、实践论这样的眼睛方式进行的。",
      en: "Because Chinese philosophy does not proceed by conceptualization, nor by epistemological or practical approaches.",
      noteZh: "以“不是……更不是……”递进否定，把西方哲学的概念化路径逐层推开，为下文“气、道无法解释”的困境埋下伏笔，是论证转折的支点。",
      noteEn: "The escalating negation \"not... nor even...\" pushes aside the Western conceptual path layer by layer, setting up the later impasse of being unable to explain qi and dao—a pivot of the argument.",
    },
    {
      zh: "它可以成为一个学科，但是他几乎抹杀了所有中国哲学内在的体验和超演习。",
      en: "It can become a discipline, but it almost erases all the inner experience and transcendence of Chinese philosophy.",
      noteZh: "先承认“可以成为学科”，再用“但几乎抹杀”急转，以让步换重击；把学科化的代价说成对内在体验的抹杀，情感落点很重。",
      noteEn: "It first concedes \"can become a discipline,\" then pivots sharply with \"but almost erases,\" trading concession for impact; framing disciplinization as erasure of inner experience gives the line real emotional weight.",
    },
  ],
  "2024-xi-label": [
    {
      zh: "我们在70后我们会说他们是改开的一代，80后我们会说是垮掉的一代，90后就会说他们是怎么的一代，然后接下来00后我们又好像要对这每一代人进行一个不同的命名。",
      en: "For the post-70s, we say they're the reform-and-opening generation; for the post-80s, we say they're the lost generation; for the post-90s, we say they're such-and-such a generation; and then for the post-00s, we seem to want to give each generation a different name.",
      noteZh: "用排比把“70后—80后—90后—00后”一路铺开，节奏紧凑，把“给每代人贴标签”说成一种近乎本能的习惯，为后文质疑标签埋下伏笔。",
      noteEn: "The parallel structure runs through post-70s, 80s, 90s and 00s in quick succession, framing labeling each generation as an almost instinctive habit and setting up the later critique.",
    },
    {
      zh: "上一代人对下一代人总有一些偏见，而下一代人又总想突破上一代人的认知，去开拓一些边界。",
      en: "The older generation always has some prejudice against the younger, while the younger generation always wants to break through the older generation's cognition and expand some boundaries.",
      noteZh: "用“偏见”与“突破”对举，把代际关系写成一场认知拉锯；后半句“开拓边界”又顺势引出“边界为何由职场定义”的反问，转折自然。",
      noteEn: "Setting 'prejudice' against 'breakthrough' turns generational relations into a tug-of-war over cognition, and 'expanding boundaries' leads naturally into the question of why the workplace defines those boundaries.",
    },
    {
      zh: "因为当你打开所有的社交平台的时候都会说00后整顿职场，那如果我没那么酷呢？如果我真的很在意职场上这份薪水呢？如果我真的很听老板的话，是不是我就不是一个典型的00后？",
      en: "Because when you open any social platform, it says post-00s are reforming the workplace. But what if I'm not that cool? What if I really care about this salary at work? What if I really listen to my boss? Does that mean I'm not a typical post-00s?",
      noteZh: "连用三个“如果我”加一个反问，把标签落到具体处境：在意薪水、听老板的话。排比层层逼近，让“不够酷”的自我怀疑变得可感，情感落点很实。",
      noteEn: "Three 'what if' clauses plus a rhetorical question ground the label in concrete situations—caring about salary, obeying the boss. The escalating parallelism makes the self-doubt of not being 'cool enough' tangible.",
    },
  ],
  "2024-xi-reconcile": [
    {
      zh: "佛祖说了一句说：一体两心。那只猴子就是孙悟空的心。",
      en: "The Buddha said: 'One body, two minds.' That monkey is Sun Wukong's mind.",
      noteZh: "用佛典式四字判词收束真假美猴王的悬念，把外部对手骤然翻转为内心投影，短句斩截，为全篇“自我对抗”立下隐喻支点。",
      noteEn: "A four-character Buddhist verdict closes the mystery and suddenly turns an external rival into an inner projection—terse and decisive, it anchors the whole speech's metaphor of self-conflict.",
    },
    {
      zh: "这股嫌隙的力量没法排除，外化成了孙悟空的对手。",
      en: "This rift could not be dispelled and externalized into Sun Wukong's opponent.",
      noteZh: "“没法排除”与“外化”构成因果推进，把师徒嫌隙解释为对手的生成机制，抽象情绪被写成可见形象，论证由文本细读转向心理结构。",
      noteEn: "'Could not be dispelled' and 'externalized' form a causal chain, explaining the opponent as generated by the rift; an abstract emotion becomes a visible figure, moving from close reading to psychology.",
    },
    {
      zh: "自我从来都是一个不断被书写、不断敞开、不断变化的流动的过程。",
      en: "The self has always been a fluid process of constant writing, constant opening, and constant change.",
      noteZh: "三组“不断”排比叠加“流动的过程”，以节奏感对抗“做自己”的静态口号，把自我从名词改写为动词，是全篇立论的核心句。",
      noteEn: "Three 'constant' phrases pile onto 'fluid process,' using rhythm to counter the static slogan 'be yourself' and recasting the self from noun to verb—the speech's thesis sentence.",
    },
  ],
  "2024-xi-yang-duel": [
    {
      zh: "如果我们感觉到孤独，就到人多的地方去走走；如果我们失恋了，我们想自己冷静一下，就尽量不要去人多比较炸堆的地方。",
      en: "If we feel lonely, we go to crowded places; if we are heartbroken and want to calm down, we try to avoid crowded, bustling places.",
      noteZh: "用两个“如果……就……”的平行句，把抽象的“沉浸式旅游”落到孤独与失恋两种具体情绪上，让主张可感可操作，排比节奏也便于听众记住。",
      noteEn: "Two parallel 'if...then...' clauses ground the abstract idea of immersive travel in concrete feelings—loneliness and heartbreak—making the claim tangible and easy to remember through rhythm.",
    },
    {
      zh: "那个有个词叫什么苦中作乐，苦中作乐本质是苦还是乐？这点请大家审视。",
      en: "There's a phrase—what is it—'finding joy in suffering.' Is the essence of finding joy in suffering joy or suffering? Please consider this.",
      noteZh: "以反问拆解“苦中作乐”这个成语，逼听众承认被迫打卡的快乐底色仍是苦，一句话完成从“可怜”到“可悲”的论证过渡，锋利而克制。",
      noteEn: "A rhetorical question dissects the idiom 'finding joy in suffering,' forcing listeners to admit that forced check-in joy is still suffering underneath—a sharp, restrained pivot from 'pitiful' to 'tragic.'",
    },
    {
      zh: "每个人都有自己的台阶，台阶上总有人在俯视你，总有人在仰视你，但唯独平视自己的时候，才能找到真正的自己。",
      en: "Everyone has their own step. On the step, there are always people looking down on you, and always people looking up at you, but only when you look level at yourself can you find your true self.",
      noteZh: "用“台阶”作喻，俯视、仰视、平视三词排比递进，把整场关于比较与认同的争论收束成一句人生箴言，情感落点稳而有余味。",
      noteEn: "The 'step' metaphor builds a triad—looking down, looking up, looking level—condensing the whole debate over comparison and identity into a maxim with a steady, resonant emotional close.",
    },
  ],
  "2025-ai-soulmate": [
    {
      zh: "你的灵魂在哪里，你的灵魂伴侣才在哪里，不是他有没有灵魂。",
      en: "Where your soul is, that's where your soulmate is—not whether he has a soul.",
      noteZh: "这句话以顶针和对比的修辞，将灵魂伴侣的判定标准从对方转向自身，巧妙化解了对方关于AI有无灵魂的追问，把辩论焦点拉回主体性，极具思辨张力。",
      noteEn: "This line uses anadiplosis and contrast to shift the criterion of soulmate from the other to oneself, deftly deflecting the opponent's question about whether AI has a soul and pulling the debate back to subjectivity, full of speculative tension.",
    },
    {
      zh: "神话不是试探出来的，神话是选择相信出来的。",
      en: "Myths are not tested out; myths are chosen to be believed.",
      noteZh: "用“不是……是……”的对比句式，将爱情神话从实证领域划入信仰领域，以简洁有力的断言回应对方对“唯一”的质疑，为后续“信不必正”埋下伏笔。",
      noteEn: "With the contrastive 'not... but...' structure, it moves the myth of love from empirical testing to the realm of faith, responding to the opponent's challenge about 'the only one' with a concise and forceful assertion, foreshadowing the later claim that 'faith needs no proof.'",
    },
    {
      zh: "在亲密关系过程当中感受是先于定义的。",
      en: "In intimate relationships, feeling precedes definition.",
      noteZh: "这句话以哲学化的命题形式，直接点明感受先于定义的核心立场，并用后续“墙头马上”“山无陵”等古典意象佐证，使抽象论证具象化，情感与逻辑并重。",
      noteEn: "This line, in the form of a philosophical proposition, directly states the core stance that feeling precedes definition, and supports it with classical images like 'on the wall, on horseback' and 'mountains have no ridges,' making abstract argument concrete and balancing emotion with logic.",
    },
  ],
  "2025-beauty": [
    {
      zh: "不要觉得这是天性美，它本来就是一个被建构过的概念，深植于我们的脑海当中。",
      en: "Do not assume this is natural beauty. It is a constructed concept, deeply planted in our minds.",
      noteZh: "用考古证据完成一次概念反转：从“天性”到“建构”，把对方的前提直接拆掉。前半句是祈使式提醒，后半句用“深植”把建构的顽固性写出来，论证有落点。",
      noteEn: "An archaeological reversal turns 'instinct' into 'construct,' dismantling the opponent's premise. The imperative opening and the word 'deeply planted' make the constructedness feel stubborn and hard to dislodge.",
    },
    {
      zh: "是意识到，其实我们都不自由；我们只是站在不自由这道光谱之上，不同的位置上而已。",
      en: "It is realising that none of us is free; we simply stand at different points on the spectrum of unfreedom.",
      noteZh: "把“团结”从各自自由的加总，改写为对共同不自由的承认。用“光谱”这一比喻消解自由与不自由的对立，既回应对方的价值，又收束到己方立场，转折干净。",
      noteEn: "Solidarity is redefined from a sum of individual freedoms into a shared admission of unfreedom. The 'spectrum' metaphor dissolves the binary and lets her honour the opponent's value while landing on her own side.",
    },
    {
      zh: "自由不是一个奖章：不是说我今天看着你没化妆，你超脱了美，我就把这个奖章颁发给你，你从此以后是一个自由的人。",
      en: "Freedom is not a medal: it is not that I look at you today, see that you wear no make-up, decide you have transcended beauty, and award you the medal — from now on you are a free person.",
      noteZh: "用“奖章”这一具体意象反驳把自由当成一次性成就的误解，并以“没化妆”的日常场景把抽象命题落地。否定句式层层展开，节奏感强，为后文“持续的事业”蓄势。",
      noteEn: "The 'medal' image refutes freedom as a one-off achievement, while the everyday scene of wearing no make-up grounds the abstraction. Layered negation builds rhythm and sets up the later claim that freedom is an ongoing project.",
    },
  ],
  "2025-cyberbullying": [
    {
      zh: "我的主要看法和前面两位评委是一致的，但我会给出一些其他的分享和建议。",
      en: "My main view aligns with the previous two judges, but I will offer some other sharing and suggestions.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "首先我觉得这个辩题我评得非常应景，这两天正好我也在遭受一个非常小范围的网络冲击，所以我很期待。",
      en: "First, I find this topic very timely for me to judge—these past two days I happened to be experiencing a very small-scale online attack, so I was quite looking forward to it.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
    {
      zh: "第二件事情就是我评这个题很纠结，因为我发现它是愚蠢还是恶意，这个题目是我最害怕的一类题，就是它是一个机身弹诞生机的题。",
      en: "The second thing is that judging this topic was quite a struggle, because I find it's about stupidity or malice—this is the type of topic I fear most, a 'which came first, the chicken or the egg' kind of topic.",
      noteZh: "这句话是全场论证的落点，短而有力，把抽象判断压成可记住的表达。",
      noteEn: "This line is the argument’s landing point: short, forceful, and memorable.",
    },
  ],
  "2025-deconstruct-construct": [
    {
      zh: "乙是内在许诺，是你让自己的心这个向下降落的雪一点一点沉淀在你的心上，它堆砌出你。",
      en: "Yi is an inner promise, letting the snow falling downward settle bit by bit in your heart, piling up to form you.",
      noteZh: "以“雪落沉淀”为喻，将抽象的“乙”具象为自我塑造的过程，意象连贯且富有诗意，强调意义源于内在积累而非外在说教。",
      noteEn: "Using the metaphor of falling snow settling, it concretizes the abstract 'Yi' as a process of self-formation, with coherent poetic imagery that emphasizes meaning arises from inner accumulation rather than external preaching.",
    },
    {
      zh: "如果你有百分百的自由，对自己的人生做百分百的选择，你就百分百的需要为自己的选择承担全部责任，不是吗？",
      en: "If you have 100% freedom to make 100% choices about your life, you need 100% to take full responsibility for your choices, don't you?",
      noteZh: "用三个“百分百”构成排比，层层递进揭示自由的沉重本质，并以反问收尾，迫使听众直面自由与责任的不可分割。",
      noteEn: "With three '100%' in parallel, it progressively reveals the heavy nature of freedom and ends with a rhetorical question, forcing the audience to confront the inseparability of freedom and responsibility.",
    },
    {
      zh: "当他们都消失，你以为你获得了一个由衷的自由？不，物质的统治和算法的控制这支大军才会没有任何阻挡的长驱而入。",
      en: "When they all disappear, do you think you have gained sincere freedom? No, the army of material domination and algorithmic control will march in unhindered.",
      noteZh: "先以反问制造预期，再用“不”陡然转折，将物质与算法比作“大军长驱直入”，画面感强烈，有力驳斥了解构带来自由的幻觉。",
      noteEn: "It first creates expectation with a rhetorical question, then sharply turns with 'No', comparing material and algorithmic forces to an army marching in unhindered—vivid imagery that powerfully refutes the illusion that deconstruction brings freedom.",
    },
  ],
  "2025-hogwarts-fireworks": [
    {
      zh: "接受背后传递出来的心态是生活在别处",
      en: "The mindset behind acceptance is that life is elsewhere",
      noteZh: "点明“接受”一词的消极预设。",
      noteEn: "Highlights the negative presupposition of the word 'acceptance.'",
    },
    {
      zh: "不能成为烟火又怎么了？我见过烟火，我不坦然，但是我可以点亮别人的生命",
      en: "So what if I can't become fireworks? I have seen fireworks; I am not equanimous, but I can light up others' lives",
      noteZh: "反方核心立场：不必强求坦然，可照亮他人。",
      noteEn: "The opposition's core stance: one need not force equanimity; one can illuminate others.",
    },
    {
      zh: "你从哪个时刻开始不相信你见过烟火了？",
      en: "From what moment did you stop believing that you had seen the fireworks?",
      noteZh: "以反问唤起听众的自我觉醒。",
      noteEn: "Uses a rhetorical question to awaken the audience's self-awareness.",
    },
  ],
  "2025-pang-duo": [
    {
      zh: "在第二层公共服务均等化的背后，有一种观念认为男的是战士、女的是平民，所以要把女的保护起来、隔离起来。这不恰恰坐实了女性没有跟男性平等竞争的能力吗？",
      en: "Behind the second layer of public-service equalization, there is an idea that men are warriors and women are civilians, so women must be protected and isolated. Doesn't that precisely confirm that women lack the ability to compete equally with men?",
      noteZh: "先用“战士/平民”的二元比喻把保护主义观念具象化，再以反问收束，把“保护”翻转成“坐实无能”的指控，逻辑上完成归谬，语气上带锋芒。",
      noteEn: "It first concretizes the protectionist idea through the warrior/civilian binary, then closes with a rhetorical question that flips 'protection' into proof of incapacity—a reductio with an edge.",
    },
    {
      zh: "我认为，和我总算的女性长大，都是前辩人想告诉我，你们要去看男人在这个社会里的强大是什么样子，你要看女人在这个社会里强大是什么样子。",
      en: "I think that growing up with the women I finally met, the former debaters wanted to tell me: you need to see what men's strength looks like in this society, and you need to see what women's strength looks like in this society.",
      noteZh: "用“你要看……你要看……”的排比把个人成长经验升华为公共呼吁，两句结构对称、指向对照，把辩论从政策层面拉回到“看见”这一情感落点。",
      noteEn: "The parallel 'you need to see… you need to see…' lifts personal growth into a public call; the symmetrical structure contrasts men's and women's strength and pulls the debate back to the emotional stake of being seen.",
    },
    {
      zh: "其实外形的设计，它变成粉色，它就要收更多的钱。",
      en: "Actually, the appearance design, when it turns pink, it charges more money.",
      noteZh: "一句短促的观察把“粉色税”点破：颜色一变、价格就涨，用最日常的消费细节揭示性别定价的隐蔽机制，具体可感，胜过抽象控诉。",
      noteEn: "A short observation exposes the 'pink tax': change the color, raise the price. A mundane consumer detail reveals the hidden mechanism of gendered pricing more vividly than abstract accusation.",
    },
  ],
  "2025-pang-entertainment": [
    {
      zh: "自我膨胀的这个主体，它没有让人变得更松弛，它让人觉得：我是我果壳宇宙里的王者，所有都该受我掌控。",
      en: "This self-inflated subject doesn't make people more relaxed; instead, it makes them feel: I am the king of my own nutshell universe, and everything should be under my control.",
      noteZh: "用“果壳宇宙里的王者”这一反差意象，把自我膨胀的荒诞感具象化：看似掌控一切，实则困在极小的天地里。先否定“松弛”再给出真实心理，形成预期反转，讽刺力强。",
      noteEn: "The paradoxical image of \"the king of my own nutshell universe\" makes the absurdity of self-inflation vivid: seemingly in control of everything, yet trapped in a tiny world. Denying \"relaxation\" before revealing the real psychology creates an expectation reversal and sharp irony.",
    },
    {
      zh: "我们彼此不断地拿逗猫棒挑逗彼此脆弱的神经的时候，却不允许其他人把逗猫棒举到自己面前。",
      en: "We constantly tease each other's fragile nerves with cat teasers, yet we don't allow others to hold the cat teaser in front of us.",
      noteZh: "延续“逗猫棒”比喻，用排比式对照揭示双重标准：挑逗别人时兴致勃勃，被挑逗时立刻翻脸。同一动作的两面并置，把自我中心人格的虚伪暴露得干净利落。",
      noteEn: "Extending the \"cat teaser\" metaphor, a parallel contrast exposes the double standard: eager to tease others, instantly offended when teased. Placing two sides of the same act side by side cleanly exposes the hypocrisy of the self-centered personality.",
    },
    {
      zh: "可是轻挑的武器就意味着它一定是一个轻挑的铠甲。",
      en: "But a frivolous weapon means it must also be a frivolous armor.",
      noteZh: "用“武器—铠甲”的对举把梗文化的攻防一体说透：用来伤人的轻佻，也必然是护不住自己的轻佻。短句凝练，判断干脆，是全篇比喻链条的收束点。",
      noteEn: "The paired \"weapon–armor\" formulation captures meme culture's unity of attack and defense: the frivolity used to wound others is necessarily the frivolity that cannot protect oneself. Terse and decisive, it caps the essay's chain of metaphors.",
    },
  ],
  "2025-pang-one-v-six": [
    {
      zh: "月亮挂在天上这么高，它普照万物就是它本身的一个属性。所以我们必须认识到月亮月光，它本身就是一个公共物品。",
      en: "The moon hangs so high in the sky, and shining on all things is its inherent attribute. So we must recognize that the moon and moonlight are themselves a public good.",
      noteZh: "用经济学“公共物品”概念重新定义月亮，把抒情意象转成可论证的范畴，是全篇立论的关键转折：先定性，再谈感受，逻辑起点被一举挪动。",
      noteEn: "By redefining the moon through the economic concept of a public good, the speaker turns a lyrical image into an arguable category. Defining first and feeling second shifts the entire logical starting point.",
    },
    {
      zh: "那我问你，如果今天要高考了，老师给每个人都发了一条短信，独独不给你发，你痛不痛苦？",
      en: "Then let me ask you: if today is the college entrance exam, and the teacher sends a text message to everyone, but not to you alone, are you in pain?",
      noteZh: "用高考短信这一具体场景把抽象的“独不照我”落到可感的处境，反问逼对方代入，同时把辩题从“不独照”悄悄推向“独不照”的更痛一端。",
      noteEn: "A concrete exam-day text message grounds the abstract 'shining on all but me' in felt experience. The rhetorical question forces identification and quietly pushes the debate from 'not only me' toward the sharper pain of 'everyone but me.'",
    },
    {
      zh: "当你拥有一个东西的时候，有时候你懂得珍惜，但是你要想一想，如果你连这个东西都没有，你只会更痛。",
      en: "When you possess something, sometimes you know how to cherish it, but you should think: if you didn't even have this thing, you would only hurt more.",
      noteZh: "收束句用“拥有—失去”的比较结构把全场论证压成一句可带走的判断，不做华丽修辞，而以反事实推演留下情感落点，适合作为结辩记忆点。",
      noteEn: "The closing line compresses the whole case into a takeaway judgment through a possession-versus-loss comparison. Without ornament, it lands on a counterfactual that leaves an emotional residue—memorable for a final rebuttal.",
    },
  ],
  "2025-pang-tedx": [
    {
      zh: "让我们不省力的不见得是真实的生存压力，而是世俗的评价体系。",
      en: "What makes us not effortless is not necessarily real survival pressure, but the worldly evaluation system.",
      noteZh: "这句用“不见得是……而是……”的对照结构，把日常疲惫的归因从物质生存转向评价体系，完成一次认知翻转。它把全篇核心命题压缩成一句可复述的判断，简洁而有冲击力。",
      noteEn: "This line uses the contrastive structure 'not necessarily... but...' to shift the cause of everyday exhaustion from material survival to the evaluation system, achieving a cognitive reversal. It compresses the talk's core thesis into one memorable judgment—concise and forceful.",
    },
    {
      zh: "当我们的目标特别的标准化的时候，我们其实丧失了对于自己生命意义的定义权。",
      en: "When our goals are so standardized, we actually lose the right to define the meaning of our own lives.",
      noteZh: "这句把“标准化目标”与“定义权丧失”直接挂钩，用因果链条揭示从众的隐性代价。它不靠情绪渲染，而以概念对撞（标准化／定义权）制造警醒，是全文论证的枢纽句。",
      noteEn: "This line directly links 'standardized goals' to 'losing the right to define,' using a causal chain to expose the hidden cost of conformity. It avoids emotional appeal and instead creates a wake-up call through conceptual collision (standardization vs. the right to define)—a pivotal sentence in the argument.",
    },
    {
      zh: "普通人不是一个因，普通人是一个果。",
      en: "'Ordinary person' is not a cause; it is a result.",
      noteZh: "这句用极短的因果倒置制造修辞爆点：把“普通人”从身份前提改写为选择的结果，直接瓦解自我设限的借口。短句节奏干脆，是全篇最容易被记住、也最容易被引用的一句。",
      noteEn: "This line creates a rhetorical punch through a very short causal inversion: it rewrites 'ordinary person' from a given identity into a result of choices, directly dismantling the excuse of self-limitation. The short, crisp rhythm makes it the most memorable and quotable line in the talk.",
    },
  ],
  "2025-passion-baseline": [
    {
      zh: "我方不认为钱是人生的一切，但我方认为钱是人生的底线。而在这底线之上，你才有底气去追求人生的热爱。",
      en: "We do not think money is everything in life, but we do think money is the baseline of life. Only above that baseline do you have the confidence to pursue what you love.",
      noteZh: "先让一步再立论，「不是一切」卸掉对方「拜金」的帽子，「是底线」把战场拉回可辩护的位置；后半句用「底线之上才有底气」把抽象立场落成可感的层次，是全篇论证的地基。",
      noteEn: "It concedes before it argues: “not everything” disarms the accusation of greed, while “the baseline” pulls the ground back to something defensible. The second half turns an abstract stance into a felt hierarchy — confidence only above the line — and becomes the foundation of the whole case.",
    },
    {
      zh: "有一种方法可以帮助我们不要用钱衡量一切——那就是先有点钱，先有一份安全的钱。",
      en: "There is one way to stop measuring everything by money: have some money first. Have a safe sum.",
      noteZh: "用对方的理想反打对方的立场：想摆脱金钱的尺度，恰恰要先跨过金钱的门槛。一句之内完成反转，短促的重复「先有点钱」像钉子，把悖论钉进听众的记忆。",
      noteEn: "It turns the opponent's ideal against their position: to escape money as a measure, you must first clear money's threshold. The reversal lands within one sentence, and the clipped repetition of “have some money first” drives the paradox home like a nail.",
    },
    {
      zh: "你让我在这个时候白天工作12个小时，晚上再去三个小时唱歌，这不是要钱，这就是要命了。",
      en: "You want me, at this moment, to work twelve hours in the daytime and then go sing for three hours at night? That is not asking for money. That is asking for my life.",
      noteZh: "把「并行不悖」翻译成具体的一天：十二小时加三小时。数字堆出窒息感，末句「不是要钱，就是要命」用短句对撞收束，把抽象的理想主义还原成身体的代价。",
      noteEn: "It translates “they run in parallel” into a single concrete day: twelve hours plus three. The stacked numbers create a sense of suffocation, and the closing antithesis — not money, but life — collapses lofty idealism back into bodily cost.",
    },
  ],
  "2025-perfect-partner": [
    {
      zh: "我觉得缺陷才让一个人真正的性感，因为性感不是色情，各位，性感是真实和脆弱。那是我感觉到离伴侣灵魂最近的地方，也是我最有参与感的地方。而完美取消了我的参与性。",
      en: "I think flaws make a person truly sexy, because sexy isn't pornographic; sexy is authenticity and vulnerability. That's where I feel closest to my partner's soul and most involved. Perfection cancels my involvement.",
      noteZh: "通过重新定义“性感”为真实与脆弱，将缺陷转化为亲密关系的核心价值，并以“参与感”为支点，论证完美反而剥夺了爱的互动，情感与逻辑层层递进。",
      noteEn: "By redefining 'sexy' as authenticity and vulnerability, the speaker turns flaws into the core value of intimacy. The pivot on 'involvement' argues that perfection deprives love of interaction, building emotional and logical momentum.",
    },
    {
      zh: "如果对方很完美，是一个非常规则、非常圆滑的球，那我得是多大一个坑啊？黄圣依越体贴越完美，杨子就越混蛋。我不想要黄圣依，但是我更不想成为杨子。",
      en: "If the other is perfect, a very regular, smooth ball, then what a huge pit I must be! The more considerate and perfect Huang Shengyi is, the more bastardly Yang Zi becomes. I don't want Huang Shengyi, but I even less want to become Yang Zi.",
      noteZh: "用“球与坑”的比喻将完美伴侣的压迫感具象化，再以黄圣依与杨子的对比制造反差，最后用双重否定表明立场，修辞生动且论证有力。",
      noteEn: "The ball-and-pit metaphor concretizes the pressure of a perfect partner, and the contrast between Huang Shengyi and Yang Zi creates irony. The double negation clarifies the stance, making the rhetoric vivid and the argument forceful.",
    },
    {
      zh: "这个题真正考问我们的是：当我们亲密关系出现问题的时候，我们更应该像对方一样是参数思维，觉得改伴侣，还是我们更应该是关系思维，觉得改图？",
      en: "This motion truly asks: when our intimate relationship has problems, should we adopt a parameter mindset like the other side, thinking of changing the partner, or should we adopt a relationship mindset, thinking of changing the picture?",
      noteZh: "以“参数思维”与“关系思维”的对举，将辩题提升到解决问题的方法论层面，并用“改伴侣”与“改图”的比喻强化对比，引导听众反思亲密关系的本质。",
      noteEn: "The juxtaposition of 'parameter mindset' and 'relationship mindset' elevates the debate to a methodological level. The metaphors 'changing the partner' and 'changing the picture' sharpen the contrast and prompt reflection on the nature of intimacy.",
    },
  ],
  "2025-restart": [
    {
      zh: "为什么我们站在了这个立场？因为我没有办法让自己说出：有一些人生不值得活。",
      en: "Why do we take this position? Because I cannot bring myself to say that some lives are not worth living.",
      noteZh: "以自问自答收束论证，把抽象立场落到“说不出口”的道德直觉上。反问制造停顿，后半句用否定句式划出底线，比正面宣言更有分量。",
      noteEn: "A self-posed question answered by a moral intuition rather than an argument. The rhetorical question creates a pause, and the negative formulation draws a line more forcefully than any positive declaration could.",
    },
    {
      zh: "如果我在面对自己的人生邀请的时候，都觉得这样的人生不活也罢，我哪怕不生，都不要生在这样的人生里，请问我今天会怎么面对我身边的人？",
      en: "If, when facing my own invitation to life, I feel that such a life is not worth living — that I would rather not be born at all than be born into it — then how would I face the people around me today?",
      noteZh: "用“人生邀请”作比喻，把出生选择具象化；再以层层递进的假设推向反问，让听众自己推出“我会轻视他人生命”的结论，归谬而不说破。",
      noteEn: "The metaphor of a “life invitation” makes the choice of birth concrete; stacked hypotheticals then drive toward a question that lets the audience reach the reductio themselves — that they would disdain others’ lives.",
    },
    {
      zh: "人生欠我很多解释。一个被我精心挑选过的人生，尤其欠我解释。只有随机能给我这种安慰：而这种随机来自于，从一开始，这些不幸就不是我应得的。",
      en: "Life owes me many explanations. A life I had carefully selected would owe me explanations even more. Only randomness can give me this consolation: that from the very beginning, these misfortunes were not what I deserved.",
      noteZh: "“欠我解释”把人生拟人化为债务人，短句重复形成节奏；随后反转常识——被挑选的人生反而更需解释，最后落在“不是我应得”的情感落点上。",
      noteEn: "“Owes me explanations” personifies life as a debtor, and the repeated short clauses build rhythm; then the argument inverts common sense — a chosen life would demand more explanation — landing on the emotional claim that misfortune was never deserved.",
    },
  ],
  "2025-women-exception": [
    {
      zh: "女性需要的是在这个社会里成为和男人平等的第一性，成为这个社会中的标准人，而不是成为例外、特别。",
      en: "What women need is to become the equal first sex in this society, the standard human being — not the exception, not the special case.",
      noteZh: "开篇即立论，用“第一性／标准人”对“例外／特别”构成正反并置，把辩题从“被优待”扭回“被默认”，一句话定下全场价值坐标。",
      noteEn: "The opening thesis sets “first sex / standard human” against “exception / special case,” reframing the motion from being favoured to being the default — a single sentence that fixes the debate’s value axis.",
    },
    {
      zh: "这是她伟大的地方：不是区隔，而是参与；不是退回去，而是上桌。",
      en: "That is her greatness: not separation, but participation; not retreat, but a seat at the table.",
      noteZh: "两组“不是……而是……”排比收束长段例证，把张桂梅的实践提炼成对全女模式的正面反驳；“上桌”一词具体可感，情感与论证同时落地。",
      noteEn: "Two “not… but…” parallel pairs compress a long example into a rebuttal: Zhang Guimei’s practice is participation, not separation. “A seat at the table” is concrete, landing argument and emotion together.",
    },
    {
      zh: "它是让女性习惯于用额外的努力、用特别的方法，去拿到她们应得的权利。",
      en: "It trains women to use extra effort and special methods to obtain the rights they are already entitled to.",
      noteZh: "用“应得的权利”与“额外的努力”对照，揭示全女模式的隐性代价：权利被改写成需要自费加购的服务，一句点破结构性不公的转嫁。",
      noteEn: "Setting “rights they are entitled to” against “extra effort” exposes the hidden cost: entitlements rewritten as services women must buy. One line names the transfer of structural injustice.",
    },
  ],
  "2025-xi-stand": [
    {
      zh: "逻辑逻辑在这个时代显得很搞笑，很苍白，很老套。",
      en: "Logic, logic seems so ridiculous, so pale, so old-fashioned in this era.",
      noteZh: "用重复呼告与三连贬词形成排比，把逻辑在当下的尴尬处境浓缩成一句情绪落点，短促有力，令人过耳不忘。",
      noteEn: "The repetition of 'logic' and the triple pejorative create a rhythmic, emphatic sentence that crystallizes logic's awkward place in the present era, making it short, forceful, and memorable.",
    },
    {
      zh: "人是懒的，流量是至上的，哪一种方式会成为获取你们眼睛和鼓掌和点赞的最快速的方式，它很快就会成为唯一的方式。",
      en: "People are lazy, traffic is supreme. Whichever method becomes the fastest way to get your eyes, applause, and likes will soon become the only way.",
      noteZh: "先以两个短判断句定调，再用'最快速'到'唯一'的递进揭示媒介逻辑的残酷，把论证推向必然性，极具警示力。",
      noteEn: "Two short declaratives set the tone, then the progression from 'fastest' to 'only' exposes the ruthlessness of media logic, pushing the argument toward inevitability with a strong warning force.",
    },
    {
      zh: "任何一个人在其中进行理性的深刻的稍微有价值或观点类的发言，别人就咦咦在干嘛，然后他就走了，他就注销账号了。",
      en: "Anyone who makes a rational, profound, slightly valuable or opinion-based statement in it—others go 'huh, what are they doing'—and then they leave, they delete their account.",
      noteZh: "用具体场景和口语化拟声'咦咦'还原抽象文化对理性发言的驱逐过程，画面感强，让'驱离机制'这一抽象概念变得可感可痛。",
      noteEn: "A concrete scene and the colloquial onomatopoeia 'huh' recreate how abstract culture expels rational speech, giving vivid imagery that makes the abstract concept of 'expulsion mechanism' palpable and painful.",
    },
  ],
  "2025-xi-tangshan": [
    {
      zh: "性别没法互换，因为这道题里面的女性站出来了。",
      en: "Gender can't be swapped, because the women in this case stood up.",
      noteZh: "以“没法互换”回击反方的假设，把抽象性别议题钉在具体事实上：站出来的恰是女性。短句收束有力，反问式前提被一句事实推翻。",
      noteEn: "It rebuts the opposition's hypothetical by grounding the gender question in fact: it was women who stood up. The short line overturns a hypothetical premise with a single concrete fact.",
    },
    {
      zh: "不是危险的原因，是因为女性的这个困境是普遍的。在换一个地方换一个时间，女性可能是你，也可能是她，而男性压根不用担心这件事情。",
      en: "It's not about danger; it's because women's dilemma is universal. In another place, another time, the woman could be you, or her, while men don't need to worry about this at all.",
      noteZh: "用“换一个地方换一个时间”的排比把个案推及普遍处境，再以“男性压根不用担心”作对照，解释旁观者为何多为男性，逻辑与情感同时落地。",
      noteEn: "The parallel 'another place, another time' generalizes the case into a shared condition, then contrasts it with men's freedom from worry, explaining why bystanders were mostly men—logic and emotion land together.",
    },
    {
      zh: "任何一个人如果在这个过程中不基于性别视角对自己的性别身份进行反思，这是非常残忍的。",
      en: "If anyone in this process does not reflect on their gender identity based on a gender perspective, that is very cruel.",
      noteZh: "把谴责的宾语从施暴者转向旁观男性自身，用“残忍”一词完成情感落点，将公共事件转化为对性别身份的自我审视，收束全篇论证。",
      noteEn: "It redirects condemnation from the attacker to the male bystander himself, using 'cruel' as the emotional landing point and turning a public event into self-examination of gender identity—closing the argument.",
    },
  ],
  "2025-xi-women": [
    {
      zh: "以前贤妻良母要求你三从四德、相夫教子，现在独立女性要求你必须事业有成、叱咤风云。没发现吗？她们本质上还都是在告诉你：什么人就应该做什么事。",
      en: "In the past, the virtuous wife and good mother demanded you follow the three obediences and four virtues, and support your husband and educate your children. Now, the independent woman demands you must be successful in your career and command the winds and clouds. Haven't you noticed? They are essentially still telling you: a certain kind of person should do certain things.",
      noteZh: "用古今对照的排比把两种看似对立的规训并置，再用反问逼听众自己发现同一性，最后一句收束成判断，把“独立”话术的强制底色一刀揭开。",
      noteEn: "A parallel contrast between past and present places two seemingly opposed disciplines side by side, then a rhetorical question forces the audience to discover their sameness; the closing judgment strips the coercion from the language of independence.",
    },
    {
      zh: "对，凡是关于独立女性应该如何如何的论调，都是在忽略一个重要的问题：那就是真正的独立，应该是选择自由的权利。",
      en: "Yes, any argument about how independent women should be is ignoring an important question: that true independence should be the right to freedom of choice.",
      noteZh: "“凡是……都是”的全称判断先封死退路，再用“应该”把定义权从行为清单夺回权利本身，一句话完成从驳论到立论的转折，是整场的论点支点。",
      noteEn: "The universal claim \"any... is\" closes off escape routes, then \"should\" wrests the definition away from a checklist of behaviors back to the right itself—one sentence turns refutation into thesis, the pivot of the whole speech.",
    },
    {
      zh: "这道题的狡猾之处在哪里？它表面上好像在谈女性，可是它的背后处处都是男性的目光、男性的规训。它把独立女性当成了一种角色、一种人设，它挖了一个坑等着你往里面跳，等着你给它来一出演出呢。",
      en: "Where is the cunning of this topic? On the surface, it seems to be about women, but behind it, everywhere is the male gaze and male discipline. It treats the independent woman as a role, a persona. It digs a pit and waits for you to jump in, waits for you to put on a performance for it.",
      noteZh: "设问领起，先揭“表面/背后”的错位，再用“挖坑”“演出”的连续比喻把抽象规训具象成陷阱，重复的“等着你”制造压迫节奏，讽刺感极强。",
      noteEn: "A rhetorical question opens, exposing the surface/behind mismatch; the linked metaphors of digging a pit and putting on a performance make abstract discipline concrete as a trap, and the repeated \"waits for you\" builds an oppressive rhythm of irony.",
    },
  ],
  "2025-xiao-north-1": [
    {
      zh: "我说你与其说我爱美，不如说我自卑。所以你看我会用尖锐的语言去包装自己，我会用好看的衣服、试图把自己整的好看的脸去包装我自己。",
      en: "I'd say it's not that I love beauty, it's that I feel inferior. So you see, I use sharp language to package myself, I use nice clothes, I try to make my face look good to package myself.",
      noteZh: "以自我否定开场，用“包装”一词串联语言、衣着、容貌，揭示爱美背后的自卑心理，转折犀利，层层递进。",
      noteEn: "Opens with self-denial, using 'package' to link language, clothing, and appearance, revealing inferiority behind the love of beauty; the turn is sharp and progressive.",
    },
    {
      zh: "我觉得其实很多单亲家庭都有这样子的问题，不是说两个人相依为命长大了就变得更亲，而其实彼此会更在意彼此的感受吧，对，其实会更疏离一点。",
      en: "I think many single-parent families have this problem: it's not that the two depend on each other and grow closer, but rather they become more concerned about each other's feelings, yet actually more distant.",
      noteZh: "用“不是……而是……”的对比句式，颠覆“相依为命更亲”的常识，点出单亲家庭中在意与疏离并存的复杂情感，引人共鸣。",
      noteEn: "Uses a 'not... but rather...' contrast to overturn the common belief that mutual dependence brings closeness, highlighting the coexistence of care and distance in single-parent families.",
    },
    {
      zh: "他是会用这样子方式去惩罚你的，你也不舒服他也不舒服。然后我说过中秋节我们两个人在家吃昨天晚的剩饭生菜，这好看嘛？",
      en: "She punishes you in this way, making both you and her uncomfortable. Then I said, 'It's Mid-Autumn Festival, and we're at home eating yesterday's leftovers? Does that look good?'",
      noteZh: "以具体生活场景和反问句，生动展现母亲“拧巴”的惩罚方式，双输局面令人哭笑不得，情感真实有力。",
      noteEn: "Through a concrete scene and a rhetorical question, vividly shows the mother's conflicted way of punishing, a lose-lose situation that is both absurd and emotionally authentic.",
    },
  ],
  "2025-xiao-north-2": [
    {
      zh: "我从来没有觉得我是北漂失败",
      en: "I never felt I failed as a Beijing drifter",
      noteZh: "核心态度句，体现乐观与自我认同。",
      noteEn: "Core attitude sentence showing optimism and self-acceptance.",
    },
    {
      zh: "我是表达到让人恶心的那种",
      en: "I express it to the point of being gross",
      noteZh: "夸张自嘲，翻译保留口语力度。",
      noteEn: "Exaggerated self-mockery; translation keeps the colloquial force.",
    },
    {
      zh: "在大家还没有那么讨厌的时候，你要赶紧走",
      en: "When people haven't gotten sick of you yet, you should leave quickly",
      noteZh: "离开《奇葩说》的决策逻辑，体现清醒的自我认知。",
      noteEn: "The logic behind leaving 'I Can I BB', showing clear self-awareness.",
    },
  ],
  "2026-friend-family": [
    {
      zh: "形式是为人所用的，不是形式绑架人；制度是为人所用的，也不是制度绑架人。",
      en: "Forms serve people; forms do not kidnap people. Institutions serve people; institutions do not kidnap people.",
      noteZh: "用两组对仗句把“形式/制度”与“人”的主客关系钉死，重复“为人所用”形成排比节奏，再用“绑架”这一强动词反转，把抽象的制度辩论拉回到人的主体性上，是全篇的价值地基。",
      noteEn: "Two parallel pairs lock the subject-object relation between institutions and people; the repeated “serve people” builds rhythm, and the verb “kidnap” jolts it into reversal, pulling an abstract institutional debate back to human agency — the value foundation of the whole speech.",
    },
    {
      zh: "您方不去解决那些真正是源头的问题，今天却要女性放弃婚姻，放弃——就是要求一部分人放弃爱情、放弃正式承诺、放弃法律保障的权利。凭什么呢？",
      en: "The other side does not go and solve the problems that are actually at the source. Instead, today you ask women to give up marriage — to give up love, to give up formal commitment, to give up rights protected by law. On what grounds?",
      noteZh: "先指出对方“不治源头却罚受害者”的逻辑错位，再用三个“放弃”层层加码，把代价具体化为爱情、承诺、法律权利，最后以短促反问“凭什么呢”收束，情绪与论证同时落地。",
      noteEn: "It first exposes the misplaced logic of punishing the victim instead of the source, then stacks three “give up” clauses that make the cost concrete — love, commitment, legal rights — and closes with the terse “On what grounds?”, landing argument and emotion together.",
    },
    {
      zh: "在这个世界上，人和人的议价能力是不同的。这是为什么婚姻要以一种兜底的形式，确保双方一定程度的、公平的保障。",
      en: "In this world, people’s bargaining power is unequal. That is why marriage exists as a backstop, to ensure a degree of fair protection for both sides.",
      noteZh: "用一句冷静的事实判断“议价能力不同”作前提，顺势推出婚姻的“兜底”功能，把制度从束缚重新定义为保护弱者，直接回应对方“自由签约更好”的乐观假设。",
      noteEn: "A calm factual premise — unequal bargaining power — leads straight to marriage as a “backstop,” recasting the institution from constraint into protection for the weaker party and answering the opponent’s optimistic faith in free contracting.",
    },
  ],
  "2026-gifted-expression": [
    {
      zh: "当炎热到极致的时候，接下来呢天就开始走向寒冷；当冷到极致呢，接下来就回归温热。",
      en: "When heat reaches its extreme, the weather turns cold; when cold reaches its extreme, warmth returns.",
      noteZh: "用冷热两极的对称排比把“满不可持续”的抽象命题落到可感的自然节律上，两句结构镜像，读来有回环感，为后文“花未全开月未圆”做了铺垫。",
      noteEn: "The symmetrical parallelism of heat and cold grounds the abstract claim that fullness cannot last in a felt natural rhythm; the mirrored clauses create a circular cadence that sets up the later image of the half-bloomed flower.",
    },
    {
      zh: "一切都在生发，眼前都还有光亮，一切欣欣向荣不停下，保持着合适的奔跑。",
      en: "Everything is growing, there is still light ahead, everything is thriving without stopping, maintaining a proper run.",
      noteZh: "连续短句层层推进，把“发展中”这个被译成等级的词重新解释为一种奔跑的律动，节奏本身就在模拟不停下的状态，是全文最见语言自觉的一处。",
      noteEn: "Short clauses pile forward, reinterpreting the hierarchical term 'developing' as a rhythm of running; the rhythm itself mimics the unstoppable motion, making this the passage most conscious of its own language.",
    },
    {
      zh: "比方说心会被摔碎但是愿意一点点把它重新拼接起来并回归炙热的天赋",
      en: "for example, the talent of having your heart shattered but being willing to piece it back together bit by bit and return to fervor",
      noteZh: "用“摔碎—拼接—回归炙热”的动作链定义成长形天赋，把抽象概念转成可触的意象，比前文“成果形天赋”的论述更有情感落点，也回应了“不顺遂时还能做什么”。",
      noteEn: "A chain of actions—shattered, pieced back, returned to fervor—defines the growth talent through tangible imagery, giving the argument an emotional landing point that answers what one can still do when things go wrong.",
    },
  ],
  "2026-girlhood-success": [
    {
      zh: "事实上，你去观察历史上那些真正带来改变的人，并不是那些最成功的人，而是那些最不想继续玩这个游戏的人。",
      en: "In fact, if you look at the people in history who truly brought change, they are not the most successful people — they are the people who least wanted to keep playing this game.",
      noteZh: "用「最成功」与「最不想玩」的对举翻转常识：改变的动力不是爬到顶端，而是拒绝规则本身。这句既是全篇论证枢纽，又用「游戏」这一比喻把抽象的等级制度具象化，为下文罗莎·帕克斯与两位普通女性的例子铺路。",
      noteEn: "It flips common sense by opposing “most successful” to “least wanted to play”: the engine of change is not climbing to the top but refusing the rules themselves. This is the argument’s hinge, and the “game” metaphor makes an abstract hierarchy concrete, setting up the Rosa Parks and bar-case examples that follow.",
    },
    {
      zh: "这改变是由平凡的人带来的，是由那些不想继续玩这个游戏的人带来的，不是只有靠成功才能带来。",
      en: "This change was brought by ordinary people, by people who did not want to keep playing the game — not only by success.",
      noteZh: "三个分句层层递进，先给结论、再点动因、最后否定对方前提，形成排比式的收束。它把前文两个案例提炼成普遍命题，语气克制却斩钉截铁，是整段例证的情感与逻辑落点。",
      noteEn: "Three clauses build in sequence — conclusion, cause, then denial of the opponent’s premise — closing in a parallel rhythm. It distills the two preceding cases into a general claim, restrained in tone yet decisive, and serves as the logical and emotional landing point of the evidence.",
    },
    {
      zh: "世俗的成功不足以给人自由，没有恐惧才是最大的自由。",
      en: "Worldly success is not enough to make a person free; freedom from fear is the greatest freedom.",
      noteZh: "用「自由」一词的重新定义完成价值升华：前半句否定成功的工具性许诺，后半句把自由从外在成就转向内在无畏。短句对仗、节奏干净，是全篇最凝练的价值宣言，适合作为结语记忆点。",
      noteEn: "It elevates the value by redefining “freedom”: the first half denies success’s promise, the second turns freedom from external achievement to inner fearlessness. The balanced short clauses and clean rhythm make it the speech’s most condensed value statement — a memorable closing line.",
    },
  ],
  "2026-growth-pain": [
    {
      zh: "成长是什么？成长不是为轮回寻找一个合理化的解释；成长是超越于轮回之上。",
      en: "What is growth? Growth is not finding a rationalising explanation for the wheel. Growth is rising above the wheel.",
      noteZh: "以设问引出定义，用“不是……而是……”的对比句式，将成长从被动合理化提升为主动超越，简洁有力，直指辩题核心。",
      noteEn: "A rhetorical question introduces a definition; the contrastive structure 'not... but...' elevates growth from passive rationalisation to active transcendence, concise and forceful, striking at the heart of the motion.",
    },
    {
      zh: "我们应该积极叫好的，是那个面对苦难还能够选择成长的自己，而不是回过头来，为所有的苦难成长，而不去选择理解这些苦难：为什么让我承受这一切呢？",
      en: "What we should cheer is the self that can still choose growth in the face of suffering — not turning back to make all suffering into growth, while refusing to understand that suffering: why did I have to bear this?",
      noteZh: "用“应该……而不是……”的对比，区分“选择成长”与“美化苦难”，并以反问收尾，将论证推向情感高潮，引发听众对苦难意义的反思。",
      noteEn: "The contrast 'should... not...' distinguishes choosing growth from glorifying suffering, ending with a rhetorical question that drives the argument to an emotional climax and prompts reflection on the meaning of suffering.",
    },
    {
      zh: "如果一个人可以躲在年少无知的背后，肆意地向世界发射伤害，而我们只能等待因果报应这偶然的缘分去制裁他，前者叫做集体行动的困境，后者叫做社会正义的失败。",
      en: "If a person can hide behind youthful ignorance and fire harm into the world at will, while we can only wait for the accidental karma of retribution to sanction them, the former is the dilemma of collective action, and the latter is the failure of social justice.",
      noteZh: "以假设句构建极端情境，用“前者……后者……”的排比收束，将个人行为上升为集体行动困境与社会正义失败，逻辑严密，掷地有声。",
      noteEn: "A hypothetical builds an extreme scenario, closed by the parallel 'the former... the latter...', elevating individual acts to the dilemma of collective action and the failure of social justice — logically tight and resounding.",
    },
  ],
  "2026-new-debate": [
    {
      zh: "我写这个故事，是为了我接下来更好地继续去写自己的故事。",
      en: "I wrote that story so that I could continue writing my own story better in what comes next.",
      noteZh: "以“写故事”为喻，将自传写作转化为继续前行的动力，巧妙反驳对方“故事定型人生”的观点，转折自然，富有哲理。",
      noteEn: "Using the metaphor of writing a story, it turns autobiography into momentum for moving forward, neatly refuting the opponent’s view that a story fixes life; the turn is natural and philosophical.",
    },
    {
      zh: "他人的酒杯，最终浇开的是我心中的快乐；他人的传记，最终是让我看到更真实的自己。",
      en: "Another’s cup finally waters the joy in my own heart into bloom; another’s biography finally lets me see a truer self.",
      noteZh: "运用比喻和排比，将阅读他人与自我发现巧妙联结，强调阅读的最终目的是回归自我，修辞优美，情感真挚。",
      noteEn: "Through metaphor and parallelism, it links reading others to self-discovery, stressing that the ultimate aim of reading is to return to oneself; the rhetoric is graceful and the emotion sincere.",
    },
    {
      zh: "如果一个人群，他一再地被灌输：你做一个读者就好，你鼓掌就好，你做观众就好。他让渡的就不只是一个故事；他们让渡的，是不做旁观者的权利。",
      en: "If a group of people is repeatedly told, “Just be a reader, just applaud, just be the audience,” what they give up is not only a story. What they give up is the right not to be a bystander.",
      noteZh: "以排比句式层层递进，揭示被动接受故事背后的权利让渡，最后一句点明“不做旁观者的权利”，情感强烈，发人深省。",
      noteEn: "With parallel structure building step by step, it reveals the surrender of rights behind passive story consumption; the final sentence names “the right not to be a bystander,” powerful and thought-provoking.",
    },
  ],
  "2026-pang-cross": [
    {
      zh: "迷茫的人要答案，这是辩论的意义。您方给答案，我方也给答案，博弈的过程当中，我们才有可能得出真知，而不是您方坐在中间，我方坐在正方。",
      en: "Giving answers to the confused—that's the meaning of debate. You give answers, we give answers; only through this contest can we reach true knowledge, rather than you sitting in the middle and us on the affirmative.",
      noteZh: "用“您方坐中间、我方坐正方”的空间错位比喻，把抽象辩论观具象化；排比“您方给答案，我方也给答案”节奏紧凑，顺势把“给绝对答案”的包袱甩回对方。",
      noteEn: "The spatial image of the opponent 'sitting in the middle' while the affirmative sits on one side makes an abstract view of debate concrete; the parallel 'you give answers, we give answers' builds rhythm and tosses the burden of absolute answers back.",
    },
    {
      zh: "婚姻是排他的，但是好朋友你们四个人都可以在一起。",
      en: "Marriage is exclusive, but with good friends, all four of you can be together.",
      noteZh: "一句短促的对照，把婚姻的排他性与好友家庭的开放性并置，数字“四个人”制造画面感，既是反驳也是反问的引子，攻击力集中。",
      noteEn: "A terse contrast sets marriage's exclusivity against the openness of a friends-based family; the number 'four' creates a vivid picture and serves as a launchpad for the follow-up challenge.",
    },
    {
      zh: "所以您方可以选这种比较轻盈的，但是你就知道你在生病的时候不一定有人能照顾你。那如果今天我是一个很缺乏安全感的人，我愿意进入一种绑定，一种婚姻，这就是我有更高的概率在我生病的时候有人照顾我。这可不可以是我个人的选择？",
      en: "So your side can choose this lighter arrangement, but you know that when you get sick, you may not have someone to care for you. Then if today I am a person who lacks a sense of security, and I am willing to enter a binding arrangement, a marriage, then I have a higher probability that someone will care for me when I get sick. Can this be my personal choice?",
      noteZh: "先承认对方“轻盈”选项的合理，再以生病照护的切身场景翻转，最后用反问“这可不可以是我个人的选择”收束，把论证落点从制度之争拉回个人选择，情感与逻辑同时到位。",
      noteEn: "It first grants the appeal of the 'lighter' option, then flips through the visceral scenario of illness and care, closing with the rhetorical question 'Can this be my personal choice?'—moving the argument from institutional comparison to personal choice, with both logic and emotional force.",
    },
  ],
  "2026-pang-family": [
    {
      zh: "第二点，我方认为任何倡导不能以牺牲个体为它的条件。人是目的不是工具。",
      en: "Second point: we believe no advocacy can make sacrificing the individual its condition. People are ends, not tools.",
      noteZh: "把康德式命题压在论证转折处：先立住个体不可被牺牲的底线，再反问对方如何处理真实存在的婚姻与灵魂伴侣。",
      noteEn: "It plants a Kantian premise at the turn of the argument: first establish that the individual cannot be sacrificed, then ask how the other side would handle real marriages and soulmates.",
    },
    {
      zh: "我进入婚姻有没有可能是我自己想要一个孩子呢？我自己想要一个最坚韧的与我血缘联系、与我最爱的人血缘联系的这样一种我生命的延续，我最坚持的盟友呢？",
      en: "Could it be that I enter marriage because I myself want a child? I want a most resilient bloodline connection, a continuation of my life linked by blood to the person I love most, my most steadfast ally?",
      noteZh: "连用反问把“结婚即无主体性”的指控推回对方，再用“生命的延续”“最坚持的盟友”层层递进的定语，把婚姻选择重述为主动的自我实现，情感与论证同时落地。",
      noteEn: "A chain of rhetorical questions pushes the charge that marriage means no subjectivity back onto the opponent, while layered modifiers—'continuation of my life,' 'most steadfast ally'—reframe the choice as active self-realization, landing emotionally and argumentatively at once.",
    },
    {
      zh: "这个世界有很多好的价值，它都是好的，比如说自由、比如说保障，这是好东西。但很多时候这两个东西你是不能同时得到的。",
      en: "There are many good values in this world, all good, such as freedom and security; these are good things. But often you cannot have both at the same time.",
      noteZh: "先用“都是好的”承认双方价值，再用“但”转折点出不可兼得，是典型的先立后破；短句与排比让价值多元论这个抽象概念变得口语可感，为后面的数轴比喻铺路。",
      noteEn: "It first concedes that both values are good, then turns with 'but' to their incompatibility—a classic concede-then-refute move. Short parallel clauses make value pluralism sound concrete and spoken, paving the way for the spectrum metaphor that follows.",
    },
  ],
  "2026-pang-situationship": [
    {
      zh: "这真爱是真的是在你爱他的那些瞬间被确认的，不是用一生一世。",
      en: "This true love is real; it is confirmed in those moments when you loved it, not by a lifetime.",
      noteZh: "以瞬间确认真爱，直接挑战“真爱等于一生一世”的常识预设。",
      noteEn: "Confirming true love in moments directly challenges the common-sense premise that true love equals a lifetime.",
    },
    {
      zh: "不期待明天的爱，此时此刻浓烈的真挚的爱，可以是真爱呀。",
      en: "Love that does not expect tomorrow—intense, sincere love at this very moment—can be true love.",
      noteZh: "用经典爱情故事支撑，把“不期待明天”从缺陷转为真爱的可能形态。",
      noteEn: "Supported by classic love stories, it turns “not expecting tomorrow” from a defect into a possible form of true love.",
    },
    {
      zh: "我问的是爱的性质，从来不是爱的形式。",
      en: "I am asking about the nature of love, never its form.",
      noteZh: "核心判准句，把辩论焦点从关系形式拉回爱的内在性质。",
      noteEn: "The core criterion sentence, pulling the debate focus from relationship form back to the inner nature of love.",
    },
  ],
  "2026-situationship": [
    {
      zh: "这真爱是真的，是在你爱他的那些瞬间被确认的，不是用一生一世才能确认。",
      en: "That true love was real; it was confirmed in the moments you loved it, not only by lasting a whole lifetime.",
      noteZh: "把“真爱需一生证明”的常识倒转：确认点从时间长度移到瞬间强度。用“不是……才能……”的收束句式，把对方的时间标准反转为瞬间标准，短促有力。",
      noteEn: "It reverses the common sense that true love must be proven over a lifetime, moving the point of confirmation from duration to intensity. The closing 'not only by...' turns the opponent's temporal standard back on itself, brief and forceful.",
    },
    {
      zh: "不期待明天的爱，此时此刻浓烈的、真挚的爱，可以是真爱呀。",
      en: "A love that does not expect tomorrow — a love intense and sincere in this very moment — can be true love.",
      noteZh: "先以《罗马假日》《罗密欧与朱丽叶》作例证，再用这句收束，把“没有明天”从缺陷改写成真爱的资格。两个定语叠加加语气词“呀”，柔中带刚。",
      noteEn: "After the examples of Roman Holiday and Romeo and Juliet, this line closes the argument by rewriting 'no tomorrow' from a defect into a qualification for true love. The stacked modifiers and the soft particle give it a gentle but firm edge.",
    },
    {
      zh: "真爱和长期承诺绑定，这种深度绑定本来也是人的建构，它不是真爱的本质。",
      en: "The deep binding of true love to long-term commitment is itself a human construction; it is not the essence of love.",
      noteZh: "这是全篇的论证枢纽：把对方默认的前提“真爱=长期承诺”指认为历史建构而非本质。先承认现象再否定其本质地位，拆解得干净利落。",
      noteEn: "This is the argument's pivot: it identifies the opponent's default premise — true love equals long-term commitment — as a historical construction rather than an essence. It grants the phenomenon, then denies its essential status, dismantling it cleanly.",
    },
  ],
  "2026-subjectivity": [
    {
      zh: "主体性并不是要求你必须强大，主体性是要你理解此时此刻发生在你身上的情绪、感受、纠结，以及再进一步追问：获得观众的喜欢是这场比赛我的目的吗？",
      en: "Subjectivity does not require you to be strong; it requires you to understand the emotions, feelings, and conflicts happening to you right now, and to further ask: is winning the audience's favor my purpose in this match?",
      noteZh: "先用“并不是……是要……”的否定—修正结构拆掉“主体性等于强大”的预设，再以具体追问把抽象概念落到当下情绪上，让定义有画面、有落点。",
      noteEn: "The 'not... but...' structure first dismantles the assumption that subjectivity equals strength, then grounds the abstract concept in concrete present emotion through a specific question, giving the definition both imagery and a landing point.",
    },
    {
      zh: "主体性不应该被评判和比较，因为从进入评判和比较开始，这就是规训。",
      en: "Subjectivity should not be judged or compared, because once you enter judgment and comparison, that is discipline.",
      noteZh: "用“因为从……开始，这就是……”的因果句式把辩题关键词“规训”直接钉在比较行为上，短促有力，是全场论证的转折枢纽。",
      noteEn: "The causal construction 'because once... that is...' pins the debate's key term 'discipline' directly onto the act of comparison. Brief and forceful, it is the turning hinge of the whole argument.",
    },
    {
      zh: "建立主体性是一个人一生的功课和课题，这是一个进行时，不是一个终结时。",
      en: "Building subjectivity is a lifelong task and project; it's a continuous process, not a final state.",
      noteZh: "“进行时／终结时”的语法比喻把时间维度引入论证，既回应对方要“方法”的急切，又用对仗句式把“慢慢来”提升为一种立场。",
      noteEn: "The grammatical metaphor of 'continuous process versus final state' brings a temporal dimension into the argument, answering the opponent's impatience for a 'method' while elevating 'take it slow' into a stance through parallel structure.",
    },
  ],
  "2026-xiao-virtual-closing": [
    {
      zh: "曾经我也是陈念，但是我没有遇到小北",
      en: "I was once Chen Nian, but I never met Xiao Bei.",
      noteZh: "引用弹幕内容，引发共鸣。",
      noteEn: "Quoting a bullet comment to evoke resonance.",
    },
    {
      zh: "我真实地能够在虚拟故事感觉到，而且我也最渴望的是活人感",
      en: "I can truly feel in fictional stories, and what I desire most is the sense of real people.",
      noteZh: "点明核心观点：追求的是活人感。",
      noteEn: "States the core argument: pursuing the sense of real people.",
    },
    {
      zh: "并不是我主动追求的，而是大家给予的",
      en: "It was not actively pursued by me, but given by everyone.",
      noteZh: "强调真情实感来自他人给予。",
      noteEn: "Emphasizes that genuine emotions come from others' giving.",
    },
  ],
  "2026-xiao-virtual-opening": [
    {
      zh: "我方讲的是表达情绪、产生情绪很对，但是对方在讲的是“该追求”。",
      en: "Our side says expressing emotions and having emotions is right, but the other side is talking about 'should pursue.'",
      noteZh: "区分“产生情绪”与“追求真情实感”，是反方立论的核心。",
      noteEn: "Distinguishing 'having emotions' from 'pursuing genuine emotions' is the core of the opposition's argument.",
    },
    {
      zh: "所有怀抱着要上价值、该追求真情实感，你的观影体验一定是最糟糕的。",
      en: "If you go in with the mindset of extracting value and pursuing genuine emotions, your viewing experience is bound to be the worst.",
      noteZh: "用观影体验类比，说明追求真情实感会破坏体验。",
      noteEn: "Uses the movie-watching experience as an analogy to show that pursuing genuine emotions ruins the experience.",
    },
    {
      zh: "一个好的虚拟的故事，没有意义就是最大的意义，没有价值就应该是它最好的价值。",
      en: "For a good fictional story, having no meaning is the greatest meaning; having no value should be its best value.",
      noteZh: "反方核心主张，强调虚拟故事应摆脱功利性追求。",
      noteEn: "The opposition's core claim, emphasizing that fictional stories should be free from utilitarian pursuits.",
    },
  ],
  ...additionalDebateQuotes,
  ...batch2DebateQuotes,
  ...zhanPangThirtyQuotes,
  ...zhanPangThirtyRecentQuotes,
  ...worldCupFinal2026Quotes,
};
