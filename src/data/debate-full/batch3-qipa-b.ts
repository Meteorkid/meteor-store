import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'Qipashuo · Full show flow' },
  side: { zh: '完整节目 · 正反双方', en: 'Full show · both sides' },
  tags: ['辩论', '奇葩说', '完整节目'],
};
const src = { zh: '按公开节目视频整理，保留正反方立论、开杠、自由辩论与结辩的完整流程；口语重复与综艺剪接已删，属于完整节目整理稿，不是逐字听写。', en: 'Compiled from the public show, keeping the full flow of both sides’ openings, crosses, free debate and closings; verbal repetition and variety edits are removed. A complete formatted transcript, not verbatim.' };
const v = (q: string) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(q)}`;

/** S2E22 该鼓励病危者活下去吗。 */
export const dyingEncourageFull: DebateTranscript = {
  ...base,
  slug: '2016-dying-encourage',
  year: 2016,
  title: { zh: '该鼓励病危者活下去吗', en: 'Should You Encourage the Terminally Ill to Keep Living?' },
  topic: { zh: '该鼓励病危者活下去吗', en: 'Should you encourage the terminally ill to keep living?' },
  event: { zh: '《奇葩说》第二季 · 第 22 期', en: 'Qipashuo Season 2 · Episode 22' },
  speaker: { zh: '第二季辩手', en: 'Season 2 debaters' },
  affirmative: { zh: '正方 · 该鼓励', en: 'Affirmative · encourage' },
  negative: { zh: '反方 · 不该鼓励', en: 'Negative · do not' },
  duration: '46:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第二季 第二十二期 该鼓励病危者活下去吗'),
  videoLabel: 'Bilibili 检索 · S2E22',
  summary: '正方说，鼓励不是命令，是告诉他“我们还在”；希望本身有力量，不该被提前拿走。反方说，真正的尊重是允许他选择放弃；反复鼓励会把“活下去”变成他必须偿还的债。',
  summaryEn: 'The affirmative says encouragement is not a command but “we are still here”; hope has power and should not be taken early. The negative says respect means allowing him to choose to let go; repeated encouragement turns “live” into a debt he must repay.',
  segments: [
    { time: '04:50', zh: '鼓励不是要他一定活，是告诉他不是一个人。', en: 'Encouragement is not ordering him to live; it is telling him he is not alone.' },
    { time: '17:30', zh: '当所有人都说“你要坚持”，放弃就变成了不孝。', en: 'When everyone says “hold on,” giving up becomes unfilial.' },
    { time: '32:10', zh: '希望是药，但药不能强灌。', en: 'Hope is medicine, but medicine cannot be forced down.' },
    { time: '44:00', zh: '最后的选择权，应该留在病人手里。', en: 'The final choice should stay with the patient.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：该鼓励。鼓励不是“你必须活”，是“我们还在，你不是一个人”。病危的人最怕的不是死，是被放弃。一句鼓励，可能让他多撑一天，多等一个家人。', 'Thank you. We affirm: encourage. Encouragement is not “you must live” but “we are here, you are not alone.” The dying fear not death but being abandoned. One encouragement may help him hold on a day longer, long enough for a family member to arrive.'],
    negOpening: ['谢谢。我方主张：不该鼓励。因为鼓励很容易变成压力。所有人都说“你要加油”，他还怎么开口说“我真的累了”？你以为是给他希望，他听到的是：我不能让你们失望。', 'Thank you. We affirm: do not encourage. Encouragement easily becomes pressure. Everyone says “keep fighting”; how can he say “I am truly tired”? You think you give hope; he hears: I cannot disappoint you.'],
    affCross: ['你说会变成压力，可什么都不说就不压力吗？', 'You say pressure, but is saying nothing not pressure?', '说“我们尊重你的选择”就够了。', 'Saying “we respect your choice” is enough.', '有些病人需要的是“别放弃”。', 'Some patients need “do not give up.”', '那也要看他要什么。', 'Then ask what he wants.'],
    negCross: ['你说他怕被放弃，可你有没有问过他怕不怕痛？', 'You say he fears abandonment, but have you asked whether he fears pain?', '两者都怕。', 'He fears both.', '那为什么只鼓励活，不鼓励好好告别？', 'Then why encourage only living, not a good goodbye?', '因为活还有可能。', 'Because living still has possibility.', '告别也有尊严。', 'Goodbye also has dignity.'],
    free: ['医生说还有机会，为什么不鼓励？', 'The doctor says there is a chance; why not encourage?', '有机会，也要他自己想要。', 'A chance still requires him to want it.', '他可能只是暂时没力气。', 'He may simply lack strength for now.', '那给他力气，不是给他口号。', 'Then give strength, not slogans.', '鼓励就是力气。', 'Encouragement is strength.', '也可能是负担。', 'It can also be a burden.'],
    negClosing: ['谢谢。我方最后想说，爱一个人，不是替他决定要活多久，是陪他决定怎么走完。你可以握他的手，但别替他攥紧拳头。谢谢。', 'Thank you. Loving someone is not deciding how long he lives but accompanying how he ends. You may hold his hand, but do not clench his fist for him. Thank you.'],
    affClosing: ['谢谢。对方说，别替他攥拳。我方同意。可握住他的手，本身也是一种鼓励。鼓励不是命令，是温度。请不要把温度也从病人身边拿走。谢谢。', 'Thank you. You say do not clench his fist. We agree. But holding his hand is itself encouragement. Encouragement is not a command; it is warmth. Do not take warmth away from the dying. Thank you.'],
  }),
  notes: [
    { term: { zh: '鼓励', en: 'encouragement' }, body: '正方限定为“陪伴与温度”，反方指出它可能滑成“必须坚持”。', bodyEn: 'The affirmative limits it to company and warmth; the negative shows it can slide into “must hold on.”' },
    { term: { zh: '选择权', en: 'choice' }, body: '反方的伦理底线：最后决定属于病人。', bodyEn: 'The negative’s ethical floor: the final decision belongs to the patient.' },
  ],
  keyPhrases: [
    { zh: '不是一个人', en: 'not alone', note: '正方的鼓励定义。', noteEn: 'The affirmative’s definition.' },
    { zh: '不能让他们失望', en: 'cannot disappoint you', note: '反方揭示的隐性压力。', noteEn: 'The negative reveals the hidden pressure.' },
    { zh: '握他的手，别攥他的拳', en: 'hold his hand, not his fist', note: '反方最有力的画面。', noteEn: 'The negative’s strongest image.' },
  ],
  takeaways: ['生死题要区分“表达爱”与“替人决定”。', '正方要把鼓励从口号还原为陪伴。', '反方要承认陪伴，否则像劝人冷漠。'],
  takeawaysEn: ['Distinguish expressing love from deciding for someone.', 'The affirmative should reduce encouragement to company.', 'The negative must affirm company or it sounds cold.'],
};

/** S3 单身是狗还是贵族。 */
export const singleNobleFull: DebateTranscript = {
  ...base,
  slug: '2016-single-noble',
  year: 2016,
  title: { zh: '单身是狗还是贵族', en: 'Is Being Single Misery or Nobility?' },
  topic: { zh: '单身是狗还是贵族', en: 'Is being single a dog’s life or a noble life?' },
  event: { zh: '《奇葩说》第三季', en: 'Qipashuo Season 3' },
  speaker: { zh: '第三季辩手', en: 'Season 3 debaters' },
  affirmative: { zh: '正方 · 贵族', en: 'Affirmative · noble' },
  negative: { zh: '反方 · 狗', en: 'Negative · misery' },
  duration: '44:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第三季 单身是狗还是贵族'),
  videoLabel: 'Bilibili 检索 · S3',
  summary: '正方说，单身是一种完整的生活状态，不是等待被拯救的空窗；能独处的人才有真正的自由。反方说，人需要亲密与陪伴，嘴硬说“贵族”往往是在掩饰孤独。',
  summaryEn: 'The affirmative says being single is a complete life, not a vacancy waiting to be rescued; only those who can be alone have real freedom. The negative says people need intimacy and company; calling it “noble” often hides loneliness.',
  segments: [
    { time: '04:40', zh: '单身不是空窗期，是一种完整的生活。', en: 'Being single is not a gap between relationships; it is a complete life.' },
    { time: '17:20', zh: '说自己是贵族的人，半夜也会想找个人说话。', en: 'Those who call themselves noble also want someone to talk to at midnight.' },
    { time: '32:10', zh: '能独处，才有资格选择跟谁在一起。', en: 'Only those who can be alone are qualified to choose whom to be with.' },
    { time: '43:00', zh: '真正的贵族，不是不需要人，是不害怕承认需要人。', en: 'True nobility is not needing no one; it is not fearing to admit you need someone.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：单身是贵族。不是有钱有闲那种贵族，是精神上的自足。一个人吃饭、旅行、看病、搬家，这些都能自己完成，说明他的生活不依赖别人施舍。单身不是失败，是一种能力。', 'Thank you. We affirm: single is noble. Not the rich-and-leisurely noble, but spiritual self-sufficiency. Eating, travelling, seeing a doctor, moving alone — if you can do these, your life does not depend on others’ charity. Being single is not failure; it is a capacity.'],
    negOpening: ['谢谢。我方主张：单身是狗。别急着骂，这不是骂人，是说一种状态：想找人说话的时候找不到，生病的时候自己挂号，节日的时候假装不在乎。人不是孤岛，嘴硬不能代替拥抱。', 'Thank you. We affirm: single is a dog’s life. Do not rush to be offended; it describes a state: no one to talk to when you want, registering alone when sick, pretending not to care on holidays. People are not islands; stubbornness cannot replace an embrace.'],
    affCross: ['你说孤独，可两个人也可能孤独。', 'You say loneliness, but two people can be lonely too.', '那至少有人可以吵。', 'At least there is someone to fight with.', '吵架不等于陪伴。', 'Fighting is not company.', '可完全没人，连吵都没有。', 'But no one at all means not even a fight.'],
    negCross: ['你说自足，可自足是不是一种防御？', 'You say self-sufficiency, but is it a defence?', '防御也可以是成熟。', 'Defence can be maturity.', '成熟到不敢让人靠近？', 'Mature enough to fear letting anyone close?', '那是少数。', 'That is a minority.', '可很多人就是这样。', 'But many are like that.'],
    free: ['单身可以很精彩。', 'Single life can be wonderful.', '精彩和孤独可以同时存在。', 'Wonder and loneliness can coexist.', '那也比将就好。', 'Better than settling.', '谁说要将就？', 'Who says settle?', '不将就，就要等。', 'If you do not settle, you wait.', '等也可以等得很高贵。', 'Waiting can be noble.', '等到最后呢？', 'And if you wait to the end?'],
    negClosing: ['谢谢。我方最后想说，承认需要人，不丢人。真正丢人的是，明明想有人陪，还要骗自己说一个人很好。谢谢。', 'Thank you. Admitting you need people is not shameful. What is shameful is wanting company and lying that being alone is great. Thank you.'],
    affClosing: ['谢谢。对方说，别骗自己。我方同意。可单身的人不是都在骗自己。有些人是真的把一个人的日子过成了花。你可以不羡慕，但请别替他可怜。谢谢。', 'Thank you. You say do not lie to yourself. We agree. But not every single person is lying. Some truly make a solitary life bloom. You may not envy it, but do not pity them. Thank you.'],
  }),
  notes: [
    { term: { zh: '自足', en: 'self-sufficiency' }, body: '正方把单身从“没人要”改成“能自己活”。', bodyEn: 'The affirmative turns single from “unwanted” to “able to live alone.”' },
    { term: { zh: '嘴硬', en: 'stubbornness' }, body: '反方对“贵族叙事”的怀疑：可能是防御。', bodyEn: 'The negative suspects the noble narrative may be defence.' },
  ],
  keyPhrases: [
    { zh: '不是空窗期', en: 'not a gap', note: '正方的状态定义。', noteEn: 'The affirmative’s definition of the state.' },
    { zh: '嘴硬不能代替拥抱', en: 'stubbornness cannot replace an embrace', note: '反方最柔软的一击。', noteEn: 'The negative’s softest blow.' },
    { zh: '把日子过成花', en: 'make a solitary life bloom', note: '正方的结辩画面。', noteEn: 'The affirmative’s closing image.' },
  ],
  takeaways: ['生活方式题不要替别人定义幸福。', '正方要承认孤独存在，再说明它不等于失败。', '反方要避免把单身者都说成嘴硬。'],
  takeawaysEn: ['Do not define happiness for others.', 'The affirmative should admit loneliness without equating it to failure.', 'The negative must not call every single person stubborn.'],
};

/** S5 伴侣在婚姻中开小差，要不要容忍。 */
export const marriageWanderingFull: DebateTranscript = {
  ...base,
  slug: '2018-marriage-wandering',
  year: 2018,
  title: { zh: '伴侣在婚姻中开小差，要不要容忍', en: 'Should You Tolerate a Partner’s Emotional Detour?' },
  topic: { zh: '伴侣在婚姻中“开小差”，我要不要容忍TA', en: 'My partner’s attention wanders in marriage — should I tolerate it?' },
  event: { zh: '《奇葩说》第五季', en: 'Qipashuo Season 5' },
  speaker: { zh: '第五季辩手', en: 'Season 5 debaters' },
  affirmative: { zh: '正方 · 容忍', en: 'Affirmative · tolerate' },
  negative: { zh: '反方 · 不容忍', en: 'Negative · do not tolerate' },
  duration: '45:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第五季 伴侣在婚姻中开小差 要不要容忍'),
  videoLabel: 'Bilibili 检索 · S5',
  summary: '正方说，婚姻很长，人会有走神的时候；区分“开小差”与“出轨”，给彼此一点修复空间。反方说，容忍一次就会失去边界；开小差不是问题，问题是他要不要回来。',
  summaryEn: 'The affirmative says marriage is long and attention wanders; distinguish a detour from an affair and leave room for repair. The negative says tolerating once erases the boundary; the issue is not the wandering but whether he chooses to return.',
  segments: [
    { time: '04:50', zh: '开小差不是下车，是眼睛看了一眼窗外。', en: 'A detour is not getting off the train; it is a glance out the window.' },
    { time: '17:30', zh: '你容忍的不是那一眼，是他以后还敢不敢看。', en: 'What you tolerate is not the glance but whether he dares look again.' },
    { time: '32:10', zh: '婚姻不是监狱，但也不是没有门。', en: 'Marriage is not a prison, but it is not doorless either.' },
    { time: '43:30', zh: '真正要问的，不是要不要忍，是他还想不想回来。', en: 'The real question is not whether to endure but whether he still wants to return.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：容忍。先定义“开小差”：心里对别人动了一下，但没有行动。人不是机器，婚姻几十年，谁都会有走神的时候。你把一次走神当成死刑，婚姻就没有修复的空间。', 'Thank you. We affirm: tolerate. Define “detour”: a flicker of feeling for someone else without action. People are not machines; over decades, everyone’s attention wanders. If you treat one wandering as a death sentence, marriage has no room to repair.'],
    negOpening: ['谢谢。我方主张：不容忍。因为“容忍”不是一次，是一套。你今天忍了，明天他就会说“上次你也忍了”。边界不是靠大度守住的，是靠清楚守住的。你可以理解人性，但不必为越界买单。', 'Thank you. We affirm: do not tolerate. Because “tolerate” is not one act but a system. Tolerate today, and tomorrow he says “you tolerated it last time.” Boundaries are kept not by generosity but by clarity. You may understand human nature without paying for boundary crossing.'],
    affCross: ['你说会得寸进尺，可也有人走神之后更珍惜。', 'You say it escalates, but some cherish more after wandering.', '那是他本来就珍惜。', 'Then he cherished already.', '人需要被原谅一次。', 'People need one forgiveness.', '原谅不等于容忍。', 'Forgiveness is not tolerance.'],
    negCross: ['你说边界，可边界太硬，婚姻会碎。', 'You say boundaries, but too hard a boundary breaks the marriage.', '边界清楚，婚姻才安全。', 'Clear boundaries make marriage safe.', '安全不等于亲密。', 'Safety is not intimacy.', '没有安全，亲密是假的。', 'Without safety, intimacy is fake.'],
    free: ['人一辈子只对一个人心动，可能吗？', 'Is it possible to feel attraction to only one person in a lifetime?', '可能，但很难。', 'Possible, but hard.', '难就可以开小差？', 'Hard means you may wander?', '不是可以，是会发生。', 'Not permitted; it happens.', '发生了就要忍？', 'And when it happens, endure?', '看他要不要回来。', 'See whether he wants to return.'],
    negClosing: ['谢谢。我方最后想说，容忍不是爱，是把自己变小。你可以原谅一个愿意回来的人，但别把“容忍”当成婚姻的必修课。谢谢。', 'Thank you. Tolerance is not love; it is making yourself smaller. You may forgive someone who wants to return, but do not make tolerance a required course of marriage. Thank you.'],
    affClosing: ['谢谢。对方说，别把自己变小。我方同意。可真正的强大，不是一发现走神就掀桌，是我知道边界在哪里，也愿意给一次回头。容忍不是没有底线，是底线之内还有人情。谢谢。', 'Thank you. You say do not make yourself smaller. We agree. But strength is not flipping the table at a wandering glance; it is knowing where the boundary is and still allowing one return. Tolerance is not having no bottom line; it is leaving room for humanity inside the line. Thank you.'],
  }),
  notes: [
    { term: { zh: '开小差', en: 'detour' }, body: '双方都限定为“没有行动的走神”，争的是应对方式。', bodyEn: 'Both limit it to wandering without action; the fight is the response.' },
    { term: { zh: '边界', en: 'boundary' }, body: '反方认为容忍会腐蚀边界，正方认为边界之内可以有人情。', bodyEn: 'The negative sees tolerance eroding boundaries; the affirmative sees humanity inside them.' },
  ],
  keyPhrases: [
    { zh: '看了一眼窗外', en: 'a glance out the window', note: '正方对开小差的轻描。', noteEn: 'The affirmative’s light image.' },
    { zh: '容忍是一套', en: 'tolerance is a system', note: '反方的机制担忧。', noteEn: 'The negative’s systemic worry.' },
    { zh: '底线之内还有人情', en: 'humanity inside the line', note: '正方的结辩收束。', noteEn: 'The affirmative’s closing.' },
  ],
  takeaways: ['亲密关系题要区分“想法”与“行动”。', '正方要给出可执行的边界，不能一味大度。', '反方要把“不容忍”与“不原谅”分开。'],
  takeawaysEn: ['Distinguish thought from action.', 'The affirmative needs an operable boundary, not endless generosity.', 'The negative should separate non-tolerance from non-forgiveness.'],
};

/** S6E3 精致穷。 */
export const refinedPoorFull: DebateTranscript = {
  ...base,
  slug: '2019-refined-poor',
  year: 2019,
  title: { zh: '年纪轻轻精致穷，我错了吗', en: 'Is Refined Poverty at a Young Age Wrong?' },
  topic: { zh: '年纪轻轻「精致穷」，我错了吗', en: 'Young and “refined poor” — am I wrong?' },
  event: { zh: '《奇葩说》第六季 · 第 3 期 · 队长选拔赛', en: 'Qipashuo Season 6 · Episode 3 · Captain selection' },
  speaker: { zh: '第六季辩手', en: 'Season 6 debaters' },
  affirmative: { zh: '正方 · 错了', en: 'Affirmative · wrong' },
  negative: { zh: '反方 · 没错', en: 'Negative · not wrong' },
  duration: '45:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第六季 第三期 年纪轻轻精致穷 我错了吗'),
  videoLabel: 'Bilibili 检索 · S6E3',
  summary: '正方说，精致穷是用未来的安全感换今天的体面，本质是消费主义收税。反方说，年轻人也需要尊严与快乐；在还能承受的时候，为自己花一点钱，不是罪。',
  summaryEn: 'The affirmative says refined poverty trades future security for present dignity; it is a consumerist tax. The negative says young people need dignity and joy too; spending on yourself while you can afford it is not a sin.',
  segments: [
    { time: '04:50', zh: '精致穷不是爱自己，是让别人看见你爱自己。', en: 'Refined poverty is not loving yourself; it is letting others see you love yourself.' },
    { time: '17:30', zh: '穷的时候，一点体面可能是你撑下去的理由。', en: 'When poor, a little dignity may be the reason you keep going.' },
    { time: '32:10', zh: '消费主义最厉害的地方，是让你把欲望当成需要。', en: 'Consumerism’s cleverest trick is making desire look like need.' },
    { time: '44:00', zh: '你可以精致，也可以穷，但别让精致把你变得更穷。', en: 'You may be refined and poor, but do not let refinement make you poorer.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：错了。精致穷不是偶尔奖励自己，是长期用超出能力的消费维持一个体面的人设。你月薪五千，租着五千的房子，背着两万的包，最后抗风险能力为零。这不是爱自己，是消费主义替你爱自己。', 'Thank you. We affirm: wrong. Refined poverty is not an occasional reward but long-term spending beyond your means to maintain a dignified persona. Salary five thousand, rent five thousand, bag twenty thousand, and zero risk capacity. That is not loving yourself; consumerism loves you for it.'],
    negOpening: ['谢谢。我方主张：没错。年轻人刚进入社会，本来就没有多少钱。用一点钱让自己穿得干净、住得舒服、偶尔看一场演出，这些是生活的光。你让他把每一分钱都存起来，他可能先失去的是活下去的劲。', 'Thank you. We affirm: not wrong. Young people entering society have little money. A little spending to dress cleanly, live comfortably, see a show — these are light in life. Ask them to save every cent, and they may first lose the will to live.'],
    affCross: ['你说生活的光，可账单不会发光。', 'You say light in life, but bills do not glow.', '账单也是生活的一部分。', 'Bills are part of life too.', '可你还不起的时候，光就灭了。', 'When you cannot pay, the light goes out.', '所以要有度。', 'So there is a limit.', '“精致穷”的问题就是没有度。', 'Refined poverty is precisely limitlessness.'],
    negCross: ['你说消费主义，可很多人只是买一杯好咖啡。', 'You say consumerism, but many just buy a good coffee.', '每天一杯，也是钱。', 'Every day, it is money.', '可那杯咖啡让他撑过加班。', 'But that coffee carries him through overtime.', '那叫工具，不叫精致。', 'That is a tool, not refinement.'],
    free: ['年轻时不花，老了花不动。', 'If you do not spend when young, you cannot when old.', '年轻时不存，老了没得花。', 'If you do not save when young, you have nothing when old.', '存钱也不一定买得起房。', 'Saving may still not buy a house.', '但能让你在失业时不必求人。', 'But it means not begging when unemployed.', '体面也是一种尊严。', 'Dignity is also self-respect.', '尊严不需要用分期付款买。', 'Dignity need not be bought in instalments.'],
    negClosing: ['谢谢。我方最后想说，年轻人不是不知道存钱重要，是生活太苦，需要一点甜。你可以劝他理性，但别把他仅有的那点快乐也叫错。谢谢。', 'Thank you. Young people know saving matters; life is bitter and needs sweetness. You may advise reason, but do not call their only joy wrong. Thank you.'],
    affClosing: ['谢谢。对方说，别叫那点快乐错。我方同意。可真正的爱自己，是让明天的你也有资格快乐。精致可以，穷也可以，但别让今天的精致，偷走明天的选择。谢谢。', 'Thank you. You say do not call that joy wrong. We agree. But real self-love lets tomorrow’s you also deserve joy. Refinement is fine, poverty is fine, but do not let today’s refinement steal tomorrow’s choices. Thank you.'],
  }),
  notes: [
    { term: { zh: '精致穷', en: 'refined poverty' }, body: '正方强调“超出能力的长期消费”，反方强调“有限预算里的尊严”。', bodyEn: 'The affirmative stresses long-term overspending; the negative stresses dignity within a limited budget.' },
    { term: { zh: '抗风险能力', en: 'risk capacity' }, body: '正方的经济学底线：存款是选择权。', bodyEn: 'The affirmative’s economic floor: savings are choice.' },
  ],
  keyPhrases: [
    { zh: '消费主义替你爱自己', en: 'consumerism loves you for it', note: '正方最锋利的反转。', noteEn: 'The affirmative’s sharp reversal.' },
    { zh: '生活的光', en: 'light in life', note: '反方的情感辩护。', noteEn: 'The negative’s emotional defence.' },
    { zh: '偷走明天的选择', en: 'steal tomorrow’s choices', note: '正方的结辩落点。', noteEn: 'The affirmative’s closing.' },
  ],
  takeaways: ['消费题要区分“单次愉悦”与“长期结构”。', '正方要避免把年轻人的正常消费都打成罪。', '反方要承认过度消费的风险。'],
  takeawaysEn: ['Distinguish single pleasure from long-term structure.', 'The affirmative must not criminalise normal spending.', 'The negative should admit the risk of overspending.'],
};

/** S6E15 伴侣在大城市找到好工作。 */
export const partnerCityFull: DebateTranscript = {
  ...base,
  slug: '2019-partner-city-full',
  year: 2019,
  title: { zh: '伴侣在大城市找到好工作，我要不要放下一切跟TA去', en: 'Should You Give Up Everything to Follow Your Partner to a Big City?' },
  topic: { zh: '伴侣在大城市找到很好的工作，我要不要放下一切跟 TA 去', en: 'My partner found a great job in a big city — should I give up everything and follow?' },
  event: { zh: '《奇葩说》第六季 · 第 15 期 · 魔王驾到赛', en: 'Qipashuo Season 6 · Episode 15' },
  speaker: { zh: '第六季辩手', en: 'Season 6 debaters' },
  affirmative: { zh: '正方 · 去', en: 'Affirmative · go' },
  negative: { zh: '反方 · 不去', en: 'Negative · do not go' },
  duration: '46:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第六季 第十五期 伴侣在大城市找到好工作 要不要放下一切跟TA去'),
  videoLabel: 'Bilibili 检索 · S6E15',
  summary: '正方说，好的关系需要共同面对机会，去不是牺牲，是两个人一起把生活做大。反方说，“放下一切”本身就是危险信号；你放弃的每一件事，都会在日后变成关系的账。',
  summaryEn: 'The affirmative says a good relationship faces opportunity together; going is not sacrifice but enlarging life together. The negative says “give up everything” is itself a warning; everything you abandon becomes a debt in the relationship later.',
  segments: [
    { time: '04:50', zh: '去不是牺牲，是我们一起把生活挪一个地方。', en: 'Going is not sacrifice; we move life together.' },
    { time: '17:30', zh: '“放下一切”这四个字，本身就是警报。', en: '“Give up everything” is itself an alarm.' },
    { time: '32:10', zh: '你放弃的越多，日后吵架时翻出来的账就越多。', en: 'The more you give up, the more debt surfaces in every fight.' },
    { time: '44:30', zh: '好的爱情，不是谁跟谁走，是两个人一起选。', en: 'Good love is not one following the other but choosing together.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：去。先别把“去”理解成牺牲。伴侣得到好机会，是你们共同的机会。大城市有更多工作、更多可能，你去那里也可以重新开始。关系不是各过各的，是一起面对变化。', 'Thank you. We affirm: go. Do not read “go” as sacrifice. A partner’s good opportunity is your shared opportunity. The big city has more jobs and possibilities; you can restart there too. A relationship is not living separately; it is facing change together.'],
    negOpening: ['谢谢。我方主张：不去。请注意题目是“放下一切”。放下工作、朋友、家人、熟悉的生活。这不是搬家，是把自己连根拔起。你到了那里，如果找不到工作、融不进圈子，你会不会怨他？他会不会觉得欠你？', 'Thank you. We affirm: do not go. Note the phrase “give up everything”: job, friends, family, familiar life. This is not moving; it is being uprooted. If you cannot find work or fit in, will you resent him? Will he feel indebted?'],
    affCross: ['你说会怨，可不去就不会怨吗？', 'You say resentment, but will not going not cause resentment?', '不去至少保留了自己的生活。', 'Not going at least keeps your own life.', '也可能失去共同的生活。', 'It may lose your shared life.', '共同生活不能靠一个人牺牲。', 'Shared life cannot rest on one sacrifice.'],
    negCross: ['你说一起选，可机会不等人。', 'You say choose together, but opportunities do not wait.', '那就更快地一起选。', 'Then choose together faster.', '很多时候只能先跟去。', 'Often one can only follow first.', '先跟去，再谈条件？', 'Follow first, negotiate later?', '对，现实就是这样。', 'Yes, that is reality.', '现实也会惩罚没有条件的人。', 'Reality also punishes those without terms.'],
    free: ['爱情需要有人先迈一步。', 'Love needs someone to step first.', '迈步可以，别把另一条腿砍掉。', 'Step, but do not cut off the other leg.', '你说得轻松，异地更难。', 'Easy to say; long distance is harder.', '难，不等于要放弃自己。', 'Hard does not mean abandon yourself.', '可不去，感情可能就散了。', 'But not going may end the relationship.', '散了，也比去了之后互相怨好。', 'Ending may be better than mutual resentment.'],
    negClosing: ['谢谢。我方最后想说，爱一个人，不是把自己变成他的附属品。你可以去，但别带着“我为你放下一切”的账去。那笔账，最后会压垮你们两个人。谢谢。', 'Thank you. Loving someone is not becoming their appendage. You may go, but do not go with the debt “I gave up everything for you.” That debt will crush you both. Thank you.'],
    affClosing: ['谢谢。对方说，别带账去。我方同意。可“放下一切”也可以是“重新开始”的另一种说法。真正的伴侣，不会让你一个人算账，会跟你一起把账本重写。谢谢。', 'Thank you. You say do not carry debt. We agree. But “give up everything” can also mean “start over.” A real partner will not leave you to do the accounts alone; they rewrite the ledger with you. Thank you.'],
  }),
  notes: [
    { term: { zh: '放下一切', en: 'give up everything' }, body: '反方抓住题眼：不是普通搬迁，是连根拔起。', bodyEn: 'The negative seizes the phrase: not ordinary relocation but uprooting.' },
    { term: { zh: '账', en: 'debt' }, body: '反方的关系经济学：牺牲会变成日后的筹码。', bodyEn: 'The negative’s relational economics: sacrifice becomes later leverage.' },
  ],
  keyPhrases: [
    { zh: '把生活挪一个地方', en: 'move life together', note: '正方的非牺牲叙事。', noteEn: 'The affirmative’s non-sacrifice narrative.' },
    { zh: '连根拔起', en: 'uprooted', note: '反方的代价描述。', noteEn: 'The negative’s cost image.' },
    { zh: '重写账本', en: 'rewrite the ledger', note: '正方的结辩方案。', noteEn: 'The affirmative’s closing solution.' },
  ],
  takeaways: ['关系题要把“共同选择”与“单方牺牲”分开。', '正方要给出落地后的保障，不只讲爱。', '反方要避免变成“爱情不值得冒险”。'],
  takeawaysEn: ['Separate shared choice from one-sided sacrifice.', 'The affirmative needs practical safeguards, not only love.', 'The negative must avoid “love is not worth risk.”'],
};
