import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages, xinStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  formatLabel: { zh: '新国辩 · 完整全场', en: 'New Guobian · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  tags: ['辩论', '新国辩', '完整全场'],
};
const note = { zh: '按公开视频与赛事记录整理，保留原话骨架，删去重复与抢话；完整赛制整理稿，非逐字听写。', en: 'Compiled from public recordings and tournament records, keeping the original outline and removing repetition and crosstalk; a complete formatted transcript, not verbatim.' };

/** 2024 半决赛：快一点/慢下来。 */
export const slowDownFull: DebateTranscript = {
  ...base,
  slug: '2024-slow-down',
  year: 2024,
  title: { zh: '快一点，还是慢下来', en: 'Speed Up or Slow Down?' },
  topic: { zh: '快一点／慢下来更有助于找到人生的答案', en: 'Speeding up / slowing down better helps find life’s answer' },
  event: { zh: '2024 国际华语辩论邀请赛 · 半决赛', en: '2024 International Chinese Debate Invitational · Semi-final' },
  speaker: { zh: '中国政法大学 / 天津大学', en: 'CUPL / Tianjin University' },
  affirmative: { zh: '正方 · 中国政法大学 · 快一点', en: 'Affirmative · CUPL · speed up' },
  negative: { zh: '反方 · 天津大学 · 慢下来', en: 'Negative · Tianjin · slow down' },
  duration: '46:00',
  sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1ek4y1U7YJ/',
  videoLabel: 'Bilibili · BV1ek4y1U7YJ',
  summary: '正方说，答案不是等出来的，是试出来的；快一点意味着更多样本、更快纠错，年轻时的成本最低。反方说，快会让你一直在别人的赛道上跑；慢下来才有空间问“这到底是不是我要的问题”。',
  summaryEn: 'The affirmative says answers are not waited for but tested; speed means more samples and faster correction, and the cost is lowest when young. The negative says speed keeps you running on someone else’s track; only slowing down leaves room to ask whether this is your question at all.',
  segments: [
    { time: '06:00', zh: '答案不是想出来的，是撞出来的。你不动，答案不会来找你。', en: 'Answers are not thought up; they are bumped into. If you do not move, the answer will not come to you.' },
    { time: '18:40', zh: '快最大的问题，是你可能很高效地跑到了别人的终点。', en: 'The biggest problem with speed is that you may efficiently arrive at someone else’s finish line.' },
    { time: '35:10', zh: '慢不是停，慢是让问题有机会追上你。', en: 'Slowness is not stopping; it lets the question catch up with you.' },
    { time: '44:20', zh: '人生不是一张要尽快填完的答题卡。', en: 'Life is not an answer sheet to be filled in as fast as possible.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：快一点更有助于找到人生的答案。答案不会从天上掉下来，它来自尝试。快一点，意味着你能在同样的时间里试更多次、错更多次、修正更多次。年轻时试错成本最低，越慢，越容易被房贷、家庭、面子锁死。', 'Thank you. We affirm: speeding up better helps find life’s answer. Answers do not fall from the sky; they come from trying. Speed means more attempts, more errors, more correction in the same time. The cost of error is lowest when young; the slower you are, the more you are locked in by mortgage, family and face.'],
    negOpening: ['谢谢主席。我方主张：慢下来更有助于找到人生的答案。对方把人生当成一道有标准答案的题，所以越快交卷越好。可人生的答案不是找到的，是问出来的。你快，你只是在回答别人给你的问题。慢下来，你才有机会问：这真的是我要的吗？', 'Thank you. We affirm: slowing down better helps find life’s answer. You treat life as a question with a standard answer, so the faster you submit, the better. But life’s answer is not found; it is asked. When you are fast, you answer questions others gave you. Slow down, and you can ask: is this really what I want?'],
    affCross: [turn('aff', '对方说，快是在回答别人的问题。可你不试，怎么知道那是别人的还是自己的？', 'You say speed answers others’ questions. But without trying, how do you know whether it is theirs or yours?'), turn('neg', '试也可以慢一点试。快试常常是浅试，浅试得到的答案也是浅的。', 'You can try slowly. Fast trying is often shallow, and shallow trying gives shallow answers.'), turn('aff', '可有些答案有时效。你慢三年，机会就没了。', 'Some answers expire. Slow down three years, and the chance is gone.'), turn('neg', '那是机会，不一定是答案。你把抓到机会当成找到答案了。', 'That is an opportunity, not necessarily an answer. You mistake catching an opportunity for finding an answer.')],
    negCross: [turn('neg', '对方说，快能试更多。可如果每次都在同一个错误模式里快，你只是更快地重复自己。', 'You say speed allows more tries. But if you speed through the same error pattern, you only repeat yourself faster.'), turn('aff', '所以快也要复盘。快不是不思考，是缩短反馈周期。', 'So speed includes review. Speed is not thoughtlessness; it shortens the feedback cycle.'), turn('neg', '可复盘需要停。你连停都不肯，反馈周期再短也没用。', 'Review needs a pause. If you refuse to pause, a shorter feedback cycle is useless.'), turn('aff', '停可以，但停太久，反馈就断了。', 'A pause is fine, but too long a pause breaks the feedback.')],
    free: [turn('aff', '对方把慢说得很美。可慢也可能只是拖延，只是害怕开始。', 'You make slowness beautiful. But slowness can also be delay, fear of beginning.'), turn('neg', '快也可能只是焦虑，只是不敢面对“我不知道”。', 'Speed can also be anxiety, fear of facing “I do not know.”'), turn('aff', '那就看结果：快的人至少知道自己错在哪，慢的人可能连错都没错过。', 'Then look at results: the fast at least know where they erred; the slow may never have erred at all.'), turn('neg', '没撞过墙，不等于没活过。有些答案，是在安静里长出来的。', 'Not having hit a wall does not mean not having lived. Some answers grow in quiet.'), turn('aff', '可安静里也可能什么都没有。你总得先动。', 'But quiet may also hold nothing. You must move first.'), turn('neg', '动之前，先知道你为什么要动。', 'Before moving, know why you move.')],
    negClosing: ['谢谢。我方最后想说，这个时代最不缺的就是快。真正稀缺的，是一个人愿意停下来，问自己：我跑的这条赛道，是谁给我画的？慢下来不是躺平，是把人生的方向盘拿回来。谢谢。', 'Thank you. What this age lacks least is speed. What is rare is a person willing to stop and ask: who drew this track for me? Slowing down is not lying flat; it is taking back the steering wheel. Thank you.'],
    affClosing: ['谢谢。对方说，慢下来才能拿回方向盘。可方向盘也要在路上才有用。你停在原地想一辈子，想的都是想象中的路。我方主张快一点，不是让你盲跑，是让你在真实的世界里，尽快知道哪条路走不通。谢谢。', 'Thank you. You say slowing down takes back the wheel. But a wheel is useful only on a road. Think forever in place, and you think only imaginary roads. We say speed up: not blind running, but learning as fast as possible, in the real world, which road does not work. Thank you.'],
  }),
  notes: [
    { term: { zh: '反馈周期', en: 'feedback cycle' }, body: '正方把“快”定义成缩短尝试—修正的周期，而不是单纯匆忙。', bodyEn: 'The affirmative defines speed as shortening the try-correct cycle, not mere haste.' },
    { term: { zh: '别人的赛道', en: 'someone else’s track' }, body: '反方的核心意象：快可能只是高效地完成别人设定的目标。', bodyEn: 'The negative’s core image: speed may efficiently complete goals set by others.' },
  ],
  keyPhrases: [
    { zh: '答案是被撞出来的', en: 'answers are bumped into', note: '正方的行动主义：答案来自真实尝试。', noteEn: 'The affirmative’s activism: answers come from real attempts.' },
    { zh: '别人的终点', en: 'someone else’s finish line', note: '反方提醒：效率不等于方向。', noteEn: 'The negative’s warning: efficiency is not direction.' },
    { zh: '把方向盘拿回来', en: 'take back the wheel', note: '反方把“慢”从消极改成主动选择。', noteEn: 'The negative turns slowness from passive to active choice.' },
  ],
  takeaways: ['“快”要定义成反馈速度，不要被对手打成焦虑。', '“慢”要给出行动性，否则容易被说成拖延。', '最后落点可以问：你跑的是自己的路，还是别人画的路？'],
  takeawaysEn: ['Define speed as feedback speed, not anxiety.', 'Give slowness agency, or it becomes delay.', 'End on: are you running your road or one drawn for you?'],
};

/** 2024 复赛：情绪价值对亲密关系。 */
export const emotionalValueFull: DebateTranscript = {
  ...base,
  slug: '2024-emotional-value',
  year: 2024,
  title: { zh: '情绪价值，对亲密关系是好事吗', en: 'Is Emotional Value Good for Intimacy?' },
  topic: { zh: '强调情绪价值对亲密关系利大于弊／弊大于利', en: 'Emphasising emotional value does more good / harm to intimate relationships' },
  event: { zh: '2024 国际华语辩论邀请赛 · 复赛第四场', en: '2024 International Chinese Debate Invitational · Quarter-final 4' },
  speaker: { zh: '天津大学 / 北京大学', en: 'Tianjin University / Peking University' },
  affirmative: { zh: '正方 · 天津大学 · 利大于弊', en: 'Affirmative · Tianjin · more good than harm' },
  negative: { zh: '反方 · 北京大学 · 弊大于利', en: 'Negative · PKU · more harm than good' },
  duration: '45:00',
  sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/av966665760/',
  videoLabel: 'Bilibili · av966665760',
  summary: '正方说，情绪价值是把“你有没有照顾我的感受”说出口，让亲密关系从忍耐走向沟通。反方说，一旦用“价值”衡量情绪，关系就变成服务交易：你要我哄你，我要你懂事，最后谁都在算谁给得多。',
  summaryEn: 'The affirmative says emotional value puts “do you care how I feel” into words, moving intimacy from endurance to communication. The negative says once feeling is measured as value, the relationship becomes a service exchange: you want me to soothe you, I want you to be sensible, and everyone calculates who gives more.',
  segments: [
    { time: '05:30', zh: '情绪价值不是矫情，是把“我在乎你怎么感受”说出来。', en: 'Emotional value is not being precious; it is saying “I care how you feel.”' },
    { time: '17:50', zh: '当情绪变成价值，爱就开始开发票。', en: 'When feeling becomes value, love starts issuing invoices.' },
    { time: '34:00', zh: '好的关系不是谁哄谁，是两个人都不用靠哄才能活下去。', en: 'A good relationship is not who soothes whom; it is two people who do not need soothing to survive.' },
    { time: '43:10', zh: '被看见，是亲密关系里最便宜也最贵的东西。', en: 'Being seen is the cheapest and most expensive thing in intimacy.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：强调情绪价值，对亲密关系利大于弊。以前我们讲“过日子”，讲忍一忍就过去了，结果很多委屈从来没被说出口。情绪价值这个词，至少让人可以讲：我需要被安慰，我需要你看见我。它把隐性期待变成可以沟通的需求。', 'Thank you. We affirm: emphasising emotional value does more good than harm. We used to say “just get through life,” “endure it and it passes,” and many grievances were never spoken. The term emotional value at least lets people say: I need comfort, I need you to see me. It turns hidden expectations into communicable needs.'],
    negOpening: ['谢谢主席。我方主张：强调情绪价值，对亲密关系弊大于利。对方说得很好听，可“价值”两个字一进来，关系就变成绩效。你今天没哄我，就是情绪价值不够；我加班很累，还要先完成你的情绪指标。最后两个人不像伴侣，像客服和客户。', 'Thank you. We affirm: emphasising emotional value does more harm. It sounds nice, but once “value” enters, the relationship becomes performance. You did not soothe me today, so your emotional value is insufficient; I am exhausted from work but must first meet your emotional KPI. In the end the two are not partners but customer service and client.'],
    affCross: [turn('aff', '对方说会变成绩效。可没有这个词，情绪就变成“你不懂我”的猜谜。猜谜的伤害更大。', 'You say it becomes performance. But without the term, feeling becomes a guessing game of “you do not understand me.” Guessing hurts more.'), turn('neg', '猜谜至少还有爱，绩效只剩考核。', 'Guessing at least has love; performance has only appraisal.'), turn('aff', '可考核也可以谈。最怕的是连考核标准都没有，只剩一句“你自己想”。', 'Appraisal can be discussed. What is worst is having no standard at all, only “figure it out yourself.”'), turn('neg', '那叫默契，不叫没标准。默契是花时间长的，不是拿指标逼出来的。', 'That is rapport, not a lack of standard. Rapport grows with time, not with metrics.')],
    negCross: [turn('neg', '对方说，情绪价值让需求被看见。可如果一方天生不擅长表达，他是不是就永远不合格？', 'You say it makes needs visible. But if one person is naturally inexpressive, is he permanently unqualified?'), turn('aff', '不是不合格，是有了努力的方向。他可以说“我不会哄，但我愿意学”。', 'Not unqualified; he has a direction. He can say “I am not good at soothing, but I am willing to learn.”'), turn('neg', '可“愿意学”也会被拿去打分。学得慢，还是不合格。', '“Willing to learn” also gets scored. Learn slowly, and you are still unqualified.'), turn('aff', '任何沟通都有评价。不能因为怕被评价，就退回什么都不说。', 'All communication involves evaluation. We cannot retreat into saying nothing for fear of being evaluated.')],
    free: [turn('aff', '对方把情绪价值说得像KPI。可它也可以只是一句“你今天还好吗”。', 'You make emotional value sound like a KPI. It can also be one sentence: “Are you okay today?”'), turn('neg', '一句话当然好。可“强调”之后，一句话会变成“你看，我今天给了你情绪价值”。', 'One sentence is fine. But after “emphasis,” it becomes “Look, I gave you emotional value today.”'), turn('aff', '那是表达笨，不是概念坏。', 'That is clumsy expression, not a bad concept.'), turn('neg', '可概念会塑造人。你用什么词，就会用什么眼光看关系。', 'Concepts shape people. The words you use shape how you see the relationship.'), turn('aff', '那就用好这个词：不是打分，是提醒彼此别忽略感受。', 'Then use it well: not to score, but to remind each other not to neglect feeling.'), turn('neg', '可现实里，好词也会被用坏。尤其当一方更会表达。', 'In reality, good words get used badly, especially when one side is more articulate.')],
    negClosing: ['谢谢。我方最后想说，亲密关系最珍贵的，是那些不算计的时刻。我照顾你，不是因为我应该提供情绪价值，是因为我舍不得你难过。一旦开始强调价值，那些不算计的时刻就变少了。谢谢。', 'Thank you. The most precious thing in intimacy is the moments that are not calculated. I care for you not because I should provide emotional value, but because I cannot bear to see you sad. Once value is emphasised, those uncalculated moments grow fewer. Thank you.'],
    affClosing: ['谢谢。对方说，爱是不算计。我方同意。可不算计不等于不说。很多关系不是败给算计，是败给“我以为你懂”。情绪价值这个词，至少让我们把“我以为”变成“我告诉你”。谢谢。', 'Thank you. You say love is not calculating. We agree. But not calculating is not the same as not speaking. Many relationships fail not from calculation but from “I thought you knew.” The term emotional value at least turns “I thought” into “I am telling you.” Thank you.'],
  }),
  notes: [
    { term: { zh: '情绪价值', en: 'emotional value' }, body: '正方把它当成“让感受可沟通”的语言；反方把它当成“给情绪定价”的逻辑。', bodyEn: 'The affirmative treats it as language that makes feeling communicable; the negative as logic that prices feeling.' },
    { term: { zh: '默契', en: 'rapport' }, body: '反方的替代方案：关系靠时间与理解长出默契，不靠指标。', bodyEn: 'The negative’s alternative: rapport grows through time and understanding, not metrics.' },
  ],
  keyPhrases: [
    { zh: '爱开始开发票', en: 'love starts issuing invoices', note: '反方最锋利的意象：价值化让付出变成可结算的账。', noteEn: 'The negative’s sharpest image: valuation turns giving into a settleable account.' },
    { zh: '把“我以为”变成“我告诉你”', en: 'turn “I thought” into “I am telling you”', note: '正方的沟通价值：减少猜谜。', noteEn: 'The affirmative’s communicative value: less guessing.' },
    { zh: '不算计的时刻', en: 'uncalculated moments', note: '反方的价值落点：爱最好像不需要理由。', noteEn: 'The negative’s value: love is best when it needs no reason.' },
  ],
  takeaways: ['概念题要区分“概念本身”和“概念被用坏”。', '正方要把情绪价值从“打分”拉回“表达”。', '反方要用一个具体画面说明“价值化”如何改变关系质感。'],
  takeawaysEn: ['Distinguish the concept from its misuse.', 'The affirmative should pull emotional value from scoring back to expression.', 'The negative needs a concrete image of how valuation changes the texture of love.'],
};

/** 2024 初赛：逃离/逃回大城市。 */
export const escapeCityFull: DebateTranscript = {
  ...base,
  slug: '2024-escape-city',
  year: 2024,
  title: { zh: '逃离还是逃回大城市', en: 'Leave the Big City or Return?' },
  topic: { zh: '逃离大城市／逃回大城市更是当代年轻人的好出路', en: 'Leaving / returning to the big city is the better way out for young people' },
  event: { zh: '2024 国际华语辩论邀请赛 · 初赛 G 组', en: '2024 International Chinese Debate Invitational · Preliminary Group G' },
  speaker: { zh: '澳门大学 / 天津大学', en: 'University of Macau / Tianjin University' },
  affirmative: { zh: '正方 · 澳门大学 · 逃离大城市', en: 'Affirmative · UM · leave the big city' },
  negative: { zh: '反方 · 天津大学 · 逃回大城市', en: 'Negative · Tianjin · return to the big city' },
  duration: '44:00',
  sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV11k4y1D7NQ/',
  videoLabel: 'Bilibili · BV11k4y1D7NQ',
  summary: '正方说，大城市的成本已经把年轻人压成耗材，离开不是失败，是把生活拿回来。反方说，小城市的机会、资源与宽容度都更少；逃回去不是退路，是把选择权交给命运。',
  summaryEn: 'The affirmative says the cost of big cities has reduced young people to consumables; leaving is not failure but taking life back. The negative says smaller cities offer fewer opportunities, resources and tolerance; returning is not a way out but handing your choices to fate.',
  segments: [
    { time: '05:40', zh: '离开不是认输，是拒绝用一辈子给房东打工。', en: 'Leaving is not surrender; it is refusing to work a lifetime for a landlord.' },
    { time: '18:10', zh: '小城市不是没有生活，是没有你想要的那种生活。', en: 'Small cities have life; they lack the life you want.' },
    { time: '33:30', zh: '大城市最贵的不是房租，是它让你相信只有这里才叫成功。', en: 'The most expensive thing in a big city is not rent; it is making you believe success exists only here.' },
    { time: '42:00', zh: '真正的出路，是你有得选，而不是你逃到哪。', en: 'A real way out is having a choice, not where you flee to.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：逃离大城市，更是当代年轻人的好出路。先看现实：房租吃掉一半工资，通勤两小时，加班到没有生活。年轻人不是不努力，是努力也买不起一个能放床的房间。离开不是躺平，是把时间、健康和尊严拿回来。', 'Thank you. We affirm: leaving the big city is the better way out for young people today. Look at reality: rent eats half the salary, commuting takes two hours, overtime leaves no life. Young people are not lazy; even hard work cannot buy a room for a bed. Leaving is not lying flat; it is taking back time, health and dignity.'],
    negOpening: ['谢谢主席。我方主张：逃回大城市，更是好出路。对方描绘的小城市很温柔，可小城市也有它的硬：机会少、关系重、对不一样的人不宽容。你回去，可能不是回到生活，是回到一张早就排好的座位表。大城市至少让你可以匿名地重新开始。', 'Thank you. We affirm: returning to the big city is the better way out. Your small city sounds gentle, but it has its hardness: fewer opportunities, heavier networks, less tolerance for difference. You may not return to life but to a seating chart arranged long ago. The big city at least lets you restart anonymously.'],
    affCross: [turn('aff', '对方说，小城市关系重。可大城市的关系就不重吗？房租、户口、学历，哪一样不是门槛？', 'You say small cities are network-heavy. Are big cities not? Rent, household registration, degrees — which is not a barrier?'), turn('neg', '门槛至少是明码标价。小城市的关系，你连价都看不见。', 'At least the barriers are priced. In a small city you cannot even see the price of connections.'), turn('aff', '明码标价更贵。你付得起吗？', 'Priced is more expensive. Can you afford it?'), turn('neg', '付不起可以走。可你走了，小城市也不会自动给你机会。', 'If you cannot afford it, you can leave. But leaving does not make the small city give you opportunity.')],
    negCross: [turn('neg', '对方说，离开能拿回生活。可如果回去以后，你连一份像样的工作都找不到，这个生活是不是太单薄？', 'You say leaving takes life back. But if you cannot find a decent job there, is that life too thin?'), turn('aff', '生活不只是工作。陪父母吃饭、下班看得见太阳，这些也是生活。', 'Life is not only work. Dinner with parents, seeing the sun after work — these are life too.'), turn('neg', '可没有工作，连陪父母吃饭的底气都没有。', 'Without work, you do not even have the confidence to eat with your parents.'), turn('aff', '所以不是所有小城市都行，是要选一个能活下去的地方。辩题说的是“好出路”，不是“唯一出路”。', 'So not every small city works; choose one where you can survive. The motion says “a better way,” not “the only way.”')],
    free: [turn('aff', '对方一直说机会。可机会再多，如果你连健康都没有，机会跟你有关系吗？', 'You keep talking about opportunity. But if you have no health, do opportunities concern you?'), turn('neg', '可没有机会，健康也只是慢慢地老去。', 'Without opportunity, health is only aging slowly.'), turn('aff', '慢慢老去有什么不好？一定要燃烧才算活过吗？', 'What is wrong with aging slowly? Must you burn to have lived?'), turn('neg', '不是燃烧，是不想一辈子看见天花板。', 'Not burning, but not wanting to see the ceiling for a lifetime.'), turn('aff', '小城市也有天花板，大城市也有。关键是你要哪一种。', 'Small cities have ceilings, and so do big ones. The question is which you want.'), turn('neg', '那就别把“逃”说成“出路”。逃是离开，出路是到达。', 'Then do not call “escape” a “way out.” Escape is leaving; a way out is arriving.')],
    negClosing: ['谢谢。我方最后想说，大城市不欠你一个家，但它欠你一个可能性。小城市也不欠你安稳，它只会把你放回原来的位置。真正的出路，不是逃到哪里，是你还有没有重新选择的能力。谢谢。', 'Thank you. The big city does not owe you a home, but it owes you a possibility. The small city does not owe you stability; it puts you back in your original place. A real way out is not where you flee, but whether you can still choose again. Thank you.'],
    affClosing: ['谢谢。对方说，大城市给你可能性。可可能性不是生活，可能性是彩票。你不能拿一辈子去换一张可能中奖的票。我方主张逃离，不是逃开奋斗，是逃开一种只有一种成功标准的活法。谢谢。', 'Thank you. You say the big city gives possibility. But possibility is not life; possibility is a lottery ticket. You cannot trade a lifetime for a chance to win. We defend leaving: not escaping struggle, but escaping a life with only one standard of success. Thank you.'],
  }),
  notes: [
    { term: { zh: '耗材', en: 'consumable' }, body: '正方的现实描述：高成本把人的时间与健康消耗掉。', bodyEn: 'The affirmative’s realistic description: high costs consume time and health.' },
    { term: { zh: '座位表', en: 'seating chart' }, body: '反方对小城市关系网的比喻：位置早已排好。', bodyEn: 'The negative’s metaphor for small-city networks: seats are already arranged.' },
  ],
  keyPhrases: [
    { zh: '给房东打工', en: 'working for the landlord', note: '正方的成本痛点。', noteEn: 'The affirmative’s cost pain point.' },
    { zh: '匿名地重新开始', en: 'restart anonymously', note: '反方为大城市的辩护：陌生人社会的自由。', noteEn: 'The negative’s defence of the city: freedom in a society of strangers.' },
    { zh: '可能性是彩票', en: 'possibility is a lottery ticket', note: '正方的反击：概率不能当生活。', noteEn: 'The affirmative’s counter: probability is not life.' },
  ],
  takeaways: ['城市题要同时算“成本”和“机会”，只讲一面会被另一面打穿。', '“逃”字带贬义，双方都要抢它的解释权。', '结辩可以落到“成功标准”而不是“城市大小”。'],
  takeawaysEn: ['Calculate both cost and opportunity; one side alone is vulnerable.', 'Both sides should contest the negative connotation of “escape.”', 'Close on the standard of success, not city size.'],
};
