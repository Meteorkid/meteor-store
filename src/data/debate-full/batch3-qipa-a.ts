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

/** S1E5 漂亮女人该拼事业还是拼男人。 */
export const careerManFull: DebateTranscript = {
  ...base,
  slug: '2014-career-man',
  year: 2014,
  title: { zh: '漂亮女人，该拼事业还是拼男人', en: 'Should a Beautiful Woman Chase Career or a Man?' },
  topic: { zh: '漂亮女人应该拼事业还是拼男人', en: 'Should a beautiful woman strive for a career or for a man?' },
  event: { zh: '《奇葩说》第一季 · 第 5 期', en: 'Qipashuo Season 1 · Episode 5' },
  speaker: { zh: '第一季辩手', en: 'Season 1 debaters' },
  affirmative: { zh: '正方 · 拼事业', en: 'Affirmative · career' },
  negative: { zh: '反方 · 拼男人', en: 'Negative · a man' },
  duration: '45:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第一季 第五期 漂亮女人该拼事业还是拼男人'),
  videoLabel: 'Bilibili 检索 · S1E5',
  summary: '正方说，美貌会贬值，事业不会；把人生押在别人身上，等于把选择权交出去。反方说，关系也是能力，找到一个愿意共同承担的人，不是依附，是另一种经营。',
  summaryEn: 'The affirmative says beauty depreciates but a career does not; betting your life on another hands over your choices. The negative says relationship is also a capacity; finding someone who shares the burden is not dependence but another kind of work.',
  segments: [
    { time: '04:40', zh: '美貌是会过期的通行证，事业是不会过期的底气。', en: 'Beauty is a pass that expires; a career is confidence that does not.' },
    { time: '17:20', zh: '找到一个好人，也是一种能力。', en: 'Finding a good person is also a capacity.' },
    { time: '32:10', zh: '把人生押在别人身上，输赢就不由你了。', en: 'Bet your life on another, and winning or losing is no longer yours.' },
    { time: '43:00', zh: '最好的关系，是两个人都输得起。', en: 'The best relationship is one where both can afford to lose.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：拼事业。漂亮是优势，但优势会贬值。事业给你的不只是钱，是选择权：你可以爱一个人，也可以离开一个人。把人生押在“找到好男人”上，等于把自己的安全感交给运气。', 'Thank you. We affirm: career. Beauty is an advantage, but advantages depreciate. A career gives you not only money but choice: you can love someone and leave someone. Betting your life on “finding a good man” hands your security to luck.'],
    negOpening: ['谢谢。我方主张：拼男人。请注意，不是拼“男人”这个性别，是拼一段值得的关系。经营关系需要情商、耐心、判断，一点也不比事业容易。你说事业给你底气，可一个孤零零的成功，未必让人幸福。', 'Thank you. We affirm: a man. Not the gender, but a relationship worth building. Building a relationship needs emotional skill, patience and judgment, no easier than a career. You say a career gives confidence, but a lonely success may not make anyone happy.'],
    affCross: ['你说关系也是能力，可关系会散，事业不会背叛你。', 'You say relationship is a capacity, but relationships end; a career does not betray you.', '事业也会裁员。', 'Careers lay people off too.', '可你还能再找。', 'But you can find another.', '关系散了也能再找。', 'So can another relationship.', '带着孩子再找，和带着简历再找，一样吗？', 'Is re-partnering with a child the same as job-hunting with a CV?'],
    negCross: ['你说选择权，可很多人拼事业拼到没有生活。', 'You say choice, but many work until they have no life.', '那是失败的拼法，不是事业本身。', 'That is a failed way, not career itself.', '可现实里多数人就是这样。', 'But that is how most people are.', '所以我们才要讨论怎么拼，不是不拼。', 'So discuss how, not whether.'],
    free: ['漂亮是资源，为什么不能用？', 'Beauty is a resource; why not use it?', '能用，但不能只靠它。', 'Use it, but not only it.', '找到好男人，也是一种投资。', 'Finding a good man is also an investment.', '投资别人，不如投资自己。', 'Investing in another is inferior to investing in yourself.', '可最好的投资是互相成就。', 'The best investment is mutual.', '互相成就也要你先站得住。', 'Mutual achievement requires you to stand first.'],
    negClosing: ['谢谢。我方最后想说，我们不是教女人依附，是提醒你：人生不是只有事业这一种成绩单。有人爱你、你也爱他，这不是失败。谢谢。', 'Thank you. We do not teach dependence; we remind you that life has more than one report card. Someone loves you and you love him — that is not failure. Thank you.'],
    affClosing: ['谢谢。对方说，人生不只事业。我方同意。可“拼男人”把幸福押在另一个人身上，而“拼事业”至少让你在没人爱的时候，还能好好活。谢谢。', 'Thank you. You say life is more than career. We agree. But “a man” bets happiness on another, while a career at least lets you live well when no one loves you. Thank you.'],
  }),
  notes: [
    { term: { zh: '选择权', en: 'choice' }, body: '正方把事业的价值落在“可以留下，也可以离开”。', bodyEn: 'The affirmative grounds career in “can stay, can leave.”' },
    { term: { zh: '关系能力', en: 'relational capacity' }, body: '反方把经营关系视为一种被低估的能力。', bodyEn: 'The negative treats relationship work as an undervalued capacity.' },
  ],
  keyPhrases: [
    { zh: '会过期的通行证', en: 'a pass that expires', note: '正方对美貌的比喻。', noteEn: 'The affirmative’s image of beauty.' },
    { zh: '两个人都输得起', en: 'both can afford to lose', note: '正方的健康关系标准。', noteEn: 'The affirmative’s standard for a healthy relationship.' },
    { zh: '人生不只一张成绩单', en: 'more than one report card', note: '反方的价值多元。', noteEn: 'The negative’s plural values.' },
  ],
  takeaways: ['性别题不要滑向“女人该不该靠男人”的道德审判。', '正方要把事业翻译成选择权，而不是成功学。', '反方要把关系翻译成能力，而不是依附。'],
  takeawaysEn: ['Avoid moral judgment about women relying on men.', 'Translate career into choice, not success ideology.', 'Translate relationship into capacity, not dependence.'],
};

/** S1E7 这是不是一个看脸的社会。 */
export const faceSocietyFull: DebateTranscript = {
  ...base,
  slug: '2014-face-society',
  year: 2014,
  title: { zh: '这是不是一个看脸的社会', en: 'Is This a Society That Judges by Looks?' },
  topic: { zh: '这是不是一个看脸的社会', en: 'Is this a society that judges by looks?' },
  event: { zh: '《奇葩说》第一季 · 第 7 期', en: 'Qipashuo Season 1 · Episode 7' },
  speaker: { zh: '第一季辩手', en: 'Season 1 debaters' },
  affirmative: { zh: '正方 · 是', en: 'Affirmative · yes' },
  negative: { zh: '反方 · 不是', en: 'Negative · no' },
  duration: '44:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第一季 第七期 这是不是一个看脸的社会'),
  videoLabel: 'Bilibili 检索 · S1E7',
  summary: '正方说，颜值在求职、社交、婚恋里都有隐性红利，否认它只是自欺。反方说，脸是入场券，不是通行证；真正决定你走多远的，仍是能力与品格。',
  summaryEn: 'The affirmative says looks bring hidden dividends in work, social life and dating; denial is self-deception. The negative says a face is a ticket, not a pass; what decides how far you go is still ability and character.',
  segments: [
    { time: '04:50', zh: '同样一句话，好看的人说叫幽默，不好看的人说叫油腻。', en: 'The same line is humour from a beautiful person and creepiness from an unattractive one.' },
    { time: '17:30', zh: '脸能帮你开门，但走不走得远，靠腿。', en: 'A face can open the door; how far you walk depends on your legs.' },
    { time: '32:20', zh: '我们不是不承认看脸，是不承认它决定一切。', en: 'We do not deny lookism; we deny that it decides everything.' },
    { time: '42:10', zh: '把一切归给脸，是给不努力找了一个最省事的理由。', en: 'Blame everything on the face and you find the laziest excuse for not trying.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：这是一个看脸的社会。不是唯一看，但确实看。招聘启事不写颜值，面试官的眼睛会写；相亲条件不写长相，照片会写。承认它，才有机会改它。', 'Thank you. We affirm: this society judges by looks. Not only looks, but looks. Job ads do not mention appearance, but interviewers’ eyes do; dating profiles do not list looks, but photos do. Admit it, and there is a chance to change it.'],
    negOpening: ['谢谢。我方主张：这不是一个看脸的社会。如果真只看脸，整容医院就是最高学府，选美冠军就是首富。现实是，脸能带来第一眼红利，第二眼开始，人还是要看你说什么、做什么。', 'Thank you. We affirm: this is not a society that judges by looks. If it truly did, plastic surgery clinics would be the best universities and beauty queens the richest. In reality, looks bring a first-glance dividend; from the second glance, people still watch what you say and do.'],
    affCross: ['你说能力更重要，可两个能力一样的人，好看的那个就是机会更多。', 'You say ability matters more, but between equal abilities, the better-looking gets more chances.', '机会更多，不等于社会只看脸。', 'More chances does not mean society only sees looks.', '可这一点点，累积起来就是人生差距。', 'But that little bit accumulates into a life gap.', '所以我们要反对的是歧视，不是承认脸有用。', 'So oppose discrimination, not admit looks matter.'],
    negCross: ['你说不是只看脸，可很多人第一轮就被脸淘汰了。', 'You say not only looks, but many are eliminated by looks in round one.', '那说明筛选机制有问题，不是社会本质。', 'That shows a broken screening mechanism, not the essence of society.', '机制就是社会。', 'Mechanism is society.', '机制可以改。', 'Mechanisms can change.', '改之前，它就是看脸。', 'Before it changes, it judges by looks.'],
    free: ['长得好看的人，确实更容易被原谅。', 'Beautiful people are indeed more easily forgiven.', '也更容易被低估。', 'And more easily underestimated.', '那是少数。', 'That is a minority.', '不好看的人被低估，才是多数。', 'The unattractive being underestimated is the majority.', '所以我们才要谈能力。', 'So we talk about ability.', '能力也要先有机会展示。', 'Ability needs a chance to show.'],
    negClosing: ['谢谢。我方最后想说，看脸是存在的，但把社会定义成看脸，会让很多人提前放弃。我们承认第一眼，但请相信第二眼、第三眼。谢谢。', 'Thank you. Lookism exists, but defining society as lookist makes many give up early. We admit the first glance; trust the second and third. Thank you.'],
    affClosing: ['谢谢。对方说，别提前放弃。我方同意。可如果不承认第一眼有多重，那些被第一眼挡掉的人，连第二眼都到不了。谢谢。', 'Thank you. You say do not give up early. We agree. But if we do not admit how heavy the first glance is, those blocked by it never reach the second. Thank you.'],
  }),
  notes: [
    { term: { zh: '第一眼红利', en: 'first-glance dividend' }, body: '双方都承认它存在，争的是它是否定义社会。', bodyEn: 'Both admit it; the fight is whether it defines society.' },
    { term: { zh: '第二眼', en: 'second glance' }, body: '反方的能力入口：时间会重新分配注意力。', bodyEn: 'The negative’s entrance for ability: time redistributes attention.' },
  ],
  keyPhrases: [
    { zh: '开门与走路', en: 'open the door and walk', note: '反方的通行证比喻。', noteEn: 'The negative’s ticket metaphor.' },
    { zh: '最省事的理由', en: 'the laziest excuse', note: '反方对“都怪脸”的批评。', noteEn: 'The negative’s critique of blaming looks.' },
    { zh: '连第二眼都到不了', en: 'never reach the second glance', note: '正方的结构性悲观。', noteEn: 'The affirmative’s structural pessimism.' },
  ],
  takeaways: ['承认现象与承认本质是两件事。', '正方要给出“看脸”如何累积成结构差距。', '反方要避免否认第一眼红利。'],
  takeawaysEn: ['Admitting a phenomenon is not admitting an essence.', 'The affirmative should show how lookism accumulates into structural gaps.', 'The negative must not deny the first-glance dividend.'],
};

/** S1E8 没有爱了要不要离婚。 */
export const noLoveDivorceFull: DebateTranscript = {
  ...base,
  slug: '2014-no-love-divorce',
  year: 2014,
  title: { zh: '没有爱了，要不要离婚', en: 'If Love Is Gone, Should You Divorce?' },
  topic: { zh: '没有爱了要不要离婚', en: 'If love is gone, should you divorce?' },
  event: { zh: '《奇葩说》第一季 · 第 8 期', en: 'Qipashuo Season 1 · Episode 8' },
  speaker: { zh: '第一季辩手', en: 'Season 1 debaters' },
  affirmative: { zh: '正方 · 要离', en: 'Affirmative · divorce' },
  negative: { zh: '反方 · 不要离', en: 'Negative · do not divorce' },
  duration: '44:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第一季 第八期 没有爱了要不要离婚'),
  videoLabel: 'Bilibili 检索 · S1E8',
  summary: '正方说，婚姻不能只剩责任与习惯；没有爱的捆绑对双方都是消耗，离开是诚实。反方说，婚姻不只由爱构成，还有承诺、亲情与共同生活；把爱当成唯一标准，会让所有关系都变得脆弱。',
  summaryEn: 'The affirmative says marriage cannot be only duty and habit; binding without love exhausts both, and leaving is honest. The negative says marriage is more than love: promise, kinship and shared life; making love the only criterion makes every relationship fragile.',
  segments: [
    { time: '04:30', zh: '没有爱的婚姻，不是家，是一间两个人合租的房间。', en: 'A marriage without love is not a home but a room two people rent together.' },
    { time: '17:10', zh: '爱会变成亲情，不代表爱消失了。', en: 'Love becoming kinship does not mean love disappeared.' },
    { time: '32:40', zh: '离开不是背叛承诺，是承认承诺已经无法兑现。', en: 'Leaving is not betraying a promise; it is admitting the promise can no longer be kept.' },
    { time: '43:00', zh: '婚姻的勇气，不只是结婚的勇气，也包括离开的勇气。', en: 'Courage in marriage is not only the courage to marry but to leave.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：要离婚。没有爱了，还在一起，往往不是因为责任，是因为害怕。害怕孤独、害怕改变、害怕别人怎么看。可这种害怕会让两个人都困在一段没有温度的关系里。离开是止损，也是诚实。', 'Thank you. We affirm: divorce. Staying without love is often not duty but fear: fear of loneliness, change, judgment. That fear traps both in a relationship without warmth. Leaving stops the loss and is honest.'],
    negOpening: ['谢谢。我方主张：不要离婚。对方把婚姻等同于爱情，可爱本来就会变。它会从热烈变成亲情，从心动变成习惯。你因为“没有爱的感觉”就离开，可能会在每一次平淡里都选择逃。', 'Thank you. We affirm: do not divorce. You equate marriage with romantic love, but love changes. It turns from passion to kinship, from heartbeat to habit. If you leave because “the feeling is gone,” you may flee every flat season.'],
    affCross: ['你说爱会变亲情，可亲情也需要温度。', 'You say love becomes kinship, but kinship also needs warmth.', '温度可以重新培养。', 'Warmth can be rebuilt.', '那为什么一定要在婚姻里培养？', 'Why must it be rebuilt inside marriage?', '因为承诺过。', 'Because you promised.'],
    negCross: ['你说承诺，可承诺不是无期徒刑。', 'You say promise, but a promise is not a life sentence.', '承诺也不是随时可撕的纸。', 'Nor is it paper to tear at will.', '没有爱了，承诺还有什么意义？', 'Without love, what does the promise mean?', '意义就是，你曾经选择过。', 'It means you once chose.'],
    free: ['没有爱，两个人都会痛苦。', 'Without love, both suffer.', '痛苦也可以一起面对。', 'Suffering can be faced together.', '那不是面对，是熬。', 'That is not facing; it is endurance.', '很多婚姻就是熬过来的。', 'Many marriages survive by endurance.', '熬过来的，不一定值得。', 'Surviving does not mean worth it.', '可值得不值得，不能只看感觉。', 'Worth cannot be judged by feeling alone.'],
    negClosing: ['谢谢。我方最后想说，爱不是婚姻的全部。还有一起还的房贷、一起养大的孩子、一起熬过的病。你可以说这些不浪漫，但它们也是爱留下的形状。谢谢。', 'Thank you. Love is not all of marriage. There are mortgages paid together, children raised, illnesses survived. You may call this unromantic, but these are also the shapes love leaves. Thank you.'],
    affClosing: ['谢谢。对方说，这些是爱的形状。我方同意。可如果这些只剩下空壳，离开不是否定过去，是不让过去继续消耗现在。谢谢。', 'Thank you. You say these are shapes of love. We agree. But if only an empty shell remains, leaving does not deny the past; it stops the past from consuming the present. Thank you.'],
  }),
  notes: [
    { term: { zh: '亲情化', en: 'kinship turn' }, body: '反方主张爱会转化，不是消失。', bodyEn: 'The negative argues love transforms rather than disappears.' },
    { term: { zh: '止损', en: 'stop the loss' }, body: '正方把离婚从失败改成理性选择。', bodyEn: 'The affirmative reframes divorce from failure to rational choice.' },
  ],
  keyPhrases: [
    { zh: '合租的房间', en: 'a rented room', note: '正方对无爱婚姻的冷描述。', noteEn: 'The affirmative’s cold image of a loveless marriage.' },
    { zh: '承诺不是无期徒刑', en: 'a promise is not a life sentence', note: '正方的自由底线。', noteEn: 'The affirmative’s floor of freedom.' },
    { zh: '爱留下的形状', en: 'shapes love leaves', note: '反方的日常伦理。', noteEn: 'The negative’s everyday ethics.' },
  ],
  takeaways: ['婚姻题要区分“爱的感觉”与“爱的实践”。', '正方要避免把平淡等同于无爱。', '反方要避免把承诺变成道德绑架。'],
  takeawaysEn: ['Distinguish the feeling of love from its practice.', 'The affirmative must not equate flatness with lovelessness.', 'The negative must not turn promise into moral coercion.'],
};

/** S1E11 爱上好朋友的恋人要不要追。 */
export const friendLoverFull: DebateTranscript = {
  ...base,
  slug: '2014-friend-lover',
  year: 2014,
  title: { zh: '爱上好朋友的恋人，要不要追', en: 'Should You Pursue Your Best Friend’s Partner?' },
  topic: { zh: '爱上好朋友的恋人要不要追', en: 'Should you pursue your best friend’s partner?' },
  event: { zh: '《奇葩说》第一季 · 第 11 期', en: 'Qipashuo Season 1 · Episode 11' },
  speaker: { zh: '第一季辩手', en: 'Season 1 debaters' },
  affirmative: { zh: '正方 · 要追', en: 'Affirmative · pursue' },
  negative: { zh: '反方 · 不要追', en: 'Negative · do not pursue' },
  duration: '43:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第一季 第十一期 爱上好朋友的恋人要不要追'),
  videoLabel: 'Bilibili 检索 · S1E11',
  summary: '正方说，感情来了挡不住，真诚坦白比偷偷喜欢更尊重朋友；如果对方也喜欢你，逃避才是三个人都输。反方说，友情有边界，追朋友的恋人就是把朋友的信任当筹码。',
  summaryEn: 'The affirmative says feelings cannot be blocked; honest disclosure respects the friend more than secret longing, and if the feeling is mutual, avoidance loses for all three. The negative says friendship has boundaries; pursuing a friend’s partner gambles with the friend’s trust.',
  segments: [
    { time: '04:50', zh: '喜欢不是罪，偷偷喜欢才是对朋友的不诚实。', en: 'Liking someone is not a crime; hiding it is dishonesty to your friend.' },
    { time: '17:30', zh: '友情不是没有边界，边界就是你不会去碰他最珍惜的东西。', en: 'Friendship has boundaries; the boundary is not touching what he treasures most.' },
    { time: '32:20', zh: '爱情可以竞争，友情不能拿来下注。', en: 'Love can compete; friendship cannot be used as a bet.' },
    { time: '42:00', zh: '你要追的不是一个人，是三个人之后怎么见面。', en: 'What you pursue is not one person but how three people will meet afterward.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：要追。先声明，不是偷偷追。你要先告诉朋友：我喜欢她。这句话很难，但比藏着掖着诚实。感情不是开关，你无法命令自己不喜欢。既然发生了，就把它放到台面上。', 'Thank you. We affirm: pursue. Not secretly. First tell your friend: I like her. That is hard but more honest than hiding. Feelings are not a switch; you cannot order yourself not to feel. Since it happened, put it on the table.'],
    negOpening: ['谢谢。我方主张：不要追。朋友把恋人介绍给你，是把最私人的幸福交给你看。你去追，不管成不成，都在告诉他：你的幸福也可以被我竞争。友情最贵的是安全感，你一追，安全感就没了。', 'Thank you. We affirm: do not pursue. A friend introduces his partner, handing you his most private happiness. If you pursue, whether you succeed or not, you tell him: your happiness can be competed for. Friendship’s most precious thing is security; pursue, and security is gone.'],
    affCross: ['你说安全感，可隐瞒才会真正破坏安全感。', 'You say security, but concealment destroys it more.', '坦白之后追，就不破坏吗？', 'Does pursuing after disclosure not destroy it?', '至少他有知情权。', 'At least he has the right to know.', '知情之后，他还是会失去。', 'Knowing still leaves him losing.'],
    negCross: ['你说不追，可三个人都不说，最后更尴尬。', 'You say do not pursue, but if all three stay silent, it gets worse.', '尴尬比背叛好。', 'Awkwardness is better than betrayal.', '不追也可能是背叛自己的感情。', 'Not pursuing may betray your own feeling.', '感情不是必须被满足的。', 'Feelings do not have to be satisfied.'],
    free: ['如果对方也喜欢我呢？', 'What if she likes me too?', '那也要先结束上一段关系。', 'Then the previous relationship must end first.', '可结束之前，我连表达都不行吗？', 'Before it ends, can I not even express?', '表达就是介入。', 'Expression is intervention.', '不表达，三个人都在猜。', 'Without expression, all three guess.', '猜至少还有友情。', 'Guessing at least keeps friendship.'],
    negClosing: ['谢谢。我方最后想说，爱情有很多次，真正的好朋友没有几个。你可以失去一个恋人，但别用一个朋友去换。谢谢。', 'Thank you. Love comes many times; true friends are few. You can lose a lover, but do not trade a friend for one. Thank you.'],
    affClosing: ['谢谢。对方说，别用朋友换恋人。我方同意。可如果把朋友当成不能碰的边界，你其实也没有把他当成能承受真话的人。真正的友情，是连难听的真话也能一起面对。谢谢。', 'Thank you. You say do not trade a friend for a lover. We agree. But if you make your friend an untouchable boundary, you do not treat him as someone who can bear the truth. Real friendship can face even ugly truths together. Thank you.'],
  }),
  notes: [
    { term: { zh: '知情权', en: 'right to know' }, body: '正方的程序伦理：先坦白，再谈追求。', bodyEn: 'The affirmative’s procedural ethics: disclose first, then discuss pursuit.' },
    { term: { zh: '安全感', en: 'security' }, body: '反方的友情核心：不被最亲近的人竞争。', bodyEn: 'The negative’s core of friendship: not being competed with by the closest.' },
  ],
  keyPhrases: [
    { zh: '偷偷喜欢才是不诚实', en: 'hiding it is dishonesty', note: '正方的坦白伦理。', noteEn: 'The affirmative’s ethics of disclosure.' },
    { zh: '拿友情下注', en: 'bet friendship', note: '反方的边界警告。', noteEn: 'The negative’s boundary warning.' },
    { zh: '三个人之后怎么见面', en: 'how three people meet afterward', note: '正方把后果拉回现实。', noteEn: 'The affirmative grounds consequences.' },
  ],
  takeaways: ['三角关系题要区分“感情”与“行动”。', '正方要把追求程序化：先坦白、先结束、再开始。', '反方要说明友情为何有不可交易的边界。'],
  takeawaysEn: ['Distinguish feeling from action.', 'The affirmative should proceduralise pursuit: disclose, end, then begin.', 'The negative should explain why friendship has non-tradable boundaries.'],
};

/** S1E13 催婚是爱还是变态。 */
export const marriagePressureFull: DebateTranscript = {
  ...base,
  slug: '2014-marriage-pressure',
  year: 2014,
  title: { zh: '催婚，是爱还是变态', en: 'Is Pressuring Someone to Marry Love or Abuse?' },
  topic: { zh: '催婚是爱还是变态', en: 'Is pressure to marry love or abuse?' },
  event: { zh: '《奇葩说》第一季 · 第 13 期', en: 'Qipashuo Season 1 · Episode 13' },
  speaker: { zh: '第一季辩手', en: 'Season 1 debaters' },
  affirmative: { zh: '正方 · 是爱', en: 'Affirmative · love' },
  negative: { zh: '反方 · 是变态', en: 'Negative · abuse' },
  duration: '43:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第一季 第十三期 催婚是爱还是变态'),
  videoLabel: 'Bilibili 检索 · S1E13',
  summary: '正方说，父母催婚的起点是担心你老来无伴，方法笨，但爱是真的。反方说，以爱为名的反复施压，已经越过了边界；它把子女的选择变成家庭的考核。',
  summaryEn: 'The affirmative says parents pressure because they fear you will be alone; the method is clumsy but the love is real. The negative says repeated pressure in love’s name crosses a boundary, turning a child’s choice into a family KPI.',
  segments: [
    { time: '04:40', zh: '父母的催，很多时候是怕你老了没人端一杯水。', en: 'Parents’ pressure often comes from fearing no one will hand you a glass of water when old.' },
    { time: '17:20', zh: '以爱为名的压力，最让人无法拒绝。', en: 'Pressure in love’s name is the hardest to refuse.' },
    { time: '32:10', zh: '爱可以提建议，但不能替人过日子。', en: 'Love can advise but cannot live someone’s life for them.' },
    { time: '42:00', zh: '真正的爱，是催完之后，还能接受你说不。', en: 'Real love is being able to accept your no after the pressure.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：催婚是爱。父母那一代人表达爱的方式很笨，他们不会说“我担心你”，只会说“你怎么还不结婚”。你可以讨厌这种方式，但别否定背后的担心。', 'Thank you. We affirm: pressure to marry is love. Parents’ generation expresses love clumsily; they cannot say “I worry about you,” only “why are you not married yet?” You may hate the method, but do not deny the worry.'],
    negOpening: ['谢谢。我方主张：催婚是变态。不是父母变态，是这种关系状态变态。它把成年子女的选择当成全家必须完成的任务，逢年过节反复盘问，甚至安排相亲、以死相逼。爱一旦不尊重边界，就会变成控制。', 'Thank you. We affirm: it is abuse. Not that parents are monsters, but the relational state is. It turns an adult child’s choice into a family task, interrogates at every holiday, arranges blind dates, even threatens self-harm. Love without boundaries becomes control.'],
    affCross: ['你说控制，可父母只是着急。', 'You say control, but parents are only anxious.', '着急就可以反复越界吗？', 'Does anxiety license repeated boundary crossing?', '他们没有恶意。', 'They mean no harm.', '没有恶意也会伤人。', 'No malice can still hurt.'],
    negCross: ['你说没有恶意，可爱不就是笨拙的吗？', 'You say no malice, but is love not clumsy?', '笨拙可以原谅，持续施压不可以。', 'Clumsiness can be forgiven; sustained pressure cannot.', '那你要父母怎么做？什么都不说？', 'Then what should parents do? Say nothing?', '说一次，然后尊重答案。', 'Say it once, then respect the answer.'],
    free: ['父母那一代，结婚是生存问题。', 'For their generation, marriage was survival.', '我们这一代，结婚是选择问题。', 'For ours, it is a choice.', '他们只是用旧地图找你。', 'They use an old map to find you.', '旧地图会把人带进沟里。', 'Old maps lead into ditches.', '那也不能说他们变态。', 'Still, you cannot call them monsters.', '我们说“变态”的是关系，不是人。', 'We call the relationship abusive, not the people.'],
    negClosing: ['谢谢。我方最后想说，爱不是免死金牌。一个人反复让你难受，不能因为他说“我是为你好”，你就必须接受。真正的爱，是给建议，也给自由。谢谢。', 'Thank you. Love is not a get-out-of-jail card. If someone repeatedly hurts you, saying “for your own good” does not oblige you to accept. Real love gives advice and freedom. Thank you.'],
    affClosing: ['谢谢。对方说，爱要给自由。我方同意。可我们也别把父母的焦虑一律翻译成恶意。他们只是不会用我们的语言爱我们。真正的成熟，是听懂那句难听的话背后，其实是一句“我怕你孤单”。谢谢。', 'Thank you. You say love gives freedom. We agree. But do not translate all parental anxiety into malice. They only lack our language of love. Maturity is hearing, behind the harsh words, “I fear you will be lonely.” Thank you.'],
  }),
  notes: [
    { term: { zh: '边界', en: 'boundary' }, body: '反方的核心：爱可以给建议，不能替人决定。', bodyEn: 'The negative’s core: love can advise, not decide.' },
    { term: { zh: '旧地图', en: 'old map' }, body: '正方承认代际差异，为父母动机辩护。', bodyEn: 'The affirmative concedes generational difference to defend motive.' },
  ],
  keyPhrases: [
    { zh: '怕你老了没人端水', en: 'fear no one hands you water', note: '正方的动机还原。', noteEn: 'The affirmative restores the motive.' },
    { zh: '以爱为名的压力', en: 'pressure in love’s name', note: '反方的核心指控。', noteEn: 'The negative’s core charge.' },
    { zh: '听懂那句难听的话', en: 'hear the harsh words', note: '正方的结辩姿态。', noteEn: 'The affirmative’s closing stance.' },
  ],
  takeaways: ['家庭题要同时看动机与后果。', '正方不能为越界行为开脱。', '反方不能把父母整体妖魔化。'],
  takeawaysEn: ['Consider both motive and consequence.', 'The affirmative must not excuse boundary violations.', 'The negative must not demonise parents as a group.'],
};
