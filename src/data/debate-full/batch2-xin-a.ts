import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages, xinStages } from './helpers';

/** 第二批·新国辩 1/10：2017 哲理辩论，相信需不需要证明。 */
export const beliefProofFull: DebateTranscript = {
  slug: '2017-belief-proof',
  year: 2017,
  title: { zh: '相信，需不需要证明', en: 'Does Belief Need Proof?' },
  topic: { zh: '相信需要／不需要证明', en: 'Belief needs proof / does not need proof' },
  event: { zh: '2017 国际华语辩论邀请赛 · 哲理辩论', en: '2017 International Chinese Debate Invitational · Philosophy Debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '黄执中 / 周玄毅', en: 'Huang Chihchung / Zhou Xuanyi' },
  duration: '46:00',
  format: 'full',
  excerpt: false,
  affirmative: { zh: '正方 · 黄执中 · 相信需要证明', en: 'Affirmative · Huang Chihchung · belief needs proof' },
  negative: { zh: '反方 · 周玄毅 · 相信不需要证明', en: 'Negative · Zhou Xuanyi · belief does not need proof' },
  formatLabel: { zh: '新国辩哲理辩论 · 1v1 完整全场', en: 'New Guobian philosophy debate · 1v1 full debate' },
  sourceNote: {
    zh: '按 2017 新国辩哲理辩论公开视频与文字稿整理。黄执中“我个人不需要证明，但我要为你们负责”与周玄毅“所有证明背后仍然是相信”等段落保留原话骨架；其余回合按现场交锋复原。删去口头重复与抢话，属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording and transcript of the 2017 New Guobian philosophy debate. Huang Chihchung’s “I do not need proof for myself, but I owe you proof” and Zhou Xuanyi’s “behind every proof there is still belief” keep their original outline; other rounds are reconstructed from the live exchanges. Repetition and crosstalk are removed. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  videoUrl: 'https://www.bilibili.com/video/BV1oW411h7bb',
  videoLabel: 'Bilibili · BV1oW411h7bb',
  summary:
    '一场关于“相信”与“证明”的哲理辩。正方把证明理解为公共责任：你可以在心里相信，但当你要求别人跟着你信，你就欠一个理由。反方则把证明逼到尽头：任何证明都要先相信某些前提，理性无法自己为自己担保；在亲密、信仰与价值选择里，要求证明反而会杀死相信。',
  summaryEn:
    'A philosophy debate about belief and proof. The affirmative treats proof as a public responsibility: you may believe privately, but when you ask others to believe with you, you owe them a reason. The negative pushes proof to its limit: every proof already rests on unproven premises, and reason cannot guarantee itself; in intimacy, faith and value, demanding proof can kill belief.',
  tags: ['辩论', '新国辩', '哲理辩', '黄执中', '周玄毅', '完整全场'],
  segments: [
    { time: '04:10', zh: '相信于我个人而言不需要证明，但是我要为你们负责，我需要证明。', en: 'For me personally, belief does not need proof; but I am responsible to you, so I need proof.' },
    { time: '13:20', zh: '在所有相信需要证明的背后，你的那个证明的背后仍然是相信。', en: 'Behind every demand that belief be proven, behind that proof, there is still belief.' },
    { time: '28:40', zh: '证明不是相信的敌人，证明是相信愿意接受检验的样子。', en: 'Proof is not the enemy of belief; proof is what belief looks like when it is willing to be tested.' },
    { time: '40:10', zh: '有些相信不需要证明，但它仍然需要被生活证明。', en: 'Some beliefs need no proof, but they still need to be proven by the life you live.' },
  ],
  stages: openStages({
    affOpening: [
      '谢谢。我方主张：相信需要证明。先区分两种相信：一种是我自己心里的相信，一种是我要求别人也相信的相信。前者当然不需要向谁交报告；后者不同，因为你的相信会影响别人的人生，你就欠一个理由。证明不是要你把心掏出来验货，是问你：你为什么信？你的信能承受多少反例？如果它错了，你愿意改吗？',
      'Thank you. We affirm: belief needs proof. Distinguish two kinds of belief: a belief I hold privately, and a belief I ask others to hold with me. The first need not report to anyone; the second is different, because your belief affects other people’s lives, and you owe them a reason. Proof is not asking you to put your heart on a scale; it asks: why do you believe? How many counterexamples can your belief bear? If it is wrong, are you willing to change?',
    ],
    negOpening: [
      '谢谢。我方主张：相信不需要证明。对方把相信说成一种公共主张，可人最深的相信，往往先于证明。你相信一个人，不是因为他提交了无犯罪记录、财务报表和忠诚证明；你相信一种价值，不是因为它能被实验重复。证明需要前提，前提又需要证明，最后总有一个地方，你只能选择相信。理性不是不相信，理性是知道自己在哪里停止证明。',
      'Thank you. We affirm: belief does not need proof. You describe belief as a public claim, but our deepest beliefs often precede proof. You trust a person not because he submits a criminal record, a financial statement and a loyalty certificate; you believe in a value not because it can be replicated in an experiment. Proof needs premises, premises need proof, and at some point you can only choose to believe. Rationality is not disbelief; rationality is knowing where proof stops.',
    ],
    affCross: [
      turn('aff', '对方说，总有一个地方只能相信。可“只能相信”是认知的尽头，不是制度的尽头。正因为人会自动相信，我们才需要证明来防止他信错。', 'You say at some point one can only believe. But “can only believe” is the limit of cognition, not the limit of institutions. Precisely because people believe automatically, we need proof to prevent them from believing wrongly.'),
      turn('neg', '可你用来防止信错的制度，本身也建立在相信上：相信证据、相信专家、相信程序。你把证明抬得越高，底下那层相信就越厚。', 'But the institutions you use to prevent wrong belief are themselves built on belief: belief in evidence, experts, procedure. The higher you raise proof, the thicker the layer of belief beneath it.'),
      turn('aff', '对，所以证明不是消灭相信，是让相信可被追问。你可以相信，但你要能说出为什么；说不出来，至少要知道自己是在赌。', 'Yes, so proof does not eliminate belief; it makes belief answerable. You may believe, but you should be able to say why; if you cannot, at least know that you are betting.'),
      turn('neg', '可很多最重要的相信，恰恰说不出为什么。你爱一个人，能证明吗？你相信正义，能证明吗？你逼他说出理由，他可能只能编一个给你。', 'But many of the most important beliefs cannot say why. Can you prove that you love someone? Can you prove that you believe in justice? Force him to give a reason, and he may only invent one for you.'),
    ],
    negCross: [
      turn('neg', '对方说，相信要接受检验。可检验的标准是谁定的？如果你只用一套可量化的标准，最后被淘汰的不是坏相信，而是那些不能被量化的好相信。', 'You say belief must be tested. But who sets the standard? If you use only quantifiable standards, what gets eliminated is not bad belief but good belief that cannot be quantified.'),
      turn('aff', '标准可以争论，但不能没有标准。没有标准，强势的人就可以把自己未经检验的相信强加给别人。证明是弱者的武器。', 'Standards can be contested, but there must be standards. Without them, the powerful can impose their untested beliefs on others. Proof is the weapon of the weak.'),
      turn('neg', '可弱者的相信，往往也没有证明。一个母亲相信自己的孩子能变好，她拿不出数据。你还要她先证明吗？', 'But the weak often have no proof either. A mother believes her child can change; she has no data. Would you still ask her to prove it first?'),
      turn('aff', '我不要她证明给孩子看，我要她别用这份相信去替孩子做决定。相信可以没有证明，但把相信变成权力时，必须有。', 'I do not ask her to prove it to the child; I ask her not to use that belief to decide for the child. Belief may lack proof, but when belief becomes power, it must have proof.'),
    ],
    free: [
      turn('aff', '对方一直说，证明会杀死相信。可没有证明的相信，最容易变成什么？变成“我就是信，你别问我为什么”。这不是相信，这是任性。', 'You keep saying proof kills belief. But what does belief without proof most easily become? “I just believe; do not ask why.” That is not belief; that is wilfulness.'),
      turn('neg', '可“我就是信”也可能是最坚固的相信。你在最黑的时候，靠的不是证明，是一句“我相信会好起来”。那句话没有证据，但它救了你。', 'But “I just believe” can also be the firmest belief. In your darkest moment, what carries you is not proof but “I believe it will get better.” That sentence has no evidence, and it saves you.'),
      turn('aff', '它救了你，不代表它不会害别人。一个人相信“只要够努力就不会失败”，可能把自己逼死；一个社会相信“我们永远不会错”，可能发动战争。', 'It saved you, but that does not mean it cannot hurt others. A person who believes “if I try hard enough I will not fail” may destroy himself; a society that believes “we are never wrong” may start a war.'),
      turn('neg', '所以你要的是“可被检验”，不是“必须证明”。这两者不一样。你把“需要证明”说得太满，最后连“我相信你”都要先查手机。', 'So what you want is “testable,” not “must be proven.” They are different. You make “needs proof” too absolute, until even “I trust you” requires checking the phone first.'),
      turn('aff', '可“我相信你”如果永远不接受检验，它就不是信任，是盲信。信任不是不查，是我愿意给你机会证明，也愿意在证据面前改变。', 'But if “I trust you” never accepts testing, it is not trust; it is blind faith. Trust is not refusing to check; it is giving you a chance to prove yourself, and being willing to change in the face of evidence.'),
      turn('neg', '那你就把信任变成了试用期。可有些关系，恰恰是因为没有试用期，才叫信任。', 'Then you turn trust into a probation period. But some relationships are called trust precisely because there is no probation.'),
      turn('aff', '试用期不等于不信任。它只是说：我相信你，但我也相信事实。事实如果推翻了我的相信，我选择事实。', 'A probation period is not distrust. It says: I believe you, but I also believe facts. If facts overturn my belief, I choose facts.'),
      turn('neg', '可事实也会被选择。你相信什么事实，往往取决于你已经在相信什么。你逃不出相信，你只能选择一种更宽容的相信。', 'But facts are also selected. Which facts you believe often depends on what you already believe. You cannot escape belief; you can only choose a more generous belief.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，相信不是一道证明题。你爱一个人，不会先让他交一份“值得被爱”的报告；你相信一件事，也不一定能让所有人点头。证明能让我们少犯错，但它不能替我们活。人到最后，总要在一个没有完全证明的地方，选择信什么。真正重要的不是“你能不能证明”，是“你信了之后，愿不愿意为它负责”。谢谢。',
      'Thank you. Belief is not a proof problem. You do not ask someone to submit a report on “why you deserve love” before you love them; you do not need everyone to nod before you believe something. Proof can help us make fewer mistakes, but it cannot live our lives for us. In the end, a person must choose what to believe in a place where proof is incomplete. What matters is not “can you prove it,” but “after you believe, are you willing to be responsible for it.” Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，人总要在没有完全证明的地方选择相信。我方同意。可正因为如此，我们才更需要证明：证明不是保证你永远信对，是让你在信错的时候，有机会回头。一个不允许被证明的相信，最后往往也不允许被怀疑。我方要的不是一个没有相信的世界，是一个相信也要讲道理的世界。谢谢。',
      'Thank you. You say a person must choose to believe where proof is incomplete. We agree. Precisely because of that, we need proof more: proof does not guarantee you will always believe rightly; it gives you a chance to turn back when you believe wrongly. A belief that refuses proof often ends by refusing doubt. We do not want a world without belief; we want a world where belief also has reasons. Thank you.',
    ],
  }),
  notes: [
    { term: { zh: '证明的责任', en: 'the burden of proof' }, body: '正方的核心不是“没有证据就不能信”，而是“当你要求别人跟着你信，举证责任在你”。它把私人信念与公共权力切开。', bodyEn: 'The affirmative does not say “no evidence, no belief,” but “when you ask others to believe with you, the burden is on you.” It separates private faith from public power.' },
    { term: { zh: '证明的无穷倒退', en: 'infinite regress of proof' }, body: '反方用“证明需要前提，前提又需要证明”说明理性无法自我担保；最后总有一个未经证明的相信在托底。', bodyEn: 'The negative uses “proof needs premises, premises need proof” to show that reason cannot guarantee itself; ultimately an unproven belief holds the floor.' },
  ],
  keyPhrases: [
    { zh: '为你们负责', en: 'responsible to you', note: '把“证明”从认识论问题改成伦理问题：我相信是我的事，你要别人信，就欠一个交代。', noteEn: 'It turns proof from epistemology into ethics: my belief is my business; if you ask others to believe, you owe an account.' },
    { zh: '证明的背后仍然是相信', en: 'behind proof there is still belief', note: '反方用来拆掉理性的自负：证明不能从零开始，它总要先相信某些前提。', noteEn: 'The negative uses it to deflate reason’s confidence: proof cannot start from zero; it must first believe some premises.' },
    { zh: '相信也要讲道理', en: 'belief should also have reasons', note: '正方结辩的收束：不是消灭相信，而是让相信接受公共检验。', noteEn: 'The affirmative’s closing: not eliminating belief, but making it open to public testing.' },
  ],
  takeaways: [
    '哲理辩先把概念切开：私人相信 vs 要求别人相信的相信，责任完全不同。',
    '用“无穷倒退”攻击理性时，要同时给出替代方案，否则容易滑向“那就随便信”。',
    '结辩不必争出谁对，可以把分歧收成一句可带走的话：你愿意为自己的相信承担什么。',
  ],
  takeawaysEn: [
    'In a philosophy debate, first split the concept: private belief versus belief you ask others to share; the responsibilities differ.',
    'When attacking reason with infinite regress, offer an alternative, or you slide into “then believe anything.”',
    'A closing need not settle who is right; it can leave one question: what are you willing to bear for your belief?',
  ],
};
