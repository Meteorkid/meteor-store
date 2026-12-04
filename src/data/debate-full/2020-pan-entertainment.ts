import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/** 2020 新国辩复赛第四场：泛娱乐化是不是当下的弊病。北京大学 vs 中国人民大学。 */
export const panEntertainmentFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '石楠 等', en: 'Shi Nan et al.' },
  duration: '47:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 北京大学 · 泛娱乐化是当下的弊病',
    en: 'Affirmative · Peking University · the spread of entertainment is a contemporary malady',
  },
  negative: {
    zh: '反方 · 中国人民大学 · 泛娱乐化不是当下的弊病',
    en: 'Negative · Renmin University of China · the spread of entertainment is not a contemporary malady',
  },
  summary:
    '正方把“泛娱乐化”定义为娱乐逻辑越过边界，成为公共讨论、历史记忆与私人生活的默认格式：灾难被剪成段子，知识被包装成综艺，严肃议题要靠热搜才能被看见。反方不否认娱乐有坏作品，但主张“泛娱乐化”是一个被滥用的道德恐慌标签：娱乐是人类的基本需要，真正的问题在算法、资本与监管，不在娱乐本身。比赛在后半段集中于：当一切都能被娱乐，我们失去的究竟是严肃性，还是精英对趣味的垄断？',
  summaryEn:
    'The affirmative defines the “spread of entertainment” as entertainment logic crossing its borders and becoming the default format for public argument, historical memory and private life: disasters cut into memes, knowledge packaged as variety shows, serious issues visible only when they trend. The negative does not deny that bad entertainment exists, but argues that “pan-entertainment” is an overused moral-panic label: play is a basic human need, and the real problems lie in algorithms, capital and regulation, not in entertainment itself. The second half turns on one question: when everything can be entertained, do we lose seriousness, or merely the elite’s monopoly on taste?',
  sourceNote: {
    zh: '按 2020 新国辩复赛第四场公开视频与赛事记录整理。正方的“娱乐逻辑越界”“灾难段子化”“严肃议题热搜化”与反方的“道德恐慌”“娱乐是基本需要”“问题在算法与资本”均按现场交锋复原；石楠结辩保留原话骨架。删去口头重复与抢话，不补造数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording and tournament record of the fourth quarter-final of the 2020 New Guobian. The affirmative’s “entertainment logic crosses borders,” “disasters become memes” and “serious issues become trending topics,” and the negative’s “moral panic,” “play is a basic need” and “the problem is algorithms and capital,” are reconstructed from the live exchanges; Shi Nan’s closing keeps its original outline. Verbal repetition and crosstalk are removed, and no data is invented. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  tags: ['辩论', '新国辩', '石楠', '2020', '媒介', '完整全场'],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张：泛娱乐化是当下的弊病。先定义：泛娱乐化不是“娱乐节目变多了”，而是娱乐的逻辑越过了它原本的边界，成为公共生活、历史记忆和私人情绪的默认格式。新闻要像综艺才有流量，灾难要配段子才有人看，知识要包装成游戏才卖得动，连悲伤都要被剪成十五秒的短视频。娱乐本身不是坏东西；坏的是它变成唯一能被看见的语言。当一切都被娱乐化，我们不是在选择娱乐，而是失去了不娱乐的权利。',
      'Thank you, Chair. We affirm: the spread of entertainment is a contemporary malady. Definition: it is not simply “there are more entertainment programmes.” It is entertainment logic crossing its original borders and becoming the default format for public life, historical memory and private feeling. News must look like variety TV to get traffic; disasters need jokes to be watched; knowledge must be packaged as a game to sell; even grief is cut into fifteen-second clips. Entertainment itself is not evil; the evil is that it becomes the only visible language. When everything is entertained, we are not choosing entertainment; we have lost the right not to be entertained.',
    ],
    negOpening: [
      '谢谢主席。我方主张：泛娱乐化不是当下的弊病。对方描述了很多糟糕的内容，可那叫“坏娱乐”，不叫“泛娱乐化”。娱乐是人类的基本需要。孩子通过游戏学习，成年人通过笑话消化压力，社区通过节庆形成连接。把娱乐说成弊病，历史上每一次都出现过：小说流行时有人说伤风败俗，电视普及时有人说一代人完了，现在是短视频。真正的问题不是娱乐变多，而是算法把注意力卖给广告、资本把内容压成流量、监管没有跟上。对方把结构问题归罪于娱乐，是在找一个最容易骂的替罪羊。',
      'Thank you, Chair. We affirm: the spread of entertainment is not a contemporary malady. You describe a lot of bad content, but that is “bad entertainment,” not “the spread of entertainment.” Play is a basic human need. Children learn through play, adults digest stress through jokes, communities form through festivals. Calling entertainment a malady has happened in every generation: novels were said to corrupt morals, television was said to ruin a generation, now it is short video. The real problem is not that there is more entertainment, but that algorithms sell attention to advertisers, capital compresses content into traffic, and regulation has not caught up. You blame entertainment for a structural problem because it is the easiest scapegoat to attack.',
    ],
    affCross: [
      turn('aff', '对方说娱乐是基本需要。可基本需要也有边界。吃饭是基本需要，暴食是不是弊病？娱乐是基本需要，泛娱乐化是不是越界？', 'You say play is a basic need. But basic needs have boundaries. Eating is a basic need; is binge eating a malady? Play is a basic need; is the spread of entertainment a boundary violation?'),
      turn('neg', '暴食伤害身体，有明确的医学标准。泛娱乐化伤害了什么？对方至今没有给出一个可检验的损害，只说“严肃的东西变少了”。', 'Binge eating harms the body and has clear medical criteria. What does the spread of entertainment harm? You have not given a testable harm; you only say “there is less seriousness.”'),
      turn('aff', '损害是：公共议题的注意力被娱乐吸走。一个社会只有把灾难变成段子才能被看见，说明它的公共语言已经失效。这不是“严肃变少”，是“不娱乐就无法被听见”。', 'The harm is that public attention is absorbed by entertainment. If a society can see a disaster only when it becomes a meme, its public language has failed. This is not “less seriousness”; it is “you cannot be heard unless you entertain.”'),
      turn('neg', '可如果段子让更多原本不关心的人看见了灾难，这算失效还是算扩音？对方把“入口”当成“替代”。', 'But if a meme makes more people who would not otherwise care see the disaster, is that failure or amplification? You mistake an entrance for a replacement.'),
    ],
    negCross: [
      turn('neg', '对方说娱乐逻辑越界。请问，谁来决定边界？是精英的品味，还是公共讨论？如果一批人觉得京剧严肃、短视频低俗，另一批人觉得京剧沉闷、短视频亲切，谁对？', 'You say entertainment logic crosses borders. Who decides the border? Elite taste or public deliberation? If one group finds opera serious and short video vulgar, and another finds opera dull and short video intimate, who is right?'),
      turn('aff', '边界不由品味决定，由功能决定。新闻的功能是提供可核验的事实，教育的功能是让人学会判断，司法的功能是给出理由。娱乐逻辑进入这些领域，会把“可核验”“可判断”“可追问”换成“好看”“好哭”“好转发”。这就是越界。', 'The border is not set by taste but by function. Journalism provides verifiable facts; education builds judgment; courts give reasons. When entertainment logic enters these domains, it replaces “verifiable,” “judgeable” and “contestable” with “watchable,” “tear-jerking” and “shareable.” That is the crossing.'),
      turn('neg', '可新闻早就有软新闻，教育早就有游戏化，司法也有公开审理的传播。功能没有消失，只是换了包装。对方说的“越界”，很多时候是“我不喜欢这种包装”。', 'Journalism has long had soft news, education has long used games, courts have long communicated public hearings. The function has not disappeared; the packaging changed. What you call “crossing” is often “I dislike this packaging.”'),
      turn('aff', '包装会改变内容。当新闻的 KPI 是停留时长，标题会越来越刺激，复杂因果会被压成情绪；当教育的 KPI 是完课率，难点会被删掉，留下让人舒服的部分。包装不是中立的外壳。', 'Packaging changes content. When journalism’s KPI is time spent, headlines become more inflammatory and complex causality is compressed into emotion. When education’s KPI is completion rate, hard parts are removed and the comfortable parts remain. Packaging is not a neutral shell.'),
      turn('neg', '那我们应该改 KPI、改算法、改资本结构，而不是把“娱乐”整体判为弊病。对方开的药方，是禁止娱乐，还是修复制度？', 'Then we should change the KPIs, the algorithms, the capital structure — not condemn “entertainment” as a whole. Is your prescription to ban entertainment or repair the institutions?'),
    ],
    free: [
      turn('aff', '我们不是禁止娱乐。我们说的是“泛娱乐化”这个趋势是弊病。对方一直把“娱乐”和“泛娱乐化”混在一起，就像把“喝酒”和“酗酒”混在一起。', 'We are not banning entertainment. We say the trend of “pan-entertainment” is a malady. You keep conflating “entertainment” with “pan-entertainment,” like conflating “drinking” with “alcoholism.”'),
      turn('neg', '可“泛”是程度词。多少算泛？对方没有给出阈值。没有阈值的诊断，最后只能靠感觉。', 'But “pan” is a matter of degree. How much counts as pan? You give no threshold. A diagnosis without a threshold comes down to feeling.'),
      turn('aff', '阈值可以看替代性：当娱乐成为公共议题的唯一入口，当不娱乐的表达无法获得注意力，就是泛。不是娱乐节目占多少比例，而是其他语言还有没有生存空间。', 'The threshold is substitutability: when entertainment becomes the only entrance to public issues, when non-entertaining expression cannot get attention, that is pan. It is not the share of entertainment programming, but whether other languages still have room to live.'),
      turn('neg', '可历史上，公共议题一直需要故事、图像和情绪。林肯的演讲好看，丘吉尔的广播有感染力。对方是不是把“理性”想得太干净了？', 'But public issues have always needed story, image and emotion. Lincoln’s speeches were gripping; Churchill’s broadcasts were moving. Are you imagining reason as too clean?'),
      turn('aff', '故事可以是载体，但不能代替论证。林肯的演讲有修辞，也有可被检验的主张；泛娱乐化的问题是，修辞吞掉了主张，情绪吞掉了事实。', 'Story can be a vehicle, but it cannot replace argument. Lincoln’s speeches had rhetoric and testable claims; the problem with pan-entertainment is that rhetoric swallows the claim and emotion swallows the fact.'),
      turn('neg', '可普通观众本来就不读长篇论证。你要求每个人都像辩论评委一样消费公共信息，这本身是不是精英主义？', 'But ordinary audiences do not read long arguments. Is it not elitism to demand that everyone consume public information like a debate judge?'),
      turn('aff', '不是要求每个人读论文，是要求公共信息保留可追问的入口。一个三十秒的视频可以让人看见问题，但必须链接到完整事实、不同立场和可核验来源。没有入口的深刻，是精英的自娱；没有事实的入口，是娱乐的骗局。', 'We do not demand that everyone read papers; we demand that public information keep a contestable entrance. A thirty-second video can make people see a problem, but it must link to full facts, competing positions and verifiable sources. Depth without an entrance is elite self-indulgence; an entrance without facts is an entertainment fraud.'),
      turn('neg', '所以问题在“没有链接”，不在“娱乐”。对方终于承认，要修的是信息结构，不是娱乐本身。', 'So the problem is “no link,” not “entertainment.” You finally admit that what needs repair is the information structure, not entertainment itself.'),
      turn('aff', '信息结构为什么会变成这样？因为娱乐化的回报最高。算法奖励停留，资本奖励转发，公共语言被挤到边缘。这不是某一个坏人的选择，是一整套激励。泛娱乐化就是这套激励的名字。', 'Why has the information structure become this way? Because entertainment yields the highest return. Algorithms reward time spent, capital rewards sharing, and public language is pushed to the margin. This is not one bad actor’s choice; it is an incentive system. Pan-entertainment is the name of that system.'),
    ],
    negClosing: [
      '谢谢。我方最后想讲一个场景。一个年轻人下班回家，累得不想说话，打开一个搞笑视频，笑了十分钟。对方要告诉他：你正在参与泛娱乐化，你是弊病的一部分。我方觉得，这句话很傲慢。娱乐不是逃避，它是人恢复力气的方式。真正该被追问的，是为什么他下班后累得只想笑，为什么他的城市没有可以散步的地方，为什么他的工作把时间切碎。对方把一个结构问题，变成了对普通人消遣的审判。我们当然要反对坏内容、反对算法操控、反对资本垄断。可我们不能把“人需要笑”本身当成病。谢谢。',
      'Thank you. Let me close with a scene. A young person comes home from work, too tired to talk, opens a funny video and laughs for ten minutes. You want to tell him: you are participating in pan-entertainment; you are part of the malady. I find that arrogant. Entertainment is not escape; it is how a person recovers strength. The real questions are why he is so tired after work, why his city has no place to walk, why his job fragments his time. You turn a structural problem into a trial of ordinary people’s leisure. Of course we should oppose bad content, algorithmic manipulation and capital monopoly. But we must not treat “people need to laugh” as a disease. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说我们在审判普通人。可我们从来没有怪那个下班后想笑的人。我们怪的是：当他笑的十分钟结束，他想看一点关于这个世界的认真讨论，却发现所有的入口都已经被剪成了下一个十分钟。泛娱乐化不是“人需要笑”，是“除了笑，别的都不再被看见”。对方说问题在算法、资本、监管。我们同意。可这三者之所以能合力，就是因为娱乐逻辑成了最通用的语言。我们不是要拿走那个年轻人的十分钟，我们是要在他笑完之后，还给他一个可以认真起来的世界。谢谢。',
      'Thank you. You say we are putting ordinary people on trial. We never blamed the person who wants to laugh after work. We blame this: when his ten minutes of laughter end, and he wants to look at something serious about the world, he finds every entrance has been cut into the next ten minutes. Pan-entertainment is not “people need to laugh”; it is “apart from laughing, nothing else is allowed to be seen.” You say the problem is algorithms, capital and regulation. We agree. But those three can combine only because entertainment logic has become the most universal language. We are not taking away the young person’s ten minutes; we want to give him back a world in which, after laughing, he can still be serious. Thank you.',
    ],
  }),
};
