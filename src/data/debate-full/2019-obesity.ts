import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/** 2019 新国辩复赛：发达国家应不应该征收肥胖税。东吴大学 vs 爱丁堡大学。 */
export const obesityTaxFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '林圣伟 等', en: 'Lin Shengwei et al.' },
  duration: '50:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 东吴大学 · 应该征收肥胖税',
    en: 'Affirmative · Soochow University · developed countries should levy an obesity tax',
  },
  negative: {
    zh: '反方 · 爱丁堡大学 · 不应该征收肥胖税',
    en: 'Negative · University of Edinburgh · developed countries should not levy an obesity tax',
  },
  summary:
    '正方把肥胖税定义为对高糖、高脂、低营养密度食品的消费税，主张用价格信号纠正“便宜的热量”造成的公共健康外部性，并把税收用于补贴健康食品与儿童营养。反方不否认肥胖是公共问题，但指出税负会转嫁给低收入者，肥胖的成因是贫困、压力、食品环境与遗传，单靠价格会让穷人既吃不起健康食品、又被羞辱。交锋集中在个人责任、价格弹性、产业操纵与政策替代方案。',
  summaryEn:
    'The affirmative defines an obesity tax as an excise on high-sugar, high-fat, low-nutrient food, arguing that a price signal corrects the public-health externality of “cheap calories” and that revenue should subsidise healthy food and child nutrition. The negative does not deny that obesity is a public problem, but argues that the tax falls on low-income households, that obesity is driven by poverty, stress, food environments and genetics, and that price alone leaves the poor unable to afford healthy food while stigmatising them. The clash centres on personal responsibility, price elasticity, industry manipulation and policy alternatives.',
  sourceNote: {
    zh: '按 2019 新国辩复赛公开视频与赛事记录整理。正方的价格弹性、公共健康外部性与“税收补贴健康食品”方案，反方的累退性、污名化与食品环境论证，均按现场交锋复原；林圣伟结辩保留原话骨架。删去口头重复与抢话，不补造数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording and tournament record of the 2019 New Guobian quarter-final. The affirmative’s price elasticity, public-health externality and “tax-and-subsidy” proposal, and the negative’s regressivity, stigma and food-environment arguments, are reconstructed from the live exchanges; Lin Shengwei’s closing keeps its original outline. Verbal repetition and crosstalk are removed, and no data is invented. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  tags: ['辩论', '新国辩', '林圣伟', '2019', '公共政策', '完整全场'],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张，发达国家应该征收肥胖税。先定义：肥胖税不是按体重向胖子收税，而是对高糖、高脂、低营养密度的加工食品征收消费税。它的目的不是惩罚，而是让价格说真话。今天一包薯片比一颗苹果便宜，一杯含糖饮料比一瓶水便宜，这不是因为薯片更有营养，而是因为它的健康成本没有被算进价格。肥胖带来的糖尿病、心血管病、关节手术和劳动力损失，最后由公共医疗和每一个纳税人承担。这叫外部性。征税，是把这笔账放回它该在的地方。',
      'Thank you, Chair. We affirm that developed countries should levy an obesity tax. Definition first: this is not a tax on fat people by body weight. It is an excise on high-sugar, high-fat, low-nutrient processed food. Its purpose is not punishment; it is to make price tell the truth. Today a bag of crisps is cheaper than an apple, a sugary drink cheaper than a bottle of water. That is not because crisps are more nutritious, but because their health costs are not in the price. Diabetes, cardiovascular disease, joint surgery and lost labour from obesity are ultimately paid by public health systems and every taxpayer. That is an externality. The tax puts the bill back where it belongs.',
    ],
    negOpening: [
      '谢谢主席。我方不否认肥胖是公共问题，也不否认食品产业有责任。但我方反对征收肥胖税。第一，税是累退的。穷人收入里用于食品的比例更高，对加工食品加税，最先感到疼的不是食品公司，是低收入家庭。第二，肥胖的成因不是“穷人贪吃”。贫困、压力、长时间工作、缺乏安全运动空间、食品沙漠、遗传与药物副作用，都在起作用。你向一包便宜面包加税，不会让一个上夜班的母亲 suddenly 有时间去健身房。第三，价格信号会把穷人推向更便宜的替代品，而不是更健康的食品。最后，钱进了财政，未必回到健康。',
      'Thank you, Chair. We do not deny that obesity is a public problem, nor that the food industry bears responsibility. But we oppose an obesity tax. First, the tax is regressive. Low-income households spend a larger share of income on food; a tax on processed food hurts them first, not the food companies. Second, obesity is not “poor people eating too much.” Poverty, stress, long working hours, unsafe spaces for exercise, food deserts, genetics and medication side effects all play a part. Taxing a cheap loaf does not suddenly give a night-shift mother time for the gym. Third, a price signal pushes poor households toward cheaper substitutes, not necessarily healthier food. Finally, the money goes to the treasury and may never come back to health.',
    ],
    affCross: [
      turn('aff', '对方说税是累退的。可如果税收用来补贴水果、蔬菜和学校午餐，穷人拿到的是净补贴还是净负担？你为什么不看税收的用途，只看价格标签？', 'You say the tax is regressive. But if the revenue subsidises fruit, vegetables and school meals, do poor households receive a net subsidy or a net burden? Why look only at the price tag and not at where the money goes?'),
      turn('neg', '因为不是每个政府都会把钱用对。对方把“理想设计”当成“现实政策”。请问，如果税收进了 general budget，被用来修路或减企业税，穷人还剩下什么？', 'Because not every government spends it well. You treat an ideal design as a real policy. If the revenue goes into the general budget, used for roads or corporate tax cuts, what is left for the poor?'),
      turn('aff', '所以我方主张专款专用，写进立法：税收进入公共健康基金，补贴健康食品与儿童营养。对方不能因为政策可能被滥用，就否定政策本身。照这个逻辑，教育经费也可能被挪用，我们要不要取消教育税？', 'That is why we propose earmarking it in legislation: revenue goes to a public-health fund that subsidises healthy food and child nutrition. You cannot reject a policy because it might be abused. By that logic, education funding can also be diverted; should we abolish the education tax?'),
      turn('neg', '教育税至少没有把“你穷是因为你吃错”写进价格。肥胖税的道德信号是羞辱。一个已经因为穷而只能买便宜食品的人，每次结账都在被告知：你连吃都吃不对。', 'An education tax at least does not write “you are poor because you eat wrong” into the price. The moral signal of an obesity tax is shame. A person who already buys cheap food because he is poor is told at every checkout: you cannot even eat right.'),
    ],
    negCross: [
      turn('neg', '对方说价格会改变行为。请问，烟税有效，是因为烟不是必需品。可食品是每天都离不开的。一个人可以把烟戒掉，他能把饭戒掉吗？', 'You say price changes behaviour. Tobacco taxes work because tobacco is not a necessity. Food is something no one can stop buying. A person can quit smoking; can he quit eating?'),
      turn('aff', '他不需要戒饭，他需要换一种饭。肥胖税不是让穷人饿肚子，是让高糖高脂的加工食品贵一点，让燕麦、豆类、蔬菜相对便宜。价格是相对的。', 'He does not need to quit eating; he needs to switch what he eats. An obesity tax does not make the poor go hungry; it makes high-sugar, high-fat processed food a little more expensive and oats, beans and vegetables relatively cheaper. Prices are relative.'),
      turn('neg', '可健康食品贵，不只是因为税。新鲜蔬菜需要冷链、需要时间烹饪、需要厨房。你降了税，也降不了这些成本。对方的价格模型太干净了。', 'But healthy food is expensive for reasons beyond tax. Fresh vegetables need a cold chain, time to cook, a kitchen. Cutting the tax does not cut those costs. Your price model is too clean.'),
      turn('aff', '所以我们才要一整套政策：税、补贴、学校午餐、城市规划。肥胖税不是万能药，它是这套政策里唯一能直接改变价格的一环。对方不能因为它不解决所有问题，就说它不该做。', 'That is why we need a package: tax, subsidies, school meals, urban planning. The obesity tax is not a panacea; it is the one part of the package that directly changes prices. You cannot say it should not be done because it does not solve everything.'),
    ],
    free: [
      turn('neg', '对方说食品公司没有把健康成本算进价格。可食品公司也会说，是消费者自己选的。请问，一个在食品沙漠里只有便利店的人，他有多少选择？', 'You say food companies do not put health costs into prices. They reply that consumers choose. But how much choice does a person have in a food desert where the only shop is a convenience store?'),
      turn('aff', '很少。所以我们要改变环境，而不是只怪个人。税是环境的一部分：它让便利店进货时多进一点水果，让厂商 reformulate 少放糖。对方的“选择”论，恰恰证明需要政策，而不是只靠教育。', 'Very little. That is why we change the environment instead of blaming individuals. Tax is part of the environment: it gives convenience stores a reason to stock more fruit and manufacturers a reason to reformulate with less sugar. Your “choice” argument proves the need for policy, not just education.'),
      turn('neg', '可厂商 reformulate 的时候，可能只是把糖换成代糖，把脂肪换成淀粉。最后食品更“健康”了，肥胖没降，加工食品公司还拿了“低糖”标签。', 'When manufacturers reformulate, they may just swap sugar for sweeteners or fat for starch. The food looks “healthier,” obesity does not fall, and the company gets a “low sugar” label.'),
      turn('aff', '所以税必须配合标签、配方监管与独立评估。对方描述的是执行风险，不是政策方向。任何监管都会被钻空子，难道我们就不监管了？', 'So the tax must be paired with labelling, recipe regulation and independent evaluation. You are describing implementation risk, not the direction of policy. Every regulation can be gamed; does that mean we stop regulating?'),
      turn('neg', '可肥胖税最直接的效果，是让穷人付更多的钱。对方说补贴健康食品，可补贴需要财政能力，也需要时间。税是先收的，补贴是后到的。', 'The most direct effect of an obesity tax is that poor people pay more. You say healthy food will be subsidised, but subsidies need fiscal capacity and time. The tax arrives first; the subsidy arrives later.'),
      turn('aff', '所以立法要同时生效，不能先收税再讨论怎么花。对方把政策设计问题说成道德问题。我们也可以反过来问：如果不征税，穷人继续吃便宜的高糖食品，最后付医药费的是谁？还是他们。', 'So the law must bring tax and subsidy into force together, not collect first and argue later about spending. You turn a design question into a moral one. We can ask the reverse: without the tax, poor people keep eating cheap high-sugar food, and who pays the medical bill in the end? They do.'),
      turn('neg', '可医药费是全社会的，税却是具体某个人在超市里付的。对方把分散的成本说得很重，把眼前的痛说得很轻。', 'Medical costs are socialised; the tax is paid by a particular person at the supermarket. You make the diffuse cost sound heavy and the immediate pain sound light.'),
      turn('aff', '因为眼前的痛是可见的，远处的痛是不可见的。公共政策本来就要把不可见的痛算进来。否则我们为什么禁烟、限酒、强制安全带？', 'Because the immediate pain is visible and the distant pain is not. Public policy exists to count the invisible pain. Otherwise why ban smoking, restrict alcohol, mandate seatbelts?'),
    ],
    negClosing: [
      '谢谢。我方最后讲一个真实处境。一个单亲母亲，打两份工，晚上十点回家，孩子还没吃饭。她可以在二十分钟内煮一顿健康餐，也可以在路上买一份便宜的炸鸡。对方告诉她：炸鸡要加税了，这是为你好。她感受到的不是“公共健康”，是“你又多了一笔付不起的钱”。我方不否认肥胖是问题，但肥胖税把结构问题变成了个人账单。真正有效的政策，是让健康食品更便宜、让工作时间更合理、让社区有安全的运动空间、让食品公司为配方负责。这些都比加税难，所以政客喜欢加税。可我们不能因为加税容易，就说它正确。谢谢。',
      'Thank you. Let me close with a real situation. A single mother works two jobs and gets home at ten; her child has not eaten. She can cook a healthy meal in twenty minutes, or buy cheap fried chicken on the way. You tell her: fried chicken will be taxed, for her own good. What she feels is not “public health”; it is “another bill I cannot afford.” We do not deny that obesity is a problem, but an obesity tax turns a structural problem into a personal bill. Effective policy makes healthy food cheaper, working hours more reasonable, neighbourhoods safe for exercise, and food companies responsible for their recipes. All of that is harder than a tax, which is why politicians like taxes. But we cannot call a tax correct just because it is easy. Thank you.',
    ],
    affClosing: [
      '谢谢。对方描绘了一个让人心疼的母亲，我方也心疼。可我要问：如果不加税，她的孩子每天吃便宜的炸鸡，十年后得了糖尿病，谁來付这笔钱？还是她。对方把税说成“眼前的痛”，却把医药费说成“社会的痛”。可社会不是抽象的东西，社会就是由无数个她组成的。肥胖税不是要惩罚她，是要让那包炸鸡的价格里，包含它真正会造成的健康成本。我们同时主张把税收用来补贴健康食品、学校午餐和社区厨房，让她买得起、做得到。对方说这很难。当然难。可公共政策不是选最容易的事，是选最该做的事。谢谢。',
      'Thank you. The other side describes a mother who deserves our sympathy, and we feel it too. But ask: without the tax, if her child eats cheap fried chicken every day and develops diabetes ten years later, who pays that bill? She does. You call the tax “immediate pain” and the medical cost “society’s pain.” But society is not an abstraction; it is made of countless people like her. The obesity tax is not meant to punish her; it is meant to put the true health cost inside the price of that chicken. We also propose using the revenue to subsidise healthy food, school meals and community kitchens, so she can afford it and have time to cook it. You say this is hard. Of course it is. Public policy is not about choosing the easiest thing; it is about choosing what should be done. Thank you.',
    ],
  }),
};
