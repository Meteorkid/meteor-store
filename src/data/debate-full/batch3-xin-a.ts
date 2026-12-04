import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages, xinStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  tags: ['辩论', '新国辩', '完整全场'],
};
const sourceNote = {
  zh: '按公开视频与赛事记录整理，保留双方立论、交锋与结辩的原话骨架；删去口头重复与抢话，属于完整赛制整理稿，不是逐字听写。',
  en: 'Compiled from public recordings and tournament records, keeping the outline of both sides’ openings, exchanges and closings; repetition and crosstalk are removed. A complete formatted transcript, not verbatim.',
};

/** 2014 决赛：犬儒主义是不是弊病。 */
export const cynicismFull: DebateTranscript = {
  ...base,
  slug: '2014-cynicism-full',
  year: 2014,
  title: { zh: '犬儒主义，是不是弊病', en: 'Is Cynicism a Disease?' },
  topic: { zh: '在当代，犬儒主义是不是弊病', en: 'Is cynicism a disease today?' },
  event: { zh: '2014 国际华语辩论邀请赛 · 决赛', en: '2014 International Chinese Debate Invitational · Final' },
  speaker: { zh: '决赛双方辩手', en: 'Finalists' },
  affirmative: { zh: '正方 · 是弊病', en: 'Affirmative · yes, a disease' },
  negative: { zh: '反方 · 不是弊病', en: 'Negative · no, not a disease' },
  duration: '48:00',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  sourceNote,
  videoUrl: 'https://www.bilibili.com/video/BV1GA411N7ub/',
  videoLabel: 'Bilibili · BV1GA411N7ub',
  summary: '正方说，犬儒把“看透一切”当成智慧，结果是取消行动与责任；它让年轻人还没上场就先嘲笑上场的人。反方说，犬儒是对伪善的清醒防御，先拆穿宏大叙事，才有可能诚实地做事。',
  summaryEn: 'The affirmative says cynicism mistakes “seeing through everything” for wisdom and cancels action and responsibility; it makes the young mock those who enter the field before they enter. The negative says cynicism is a sober defence against hypocrisy: only after puncturing grand narratives can one act honestly.',
  segments: [
    { time: '05:10', zh: '犬儒最舒服的地方，是你什么都不用做，还可以显得比谁都清醒。', en: 'The comfort of cynicism is that you need do nothing and still look clearer than everyone.' },
    { time: '17:40', zh: '先拆穿伪善，不等于先放弃行动。', en: 'Exposing hypocrisy is not the same as giving up action.' },
    { time: '33:20', zh: '一个还没开始就嘲笑理想的人，不是看透了，是怕输。', en: 'Someone who mocks ideals before beginning has not seen through them; he fears losing.' },
    { time: '45:10', zh: '清醒如果只用来保护自己，它最后会变成另一种麻木。', en: 'If clarity is used only to protect oneself, it becomes another kind of numbness.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：犬儒主义是弊病。犬儒不是怀疑，是预先认定一切努力都会被污染，因此什么都不做。它最坏的地方，是让放弃看起来像智慧。年轻人还没尝试，就先学会嘲笑尝试的人。', 'Thank you. We affirm: cynicism is a disease. Cynicism is not doubt; it is the prior conviction that every effort will be corrupted, so one does nothing. Its worst effect is making surrender look like wisdom. Before trying, the young learn to mock those who try.'],
    negOpening: ['谢谢主席。我方主张：犬儒主义不是弊病。请区分犬儒与冷漠。犬儒是对权力话语的警惕：你说这是为了大家好，我先问谁被牺牲了。没有这种警惕，理想很容易变成压人的工具。犬儒让我们不被漂亮话骗。', 'Thank you. We affirm: cynicism is not a disease. Distinguish cynicism from indifference. Cynicism is vigilance toward power’s language: you say this is for everyone’s good; I first ask who is sacrificed. Without that vigilance, ideals easily become tools of oppression. Cynicism keeps us from being fooled by fine words.'],
    affCross: ['对方说，犬儒是警惕。可警惕需要行动，犬儒只停在嘲笑。', 'You say cynicism is vigilance. But vigilance requires action; cynicism stops at mockery.', '嘲笑也是一种行动，它阻止坏事发生。', 'Mockery is also action; it stops bad things.', '它阻止不了坏事，只阻止好人上场。', 'It does not stop bad things; it stops good people from entering.'],
    negCross: ['对方说，犬儒让人不行动。可很多行动恰恰始于“我不信”。', 'You say cynicism stops action. But many actions begin with “I do not believe.”', '不信之后呢？如果只剩不信，还是没有行动。', 'What comes after disbelief? If only disbelief remains, there is still no action.', '至少不会盲从。', 'At least there is no blind obedience.', '不盲从很好，但犬儒常常从“不盲从”滑到“什么都不做”。', 'Not obeying blindly is good, but cynicism often slides from “not blindly” to “doing nothing.”'],
    free: ['犬儒是对伪善的免疫。', 'Cynicism is immunity to hypocrisy.', '免疫过度也会生病。', 'Excessive immunity is also illness.', '可没有免疫，你会被漂亮话杀死。', 'Without immunity, fine words will kill you.', '所以我们反对的是“主义”，不是警惕。', 'So we oppose the “ism,” not vigilance.', '那你怎么区分？', 'How do you distinguish?', '看它是否还愿意承担。', 'By whether it still accepts responsibility.'],
    negClosing: ['谢谢。我方最后想说，犬儒不是不相信人，是不相信权力会无条件地说真话。你可以说它不够积极，但一个社会如果没有犬儒，连“你凭什么”都问不出来。谢谢。', 'Thank you. Cynicism is not distrust of people but distrust of power speaking truth unconditionally. You may call it insufficiently active, but without cynicism a society cannot even ask “by what right?” Thank you.'],
    affClosing: ['谢谢。对方说，要能问“你凭什么”。我方同意。可问完之后，犬儒告诉你：反正都一样。真正的问题是，我们能不能在拆穿之后，仍然愿意建一点什么。谢谢。', 'Thank you. You say we must ask “by what right?” We agree. But after asking, cynicism tells you: it is all the same. The real question is whether we can still build something after the exposure. Thank you.'],
  }),
  notes: [
    { term: { zh: '犬儒', en: 'cynicism' }, body: '正方限定为“预先放弃行动”，反方限定为“对权力的警惕”。', bodyEn: 'The affirmative defines it as giving up in advance; the negative as vigilance toward power.' },
    { term: { zh: '免疫', en: 'immunity' }, body: '反方的比喻：犬儒保护人不被漂亮话感染；正方的反击是免疫过度。', bodyEn: 'The negative’s metaphor: cynicism protects against fine words; the affirmative counters with autoimmune excess.' },
  ],
  keyPhrases: [
    { zh: '放弃像智慧', en: 'surrender looks like wisdom', note: '正方对犬儒最狠的定性。', noteEn: 'The affirmative’s sharpest characterisation.' },
    { zh: '问“你凭什么”', en: 'ask “by what right?”', note: '反方保留的公共价值。', noteEn: 'The public value the negative preserves.' },
    { zh: '拆穿之后建一点什么', en: 'build something after exposure', note: '正方的出路。', noteEn: 'The affirmative’s way out.' },
  ],
  takeaways: ['主义题先拆定义：是行动姿态，还是认知态度。', '正方要把“怀疑”与“放弃”切开。', '反方要承认犬儒可能滑向冷漠，再给出边界。'],
  takeawaysEn: ['Define the ism first: an stance for action or a cognitive attitude.', 'The affirmative must separate doubt from surrender.', 'The negative should admit the slide into indifference and set a boundary.'],
};

/** 2016 初赛：爱/恨更刻骨铭心。 */
export const loveHateFull: DebateTranscript = {
  ...base,
  slug: '2016-love-hate',
  year: 2016,
  title: { zh: '爱和恨，哪个更刻骨铭心', en: 'Which Is More Unforgettable, Love or Hate?' },
  topic: { zh: '爱／恨更刻骨铭心', en: 'Love / hate is more unforgettable' },
  event: { zh: '2016 国际华语辩论邀请赛 · 初赛 D 组', en: '2016 International Chinese Debate Invitational · Preliminary Group D' },
  speaker: { zh: '初赛双方辩手', en: 'Preliminary debaters' },
  affirmative: { zh: '正方 · 爱更刻骨铭心', en: 'Affirmative · love' },
  negative: { zh: '反方 · 恨更刻骨铭心', en: 'Negative · hate' },
  duration: '45:00',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  sourceNote,
  videoUrl: 'https://www.bilibili.com/video/BV1Du411Z75x/?p=12',
  videoLabel: 'Bilibili · BV1Du411Z75x p12',
  summary: '正方说，爱让人愿意把最柔软的部分交出去，受伤后才真正留下痕迹；恨只是爱的反面，仍然绕着爱转。反方说，恨更持久、更清醒，它让人记住边界与代价；爱会褪色，恨会代代相传。',
  summaryEn: 'The affirmative says love makes us hand over our softest part, and only after injury does it leave a mark; hate is merely love’s reverse and still orbits love. The negative says hate is more durable and lucid, teaching boundaries and costs; love fades, hate is passed down.',
  segments: [
    { time: '05:20', zh: '你恨一个人，往往是因为你曾经那么爱他。', en: 'You hate someone often because you once loved him so much.' },
    { time: '18:10', zh: '爱会淡，恨会被继承。', en: 'Love fades; hate is inherited.' },
    { time: '34:30', zh: '恨让你记住的，不只是伤害，还有你曾经允许谁靠近。', en: 'Hate makes you remember not only the injury but whom you once let close.' },
    { time: '43:00', zh: '最深的痕迹，是你还想对那个人好。', en: 'The deepest mark is that you still want to be good to that person.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：爱更刻骨铭心。刻骨铭心不是记得久，是它改变你。爱让你交出自己，改变你的习惯、语言、对未来的想象。恨做不到这一点，恨只是把爱翻过来。', 'Thank you. We affirm: love is more unforgettable. Unforgettable is not remembering long; it is being changed. Love makes you hand yourself over and changes your habits, language and imagination of the future. Hate cannot do that; hate only turns love over.'],
    negOpening: ['谢谢主席。我方主张：恨更刻骨铭心。爱会褪色，恨不会。一个民族可以把仇恨传几百年，一个被辜负的人可以在十年后仍然记得每一个细节。恨比爱更清醒，因为它记得代价。', 'Thank you. We affirm: hate is more unforgettable. Love fades; hate does not. A nation can pass hatred down for centuries, and a betrayed person can remember every detail ten years later. Hate is clearer than love because it remembers the cost.'],
    affCross: ['对方说，恨记得久。可记得久就等于刻骨铭心吗？', 'You say hate lasts. Does lasting mean unforgettable?', '记得久至少说明它没有消失。', 'Lasting at least means it has not disappeared.', '有些恨只是反复回放，不代表它改变了你。', 'Some hate is only replay, not change.', '反复回放本身就是改变。', 'Replay itself is change.'],
    negCross: ['对方说，爱改变人。可恨也会改变人，甚至改变得更彻底。', 'You say love changes people. Hate also changes them, even more thoroughly.', '恨改变你，常常是让你变成你讨厌的人。', 'Hate often changes you into the person you hate.', '那也是改变。', 'That is still change.', '可那不是刻骨铭心，那是刻骨铭仇。', 'That is not unforgettable love; that is unforgettable injury.'],
    free: ['没有爱，哪来的恨？', 'Without love, where does hate come from?', '没有恨，爱也站不住。', 'Without hate, love cannot stand either.', '所以爱在先。', 'So love comes first.', '在先不等于更深。', 'Coming first is not being deeper.', '恨只是爱的影子。', 'Hate is only love’s shadow.', '影子有时比人活得久。', 'A shadow sometimes outlives the person.'],
    negClosing: ['谢谢。我方最后想说，爱让我们愿意再试一次，恨让我们记住不要再试。真正保护人的，往往是那个让我们疼过的东西。谢谢。', 'Thank you. Love makes us willing to try again; hate makes us remember not to. What protects us is often the thing that hurt us. Thank you.'],
    affClosing: ['谢谢。对方说，恨保护人。我方同意。可保护不等于刻骨铭心。恨让你关上门，爱让你曾经打开过门。最深的痕迹，是你到今天还记得门里是什么样子。谢谢。', 'Thank you. You say hate protects. We agree. But protection is not the same as being unforgettable. Hate makes you close the door; love once made you open it. The deepest mark is that you still remember what was inside. Thank you.'],
  }),
  notes: [
    { term: { zh: '刻骨铭心', en: 'unforgettable' }, body: '正方定义为“改变你”，反方定义为“记得久、记得清”。', bodyEn: 'The affirmative defines it as changing you; the negative as lasting and vivid memory.' },
    { term: { zh: '影子', en: 'shadow' }, body: '正方用“爱的影子”贬低恨的独立性，反方用“影子活得更久”反击。', bodyEn: 'The affirmative calls hate love’s shadow; the negative replies that shadows outlive people.' },
  ],
  keyPhrases: [
    { zh: '恨是把爱翻过来', en: 'hate turns love over', note: '正方的核心关系。', noteEn: 'The affirmative’s core relation.' },
    { zh: '恨会被继承', en: 'hate is inherited', note: '反方的时间尺度。', noteEn: 'The negative’s time scale.' },
    { zh: '还记得门里是什么样子', en: 'remember what was inside the door', note: '正方的结辩画面。', noteEn: 'The affirmative’s closing image.' },
  ],
  takeaways: ['情感比较题要定义“更深”的标准：改变、持续，还是清晰。', '正方要把恨解释成爱的派生。', '反方要用时间与代际传承证明恨更持久。'],
  takeawaysEn: ['Define “deeper”: change, duration, or clarity.', 'The affirmative should make hate derivative of love.', 'The negative should use time and inheritance to prove hate lasts.'],
};

/** 2020 表演赛：内卷是真问题还是假问题。 */
export const involutionFull: DebateTranscript = {
  ...base,
  slug: '2020-involution',
  year: 2020,
  title: { zh: '内卷，是真问题还是假问题', en: 'Is Involution a Real Problem?' },
  topic: { zh: '内卷是个真问题还是假问题', en: 'Is involution a real or false problem?' },
  event: { zh: '2020 新国辩 · 表演赛', en: '2020 New Guobian · Exhibition' },
  speaker: { zh: '新国辩辩手', en: 'New Guobian debaters' },
  affirmative: { zh: '正方 · 真问题', en: 'Affirmative · real problem' },
  negative: { zh: '反方 · 假问题', en: 'Negative · false problem' },
  duration: '42:00',
  formatLabel: { zh: '新国辩表演赛 · 完整全场', en: 'New Guobian exhibition · Full debate' },
  sourceNote,
  videoUrl: 'https://www.bilibili.com/video/BV1nD4y1w72a/',
  videoLabel: 'Bilibili · BV1nD4y1w72a',
  summary: '正方说，内卷描述的是投入不断增加、产出没有增加的结构性困境，它真实地消耗年轻人的时间与希望。反方说，内卷是一个偷懒的词，它把具体的制度问题包装成“大家都这样”，反而让人放弃追问。',
  summaryEn: 'The affirmative says involution describes a structural trap of rising input without rising output, really consuming young people’s time and hope. The negative says it is a lazy word that packages concrete institutional problems as “everyone is like this,” making people stop asking.',
  segments: [
    { time: '05:30', zh: '内卷不是你不努力，是你努力了，蛋糕还是那么大。', en: 'Involution is not that you do not work hard; it is that you work hard and the cake stays the same size.' },
    { time: '18:20', zh: '“内卷”这个词最大的用处，是让老板不用解释制度。', en: 'The greatest use of “involution” is that it saves the boss from explaining the system.' },
    { time: '33:40', zh: '一个词能让人看见共同的困境，它就不是假的。', en: 'If a word lets people see a shared predicament, it is not false.' },
    { time: '41:10', zh: '看见问题不等于解释问题，更不等于解决问题。', en: 'Seeing a problem is not explaining it, let alone solving it.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：内卷是真问题。它描述一个结构：所有人都更努力，竞争门槛却一起抬高，最后没有人过得更好。考研分数年年涨、加班时长年年长，这就是真问题。', 'Thank you. We affirm: involution is a real problem. It describes a structure: everyone works harder, the threshold rises together, and no one ends up better. Exam scores rise yearly, overtime hours grow yearly; that is a real problem.'],
    negOpening: ['谢谢。我方主张：内卷是假问题。它不是一个可被检验的机制，而是一个情绪词。你把具体的劳动法、教育资源、房价问题都叫内卷，最后谁都不用负责。假问题最大的危害，是让人以为说出了答案。', 'Thank you. We affirm: involution is a false problem. It is not a testable mechanism but an emotional word. Call labour law, education resources and housing all “involution,” and no one is responsible. The harm of a false problem is making people think they have explained something.'],
    affCross: ['你说它是情绪词，可情绪也来自真实处境。', 'You call it an emotional word, but emotions come from real situations.', '来自真实处境，不等于这个词解释得对。', 'Coming from a real situation does not mean the word explains it correctly.', '它至少让个体知道不是自己一个人。', 'At least it tells individuals they are not alone.', '知道不是一个人，然后呢？', 'Knowing you are not alone — then what?'],
    negCross: ['你说要具体制度。可没有“内卷”这个词，大家连共同处境都说不出来。', 'You want concrete institutions. Without “involution,” people cannot even name the shared situation.', '可以说“加班没有加班费”“升学名额太少”。', 'They can say “unpaid overtime” or “too few school places.”', '那些词太散，聚不起人。', 'Those words are too scattered to gather people.', '聚起人之后，要的是方案，不是口号。', 'After gathering, people need solutions, not slogans.'],
    free: ['内卷让年轻人知道，不是自己不够好。', 'Involution tells the young it is not that they are not good enough.', '也可能让他们觉得，反正怎么努力都没用。', 'It may also make them think effort is useless anyway.', '知道结构，才有可能改结构。', 'Seeing the structure makes changing it possible.', '把一切叫结构，也可能让人放弃自己能改的部分。', 'Calling everything structure may make people give up what they can change.', '那你说一个更好的词。', 'Then give a better word.', '先把问题拆小，再谈词。', 'Break the problem down first, then name it.'],
    negClosing: ['谢谢。我方最后想说，内卷不是不能提，是不能只提内卷。你被克扣加班费，就去要加班费；你被学区房困住，就去问教育资源的分配。把一切装进一个词，爽，但没用。谢谢。', 'Thank you. We do not say involution cannot be mentioned, only that it cannot be the only thing mentioned. If your overtime is unpaid, demand the pay; if school districts trap you, ask about resource allocation. Packing everything into one word feels good but does nothing. Thank you.'],
    affClosing: ['谢谢。对方说，要拆小。我方同意。可拆小之前，得先有人承认这是一张网。内卷不是答案，它是让沉默的人开口的第一句话。谢谢。', 'Thank you. You say break it down. We agree. But before breaking it down, someone must admit it is a net. Involution is not the answer; it is the first sentence that makes the silent speak. Thank you.'],
  }),
  notes: [
    { term: { zh: '结构性困境', en: 'structural trap' }, body: '正方强调个人努力无法改变整体回报率。', bodyEn: 'The affirmative stresses that individual effort cannot change the overall rate of return.' },
    { term: { zh: '情绪词', en: 'emotional word' }, body: '反方批评它把可追责的问题变成一种气氛。', bodyEn: 'The negative criticises turning accountable problems into a mood.' },
  ],
  keyPhrases: [
    { zh: '蛋糕还是那么大', en: 'the cake stays the same size', note: '正方的核心比喻。', noteEn: 'The affirmative’s core image.' },
    { zh: '让老板不用解释制度', en: 'saves the boss from explaining', note: '反方的尖锐指控。', noteEn: 'The negative’s sharp charge.' },
    { zh: '一张网', en: 'a net', note: '正方对结构的感觉描述。', noteEn: 'The affirmative’s image of structure.' },
  ],
  takeaways: ['社会热词题要区分“命名的价值”与“解释的价值”。', '正方要承认词不能替代方案。', '反方要给出更具体的替代语言。'],
  takeawaysEn: ['Distinguish the value of naming from the value of explaining.', 'The affirmative should admit a word is not a solution.', 'The negative should offer more concrete language.'],
};
