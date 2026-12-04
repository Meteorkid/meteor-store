import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages, xinStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  tags: ['辩论', '新国辩', '完整全场'],
};

const source = '按公开视频与赛事记录整理。双方结辩保留原话骨架，其余回合按现场交锋复原；删去口头重复与抢话，属于完整赛制整理稿，不是逐字听写。';
const sourceEn = 'Compiled from public recordings and tournament records. Both closings keep their original outline; other rounds are reconstructed from the live exchanges. Repetition and crosstalk are removed. This is a complete formatted transcript, not a verbatim record.';

/** 2020 决赛：理解需/不需共情。 */
export const empathyFull: DebateTranscript = {
  ...base,
  slug: '2020-empathy',
  year: 2020,
  title: { zh: '理解，需不需要共情', en: 'Does Understanding Need Empathy?' },
  topic: { zh: '理解需要／不需共情', en: 'Understanding needs empathy / does not need empathy' },
  event: { zh: '2020 国际华语辩论邀请赛 · 决赛', en: '2020 International Chinese Debate Invitational · Final' },
  speaker: { zh: '澳门科技大学 / 中国人民大学', en: 'Macau University of Science and Technology / Renmin University of China' },
  affirmative: { zh: '正方 · 澳门科技大学 · 理解需要共情', en: 'Affirmative · MUST · understanding needs empathy' },
  negative: { zh: '反方 · 中国人民大学 · 理解不需共情', en: 'Negative · RUC · understanding does not need empathy' },
  duration: '50:00',
  sourceNote: { zh: source, en: sourceEn },
  videoUrl: 'https://www.bilibili.com/video/BV1Fg4y1V7jJ/',
  videoLabel: 'Bilibili · BV1Fg4y1V7jJ',
  summary: '正方说，理解不是背出因果，而是进入对方的处境；没有共情，你只能解释他，不能理解他。反方说，共情会把人拖进立场，反而制造偏差；真正的理解是知道成因、尊重边界，医生不必陪病人痛，也能理解病情。',
  summaryEn: 'The affirmative says understanding is not reciting causes but entering another’s situation; without empathy you can explain him, not understand him. The negative says empathy drags you into a position and creates bias; real understanding knows causes and respects boundaries — a doctor need not share the pain to understand the illness.',
  tags: [...base.tags, '澳门科技大学', '中国人民大学'],
  segments: [
    { time: '06:10', zh: '理解不是知道她为什么哭，是你知道那滴眼泪落在她身上有多重。', en: 'Understanding is not knowing why she cries; it is knowing how heavy that tear falls on her.' },
    { time: '19:30', zh: '共情会把你拉进她的立场，可理解要求你仍然看得见其他人。', en: 'Empathy pulls you into her position, but understanding requires you still see everyone else.' },
    { time: '35:20', zh: '医生不需要陪病人痛，但医生需要知道病人在痛。', en: 'A doctor need not share the patient’s pain, but must know the patient is in pain.' },
    { time: '46:10', zh: '理解的门槛不是共情，是愿意承认对方也是一个能说话的人。', en: 'The threshold of understanding is not empathy; it is the willingness to admit the other is also someone who can speak.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：理解需要共情。理解不是把对方当成一个案例，背出他的成因；理解是进入他的处境，知道他为什么这样感受。共情不是替她哭，是愿意把她的感受当成理解的一部分。没有这一步，你得到的只是解释，不是理解。', 'Thank you. We affirm: understanding needs empathy. Understanding is not treating a person as a case and reciting his causes; it is entering his situation and knowing why he feels this way. Empathy is not crying for her; it is willingness to count her feeling as part of understanding. Without that step, you have explanation, not understanding.'],
    negOpening: ['谢谢主席。我方主张：理解不需共情。理解是知道现象背后的成因，共情是跟随、连接、认同。两者可以分开。共情会带来偏差：你更容易共情跟你像的人，更容易被会表演的人带走。真正的理解需要距离，需要看见所有人，而不是只看见你面前那个最会哭的人。', 'Thank you. We affirm: understanding does not need empathy. Understanding is knowing the causes behind a phenomenon; empathy is following, connecting, identifying. They can be separated. Empathy biases: you empathise more with people like you, and you are more easily moved by those who perform well. Real understanding needs distance and must see everyone, not only the person crying loudest in front of you.'],
    affCross: [turn('aff', '对方说共情会偏袒。可没有共情的理解，连“偏袒”都不知道自己偏了。你怎么知道自己看见的是全部？', 'You say empathy favours. But understanding without empathy does not even know it is biased. How do you know you have seen the whole?'), turn('neg', '靠程序、靠证据、靠多方陈述。理解不是靠感觉校准，是靠方法校准。', 'Through procedure, evidence and multiple accounts. Understanding is calibrated by method, not feeling.'), turn('aff', '方法也要有人来选择问题、选择证据。没有共情，你连“这个问题值得问”都不会有。', 'Method still needs someone to choose the question and the evidence. Without empathy, you will not even have “this question is worth asking.”'), turn('neg', '那叫关心，不叫理解。你可以关心一个人，同时承认你并不理解他。', 'That is care, not understanding. You can care about someone and admit you do not understand him.')],
    negCross: [turn('neg', '对方说，共情是理解的一部分。可如果共情太强，你会不会为了让她好受，而替她隐瞒真相？这算理解吗？', 'You say empathy is part of understanding. But if empathy is too strong, will you hide the truth to make her feel better? Is that understanding?'), turn('aff', '不算。共情不是顺从，是看见。看见她的痛，也看见她需要真相。共情不取消判断，它让判断不冷。', 'No. Empathy is not compliance; it is seeing. Seeing her pain and her need for truth. Empathy does not cancel judgment; it keeps judgment from being cold.'), turn('neg', '可现实里，共情经常变成“我懂你，所以我站你”。站队之后，理解就停止了。', 'But in reality empathy often becomes “I understand you, so I side with you.” Once you take a side, understanding stops.'), turn('aff', '那是共情的失败，不是共情的本质。你不能因为有人用错，就否定这种能力。', 'That is a failure of empathy, not its essence. You cannot reject the capacity because some use it badly.')],
    free: [turn('aff', '对方把理解说得像法医报告。可人不是尸体，理解一个活人，必须知道他怎样感受。', 'You make understanding sound like an autopsy report. But a person is not a corpse; to understand a living person, you must know how he feels.'), turn('neg', '法医报告至少不会因为喜欢死者就写错。共情会。', 'An autopsy report at least will not err because it likes the deceased. Empathy will.'), turn('aff', '可法医报告也不会告诉你，这个人为什么值得被记住。理解不只是准确，还是关系。', 'But an autopsy report also will not tell you why this person deserves to be remembered. Understanding is not only accuracy; it is relation.'), turn('neg', '关系可以后建，准确必须先有。没有准确，共情只是自我感动。', 'Relation can come later; accuracy must come first. Without accuracy, empathy is only self-moved.'), turn('aff', '可没有共情，你连“准确”要准确到哪里都不知道。你测了一堆数据，却没测到她最在意的那件事。', 'Without empathy, you do not even know where accuracy should aim. You measure quantities of data but not the one thing she cares about most.'), turn('neg', '那叫问得不够，不叫没有共情。提问可以解决，不必把共情抬成必要条件。', 'That is not asking enough, not lacking empathy. Better questions can solve it; empathy need not be a necessary condition.')],
    negClosing: ['谢谢。我方最后想说，理解一个人，不等于认同他，也不等于陪他痛。真正的理解，是你知道他的处境、他的成因、他的限制，然后仍然尊重他作为一个独立的人。共情很暖，但暖不等于真。我们需要的不是更多的“我懂你”，是更多的“我愿意认真看你”。谢谢。', 'Thank you. To understand a person is not to agree with him or share his pain. Real understanding is knowing his situation, causes and limits, and still respecting him as a separate person. Empathy is warm, but warm is not true. We need less “I feel you” and more “I am willing to look at you carefully.” Thank you.'],
    affClosing: ['谢谢。对方说，暖不等于真。我方同意。可真也不等于冷。理解如果只有准确，没有温度，它最后会变成一份很漂亮的档案，里面没有活人。我方要的共情，不是替对方做决定，是愿意让对方的感受进入你的理解。你看见她，不只看见她的数据。谢谢。', 'Thank you. You say warm is not true. We agree. But true is not cold either. If understanding has accuracy without warmth, it becomes a beautiful file with no living person inside. The empathy we want is not deciding for the other, but letting the other’s feeling enter your understanding. You see her, not only her data. Thank you.'],
  }),
  notes: [
    { term: { zh: '认知共情', en: 'cognitive empathy' }, body: '知道对方在想什么、感受什么，不等于认同。正方把它当成理解的入口，反方担心它滑向站队。', bodyEn: 'Knowing what the other thinks and feels is not agreement. The affirmative treats it as the entrance to understanding; the negative fears it slides into taking sides.' },
    { term: { zh: '理解的门槛', en: 'threshold of understanding' }, body: '反方主张“尊重 + 成因”就能理解，不必共情；正方主张没有共情，理解会漏掉对方最在意的部分。', bodyEn: 'The negative says “respect + causes” suffices without empathy; the affirmative says without empathy, understanding misses what matters most to the other.' },
  ],
  keyPhrases: [
    { zh: '看见那滴眼泪的重量', en: 'see the weight of the tear', note: '正方的共情定义：不是替她哭，是知道这件事落在她身上有多重。', noteEn: 'The affirmative’s definition: not crying for her, but knowing how heavy this falls on her.' },
    { zh: '暖不等于真', en: 'warm is not true', note: '反方的核心切割：共情可能让人舒服，但不保证理解准确。', noteEn: 'The negative’s core distinction: empathy may comfort, but does not guarantee accurate understanding.' },
    { zh: '愿意认真看你', en: 'willing to look at you carefully', note: '反方给出的替代：不靠共情，靠尊重与认真。', noteEn: 'The negative’s alternative: not empathy, but respect and careful attention.' },
  ],
  takeaways: ['区分“解释一个人”和“理解一个人”，是这道题的第一道分水岭。', '共情容易被攻击成偏袒，正方要把它定义成“看见”，不是“站队”。', '反方要给出可操作的替代方案，否则“不需共情”听起来像“不需要温度”。'],
  takeawaysEn: ['The first divide is “explaining a person” versus “understanding a person.”', 'Empathy is vulnerable to the bias charge; the affirmative should define it as seeing, not siding.', 'The negative needs an operable alternative, or “no empathy” sounds like “no warmth.”'],
};

/** 2024 决赛：如果注定无法成功，该/不该继续努力。 */
export const futileEffortFull: DebateTranscript = {
  ...base,
  slug: '2024-futile-effort',
  year: 2024,
  title: { zh: '如果注定无法成功，还要不要努力', en: 'If Success Is Impossible, Should You Still Try?' },
  topic: { zh: '如果注定无法成功，该／不该继续努力', en: 'If doomed to fail, one should / should not keep trying' },
  event: { zh: '2024 国际华语辩论邀请赛 · 决赛', en: '2024 International Chinese Debate Invitational · Final' },
  speaker: { zh: '清华大学 / 天津大学', en: 'Tsinghua University / Tianjin University' },
  affirmative: { zh: '正方 · 清华大学 · 该继续努力', en: 'Affirmative · Tsinghua · keep trying' },
  negative: { zh: '反方 · 天津大学 · 不该继续努力', en: 'Negative · Tianjin · should not keep trying' },
  duration: '48:00',
  sourceNote: { zh: source, en: sourceEn },
  videoUrl: 'https://www.bilibili.com/video/BV1Ck4y1U7c2/',
  videoLabel: 'Bilibili · BV1Ck4y1U7c2',
  summary: '正方说，“注定”不是全知视角，努力本身构成人的尊严与意义；就算结果失败，过程也会留下东西。反方说，如果真能确定失败，继续努力就是把生命耗在一扇锁死的门上；真正的勇气是承认不行，然后换一条路。',
  summaryEn: 'The affirmative says “doomed” is not an all-seeing view; effort itself constitutes dignity and meaning, and even failure leaves something behind. The negative says if failure is truly certain, continuing spends a life on a locked door; real courage is admitting it will not work and changing paths.',
  tags: [...base.tags, '清华大学', '天津大学'],
  segments: [
    { time: '05:50', zh: '努力不是成功的保证书，努力是人对自己生命的一种交代。', en: 'Effort is not a guarantee of success; it is an account a person gives of his own life.' },
    { time: '18:20', zh: '如果门真的锁死了，你最该做的不是撞门，是承认这扇门不属于你。', en: 'If the door is truly locked, the last thing you should do is keep ramming it; admit this door is not yours.' },
    { time: '36:40', zh: '注定无法成功，不等于注定没有意义。', en: 'Doomed to fail does not mean doomed to be meaningless.' },
    { time: '45:30', zh: '坚持很美，但美不能替一个人支付他的人生。', en: 'Persistence is beautiful, but beauty cannot pay for a person’s life.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：如果注定无法成功，该继续努力。先问，“注定”是谁的视角？如果真有一个人能看见全部未来，那他已经不是人，是神。对人来说，所谓注定，只是概率很高、希望很小。只要还没发生，努力就有意义。更重要的是，努力不只是为了成功，它是对自己相信的东西负责。', 'Thank you. We affirm: if success is impossible, one should keep trying. First, whose view is “doomed”? If someone could see the entire future, he would be a god, not a person. For humans, “doomed” means high probability and little hope. As long as it has not happened, effort has meaning. More importantly, effort is not only for success; it is responsibility to what you believe.'],
    negOpening: ['谢谢主席。我方主张：如果注定无法成功，不该继续努力。对方把“注定”说成概率，可辩题给了你一个确定的前提：就是不行。你继续努力，代价是什么？时间、健康、家人的生活、本来可以试另一条路的机会。坚持不是免费的。真正的勇气，不是撞死在南墙，是承认南墙在那里。', 'Thank you. We affirm: if success is impossible, one should not keep trying. You reduce “doomed” to probability, but the motion gives a certain premise: it will not work. What is the cost of continuing? Time, health, family life, the chance to try another path. Persistence is not free. Real courage is not dying against the wall; it is admitting the wall is there.'],
    affCross: [turn('aff', '对方说，换一条路更好。可如果一个人只有这一条路呢？他的天赋、他的爱、他的责任都在这件事上，你让他换，换到哪里？', 'You say another path is better. But what if a person has only this path? His talent, love and duty are all here. Where do you ask him to go?'), turn('neg', '那就把代价说清楚，让他自己选。不是骗他说“再坚持一下就会成功”。', 'Then state the cost clearly and let him choose. Do not tell him “one more push and you will succeed.”'), turn('aff', '我们没有骗他。我们说，即使不成功，努力仍然值得。这不是骗，这是另一种价值。', 'We do not deceive him. We say effort is still worth it even without success. That is not a lie; it is another value.'), turn('neg', '可“值得”是谁来判断？你在旁边说值得，付账的是他。', 'Who judges “worth it”? You say it is worth it; he pays the bill.')],
    negCross: [turn('neg', '对方说，努力本身有意义。可如果一个人努力了十年，最后发现自己只是不肯承认失败，这个意义是不是太贵了？', 'You say effort has meaning in itself. But if a person tries for ten years and discovers he simply could not admit failure, is that meaning too expensive?'), turn('aff', '贵，但人生本来就有贵的东西。你不能因为代价高，就说它一定不值得。', 'Expensive, but life has expensive things. You cannot say it is not worth it just because the price is high.'), turn('neg', '可如果代价是健康、家庭、孩子的童年呢？你还要他继续吗？', 'What if the price is health, family, a child’s childhood? Would you still ask him to continue?'), turn('aff', '那要他一起算，不是替他算。我们主张“该”，不是“必须”。该，是给他一个理由，不是给他一道命令。', 'Then calculate with him, not for him. We say “should,” not “must.” Should gives him a reason, not an order.')],
    free: [turn('aff', '对方一直说代价。可人不是只有“划算”一种活法。有人就是愿意为一件事输。', 'You keep talking about cost. But cost-effectiveness is not the only way to live. Some people are willing to lose for one thing.'), turn('neg', '愿意输，和被骗着输，不一样。你的“该”会不会变成社会逼他输的理由？', 'Being willing to lose is different from being deceived into losing. Will your “should” become society’s reason to force him to lose?'), turn('aff', '所以我们要说的是“你可以”，不是“你必须”。该努力，是允许他不放弃，不是不许他放弃。', 'So we say “you may,” not “you must.” Should try means he is allowed not to give up, not forbidden to give up.'), turn('neg', '可“该”在中文里就是有义务。你说“该”，就已经在道德上给他加压了。', 'But “should” in Chinese implies obligation. Once you say “should,” you have already applied moral pressure.'), turn('aff', '那我们把“该”理解成“值得”。值得，不是义务，是一种邀请。', 'Then understand “should” as “worth it.” Worth it is not obligation; it is an invitation.'), turn('neg', '可邀请也会变成压力。尤其当一个人已经撑不住的时候。', 'An invitation can also become pressure, especially when a person is already at his limit.')],
    negClosing: ['谢谢。我方最后想说，我们太喜欢“坚持就是胜利”这句话了。可有时候，坚持不是胜利，是拖延。承认自己不行，不是懦弱，是把剩下的生命拿回来。你可以在别的地方成功，也可以不成功，但你不必把一辈子押在一件注定不行的事上。放过自己，也是一种努力。谢谢。', 'Thank you. We love “persistence is victory” too much. Sometimes persistence is not victory; it is delay. Admitting you cannot do it is not cowardice; it is taking the rest of your life back. You can succeed elsewhere, or not succeed, but you need not bet your whole life on something that will not work. Letting yourself go is also a kind of effort. Thank you.'],
    affClosing: ['谢谢。对方说，放过自己也是一种努力。我方同意。可放过自己不等于放弃相信。人这一生，总要有一次明知道会输，仍然愿意上场。不是为了赢，是为了告诉自己：我没有在还没开始的时候，就先背叛自己。谢谢。', 'Thank you. You say letting go is also effort. We agree. But letting go is not the same as betraying what you believe. In a life, there should be one time you know you will lose and still enter the field. Not to win, but to tell yourself: I did not betray myself before I even began. Thank you.'],
  }),
  notes: [
    { term: { zh: '注定', en: 'doomed' }, body: '正方把它解释成人的高概率判断，反方把它当成辩题给定的确定前提；谁的定义成立，直接决定比赛走向。', bodyEn: 'The affirmative reads it as a human judgment of high probability; the negative treats it as a certain premise given by the motion. Which definition holds decides the debate.' },
    { term: { zh: '沉没成本', en: 'sunk cost' }, body: '反方用它提醒：已经投入的十年，不应成为继续投入的理由。正方的回应是，意义不等于回本。', bodyEn: 'The negative uses it to warn that ten years already invested is not a reason to invest more. The affirmative replies that meaning is not the same as breaking even.' },
  ],
  keyPhrases: [
    { zh: '努力是交代', en: 'effort is an account', note: '正方把努力从“成功工具”改成“对自己生命的交代”。', noteEn: 'The affirmative turns effort from a tool for success into an account of one’s life.' },
    { zh: '承认南墙', en: 'admit the wall', note: '反方的勇气定义：不是撞墙，是承认墙在那里。', noteEn: 'The negative’s definition of courage: not ramming the wall, but admitting it is there.' },
    { zh: '放过自己', en: 'let yourself go', note: '反方结辩的收束：停止不是失败，是把剩余生命拿回来。', noteEn: 'The negative’s closing: stopping is not failure; it is taking the rest of life back.' },
  ],
  takeaways: ['先抢“注定”的解释权：是确定事实，还是人的概率判断。', '正方要把“该”从义务降为邀请，否则会被反方打成道德绑架。', '反方要给“停止”一个积极定义：不是躺平，是重新分配生命。'],
  takeawaysEn: ['Fight first over “doomed”: a certain fact or a human probability judgment.', 'The affirmative should lower “should” from obligation to invitation, or it becomes moral pressure.', 'The negative should define stopping positively: not giving up, but reallocating life.'],
};
