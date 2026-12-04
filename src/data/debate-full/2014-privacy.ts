import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第一季：该不该看伴侣手机。马薇薇持“该看”。 */
export const privacyFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '马薇薇 等', en: 'Ma Weiwei et al.' },
  duration: '50:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 该看',
    en: 'Affirmative · you may look',
  },
  negative: {
    zh: '反方 · 不该看',
    en: 'Negative · you should not look',
  },
  summary:
    '马薇薇把“看手机”从抓奸工具改成关系里的知情权：两个人决定共同生活，财务、健康、社交都该透明，手机只是这个时代的信息入口。反方说，看手机不是知情，是搜查；关系需要透明，但也需要保留地。你看了，不是得到真相，是得到一种随时可以怀疑的权力。',
  summaryEn:
    'Ma Weiwei turns “looking at the phone” from a cheating-detector into a right to know within a shared life: two people who decide to live together should be transparent about finances, health and social ties, and the phone is this era’s information entrance. The negative says looking is not knowing but searching; a relationship needs transparency, but also a reserve. What you get is not truth but the power to suspect at any time.',
  sourceNote: {
    zh: '按《奇葩说》第一季公开视频与节目记录整理。马薇薇“看手机是权利，不是权力”“婚姻是共同体”等段落保留原话骨架；反方“搜查”“保留地”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 1. Ma Weiwei’s “looking is a right, not a power” and “marriage is a community” keep their original outline; the negative’s “search” and “reserve” are reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '马薇薇', '2014', '亲密关系', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方主张：该看。先把“看手机”从抓奸里救出来。看手机不是每天翻聊天记录，是关系里的知情权。你们决定一起租房、一起还贷、一起养老，他的财务、健康、社交，你都有权知道。手机只是这个时代把这些信息装在一起的地方。你说不该看，等于说：我们可以共享一张床，但不能共享一个屏幕。这很奇怪。',
      'Thank you. We affirm: you may look. Rescue “looking at the phone” from cheating detection. Looking is not daily scrolling through chats; it is a right to know within a relationship. You decide to rent together, repay a mortgage together, grow old together; you have a right to know his finances, health and social ties. The phone is simply where this era packs that information. To say you should not look is to say: we can share a bed, but not a screen. That is strange.',
    ],
    negOpening: [
      '谢谢。我方主张：不该看。对方说，看手机是知情权。可知情权有很多种实现方式：你可以问，可以一起做财务规划，可以介绍朋友给他认识。你偏偏选择“趁他洗澡翻他手机”，这不是知情，是搜查。搜查需要理由，也需要授权。你不能因为结了婚，就获得一张无限搜查令。',
      'Thank you. We affirm: you should not look. You say looking is a right to know. But a right to know has many implementations: you can ask, plan finances together, introduce your friends. You choose “scroll through his phone while he showers.” That is not knowing; it is searching. A search needs grounds and authorisation. Marriage does not give you an unlimited search warrant.',
    ],
    affCross: [
      turn('aff', '对方说搜查需要授权。可结婚本身就是一种授权：我们约定彼此忠诚、彼此透明。你不同意，可以不结婚。', 'You say a search needs authorisation. But marriage itself is an authorisation: we agree to be loyal and transparent. If you disagree, you need not marry.'),
      turn('neg', '结婚授权的是共同生活，不是放弃隐私。你可以知道他有几个朋友，不必知道他每一句玩笑。透明不是无边界。', 'Marriage authorises shared life, not the surrender of privacy. You may know how many friends he has; you need not know every joke. Transparency is not boundarylessness.'),
      turn('aff', '可手机里不只有玩笑，还有借贷、暧昧、赌博、诈骗。很多伤害，就是从一个“你不该看”的屏幕开始的。', 'But the phone contains not only jokes; it contains loans, flirtation, gambling, fraud. Many harms begin with a screen you “should not look at.”'),
      turn('neg', '所以你要的是反诈，不是查手机。你可以装反诈 App、共同记账、定期沟通。把关系问题变成监控问题，只会让两个人都更不安全。', 'So what you need is fraud prevention, not phone checks. You can install an anti-fraud app, keep joint accounts, communicate regularly. Turning a relationship problem into surveillance makes both less safe.'),
    ],
    negCross: [
      turn('neg', '对方说，看手机是权利。可权利和权力不一样。你有权知道，不代表你有权趁他不注意翻。', 'You say looking is a right. But a right and a power are different. You have a right to know; that does not give you the power to scroll when he is not looking.'),
      turn('aff', '那我当面看，可以吗？他说“你看吧”，我就看。这不是搜查，这是经过同意的知情。', 'Then may I look in front of him? If he says “go ahead,” I look. That is not a search; it is knowing with consent.'),
      turn('neg', '可以。可辩题是“该不该看”，不是“可不可以看”。你当面看，是沟通；你偷偷看，是怀疑。你方真正 defend 的，是偷偷看。', 'Yes. But the motion is “should you look,” not “may you look.” Looking in front of him is communication; looking secretly is suspicion. What you are really defending is looking secretly.'),
      turn('aff', '我方不鼓励偷偷看。我方说的是：在关系里，手机不应该是一个绝对的禁区。你越把它设成禁区，它越像藏着东西。', 'We do not encourage secret looking. We say: in a relationship, the phone should not be an absolute forbidden zone. The more you make it forbidden, the more it looks like something is hidden.'),
      turn('neg', '可禁区不等于藏东西。日记也是禁区，不代表日记里有罪。人需要一个不被审视的角落，才能呼吸。', 'But a forbidden zone does not mean something is hidden. A diary is a forbidden zone; that does not make it guilty. A person needs a corner not scrutinised in order to breathe.'),
    ],
    free: [
      turn('aff', '对方说，人需要呼吸。可如果他的呼吸，是跟别人暧昧呢？你等到发现，可能已经晚了。', 'You say a person needs to breathe. But what if his breathing is flirting with someone else? By the time you find out, it may be too late.'),
      turn('neg', '如果你已经怀疑到要翻手机，你们的问题不是手机，是信任已经坏了。翻手机只能证明你的怀疑，不能修复信任。', 'If you already suspect enough to check the phone, your problem is not the phone; trust is already broken. Checking can only prove your suspicion; it cannot repair trust.'),
      turn('aff', '可有时候，翻手机是唯一能拿到证据的方式。没有证据，你连离开都离不干净。', 'But sometimes checking is the only way to get evidence. Without evidence, you cannot even leave cleanly.'),
      turn('neg', '所以你要的是证据，不是日常查看。把“抓证据”当成“该看”的理由，等于把每段关系都当成潜在犯罪现场。', 'So what you want is evidence, not routine checking. Using “gathering evidence” as the reason “you should look” treats every relationship as a potential crime scene.'),
      turn('aff', '可潜在犯罪现场，也是现场。你不能因为多数人没犯罪，就要求所有人放弃安检。', 'But a potential crime scene is still a scene. You cannot demand everyone give up security checks because most people do not commit crimes.'),
      turn('neg', '婚姻不是机场。你在机场被安检，是因为你同意坐这班飞机；你在家里被查手机，是因为你爱一个人。这两个同意，不一样。', 'Marriage is not an airport. You are searched at the airport because you agreed to take the flight; you are checked at home because you love someone. The two consents are different.'),
      turn('aff', '可你爱一个人，也同意了他的生活。他的生活里有一个屏幕，你为什么不能看？', 'But loving a person means agreeing to his life. His life has a screen; why can you not look?'),
      turn('neg', '因为我爱他，所以我不把他当成我的财产。手机可以共享，人不能占有。', 'Because I love him, I do not treat him as my property. A phone can be shared; a person cannot be possessed.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，看手机最可怕的地方，不是看到什么，是看完之后你变成了什么。你开始注意他每一个表情，每一条通知，每一次晚回家。你没有得到安全感，你得到了一个需要不断验证的怀疑。关系里最珍贵的，不是“我什么都知道”，是“我不知道，但我相信你”。我方不是说要盲目相信，我方是说，信任是一种选择。你选择看，就是选择不再相信。谢谢。',
      'Thank you. The most frightening thing about checking the phone is not what you see, but what you become after seeing it. You notice every expression, every notification, every late return. You do not gain security; you gain a suspicion that must be constantly verified. The most precious thing in a relationship is not “I know everything,” but “I do not know, and I trust you.” We do not say believe blindly; we say trust is a choice. When you choose to look, you choose not to trust. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，看手机让你变成怀疑的人。可我方想说，怀疑不是看手机造成的，是关系里先有了裂缝。你看，是为了知道裂缝在哪里；你不看，裂缝也会在。区别是，一个你面对，一个你假装看不见。我方不是鼓励查岗，我方是说：两个人决定一起生活，手机不该是一个比床还私密的地方。你可以不看，但你不能说“看”是错的。因为有时候，看是唯一的诚实。谢谢。',
      'Thank you. You say checking turns you into a suspicious person. But suspicion is not caused by checking; a crack already exists. You look to know where the crack is; if you do not look, the crack is still there. The difference is whether you face it or pretend not to see it. We do not encourage surveillance; we say: when two people decide to live together, the phone should not be more private than the bed. You may choose not to look, but you cannot say looking is wrong. Because sometimes looking is the only honesty. Thank you.',
    ],
  }),
};
