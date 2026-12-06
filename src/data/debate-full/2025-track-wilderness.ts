import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { stage, turn } from './helpers';

/**
 * 2025 bilibili 新国辩·第十二届国际华语辩论邀请赛决赛：
 * 武汉大学（正：人生应有轨道）vs 马来亚大学（反：人生应是旷野）。
 * 按全场视频 BV1okwreGEH4（95:06）转写、逐段校对。
 */
export const trackWildernessFull: Partial<DebateTranscript> = {
  title: {
    zh: '人生应有轨道 / 人生应是旷野',
    en: 'Should Life Follow a Track or Be a Wilderness?',
  },
  topic: {
    zh: '人生应有轨道／人生应是旷野',
    en: 'Life should follow a track / life should be a wilderness',
  },
  event: {
    zh: '2025 bilibili 新国辩 · 第十二届国际华语辩论邀请赛决赛',
    en: '2025 bilibili New Guobian · 12th International Chinese Debate Invitational Final',
  },
  date: '2025-01-19',
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: {
    zh: '申秉男 / 王悦 / 张依然 / 闫宇辰 / 黄子恩 / 邱俊伟 / 蔡捷暘 / 陈俊榤',
    en: 'Shen Bingnan / Wang Yue / Zhang Yiran / Yan Yuchen / Huang Zi’en / Qiu Junwei / Cai Jieyang / Chen Junjie',
  },
  team: { zh: '武汉大学 vs 马来亚大学', en: 'Wuhan University vs University of Malaya' },
  duration: '95:06',
  excerpt: false,
  affirmative: {
    zh: '正方 · 武汉大学 · 人生应有轨道',
    en: 'Affirmative · Wuhan University · life should have a track',
  },
  negative: {
    zh: '反方 · 马来亚大学 · 人生应是旷野',
    en: 'Negative · University of Malaya · life should be a wilderness',
  },
  summary:
    '正方把轨道定义为方向明确、可被修正的通路：它让努力有度量、让问题被看见；失业与 AI 冲击是结构问题，不能被“旷野心态”说成个人不努力。反方把旷野定义为对目标更开放的人生观：人会变、环境会变，轨道执着于既定终点，失败便被判无意义；真正的安全感来自内心强大与持续探索。双方围绕“轨道能否换”“旷野是否等于没有目标”“结构问题该谁解决”正面交锋。武汉大学 8:7 获胜。',
  summaryEn:
    'The affirmative defines a track as a clear, revisable path: it measures effort and makes problems visible. Unemployment and AI disruption are structural, not personal failures of “wilderness mindset.” The negative defines wilderness as a more open attitude to goals: people and circumstances change; a track fixates on a predetermined endpoint, so failure seems meaningless. Real security comes from inner strength and exploration. They clash over whether tracks can change, whether wilderness means no goals, and who solves structural problems. Wuhan University won 8:7.',
  sourceNote: {
    zh: '据 2025 bilibili 新国辩·第十二届国际华语辩论邀请赛决赛全场视频（BV1okwreGEH4，95:06；辩论本体约 07:12–1:02:03）转写整理。赛制含正一、反一陈词，双方四辩交叉质询，二辩申论与三辩质询，质询小结、自由辩论，反四与正四结辩。已删去开场、评委介绍、投票与赛后点评，保留正反双方全部发言轮次；对 ASR 识别错误、口头重复与抢话作了校正压缩。属于完整赛制整理稿，不是出版级逐字稿。赛果：武汉大学 8:7 马来亚大学，陈俊榤获总决赛暨全程最佳辩手。',
    en: 'Compiled from the 2025 bilibili New Guobian final video (BV1okwreGEH4, 95:06; debate 07:12–1:02:03). Format: first-speaker constructives, fourth-speaker cross-examinations, second-speaker constructives with third-speaker questioning, summary cross-examinations, free debate, fourth-speaker closings. Opening, judge introductions, voting and post-match commentary removed; all speech rounds kept, ASR errors, repetition and crosstalk corrected. A formatted transcript, not verbatim. Result: Wuhan University 8:7 University of Malaya; Chen Junjie was finals and tournament best speaker.',
  },
  tags: ['新国辩', '武汉大学', '马来亚大学', '2025', '人生', '完整全场'],
  stages: [
    stage(
      'opening-aff',
      'opening',
      '正方立论',
      'Affirmative opening',
      '正方一辩陈词 · 申秉男',
      'Affirmative first speaker · Shen Bingnan',
      '04:00',
      [
        turn(
          'aff',
          `谢谢主席，大家好。“旷野”和“轨道”作为两种文学意象，频繁出现在各大网络平台的标题页。很多对现实感到不满的人，仿佛在旷野文学中找到了精神初恋。

轨道源于人类对目的地的渴望：方向明确的通路，就是轨道。旷野则相反：身在其间，我们并不在意具体的方向和去往目的地的通路。人生应有轨道和人生应是旷野，作为两种人生态度，何者才是人生的第一性价值，何者统一着人生的稳态？我方认为，秉持人生应有轨道，而不是旷野，才能让我们实现人生的意义、走向幸福。

第一，认为人生应有轨道，为我们带来有意义的生命；而认为人生应是旷野，则会陷入自由的迷思。当我们站在旷野上，无论走向东西南北哪个方向，于我而言都是向前；而当我站在轨道上时，方向和前后都变得具象而明确。人类所有的意识活动总具有一种指向性，总涉及某个对象：喜爱总涉及某个事物，欲望总是对某个事物的渴望，这就是人类的意向性。也就是说，人在有前进方向的路上，才能感到欲望的燃烧和经历的沉淀。

站在旷野上的人，并不追求特定方向，而是试图享受单纯的自由和选择的叠加。但我方必须提醒大家：意义恰恰是从自由中把自己限缩为某种有规定性的东西。这件事在现实中很好理解。“世界这么大，我想去看看”的主人公顾少强不再流浪，他坦诚漂泊不等同于幸福，稳定也不总是意味着无聊，关键是怎么去理解自己的生活。虽然如何生活的思考必然伴随着无法事事随意的拘束，但这恰是意义的重量。KY 生活意义研究对 40,004 份有效反馈的调查显示，80.17% 的受访者认为生活的意义重要，甚至 41.45% 的人表示，没有意义的人生不值得过。那么，为了意义，让我们找到自己的轨道吧。

第二，意识到人生应有轨道，会追求问题的不断修正和进化；而人生应是旷野的论调，会将自我放逐到时代的洪流。教育部报告显示，在 24% 的深造率之外，有高达 51% 的高校应届毕业生没有办法顺利找到工作，甚至出现了 25 个硕士争抢清洁工岗位的状况。澎湃新闻报道，疫情期间有 41% 的人被裁员或降薪。当清晰可见的发展路径变得方向模糊，我们真的会喜闻乐见吗？突然下岗的工人，需要为自己的重获自由而欢欣鼓舞吗？寒窗苦读的小镇做题家找不到工作，要怪自己路走窄了、没有追求旷野吗？

当个体因为无法找到存在意义的轨道而发出呼救，人生应是旷野的论调悄然隐藏了结构性问题的破坏力，试图用想象的符号安抚大家，却创造了对轨道的怀疑甚至厌弃。人生因有轨道需要被强调，才能鼓舞人们解决轨道出问题带来的痛感，而非放任时代的一粒灰压在个体的头上，还要用旷野的想象加剧焦虑。综上，我方坚定认为：人生应有轨道。`,
          `Thank you, Chair. Hello, everyone. “Wilderness” and “track” are two literary images that keep appearing in headlines across online platforms. Many people dissatisfied with reality seem to have found their first love in wilderness literature.

A track comes from humanity’s desire for a destination: a path with a clear direction is a track. Wilderness is the opposite: once inside it, we do not care about a specific direction or a path to a destination. Between “life should have a track” and “life should be a wilderness” as two attitudes to life, which is the primary value, which gives life its steady state? We hold that only by affirming a track, not a wilderness, can we realise meaning and move toward happiness.

First, a track gives us a meaningful life; wilderness traps us in the myth of freedom. Standing in a wilderness, whichever way we go — east, west, north or south — is forward. Standing on a track, direction and front and back become concrete and clear. All human consciousness is directed at something: love is always love of something, desire always desire for something. This is intentionality. Only on a road with a forward direction can we feel desire burn and experience settle.

A person in the wilderness pursues no particular direction; he tries to enjoy pure freedom and the accumulation of choices. But meaning, we must remind you, comes precisely from limiting one’s freedom into something determinate. This is easy to understand in life. Gu Shaoqiang, the protagonist of “The world is so big, I want to see it,” stopped wandering. He admitted that drifting is not the same as happiness, and stability is not always boring; the key is how you understand your life. Thinking about how to live inevitably brings the constraint of not being able to do everything at will, but that is the weight of meaning. A KnowYourself survey of 40,004 responses found that 80.17% of respondents think meaning in life matters, and 41.45% say a life without meaning is not worth living. So, for meaning, let us find our track.

Second, affirming a track pursues the constant correction and evolution of problems; the wilderness argument exiles the self into the flood of the times. Ministry of Education data show that beyond a 24% rate of further study, as many as 51% of university graduates cannot find work smoothly; there have even been 25 master’s graduates competing for a cleaner’s post. The Paper reported that during the pandemic 41% of people were laid off or had their pay cut. When a clear path of development becomes blurred, are we really supposed to celebrate? Must a worker suddenly laid off rejoice at regaining freedom? When a hard-working small-town student cannot find a job, is it his fault for walking too narrow a road, for not pursuing the wilderness?

When individuals cry out because they cannot find a track that gives existence meaning, the wilderness argument quietly hides the destructive power of structural problems. It tries to soothe people with an imagined symbol, but produces suspicion and even disgust toward tracks. The value of having a track must be emphasised so that people are encouraged to fix the pain caused when tracks break, rather than letting a grain of dust from the era press on the individual while the wilderness imagination intensifies anxiety. For these reasons, we firmly affirm: life should have a track.`,
        ),
      ],
    ),
    stage(
      'opening-neg',
      'opening',
      '反方立论',
      'Negative opening',
      '反方一辩陈词 · 黄子恩',
      'Negative first speaker · Huang Zi’en',
      '04:15',
      [
        turn(
          'neg',
          `谢谢。在旷野上，是不是一定没有人生的意义？想象一下在旷野上冒险的人：有的人希望可以追到日落，有的人希望可以看看这美好的大自然。在旷野上的意义是：我不给自己的人生设限，我相信我有无限可能。

今天的辩题讨论人生应有轨道还是旷野，是要给大家具体的人生选择，比如要不要考研、要不要放弃考研直接创业、要不要安分守己当个公务员、要不要延迟结婚的计划。我方认为，每个人条件各异，泛化地给具体人生建议既不可行，也不负责任。因此，辩题不是要问人生中某个分岔路口的选择，而是两种人生观的比较：面对人生规划、人际交往，甚至应对人生挑战的态度，应该采取轨道观还是旷野观。

轨道有固定的路线、时速、班次、站点，你不能随时换乘、随地下车、随便更改路线。用轨道的特性来理解人生态度，即轨道人生观，是掌控型的人生观：认为必须先预先规划好人生路线和站点，且对目标更为执着。与之相反，旷野人生观是自由型的人生观：认为生命独特多变，且有无限可能，因此对既定目标并不执着。要衡量哪种人生观更应该被提倡，就要看哪一种人生观才是对当今时代更好的生存之道。

第一，面对客观世界的急剧变化，旷野人生观更能帮我们找到出路。或许你也听过，唯一永远不改变的，是不停地改变。这个瞬息万变的时代充满了不确定性。国际专业服务规划公司 Accenture 的报告显示，技术、人才、经济、地缘政治、气候和消费者与社会的变化率，在过去四年就上升了 183%。人工智能的快速发展，使许多工作，如记者、数据分析师等，都面临被取代的风险，影响无数人的职业规划。这也正是为什么咨询公司麦肯锡预计，到 2030 年全球会有多达 8 亿个工作岗位被 AI 取代。

此外，气候变迁淹没岛屿、引发林火，摧毁无数家园；人口老龄化不但影响了退休计划，还让很多人惴惴不安：我的养老金还有保障吗？大环境的巨变、越发频发的黑天鹅事件，如果 5 年前的疫情，又让多少人的升学、家庭和人生规划受到了天翻地覆的影响呢？我们曾以为，用轨道的方式能完美规划人生、做好准备，然而计划却赶不上这个时代的变化。

这是最坏的时代，也是最好的时代。如果不局限于眼前的轨道，谁敢说危机里不是处处是转机呢？如果疫情前推广远程办公和网络辩论工作，更灵活，更多辩手能打比赛，这不也挺好的吗？是旷野人生观打开我们的认知边界，让人生规划顺应局势变化，发掘更多可能性，在这个时代下活出精彩人生。

第二，面对主观世界的思维转变，旷野人生观能帮我们顺应心境成长。相信小时候大家都回答过这个问题：你的志愿是什么？小时候的我竟然想成为警察。经历了人事物，会改变我对这个世界看待的方式，以及对自己的认知。儿时的信誓旦旦成为了过去式，而一路的风景宜人，让我有了全新的进行时。如果一直执着于既定轨道，我们很容易活成自己不舒服的样子；唯有相信人生是旷野，我们才能和自己自洽。

桑德斯上校原本打算经营油站度过一生，不料招待油站客人的炸鸡大获好评，他大胆开创肯德基，成为炸鸡大王。经营爵士乐咖啡馆的村上春树，从来没有想过要当小说家，但一场棒球赛之后，他提起了笔，热闹了文坛。倘若两人当初都遵循既定轨道，对方能保证他们无憾吗？看见旷野、理解旷野、征服旷野，哪怕人生阴晴流转、风云幻变，我们在旷野的尽头，总能感叹一句：人生值得，此生无憾。谢谢。`,
          `Thank you. Does a life in the wilderness necessarily lack meaning? Imagine people adventuring in a wilderness: one hopes to chase the sunset, another hopes to see beautiful nature. The meaning of wilderness is: I do not set limits on my life; I believe I have infinite possibilities.

Today’s motion, whether life should have a track or be a wilderness, seems to ask for concrete life choices: should I take the postgraduate exam, quit it and start a business, settle down as a civil servant, delay marriage? We hold that everyone’s conditions differ; giving general advice on concrete life choices is neither feasible nor responsible. So the motion is not about one fork in the road, but a comparison of two attitudes to life: in planning, relationships, even in facing challenges, should we adopt the track view or the wilderness view?

A track has fixed routes, speeds, schedules and stations; you cannot transfer at will, get off anywhere, or change the route freely. Using these features to understand life, the track view is a controlling view: one must plan the route and stations in advance and be more committed to the goal. The wilderness view is a free view: life is unique, changeable and full of possibilities, so one is not attached to a fixed goal. To judge which should be promoted, we ask which is the better way to survive in this era.

First, facing rapid changes in the objective world, the wilderness view helps us find a way out. You may have heard that the only thing that never changes is change itself. This fast-changing era is full of uncertainty. An Accenture report shows that the rate of change in technology, talent, economy, geopolitics, climate, and consumer and social patterns rose 183% in the past four years. AI is replacing many jobs — journalists, data analysts — affecting countless career plans. McKinsey expects up to 800 million jobs worldwide to be replaced by AI by 2030.

Climate change drowns islands, starts wildfires, destroys homes; an ageing population unsettles retirement plans: will my pension still be secure? Mega-changes and ever more frequent black swans — how many people’s education, family and life plans were overturned by the pandemic five years ago? We thought the track method could perfectly plan life and prepare us, but plans cannot keep up with the times.

This is the worst of times and the best of times. If we do not confine ourselves to the track before us, who can say crises are not full of turning points? If remote work and online debate had been promoted before the pandemic, work would be more flexible and more debaters could compete — would that not be good? The wilderness view opens our cognitive boundaries, lets life plans follow the situation, and finds more possibilities to live a wonderful life.

Second, facing changes in the subjective world, the wilderness view helps us grow with our inner state. As children, we all answered: what do you want to be? I wanted to be a police officer. Experience changes how we see the world and ourselves. Childhood vows become the past tense, while the scenery along the way gives us a new present continuous. If we cling to a fixed track, we easily live into a shape that makes us uncomfortable; only by believing life is a wilderness can we be at peace with ourselves.

Colonel Sanders planned to run a petrol station for life, but the fried chicken he served customers was so praised that he boldly founded KFC and became the fried chicken king. Haruki Murakami ran a jazz café and never planned to be a novelist, but after a baseball game he picked up his pen and enlivened literature. If both had followed their original tracks, could you guarantee they would have no regrets? See the wilderness, understand it, conquer it; even as life shifts from sun to rain, at the end of the wilderness we can always say: life was worth it, no regrets. Thank you.`,
        ),
      ],
    ),
    stage(
      'cross-aff',
      'cross',
      '第一回合质询',
      'Round-one cross',
      '第一回合交锋 · 反四陈俊榤质询正一 / 正四闫宇辰质询反一',
      'Round one · Chen Junjie questions Shen Bingnan / Yan Yuchen questions Huang Zi’en',
      '11:45',
      [
        turn(
          'neg',
          '先谈定义。你知道“人生应该有轨道，或是应该是旷野”的出处是哪里吗？',
          'First, definition. Do you know where “life should have a track, or should be a wilderness” comes from?',
        ),
        turn(
          'aff',
          '知道，出自《普罗米修斯》。但这个出处后来已经出现流变。在网络上、在现实生活中，大家用它更多是表达人生充满不确定性和可能性。',
          'Yes, from Prometheus. But the phrase has shifted since. Online and in real life, people use it more to say that life is full of uncertainty and possibility.',
        ),
        turn(
          'neg',
          '《普罗米修斯》里原话是什么？重要内涵是什么？',
          'What is the original line in Prometheus? What is its important meaning?',
        ),
        turn(
          'aff',
          '原话是“人生是旷野，而不是轨道”。但那是电影的内涵，我们这个时代有自己的内涵。你要不要看它在网络上走红、大家普遍使用它时，到底是什么场景？',
          'The line is “life is a wilderness, not a track.” But that is the film’s meaning; our era has its own. Will you look at the scenes in which it went viral and is commonly used?',
        ),
        turn(
          'neg',
          '这部电影的起源谈这道题，说的是人生充满不确定性和可能性，所以支持旷野这一方，是勇敢追寻自己心中的梦想。为什么旷野在你看来就是毫无追求、毫无意义？',
          'The film’s premise is that life is full of uncertainty and possibility; supporting wilderness means bravely pursuing your dream. Why does wilderness mean, to you, no pursuit and no meaning?',
        ),
        turn(
          'aff',
          '我没有说轨道没有梦想，也没有说旷野毫无追求。双方都可以有心中所要的追求，只是要比较：你方比较执着于既定的那一个目标；而我有了目标以后，允许它调整。这是我们双方人生观上的区别。',
          'I did not say a track has no dream, nor that wilderness has no pursuit. Both sides can have pursuits; the comparison is this: you are more attached to one fixed goal, while I allow my goal to adjust. That is the difference between our attitudes to life.',
        ),
        turn(
          'neg',
          '第二件事，你说看旷野文学，是看当代人怎么运用“旷野”这个词，对吧？',
          'Second, you say we should look at how contemporary people use the word “wilderness,” correct?',
        ),
        turn(
          'aff',
          '对。但旷野文学是把人生当成旷野的一切面貌吗？你至少要先论证它是大多数人的想象。被批判的旷野文学，我们怎么批判它？我们批评的是“把旷野文学滥用成另一种轨道”，这是你把旷野文学误当成“把人生当旷野”的第一个问题。',
          'Yes. But is wilderness literature the whole face of treating life as a wilderness? You must first show it is most people’s imagination. How do we criticise the wilderness literature under attack? We criticise its abuse into another kind of track. That is your first mistake: mistaking wilderness literature for treating life as a wilderness.',
        ),
        turn(
          'neg',
          '第三，你说人生要有轨道，无非是要追求人生的意义，更能够让问题被修正，对吧？',
          'Third, you say life needs a track because it pursues meaning and lets problems be corrected, correct?',
        ),
        turn(
          'aff',
          '对，这是第二个论点。第一个论点是在轨道上走，更能获得和找到人生的意义；第二个论点是，当社会出现问题，认为人生是轨道，才能意识到有轨道的问题去解决。这是两个不同层面。',
          'Yes, that is the second argument. The first is that walking on a track lets one find meaning; the second is that when society has problems, only seeing life as a track lets us recognise the track’s problems and fix them. Two different levels.',
        ),
        turn(
          'neg',
          '我走在一条轨道上，为什么这条轨道的问题会被解决？',
          'I walk on a track. Why would that track’s problems be solved?',
        ),
        turn(
          'aff',
          '不是“我走到这条轨道上”，而是视角不同。在你的视角下，既然人生是旷野，轨道出问题无所谓，我又不需要走轨道；在我的视角下，轨道坏了，我要修它。',
          'Not “I walk onto the track,” but a difference of perspective. On your view, since life is a wilderness, a broken track does not matter; I need not use it. On mine, when a track breaks, I repair it.',
        ),
        turn(
          'neg',
          '你承认轨道有问题，但你没有论证它怎么被修正。我的态度是：既然轨道有问题，这种轨道的人生观我们就要抛弃，我们要选择旷野的人生观，允许改变、允许弹性和灵活。谢谢。',
          'You admit tracks have problems, but you have not argued how they are corrected. My attitude is: since tracks have problems, we should abandon the track view and choose the wilderness view, which allows change, flexibility and elasticity. Thank you.',
        ),
        turn(
          'host',
          '感谢双方。第一回合的交锋告一段落。接下来请正方四辩质询反方一辩。',
          'Thank you both. That ends the first round of clashes. Next, the affirmative fourth speaker will question the negative first speaker.',
        ),
        turn(
          'aff',
          '同学你好。第一个问题：你方立论说，轨道和旷野的区别是“既定的轨道”和“我想做的事情”，对吧？',
          'Hello. First question: in your constructive you said the difference between track and wilderness is “a fixed track” versus “what I want to do,” correct?',
        ),
        turn(
          'neg',
          '轨道是有限制的；旷野是尽量不给自己的人生设限。',
          'A track is limited; wilderness is trying not to set limits on your life.',
        ),
        turn(
          'aff',
          '但我听你立论的定义，是有目标、有方向、有执着，就叫轨道。那我自己选的轨道，算不算轨道？',
          'But your definition says having a goal, a direction and attachment makes a track. If I choose a track myself, is it a track?',
        ),
        turn(
          'neg',
          '你自己选的轨道也是轨道。',
          'A track you choose yourself is still a track.',
        ),
        turn(
          'aff',
          '好，所以“既定的”和“我想要的”不是双方定义的核心分歧，这是第一个共识。第二，顾少强说“世界这么大，我想去看看”，后来他回到了教师的轨道上。你方要再劝他回旷野吗？',
          'Good. So “fixed” versus “what I want” is not the core disagreement; that is our first consensus. Second, Gu Shaoqiang said “the world is so big, I want to see it,” then returned to teaching. Would you urge him back into the wilderness?',
        ),
        turn(
          'neg',
          '他回到教师岗位，不一定是轨道。轨道跟旷野不是人生中的一些具体路径，它讲的是你看待这个事情的方式。',
          'Returning to teaching is not necessarily a track. Track and wilderness are not concrete paths in life; they are ways of seeing things.',
        ),
        turn(
          'aff',
          '如果他回来之后觉得，教书育人是我这辈子的目标，更稳定的工作对我来讲更有意义。你的评价是什么？',
          'If, after returning, he feels teaching is his life’s goal and a steadier job is more meaningful to him, what is your judgment?',
        ),
        turn(
          'neg',
          '当老师给了他人生当中最大的意义，这为什么是轨道呢？他如果不给自己的人生设限，教书也可以是他这辈子的意义。',
          'Teaching gives him the greatest meaning in life; why is that a track? If he does not set limits on himself, teaching can be his life’s meaning.',
        ),
        turn(
          'aff',
          '所以你的评价是“这并不是他的轨道，只能当老师”。第三，人工智能的时代来了，我要不要学人工智能？你方倡导的行为差别是什么？',
          'So your judgment is “this is not his track; he can only be a teacher.” Third, in the age of AI, should I study AI? What behavioural difference does your side advocate?',
        ),
        turn(
          'neg',
          '我方没有要告诉任何人做任何具体选择。我不会鼓励大家裸辞，也不会鼓励大家留在岗位。我在改变的，是大家看这个世界的方式。',
          'We do not tell anyone to make any concrete choice. I do not encourage people to quit, nor to stay in their jobs. What I change is how people see the world.',
        ),
        turn(
          'aff',
          '所以我方的倡导是跟上时代浪潮，找到你的心之所向；如果你自己找不到，寻找确定性是这个社会的问题，社会应该给你确定性。这是双方立场的最后一个分歧。',
          'So our advocacy is to follow the tide of the times and find what your heart wants. If you cannot find it yourself, finding certainty is society’s problem; society should give you certainty. That is the last disagreement between us.',
        ),
        turn(
          'neg',
          '这个时代的浪潮，我们已经跟不上了。谢谢。',
          'The tide of this era is already beyond us. Thank you.',
        ),
      ],
    ),
    stage(
      'cross-neg',
      'cross',
      '第二回合交锋',
      'Round-two clashes',
      '第二回合 · 正二王悦申论与反三蔡捷暘质询 / 反二邱俊伟申论与正三张依然质询',
      'Round two · Wang Yue’s constructive and Cai Jieyang’s questions / Qiu Junwei’s constructive and Zhang Yiran’s questions',
      '14:35',
      [
        turn(
          'aff',
          '谢谢主席。你方今天其实完全在立论里承认了我方定义：轨道是有目标并建设可追求的通路。可后面我方四辩质询你时，我问“我选择了一条路，那叫轨道吗”，你却说必须认为永远不能改变、必须固步自封才叫轨道。但轨道本身就是一个向前延伸的概念，而不是原地打转的循环重复，那不是游乐园里的转转杯吗？\n\n所以本质上，如果你觉得现在的轨道不好，也要看你改变的时候思路是什么。比如你认为山村的女童不应该一辈子待在山村里嫁人，不应该走这一条轨道；这时候你要做的是转轨，因为你要加入一条新的轨道，一条明确告诉你“去保障山村女童受教育权益”的、已经写好的轨道，才能让你更好地改变目标、争取权益。\n\n所以本质上，你方形容的现在当公务员当得不开心的人，我方认为是你没有想好自己的目标是什么，不知道为什么要做这件事。当公务员也有很多人很开心，因为他们想要为人民服务。这时候目标和可追求的通路连成一条线，轨道让你更好地达到目标。\n\n第二，你在给旷野加很多污名化的负面词汇，然后不断把轨道也加污名化，再不断把旷野唯美化。可我方想告诉你：你眼中那个所谓别人的旷野，已经是他深耕已久的轨道了。比如你以为我不去工作来打辩论，很像一个旷野吧？新国辩创立之初有非常明确的目标：我想让辩论竞技专业化，然后不断朝这个方向前进。如果你方用旷野的心态，怎么辩都行，一开始做专业辩论难，我就做演讲；做演讲难，我就做奇葩说。这样变来变去，才是达不到目标，才是完成不了人生的意义。所以你方建议的只是人生应该翻修轨道、学会变道，没有论证它应该是旷野。\n\n我方认为，旷野和轨道的本质区别是：你站在旷野之中，我方可以承认，不管你往哪个方向走，对你来说都是向前一步；可是当你站在轨道上，向前向后才变得具象，你的所有努力才有了度量，你的成果才能被评价。所以今天我方向你举证：什么也不干、只站在旷野上的人，像那个裸辞之后说“世界那么大，我想去看看”的人一样，最后他后悔了，感受到意义的虚无。他尝试了每一条道路之后，发现那不过是别人人生的轨道；在不断路过别人轨道的时候，失去了自己心中的轨道，才造成你方所说的意义缺失。\n\n最后，你只告诉我时代背景：大家有很多不确定性，面对很多黑天鹅。这就像告诉我，旷野上刮过一阵风，把所有人那种安全、确定性、稳稳的幸福吹倒了之后，你要倡导大家接受人生就应该是躺在地上、住不进房子里的。可是我方想问一句：凭什么？这不就是在对旷野的唯美化之中，让集体顺坡下驴、推卸责任？如果人生应该是旷野，你告诉所有失业的人“太好了，你的人生终于是旷野了，你可以去追求你想要的了”，就不会有人去解决失业的问题。确定性是人生需要的幸福。时代春暖花开的时候，你呼吁我走入旷野，我尊称你一句文艺青年；可是时代已经走入寒冬，你劝我走入旷野，我真想替所有年轻人问你方一句：我是不是哪里惹到你了？谢谢。',
          `Thank you, Chair. In your constructive you actually accepted our definition: a track is a path with a goal that can be pursued. But when our fourth speaker asked, “If I choose a road, is that a track?”, you said it only counts if I believe I can never change, if I close myself off. But a track is a concept that extends forward, not a loop spinning in place — that is a teacup ride, not a track.

So if you think the present track is bad, it depends on your thinking when you change. Suppose you believe a girl in a mountain village should not spend her life there, married off, and should not follow that track. Then you change tracks: you join a new track, one already clearly written — “protect the right of girls in mountain villages to education.” Only that lets you better change the goal and fight for rights.

So when you describe a civil servant who is unhappy, we say he has not thought through his goal, not why he does the job. Many civil servants are happy because they want to serve the people. When goal and pursuable path form one line, the track takes you to the goal.

Second, you load wilderness with stigmatising words, then load tracks with stigma, then romanticise wilderness. But we tell you: the wilderness you see in others is often a track they have cultivated for years. You think my not working and coming to debate looks like a wilderness. But when the New Guobian was founded, it had a clear goal: to make competitive debate professional. It kept moving in that direction. With your wilderness attitude — debate however you like — when professional debate is hard, I do public speaking; when speaking is hard, I do a talk show. Changing like that is how you fail to reach the goal and fail to complete life’s meaning. What you recommend is renovating the track, learning to change lanes; you have not shown it should be wilderness.

Our view of the essential difference: in a wilderness, we concede, whichever way you go is a step forward. But on a track, forward and backward become concrete; all your effort has a measure, your results can be evaluated. So we put the burden to you: a person who does nothing and just stands in the wilderness, like the one who quit and said “the world is so big, I want to see it,” ends up regretting it and feeling the void of meaning. After trying every road, he finds each is someone else’s track; passing through others’ tracks, he loses his own, and that is the loss of meaning you describe.

Finally, you only tell me the background: uncertainty, black swans. That is like telling me a wind blew across the wilderness and knocked down everyone’s security, certainty, steady happiness; then you ask people to accept that life should be lying on the ground, unable to afford a home. We ask: why? Is this not the romanticisation of wilderness letting everyone slide downhill and offload responsibility? If life should be a wilderness, tell the unemployed, “Great, your life is finally a wilderness, you can pursue what you want,” and no one will solve unemployment. Certainty is the happiness life needs. When the times are warm and flowers bloom, you call me into the wilderness and I respectfully call you a literary youth. But when the times have entered winter and you still call me into the wilderness, I want to ask on behalf of all young people: did I do something to offend you? Thank you.`,
        ),
        turn(
          'neg',
          '我先回应。今天我们双方都要追求人生意义，对吧？只是你觉得你方才能够追求到，如果我当旷野，我就追求不到人生意义。',
          'Let me respond. Both sides want to pursue meaning, correct? You just think only your side can reach it, and if I choose wilderness I cannot.',
        ),
        turn(
          'aff',
          '追求的方式不一样。你认为迈出一步即为意义，利于旷野即为意义。我承认你更自由，可我们要论证哪一个更能找到意义。',
          'The manner differs. You think taking a step is meaning, that whatever favours wilderness is meaning. I grant you are freer; we are arguing which finds meaning better.',
        ),
        turn(
          'neg',
          '所以你是承认，我们双方其实都能够达到人生意义？',
          'So you admit both sides can reach meaning?',
        ),
        turn(
          'aff',
          '我们论证的是哪一个更能达到，不是承认这件事。',
          'We argue which reaches it better; that is not the same as conceding.',
        ),
        turn(
          'neg',
          '那我们就比较哪一方更能够达到人生意义。你方是不是觉得，只要把人生当成旷野，我就会完全没有追求、没有目标？',
          'Then let us compare which reaches meaning better. Do you think that once I treat life as wilderness, I will have no pursuit and no goal?',
        ),
        turn(
          'aff',
          '是因为在旷野向东南西北走都行，都是你心中觉得可以的目标。',
          'Because in a wilderness you can go east, south, west or north; each is a goal you feel is acceptable.',
        ),
        turn(
          'neg',
          '我问你：我在旷野里走，能不能有一个目标——我就是要去对面的那座山？',
          'I ask you: can I have a goal in the wilderness — I want to reach the mountain opposite?',
        ),
        turn(
          'aff',
          '那这时候你不就走在轨道之上了吗？',
          'Then are you not walking on a track?',
        ),
        turn(
          'neg',
          '我问你：人会不会变？如果 20 岁的我为我的人生设限，觉得当下的人生有意义，就觉得永远不变了；今时今日的我会不会有可能困惑？',
          'I ask: do people change? If at twenty I set limits, find meaning then, and think it will never change, might the me of today be confused?',
        ),
        turn(
          'aff',
          '人会变，但要坚持自己。你推极端的话，也可以一变再变。',
          'People change, but one must hold to oneself. If you push to the extreme, one can change again and again.',
        ),
        turn(
          'neg',
          '我没有推极端。每一个人在人生的不同阶段都会有不同的想法，所以过早设限反而找不到意义。再往下：你方说只有你能解决问题，我方完全不解决问题，是这个意思吗？',
          'I am not pushing to an extreme. Everyone thinks differently at different stages, so setting limits too early makes meaning harder to find. Next: you say only your side solves problems and ours does not solve them at all — is that it?',
        ),
        turn(
          'aff',
          '解决问题怎么解决，才是你我双方的区别。你这是在逃避问题。我问你：只要我觉得人生是旷野，我就不解决问题了吗？我在撒哈拉沙漠，感觉到热的时候不解决问题？找不到东西吃的时候不解决问题？口渴了不解决问题？',
          'How to solve problems is our difference. You are evading. I ask: if I see life as wilderness, do I stop solving problems? In the Sahara, when I feel hot, do I not solve it? When I cannot find food, do I not solve it? When thirsty, do I not solve it?',
        ),
        turn(
          'neg',
          '在旷野中遇到问题，我也会解决问题，这也不是双方的分歧。我的问题问到这里，谢谢。',
          'In a wilderness I also solve problems; that is not our disagreement either. I will stop there. Thank you.',
        ),
        turn(
          'host',
          '感谢双方。下面进入反方二辩申论时间。',
          'Thank you both. We now move to the negative second speaker’s constructive.',
        ),
        turn(
          'neg',
          '谢谢。先解决一件小事：反方真的没有要解决问题吗？失业的问题，社会中政府要解决，是确保无论哪一个行业，冷门行业还是热门行业，都有稳定的就业保障；是确保每一个人都能去追求自己各种各样的路线，让每一个人都能活成旷野。为什么解决问题就一定是轨道呢？对方没有解释。\n\n往下我们来看：人生应有轨道和人生应是旷野，是两种不同人生观的本质差别。这两种人生观的区别，不在于具体的行动，而是对于目标的思维和态度不同。我举个例子：同样是做一份工作，轨道的人生观可能会强调你要设定一个明确的终点，比如 30 岁的时候你要成为一个经理，然后你去铺设一条轨道到那个终点；旷野的人生观更开放，不设定固定终点：我 30 岁前可以试一试当经理，做不到也没关系，我去当一个电台 DJ，或者当一个导演也行。所以双方的区别，从来就不是有追求跟没追求的区别，而是我在追求的路上，对于目标是更为执着，还是更为淡然、开放的态度。这是双方的核心区别。\n\n我们理解了这个区别之后，来看对方的讨论，就非常荒谬了。对方觉得我们今天站在旷野上面，就是一个盲头苍蝇，直接在那边发呆一样。不对呀，我们想想，生活中最常见的旷野场景是谁？比如北大毕业的彭高唱，她说我从北大离开了，我回长沙卖臭豆腐。这是大家想象中最典型的旷野式人生吧？可是在对方底下，只要我有所追求，那我就是轨道了。那有谁是旷野式的人生？只有虚无主义者、流浪汉或乞丐吗？连乞丐要讨钱，他也可以变成轨道。这样子的讨论显然没有意思。\n\n《旷野人生》这本书的作者吉姆·罗杰斯，他自己也是一个企业家、投资家。他去看了世界之后，也可以进行不同的体悟。所以不是有所追求、有所意义，就是今天的所谓轨道。双方的区别在于：你方是通过达到目标来追寻意义，我方是通过探索不同的目标来达到意义。\n\n最后一件事情，对方说意义的建构必须赶快定下来，因为人需要在一条轨道上才能实现意义。可真的是这样吗？人会变。你 20 岁时候觉得好的事情，不用说十年五年就变了。四年前我曾经认为律师是我最喜欢的职业，可是经过了四年之后，我发现律师在马来西亚其实也不过是一个社畜的身份而已。人的心境是不断变化的。当然我方不是告诉你什么都不要做，你当然可以选择去进行不同的调整；但双方的区别是，即使面对自己心境的变化，心态也会不同。\n\n为什么？因为轨道的人生观觉得，你的人生本来应该是按部就班，每个时间有该做的东西。心境变了，认知没有办法符合上来，你会焦虑、迷茫、彷徨。我方觉得，用旷野式的人生观，人生本来就是一望无际的、未知的，即便布满荆棘，即便潜藏野兽，没关系，我永远都知道这个风险是我已经做好准备要去面对的。所以双方的区别是：我方可以更灵活、开放地应对所有变化，而您方更可能执着于目标。我方觉得后者才能活出自己、活出人生。谢谢。',
          `Thank you. First a small point: does the negative really refuse to solve problems? Unemployment is for society and government to solve: ensure that every industry, popular or unpopular, has stable employment protection; ensure that everyone can pursue their own various paths and live as a wilderness. Why must solving a problem mean a track? You have not explained.

Now, “life should have a track” and “life should be a wilderness” are two attitudes to life. Their difference is not in concrete actions, but in how one thinks about and treats goals. Example: in the same job, the track view stresses a clear endpoint — by thirty, become a manager — then you lay a track to that endpoint. The wilderness view is more open, with no fixed endpoint: before thirty I can try being a manager; if I fail, I can be a radio DJ or a director. So the difference is never pursuit versus no pursuit; it is whether, on the way, I am more attached to the goal or more relaxed and open. That is the core difference.

Once we see this, the other side’s discussion becomes absurd. You think standing in a wilderness makes us headless flies, staring into space. But who is the most common wilderness figure in life? For example, Peng Gaochang, a Peking University graduate, said she left Beijing and went back to Changsha to sell stinky tofu. That is the most typical wilderness life people imagine. But under your definition, as long as I have a pursuit, I am on a track. Then who lives a wilderness life? Only nihilists, vagrants or beggars? Even a beggar asking for money can become a track. That discussion is pointless.

The author of Wilderness Life, Jim Rogers, is himself an entrepreneur and investor. After seeing the world, he could have different realisations. So having a pursuit and meaning does not make it a track. The difference is: you pursue meaning by reaching a goal; we reach meaning by exploring different goals.

Finally, you say the construction of meaning must be settled quickly, because one needs a track to realise meaning. Is that true? People change. What you think is good at twenty can change in five or ten years, let alone longer. Four years ago I thought law was my favourite profession; four years later I found that being a lawyer in Malaysia is just being a corporate drone. One’s inner state keeps changing. Of course we do not say do nothing; you can make adjustments. But the difference is that even facing changes in your inner state, the attitude differs.

Why? The track view thinks life should proceed step by step, with something to do at each time. When your inner state changes and your cognition cannot catch up, you become anxious, lost, restless. The wilderness view thinks life is boundless and unknown; even if it is full of thorns, even if beasts hide there, fine — I always know this risk is what I have prepared to face. So the difference: we can respond to all changes more flexibly and openly; you are more likely to cling to the goal. We think the latter is how one lives out oneself and one’s life. Thank you.`,
        ),
        turn(
          'host',
          '感谢。下面请正方三辩质询反方二辩。',
          'Thank you. The affirmative third speaker will now question the negative second speaker.',
        ),
        turn(
          'aff',
          '谢谢主席。第一个问题：你方说目标不坚定会固步自封、局限于某个目标。那你方有没有可能更容易随波逐流？',
          'Thank you, Chair. First: you say a weak goal leads to closing oneself off, confined to one goal. Might your side more easily drift with the current?',
        ),
        turn(
          'neg',
          '更可能放弃和改变我的目标，这点我可以承认。',
          'More likely to give up or change my goal — I can admit that.',
        ),
        turn(
          'aff',
          '比如我今天做炸鸡大王，后天做炸弹大王，再后天炸了学校。照你方这个逻辑，为什么你方的旷野不会带来人生意义感的缺失，不会带来什么目标都随便换？',
          'Today I am the fried chicken king, the day after tomorrow the bomb king, then I blow up a school. On your logic, why does your wilderness not produce a loss of meaning, goals changed at random?',
        ),
        turn(
          'neg',
          '旷野不是炸学校。人可以去探索一切他想探索的事情。',
          'Wilderness is not blowing up schools. A person can explore whatever he wants to explore.',
        ),
        turn(
          'aff',
          '再举一个案例：北大一个女生学了某个专业之后不喜欢，退学去学哲学；后来发现哲学学不通，想回法学院再学习，结果做不到。在你方看来，旷野有没有可能带来这样的随波逐流，或者完全找不到自己的目标意义感所在？',
          'Another case: a Peking University student disliked her major, quit to study philosophy; then found philosophy did not work and wanted to return to law, but could not. On your view, might wilderness produce this drifting, this complete loss of goal and meaning?',
        ),
        turn(
          'neg',
          '她只是不断地在换轨道。',
          'She was simply changing tracks repeatedly.',
        ),
        turn(
          'aff',
          '你方如果觉得这个例子是在换轨道，那照你方逻辑，跳出自己的思维模式、走到其他路，不也是换轨道吗？',
          'If you think this example is changing tracks, then on your logic, stepping out of one’s mindset onto another road is also changing tracks, is it not?',
        ),
        turn(
          'neg',
          '你可以跟着去探索一切你想探索的事情。',
          'You can explore everything you want to explore.',
        ),
        turn(
          'aff',
          '所以刚刚那个例子也在探索。你方的回应很明显：一个不好的例子，你就说是换了一条错误的轨道；如果我方指出他换到了一个好的轨道，你方又觉得是旷野。这是你方定义的第一层矛盾。我提醒各位：对目标执着与否，才是双方的核心区别。',
          'So that example was also exploration. Your response is clear: a bad example is “a wrong track”; if we point out someone moved to a good track, you call it wilderness. That is the first contradiction in your definition. I remind everyone: attachment to the goal is the core difference.',
        ),
        turn(
          'neg',
          '如果今天换了目标，有可能随波逐流；所以你推我固步自封，你也有可能随波逐流。这是第一点，双方不要互推极端。第二点，我方举了一个好例子，他今天在换，你方就说这是在走出旷野、跳脱局限性；可是如果从轨道跳到了不好的旷野，换了一个别的目标，你又说是换了一个错误的轨道。这是你方定义的投机之处。',
          'Changing goals can mean drifting; you accuse us of rigidity, but you can also drift. First point: neither side should push the other to an extreme. Second: when we give a good example of someone changing, you say he is leaving the wilderness, escaping limits; but when someone jumps from a track into a bad wilderness, changes to another goal, you call it a wrong track. That is the opportunism in your definition.',
        ),
        turn(
          'aff',
          '第三，如果今天我发现 AI 是好的，我从金融转到数字金融，有没有脱离我本身在专业学习当中精进的轨道？',
          'Third, if I see AI is good and move from finance to digital finance, have I left the track of professional advancement I was on?',
        ),
        turn(
          'neg',
          '我完全承认，有些人选择一些轨道可以有好的结果。但我方告诉你：客观环境跟人一直在变，所以大家普遍应该抱有旷野和改变的人生观。',
          'I fully admit some tracks lead to good results. But the objective environment and people keep changing, so people should generally hold a wilderness and change-oriented attitude.',
        ),
        turn(
          'aff',
          '很好，你方简单地把旷野偷换成了“改变和方向”。但我方告诉大家：改变之前的前提，是你要清楚知道现在要的是什么。比如学不学 AI 都没关系，可如果你要从金融转到金融科技，从金融转到互联网，前提是你人在专业学习的轨道上。你方论证的是“不要一条轨道走到黑”，不等于“不要轨道”。韦东奕 30 岁之前想要做出天才数学家的成果，这条轨道不好吗？',
          'Good — you have simply substituted “change and direction” for wilderness. But the premise of change is knowing what you want now. Whether to study AI may not matter, but to move from finance to fintech or the internet, you must be on a track of professional study. You argue “do not take one track to the dark end,” not “no track.” Is Wei Dongyi’s track of wanting to produce genius mathematics before thirty a bad track?',
        ),
        turn(
          'neg',
          '没有不好，但人会变。',
          'Not bad, but people change.',
        ),
        turn(
          'aff',
          '所以你方认为变化比不变更好。可有些不变也是有意义的。你方这个推论也没有利益。最后：你方觉得轨道比起旷野，并没有更加有意义，对吧？',
          'So you think change is better than no change. But some constancy is also meaningful; your inference does not benefit you. Last: you think a track is not more meaningful than wilderness, correct?',
        ),
        turn(
          'neg',
          '并没有更加有意义。它更难让人随着自己的变化去找出自己的意义，这样说更符合。',
          'Not more meaningful. It makes it harder for people to find their own meaning as they change; that is more accurate.',
        ),
        turn(
          'aff',
          '我举具体例子：在你方看来，AI 可以学，也可以不学；我也可以学 AI，也可以学绘画，对吧？',
          'A concrete example: on your view, I may study AI or not; I may study AI or painting, correct?',
        ),
        turn(
          'neg',
          '你什么都该学，因为你不知道未来的世界到底会不会是 AI。',
          'You should study everything, because you do not know whether the future world will be AI.',
        ),
        turn(
          'aff',
          '“什么都该学”，难道不是每一条轨道都要走吗？你方一边说不受限，一边又说什么都该学，这可能受限更多。',
          '“Study everything” — is that not walking every track? You say no limits, then say study everything; that may be more limited.',
        ),
        turn(
          'neg',
          '我什么都是轨道，那旷野是什么？',
          'If everything is a track, what is wilderness?',
        ),
        turn(
          'aff',
          '坦白讲，你方一边说不受限，一边又说什么都该选，要求年轻人走上越来越多的轨道，你方态度自相矛盾。所以回答：如果做成了也可以，做不成也可以，那我的意义感和目标感，在当下是不是其实没有高低评判之别？',
          'Frankly, you say no limits, then say choose everything, requiring young people to walk more and more tracks; your position contradicts itself. So answer: if success is fine and failure is fine, is there then no distinction of higher or lower meaning and purpose in the present?',
        ),
        turn(
          'neg',
          '我的核心在于探索，所以我不拘泥、不执着。',
          'My core is exploration, so I am not confined or attached.',
        ),
        turn(
          'aff',
          '对，这就是双方的区别：你方觉得探索之后成功与否都没关系；我方觉得有一个目标定好了去探索，比你方更有目标感和意义感。你方一边说要不要受限，一边说要受限；做成也可以，做不成也没关系，这种目标会让大家丧失意义。谢谢各位。',
          'Exactly, that is the difference: you think after exploration success or failure does not matter; we think setting a goal and exploring gives more purpose and meaning. You say no limits, then limits; success is fine, failure is fine — that kind of goal makes people lose meaning. Thank you.',
        ),
      ],
    ),
    stage(
      'free-debate',
      'free',
      '质询小结 / 自由辩论',
      'Summaries & free debate',
      '质询小结与自由辩论 · 反二邱俊伟 / 正三张依然',
      'Summary cross-examinations and free debate · Qiu Junwei / Zhang Yiran',
      '16:00',
      [
        turn(
          'neg',
          '大家好。今天来了这么多观众，我本来以为会是两个人生观的比拼，但是今天对方给我们的定位是什么呢？不是没有目标，就是没有方向，就是没有人生定位，就是没有追求。好像这个人如果不是在大草场中间流着口水睡午觉，这个人就不能够叫做旷野的人生观。可这真的是我们认为人生应该是旷野的样子吗？\n\n对方又搞错了一点：换工作、换专业，这些都不是我们的差别；我们用什么样的思维去看待换工作、换专业，这才是我们的差别。对面如果觉得从一个轨道跳到另外一个轨道，这就是轨道式的人生；而我方旷野式的人生，看到这些其实都是素材，都不是轨道，都不是我们的限制。这才是我们的差别。\n\n所以双方都想要解决问题，只是如何解决。对方没有解决问题的方法，就是跳去另外一个轨道：从一个限制跳去另外一个限制，你觉得这个就解决问题了？我告诉你不是。比方说如果今天有人失业，我们给他的倡导是什么？你得想好今天这个时代需要什么，不要把任何限制放在自己身上，你去精进各方面的能力，做斜杠青年。我说这个就叫做“什么鬼道都有”，怎么可能是呢？我们根本就没有用轨道的方法来限制自己。所以我方的倡导，以不变应万变，反而才能够适应这个多变的社会，成为这个多变社会的生存之道。\n\n最后，人生意义的部分。我们双方其实都有追求，只是对方追求的方法是：你觉得你找到了一个目标，你就设限，这就是我的人生意义。而我们不是，我们觉得要探索。我们刚刚就问对方了：环境会变，人也会变，不同年龄的人有不同的思维方式和价值。你如果过早就设限，然后还要执着于最终的目标，那达不到呢？你目标变了，价值变了，你不困惑吗？你不内耗吗？这为什么是一个最好获得人生意义的方法呢？\n\n而我方告诉你，恰好就是我们不断地探索，你才能够知道自己的人生究竟想要的到底是什么。我不知道大家有没有听过一个澳洲护士的故事。他是做临终关怀的，看到了很多临终病人。他们死前最后的后悔是什么？其实大多是没有爱到自己想爱的人，没有感受到自己想要感受的情绪，没有做自己想要做的事情。没有人在临终前后悔的事情是“我没有走好轨道”“我这个轨道走得不够”。没有这样子的人生。其实就是通过不断的探索，来知道自己内心里面的自我实现的需求到底是什么。\n\n所以我方告诉大家：在这个多变的社会，人会变，环境会变，你唯有把人生当作旷野，你才能够真正获得今天人生的意义。而对方都没有讲执着啊。执着这个东西才有意义啊！你如果完全不在乎结果到底是怎样，你人生根本就不会有意义的。我曾经其实也是这样想的。我打辩论打很久了，一开始总觉得，跟着轨道筹备，筹备得好，上场打得好，到最后大概率就会赢冠军。所以失败了之后，我都会执着很久很久。但是今天的我不一样了。我觉得可能今天冠军和亚军到最后也是其次了，但是我只知道，现在的我非常享受此刻，非常享受现在的比赛。而如果今天你把人生当成旷野的话，我相信你的想法也会跟我一样。谢谢各位。',
          `Hello, everyone. With so many people here, I thought this would be a contest of two attitudes to life. But how have you defined us? Either we have no goal, or no direction, or no life positioning, or no pursuit. It seems unless a person is lying in a great meadow, drooling in a nap, he cannot be called a wilderness attitude. Is that really what we think life as wilderness should look like?

You also mistake one thing: changing jobs or majors is not our difference; the mindset with which we view changing jobs or majors is our difference. If you think jumping from one track to another is a track life, then in our wilderness life these are all material, not tracks, not limits. That is our difference.

Both sides want to solve problems; the question is how. Your method is to jump to another track: from one limit to another limit — is that solving the problem? No. If someone is unemployed, what do we advocate? Understand what this era needs, do not put any limit on yourself, sharpen abilities on all fronts, become a slash worker. You say that means “every damn track”; how could it be? We are not using the track method to limit ourselves. Our advocacy — responding to all change with constancy — is what adapts to this changing society and becomes its way of survival.

Finally, meaning. Both sides have pursuits; your method is: find a goal, set limits, and that is meaning. Ours is exploration. We asked you: the environment changes, people change, different ages bring different thinking and values. If you set limits too early and cling to the final goal, what if you cannot reach it? Your goal changes, your values change — will you not be confused, will you not be consumed? Why is that the best way to find meaning?

We say it is precisely by exploring that you come to know what your life really wants. Have you heard of an Australian nurse in palliative care? She saw many dying patients. What did they regret most before death? Mostly not loving the people they wanted to love, not feeling the emotions they wanted to feel, not doing the things they wanted to do. No one regretted “I did not walk my track well” or “I did not walk that track enough.” No one. It is through exploration that you learn what your inner need for self-realisation really is.

So we tell you: in this changing society, people change, the environment changes; only by treating life as a wilderness can you truly obtain meaning. And you never talk about attachment. Attachment is what gives meaning! If you do not care at all about the result, your life will have no meaning. I once thought this way too. I have debated for a long time; at first I always thought, prepare according to the track, prepare well, perform well, and most likely you win the championship. So after a loss I would cling to it for a long time. But today I am different. I think maybe the championship and runner-up are secondary in the end; I only know that right now I enjoy this moment, I enjoy this competition. If you treat life as a wilderness, I believe you will think the same. Thank you.`,
        ),
        turn(
          'aff',
          '谢谢诸位。首先，我方其实不愿在利益上做过多纠缠。因为如果今天跳得好的是旷野，跳得不好的是轨道，落后的是轨道，跳得更好、更先进的部分是旷野，那我方全是在制造片面的比较，没有什么比较的意义。\n\n第一点，我方愿意诚恳地跟大家讨论：如果对方愿意更加探索、求变，我想请问，不变在这个时代到底有什么样的意义？在你方看来，一个人应该跟上时代的发展；可是这些事情当中，人真能找到意义，是因为锚定了自己的意义，才能在当中找到人生真的要什么。有人选择了自己的考古专业，没有跟上 AI，没有跟上数学，没有跟上互联网的东风；他反而比我更能在时代的局限当中找到自己真正要什么。如果你真的能反抗社会的部分，是在于找到意义的部分，是在于锚定。因为锚定才有可能让你意识到你最后重要的锚点：我从哪来，最后要到哪去。\n\n第二，我方今天想讲的第一件事情很简单：不是你方通过比较来告诉我方为什么在旷野当中没有意义。我方仔细跟大家分析的原因在于，大家试想一个场景：对方今天说的事情其实只有一句话，叫做“我要自由，要突破”。可是他方有告诉大家，突破后的结果是什么吗？突破之后要的是什么吗？你方的态度是：学什么专业都没关系，只要你喜欢就好；学 AI 吧，学不成也没关系；做件事情，做成了就是做成了，没做成又是没做成。那在你方看来，究竟什么是好，什么是坏，什么是前，什么是后？这件事情是没有定义的。因为在旷野上，无论往哪走都是向前一步；可是只有轨道才会告诉你，我从哪出发，我要到哪去。这才是我方今天跟大家意义感的比较。\n\n因为意义从来不是通过自由这件事情就可以简单带来，而是我的自由要去做什么事情。比如我方说的事情很简单：你想自由地来打辩论，不被辩题所局限；你想自由地说话、来陈词，不被学业所累；你想自由地恋爱，不被门户所累。最后这个自由，是为了达到你心中的某一个价值、某一个意义，知道自己要去到哪里。自由之所以能被锚定、有益的原因是在于，我把自己锚定在了某个部分；这是因为这一份局限，才带来了人生的意义。而你方的部分，确实只告诉了大家要走出去，可是走向哪，从来没有论证。所以意义感的部分是我方得证。\n\n第二件事情，我方非常认同对方所提到的：这个时代上有太多的洪流，疫情的黑天鹅也好，教培世界的 K12 一纸文件压下来也好，大学生现在应届找不到工作，都是大家的困境。可是我方想请问大家：如果你只是抱着“人生应有旷野”的态度，会带来什么样的问题？年轻人觉得，是我目光太局限了吧，我没有意识到以前金融分数会降得这么快，我也没有意识到现在我的目光有这么局限；我是不是要朝着你方一样，像村上春树不要只做一个简单的作家，要去开炸鸡店？\n\n可我想请问各位年轻人：究竟有没有一个权利叫做，我其实本该有一个反馈路径很清晰的轨道？我应该有着一条以前的付出可以得到回报的声音，我应该有这一条自己努力的机会能被听到的机会。这才是我方论证的轨道。因为他足够清晰，因为他的目标足够清楚，我才意识到我的所有付出是有努力的。可是社会这条轨道断了。轨道断了，这件事情你方提出来“人生要旷野”的呼号，是大家呼救的声音；可是大家要的真的是最后走向旷野、去丛林里搏杀吗？我方认为不是。大家要的只是希望把这个轨道修建好了以后，让我有一个可以安居乐业的人生。这就是我方认为时代应该给到大家的答案。谢谢各位。',
          `Thank you. First, we do not want to haggle over benefits. If jumping well is wilderness, jumping badly is track, the laggard is track, the better and more advanced part is wilderness, then we are just manufacturing one-sided comparisons; there is no meaningful comparison.

First, we sincerely discuss: if you are willing to explore and change more, what meaning does not changing have in this era? On your view, a person should keep up with the times. But people find meaning in these things because they have anchored their own meaning, and only then find what they really want. Someone chose archaeology; he did not follow AI, mathematics or the internet boom. Precisely because of that, he found what he truly wanted within the limits of the times, more than I did. If you can truly resist society, it is in finding meaning, in anchoring. Only anchoring lets you realise your final anchor: where I come from, where I will go.

Second, the first thing we want to say is simple: it is not for you to tell us, by comparison, why wilderness lacks meaning. Let us analyse: what you say today comes down to one sentence — “I want freedom, I want breakthrough.” But have you told us what comes after the breakthrough? What you want after it? Your attitude is: any major is fine as long as you like it; study AI, and if you fail, fine; do something, and success is success, failure is failure. Then what, on your view, is good, what is bad, what is forward, what is backward? None of it is defined. In a wilderness, whichever way you go is a step forward; only a track tells you where I start and where I am going. That is our comparison of meaning.

Meaning never comes simply from freedom; it comes from what my freedom is for. For example: you want to debate freely, not confined by the motion; you want to speak and make speeches freely, not burdened by studies; you want to love freely, not burdened by family status. In the end, this freedom is for reaching a value, a meaning in your heart, knowing where you are going. Freedom is beneficial when it can be anchored because I anchor myself in something; it is this limitation that brings meaning. Your side only tells people to go out, but never argues where to go. So the meaning part is ours.

Second, we agree there are too many tides in this era: the pandemic black swan, the K12 policy coming down on the tutoring industry, graduates unable to find jobs — all real difficulties. But we ask: if you hold only the “life should be wilderness” attitude, what problems arise? Young people think: my vision was too narrow, I did not realise finance scores would fall so fast, I did not realise my vision was so limited; should I be like Haruki Murakami, not just be a writer, but open a fried chicken shop?

But I ask every young person: do you not have a right to a track with a clear feedback path? I should have a voice saying past effort can be rewarded; I should have a chance for my effort to be heard. That is the track we argue for. Because it is clear enough, because its goal is clear enough, I realise all my effort counts. But society’s track has broken. When the track breaks, you raise the cry of “life should be wilderness” — that is everyone’s cry for help. But do people really want to go into the wilderness and fight in the jungle? We think not. They only want the track repaired, so they can have a life of stability and work. That is the answer society should give. Thank you.`,
        ),
        turn(
          'host',
          '质询小结结束，马上开始自由辩论。按赛制由正方发动。',
          'The summary cross-examinations are over. Free debate begins now; the affirmative opens.',
        ),
        turn(
          'aff',
          '承接我方刚才的小结。复旦大学 2023 年的研究显示，选择裸辞最主要的原因，是因为晋升困难、涨薪无望、沟通困境；只有 6% 是因为向往更自由的生活。大家明明是在提出呼喊，希望能建设更好的轨道，为什么你非要把大家推向旷野？',
          'Continuing our summary: a 2023 Fudan University study shows the main reasons for quitting without a new job are difficulty being promoted, no hope of a raise, and communication problems; only 6% are drawn by a freer life. People are clearly calling for better tracks. Why must you push them into the wilderness?',
        ),
        turn(
          'neg',
          '我最后一次澄清：我没有把人推向旷野，也没有要叫人去裸辞。我是希望，你带着我方立场的这六个字——人生是旷野——植入你的脑海，回去过你自己的人生。你要意识到人生是充满不确定性的。我在现实当中问你：你说以前的工作不能做了，现在要换一个新的轨道；可连 AI 也会取代这么多的工作，你怎么担保这个轨道以后能用？',
          'One last clarification: I am not pushing people into the wilderness, nor telling anyone to quit. I hope you take these six words — life is a wilderness — into your mind and go live your own life. You must realise life is full of uncertainty. I ask concretely: you say the old job is gone and you need a new track; but even AI will replace so many jobs. How do you guarantee this track will work later?',
        ),
        turn(
          'aff',
          '你把轨道被击碎之后的 PUA 植入了这些人的内心之中，然后告诉他说，做 AI 做不成也行，你不应该抱怨，这一切社会的问题全都怪你自己不会应变。谁对现在年轻人太苛刻了？',
          'You plant the PUA of a shattered track in their hearts, then tell them: if AI does not work out, fine; do not complain; all social problems are your own failure to adapt. Who is being too harsh on young people now?',
        ),
        turn(
          'neg',
          'AI 工程师也会失业，你要什么轨道？我方说的是，AI 工程师会失业；可是你方觉得学 AI、学绘画、学什么都无所谓失业，大家真的很开心吗？真正的安全感来自内心强大，不是外在的轨道。',
          'AI engineers also lose jobs. What track do you want? We say AI engineers lose jobs; but you say studying AI, painting, anything — unemployment does not matter. Are people really happy? Real security comes from inner strength, not an external track.',
        ),
        turn(
          'aff',
          '你只告诉我说“出轨吧”，然后呢？年轻人然后呢？我要去做什么？北大毕业卖猪肉的那个青年，他也换了一条轨道；可是和那个“世界那么大，我想去看看”、裸辞换了三四个工作的人比起来，哪一个更是旷野心态带来的人生？我们要的是一条清晰的反馈路径：以前读书能找到工作，现在教育回报率下降，我没有清晰的反馈路径，为什么年轻人不应该有一条可以让自己安居乐业的轨道？',
          'You only say “leave the track,” and then what? What does the young person do next? The Peking University graduate who sold pork also changed tracks. But compared with the person who quit to “see the world” and changed three or four jobs, which life is more the product of a wilderness mindset? We want a clear feedback path: studying used to lead to a job; now the return on education falls and I have no clear feedback. Why should young people not have a track that lets them live and work in peace?',
        ),
        turn(
          'neg',
          '年轻人迷茫，正是因为你一开始就告诉他：你一定要选一条轨道，你选不出来，你人生就是没有意义的。可是我告诉他，人生没有一定要选的路。我请问你：连中国都在讲现在迎来了大变局，你要他们怎么选啊？',
          'Young people are lost precisely because you told them from the start: you must choose a track; if you cannot, your life has no meaning. But I tell them: there is no road you must choose. I ask you: even China says we are in a great change; how do you want them to choose?',
        ),
        turn(
          'aff',
          '所以你方也把“一定要走入旷野”变成了一种新的局限。我方没有让人裸辞；稳定、安居乐业不应该被你方否定。你方最后把意义落在体验，可为什么来打辩论，来就来嘛，无所谓；上个脱口秀，上就上吧，无所谓，我不在乎最终结果？我方觉得结果和自我的锚定超重要。输的意义是什么？是武汉大学等了三年，今年我们才会站在这里。输的意义在于痛苦让我清醒，让我知道自己有希望、有未来，我要在下一次去争取。这才是当今时代的意义。',
          'So you have turned “you must enter the wilderness” into a new limit. We never told people to quit; stability and a life of work should not be denied. You finally ground meaning in experience: why debate? Just come, it does not matter; do a talk show? Just do it, it does not matter, I do not care about the result. We think the result and self-anchoring matter enormously. What is the meaning of losing? Wuhan University waited three years; only this year do we stand here. Losing means pain that wakes me up, lets me know I have hope and a future, and makes me fight next time. That is the meaning of this era.',
        ),
        turn(
          'neg',
          '所有轨道都有终点，都有它的寿命。意义在过程与体验：哪怕最后我输了这场比赛，可至少我爽，我体验过了，这是我的意义建构方式，不是更能保障大家的幸福吗？清华大学的研究显示，对生活的强掌控感会显著提升你建立的幸福感知。换言之，哪怕失败了，我知道这是我走的路。为什么在你方看来，掌控感的幸福不是更强？',
          'Every track has an endpoint, a lifespan. Meaning lies in process and experience: even if I lose this debate, at least I enjoyed it, I experienced it. Is that way of constructing meaning not better at securing happiness? Tsinghua research shows a strong sense of control over life significantly raises perceived happiness. In other words, even if I fail, I know this is the road I walked. Why is the happiness of control not stronger on your view?',
        ),
        turn(
          'aff',
          '你说的四份工作，为什么换了之后会一直焦虑？因为我换了四份工作，我期待我 30 岁前就应该找到一个可以成家立业、安身立命的地方，但他没有找到，所以我觉得那个轨道该在那里，但它没在，我才焦虑的。如果我觉得人生本就旷野，每个地方都是我可以享受的瞬间，我不才可以从这个当中解脱出来吗？',
          'Why does the person with four jobs stay anxious after changing? Because after four jobs I expected to find, before thirty, a place to settle down and make a life, and I did not. I thought that track should be there, but it was not, so I became anxious. If I believed life is a wilderness and every place is a moment I can enjoy, would I not be released from that?',
        ),
        turn(
          'neg',
          '辩论赢了也行，不赢也行；打也行，不打也行。在你方看来，这样的人生意义到底是通过“什么都行”来达到的，还是我方所说的锚定——找到自己意义是什么，才能带来人生的意义？如果今天我们双方其中一方输了，你是不是就要直接在我脸上告诉我：你打这场比赛没意义了？',
          'Winning is fine, not winning is fine; debating is fine, not debating is fine. On your view, is that kind of meaning reached through “anything goes,” or through our anchoring — finding what your meaning is? If one of us loses today, will you tell me to my face: this debate was meaningless?',
        ),
        turn(
          'aff',
          '不是。因为负反馈也能带来对意义的感知。因为有失望，代表着我对生活有期待；有期待，才是希望和意义的来源。为什么失败是没有意义的？所以对方没有回答。我方已经告诉大家：如果今天你觉得一胜一负让我感知了这个东西，又感知不到意义，那我方才能告诉大家：不管赢、不管失败，我都可以感受到意义，这个才是人生真正的意义来源。',
          'No. Negative feedback also produces a sense of meaning. Disappointment means I still have expectations of life; expectation is the source of hope and meaning. Why is failure meaningless? You have not answered. We have told you: if a win and a loss lets me feel something but not meaning, then we say: whether I win or lose, I can feel meaning. That is the true source of meaning in life.',
        ),
      ],
    ),
    stage(
      'closing-neg',
      'closing',
      '反方结辩',
      'Negative closing',
      '反方四辩结辩 · 陈俊榤',
      'Negative fourth speaker · Chen Junjie',
      '04:00',
      [
        turn(
          'neg',
          '主席，各位好。为什么我说把人生当成轨道，你会没有办法接受失败也是有意义的？因为在轨道的人生观里，一旦这个想法植入你的脑袋，你的目标只有一个：走到终点，走到你一开始想要锚定的那个终点。所以一旦没有办法走到这个终点，对你而言就是没有意义的。这是轨道人生观会推导出的结果。\n\n而把失败也能够有意义，把体验的过程也能够有意义，源自于什么呢？源自于我人生的意义不在于走完这条轨道，源自于我一开始心中就没有轨道。对我而言，在旷野怎么走，走出一个什么样的花，那我自己说了算。这是第一点。\n\n第二，对方说当代人面对很多问题：失业、环境改变、各种各样的问题困扰着年轻人。是的，可解法在哪里？对方给的解法是换成另外一条轨道，持续带着想要找到可以依附的轨道的念头，想要依附的安全感、确定感。你是往这个方向去找答案的，可这完全违背这个时代发展的逻辑，也违背人自身成长的逻辑。因为一切都在变，你只会到 10 年后，问回今天的这个问题：为什么你告诉我一开始选的那个轨道又不可行了？你不是说这条轨道可行吗？\n\n我方的立场告诉你：一切的轨道都不可行。因为来自于你把人生当成轨道。真正的解法是来自于内心的强大。只有当你意识到环境是不可控的，这个世界充满着不确定性，我们不过是浩瀚宇宙当中的一颗尘埃，我们改变不了世界——不要往掌控感去寻找意义，不要往掌控感去找安全感。安全感来自于哪里？来自于这里，来自于这里的改变。\n\n第三，对方说人要怎么找意义，他给出的方向是要锚定，自己锚定一个地方，这就是我的意义。可你有没有发现，当你锚定了以后，你牵着这一条绳子，你只能够画一个圆，你只能够在这个圆里头打转。只有当你剪开了这一条线，抽掉了这个锚，你能够探索的世界是更大的。你没走出过这个国家，你没走出过这个圈子，你怎么知道世界的那一头有没有你爱的事物呢？你怎么知道你的真命天子会不会出现在那里呢？你怎么知道你不喜欢异域风情，不喜欢马来西亚的文化？你怎么知道呢？\n\n人要搞懂自己心里想要什么，人要搞懂自己人生活着的意义是什么，这是一辈子的功课。没人能够在一开始的时候就告诉我说，哪怕 30 岁、哪怕 40 岁、哪怕 60 岁，你人生意义这堂课都还没完。你只有把它看成旷野，我仍要找，这个才是真相。\n\n最后，人生的本质本来就是多变的，环境是如此，人亦是如此。用什么样的心态去面对，才是更加健康、更加合理的？我方给出的结论是：你要意识到，人生本来就没有轨道，人生是旷野，而他本来就是旷野。你要学会的是怎么样和这个旷野共处，调整自己的心态，去应对这个环境的变化。前个礼拜，洛杉矶引发了一场大火，当中有一个 91 岁的老爷爷活下来了，但他的房子烧没了。他把人生当成轨道，他会想：我已经做好了这么多防备，为什么我的家就烧了呢？可你把人生看成旷野，你会像他一样说：这就是人生啊。谢谢。',
          `Chair, hello everyone. Why do I say that if you treat life as a track, you cannot accept that failure is also meaningful? Because in the track view, once the idea is planted, your goal is only one: reach the endpoint, the endpoint you originally anchored. So if you cannot reach it, it is meaningless to you. That is what the track view entails.

That failure can be meaningful, that the process of experience can be meaningful, comes from this: the meaning of my life is not in finishing the track; it comes from having no track in my heart to begin with. For me, how I walk in the wilderness, what flower I trace, is mine to decide. That is the first point.

Second, you say contemporary people face many problems: unemployment, environmental change, all kinds of troubles. Yes. But where is the solution? Your solution is to change to another track, carrying the desire to find a track to cling to, a security and certainty to cling to. You look for answers in that direction, but it completely contradicts the logic of this era and of human growth. Everything changes; ten years from now you will only ask today’s question again: why did you tell me the track I chose is no longer workable? Did you not say it was?

Our position: no track is workable, because you treat life as a track. The real solution is inner strength. Only when you realise the environment is uncontrollable, the world is full of uncertainty, we are but dust in a vast universe, we cannot change the world — do not seek meaning in control, do not seek security in control. Where does security come from? From here, from change here.

Third, you say how should people find meaning; your direction is to anchor, to anchor oneself somewhere, and that is meaning. But do you not see: once you anchor, holding the rope, you can only draw a circle, only turn inside that circle. Only when you cut the line, pull out the anchor, is the world you can explore larger. You have never left this country, never left this circle; how do you know there is nothing you love at the other end of the world? How do you know your soulmate might not appear there? How do you know you do not like foreign places, do not like Malaysian culture? How do you know?

To understand what your heart wants, to understand the meaning of your life, is a lifetime’s homework. No one can tell you at the start that by thirty, forty, sixty, the lesson of life’s meaning is finished. Only by seeing it as a wilderness, still searching, do you reach the truth.

Finally, life is inherently changeable; so is the environment, so are people. What attitude is healthier and more reasonable? Our conclusion: realise that life never had a track; life is a wilderness, and it always was. What you must learn is how to live with this wilderness, adjust your mindset, and respond to change. A couple of weeks ago, a wildfire broke out in Los Angeles. A 91-year-old man survived, but his house burned down. If he treated life as a track, he would think: I made so many preparations, why did my home burn? But if you see life as a wilderness, you would say, like him: this is life. Thank you.`,
        ),
      ],
    ),
    stage(
      'closing-aff',
      'closing',
      '正方结辩',
      'Affirmative closing',
      '正方四辩结辩 · 闫宇辰',
      'Affirmative fourth speaker · Yan Yuchen',
      '04:00',
      [
        turn(
          'aff',
          '谢谢主席，各位好。山火来了，我知道有消防员。这就是社会。动荡的下面，是人类对确定性的呼喊。我方的立场，你的锚点落在我这，这是第一。\n\n第二，我方觉得你方今天没有任何的论证。你方所有的事情只讲一件事情，叫做“只要我觉得旷野有意义，旷野就有意义了”。你有论证那些真的在旷野的人，他们的感受吗？从头到尾，这是你方的第二个漏洞。\n\n我接下来解决场上两部分分歧。第一部分是，在当前这个多变的时代背景之下，到底谁的立场是更好的？说实话，你方自由辩论的口径叫做“我要找内心的安宁，以对抗多变的外部环境”。同学，可是你最开始告诉我说：时代的风口在哪，我去哪。我要以多变的心态应对多变的外部环境吗？你讲的是所谓的思维改变，可你怎么样内心安定呢？这就是我方讲的：在当下这个社会之下，有定力、有恒心、有毅力、有决心，才是对抗这个外部性的意义。这是第一件事情：你的立场和你的需求矛盾的地方。\n\n第二件事情，在解决问题的层面，我方也承认，这个社会很多的问题来自于外部。对啊，那你就更不该把这些问题苛责给每一个年轻人。找不到工作是我的问题吗？是我心态不够开阔吗？我失业了，是因为我自己心态不够放松吗？我今天被 AI 取代了，是因为我自己太懒了吗？不是的。我们在呼喊确定性，所以这才是这个社会应该给的事情：我要给每个人一个清晰上升的通路，让每个人选择让肚子有了方式，构建了社会契约。我们把自己的权利交给那个所谓的利维坦，这件事情本该是他们给我的承诺。那我的答案呢？你却说“你自己心态不够好”。你的第一重苛责，就是你的立场和你的问题解决相悖的地方。\n\n第二件事情，意义到底来自于哪里？你方最后落点落在了意义来自于体验。可是说实话，我方没有听到你方任何的论证：为什么如果觉得来打辩论，来就来嘛，无所谓；上个脱口秀，上就上吧，无所谓，我不在乎最终的结果？可是我方觉得，结果和自我的锚定超重要。输的意义是什么？是武汉大学等了三年，今年我们才会站在这里。输的意义在于痛苦，让我自己清醒，让我知道自己有希望、有未来，我要在下一次才去争取，这才是当今时代的意义。所以如果你方告诉我选择本身要失败，可痛苦本身就是有意义的，就是清华大学那项研究证明的结果：哪怕是失败了，我也有对自我的掌控感。\n\n第二件事情，我方觉得在当前这个社会，该讲的事情是什么？是绝对的自由从来都不是意义感的来源。因为意义感本身来自于自由的锚定，来自于对自己的锚定。这件事情是我生长在这个社会的价值根基。我可以用我的出发点去度量我到了哪里，它是我对这个社会感知的度量衡。可是各位，如果你站在旷野上，向哪都无所谓，每一步都是新的一步，我从哪来、我到哪去、我在这个社会上为了什么，我不知道。可是结果是什么？自由是来处，可人生是去处。以上。',
          `Thank you, Chair. Hello, everyone. When a wildfire comes, I know there are firefighters. That is society. Beneath the turbulence is humanity’s cry for certainty. Our position is where your anchor lands. That is the first point.

Second, we think you have offered no argument. All you say is one thing: “If I feel wilderness is meaningful, then it is meaningful.” Have you argued the feelings of people who are actually in the wilderness? From beginning to end, that is your second hole.

Let me resolve the two disagreements. First, in this changing era, whose position is better? Frankly, your free-debate line is “I want inner peace to withstand a changing external environment.” But at the start you told me: wherever the wind of the times blows, I go. Do I respond to a changing environment with a changing mindset? You talk about changing thinking, but how do you get inner stability? This is what we say: in this society, resolve, perseverance, stamina and determination are what counter externality. That is the first point: your position contradicts your needs.

Second, on solving problems, we admit many social problems come from outside. Then you should even less blame every young person for them. Is unemployment my problem? Is my mindset not open enough? Am I unemployed because I am not relaxed enough? Am I replaced by AI because I am too lazy? No. We are crying out for certainty; that is what society should provide. I want to give everyone a clear path upward, a way to choose, to build the social contract. We hand our rights to the so-called Leviathan; this was supposed to be its promise to us. And your answer? “Your mindset is not good enough.” Your first harshness is where your position contradicts your problem-solving.

Second, where does meaning come from? You finally land on meaning from experience. But frankly, we heard no argument: why, if you debate, just come, it does not matter; do a talk show, just do it, it does not matter, I do not care about the final result? We think the result and self-anchoring matter enormously. What is the meaning of losing? Wuhan University waited three years; only this year do we stand here. Losing means pain that wakes me up, lets me know I have hope and a future, and makes me fight next time. That is the meaning of this era. So if you tell me the choice itself may fail, but the pain itself is meaningful, that is exactly what the Tsinghua study shows: even in failure, I have a sense of control over myself.

Second, what should be said in this society? Absolute freedom was never the source of meaning. Meaning comes from the anchoring of freedom, from anchoring oneself. This is the value foundation on which I grow in this society. I can use my starting point to measure how far I have come; it is the measure of my perception of society. But if you stand in the wilderness, where you go does not matter, every step is a new step; where I come from, where I go, what I am for in this society — I do not know. And the result? Freedom is where we come from, but life is where we go. That is all.`,
        ),
      ],
    ),
  ],
};
