import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第七季：伴侣想当咸鱼，该不该鞭策。傅首尔持“接受，不鞭策”。 */
export const saltedFishFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '傅首尔 等', en: 'Fu Shouer et al.' },
  duration: '52:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 该鞭策',
    en: 'Affirmative · push him',
  },
  negative: {
    zh: '反方 · 接受，不鞭策',
    en: 'Negative · accept him, do not push',
  },
  summary:
    '正方说，鞭策不是嫌弃，是不想看着伴侣把人生过小；咸鱼不是一种性格，是一种逃避，伴侣有责任拉一把。反方傅首尔说，婚姻不是改造项目，你爱的是一个人，不是一个待完成的 KPI；他当咸鱼，可能只是想在你这儿喘口气。真正的亲密，是我看见你的普通，仍然不离开。',
  summaryEn:
    'The affirmative says pushing is not disgust but refusing to watch a partner shrink his life; being a salted fish is not a personality but an escape, and a partner has a duty to pull him back. Fu Shouer says marriage is not a renovation project; you love a person, not an unfinished KPI. His being a salted fish may simply be his way of breathing beside you. Real intimacy is seeing your ordinariness and still not leaving.',
  sourceNote: {
    zh: '按《奇葩说》第七季公开视频与节目记录整理。傅首尔“婚姻不是改造”“咸鱼也有尊严”等段落保留原话骨架；正方“拉一把”的论证按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 7. Fu Shouer’s “marriage is not renovation” and “a salted fish has dignity” keep their original outline; the affirmative’s “pull him back” argument is reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '傅首尔', '2021', '亲密关系', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方主张：伴侣想当咸鱼，该鞭策。先定义，鞭策不是辱骂、不是比较、不是天天逼他升职。鞭策是：我看见你本来可以更好，我不忍心看你把自己缩到最小。一个人想当咸鱼，往往不是因为懒，是因为怕。怕努力了也没用，怕失败，怕被看见。伴侣的责任，不是陪他一起躺，是告诉他：你试试，我在。',
      'Thank you. We affirm: if your partner wants to be a salted fish, you should push him. Definition: pushing is not insult, comparison, or daily pressure to get promoted. Pushing is: I see you could be more, and I cannot bear to watch you shrink to the smallest version of yourself. A person wants to be a salted fish often not from laziness but from fear: fear that effort is useless, fear of failure, fear of being seen. A partner’s duty is not to lie down with him, but to say: try, I am here.',
    ],
    negOpening: [
      '谢谢。我方主张：接受，不鞭策。对方把咸鱼说成“怕”，可有没有一种可能，他就是不想赢？他不想升职，不想买房，不想在同学会上证明自己。他只想下班回家，打两把游戏，周末睡到自然醒。这不是病，这是一种生活理想。你爱他，是爱他这个人，还是爱一个“更有出息”的版本？如果是后者，你爱的不是他，是你的项目。',
      'Thank you. We affirm: accept him, do not push. You say a salted fish is “afraid,” but is it possible he simply does not want to win? He does not want promotion, a bigger flat, or to prove himself at a reunion. He wants to come home, play two games, sleep in on weekends. This is not an illness; it is a life ideal. Do you love him, or a “more successful” version of him? If the latter, you do not love him; you love your project.',
    ],
    affCross: [
      turn('aff', '对方说，他可能只是不想赢。可如果他想当咸鱼，却让你承担全部房租、家务、未来，你还接受吗？接受不等于纵容。', 'You say he may simply not want to win. But if he wants to be a salted fish while you carry all the rent, housework and future, do you still accept? Acceptance is not indulgence.'),
      turn('neg', '那要谈的是分工，不是鞭策。他不上班，你们可以谈谁做家务、谁带孩子、谁承担多少。把分工问题变成“你要上进”，是偷换。', 'Then talk about division of labour, not pushing. If he does not work, discuss who does housework, who cares for children, who bears how much. Turning a division-of-labour problem into “you must be ambitious” is a bait and switch.'),
      turn('aff', '可分工之外，还有人生。你看着他每天躺着，慢慢失去能力、失去朋友、失去自信，你不心疼吗？', 'Beyond division of labour, there is life. Watching him lie down every day, slowly losing capacity, friends and confidence, does your heart not ache?'),
      turn('neg', '心疼不等于有资格改造他。你可以心疼，可以建议，可以陪他找咨询，但你不能把“我为你好”变成“你必须按我的方式活”。', 'Aching does not give you the right to renovate him. You can ache, suggest, accompany him to counselling, but you cannot turn “I want the best for you” into “you must live my way.”'),
    ],
    negCross: [
      turn('neg', '对方说鞭策是“我在”。可很多人的鞭策，最后变成“你怎么还没变”。你是在陪他，还是在监工？', 'You say pushing means “I am here.” But many people’s pushing ends as “why have you not changed yet?” Are you accompanying him or supervising him?'),
      turn('aff', '所以我方强调，鞭策不是辱骂。真正的鞭策，是具体帮助：帮他改简历、陪他上课、给他时间。不是站在岸上喊“你游啊”。', 'So we stress that pushing is not insult. Real pushing is concrete help: revise his CV, attend a class with him, give him time. Not standing on the shore shouting “swim.”'),
      turn('neg', '可你帮他改简历，前提还是“他应该换工作”。他可能只想在现在的岗位上做到退休。你的帮助，带着一个他没有同意的目标。', 'But revising his CV still presumes “he should change jobs.” He may want to stay in his current post until retirement. Your help carries a goal he did not agree to.'),
      turn('aff', '那可以先问：你想要什么？如果他说“我就想这样”，你接受吗？我方说，接受他的选择，但保留说真话的权利。', 'Then ask first: what do you want? If he says, “I want this,” do you accept? We say accept his choice, but keep the right to speak honestly.'),
      turn('neg', '可“说真话”很容易变成“你让我失望”。伴侣之间最伤人的，不是骂，是那种“我为你好”的失望。', 'But “speaking honestly” easily becomes “you disappoint me.” The most wounding thing between partners is not abuse but that “I want the best for you” disappointment.'),
    ],
    free: [
      turn('aff', '对方说，接受是爱。可如果伴侣想当咸鱼，是因为抑郁呢？你接受他躺着，不催他看医生，这叫爱吗？', 'You say acceptance is love. But what if the partner wants to be a salted fish because of depression? You accept him lying there and do not urge him to see a doctor; is that love?'),
      turn('neg', '抑郁要看医生，这不是鞭策，是照顾。你把“照顾”和“鞭策”混为一谈。照顾是“我陪你去”，鞭策是“你应该更好”。', 'Depression requires a doctor; that is care, not pushing. You conflate “care” with “pushing.” Care is “I will go with you”; pushing is “you should be better.”'),
      turn('aff', '可很多时候，人分不清自己是懒还是病。伴侣拉一把，可能就把他拉出泥潭。', 'But often a person cannot tell whether he is lazy or ill. A partner’s pull may lift him out of the mud.'),
      turn('neg', '那要先判断。你不能用“拉一把”代替诊断。很多被鞭策的人，不是被拉出来，是被推得更深。', 'Then assess first. You cannot replace diagnosis with “a pull.” Many who are pushed are not lifted out but pushed deeper.'),
      turn('aff', '所以鞭策要有方法。可“有方法”不等于“不要鞭策”。对方不能因为有人用错方法，就否定所有努力。', 'So pushing needs method. But “needs method” does not mean “do not push.” You cannot reject all effort because some do it badly.'),
      turn('neg', '可亲密关系不是方法问题，是权力问题。谁有资格定义“更好”？你赚得多，你就定义；你更上进，你就定义。这叫爱吗？', 'But intimacy is not a method question; it is a power question. Who has the right to define “better”? You earn more, so you define; you are more ambitious, so you define. Is that love?'),
      turn('aff', '那不是权力，是关心。你看见一个人有才华，你不忍心看他浪费，这是人之常情。', 'That is not power; it is care. You see talent in someone and cannot bear to watch it wasted; that is human.'),
      turn('neg', '可“才华”是你看见的，不是他想要的。你爱的可能是他的潜力，不是他本人。', 'But the “talent” is what you see, not what he wants. You may love his potential, not him.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，我们这一代人，太习惯把伴侣当成项目了。你要上进，你要健身，你要情绪稳定，你要成为更好的自己。可“更好的自己”是谁定义的？很多时候，是那个已经跑在前面的人。他当咸鱼，可能只是想说：我不想再跑了，你能不能就爱这个不想跑的我？我方说接受，不是接受他伤害你，是接受他普通。因为总有一天，我们都会普通。到那时，我们希望身边那个人，不是因为我们已经成功才留下，而是因为我们是我们。谢谢。',
      'Thank you. Our generation is too used to treating a partner as a project. You must be ambitious, fit, emotionally stable, a better self. But who defines “better”? Often the one already ahead. His being a salted fish may simply mean: I do not want to run anymore; can you love the me who does not want to run? We say accept, not accept him hurting you, but accept his ordinariness. Because one day we will all be ordinary. Then we hope the person beside us stays not because we succeeded, but because we are us. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，接受他的普通。可我方想问：如果他想当咸鱼，是因为他相信自己不行呢？这时候你接受，不是爱，是放弃。我方不是要把他变成另一个人，我方是想告诉他：你在我眼里，不止于此。你可以不升职、不买房，但你不要因为怕，就把自己关小。鞭策不是嫌弃，是我拒绝放弃你。谢谢。',
      'Thank you. You say accept his ordinariness. But we ask: what if he wants to be a salted fish because he believes he cannot do better? Then acceptance is not love; it is giving up. We do not want to turn him into another person; we want to tell him: in my eyes, you are more than this. You need not get promoted or buy a flat, but do not shut yourself small because of fear. Pushing is not disgust; it is my refusal to give up on you. Thank you.',
    ],
  }),
};
