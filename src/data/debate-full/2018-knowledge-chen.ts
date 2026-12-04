import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第五季第 17 期：知识共享要不要支持。陈铭持支持。 */
export const knowledgeChenFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程 · 正方主视角', en: 'I Can I BB · Full segment · affirmative focus' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '陈铭 等', en: 'Chen Ming et al.' },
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
    '陈铭把“知识共享”讲成公共品：知识不是一块被切分的蛋糕，一个人学会，不会让另一个人少会；真正被垄断的不是知识，是入口。反方詹青云则提醒，知识不是数据，去掉上下文、训练与判断，共享出去的可能是噪声、偏见与操控。这场比赛的核心不是“要不要免费”，而是“谁来保证共享之后，人真的变得更会思考”。',
  summaryEn:
    'Chen Ming frames knowledge sharing as a public good: knowledge is not a cake that shrinks when shared; one person learning does not make another know less. What is monopolised is not knowledge but access. Zhan Qingyun warns that knowledge is not data: strip away context, training and judgment, and what is shared may be noise, bias and manipulation. The core question is not “free or paid,” but “who ensures that after sharing, people actually think better.”',
  sourceNote: {
    zh: '按《奇葩说》第五季第 17 期公开视频与节目记录整理。陈铭“知识不是蛋糕”“入口被垄断”等段落保留原话骨架；詹青云的“知识不是数据”“上下文与判断”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 5, Episode 17. Chen Ming’s “knowledge is not a cake” and “the entrance is monopolised” keep their original outline; Zhan Qingyun’s “knowledge is not data” and “context and judgment” are reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '陈铭', '2018', '知识', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方支持知识共享。先说一个常识：知识不是蛋糕。一块蛋糕分给你，我就少一块；一首诗你读了，我还能读。知识可以被无限复制，复制得越多，它的价值不会减少，反而会增加。真正被垄断的从来不是知识本身，是入口：学费、户口、图书馆、数据库、名师。共享技术做的，是把入口打开。一个山里的孩子，和城里的孩子，第一次能看到同样的教材，这不是乌托邦，这是把本来就应该属于人的东西还给人。',
      'Thank you. We support knowledge sharing. Start with a commonplace: knowledge is not a cake. If I give you a slice, I have less; if you read a poem, I can still read it. Knowledge can be copied infinitely, and the more it is copied, the more valuable it becomes. What has been monopolised is never knowledge itself, but the entrance: tuition, household registration, libraries, databases, famous teachers. Sharing technology opens the entrance. A child in the mountains and a child in the city can see the same textbook for the first time. This is not utopia; it is returning what should have belonged to persons in the first place.',
    ],
    negOpening: [
      '谢谢。我方不支持知识共享。对方把知识说成一首诗，可诗不需要考试，知识需要。你给一个没有基础的人一篇量子力学论文，他得到的是知识，还是一堆看不懂的字？知识不是数据，知识是理解。理解需要上下文、训练、反馈和判断。你把入口打开，里面可能不是花园，是洪水。更现实的是，谁掌握共享平台？如果平台是公司，它给你看什么，你就以为什么是知识。这不是共享，这是更高效的垄断。',
      'Thank you. We do not support knowledge sharing. You describe knowledge as a poem, but a poem does not require an exam; knowledge does. Give someone without foundations a quantum mechanics paper: does he receive knowledge, or a pile of incomprehensible words? Knowledge is not data; knowledge is understanding. Understanding needs context, training, feedback and judgment. You open the entrance, and what is inside may not be a garden but a flood. More realistically, who owns the sharing platform? If it is a company, what it shows you becomes what you think knowledge is. That is not sharing; it is a more efficient monopoly.',
    ],
    affCross: [
      turn('aff', '对方说没有基础的人看不懂论文。可共享不是只给论文，它也给基础课、给字典、给翻译。你不能因为有人看不懂最高级的东西，就否定他能看懂第一级。', 'You say someone without foundations cannot understand a paper. But sharing does not only give papers; it gives introductory courses, dictionaries, translations. You cannot deny that he can understand the first level because he cannot understand the highest.'),
      turn('neg', '可平台会推荐什么？它会推荐最容易让人停留的内容，不是最让人成长的内容。你打开的是入口，算法给你的是滑梯。', 'But what will the platform recommend? It recommends what keeps people longest, not what helps them grow. You open an entrance, and the algorithm gives you a slide.'),
      turn('aff', '所以共享必须配公共治理：非营利平台、课程认证、教师参与、算法透明。对方描述的是“坏共享”，不是“共享”。', 'So sharing must be paired with public governance: non-profit platforms, course accreditation, teacher participation, algorithmic transparency. You describe “bad sharing,” not “sharing.”'),
      turn('neg', '可你无法保证每个国家都这样治理。技术一旦开放，最先用它的人不一定是教育家，可能是广告商、政客、诈骗犯。', 'But you cannot guarantee every country governs it that way. Once the technology is open, the first users may not be educators but advertisers, politicians and fraudsters.'),
    ],
    negCross: [
      turn('neg', '对方说知识共享能缩小不平等。可现实是，有钱人本来就有更好的老师、更好的设备、更好的网络。共享平台来了，他们用得更好，穷人还是落后。差距不会缩小，只会换一种方式拉开。', 'You say sharing reduces inequality. But the rich already have better teachers, devices and networks. When a sharing platform arrives, they use it better; the poor still lag. The gap does not close; it opens in another way.'),
      turn('aff', '可至少底线被抬高了。以前山里的孩子连课本都没有，现在他能看到最好的课程。差距可能还在，但绝对剥夺减少了。对方不能因为不能完全平等，就否定底线改善。', 'But at least the floor is raised. Before, a child in the mountains had no textbook; now he can see the best courses. The gap may remain, but absolute deprivation is reduced. You cannot deny the improvement of the floor because complete equality is impossible.'),
      turn('neg', '可“看到”不等于“学会”。他看了最好的课，但没有老师答疑、没有同伴讨论、没有时间复习。你给了他一个屏幕，然后告诉他：你已经共享了。这是不是一种新的“何不食肉糜”？', 'But “seeing” is not “learning.” He watches the best course, but has no teacher to answer questions, no peers to discuss with, no time to review. You give him a screen and tell him: you have shared. Is that not a new “let them eat cake”?'),
      turn('aff', '所以共享不是只给屏幕，它还要给师资、给社区、给时间。对方把“共享”缩小成“看视频”，然后说它没用。真正的共享，是一整套公共教育。', 'So sharing is not just a screen; it also gives teachers, community and time. You reduce “sharing” to “watching video,” then say it is useless. Real sharing is a whole public education system.'),
    ],
    free: [
      turn('aff', '对方最担心的是平台垄断。可知识共享可以是开源的、公共的、非营利的。Linux、维基百科、公开课，都是例子。你不能因为有一种坏版本，就否定所有版本。', 'Your deepest worry is platform monopoly. But knowledge sharing can be open-source, public and non-profit. Linux, Wikipedia and open courses are examples. You cannot reject every version because one version is bad.'),
      turn('neg', '维基百科也会被编辑战、假信息、流量操控。开源也会被大公司拿去包装成自己的产品。你说的公共治理，需要很强的制度能力，不是一句“共享”就能实现。', 'Wikipedia suffers edit wars, disinformation and traffic manipulation. Open source is packaged by big companies into their own products. Your public governance requires strong institutional capacity; it is not achieved by saying “sharing.”'),
      turn('aff', '对，所以我们要建制度。可制度的前提，是承认知识应该被共享。如果一开始就说“不该共享”，我们连建制度的动力都没有。', 'Yes, so we build institutions. But the premise of institutions is the recognition that knowledge should be shared. If we say from the start “it should not be shared,” we have no incentive to build them.'),
      turn('neg', '可“应该共享”太抽象。共享谁的知识？谁来决定什么算知识？谁承担错误的后果？这些问题不回答，共享就是一个漂亮的口号。', 'But “should be shared” is too abstract. Whose knowledge? Who decides what counts as knowledge? Who bears the consequences of error? Without answering these, sharing is a beautiful slogan.'),
      turn('aff', '这些问题都可以在公共讨论里回答。可对方的态度是：因为答案不完美，所以不要问。那我方也可以说，因为教育不完美，所以不要办学校。', 'These questions can be answered in public deliberation. But your attitude is: because the answers are imperfect, do not ask. Then we could say: because education is imperfect, do not build schools.'),
      turn('neg', '不。教育有明确的老师、课程、考试和责任。共享平台没有。你把一个没有责任主体的东西，说成公共品，这才是我方反对的。', 'No. Education has clear teachers, curricula, exams and responsibility. A sharing platform does not. You call something with no responsible subject a public good; that is what we oppose.'),
      turn('aff', '那我们就给它责任主体：公共机构、教师共同体、独立审核。对方不能因为现在没有，就说永远不可能有。', 'Then give it a responsible subject: public institutions, a community of teachers, independent review. You cannot say it will never exist because it does not exist now.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，知识共享最诱人的地方，是它听起来像“把好东西分给大家”。可知识不是苹果，分给别人的时候，也会把误解、偏见和操控一起分出去。一个孩子看到一段视频，说“原来地球是平的”，他得到的是知识还是病毒？我们当然要打开入口，但入口后面必须有老师、有课程、有判断、有责任。对方说，这些都可以建。可建这些，比“共享”难得多。我们不能用一个漂亮的口号，跳过那些难的事。谢谢。',
      'Thank you. The most seductive thing about knowledge sharing is that it sounds like “sharing something good.” But knowledge is not an apple; when you share it, you also share misunderstanding, bias and manipulation. A child watches a video and says, “So the earth is flat.” Has he received knowledge or a virus? Of course we should open the entrance, but behind the entrance there must be teachers, curricula, judgment and responsibility. You say all of that can be built. But building it is much harder than “sharing.” We cannot use a beautiful slogan to skip the hard part. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，共享会把误解一起分出去。可我想问：不共享，误解就少了吗？在共享之前，知识被锁在少数人的门里，门外的人连“自己不知道”都不知道。共享至少让人看见还有别的可能。对方说，建老师、建课程、建责任，比共享难。对，很难。可人类做过的难事不止一件。我们建过公立学校，建过图书馆，建过互联网。知识共享不是跳过这些难事，它是逼我们去做这些难事。谢谢。',
      'Thank you. You say sharing spreads misunderstanding. But I ask: without sharing, is there less misunderstanding? Before sharing, knowledge was locked behind the doors of the few, and those outside did not even know what they did not know. Sharing at least lets people see that other possibilities exist. You say building teachers, curricula and responsibility is harder than sharing. Yes, it is hard. But humanity has done hard things before. We built public schools, libraries and the internet. Knowledge sharing does not skip those hard things; it forces us to do them. Thank you.',
    ],
  }),
};
