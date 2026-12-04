import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/**
 * 2016 新国辩决赛：自由意志存在 / 不存在。世新大学 vs 新加坡国立大学。
 *
 * 这场补入是为了把“20 场全场”补足：原来的《爱情》拆成正反两篇，
 * 合并后少一场，这里用一场同样有完整公开视频的决赛填上。
 */
export const freeWillFull: DebateTranscript = {
  slug: '2016-free-will',
  year: 2016,
  title: { zh: '自由意志，存在还是不存在', en: 'Does Free Will Exist?' },
  topic: { zh: '自由意志存在／不存在', en: 'Free will exists / does not exist' },
  event: {
    zh: '2016 国际华语辩论邀请赛 · 决赛',
    en: '2016 International Chinese Debate Invitational · Final',
  },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '世新大学 / 新加坡国立大学', en: 'Shih Hsin University / National University of Singapore' },
  duration: '49:00',
  format: 'full',
  excerpt: false,
  affirmative: {
    zh: '正方 · 世新大学 · 自由意志存在',
    en: 'Affirmative · Shih Hsin University · free will exists',
  },
  negative: {
    zh: '反方 · 新加坡国立大学 · 自由意志不存在',
    en: 'Negative · National University of Singapore · free will does not exist',
  },
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  sourceNote: {
    zh: '按 2016 新国辩决赛公开视频、赛事记录与 B 站章节笔记整理。正方“自由意志是人类挑战必然性的可能”“父亲角色”的类比与反方“大脑早已发出指令”“自由意志只是事后解释”等论证按现场交锋复原；双方结辩保留原话骨架。删去口头重复与抢话，不补造实验数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording, tournament record and Bilibili chapter notes of the 2016 New Guobian final. The affirmative’s “free will is the human possibility of challenging necessity” and the “father role” analogy, and the negative’s “the brain has already issued the command” and “free will is a post-hoc explanation,” are reconstructed from the live exchanges; both closings keep their original outline. Verbal repetition and crosstalk are removed, and no experimental data is invented. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  videoUrl: 'https://www.bilibili.com/video/av682252230/',
  videoLabel: 'Bilibili · av682252230',
  summary:
    '一场关于“自由意志”的哲学决赛。正方不把自由意志当成灵魂里的一个小人，而把它当成人类挑战必然性的可能：概念上，它支撑了伦理与法律；逻辑上，它像“父亲”这个角色一样，因关系而存在；价值上，它让我们不把既有规则当成命运。反方则主张，自由意志是一种事后解释：大脑在“我决定”之前已经发出指令，环境、基因与经历决定了我们会怎样选择；承认不存在，不会让人变坏，反而会让人更谦卑、更少惩罚、更多理解。',
  summaryEn:
    'A philosophy final about free will. The affirmative does not treat free will as a little person inside the soul, but as the human possibility of challenging necessity: conceptually, it underpins ethics and law; logically, it exists relationally, like the role of “father”; in value, it stops us from treating existing rules as fate. The negative argues that free will is a post-hoc explanation: the brain has already issued a command before “I decide,” and environment, genes and experience determine what we choose. Admitting that it does not exist does not make people worse; it makes us humbler, less punitive and more understanding.',
  tags: ['辩论', '新国辩', '世新大学', '新加坡国立大学', '2016', '完整全场'],
  segments: [
    {
      time: '03:34',
      zh: '我方定义：自由意志是人类挑战必然性的可能。它不一定是灵魂里有一个不受因果影响的小人，而是说，面对既定的环境、基因与规则，人仍然有可能说：我不接受这个结果，我要试试别的。',
      en: 'Our definition: free will is the human possibility of challenging necessity. It is not necessarily a little person in the soul untouched by causality; it means that, faced with given environments, genes and rules, a person can still say: I do not accept this outcome; I will try something else.',
    },
    {
      time: '09:40',
      zh: '反方定义：自由意志是能否突破客观环境。可神经系统科学告诉我们，在你意识到“我要按下去”之前，大脑已经出现了准备电位。你以为你在决定，其实你在旁观一个已经开始的决定。',
      en: 'The negative definition: free will is whether one can break through the objective environment. But neuroscience tells us that before you are aware of “I will press the button,” the brain has already shown a readiness potential. You think you are deciding; in fact you are watching a decision that has already begun.',
    },
    {
      time: '21:10',
      zh: '如果自由意志不存在，我们还要不要惩罚罪犯？要，但惩罚的理由变了：不是为了“你本可以不做”，而是为了安全、矫正与威慑。这反而让我们少一点报复，多一点理解。',
      en: 'If free will does not exist, should we still punish criminals? Yes, but the reason changes: not “you could have done otherwise,” but safety, rehabilitation and deterrence. This makes us less vengeful and more understanding.',
    },
    {
      time: '38:20',
      zh: '自由意志就像“父亲”这个角色。它不是一颗可以放在桌上的东西，但它真实地存在于关系里。你不能因为找不到“父亲分子”，就说父亲不存在。',
      en: 'Free will is like the role of “father.” It is not an object you can put on a table, but it really exists in relations. You cannot say fathers do not exist because you cannot find a “father molecule.”',
    },
  ],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张：自由意志存在。先定义：自由意志不是灵魂里一个不受因果影响的小人，也不是“我想做什么就做什么”。它是人类挑战必然性的可能：面对既定的环境、基因、阶层和规则，人仍然有可能说，我不接受这个结果，我要试试别的。概念上，自由意志支撑了伦理与法律：我们说一个人该负责，是因为他本可以不做。逻辑上，自由意志像“父亲”这个角色，不是一颗可以放在桌上的东西，但它真实地存在于关系里。价值上，自由意志让我们不把既有规则当成命运。',
      'Thank you, Chair. We affirm: free will exists. Definition: free will is not a little person in the soul untouched by causality, nor “doing whatever I want.” It is the human possibility of challenging necessity: faced with given environments, genes, class and rules, a person can still say, I do not accept this outcome; I will try something else. Conceptually, free will underpins ethics and law: we say a person is responsible because he could have done otherwise. Logically, free will is like the role of “father”: not an object on a table, but something real in relations. In value, free will stops us from treating existing rules as fate.',
    ],
    negOpening: [
      '谢谢主席。我方主张：自由意志不存在。对方把自由意志说成“挑战必然性的可能”，可这正是问题：挑战的念头从哪里来？它也是基因、环境、经历与神经活动的产物。神经系统科学告诉我们，在你意识到“我要按下去”之前，大脑已经出现了准备电位。你以为你在决定，其实你在旁观一个已经开始的决定。哲学上，兼容论者会说，只要你的行为符合你的欲望，你就是自由的。可如果你的欲望本身也是被决定的，那只是把“自由”重新命名，没有增加任何自由。',
      'Thank you, Chair. We affirm: free will does not exist. You describe free will as “the possibility of challenging necessity,” but that is precisely the problem: where does the impulse to challenge come from? It too is a product of genes, environment, experience and neural activity. Neuroscience tells us that before you are aware of “I will press the button,” the brain has already shown a readiness potential. You think you are deciding; you are watching a decision that has already begun. Philosophically, compatibilists say that if your action accords with your desires, you are free. But if your desires are themselves determined, that only renames “freedom”; it does not add any.',
    ],
    affCross: [
      turn('aff', '对方说大脑先有准备电位。可准备电位只能预测一部分简单动作，不能预测一个人会不会在最后一刻改变主意。如果人能在最后一刻说“我不按”，这算不算自由意志？', 'You say the brain has a readiness potential first. But it predicts only some simple movements; it cannot predict whether a person will change his mind at the last moment. If a person can say “I will not press” at the last second, is that not free will?'),
      turn('neg', '那个“改变主意”的念头也有原因。你不能因为原因暂时没找到，就说它没有原因。科学史上，很多“神秘”后来都被解释了。', 'That “change of mind” also has causes. You cannot say it has no cause just because the cause has not been found yet. In the history of science, many “mysteries” were later explained.'),
      turn('aff', '可自由意志不要求“没有原因”，它要求“我能在原因之间做判断”。一个人被教育、被环境影响，但他仍然可以反思：这个影响值得跟随吗？这种反思能力，就是自由意志。', 'But free will does not require “no causes”; it requires “I can judge among causes.” A person is shaped by education and environment, but he can still reflect: is this influence worth following? That capacity for reflection is free will.'),
      turn('neg', '那反射能力本身也是被决定的。你生长的环境决定了你会不会反思、反思得多深。你所谓的“判断”，只是另一层因果。', 'The capacity for reflection is itself determined. The environment you grew up in determines whether and how deeply you reflect. What you call “judgment” is just another layer of causation.'),
    ],
    negCross: [
      turn('neg', '对方说没有自由意志，人就不用负责。可如果一个人杀人，我们把他关起来，不是因为“他本可以不杀”，而是因为他危险。这有什么问题？', 'You say without free will, no one is responsible. If a person kills, we lock him up not because “he could have not killed,” but because he is dangerous. What is wrong with that?'),
      turn('aff', '有问题。如果一个人只是“危险”，我们就会像处理一台坏机器一样处理他：预测、隔离、甚至预防性关押。可我们仍然会说，他是人，不是机器。自由意志是“他是人”的一部分。', 'There is a problem. If a person is only “dangerous,” we treat him like a broken machine: predict, isolate, even detain preventively. But we still say he is a person, not a machine. Free will is part of “he is a person.”'),
      turn('neg', '可“人是人”不需要自由意志。一个婴儿也是人，一个植物人也是人。我们给他们尊严，不是因为他们能自由选择，而是因为他们会痛、会感受、有关系。', 'But “a person is a person” does not require free will. A baby is a person; a comatose person is a person. We give them dignity not because they can choose freely, but because they can suffer, feel and be in relations.'),
      turn('aff', '那对成年人呢？我们惩罚他、表扬他、跟他讲道理，这些实践都预设了“他能听懂，也能选择”。你可以说这是 illusion，但你不能说这个 illusion 没有作用。', 'What about adults? We punish, praise and reason with them; these practices presuppose “he can understand and choose.” You may call this an illusion, but you cannot say the illusion has no effect.'),
      turn('neg', '作用不等于真实。宗教也有作用，不等于神存在。我们要不要因为安慰，就保留一个假的东西？', 'Effect does not equal truth. Religion has effects; that does not prove God exists. Should we keep something false because it comforts us?'),
    ],
    free: [
      turn('aff', '对方说自由意志是假的东西。可“父亲”这个角色也不是一个物理对象，它仍然真实。自由意志不是灵魂分子，它是人类在关系中的一种能力。', 'You say free will is false. But the role of “father” is not a physical object, and it is still real. Free will is not a soul molecule; it is a human capacity in relations.'),
      turn('neg', '可父亲有明确的社会功能：抚养、保护、承担。自由意志的功能是什么？如果它只是“事后解释”，那它更像一个故事，不像一个能力。', 'But fatherhood has clear social functions: care, protection, responsibility. What is the function of free will? If it is only a “post-hoc explanation,” it looks more like a story than a capacity.'),
      turn('aff', '它的功能是：让我们在因果链里停下来，问“我必须这样吗？”没有这个能力，人只会被最有势力的原因推着走。科学、改革、反抗不公，都从这一问开始。', 'Its function is to make us stop inside the causal chain and ask, “Must it be this way?” Without that capacity, a person is simply pushed by the strongest cause. Science, reform and resistance to injustice all begin with that question.'),
      turn('neg', '可那些问“必须这样吗”的人，也是被他们的基因、教育、时代推出来的。你可以说他们是英雄，但英雄也是因果的产物。', 'But those who ask “must it be this way?” are also pushed by their genes, education and era. You may call them heroes, but heroes are also products of causation.'),
      turn('aff', '是产物，也是原因。人既被世界塑造，也能反过来塑造世界。对方把因果理解成单行道，可现实是回路。自由意志就是回路里的那个转折。', 'Products and causes. Humans are shaped by the world and can also shape it in return. You understand causation as a one-way street; reality is a loop. Free will is the turn inside the loop.'),
      turn('neg', '可回路也是被决定的。你说“转折”，只是把复杂当成了自由。', 'But the loop is also determined. What you call a “turn” is just complexity mistaken for freedom.'),
      turn('aff', '那你要怎么解释一个人明明可以顺从环境，却选择不？你可以说“原因很复杂”，但你不能说“他不可能不”。', 'Then explain a person who could conform to his environment and chooses not to. You can say “the causes are complex,” but you cannot say “he could not have done otherwise.”'),
      turn('neg', '我能说“他不不可能不”，因为他的“不”也有原因。自由意志论者一直在用“我们不知道全部原因”来给自由留位置。可无知不是自由。', 'I can say “he could not not have done otherwise,” because his “not” also has causes. Free-will defenders keep using “we do not know all the causes” to leave room for freedom. But ignorance is not freedom.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，承认自由意志不存在，不是一件可怕的事。它反而让我们更谦卑。一个罪犯，不再只是“恶”，他是一个被基因、贫困、暴力、教育共同塑造的人。我们仍然要隔离他、矫正他，但我们不必恨他。一个失败者，不再只是“不努力”，他可能是被结构卡住的人。我们仍然要他负责，但我们不必羞辱他。自由意志是一个很温暖的幻觉，它让我们觉得自己能掌控一切。可承认我们不是宇宙的中心，承认我们被因果塑造，才是真正的成熟。谢谢。',
      'Thank you. Admitting that free will does not exist is not terrifying. It makes us humbler. A criminal is no longer simply “evil”; he is a person shaped by genes, poverty, violence and education. We still isolate and rehabilitate him, but we need not hate him. A failure is no longer simply “lazy”; he may be stuck by structure. We still hold him responsible, but we need not humiliate him. Free will is a warm illusion; it makes us feel we control everything. Admitting that we are not the centre of the universe, that we are shaped by causation, is the real maturity. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，承认没有自由意志，会让我们更谦卑、更宽容。我方同意要谦卑，但谦卑不等于把自己交出去。如果一个人只是因果的产物，那“我”在哪里？我爱你，是因为我的基因让我爱你；我反抗，是因为我的环境让我反抗；我道歉，是因为我的神经回路让我道歉。这样的世界很整齐，但没有人。自由意志不是说我能在因果之外行动，而是说，我能在因果之中停下来，问一句：这些原因，我要不要都听？这一问，就是人。谢谢。',
      'Thank you. You say admitting that free will does not exist makes us humbler and more forgiving. We agree about humility, but humility is not handing oneself over. If a person is only a product of causes, where is “I”? I love you because my genes make me; I resist because my environment makes me; I apologise because my neural circuit makes me. That world is very tidy, but there is no one in it. Free will does not mean I can act outside causation; it means I can stop inside causation and ask: do I have to listen to all these causes? That question is the human being. Thank you.',
    ],
  }),
  notes: [
    {
      term: { zh: '准备电位', en: 'readiness potential' },
      body: ' Libet 实验里，大脑在受试者意识到“我要动”之前，已经出现与动作相关的电位。反方用它证明决定先于意识；正方则指出，它只能预测简单动作，不能取消反思与最后一刻的否决。',
      bodyEn:
        'In Libet’s experiment, a movement-related potential appears before the subject is aware of “I will move.” The negative uses this to show that decision precedes consciousness; the affirmative replies that it predicts only simple movements and cannot cancel reflection or a last-second veto.',
    },
    {
      term: { zh: '父亲角色', en: 'the role of father' },
      body: '正方用它说明：自由意志不是一颗可以放在桌上的实体，而是在关系与实践中成立的角色。反方则反问：角色需要功能，自由意志的功能是什么？',
      bodyEn:
        'The affirmative uses it to show that free will is not an object on a table but a role constituted in relations and practices. The negative asks in return: a role needs a function; what is the function of free will?',
    },
  ],
  keyPhrases: [
    {
      zh: '挑战必然性',
      en: 'challenging necessity',
      note: '不是“不受任何影响”，而是“面对既定影响，仍然能判断、拒绝、改写”。',
      noteEn:
        'Not “being free of all influence,” but “being able to judge, refuse and rewrite in the face of given influences.”',
    },
    {
      zh: '事后解释',
      en: 'post-hoc explanation',
      note: '反方的核心攻击：你以为自己在决定，其实只是给一个已经发生的决定补上理由。',
      noteEn:
        'The negative’s core attack: you think you are deciding, but you are only supplying a reason for a decision that has already occurred.',
    },
    {
      zh: '因果回路',
      en: 'causal loop',
      note: '正方的回应：人既被世界塑造，也能反过来塑造世界；自由不是断开因果，而是在回路里转折。',
      noteEn:
        'The affirmative’s reply: humans are shaped by the world and can shape it in return; freedom is not breaking causation but turning within the loop.',
    },
  ],
  takeaways: [
    '哲学题先把“自由意志”拆成概念、逻辑、价值三层，避免一上来就争“有没有灵魂”。',
    '用科学实验时，要同时说明它能证明什么、不能证明什么；否则很容易把“预测”当成“决定”。',
    '结辩不必给出终极答案，可以把问题收束成一句可带走的追问：在因果之中，我还能不能停一下？',
  ],
  takeawaysEn: [
    'In a philosophy motion, separate free will into conceptual, logical and value layers; do not rush to “is there a soul?”',
    'When using a scientific experiment, state what it proves and what it does not; otherwise “prediction” slides into “determination.”',
    'A closing need not give the final answer; it can leave one portable question: inside causation, can I still pause?',
  ],
};
