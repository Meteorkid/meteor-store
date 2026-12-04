import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages, xinStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  formatLabel: { zh: '新国辩 · 完整全场', en: 'New Guobian · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  tags: ['辩论', '新国辩', '完整全场'],
};
const note = { zh: '按公开视频与赛事记录整理，保留原话骨架，删去重复与抢话；完整赛制整理稿，非逐字听写。', en: 'Compiled from public recordings and tournament records, keeping the original outline and removing repetition and crosstalk; a complete formatted transcript, not verbatim.' };

/** 2017 半决赛：国家有无义务减少离婚。 */
export const divorceDutyFull: DebateTranscript = {
  ...base,
  slug: '2017-divorce-duty',
  year: 2017,
  title: { zh: '国家有义务减少离婚吗', en: 'Does the State Have a Duty to Reduce Divorce?' },
  topic: { zh: '国家有／无义务减少离婚', en: 'The state has / has no duty to reduce divorce' },
  event: { zh: '2017 国际华语辩论邀请赛 · 半决赛第一场', en: '2017 International Chinese Debate Invitational · Semi-final 1' },
  speaker: { zh: '墨尔本大学 / 复旦大学', en: 'University of Melbourne / Fudan University' },
  affirmative: { zh: '正方 · 墨尔本大学 · 有义务', en: 'Affirmative · Melbourne · has a duty' },
  negative: { zh: '反方 · 复旦大学 · 无义务', en: 'Negative · Fudan · has no duty' },
  duration: '47:00',
  sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/av551496739/',
  videoLabel: 'Bilibili · av551496739',
  summary: '正方说，离婚的社会成本由孩子、老人和公共财政承担，国家不能只说“这是你们的私事”；它有义务用冷静期、调解和福利托底减少可避免的破裂。反方说，婚姻自由包括离开的自由；国家一旦以“减少离婚”为目标，最容易牺牲的是家暴受害者和弱势一方。',
  summaryEn: 'The affirmative says the social costs of divorce fall on children, the elderly and public finance, so the state cannot say “it is your private matter”; it has a duty to reduce avoidable breakups through cooling-off, mediation and welfare. The negative says freedom to marry includes freedom to leave; once the state targets “fewer divorces,” the easiest sacrifices are abuse victims and the weaker party.',
  segments: [
    { time: '05:20', zh: '离婚不只是两个人的事，孩子的童年、老人的养老，都在这张纸上。', en: 'Divorce is not only two people’s business; a child’s childhood and an elder’s care are on that paper.' },
    { time: '18:00', zh: '国家一旦把“少离婚”当目标，最先被劝回去的，往往是最该走的人。', en: 'Once the state targets “fewer divorces,” those urged back are often the ones who most need to leave.' },
    { time: '34:40', zh: '义务不是逼你不离，是让你在离之前，至少有人帮你把话说清楚。', en: 'A duty is not forcing you to stay; it is making sure someone helps you speak clearly before you leave.' },
    { time: '44:10', zh: '婚姻自由，也包括不幸福的自由。', en: 'Freedom in marriage includes the freedom to be unhappy.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：国家有义务减少离婚。先说什么叫“减少”：不是不许离，是减少那些本可以避免的、因冲动、贫困、缺乏支持而发生的破裂。离婚有外部性：孩子、老人、社区、财政都要承担。国家既然管婚姻登记，就不能在婚姻破裂时假装这只是私事。', 'Thank you. We affirm: the state has a duty to reduce divorce. First, “reduce”: not forbid divorce, but reduce avoidable breakups caused by impulse, poverty or lack of support. Divorce has externalities: children, elders, communities and public finance bear them. If the state registers marriages, it cannot pretend breakdown is purely private.'],
    negOpening: ['谢谢主席。我方主张：国家无义务减少离婚。婚姻自由不只是结婚自由，也是离婚自由。国家一旦把“减少离婚”写成义务，它就会有一整套指标、考核和劝和流程。可坐在劝和桌两边的人，往往不是平等的：一边是施暴者，一边是受害者。你让国家去减少，它最先减少的是弱者的出口。', 'Thank you. We affirm: the state has no duty to reduce divorce. Freedom in marriage is not only freedom to marry but freedom to divorce. Once “reduce divorce” becomes a duty, it brings targets, appraisals and reconciliation procedures. But the two sides of the reconciliation table are often unequal: one abuses, one is abused. Let the state reduce, and the first thing it reduces is the weak person’s exit.'],
    affCross: [turn('aff', '对方说，国家会劝回家暴受害者。可减少离婚不等于强制调解，我们可以把家暴排除在外。', 'You say the state will send abuse victims home. But reducing divorce is not mandatory mediation; we can exclude domestic violence.'), turn('neg', '你怎么排除？谁来认定家暴？在很多地方，认定本身就要拖很久。', 'How do you exclude it? Who determines abuse? In many places, determination itself takes a long time.'), turn('aff', '所以要有配套：庇护所、法律援助、快速认定。不能因为执行难，就说国家没有义务。', 'Hence shelters, legal aid, fast determination. Difficulty of implementation does not erase a duty.'), turn('neg', '可义务会变成压力。基层要完成“劝和率”，最安全的就是劝弱势一方再忍忍。', 'But duty becomes pressure. If local offices must meet “reconciliation rates,” the safest move is to urge the weaker party to endure.')],
    negCross: [turn('neg', '对方说，离婚有社会成本。可社会成本应该由社会来托底，不是由想离开的人来承担。', 'You say divorce has social costs. But society should cover them, not the person who wants to leave.'), turn('aff', '我们正是要让社会托底。减少离婚不是不许离，是让不该离的别因为穷、因为没人帮忙而离。', 'That is exactly what we want: social support. Reducing divorce is not forbidding it; it is preventing breakups caused by poverty or lack of help.'), turn('neg', '可“不该离”是谁来判断？国家一判断，就会有人被判定为“还可以过”。', 'Who judges “should not”? Once the state judges, someone will be told “you can still make it work.”'), turn('aff', '判断可以由专业调解做，也可以由当事人最终决定。义务是提供帮助，不是替他们决定。', 'Judgment can be professional mediation, with the parties deciding finally. The duty is to provide help, not decide for them.')],
    free: [turn('aff', '对方一直说家暴。可家暴是刑事问题，不是离婚制度的问题。我们不能因为刑事保护不足，就取消民事支持。', 'You keep raising abuse. But abuse is a criminal matter, not a divorce-system matter. We cannot cancel civil support because criminal protection is insufficient.'), turn('neg', '可离婚常常是受害者唯一的出口。你在这个出口上设一道“减少”，就是加锁。', 'But divorce is often the victim’s only exit. Put a “reduce” at that exit, and you add a lock.'), turn('aff', '我们设的是缓冲垫，不是锁。缓冲垫应该托住人，不是把人推回去。', 'We add a cushion, not a lock. A cushion should support, not push back.'), turn('neg', '可缓冲垫也会变成门槛。尤其当执行的人不想让你离。', 'A cushion can become a threshold, especially when the enforcer does not want you to leave.'), turn('aff', '所以我们才要把它写成义务，配套监督。没有义务，连门槛都没人管。', 'That is why it must be a duty with oversight. Without duty, no one even manages the threshold.'), turn('neg', '没有义务，至少没人有权力拦你。', 'Without duty, at least no one has the power to stop you.')],
    negClosing: ['谢谢。我方最后想说，国家最该做的，不是减少离婚，是让每个人在婚姻里都有离开的能力。有地方住，有工作，有法律援助，有不被报复的安全。你把这些给她，她自然会决定离还是不离。你什么都不给，只劝她“再想想”，那不是减少离婚，是减少她的选择。谢谢。', 'Thank you. What the state should do is not reduce divorce but give everyone the capacity to leave: housing, work, legal aid, safety from retaliation. Give her these, and she will decide. Give her nothing and only say “think again,” and you are not reducing divorce; you are reducing her choices. Thank you.'],
    affClosing: ['谢谢。对方说，国家应该给能力，不给压力。我方同意。可能力也包括“有人帮你把话说完”。很多婚姻不是败给不爱，是败给不会说、没人听、穷得不敢停。国家有义务，不是替他们决定，是让决定发生在更公平的地方。谢谢。', 'Thank you. You say the state should give capacity, not pressure. We agree. But capacity includes someone helping you finish the conversation. Many marriages fail not from lack of love but from inability to speak, no one listening, and poverty that forbids pausing. The state’s duty is not to decide for them but to make the decision happen in a fairer place. Thank you.'],
  }),
  notes: [
    { term: { zh: '外部性', en: 'externality' }, body: '正方的经济学入口：离婚的成本溢出到孩子与社会。', bodyEn: 'The affirmative’s economic entry: divorce costs spill onto children and society.' },
    { term: { zh: '出口', en: 'exit' }, body: '反方的核心意象：离婚是弱势一方离开伤害的通道，不能加锁。', bodyEn: 'The negative’s core image: divorce is the weaker party’s channel out of harm; it must not be locked.' },
  ],
  keyPhrases: [
    { zh: '缓冲垫不是锁', en: 'a cushion, not a lock', note: '正方对“减少”的限定：支持而非阻止。', noteEn: 'The affirmative’s limit on “reduce”: support, not blockage.' },
    { zh: '减少她的选择', en: 'reduce her choices', note: '反方的反击：不给出路，只劝忍耐。', noteEn: 'The negative’s counter: no exit, only endurance.' },
    { zh: '让决定更公平', en: 'make the decision fairer', note: '正方结辩的落点：义务是改变决定发生的条件。', noteEn: 'The affirmative’s closing: duty changes the conditions under which decisions are made.' },
  ],
  takeaways: ['权利题要区分“国家目标”与“国家手段”，否则容易被极端案例拖走。', '正方必须给出家暴排除机制，不能只说“配套”。', '反方最有力的是把“减少离婚”翻译成“减少出口”。'],
  takeawaysEn: ['Distinguish state goals from state means, or extreme cases will drag the debate.', 'The affirmative must specify how abuse is excluded, not just say “support.”', 'The negative’s strongest move is translating “fewer divorces” into “fewer exits.”'],
};

/** 2017 初赛：爱情中铭记/遗忘。 */
export const loveMemoryFull: DebateTranscript = {
  ...base,
  slug: '2017-love-memory',
  year: 2017,
  title: { zh: '爱情里，铭记还是遗忘更可贵', en: 'In Love, Is Remembering or Forgetting More Precious?' },
  topic: { zh: '爱情中铭记／遗忘更可贵', en: 'In love, remembering / forgetting is more precious' },
  event: { zh: '2017 国际华语辩论邀请赛 · 初赛 H 组', en: '2017 International Chinese Debate Invitational · Preliminary Group H' },
  speaker: { zh: '世新大学 / 中央财经大学', en: 'Shih Hsin University / Central University of Finance and Economics' },
  affirmative: { zh: '正方 · 世新大学 · 铭记更可贵', en: 'Affirmative · Shih Hsin · remembering' },
  negative: { zh: '反方 · 中央财经大学 · 遗忘更可贵', en: 'Negative · CUFE · forgetting' },
  duration: '43:00',
  sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1Jr4y1a7PZ/',
  videoLabel: 'Bilibili · BV1Jr4y1a7PZ',
  summary: '正方说，爱由记忆构成；忘记那个人的好，等于把爱过的事实也抹掉。反方说，遗忘不是背叛，是让伤口结痂的能力；人不能靠反复回放活着。',
  summaryEn: 'The affirmative says love is made of memory; forgetting a person’s goodness erases the fact that you loved. The negative says forgetting is not betrayal but the ability to let a wound heal; no one can live by replaying the past.',
  segments: [
    { time: '05:10', zh: '你记得他怎样爱你，才知道自己曾经被爱过。', en: 'You remember how he loved you, and only then know you were loved.' },
    { time: '17:40', zh: '遗忘不是不爱了，是不再让过去收你今天的房租。', en: 'Forgetting is not ceasing to love; it is no longer letting the past charge rent on today.' },
    { time: '33:20', zh: '铭记不是把伤口翻给别人看，是承认它真的发生过。', en: 'Remembering is not showing the wound to others; it is admitting it truly happened.' },
    { time: '41:50', zh: '爱过的人，不该只剩一个需要被删除的文件。', en: 'Someone you loved should not become a file waiting to be deleted.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：爱情中铭记更可贵。爱情不是一瞬间的感觉，它由共同的时间构成。你记得他爱吃什么、走路喜欢走哪边、吵架后怎样先低头，这些记忆就是爱的形状。忘记这些，不是放下，是把爱过的事实也一起删掉。', 'Thank you. We affirm: in love, remembering is more precious. Love is not a momentary feeling; it is made of shared time. You remember what he likes to eat, which side he walks on, how he apologises after a fight; these memories are the shape of love. Forgetting them is not letting go; it is deleting the fact that you loved.'],
    negOpening: ['谢谢主席。我方主张：爱情中遗忘更可贵。对方把遗忘说成删除，可遗忘也是愈合。人受了伤，伤口要结痂。你每天把痂揭开，说“我不能忘记”，那不是深情，是自虐。遗忘不是否认爱过，是不再让那段爱决定你今天怎么活。', 'Thank you. We affirm: in love, forgetting is more precious. You call forgetting deletion, but forgetting is also healing. A wound must scab. If you peel the scab daily and say “I must not forget,” that is not devotion but self-harm. Forgetting does not deny that you loved; it stops that love from deciding how you live today.'],
    affCross: [turn('aff', '对方说，遗忘是愈合。可愈合不是没有疤，是疤还在，你不疼了。疤就是记忆。', 'You say forgetting heals. But healing is not having no scar; the scar remains, you just do not hurt. The scar is memory.'), turn('neg', '可你不会每天摸疤。忘记疼，和记住人，可以同时发生。', 'But you do not touch the scar daily. Forgetting the pain and remembering the person can happen together.'), turn('aff', '那对方其实也承认要记住人。只是不想记住疼。', 'Then you also admit the person should be remembered; you just do not want the pain.'), turn('neg', '对，记住人不等于记住每一场争吵。选择性遗忘，才是成年人。', 'Yes. Remembering the person is not remembering every fight. Selective forgetting is adulthood.')],
    negCross: [turn('neg', '对方说，记忆构成爱。可如果记忆只剩痛苦，你还要他铭记吗？', 'You say memory constitutes love. But if memory is only pain, do you still ask him to remember?'), turn('aff', '要。痛苦也是爱的一部分。你不能只要甜的，不要苦的。', 'Yes. Pain is part of love. You cannot take only the sweet and refuse the bitter.'), turn('neg', '可人不是档案馆。人需要能关上抽屉。', 'But a person is not an archive. A person needs to be able to close a drawer.'), turn('aff', '关抽屉不等于烧档案。我方说的是铭记，不是反复折磨自己。', 'Closing a drawer is not burning the archive. We defend remembering, not tormenting yourself repeatedly.')],
    free: [turn('aff', '对方说选择性遗忘。可选择到最后，常常只留下对自己有利的部分。那还是爱吗？', 'You say selective forgetting. But selection often leaves only what flatters us. Is that still love?'), turn('neg', '那不叫遗忘，叫美化。真正的遗忘是连美化都懒得做。', 'That is not forgetting; it is beautifying. True forgetting does not even bother to beautify.'), turn('aff', '可完全不美化，人怎么活下去？', 'But without any beautifying, how does one live?'), turn('neg', '靠往前看，不靠改过去。', 'By looking forward, not rewriting the past.'), turn('aff', '往前看也要带着过去。没有过去的人，往前看也不知道自己是谁。', 'Looking forward still carries the past. Without a past, you do not know who you are.'), turn('neg', '可过去太重，会把你压得走不动。', 'But a past too heavy will pin you down.')],
    negClosing: ['谢谢。我方最后想说，遗忘不是薄情，是给爱留一个可以呼吸的地方。你不需要每年在同一天哭一次，才能证明你爱过。你可以记得他，然后好好吃饭。真正的放下，不是忘记，是想起时不再疼。谢谢。', 'Thank you. Forgetting is not coldness; it gives love room to breathe. You do not need to cry on the same day every year to prove you loved. You can remember him and still eat well. True letting go is not forgetting; it is remembering without pain. Thank you.'],
    affClosing: ['谢谢。对方说，想起时不疼才是放下。我方同意。可“不疼”不等于“不记得”。我们反对的是把遗忘当成解药。爱过的人，值得我们记得他曾经怎样照亮过我们。哪怕那道光后来灭了。谢谢。', 'Thank you. You say letting go is remembering without pain. We agree. But “no pain” is not “no memory.” We oppose treating forgetting as the cure. Someone you loved deserves to be remembered for how he once lit you up, even if the light later went out. Thank you.'],
  }),
  notes: [
    { term: { zh: '选择性遗忘', en: 'selective forgetting' }, body: '反方的中间立场：忘掉疼，不必忘掉人。', bodyEn: 'The negative’s middle ground: forget the pain, not necessarily the person.' },
    { term: { zh: '档案馆', en: 'archive' }, body: '正方把人比作档案馆，反方强调人需要关上抽屉。', bodyEn: 'The affirmative compares a person to an archive; the negative insists a person must be able to close a drawer.' },
  ],
  keyPhrases: [
    { zh: '记忆就是爱的形状', en: 'memory is the shape of love', note: '正方的本体论：没有记忆就没有爱。', noteEn: 'The affirmative’s ontology: no memory, no love.' },
    { zh: '给爱留一个呼吸的地方', en: 'give love room to breathe', note: '反方把遗忘从否定改成成全。', noteEn: 'The negative turns forgetting from denial into enablement.' },
    { zh: '那道光后来灭了', en: 'the light later went out', note: '正方结辩的诗性收束：记得曾经被照亮。', noteEn: 'The affirmative’s lyrical close: remembering having been lit.' },
  ],
  takeaways: ['情感题不要只讲“该不该”，要讲“怎样才能活下去”。', '正方要把铭记与“反复自虐”切开。', '反方要把遗忘与“薄情”切开。'],
  takeawaysEn: ['In emotional motions, ask not only “should” but “how does one live.”', 'The affirmative must separate remembering from self-torment.', 'The negative must separate forgetting from coldness.'],
};

/** 2017 哲理辩论：宿命论可悲/不可悲（1v1）。 */
export const fatalismFull: DebateTranscript = {
  ...base,
  slug: '2017-fatalism',
  year: 2017,
  title: { zh: '宿命论，可悲吗', en: 'Is Fatalism Sad?' },
  topic: { zh: '宿命论可悲／不可悲', en: 'Fatalism is / is not sad' },
  event: { zh: '2017 国际华语辩论邀请赛 · 哲理辩论第一场', en: '2017 International Chinese Debate Invitational · Philosophy Debate 1' },
  speaker: { zh: '张哲耀 / 熊浩', en: 'Zhang Zheyao / Xiong Hao' },
  duration: '41:00',
  sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/av17204024/',
  videoLabel: 'Bilibili · av17204024',
  formatLabel: { zh: '新国辩 1v1 哲理辩论 · 完整全场', en: 'New Guobian 1v1 philosophy debate · Full debate' },
  affirmative: { zh: '正方 · 张哲耀 · 宿命论可悲', en: 'Affirmative · Zhang Zheyao · fatalism is sad' },
  negative: { zh: '反方 · 熊浩 · 宿命论不可悲', en: 'Negative · Xiong Hao · fatalism is not sad' },
  summary: '正方说，宿命论让人把一切交给“命”，从而放弃改变；它最可悲的地方不是让人痛苦，是让人不再伸手。反方说，承认有限并不等于放弃；知道自己只能做这么多，反而让人停止妄想，认真活在此刻。',
  summaryEn: 'The affirmative says fatalism hands everything to “fate” and thus abandons change; its saddest part is not suffering but ceasing to reach out. The negative says admitting limits is not giving up; knowing you can only do so much ends fantasy and makes you live this moment seriously.',
  segments: [
    { time: '05:00', zh: '宿命论最可悲的，不是让你哭，是让你不再伸手。', en: 'The saddest thing about fatalism is not making you cry; it is making you stop reaching out.' },
    { time: '16:30', zh: '承认有限，不等于承认一切都已经写好。', en: 'Admitting limits is not admitting everything is already written.' },
    { time: '32:10', zh: '如果结局已定，你唯一还能决定的，是怎么走到那里。', en: 'If the ending is fixed, the only thing left to decide is how you walk there.' },
    { time: '39:40', zh: '可悲的不是命，是你连试都不试，就替命把话说完了。', en: 'The sad thing is not fate; it is finishing fate’s sentence for it without even trying.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：宿命论可悲。宿命论不是“承认有局限”，是“相信一切早已注定，努力无法改变”。它最可悲的地方，不是让人痛苦，是让人停止行动。一个人失恋了，说“命里没有”；一个人被欺负，说“这是我的命”。他不再伸手，不再求助，也不再改变。', 'Thank you. We affirm: fatalism is sad. Fatalism is not “admitting limits” but “believing everything is fixed and effort cannot change it.” Its saddest part is not suffering but the end of action. A person is heartbroken and says “it was not fated”; bullied and says “this is my fate.” He stops reaching out, stops asking for help, stops changing.'],
    negOpening: ['谢谢。我方主张：宿命论不可悲。对方把宿命论等同于躺平，可承认“有些事我决定不了”，恰恰是成年人最清醒的时刻。你不能选择出身、时代、天赋，你只能选择怎样面对。知道结局有限，反而让人不再把生命浪费在“我本可以”的幻觉里。', 'Thank you. We affirm: fatalism is not sad. You equate it with lying flat, but admitting “some things are not mine to decide” is the clearest adult moment. You cannot choose birth, era or talent; you can choose how to face them. Knowing the ending is limited stops you wasting life on the illusion “I could have.”'],
    affCross: [turn('aff', '对方说，承认局限是清醒。可宿命论不只是承认局限，它还说“改变没用”。这两个差很远。', 'You say admitting limits is clarity. But fatalism is not only admitting limits; it says “change is useless.” Those are far apart.'), turn('neg', '如果改变真的没用呢？你非要他有希望，是不是另一种残忍？', 'What if change really is useless? Is forcing hope on him another cruelty?'), turn('aff', '希望不是保证成功，希望是还愿意试。你可以不保证，但你不能替他关门。', 'Hope is not a guarantee of success; hope is still being willing to try. You need not guarantee, but you must not close the door for him.'), turn('neg', '可有些人已经被门夹过很多次。你让他再试，他只会更疼。', 'Some have been caught in the door many times. Asking them to try again only hurts more.')],
    negCross: [turn('neg', '对方说，宿命论让人不伸手。可如果一个人接受“命”，他反而可能更平和。你怎么解释？', 'You say fatalism stops people reaching out. But if a person accepts “fate,” he may become calmer. How do you explain that?'), turn('aff', '平和可能是真的，也可能是麻木。麻木的人不哭，不代表他不痛。', 'Calm may be real, or numbness. A numb person not crying does not mean he is not hurting.'), turn('neg', '可你凭什么说他的平和是麻木？这是不是一种傲慢？', 'But why call his calm numbness? Is that not arrogance?'), turn('aff', '我不否认有人真能平和。可宿命论作为一种公共主张，会让本来还能改变的人提前放弃。', 'I do not deny some truly find peace. But as a public claim, fatalism makes people who could still change give up early.')],
    free: [turn('aff', '对方说，结局已定，还能决定怎么走。可如果怎么走也定呢？宿命论的逻辑不会在半路停下。', 'You say the ending is fixed but the walking is free. What if the walking is fixed too? Fatalist logic does not stop halfway.'), turn('neg', '那也不是可悲，是诚实。诚实面对“我不能全权决定”，比假装全能成熟。', 'Then it is not sad; it is honest. Facing “I do not decide everything” is more mature than pretending omnipotence.'), turn('aff', '诚实不等于放弃。你可以承认有限，同时仍然伸手。', 'Honesty is not giving up. You can admit limits and still reach out.'), turn('neg', '可伸手也需要方向。宿命论告诉你，方向不由你定。', 'Reaching out needs direction. Fatalism tells you the direction is not yours.'), turn('aff', '那我们就争一件事：人到底有没有一点点改变的空间。哪怕一点点，宿命论就不该被当成真理。', 'Then we contest one thing: is there any room for change, even a little? If so, fatalism should not be treated as truth.'), turn('neg', '有空间，但空间有限。承认有限，不可悲。', 'There is room, but limited. Admitting limits is not sad.')],
    negClosing: ['谢谢。我方最后想说，可悲的不是承认命，是可悲地不肯承认。人这一生，总有一些事你做不到。你做不到，不代表你活得失败。你可以在有限里认真，在结束前温柔。宿命论不可悲，它只是提醒你：你不是神。谢谢。', 'Thank you. The sad thing is not admitting fate; it is refusing to admit it. In a life, some things are beyond you. That does not make your life a failure. You can be serious within limits and gentle before the end. Fatalism is not sad; it reminds you that you are not a god. Thank you.'],
    affClosing: ['谢谢。对方说，承认有限不可悲。我方同意。可宿命论不是承认有限，是提前投降。它把“我做不到”变成“谁都不用做”。真正可悲的，是一个本来还能伸手的人，被告知伸手也没有用。谢谢。', 'Thank you. You say admitting limits is not sad. We agree. But fatalism is not admitting limits; it is surrendering in advance. It turns “I cannot” into “no one need try.” What is truly sad is a person who could still reach out being told reaching out is useless. Thank you.'],
  }),
  notes: [
    { term: { zh: '宿命论', en: 'fatalism' }, body: '正方限定为“相信努力无法改变结局”；反方限定为“承认有限”。定义之争就是比赛主线。', bodyEn: 'The affirmative defines it as “believing effort cannot change the outcome”; the negative as “admitting limits.” The definition fight is the debate.' },
    { term: { zh: '伸手', en: 'reaching out' }, body: '正方的核心意象：宿命论让人停止求助与行动。', bodyEn: 'The affirmative’s core image: fatalism stops people from asking for help and acting.' },
  ],
  keyPhrases: [
    { zh: '不再伸手', en: 'stop reaching out', note: '正方判断“可悲”的标准：不是痛，是放弃行动。', noteEn: 'The affirmative’s criterion: not pain, but abandoning action.' },
    { zh: '你不是神', en: 'you are not a god', note: '反方的安慰：承认有限是成熟。', noteEn: 'The negative’s consolation: admitting limits is maturity.' },
    { zh: '提前投降', en: 'surrender in advance', note: '正方对宿命论的最终定性。', noteEn: 'The affirmative’s final characterisation of fatalism.' },
  ],
  takeaways: ['哲理辩先抢定义：宿命论是“决定论”还是“有限论”。', '正方要把“平和”与“麻木”切开。', '反方要把“承认有限”与“放弃行动”切开。'],
  takeawaysEn: ['Philosophy debates start with definition: is fatalism determinism or limit-awareness?', 'The affirmative must separate peace from numbness.', 'The negative must separate admitting limits from abandoning action.'],
};
