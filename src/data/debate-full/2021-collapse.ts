import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第七季：成年人的崩溃，要不要藏。傅首尔持“要藏”。 */
export const collapseFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '傅首尔 等', en: 'Fu Shouer et al.' },
  duration: '53:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 要藏',
    en: 'Affirmative · hide it',
  },
  negative: {
    zh: '反方 · 不必藏',
    en: 'Negative · do not hide it',
  },
  summary:
    '傅首尔把“藏”讲成成年人最后的体面：崩溃不是表演，观众也未必真的接得住；藏不住是事故，藏得住是故事。反方则说，藏不是坚强，是孤立；人需要被看见，崩溃被接住一次，才知道自己不是一个人。争论的核心不是“要不要哭”，而是“成年人的脆弱，能不能有安全的出口”。',
  summaryEn:
    'Fu Shouer frames “hiding” as the last dignity of adulthood: a breakdown is not a performance, and the audience may not be able to hold it; a breakdown you cannot hide is an accident, one you can hide is a story. The negative says hiding is not strength but isolation; people need to be seen, and only when a breakdown is caught once do we know we are not alone. The core is not “should adults cry,” but “can adult vulnerability have a safe exit.”',
  sourceNote: {
    zh: '按《奇葩说》第七季公开视频与节目记录整理。傅首尔“藏不住的崩溃是事故，藏得住的是故事”等段落保留原话与主要包袱；反方“崩溃需要被接住”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 7. Fu Shouer’s “a breakdown you cannot hide is an accident; one you can hide is a story” keeps its original lines and main jokes; the negative’s “a breakdown needs to be caught” is reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '傅首尔', '2021', '情绪', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方主张：成年人的崩溃，要藏。先说清楚，藏不是不承认自己崩溃，是选择在什么地方、对什么人崩溃。你可以在家哭，可以在朋友面前哭，但你不必在会议室哭、在客户面前哭、在孩子面前哭。为什么？因为崩溃是有观众的。观众接不住，你的崩溃就变成别人的负担；观众接得住，你的崩溃才变成一次安慰。成年人的体面，不是永远不哭，是知道哪里可以哭。',
      'Thank you. We affirm: adults should hide their breakdowns. To be clear, hiding is not denying the breakdown; it is choosing where and before whom to break down. You can cry at home, before friends, but you need not cry in the meeting room, before a client, or before your child. Why? Because a breakdown has an audience. If the audience cannot hold it, your breakdown becomes their burden; if they can, it becomes consolation. Adult dignity is not never crying; it is knowing where you may cry.',
    ],
    negOpening: [
      '谢谢。我方主张：不必藏。对方说，崩溃有观众，所以要选观众。可问题是，崩溃常常不挑时间。它不会等你回到家、等朋友有空、等孩子睡着。它可能在地铁里、在工位上、在深夜的便利店门口。你让一个已经撑不住的人“藏”，等于在他最需要被接住的时候，告诉他：你不配被看见。',
      'Thank you. We affirm: you need not hide it. You say a breakdown has an audience, so choose the audience. But a breakdown often does not choose its time. It will not wait until you are home, until a friend is free, until the child is asleep. It may come on the subway, at your desk, at a convenience store at midnight. Telling someone who is already at the end to “hide” is telling him, at the moment he most needs to be caught: you do not deserve to be seen.',
    ],
    affCross: [
      turn('aff', '对方说崩溃不挑时间。可正因为它不挑时间，我们才要练习“藏”的能力。你不能在地铁里崩溃，然后要求全车厢的人接住你。', 'You say a breakdown does not choose its time. Precisely because it does not, we need to practise the capacity to hide. You cannot break down on the subway and demand that the whole carriage catch you.'),
      turn('neg', '我没有要求全车厢接住我。我只要求，不要把“藏”当成唯一正确的成年人姿态。一个人在地铁里哭了，旁边的人递一张纸巾，这就够了。', 'I do not demand the whole carriage catch me. I only ask that “hiding” not be treated as the only correct adult posture. If a person cries on the subway and someone hands him a tissue, that is enough.'),
      turn('aff', '可现实是，递纸巾的人少，拍照的人多。你把崩溃交出去，不一定换来安慰，可能换来围观。', 'But in reality, few hand tissues; many take photos. When you hand over your breakdown, you may not get consolation; you may get a crowd.'),
      turn('neg', '所以我们要改变的是围观，不是让崩溃的人躲起来。你不能因为世界不温柔，就要求受伤的人学会隐身。', 'So what we need to change is the crowd, not make the broken person hide. You cannot demand that the injured learn invisibility because the world is not gentle.'),
    ],
    negCross: [
      turn('neg', '对方说，藏是体面。可“体面”是谁的体面？是你的体面，还是公司的体面？你在会议室崩溃，公司觉得你不专业；你藏住了，公司觉得你很职业。这个体面，是让谁舒服？', 'You say hiding is dignity. Whose dignity? Yours, or the company’s? If you break down in the meeting room, the company thinks you are unprofessional; if you hide it, the company thinks you are professional. Whose comfort is this dignity for?'),
      turn('aff', '两者都有。你也不想让同事手足无措。体面不是给公司看的，是给关系留余地。你崩溃完，还要跟他们合作。', 'Both. You also do not want colleagues to be at a loss. Dignity is not for the company; it leaves room for the relationship. After the breakdown, you still have to work with them.'),
      turn('neg', '可“留余地”变成了“不许崩溃”。一个人长期不许崩溃，最后不是没有崩溃，是崩溃得更狠。', 'But “leaving room” becomes “not allowed to break down.” A person who is long forbidden to break down does not stop breaking down; he breaks down harder.'),
      turn('aff', '所以我方不反对崩溃，我方反对“当众崩溃”。你可以找心理咨询、找朋友、找家人。藏不是压抑，是分流。', 'So we do not oppose breakdown; we oppose “breaking down in public.” You can seek therapy, friends, family. Hiding is not suppression; it is channelling.'),
      turn('neg', '可很多人没有心理咨询、没有朋友、没有家人。他们只有工位和地铁。你让他们藏，等于让他们没有出口。', 'But many have no therapy, no friends, no family. They have only a desk and a subway. Telling them to hide is telling them there is no exit.'),
    ],
    free: [
      turn('aff', '对方说，藏会让崩溃更狠。可我方说的是“有选择地藏”，不是“永远不哭”。你在安全的地方哭完，第二天才能继续。', 'You say hiding makes the breakdown worse. But we say “selective hiding,” not “never cry.” After crying in a safe place, you can continue the next day.'),
      turn('neg', '可“安全的地方”对很多人来说不存在。出租屋隔音不好，家里有孩子，朋友也在加班。你所谓的安全，是一种特权。', 'But a “safe place” does not exist for many. The rental is not soundproof, the child is home, friends are also working overtime. Your so-called safety is a privilege.'),
      turn('aff', '对，所以我们要建安全的地方：心理咨询、员工援助、可信任的同事。可建之前，人还是要先活过今天。藏，是活过今天的一种办法。', 'Yes, so we build safe places: counselling, employee assistance, trusted colleagues. But before they are built, a person still has to survive today. Hiding is one way to survive today.'),
      turn('neg', '可“活过今天”不等于“活得好”。一个人天天藏，最后会忘记自己真正需要什么。', 'But “surviving today” is not “living well.” A person who hides every day eventually forgets what he really needs.'),
      turn('aff', '那我们要提醒他，不是撕开他的体面。你可以在他藏的时候，给他留一盏灯：你随时可以跟我说。这比逼他当众崩溃更有用。', 'Then we remind him, not tear off his dignity. While he hides, leave a light on: you can talk to me anytime. That is more useful than forcing him to break down in public.'),
      turn('neg', '可“留一盏灯”太慢了。他今晚就要崩溃，你告诉他“随时”，他等不到随时。', 'But “leaving a light on” is too slow. He is breaking down tonight; you tell him “anytime,” and he cannot wait for anytime.'),
      turn('aff', '所以我方说“藏”，不是“断联”。你可以发一条消息：我撑不住了。藏的是场合，不是关系。', 'So we say “hide,” not “disconnect.” You can send one message: I cannot hold on. What is hidden is the occasion, not the relationship.'),
      turn('neg', '可很多人连发消息的力气都没有。他们需要的是有人先看见，而不是他们先开口。', 'But many do not have the strength even to send a message. They need someone to see first, not to speak first.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，成年人已经太会藏了。我们藏起疲惫，藏起眼泪，藏起“我不行了”。我们以为这是体面，其实这是孤独。一个人长期不被看见，他会真的以为自己不需要被看见。我方不是鼓励你在客户面前崩溃，我方是想说：崩溃不是耻辱，被接住也不是奢望。如果你今天撑不住了，你可以不藏。哪怕只有一个人看见，你也可能因此活下来。谢谢。',
      'Thank you. Adults are already too good at hiding. We hide exhaustion, tears, “I cannot go on.” We think this is dignity; it is loneliness. A person who is long unseen begins to believe he does not need to be seen. We are not encouraging you to break down before a client; we are saying: a breakdown is not shame, and being caught is not a luxury. If you cannot hold on today, you may not hide. Even if only one person sees, it may keep you alive. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，成年人太会藏了，所以要不藏。可我方看到的是另一面：成年人也太容易被要求“真实”。你要真实地崩溃，真实地表达，真实地做自己。可真实是有代价的。你在会议上真实一次，可能丢掉一个项目；你在孩子面前真实一次，可能让他记一辈子。我方不是让你永远藏，是让你有权选择何时、对谁、以什么方式崩溃。藏，不是否认痛苦，是保护自己，也保护你爱的人。谢谢。',
      'Thank you. You say adults are too good at hiding, so they should not hide. But we see another side: adults are also too easily demanded to be “authentic.” Break down authentically, express authentically, be yourself authentically. But authenticity has a price. Be authentic once in a meeting and you may lose a project; be authentic once before your child and he may remember it for life. We do not tell you to hide forever; we give you the right to choose when, before whom, and how to break down. Hiding is not denying pain; it protects you and the people you love. Thank you.',
    ],
  }),
};
