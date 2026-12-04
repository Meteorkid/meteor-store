import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第四季：父母提出要去养老院，要不要支持。马薇薇持不支持。 */
export const nursingHomeFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '马薇薇 等', en: 'Ma Weiwei et al.' },
  duration: '54:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 支持父母去养老院',
    en: 'Affirmative · support the parents’ choice',
  },
  negative: {
    zh: '反方 · 不支持',
    en: 'Negative · do not support it',
  },
  summary:
    '正方把“支持”理解为尊重父母的主体性：他们不是孩子，有权选择自己的晚年；养老院有专业照护、同龄社交，未必比空巢的家更孤独。反方马薇薇则拆穿“懂事”：父母说要去，可能只是怕拖累你；真正的孝顺不是把选择推给他们，而是让他们知道，自己仍然被需要。这场争论的核心不是养老院好不好，而是“支持”两个字，究竟是尊重，还是体面的推开。',
  summaryEn:
    'The affirmative reads “support” as respecting the parents’ agency: they are not children and have the right to choose their late life; a nursing home offers professional care and peer company and may be less lonely than an empty nest. Ma Weiwei unmasks “being considerate”: parents may say they want to go only because they fear burdening you; real filial piety is not handing them the choice but letting them know they are still needed. The core is not whether nursing homes are good, but whether “support” means respect or a dignified push away.',
  sourceNote: {
    zh: '按《奇葩说》第四季公开视频与节目记录整理。马薇薇“父母懂事”“孝顺是顺”等段落保留原话骨架；正方的“主体性”“专业照护”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 4. Ma Weiwei’s “parents are being considerate” and “filial piety is following” keep their original outline; the affirmative’s “agency” and “professional care” are reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '马薇薇', '2017', '养老', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方支持父母去养老院。先纠正一个预设：父母不是我们的孩子，他们是有行为能力的大人。他们说想去养老院，我们第一反应不应该是“你是在试探我”，而是“你为什么想去”。也许他们想要同龄人，想要专业照护，想要不用看子女脸色。我们支持，不是把他们推出去，是承认他们有权利安排自己的晚年。',
      'Thank you. We support the parents’ choice to go to a nursing home. Correct one presumption: parents are not our children; they are adults with agency. When they say they want to go, our first reaction should not be “you are testing me,” but “why do you want to go?” Perhaps they want peers, professional care, or not having to read their children’s moods. Our support is not pushing them out; it is recognising their right to arrange their late life.',
    ],
    negOpening: [
      '谢谢。我方不支持。对方说父母是大人，可大人也会说反话。你妈说“我去养老院，不麻烦你们”，她可能是在说“我很怕成为你们的麻烦”。你爸说“那里有人下棋”，他可能是在说“你们都不在家”。我们不是反对养老院，我们反对把“支持”当成一个轻松的答案。父母越懂事，我们越不能只听字面。',
      'Thank you. We do not support it. You say parents are adults, but adults also say the opposite of what they mean. When your mother says, “I will go to a nursing home, I will not trouble you,” she may be saying, “I am afraid of becoming your burden.” When your father says, “There are people to play chess there,” he may be saying, “none of you are at home.” We do not oppose nursing homes; we oppose treating “support” as an easy answer. The more considerate the parents, the less we can listen only to the words.',
    ],
    affCross: [
      turn('aff', '对方说父母会说反话。可如果我们永远假设他们口是心非，我们是不是也在剥夺他们表达真实意愿的权利？', 'You say parents say the opposite. But if we always assume they are insincere, are we not also depriving them of the right to express their real wishes?'),
      turn('neg', '不是永远假设，是要认真分辨。一个真正想去的父母，会跟你讨论费用、日程、看房；一个只是怕拖累你的父母，会说“随便，都行”。你要听的是后者。', 'Not always assume, but carefully distinguish. A parent who really wants to go will discuss costs, schedules and visiting; a parent who only fears burdening you will say, “whatever, either is fine.” Listen to the latter.'),
      turn('aff', '可分辨之后，如果她真的想去呢？她可能喜欢那里的同龄人，喜欢有人做饭、有人量血压。你为什么不允许？', 'But after distinguishing, what if she really wants to go? She may like the peers, the meals, the blood-pressure checks. Why not allow it?'),
      turn('neg', '我没有不允许。我说的是“不支持”这个态度。她可以去，但我要让她知道，我不是松了一口气，我是舍不得。这个态度，决定她在那里是“被送走”还是“自己选择”。', 'I do not forbid it. I oppose the attitude of “support.” She can go, but I want her to know that I am not relieved; I am reluctant. That attitude determines whether she is “sent away” or “choosing.”'),
    ],
    negCross: [
      turn('neg', '对方说养老院有专业照护。可专业照护能替代什么？能替代你陪她吃饭吗？能替代孙子叫她一声奶奶吗？', 'You say nursing homes have professional care. What can professional care replace? Can it replace you eating with her? Can it replace a grandchild calling her grandma?'),
      turn('aff', '不能替代，但可以补充。你在家上班，她一个人从早坐到晚，这就叫陪吗？养老院至少有人跟她说话。', 'It cannot replace, but it can supplement. You work from home and she sits alone from morning to night; is that company? At least in a nursing home someone talks to her.'),
      turn('neg', '那你可以请护工、装摄像头、每天视频。你把“陪伴”外包给养老院，然后说这是专业分工。可有些东西不能外包。', 'Then hire a caregiver, install a camera, video-call daily. You outsource “company” to a nursing home and call it professional division of labour. Some things cannot be outsourced.'),
      turn('aff', '可现实是，很多子女做不到。他们要上班、要带孩子、在外地。你要求他们亲自陪，最后可能是老人一个人在家，连饭都吃不上。养老院至少是一个选择。', 'But in reality many children cannot do it. They work, raise children, live elsewhere. If you demand they personally accompany, the old person may end up alone at home, unable even to eat. A nursing home is at least an option.'),
      turn('neg', '所以问题不是养老院，是我们要不要承认：我们给不了陪伴。承认之后，再选养老院，和用“支持”来掩盖内疚，是两回事。', 'So the issue is not the nursing home; it is whether we admit: we cannot give company. Admitting that and then choosing a nursing home is different from using “support” to hide guilt.'),
    ],
    free: [
      turn('aff', '对方一直说“孝顺是顺”。可顺不是听话，顺是尊重。父母想去，你偏不让，这叫顺吗？', 'You keep saying “filial piety is following.” But following is not obedience; it is respect. If they want to go and you refuse, is that following?'),
      turn('neg', '顺是顺着他们的心，不是顺着他们的话。他们说“去吧”，心可能是“别让我去”。你顺着话，是省事；顺着心，是难事。', 'Following is following their heart, not their words. They say “let me go,” but their heart may say “do not let me go.” Following the words is easy; following the heart is hard.'),
      turn('aff', '可你不是他们，你怎么知道他们的心？你凭什么替他们决定？这叫家长式 paternalism。', 'But you are not them. How do you know their heart? By what right do you decide for them? That is paternalism.'),
      turn('neg', '因为他们在替你考虑。当一个人为了不拖累你，而放弃自己的意愿，你就有责任替她想一层。这不是 paternalism，这是关系。', 'Because they are considering you. When a person gives up her own wish in order not to burden you, you have a responsibility to think one layer further for her. That is not paternalism; that is relationship.'),
      turn('aff', '那如果她真的想去，而你还是不支持，她会不会觉得，自己连选择晚年生活的权利都没有？', 'Then if she really wants to go and you still do not support it, will she not feel she has no right even to choose her late life?'),
      turn('neg', '她会觉得，她的孩子舍不得她。这两句话可以同时成立：你可以去，但我舍不得。爱不是只有“支持”一种表达。', 'She will feel that her child is reluctant to let her go. Both can be true: you can go, but I am reluctant. Love is not expressed only as “support.”'),
      turn('aff', '可“舍不得”如果变成阻拦，就是另一种自私。你舍不得，所以让她留在空房子里，这叫爱吗？', 'But if “reluctance” becomes obstruction, it is another selfishness. You are reluctant, so you keep her in an empty house; is that love?'),
      turn('neg', '所以我说的是态度，不是阻拦。她可以去，但我要让她知道，她不是被“安排”去的，她是我们舍不得、但仍然尊重的人。', 'So I am talking about attitude, not obstruction. She can go, but I want her to know she is not “arranged” there; she is someone we are reluctant to let go but still respect.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，父母这一代人，太会“懂事”了。他们生病不说，缺钱不说，想你也说“不用回来”。他们说要去养老院，可能只是不想让你为难。我们这一代人，太会“支持”了。支持父母去养老院，支持父母再婚，支持父母有自己的生活。支持很文明，但有时候，支持是一种体面的推开。我方不支持，不是要把父母绑在家里，是想告诉他们：你不是麻烦，你是我妈，你是我爸。你可以去任何地方，但你不是被我们送走的。谢谢。',
      'Thank you. Our parents’ generation is too good at “being considerate.” They do not mention illness, do not mention money, and when they miss you they say, “do not come back.” When they say they want to go to a nursing home, they may simply not want to put you in a difficult position. Our generation is too good at “supporting.” We support parents going to a nursing home, remarrying, having their own life. Support is civilised, but sometimes support is a dignified push away. We do not support it, not to tie parents to the home, but to tell them: you are not a burden; you are my mother, you are my father. You can go anywhere, but you are not being sent away by us. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，父母太懂事，所以我们不能只听字面。我方同意要听。可听完之后呢？如果我们永远替他们判断“你其实不想去”，那我们就是在说：你的意愿不算数，你的懂事是假的，只有我的解读是真的。这不是爱，这是另一种傲慢。我方支持，不是支持“把父母送走”，是支持他们有权利说：我想去。哪怕这个选择让你难过，你也要承认，那是他们的人生。谢谢。',
      'Thank you. You say parents are too considerate, so we cannot listen only to the words. We agree we must listen. But after listening? If we always judge for them, “you do not really want to go,” we are saying: your wishes do not count, your consideration is fake, only my interpretation is real. That is not love; it is another arrogance. We support, not “sending parents away,” but their right to say: I want to go. Even if that choice saddens you, you must admit it is their life. Thank you.',
    ],
  }),
};
