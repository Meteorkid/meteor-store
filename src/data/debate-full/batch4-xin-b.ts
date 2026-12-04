import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages, xinStages } from './helpers';

const base = { format: 'full' as const, excerpt: false, side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' }, tags: ['辩论', '新国辩', '完整全场'] };
const note = { zh: '按公开视频与赛事记录整理，保留双方立论、交锋与结辩的原话骨架；删去重复与抢话，属于完整赛制整理稿，不是逐字听写。', en: 'Compiled from public recordings and tournament records, keeping the outline of both sides’ openings, exchanges and closings; repetition and crosstalk are removed. A complete formatted transcript, not verbatim.' };
const xin = { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' };
const open = { zh: '新国辩 · 完整全场', en: 'New Guobian · Full debate' };

/** 2016：伦理是不是市场禁区。 */
export const ethicsMarketFull: DebateTranscript = {
  ...base, slug: '2016-ethics-market-full', year: 2016,
  title: { zh: '伦理，是不是市场禁区', en: 'Is Ethics a Market Taboo?' },
  topic: { zh: '伦理是不是市场禁区', en: 'Is ethics a market taboo?' },
  event: { zh: '2016 国际华语辩论邀请赛', en: '2016 International Chinese Debate Invitational' },
  speaker: { zh: '初赛双方辩手', en: 'Preliminary debaters' },
  affirmative: { zh: '正方 · 是禁区', en: 'Affirmative · yes, a taboo' },
  negative: { zh: '反方 · 不是禁区', en: 'Negative · no, not a taboo' },
  duration: '44:00', formatLabel: xin, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1Bi4y1j7q7/', videoLabel: 'Bilibili · BV1Bi4y1j7q7',
  summary: '正方说，有些东西一旦标价就会变质：器官、身体、选票，市场逻辑会挤掉伦理判断。反方说，市场只是工具，伦理负责划界；把伦理当禁区，反而让灰色交易失去监管。',
  summaryEn: 'The affirmative says some things change once priced: organs, bodies, votes; market logic crowds out ethical judgment. The negative says the market is a tool and ethics draws the line; treating ethics as a taboo leaves grey trade unregulated.',
  segments: [
    { time: '05:00', zh: '有些东西一标价，就不再是它自己了。', en: 'Some things cease to be themselves once priced.' },
    { time: '17:30', zh: '市场不是没有伦理，市场需要伦理来划界。', en: 'Markets are not without ethics; they need ethics to draw boundaries.' },
    { time: '32:10', zh: '禁区保护的不是市场，是人。', en: 'Taboos protect not the market but people.' },
    { time: '43:00', zh: '把一切交给市场，最后连“不愿意”都可以被收购。', en: 'Hand everything to the market, and even “I do not want to” can be bought.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：伦理是市场禁区。市场擅长定价，但有些东西不能被定价：器官、代孕、选票、人的尊严。一旦允许交易，穷人会“自愿”出卖，富人会更方便购买。伦理就是那条不能越过的线。', 'Thank you. We affirm: ethics is a market taboo. Markets price things, but some cannot be priced: organs, surrogacy, votes, dignity. Once traded, the poor “voluntarily” sell and the rich buy easily. Ethics is the line that cannot be crossed.'],
    negOpening: ['谢谢主席。我方主张：伦理不是市场禁区。市场不是伦理的敌人，它是工具。器官捐献、药品采购、殡葬服务，都在市场里运行，也都有伦理规范。你把市场整个划成禁区，灰色地带只会更黑。', 'Thank you. We affirm: ethics is not a market taboo. The market is not ethics’ enemy; it is a tool. Organ donation, medicine procurement, funerals all run through markets with ethical rules. Declare the whole market a taboo, and grey zones grow darker.'],
    affCross: ['你说市场有伦理，可市场会把伦理变成成本。', 'You say markets have ethics, but markets turn ethics into cost.', '所以要有监管。', 'Hence regulation.', '监管也是伦理划线。', 'Regulation is also ethical line-drawing.', '那不就承认伦理可以进入市场？', 'Then ethics can enter the market?'],
    negCross: ['你说不能定价，可医生、律师的服务都在定价。', 'You say no pricing, but doctors and lawyers price services.', '服务可以定价，人不可以。', 'Services can be priced; persons cannot.', '器官也是服务的一部分吗？', 'Are organs part of service?', '不是，所以是禁区。', 'No, hence taboo.'],
    free: ['市场能提高效率。', 'Markets improve efficiency.', '效率不是唯一价值。', 'Efficiency is not the only value.', '没有市场，供给会更少。', 'Without markets, supply shrinks.', '没有伦理，供给会变成掠夺。', 'Without ethics, supply becomes plunder.', '伦理也可以促进信任。', 'Ethics can also build trust.', '信任不能靠标价建立。', 'Trust cannot be built by pricing.'],
    negClosing: ['谢谢。我方最后想说，伦理不是把市场关掉，是给市场装刹车。没有刹车的车不能上路，没有伦理的市场不能运行。谢谢。', 'Thank you. Ethics does not switch the market off; it installs brakes. A car without brakes cannot drive; a market without ethics cannot run. Thank you.'],
    affClosing: ['谢谢。对方说，装刹车。我方同意。可有些路根本不该通车。伦理不是刹车，是路障。谢谢。', 'Thank you. You say install brakes. We agree. But some roads should not carry cars at all. Ethics is not a brake; it is a roadblock. Thank you.'],
  }),
  notes: [
    { term: { zh: '禁区', en: 'taboo' }, body: '正方主张“不可交易”，反方主张“可交易但有边界”。', bodyEn: 'The affirmative argues “not tradable”; the negative “tradable with limits.”' },
    { term: { zh: '刹车/路障', en: 'brake/roadblock' }, body: '双方对伦理功能的两种比喻。', bodyEn: 'Two metaphors for ethics’ function.' },
  ],
  keyPhrases: [
    { zh: '一标价就不是它自己', en: 'ceases to be itself once priced', note: '正方的价值论。', noteEn: 'The affirmative’s value claim.' },
    { zh: '给市场装刹车', en: 'install brakes', note: '反方的监管论。', noteEn: 'The negative’s regulation claim.' },
    { zh: '有些路不该通车', en: 'some roads should not carry cars', note: '正方的结辩反转。', noteEn: 'The affirmative’s closing reversal.' },
  ],
  takeaways: ['市场题要区分“定价”与“监管”。', '正方要给出不可交易的清单与理由。', '反方要承认某些东西确实不能商品化。'],
  takeawaysEn: ['Distinguish pricing from regulation.', 'The affirmative needs a list of non-tradables and reasons.', 'The negative must admit some things cannot be commodified.'],
};

/** 2016：美国民间禁枪。 */
export const gunControlFull: DebateTranscript = {
  ...base, slug: '2016-gun-control-full', year: 2016,
  title: { zh: '美国应不应该在民间实施禁枪', en: 'Should the US Ban Civilian Guns?' },
  topic: { zh: '美国应不应该在民间实施禁枪', en: 'Should the US ban civilian guns?' },
  event: { zh: '2016 国际华语辩论邀请赛', en: '2016 International Chinese Debate Invitational' },
  speaker: { zh: '初赛双方辩手', en: 'Preliminary debaters' },
  affirmative: { zh: '正方 · 应该禁枪', en: 'Affirmative · ban' },
  negative: { zh: '反方 · 不应该禁枪', en: 'Negative · do not ban' },
  duration: '45:00', formatLabel: xin, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1ay4y1J72b/', videoLabel: 'Bilibili · BV1ay4y1J72b',
  summary: '正方说，枪支让冲突更容易致命，禁枪能降低枪击与自杀；个人持枪的神话抵不过公共安全。反方说，禁枪只会让守法者失去工具，罪犯仍有枪；美国的问题在治理与分裂，不在枪本身。',
  summaryEn: 'The affirmative says guns make conflict deadlier; a ban lowers shootings and suicides, and the myth of the armed citizen cannot outweigh public safety. The negative says a ban disarms the law-abiding while criminals keep guns; America’s problem is governance and division, not the gun.',
  segments: [
    { time: '05:10', zh: '枪不会让人变坏，但会让一个坏念头变得不可挽回。', en: 'A gun does not make a person bad, but it makes a bad impulse irreversible.' },
    { time: '17:40', zh: '禁枪之后，只有罪犯有枪，守法人连反抗的资格都没了。', en: 'After a ban, only criminals have guns; the law-abiding lose even the chance to resist.' },
    { time: '33:20', zh: '美国的问题不是枪太多，是彼此太不信任。', en: 'America’s problem is not too many guns but too little trust.' },
    { time: '44:00', zh: '我们要禁的不是枪，是让枪成为唯一答案的那种恐惧。', en: 'What we must ban is not guns but the fear that makes guns the only answer.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：应该禁枪。枪把冲突的代价放大了十倍。没有枪，一场争吵可能是拳头；有枪，就是葬礼。禁枪不是否认自卫，是让自卫不必靠火力。', 'Thank you. We affirm: ban. Guns multiply the cost of conflict tenfold. Without a gun, a quarrel may be a fist; with one, a funeral. A ban does not deny self-defence; it makes self-defence not depend on firepower.'],
    negOpening: ['谢谢主席。我方主张：不应该禁枪。美国民间已有数亿支枪，禁枪只会让守法者交出武器，罪犯不会。更根本的是，枪是美国宪法与文化的一部分；你禁的不是工具，是一整套自治想象。', 'Thank you. We affirm: do not ban. America already has hundreds of millions of civilian guns; a ban disarms the law-abiding, not criminals. More fundamentally, guns are part of the constitution and culture; you ban not a tool but an imagination of self-government.'],
    affCross: ['你说罪犯还有枪，可至少买枪会变难。', 'You say criminals keep guns, but at least buying becomes harder.', '黑市会更贵，但不会消失。', 'Black markets get pricier, not gone.', '更贵就能少一些。', 'Pricier means fewer.', '也可能更暴力。', 'Or more violent.'],
    negCross: ['你说枪放大冲突，可没有枪，弱者怎么自卫？', 'You say guns amplify conflict, but without guns how do the weak defend themselves?', '有警察、有报警、有非致命武器。', 'Police, alarms, non-lethal weapons.', '警察来之前呢？', 'Before police arrive?', '所以需要更细的管制，不是全禁。', 'So finer regulation, not a total ban.'],
    free: ['其他发达国家禁枪后枪击更少。', 'Other developed countries have fewer shootings after bans.', '美国的历史与它们不同。', 'America’s history differs.', '不同不代表不能改。', 'Different does not mean unchangeable.', '改也要付代价。', 'Change has costs.', '代价是孩子不再被枪杀。', 'The cost is children not being shot.', '代价也是好人失去保护。', 'And good people losing protection.'],
    negClosing: ['谢谢。我方最后想说，禁枪是一个漂亮的答案，但它假设罪犯会遵守法律。真正要解决的是分裂、贫富与治理，不是把铁块收走。谢谢。', 'Thank you. A ban is a beautiful answer, but it assumes criminals obey law. The real problems are division, inequality and governance, not taking away metal. Thank you.'],
    affClosing: ['谢谢。对方说，问题不在枪。我方同意。可枪让问题更容易变成死亡。我们不能等到治理完美，才去减少死亡。谢谢。', 'Thank you. You say the problem is not the gun. We agree. But guns make problems more easily fatal. We cannot wait for perfect governance to reduce death. Thank you.'],
  }),
  notes: [
    { term: { zh: '自卫', en: 'self-defence' }, body: '反方的核心权利，正方用“非致命替代”回应。', bodyEn: 'The negative’s core right; the affirmative answers with non-lethal alternatives.' },
    { term: { zh: '不可逆', en: 'irreversible' }, body: '正方强调枪把冲突的后果锁死。', bodyEn: 'The affirmative stresses guns lock in consequences.' },
  ],
  keyPhrases: [
    { zh: '坏念头不可挽回', en: 'a bad impulse irreversible', note: '正方的枪支伦理。', noteEn: 'The affirmative’s ethics of guns.' },
    { zh: '只有罪犯有枪', en: 'only criminals have guns', note: '反方的经典反驳。', noteEn: 'The negative’s classic reply.' },
    { zh: '等到治理完美', en: 'wait for perfect governance', note: '正方的结辩压力。', noteEn: 'The affirmative’s closing pressure.' },
  ],
  takeaways: ['美国枪题要同时处理宪法、文化与现实存量。', '正方要给出过渡方案，不能只说“禁”。', '反方要避免“好人持枪就能阻止坏人”的单一叙事。'],
  takeawaysEn: ['Handle constitution, culture and existing stock together.', 'The affirmative needs a transition plan, not only “ban.”', 'The negative must avoid the single narrative of the good guy with a gun.'],
};

/** 2016：权利天赋还是人赋。 */
export const rightsNatureFull: DebateTranscript = {
  ...base, slug: '2016-rights-nature-full', year: 2016,
  title: { zh: '权利，是天赋还是人赋', en: 'Are Rights Given by Nature or by People?' },
  topic: { zh: '权利天赋还是权利人赋', en: 'Rights are given by nature or by people' },
  event: { zh: '2016 国际华语辩论邀请赛', en: '2016 International Chinese Debate Invitational' },
  speaker: { zh: '初赛双方辩手', en: 'Preliminary debaters' },
  affirmative: { zh: '正方 · 天赋', en: 'Affirmative · by nature' },
  negative: { zh: '反方 · 人赋', en: 'Negative · by people' },
  duration: '44:00', formatLabel: xin, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1FK4y1h7aF/', videoLabel: 'Bilibili · BV1FK4y1h7aF',
  summary: '正方说，如果权利只由人赋予，那么多数人也能收回少数人的权利；天赋人权提供了不可被投票剥夺的底线。反方说，“天”不会发权利证书，权利来自斗争、制度与相互承认；把它交给天，反而让人放弃争取。',
  summaryEn: 'The affirmative says if rights are only given by people, majorities can take them back; natural rights provide a floor no vote can remove. The negative says heaven issues no certificates; rights come from struggle, institutions and mutual recognition; grounding them in heaven makes people stop fighting.',
  segments: [
    { time: '05:00', zh: '如果权利是人给的，那多数人也可以把它收回去。', en: 'If rights are given by people, the majority can take them back.' },
    { time: '17:30', zh: '天赋人权不是从天上掉下来，是人类替自己写的底线。', en: 'Natural rights do not fall from heaven; humanity writes them as its floor.' },
    { time: '32:10', zh: '权利不是被赐予的，是被争来的。', en: 'Rights are not granted; they are fought for.' },
    { time: '43:00', zh: '没有天，也要有不可投票的东西。', en: 'Without heaven, there must still be something no vote can touch.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：权利天赋。不是真有一个老天爷发证书，而是说有些权利先于国家、先于多数而存在。否则，只要投票足够，就可以剥夺任何人的自由。天赋人权是给弱者留的一道防线。', 'Thank you. We affirm: rights are natural. Not that a heaven issues certificates, but that some rights precede the state and the majority. Otherwise, with enough votes, anyone’s freedom can be stripped. Natural rights are a line of defence for the weak.'],
    negOpening: ['谢谢主席。我方主张：权利人赋。权利不是自然事实，是社会产物。谁有资格说话、谁被当作人，都是斗争与制度一点点争来的。你把它说成天赋，听起来神圣，却会让人以为不用再争。', 'Thank you. We affirm: rights are human-given. Rights are not natural facts but social products. Who may speak, who counts as a person, were won through struggle and institutions. Calling them natural sounds sacred but suggests no more struggle is needed.'],
    affCross: ['你说争来的，可争的依据是什么？', 'You say fought for, but on what basis?', '依据是人想要活得有尊严。', 'The basis is wanting to live with dignity.', '那不就是一种“天”吗？', 'Is that not a kind of “nature”?', '是人的共同想象，不是天。', 'A shared human imagination, not heaven.'],
    negCross: ['你说多数会剥夺少数，可天赋就不会被剥夺吗？', 'You say majorities strip minorities, but are natural rights not stripped?', '至少剥夺时，它是不义的。', 'At least when stripped, it is unjust.', '人赋也能说不义。', 'Human-given rights can also be unjust to strip.', '可人赋的标准会变。', 'But the human standard changes.'],
    free: ['没有天赋，权利就是多数人的恩赐。', 'Without nature, rights are the majority’s gift.', '没有人的斗争，天赋只是空话。', 'Without struggle, nature is empty talk.', '空话也能保护人。', 'Empty talk can protect people.', '保护人的是制度，不是空话。', 'Institutions protect, not talk.', '制度也需要一个不能改的底线。', 'Institutions also need an unchangeable floor.'],
    negClosing: ['谢谢。我方最后想说，权利不是天上掉下来的，是无数人用命换来的。你把它交给天，就会忘记是谁在争取。谢谢。', 'Thank you. Rights did not fall from heaven; countless people paid with their lives. Give them to heaven, and you forget who fights. Thank you.'],
    affClosing: ['谢谢。对方说，别忘了谁在争取。我方同意。可争取也需要一个理由：为什么每个人都值得？那个理由，就是天赋。谢谢。', 'Thank you. You say remember who fights. We agree. But struggle needs a reason: why is every person worthy? That reason is nature. Thank you.'],
  }),
  notes: [
    { term: { zh: '天赋', en: 'natural' }, body: '正方把它解释为“先于国家与多数的底线”，不是神学。', bodyEn: 'The affirmative reads it as a floor prior to state and majority, not theology.' },
    { term: { zh: '人赋', en: 'human-given' }, body: '反方强调权利的历史性与斗争性。', bodyEn: 'The negative stresses the historical, struggled nature of rights.' },
  ],
  keyPhrases: [
    { zh: '多数也能收回', en: 'the majority can take it back', note: '正方的恐惧。', noteEn: 'The affirmative’s fear.' },
    { zh: '用命换来的', en: 'paid with lives', note: '反方的历史感。', noteEn: 'The negative’s sense of history.' },
    { zh: '不可投票的东西', en: 'something no vote can touch', note: '正方的底线。', noteEn: 'The affirmative’s floor.' },
  ],
  takeaways: ['权利题要区分“来源”与“保障”。', '正方要避免把“天”说成神学实体。', '反方要解释如何防止多数暴政。'],
  takeawaysEn: ['Distinguish the source of rights from their protection.', 'The affirmative must avoid making “nature” a theological entity.', 'The negative must explain how to prevent majority tyranny.'],
};

/** 2023：E人I人。 */
export const eiPersonalityFull: DebateTranscript = {
  ...base, slug: '2023-ei-personality-full', year: 2023,
  title: { zh: 'E人比I人更吃得开吗', en: 'Do Extroverts Get Ahead More Than Introverts?' },
  topic: { zh: 'E人I人', en: 'E people and I people' },
  event: { zh: '第十一届新国辩', en: '11th New Guobian' },
  speaker: { zh: '新国辩辩手', en: 'New Guobian debaters' },
  affirmative: { zh: '正方 · E人更吃得开', en: 'Affirmative · extroverts get ahead' },
  negative: { zh: '反方 · I人也能吃得开', en: 'Negative · introverts can too' },
  duration: '40:00', formatLabel: open, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV18C4y1k7D5?t=3623', videoLabel: 'Bilibili · BV18C4y1k7D5',
  summary: '正方说，现代协作密集，表达、连接与主动争取都偏向 E 人；同样的能力，E 人更容易被看见。反方说，真正稀缺的是深度与稳定，I 人靠专业与边界也能赢得尊重；把世界让给声音大的人，是组织的损失。',
  summaryEn: 'The affirmative says dense modern collaboration rewards expression, connection and self-promotion; with equal ability, extroverts are seen more. The negative says depth and steadiness are scarce; introverts earn respect through expertise and boundaries, and giving the world to the loudest is an organisational loss.',
  segments: [
    { time: '04:50', zh: '同样的能力，E人说出来，I人咽回去。', en: 'Same ability: the extrovert says it, the introvert swallows it.' },
    { time: '17:30', zh: '世界不是只奖励声音大的人，世界也奖励靠得住的人。', en: 'The world does not reward only the loud; it rewards the reliable.' },
    { time: '32:10', zh: '把E当成标准，是对一半人的系统性低估。', en: 'Making extroversion the standard systematically undervalues half the population.' },
    { time: '39:20', zh: '吃得开不是变成别人，是找到适合自己的桌子。', en: 'Getting ahead is not becoming someone else; it is finding your own table.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：E人更吃得开。现实的工作靠协作：你要提需求、要争取资源、要在会议上被记住。E人天然更愿意开口，也更容易建立弱关系。同样的方案，E人讲三分钟就有人跟进，I人可能写完文档都没人点开。', 'Thank you. We affirm: extroverts get ahead. Work runs on collaboration: you must ask, compete for resources, be remembered in meetings. Extroverts speak more readily and build weak ties. The same proposal gets followers in three minutes from an E; an I may finish a document no one opens.'],
    negOpening: ['谢谢。我方主张：I人也能吃得开。吃得开不是会社交，是被人需要。真正稀缺的是深度、稳定和判断力。I人可能不在酒桌上热络，但他能在关键时刻给出准确方案。一个组织如果只奖励声音大的人，最后会失去能做事的人。', 'Thank you. We affirm: introverts can get ahead. Getting ahead is not socialising; it is being needed. What is scarce is depth, steadiness and judgment. An I may not be warm at dinner, but gives the right plan at the critical moment. An organisation that rewards only the loud loses those who can do the work.'],
    affCross: ['你说被需要，可被需要也要先被看见。', 'You say being needed, but being needed requires being seen.', '专业会让人看见。', 'Expertise makes people see.', '可很多岗位没有时间等你证明。', 'Many roles have no time to wait for proof.', '那就选适合的岗位。', 'Then choose suitable roles.'],
    negCross: ['你说E人更容易，可E人也有代价。', 'You say extroverts have it easier, but they pay a price.', '什么代价？', 'What price?', '永远在回应别人，很难深度工作。', 'Always responding, hard to work deeply.', '深度也可以换来位置。', 'Depth can also earn a place.'],
    free: ['社会奖励表达。', 'Society rewards expression.', '社会也奖励结果。', 'Society also rewards results.', '结果也要有人讲。', 'Results need telling.', '讲多了没有结果，也会露馅。', 'Too much telling without results exposes you.', '可不会讲，连露馅的机会都没有。', 'Without telling, you get no chance to be exposed.', '所以E人占便宜。', 'So E has an advantage.', '占便宜不等于赢。', 'An advantage is not a win.'],
    negClosing: ['谢谢。我方最后想说，I人不需要变成E人。你可以在自己的节奏里把事做好，然后让作品替你说话。谢谢。', 'Thank you. Introverts need not become extroverts. Do the work at your own pace and let the work speak. Thank you.'],
    affClosing: ['谢谢。对方说，让作品说话。我方同意。可作品也要有人递到桌上。E人不是更优秀，是更早被看见。我们要改的是评价机制，不是否认现实。谢谢。', 'Thank you. You say let the work speak. We agree. But someone must bring it to the table. Extroverts are not better; they are seen earlier. We should change evaluation, not deny reality. Thank you.'],
  }),
  notes: [
    { term: { zh: '弱关系', en: 'weak ties' }, body: '正方用它解释 E 人的机会优势。', bodyEn: 'The affirmative uses it to explain extroverts’ opportunity advantage.' },
    { term: { zh: '被需要', en: 'being needed' }, body: '反方把“吃得开”从受欢迎改成不可替代。', bodyEn: 'The negative turns “getting ahead” from popularity to irreplaceability.' },
  ],
  keyPhrases: [
    { zh: '说出来还是咽回去', en: 'say it or swallow it', note: '正方的日常差异。', noteEn: 'The affirmative’s everyday difference.' },
    { zh: '靠得住的人', en: 'the reliable', note: '反方的价值。', noteEn: 'The negative’s value.' },
    { zh: '找到自己的桌子', en: 'find your own table', note: '反方的结辩出口。', noteEn: 'The negative’s closing exit.' },
  ],
  takeaways: ['性格题不要本质化 E/I。', '正方要区分“被看见”与“更优秀”。', '反方要给出 I 人被看见的具体路径。'],
  takeawaysEn: ['Do not essentialise E/I.', 'The affirmative should separate being seen from being better.', 'The negative needs concrete paths for introverts to be seen.'],
};
