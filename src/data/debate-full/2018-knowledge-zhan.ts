import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第五季第 17 期：知识共享要不要支持。詹青云持不支持。 */
export const knowledgeZhanFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程 · 反方主视角', en: 'I Can I BB · Full segment · negative focus' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '詹青云 等', en: 'Zhan Qingyun et al.' },
  duration: '55:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 陈铭 · 支持知识共享',
    en: 'Affirmative · Chen Ming · support knowledge sharing',
  },
  negative: {
    zh: '反方 · 詹青云 · 不支持知识共享',
    en: 'Negative · Zhan Qingyun · do not support knowledge sharing',
  },
  summary:
    '同一道题的反方主视角。詹青云不反对“让人人都有书读”，她反对把“共享”当成一个没有权力结构的动词：谁的知识被共享、谁在定义知识、谁从平台里获利，这些不回答，共享就只是把旧的垄断换成新的垄断。陈铭则坚持，知识不是蛋糕，入口一旦打开，底线就被抬高；制度可以建，但不能因为难就不做。',
  summaryEn:
    'The negative-focused cut of the same debate. Zhan Qingyun does not oppose “everyone should have books”; she opposes treating “sharing” as a verb without a power structure: whose knowledge is shared, who defines knowledge, who profits from the platform. Without answers, sharing merely replaces an old monopoly with a new one. Chen Ming insists knowledge is not a cake; once the entrance opens, the floor is raised. Institutions can be built, and difficulty is not a reason not to build them.',
  sourceNote: {
    zh: '按《奇葩说》第五季第 17 期公开视频与节目记录整理。詹青云“共享的是平台想让你知道的知识”“知识不是数据”等段落保留原话骨架；陈铭的“知识不是蛋糕”“入口被垄断”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 5, Episode 17. Zhan Qingyun’s “what is shared is what the platform wants you to know” and “knowledge is not data” keep their original outline; Chen Ming’s “knowledge is not a cake” and “the entrance is monopolised” are reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '詹青云', '2018', '知识', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方支持知识共享。知识不是蛋糕，分给你我不会少。真正被垄断的是入口：学费、户籍、数据库、名师。共享技术把入口打开，让山里的孩子看到和城里孩子一样的教材。这不是乌托邦，这是把本来属于人的东西还给人。',
      'Thank you. We support knowledge sharing. Knowledge is not a cake; giving you a slice does not leave me less. What is monopolised is the entrance: tuition, household registration, databases, famous teachers. Sharing technology opens the entrance and lets a child in the mountains see the same textbooks as a child in the city. This is not utopia; it is returning what belongs to persons.',
    ],
    negOpening: [
      '谢谢。我方不支持知识共享。请注意，我方不反对“人人有书读”。我方反对的是把“共享”当成一个干净的、没有权力结构的动词。知识不是数据，知识是理解；理解需要上下文、训练、判断。你给一个没有基础的人一篇论文，他得到的不是知识，是一堆字。更关键的是，谁来共享？平台。平台给你看什么，你就以为什么是知识。到最后，我们共享的不是知识，是平台想让你知道的知识。',
      'Thank you. We do not support knowledge sharing. Note: we do not oppose “everyone should have books.” We oppose treating “sharing” as a clean verb without a power structure. Knowledge is not data; knowledge is understanding, and understanding needs context, training and judgment. Give someone without foundations a paper, and he receives not knowledge but a pile of words. More importantly, who shares? The platform. What the platform shows you becomes what you think knowledge is. In the end, what we share is not knowledge but what the platform wants us to know.',
    ],
    affCross: [
      turn('aff', '对方说平台会定义知识。可平台也可以被公共监管。公立学校、公共图书馆、开源社区，都是非平台的共享。你不能把“共享”等同于“一家公司”。', 'You say the platform defines knowledge. But platforms can be publicly regulated. Public schools, public libraries and open-source communities are sharing without a platform. You cannot equate “sharing” with “one company.”'),
      turn('neg', '可技术一旦铺开，最快的不是公共图书馆，是流量平台。公共监管永远慢半拍。你说的那些非平台共享，需要很强的公民社会，不是每个地方都有。', 'But once the technology spreads, the fastest mover is not the public library but the traffic platform. Public regulation is always half a step behind. Your non-platform sharing needs a strong civil society, which not every place has.'),
      turn('aff', '所以我们要先承认共享是对的，再去建监管。如果一开始就否定共享，连建监管的理由都没有。', 'So first affirm that sharing is right, then build regulation. If we deny sharing from the start, we have no reason to build regulation.'),
      turn('neg', '可“共享是对的”这个前提太强了。共享一辆车、共享一段视频，和共享知识不是一回事。知识有对错，有门槛，有责任。你把它们混在一起，才会觉得反对共享就是反对进步。', 'But the premise “sharing is right” is too strong. Sharing a car or a video is not sharing knowledge. Knowledge has truth, thresholds and responsibility. You conflate them, and then anyone who opposes sharing seems to oppose progress.'),
    ],
    negCross: [
      turn('neg', '对方说共享能缩小不平等。可有钱人本来就有更好的老师、设备、网络。共享平台来了，他们用得更好，穷人还是落后。差距不会缩小，只会换一种方式拉开。', 'You say sharing reduces inequality. But the rich already have better teachers, devices and networks. When sharing arrives, they use it better; the poor still lag. The gap does not close; it opens in another way.'),
      turn('aff', '可至少底线被抬高了。以前山里的孩子连课本都没有，现在他能看到最好的课程。差距可能还在，但绝对剥夺减少了。', 'But at least the floor is raised. Before, a child in the mountains had no textbook; now he can see the best courses. The gap may remain, but absolute deprivation is reduced.'),
      turn('neg', '“看到”不等于“学会”。他没有老师答疑、没有同伴讨论、没有时间复习。你给他一个屏幕，然后告诉他：你已经共享了。这是不是一种新的“何不食肉糜”？', '“Seeing” is not “learning.” He has no teacher to answer questions, no peers to discuss with, no time to review. You give him a screen and tell him: you have shared. Is that not a new “let them eat cake”?'),
      turn('aff', '所以共享不是只给屏幕，它还要给师资、给社区、给时间。你把“共享”缩小成“看视频”，然后说它没用。', 'So sharing is not just a screen; it gives teachers, community and time. You reduce “sharing” to “watching video,” then say it is useless.'),
    ],
    free: [
      turn('neg', '我方最担心的是，共享把“知识”变成“内容”。内容要的是停留时长，知识要的是理解深度。两个目标天然冲突。平台越成功，知识越浅。', 'Our deepest worry is that sharing turns “knowledge” into “content.” Content wants dwell time; knowledge wants depth of understanding. The two goals conflict by nature. The more successful the platform, the shallower the knowledge.'),
      turn('aff', '可公共教育也有浅有深。你不能因为短视频浅，就否定所有共享。深课程也可以共享，而且只有共享，才有更多人有机会深入。', 'But public education also has shallow and deep. You cannot reject all sharing because short videos are shallow. Deep courses can be shared too, and only sharing gives more people a chance to go deep.'),
      turn('neg', '可深课程需要老师和反馈。共享只能给“看”，不能给“教”。你把看当成教，是对教育最大的误解。', 'But deep courses need teachers and feedback. Sharing can give “watching,” not “teaching.” To mistake watching for teaching is the greatest misunderstanding of education.'),
      turn('aff', '那共享可以配老师。一个老师可以同时教一万个学生，这在以前不可能。技术不是替代老师，是放大老师。', 'Then pair sharing with teachers. One teacher can teach ten thousand students at once; that was impossible before. Technology does not replace teachers; it amplifies them.'),
      turn('neg', '可被放大的是最好的老师，也是最坏的意见领袖。你放大的是声音，不是判断。', 'What gets amplified is the best teacher and also the worst opinion leader. You amplify voice, not judgment.'),
      turn('aff', '所以我们要教判断。可判断的前提，是先看到足够多的东西。你连看都不让看，怎么教判断？', 'So we teach judgment. But judgment presupposes seeing enough. If you do not even let people see, how do you teach judgment?'),
      turn('neg', '看到足够多，也可能是看到足够多的垃圾。信息过载不是教育，是另一种蒙昧。', 'Seeing enough can also mean seeing enough garbage. Information overload is not education; it is another kind of ignorance.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，知识共享最动人的地方，是它听起来像“把门打开”。可门打开之后，里面不一定有光。可能是算法、广告、偏见，和一堆你以为是知识的东西。我方不反对让人人有书读，我方反对的是用一个漂亮的词，跳过“谁来教、谁来编、谁来负责”这些难事。真正的共享，不是把知识倒给所有人，是让每个人都有能力判断：这是什么，我该不该信。这个能力，平台给不了，只有教育能给。谢谢。',
      'Thank you. The most moving thing about knowledge sharing is that it sounds like “opening the door.” But after the door opens, there may not be light inside. There may be algorithms, ads, bias, and a pile of things you think are knowledge. We do not oppose everyone having books; we oppose using a beautiful word to skip the hard questions: who teaches, who edits, who is responsible. Real sharing is not pouring knowledge over everyone; it is giving everyone the capacity to judge: what is this, and should I believe it? That capacity cannot be given by a platform; only education can. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，门打开之后可能是黑暗。可我方想问：门关着的时候，里面就亮吗？在共享之前，知识被锁在少数人的门里，门外的人连“自己不知道”都不知道。共享至少让人看见还有别的可能。对方说，判断力只有教育能给。对，可教育的第一件事，就是让人看见。你连看见都不让，判断力从哪里来？我方支持共享，不是因为它完美，是因为它让更多人第一次有机会不蒙昧。谢谢。',
      'Thank you. You say behind the open door there may be darkness. But we ask: when the door was closed, was it bright inside? Before sharing, knowledge was locked behind the doors of the few, and those outside did not even know what they did not know. Sharing at least lets people see that other possibilities exist. You say judgment can only be given by education. Yes, but the first task of education is to let people see. If you do not even let them see, where does judgment come from? We support sharing not because it is perfect, but because it gives more people their first chance not to be ignorant. Thank you.',
    ],
  }),
};
