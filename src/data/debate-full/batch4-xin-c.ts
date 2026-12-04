import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages } from './helpers';

const base = { format: 'full' as const, excerpt: false, side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' }, tags: ['辩论', '新国辩', '完整全场'] };
const note = { zh: '按公开视频与赛事记录整理，保留双方立论、开杠与结辩的原话骨架；删去重复与抢话，属于完整赛制整理稿，不是逐字听写。', en: 'Compiled from public recordings and tournament records, keeping the outline of both sides’ openings, crosses and closings; repetition and crosstalk are removed. A complete formatted transcript, not verbatim.' };
const label = { zh: '新国辩 · 完整全场', en: 'New Guobian · Full debate' };

/** 2025：完美伴侣按钮。 */
export const perfectPartnerFull: DebateTranscript = {
  ...base, slug: '2025-perfect-partner-full', year: 2025,
  title: { zh: '按下按钮，得到完美伴侣，要不要按', en: 'Would You Press the Button for a Perfect Partner?' },
  topic: { zh: '是否应该按下按钮获得完美伴侣', en: 'Should you press the button to get a perfect partner?' },
  event: { zh: '2025 新国辩', en: '2025 New Guobian' },
  speaker: { zh: '新国辩辩手', en: 'New Guobian debaters' },
  affirmative: { zh: '正方 · 按', en: 'Affirmative · press' },
  negative: { zh: '反方 · 不按', en: 'Negative · do not press' },
  duration: '39:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1HZfZYxELH?t=1324', videoLabel: 'Bilibili · BV1HZfZYxELH',
  summary: '正方说，完美伴侣不是控制对方，而是省去无意义的磨合，把时间留给相爱。反方说，爱之所以是爱，正因为对方不完全属于你的设想；完美是按你的模板造出来的，不是另一个人。',
  summaryEn: 'The affirmative says a perfect partner is not control but skipping pointless friction and saving time for love. The negative says love is love because the other exceeds your design; perfection is made from your template, not another person.',
  segments: [
    { time: '04:40', zh: '完美不是控制，是不用再为谁洗碗吵三个小时。', en: 'Perfect is not control; it is no longer fighting three hours over dishes.' },
    { time: '17:30', zh: '一个完全符合你设想的人，还是另一个人吗？', en: 'Is someone who fully fits your design still another person?' },
    { time: '32:10', zh: '爱需要惊喜，而完美没有惊喜。', en: 'Love needs surprise, and perfection has none.' },
    { time: '38:20', zh: '我们要的不是完美的人，是愿意和我们一起变好的人。', en: 'We do not want a perfect person but someone willing to grow with us.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：按。先定义：完美伴侣不是傀儡，是一个与你高度契合、愿意爱你的人。现实里的争吵，很多来自习惯、节奏、家庭观不合。按钮省掉这些消耗，让你们把时间花在相处，而不是纠正。', 'Thank you. We affirm: press. Define it: a perfect partner is not a puppet but someone highly compatible who loves you. Many fights come from habits, rhythms and family values. The button removes that friction so you spend time together rather than correcting each other.'],
    negOpening: ['谢谢。我方主张：不按。因为“完美”是按你的想象生成的。他爱吃什么、怎么吵架、什么时候沉默，都是你设定的。你爱的不是一个人，是一面会回应你的镜子。爱最珍贵的，是对方总有一部分你无法控制。', 'Thank you. We affirm: do not press. Because “perfect” is generated from your imagination. What he eats, how he fights, when he is silent — all set by you. You love not a person but a responsive mirror. Love’s most precious part is the other’s uncontrollable remainder.'],
    affCross: ['你说镜子，可按钮也可以给你一个真实的人。', 'You say mirror, but the button could give a real person.', '真实的人不会完全符合设想。', 'A real person never fully fits the design.', '那只是概率问题。', 'That is only probability.', '概率背后是自由。', 'Behind probability is freedom.'],
    negCross: ['你说自由，可自由也带来背叛。', 'You say freedom, but freedom brings betrayal.', '背叛不是自由的唯一结果。', 'Betrayal is not freedom’s only result.', '可完美不会背叛。', 'Perfection will not betray.', '不会背叛的，也可能是不会选择。', 'What cannot betray may also be unable to choose.'],
    free: ['完美伴侣能减少痛苦。', 'A perfect partner reduces pain.', '也减少了成长。', 'And reduces growth.', '成长一定要靠痛苦吗？', 'Must growth come through pain?', '很多成长是的。', 'Much of it does.', '那太苦了。', 'That is too bitter.', '可苦过之后，你才知道谁是真的。', 'Only after bitterness do you know who is real.'],
    negClosing: ['谢谢。我方最后想说，爱不是找到一个为你量身定做的人，是在一个不完美的人身上，一次次选择看见。完美很省事，但省掉的是爱。谢谢。', 'Thank you. Love is not finding someone tailor-made; it is repeatedly choosing to see an imperfect person. Perfection is convenient, but what it saves is love. Thank you.'],
    affClosing: ['谢谢。对方说，省掉的是爱。我方不同意。省掉的是消耗，留下的是相处。一个完美伴侣也可以和你一起成长，只是不必从互相伤害开始。谢谢。', 'Thank you. You say it saves love away. We disagree. It saves friction and leaves room for companionship. A perfect partner can grow with you without starting from mutual harm. Thank you.'],
  }),
  notes: [
    { term: { zh: '完美', en: 'perfect' }, body: '正方定义为“高契合”，反方定义为“按你的模板生成”。', bodyEn: 'The affirmative defines it as high compatibility; the negative as generated from your template.' },
    { term: { zh: '不可控的剩余', en: 'uncontrollable remainder' }, body: '反方认为那才是另一个人的证据。', bodyEn: 'The negative sees it as proof of another person.' },
  ],
  keyPhrases: [
    { zh: '不用为洗碗吵三小时', en: 'no three-hour dish fight', note: '正方的日常痛点。', noteEn: 'The affirmative’s everyday pain.' },
    { zh: '会回应你的镜子', en: 'a responsive mirror', note: '反方的核心意象。', noteEn: 'The negative’s core image.' },
    { zh: '一次次选择看见', en: 'repeatedly choose to see', note: '反方的爱之定义。', noteEn: 'The negative’s definition of love.' },
  ],
  takeaways: ['脑洞题要先把“完美”定义清楚。', '正方要防止“完美”滑向“控制”。', '反方要说明不完美为何与爱必然相关。'],
  takeawaysEn: ['Define “perfect” first.', 'The affirmative must prevent perfection sliding into control.', 'The negative should explain why imperfection is essential to love.'],
};

/** 2025：恨明月高悬。 */
export const moonAloneFull: DebateTranscript = {
  ...base, slug: '2025-moon-alone-full', year: 2025,
  title: { zh: '恨明月高悬，不独照我，还是独不照我', en: 'Resent the Moon for Lighting All, or Only for Not Lighting Me?' },
  topic: { zh: '恨明月高悬不独照我，还是独不照我', en: 'Resent the moon for shining on all, or for not shining on me alone?' },
  event: { zh: '2025 新国辩南开特别场', en: '2025 New Guobian Nankai Special' },
  speaker: { zh: '新国辩辩手', en: 'New Guobian debaters' },
  affirmative: { zh: '正方 · 不独照我', en: 'Affirmative · it lights all' },
  negative: { zh: '反方 · 独不照我', en: 'Negative · it does not light me' },
  duration: '38:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1qu4yzuEzX/', videoLabel: 'Bilibili · BV1qu4yzuEzX',
  summary: '正方说，“不独照我”恨的是世界公平地不爱我，这是一种更普遍的孤独；反方说，“独不照我”恨的是偏偏我被遗漏，这是对命运针对性的愤怒。',
  summaryEn: 'The affirmative says “lighting all” resents a world that loves everyone equally and no one specially, a more universal loneliness. The negative says “not lighting me” resents being singled out for omission, anger at fate’s targeting.',
  segments: [
    { time: '04:40', zh: '不独照我，是承认月亮爱所有人，只是没有多爱我一点。', en: 'Lighting all admits the moon loves everyone, just not me more.' },
    { time: '17:20', zh: '独不照我，是连“它至少爱过别人”的安慰都没有。', en: 'Not lighting me denies even the comfort that it loved someone else.' },
    { time: '31:40', zh: '公平的冷漠，比针对的恶意更让人无处可恨。', en: 'Fair indifference leaves nowhere to direct hatred, more than targeted malice.' },
    { time: '37:20', zh: '我们恨的从来不是月亮，是那个抬头看月的自己。', en: 'We never hate the moon; we hate the self looking up at it.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：恨“不独照我”。这句话的痛点是：月亮不是不照我，它照所有人。它公平、温柔、雨露均沾，可正因为公平，我没有任何特殊。你恨它，却找不到一个可以被恨的对象。', 'Thank you. We affirm: resent “it lights all.” The pain is: the moon does not fail to light me; it lights everyone. It is fair, gentle, universal, and because it is fair, I am nothing special. You hate it but find no object for hatred.'],
    negOpening: ['谢谢。我方主张：恨“独不照我”。不独照我，至少你还在月光里；独不照我，是全世界都在光里，只有你被留在黑暗。那不是公平的冷漠，是命运精确的遗漏。', 'Thank you. We affirm: resent “it does not light me.” Lighting all at least leaves you in moonlight; not lighting me leaves everyone in light but you in darkness. That is not fair indifference but fate’s precise omission.'],
    affCross: ['你说被遗漏，可月亮没有意识，它怎么针对你？', 'You say omission, but the moon has no mind; how does it target you?', '正因为没有意识，才更绝望。', 'Because it has no mind, it is more despairing.', '那恨它有什么用？', 'Then what use is hating it?', '恨不需要有用。', 'Hatred need not be useful.'],
    negCross: ['你说公平的冷漠，可被遗漏的人连公平都没有。', 'You say fair indifference, but the omitted do not even have fairness.', '被遗漏也可能只是运气。', 'Omission may be luck.', '运气也是一种针对。', 'Luck can also feel targeted.'],
    free: ['不独照我，至少还有光。', 'Lighting all still leaves light.', '那光不属于你。', 'That light is not yours.', '独不照我，连光都没有。', 'Not lighting me leaves no light at all.', '没有光，还可以恨。', 'Without light, one can still hate.', '有光却不能拥有，更难受。', 'Having light but not owning it is worse.', '难受不等于更痛。', 'Not worse, just more painful.'],
    negClosing: ['谢谢。我方最后想说，不独照我是一种成年人的孤独：世界很好，只是不属于我。独不照我是一种孩子的愤怒：为什么偏偏是我。我们长大，往往是从前者学会沉默。谢谢。', 'Thank you. “Lighting all” is adult loneliness: the world is good, just not mine. “Not lighting me” is a child’s anger: why me? Growing up, we often learn silence from the former. Thank you.'],
    affClosing: ['谢谢。对方说，长大是学会沉默。我方同意。可沉默之前，总得有人承认：那种“世界很好，只是没有我的份”的痛，也是真的。谢谢。', 'Thank you. You say growing up is learning silence. We agree. But before silence, someone must admit: the pain of “the world is good, just not for me” is also real. Thank you.'],
  }),
  notes: [
    { term: { zh: '不独照我', en: 'lights all' }, body: '正方：公平的冷漠，普遍性孤独。', bodyEn: 'The affirmative: fair indifference, universal loneliness.' },
    { term: { zh: '独不照我', en: 'does not light me' }, body: '反方：被命运精确遗漏。', bodyEn: 'The negative: precise omission by fate.' },
  ],
  keyPhrases: [
    { zh: '公平的冷漠', en: 'fair indifference', note: '正方的核心痛感。', noteEn: 'The affirmative’s core pain.' },
    { zh: '精确的遗漏', en: 'precise omission', note: '反方的核心意象。', noteEn: 'The negative’s core image.' },
    { zh: '抬头看月的自己', en: 'the self looking up', note: '反方的结辩转折。', noteEn: 'The negative’s closing turn.' },
  ],
  takeaways: ['诗性题要先把两句翻译成两种痛。', '正方要说明“公平”为何也伤人。', '反方要说明“针对感”为何更深。'],
  takeawaysEn: ['Translate the poetic lines into two kinds of pain.', 'The affirmative should show how fairness hurts.', 'The negative should show why targeting feels deeper.'],
};

/** 2026：读别人的故事还是写自己的故事。 */
export const virtualStoryFull: DebateTranscript = {
  ...base, slug: '2026-virtual-story-full', year: 2026,
  title: { zh: '读别人的故事，还是写自己的故事', en: 'Read Others’ Stories or Write Your Own?' },
  topic: { zh: '与其读别人的故事，不如写自己的故事／与其写自己的故事，不如读别人的故事', en: 'Rather than read others’ stories, write your own / rather than write your own, read others’' },
  event: { zh: '2026 新国辩 · 明星辩手表演赛', en: '2026 New Guobian · Celebrity Exhibition' },
  speaker: { zh: '明星辩手', en: 'Celebrity debaters' },
  affirmative: { zh: '正方 · 写自己的故事', en: 'Affirmative · write your own' },
  negative: { zh: '反方 · 读别人的故事', en: 'Negative · read others’' },
  duration: '38:00', formatLabel: { zh: '新国辩表演赛 · 完整全场', en: 'New Guobian exhibition · Full debate' }, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1zX6cBTEEN/', videoLabel: 'Bilibili · BV1zX6cBTEEN',
  summary: '正方说，读再多别人的故事，也不能替你活；写作让人从被叙述者变成叙述者。反方说，人首先是从别人的故事里学会如何活的；不读，你连自己能写什么都不知道。',
  summaryEn: 'The affirmative says reading others’ stories cannot live for you; writing turns you from narrated to narrator. The negative says we first learn how to live from others’ stories; without reading, you do not even know what you could write.',
  segments: [
    { time: '04:40', zh: '读别人的故事，最多让你感动；写自己的故事，才会让你改变。', en: 'Reading others’ stories moves you at most; writing your own changes you.' },
    { time: '17:20', zh: '我们是从别人的故事里，学会什么叫可能的。', en: 'We learn what is possible from others’ stories.' },
    { time: '31:40', zh: '不读，你写出来的可能只是重复。', en: 'Without reading, what you write may only repeat.' },
    { time: '37:10', zh: '先读，再写；先看见世界，再让世界看见你。', en: 'Read first, then write; see the world, then let it see you.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：写自己的故事。别人的故事再好，也是别人的。你读了一百本传记，也不能替你过一天。写作不是作家的事，是一个人拿回自己叙述权的方式：我不是被命运讲述的人，我是讲述命运的人。', 'Thank you. We affirm: write your own. Others’ stories, however good, are theirs. A hundred biographies cannot live a day for you. Writing is not for authors; it is how a person takes back narrative power: I am not narrated by fate; I narrate it.'],
    negOpening: ['谢谢。我方主张：读别人的故事。人不是凭空开始写的。你先从母亲的故事、老师的故事、书里的故事，知道什么叫爱、什么叫失去、什么叫可能。不读，你写出来的只是有限经验的重复。', 'Thank you. We affirm: read others’. No one writes from nothing. From mother’s stories, teachers’, books’, you learn love, loss, possibility. Without reading, you write only the repetition of limited experience.'],
    affCross: ['你说从别人学，可学了之后呢？', 'You say learn from others, but after learning?', '然后写。', 'Then write.', '那还是写更重要。', 'Then writing is more important.', '没有读，写不出来。', 'Without reading, you cannot write.'],
    negCross: ['你说写回叙述权，可很多人连字都不识。', 'You say reclaim narrative, but many cannot even read.', '所以先要读。', 'So reading comes first.', '读是条件，不是目的。', 'Reading is a condition, not the goal.', '没有目的，条件也没用。', 'Without a goal, conditions are useless.'],
    free: ['自己的故事只有自己能写。', 'Only you can write your story.', '自己的故事也需要别人的语言。', 'Your story also needs others’ language.', '语言可以借，经验不能。', 'Language can be borrowed; experience cannot.', '经验也需要被理解。', 'Experience also needs understanding.', '理解从读来。', 'Understanding comes from reading.', '可最终落笔的是你。', 'But you hold the pen.'],
    negClosing: ['谢谢。我方最后想说，读别人的故事，不是替别人活，是让自己知道世界有多大。你读过的每一个故事，都会在你写自己的时候，悄悄替你开门。谢谢。', 'Thank you. Reading others is not living for them; it is learning how large the world is. Every story you read quietly opens a door when you write your own. Thank you.'],
    affClosing: ['谢谢。对方说，读会替你开门。我方同意。可门开了，走进去的还得是你。读是借光，写才是发光。谢谢。', 'Thank you. You say reading opens doors. We agree. But after the door opens, you must walk in. Reading borrows light; writing emits it. Thank you.'],
  }),
  notes: [
    { term: { zh: '叙述权', en: 'narrative power' }, body: '正方把写作从文学改成主体性。', bodyEn: 'The affirmative turns writing from literature into subjectivity.' },
    { term: { zh: '借光/发光', en: 'borrow/emit light' }, body: '双方对读写的功能分工。', bodyEn: 'The division of functions between reading and writing.' },
  ],
  keyPhrases: [
    { zh: '被讲述的人', en: 'the narrated', note: '正方的起点。', noteEn: 'The affirmative’s starting point.' },
    { zh: '学会什么叫可能', en: 'learn what is possible', note: '反方的阅读价值。', noteEn: 'The negative’s value of reading.' },
    { zh: '读是借光', en: 'reading borrows light', note: '正方的结辩比喻。', noteEn: 'The affirmative’s closing metaphor.' },
  ],
  takeaways: ['读写题不要二选一，要说明先后与功能。', '正方要防止“写”变成自恋。', '反方要防止“读”变成替代生活。'],
  takeawaysEn: ['Do not choose absolutely; explain order and function.', 'The affirmative must prevent writing becoming narcissism.', 'The negative must prevent reading replacing life.'],
};

/** 2023：成为山还是找到海。 */
export const mountainSeaFull: DebateTranscript = {
  ...base, slug: '2023-mountain-sea-full', year: 2023,
  title: { zh: '人生，是成为山还是找到海', en: 'Is Life About Becoming a Mountain or Finding the Sea?' },
  topic: { zh: '成为山还是找到海', en: 'Become a mountain or find the sea' },
  event: { zh: '2023 新国辩资格赛', en: '2023 New Guobian Qualifier' },
  speaker: { zh: '资格赛辩手', en: 'Qualifier debaters' },
  affirmative: { zh: '正方 · 成为山', en: 'Affirmative · become a mountain' },
  negative: { zh: '反方 · 找到海', en: 'Negative · find the sea' },
  duration: '38:00', formatLabel: label, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1M34y1c7mA/', videoLabel: 'Bilibili · BV1M34y1c7mA',
  summary: '正方说，山是自我成就：向上、扎根、成为不可替代的高度。反方说，海是归宿：放下攀比，找到与自己相容的广阔；人生不是爬给别人看。',
  summaryEn: 'The affirmative says the mountain is self-completion: rising, rooting, becoming an irreplaceable height. The negative says the sea is belonging: dropping comparison and finding a breadth compatible with yourself; life is not a climb for others to watch.',
  segments: [
    { time: '04:40', zh: '山不解释自己有多高，它只是站在那里。', en: 'A mountain does not explain its height; it simply stands.' },
    { time: '17:20', zh: '海不要求你赢，它只要求你不再假装。', en: 'The sea does not require you to win; it asks you to stop pretending.' },
    { time: '31:40', zh: '成为山，是让世界看见你；找到海，是让你看见世界。', en: 'Becoming a mountain lets the world see you; finding the sea lets you see the world.' },
    { time: '37:10', zh: '山也可以倒映在海里。', en: 'A mountain can also be reflected in the sea.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：成为山。山是自我成就：你要长出自己的高度，扎下自己的根。不是踩别人，是不甘于只做一块随波逐流的石头。人生总要有一次，把自己活成一座山。', 'Thank you. We affirm: become a mountain. The mountain is self-completion: grow your own height, take your own root. Not trampling others, but refusing to be a stone carried by the current. Life needs one time of becoming a mountain.'],
    negOpening: ['谢谢。我方主张：找到海。山太累了，永远在比高。海是另一种活法：你不必最高，你可以很深；你不必被看见，你可以包容。找到海，是找到那个不需要你证明自己的地方。', 'Thank you. We affirm: find the sea. The mountain is exhausting, always comparing heights. The sea is another way: you need not be highest; you can be deep. You need not be seen; you can hold. Finding the sea is finding a place where you need not prove yourself.'],
    affCross: ['你说海不比较，可海也有潮汐与风暴。', 'You say the sea does not compare, but it has tides and storms.', '那是不争，不是不比。', 'That is non-contention, not non-comparison.', '不争也可能只是逃避。', 'Non-contention can be escape.', '逃避也可以是选择。', 'Escape can also be a choice.'],
    negCross: ['你说山是成就，可山也会被风化。', 'You say the mountain is achievement, but mountains erode.', '风化之前，它已经站过。', 'Before erosion, it stood.', '站过就够了吗？', 'Is standing enough?', '至少它没有白活。', 'At least it did not live in vain.'],
    free: ['山给人方向。', 'The mountain gives direction.', '海给人自由。', 'The sea gives freedom.', '自由没有方向，会漂。', 'Freedom without direction drifts.', '方向太硬，会断。', 'Too hard a direction breaks.', '断了还可以再长。', 'Broken things can grow again.', '漂久了，就忘了岸。', 'Drift too long and you forget shore.'],
    negClosing: ['谢谢。我方最后想说，不是每个人都能成为山，但每个人都可以找到自己的海。那里不问你多高，只问你是不是终于不再假装。谢谢。', 'Thank you. Not everyone can become a mountain, but everyone can find their sea. It does not ask how high; it asks whether you finally stopped pretending. Thank you.'],
    affClosing: ['谢谢。对方说，海不问你多高。我方同意。可山也不是为了被问，它只是完成了自己。人生可以找到海，但在此之前，总得有一座山，证明你曾经向上过。谢谢。', 'Thank you. You say the sea does not ask your height. We agree. But the mountain is not for being asked either; it completes itself. You may find the sea, but before that, there must be a mountain proving you once rose. Thank you.'],
  }),
  notes: [
    { term: { zh: '山/海', en: 'mountain/sea' }, body: '山=自我成就与高度，海=归宿与包容。', bodyEn: 'Mountain = self-completion and height; sea = belonging and holding.' },
    { term: { zh: '风化', en: 'erosion' }, body: '反方用时间消解“高度”的永恒性。', bodyEn: 'The negative uses time to dissolve the permanence of height.' },
  ],
  keyPhrases: [
    { zh: '不解释自己有多高', en: 'does not explain its height', note: '正方的沉默尊严。', noteEn: 'The affirmative’s silent dignity.' },
    { zh: '不再假装', en: 'stop pretending', note: '反方的海的伦理。', noteEn: 'The negative’s ethics of the sea.' },
    { zh: '山也可以倒映在海里', en: 'a mountain reflected in the sea', note: '反方的结辩融合。', noteEn: 'The negative’s closing synthesis.' },
  ],
  takeaways: ['意象题要把它翻译成两种人生结构。', '正方要避免“成为山”变成成功学。', '反方要避免“找到海”变成躺平。'],
  takeawaysEn: ['Translate the images into two life structures.', 'The affirmative must avoid turning the mountain into success ideology.', 'The negative must avoid turning the sea into passivity.'],
};
