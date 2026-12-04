import type { DebateTranscript } from '@/lib/debate-transcripts/types';

/**
 * 奇葩说十篇（上）。
 * 以节目公开音频整理，保留原发言的论证顺序与关键比喻；
 * 页面标注为“名场面节选”，不冒充整期逐字稿。
 */
export const qiPaShuoA: DebateTranscript[] = [
  {
    slug: '2019-litan-rescue-cat',
    year: 2019,
    title: {
      zh: '美术馆着火，救画还是救猫',
      en: 'A Museum Is Burning: Save the Painting or the Cat?',
    },
    topic: {
      zh: '美术馆着火，一幅名画和一只猫，只能救一个，你救谁？',
      en: 'A museum is on fire. You can save only a famous painting or a cat. Which do you save?',
    },
    event: {
      zh: '《奇葩说》第六季 第 4 期',
      en: 'I Can I BB, Season 6, Episode 4',
    },
    side: {
      zh: '反方 · 救猫',
      en: 'Opposition — save the cat',
    },
    speaker: { zh: '李诞', en: 'Li Dan' },
    duration: '19:42',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1RTenetEPK/',
    videoLabel: 'Bilibili · BV1RTenetEPK',
    summary:
      '李诞先拆“艺术至高无上”：艺术品的价值是人赋予的，故事越多越值钱，而“烧掉的蒙娜丽莎”恰好是更好的故事。再拆“远方的哭声”：连近处的人都救不了，却要为想象中的宏大牺牲眼前的人，这种知识分子式的算计，才是让世界频频陷入大火的东西。',
    summaryEn:
      'Li Dan first dismantles the sacredness of art: the value of art is assigned by people, and the more stories it has, the more it is worth — a burned Mona Lisa is an even better story. Then he dismantles “the cry from afar”: if you cannot save the person nearby, sacrificing the person in front of you for an imagined grandeur is exactly the intellectual calculation that keeps setting the world on fire.',
    tags: ['辩论', '奇葩说', '李诞', '2019', '艺术', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `艺术最大的价值，就是永远地活在人们的心中；而生命最大的价值，是活着。`,
        en: `The greatest value of art is to live forever in people’s hearts; the greatest value of life is to be alive.`,
      },
      {
        time: '01:10',
        zh: `比蒙娜丽莎更美的，就是正在燃烧的蒙娜丽莎；比神秘的微笑更神秘的，就是烧没了的微笑。艺术品的价值都是人们赋予的，谁的故事越多，谁就越值钱。还有什么比烧掉更好的故事？尤其还救了一只猫。`,
        en: `More beautiful than the Mona Lisa is the Mona Lisa burning; more mysterious than her mysterious smile is a smile burned away. The value of art is assigned by people: the more stories a work has, the more it is worth. What better story is there than burning — especially if a cat is saved as well?`,
      },
      {
        time: '05:30',
        zh: `我救猫，不光拯救了一条生命，我还成就了一件艺术品。`,
        en: `By saving the cat, I do not only save a life; I complete a work of art.`,
      },
      {
        time: '11:20',
        zh: `近处的哭声你都不管，你管得了远处的哭声吗？那不是远方的哭声，那是你想象中的哭声。你为了一个想象中的哭声，就把一个活生生的人牺牲掉了。`,
        en: `If you will not answer the cry nearby, how can you answer the cry far away? That is not a cry from afar; it is a cry in your imagination. And for an imagined cry, you sacrifice a living person.`,
      },
      {
        time: '16:40',
        zh: `历史已经告诉我们，这个世界维系的靠的是我这样自私的人。我们就要自私地活着，但是我们不伤害别人，这个世界才能运转。而正是那些为了宏伟事业、为了远大目标，不计后果地牺牲别人、牺牲别的小猫的人，频频地让我们这个世界陷入大火。`,
        en: `History has told us: the world is held together by selfish people like me. We live selfishly, but we do not harm others, and that is how the world runs. It is precisely those who, for some grand cause or distant goal, sacrifice others without consequence — sacrifice other little cats — who keep setting our world on fire.`,
      },
    ],
    notes: [
      {
        term: { zh: '远方的哭声', en: 'the cry from afar' },
        body: '原指人随着认知提升，能听见更遥远的苦难。李诞把它反转成“想象中的哭声”：宏大的道德感如果没有落到具体的人，就可能变成牺牲眼前人的借口。',
        bodyEn:
          'Originally it means that as one’s understanding grows, one can hear suffering farther away. Li reverses it into an “imagined cry”: grand moral feeling that never lands on a concrete person can become an excuse to sacrifice the person in front of you.',
      },
      {
        term: { zh: '艺术品的价值', en: 'the value of art' },
        body: '李诞不否认艺术有价值，他否认的是“价值高到可以压过一条命”。把价值还原为“人们赋予的故事”，是为了拆掉艺术的神秘权威。',
        bodyEn:
          'Li does not deny that art has value; he denies that its value can outweigh a life. Reducing value to “stories people assign” dismantles art’s mysterious authority.',
      },
    ],
    keyPhrases: [
      {
        zh: '正在燃烧的蒙娜丽莎',
        en: 'the burning Mona Lisa',
        note: '一个极端反转：毁灭本身成为更强的故事。它让“保护艺术”与“成就艺术”在同一个动作里冲突。',
        noteEn:
          'An extreme reversal: destruction itself becomes the stronger story. It makes “protecting art” and “completing art” collide in one act.',
      },
      {
        zh: '道德之眼',
        en: 'the moral eye',
        note: '李诞说救回家的猫每天踩醒他，提醒他做个好人。把抽象的道德监督写成一只具体的猫。',
        noteEn:
          'Li says the rescued cat wakes him every day by stepping on him, reminding him to be good. Abstract moral supervision becomes a concrete cat.',
      },
      {
        zh: '自私地活着',
        en: 'living selfishly',
        note: '这里不是损人利己，而是先守住“不伤害别人”的底线。它与“为宏大目标牺牲别人”形成对照。',
        noteEn:
          'Not harming others for gain, but first keeping the baseline of “do not hurt others.” It contrasts with sacrificing others for a grand goal.',
      },
    ],
    takeaways: [
      '面对崇高价值，先问“这个价值是谁赋予的、代价由谁承担”。',
      '把宏大词汇换成一个具体的人或一只具体的猫，论证会立刻有重量。',
      '“自私”可以被重新定义：不伤害别人的自保，恰恰是社会运转的底线。',
    ],
    takeawaysEn: [
      'Before a lofty value, ask who assigned it and who bears its cost.',
      'Replace a grand term with a concrete person or cat, and the argument immediately gains weight.',
      '“Selfishness” can be redefined: self-protection that harms no one is the baseline of a functioning society.',
    ],
  },
  {
    slug: '2019-litan-escape-beijing',
    year: 2019,
    title: {
      zh: '北上广，爱来不来',
      en: 'Beijing, Shanghai, Guangzhou: Come If You Want',
    },
    topic: {
      zh: '逃离北上广，是不是更好的选择？',
      en: 'Is escaping Beijing, Shanghai and Guangzhou the better choice?',
    },
    event: {
      zh: '《奇葩说》第六季',
      en: 'I Can I BB, Season 6',
    },
    side: {
      zh: '反方 · 不必逃离',
      en: 'Opposition — no need to escape',
    },
    speaker: { zh: '李诞', en: 'Li Dan' },
    duration: '12:00',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1RTenetEPK/',
    videoLabel: 'Bilibili · BV1RTenetEPK',
    summary:
      '李诞用自己的内蒙古经验拆“田园牧歌”：草原有比麦子还大的蚊子、没有厕所，诗和远方过久了也只是日常。他再拆“逃离”话语：劝你走的人往往自己留在北上广，这更像一场营销阴谋。城市让生活更美好，时代发展得快，才给了你慢下来的权利。',
    summaryEn:
      'Li uses his own Inner Mongolian childhood to dismantle the pastoral idyll: mosquitoes as big as wheat, no toilets, and poetry grows ordinary when you live in it. Then he dismantles the “escape” discourse: those urging you to leave usually stay in the big cities themselves — it looks like a marketing conspiracy. Cities make life better; only because the times move fast do you have the right to slow down.',
    tags: ['辩论', '奇葩说', '李诞', '2019', '城市', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `现在很流行一个说法，叫逃离北上广，去田园牧歌，去寻找诗和远方。朋友们，我就来自远方，诗和远方我真的过够了。`,
        en: `A saying is popular now: escape Beijing, Shanghai and Guangzhou; go to the pastoral, seek poetry and distant places. Friends, I come from the distant places. I have had enough of poetry and distant places.`,
      },
      {
        time: '02:10',
        zh: `很多人很羡慕，说内蒙人很好啊，大草原，星空下多美啊。你看图片是很美，你知道星空下有多少蚊子吗？内蒙的蚊子就跟麦子差不多大。而且草原上没有厕所，我们从小只能在草原上方便。你蹲那儿方便的时候，不能稳稳地蹲着，得有规律地晃动，这样蚊子不会落到你身上。`,
        en: `Many people envy Inner Mongolians: the grassland, the beauty under the stars. The photos are beautiful — do you know how many mosquitoes are under those stars? Inner Mongolian mosquitoes are about the size of wheat. And there are no toilets on the grassland; since childhood we had to relieve ourselves outdoors. When you squat, you cannot stay still; you have to sway rhythmically so the mosquitoes do not land on you.`,
      },
      {
        time: '06:30',
        zh: `现在老说逃离北上广。宣传逃离北上广的媒体、组织逃离北上广的营销账号，这些人是不是全部都生活在北上广？这是不是太像一个阴谋了？说你们快走，北上广不好；说你怎么不走？哎呀我走我走。谁骗你们钱呢？我就坚守工作岗位。`,
        en: `Everyone talks about escaping the big cities. The media promoting escape, the marketing accounts organizing escape — do they not all live in Beijing, Shanghai and Guangzhou? Does that not look like a conspiracy? They tell you: hurry and leave, the big cities are terrible. You ask: why don’t you leave? Oh, I’m leaving, I’m leaving. Who is taking your money? I will stay right here at my post.`,
      },
      {
        time: '09:20',
        zh: `很多人说时代发展太快了，人心浮躁，想慢下来。我就特别不喜欢这种说法，因为我觉得时代就得发展得快。你仔细想，就是时代发展得快，才给了你慢的权利。你在城市里生活，田园才是牧歌；你只能在田园生活，那就是你一生唯一的歌。`,
        en: `Many say the times move too fast, people are restless, they want to slow down. I dislike that saying, because I think the times must move fast. Think carefully: only because the times move fast do you have the right to slow down. When you live in a city, the countryside is a pastoral song; when you can only live in the countryside, that is the only song of your life.`,
      },
      {
        time: '11:30',
        zh: `是城市让生活更美好。`,
        en: `It is the city that makes life better.`,
      },
    ],
    notes: [
      {
        term: { zh: '田园牧歌', en: 'pastoral idyll' },
        body: '一种把乡村想象成纯净、缓慢、诗意的叙事。李诞用蚊子、厕所、买菜车把这些细节逐一还原，让浪漫想象落回生活成本。',
        bodyEn:
          'A narrative that imagines the countryside as pure, slow and poetic. Li restores the mosquitoes, the lack of toilets, the weekly vegetable truck — details that bring the romance back to the cost of living.',
      },
      {
        term: { zh: '逃离北上广', en: 'escaping the big cities' },
        body: '一个流行口号，背后既有真实的生活压力，也有媒体与营销的流量生意。李诞攻击的不是“想离开的人”，而是“劝你离开却自己不走的人”。',
        bodyEn:
          'A popular slogan backed both by real pressure and by media and marketing traffic. Li attacks not those who want to leave, but those who tell you to leave while staying themselves.',
      },
    ],
    keyPhrases: [
      {
        zh: '诗和远方',
        en: 'poetry and distant places',
        note: '被消费成一种逃离现实的想象。李诞用“我就来自远方”夺回解释权：远方也是日常。',
        noteEn:
          'Consumed as an imagination of escape. Li reclaims it with “I come from the distant places”: the distant is also the everyday.',
      },
      {
        zh: '慢的权利',
        en: 'the right to slow down',
        note: '不是天生拥有，而是快节奏社会提供的余裕。没有城市的高效率，慢生活可能只是没有选择。',
        noteEn:
          'Not innate, but a margin provided by a fast society. Without the city’s efficiency, a slow life may simply be a life without choices.',
      },
      {
        zh: '唯一的歌',
        en: 'the only song',
        note: '对比“牧歌”与“唯一的歌”：前者是选择，后者是被困住。同一个乡村，因退出选项不同而意义相反。',
        noteEn:
          'The “pastoral” versus “the only song”: the first is a choice, the second a trap. The same countryside means the opposite depending on whether you can leave.',
      },
    ],
    takeaways: [
      '拆浪漫叙事，最有效的是具体生活细节，而不是抽象反驳。',
      '追问“劝你的人自己在哪”，可以揭穿话语背后的利益位置。',
      '把“慢”重新定义为“快社会提供的选择权”，价值判断立刻反转。',
    ],
    takeawaysEn: [
      'To dismantle a romantic narrative, concrete details of daily life work better than abstract rebuttal.',
      'Asking where the people advising you actually live exposes the interests behind the discourse.',
      'Redefining “slow” as an option provided by a fast society flips the value judgment at once.',
    ],
  },
  {
    slug: '2018-chen-knowledge',
    year: 2018,
    title: {
      zh: '知识共享，要不要支持',
      en: 'Should Knowledge Be Shared?',
    },
    topic: {
      zh: '如果有一项技术可以让全人类共享知识，要不要支持？',
      en: 'If a technology could let all humanity share knowledge, should we support it?',
    },
    event: {
      zh: '《奇葩说》第五季第 17 期',
      en: 'I Can I BB, Season 5, Episode 17',
    },
    side: {
      zh: '正方 · 支持知识共享',
      en: 'Proposition — support knowledge sharing',
    },
    speaker: { zh: '陈铭', en: 'Chen Ming' },
    duration: '11:28',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1XHkAYCEDv/',
    videoLabel: 'Bilibili · BV1XHkAYCEDv',
    summary:
      '陈铭先把“信息、知识、智慧”拆开：信息是这瓶水现在七度，知识是水在零度结冰，智慧是未来怎么用。知识共享不会抹平价值选择，同一个领域的顶级专家也有抽烟与不抽烟之分。真正被打开的是“眼睛”：建筑学家走进监狱，看见的是通风管道与逃生通道，而不是我们看见的牢房。',
    summaryEn:
      'Chen Ming separates information, knowledge and wisdom: information is that this bottle is seven degrees now; knowledge is that water freezes at zero; wisdom is how to use it in the future. Sharing knowledge does not flatten value choices — top lung specialists still divide over smoking. What it opens is the “eye”: an architect entering a prison sees ventilation shafts and escape routes, not the cells we see.',
    tags: ['辩论', '奇葩说', '陈铭', '2018', '知识', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `信息、知识、智慧是三码事。信息是指这里有一瓶水，它现在七度，是外部的一个客观事实；水在零度的时候会结冰，这是一个知识，是对外部客观规律的归纳和总结；在未来的时间当中，我把什么味道的水冰成什么味道的冰棒，卖给谁，叫做智慧和能力。`,
        en: `Information, knowledge and wisdom are three different things. Information is that this bottle of water is seven degrees now — an external fact. That water freezes at zero is knowledge — an induction and summary of external laws. In the future, turning water of some flavour into ice pops of some flavour and selling them to whom — that is wisdom and ability.`,
      },
      {
        time: '02:40',
        zh: `知识并不会影响到我们的选择。举一个例子，世界上最顶级的肺科专家，有抽烟的，也有不抽烟的。肺科专家到一定的顶级程度，他们对肺部科学了解的知识是相似的，但他们选择不同。有人认为健康在我的爽之上，我不抽烟；有人说我为了快乐，宁愿付出一点点生命时间的代价。这是价值选择。`,
        en: `Knowledge does not determine our choices. The world’s top lung specialists include smokers and non-smokers. At the highest level, their knowledge of pulmonary science is similar, but their choices differ. One says health ranks above pleasure, so I do not smoke; another says for happiness I am willing to pay a little of my lifespan. That is a value choice.`,
      },
      {
        time: '05:10',
        zh: `知识是我们的眼睛。我很年轻的时候看过一部美剧《越狱》，主角 Michael 是个建筑学家。他走进监狱，看到的是通风管道、下水管道、紧急通道，他看到了墙背后所有的东西。我这时候意识到：建筑学家跟我们，因为知识背景和知识框架的不同，看到的是两个不一样的世界。`,
        en: `Knowledge is our eye. When I was young I watched Prison Break; the protagonist Michael is an architect. He enters the prison and sees ventilation ducts, sewage pipes, emergency passages — he sees everything behind the walls. I realized then: because of different knowledge backgrounds and frameworks, the architect and I see two different worlds.`,
      },
      {
        time: '08:20',
        zh: `每一年因为无知会死多少人？消防火灾当中，有多少人不知道消防系统、不知道逃生通道和逃生方法，失去了生命？如果这些知识在一瞬间可以让所有人都知道，我们每一年会少损失多少生命？这是不是一个切实的利好？`,
        en: `How many people die every year because of ignorance? In fires, how many lose their lives because they do not know the fire-safety system, the escape routes, the methods of escape? If all of that knowledge could reach everyone in an instant, how many lives would we save every year? Is that not a concrete good?`,
      },
      {
        time: '10:30',
        zh: `我只希望告诉大家：走到每一个美丽的新世界当中去，而且让身边的生命逝去的越来越少。这样的世界，你们值得拥有。谢谢。`,
        en: `I only want to tell you: walk into every beautiful new world, and let fewer lives around you slip away. Such a world is what you deserve. Thank you.`,
      },
    ],
    notes: [
      {
        term: { zh: '信息／知识／智慧', en: 'information / knowledge / wisdom' },
        body: '陈铭用一瓶水把三个词分开：事实、规律、运用。这个三分法让他可以承认“知识可以共享”，同时保留“智慧不能被芯片替代”。',
        bodyEn:
          'Chen uses a bottle of water to separate fact, law and application. The triad lets him concede that knowledge can be shared while preserving wisdom as something a chip cannot replace.',
      },
      {
        term: { zh: '知识框架', en: 'knowledge framework' },
        body: '不是你知道多少条事实，而是你用什么结构组织它们。框架不同，同一座监狱就会呈现为牢房或通道。',
        bodyEn:
          'Not how many facts you know, but the structure that organizes them. With a different framework, the same prison appears as cells or as passages.',
      },
    ],
    keyPhrases: [
      {
        zh: '眼睛',
        en: 'the eye',
        note: '知识不是仓库，而是视觉。它决定你能看见什么、看不见什么。',
        noteEn:
          'Knowledge is not a warehouse but a way of seeing. It determines what you can and cannot see.',
      },
      {
        zh: '价值选择',
        en: 'value choice',
        note: '同样的知识，不同的人仍然可以选不同的生活。用它反驳“共享知识会统一所有人”的担忧。',
        noteEn:
          'With the same knowledge, different people can still choose different lives. It answers the fear that shared knowledge would make everyone identical.',
      },
      {
        zh: '切实的利好',
        en: 'a concrete good',
        note: '把宏大技术问题落回消防、地震、医疗。知识共享的正当性因此不靠抽象进步，而靠少死多少人。',
        noteEn:
          'It brings a grand technological question back to fire, earthquake and medicine. The justification rests not on abstract progress but on how many deaths are avoided.',
      },
    ],
    takeaways: [
      '先把核心概念拆成两三个层次，再讨论“能不能共享”，会清楚很多。',
      '用“同一知识、不同选择”回应“共享会消灭个性”，比强调多样性更具体。',
      '技术题的落点要回到具体生命，而不是只说“人类会进步”。',
    ],
    takeawaysEn: [
      'Split the core concept into two or three layers before asking whether it can be shared.',
      'Answer “sharing erases individuality” with “same knowledge, different choices”; it is more concrete than praising diversity.',
      'A technology debate should land on concrete lives, not merely “humanity will progress.”',
    ],
  },
  {
    slug: '2018-zhan-knowledge',
    year: 2018,
    title: {
      zh: '知识共享，为什么我反对',
      en: 'Why I Oppose Knowledge Sharing',
    },
    topic: {
      zh: '如果有一项技术可以让全人类共享知识，要不要支持？',
      en: 'If a technology could let all humanity share knowledge, should we support it?',
    },
    event: {
      zh: '《奇葩说》第五季第 17 期',
      en: 'I Can I BB, Season 5, Episode 17',
    },
    side: {
      zh: '反方 · 不支持知识共享',
      en: 'Opposition — do not support knowledge sharing',
    },
    speaker: { zh: '詹青云', en: 'Zhan Qingyun' },
    duration: '6:31',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1MM4m1Q7Wm/',
    videoLabel: 'Bilibili · BV1MM4m1Q7Wm',
    summary:
      '詹青云不反对知识，她反对的是“直接获得知识”的傲慢。芯片替人决定什么是真理，就像把百度百科当成不容置疑的排序；它省掉的是学习与思考的过程。唐僧之所以成为唐僧，不是因为经书，而是因为取经的路。人和知识的关系应是互动，不是服从。',
    summaryEn:
      'Zhan does not oppose knowledge; she opposes the arrogance of acquiring it directly. A chip decides truth for you, like treating Baidu Baike’s ranking as beyond question; what it removes is the process of learning and thinking. Tang Seng became Tang Seng not because of the scriptures but because of the road he walked to fetch them. The relation between people and knowledge should be interaction, not obedience.',
    tags: ['辩论', '奇葩说', '詹青云', '2018', '知识', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `知识只是工具，它再好只是工具，只有人才是目的。`,
        en: `Knowledge is only a tool; however good it is, it is only a tool. Only people are ends.`,
      },
      {
        time: '01:20',
        zh: `这块芯片是由别人替你去决定什么是真理。它和我手中这个手机里的百度百科有什么区别？百度百科是我的工具；可是我一旦相信了它所有的排序都是正确的，它所有的讯息都是真的，它就不是我的工具了，它可能是别人利用你的工具。`,
        en: `This chip lets someone else decide what truth is for you. How is it different from Baidu Baike on the phone in my hand? Baidu Baike is my tool. But once I believe all its rankings are correct and all its information is true, it is no longer my tool; it may be a tool through which others use me.`,
      },
      {
        time: '02:55',
        zh: `使唐僧成为唐僧的，不是经书，是那条取经的路。`,
        en: `What made Tang Seng Tang Seng was not the scriptures, but the road he walked to fetch them.`,
      },
      {
        time: '04:10',
        zh: `我们活在一个资讯爆炸的时代，这个时代考验的恰恰是你从这些知识当中去挑选、辨别、排序的能力。这种能力是我熟能生巧的一种直觉，它是不可以被存进芯片的。`,
        en: `We live in an age of information explosion. What this age tests is precisely your ability to select, distinguish and rank knowledge. That ability is a kind of intuition honed by practice; it cannot be stored in a chip.`,
      },
      {
        time: '05:40',
        zh: `人和知识的关系是互动，不是服从。`,
        en: `The relation between people and knowledge is interaction, not obedience.`,
      },
    ],
    notes: [
      {
        term: { zh: '百度百科式真理', en: 'Baidu-Baike truth' },
        body: '不是指百度百科一定错，而是指“把某个现成排序当成不可质疑的真理”这种态度。芯片只是把这种态度推到了极致。',
        bodyEn:
          'Not that Baidu Baike is necessarily wrong, but the attitude that treats an existing ranking as unquestionable truth. The chip merely pushes that attitude to its limit.',
      },
      {
        term: { zh: '取经的路', en: 'the road of fetching scriptures' },
        body: '《西游记》里经书可以直接交给唐僧，但取经的路不能。詹青云用它区分“结果”与“成为主体的过程”。',
        bodyEn:
          'In Journey to the West the scriptures could have been handed to Tang Seng directly, but the road could not. Zhan uses it to distinguish the result from the process of becoming a subject.',
      },
    ],
    keyPhrases: [
      {
        zh: '工具／目的',
        en: 'tool / end',
        note: '知识是工具，人是目的。一旦工具替人决定目的，主客关系就颠倒了。',
        noteEn:
          'Knowledge is a tool, people are ends. Once the tool decides ends for people, the relation of subject and object is inverted.',
      },
      {
        zh: '挑选与排序',
        en: 'selecting and ranking',
        note: '资讯越多，判断力越重要。芯片给的是答案，拿走的是判断。',
        noteEn:
          'The more information, the more judgment matters. The chip gives answers and takes away judgment.',
      },
      {
        zh: '互动',
        en: 'interaction',
        note: '人与知识互相塑造：人验证知识，知识改变人。服从则是单向接受，主体性消失。',
        noteEn:
          'People and knowledge shape each other: people verify knowledge, knowledge changes people. Obedience is one-way reception, and subjectivity disappears.',
      },
    ],
    takeaways: [
      '技术便利的代价，常常是判断过程被悄悄外包。',
      '用一个经典故事说明“过程不可替代”，比抽象谈主体性更易听懂。',
      '反对一项技术时，先声明自己反对的不是知识本身，而是人与知识的关系。',
    ],
    takeawaysEn: [
      'The price of technological convenience is often the quiet outsourcing of judgment.',
      'A classic story about an irreplaceable process is easier to grasp than abstract talk of subjectivity.',
      'When opposing a technology, first say you oppose not knowledge itself but the relation it creates.',
    ],
  },
  {
    slug: '2017-ma-nursing-home',
    year: 2017,
    title: {
      zh: '父母要去养老院，该不该支持',
      en: 'Should You Support Your Parents’ Move to a Nursing Home?',
    },
    topic: {
      zh: '父母提出要和老伙伴一起去养老院，我该不该支持？',
      en: 'My parents want to move to a nursing home with their old friends. Should I support them?',
    },
    event: {
      zh: '《奇葩说》第四季',
      en: 'I Can I BB, Season 4',
    },
    side: {
      zh: '反方 · 不该轻易支持',
      en: 'Opposition — do not support it too readily',
    },
    speaker: { zh: '马薇薇', en: 'Ma Weiwei' },
    duration: '4:13',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV16a4y1778H/',
    videoLabel: 'Bilibili · BV16a4y1778H',
    summary:
      '马薇薇不否认有些父母真心想去养老院，但她提醒：真心说出的不一定是真话。父母说“不愿麻烦你”，可能正是不想成为负担的体贴；他们像我们报平安一样，把难受藏起来。真正要面对的不是“养老院好不好”，而是那百分之一“老了仍想为自己活”的父母，我们敢不敢尊重。',
    summaryEn:
      'Ma does not deny that some parents genuinely want a nursing home, but she warns: what is said sincerely is not always true. “We don’t want to trouble you” may itself be the tact of not wanting to be a burden; parents hide their discomfort the way we tell them everything is fine. The real question is not whether the home is good, but whether we dare respect the one percent who, even in old age, still want to live for themselves.',
    tags: ['辩论', '奇葩说', '马薇薇', '2017', '亲情', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `我相信我爸不愿意住我家是真心的。可是这种真心，我就这么受了吗？我就这么觉得坦然无愧吗？`,
        en: `I believe my father genuinely does not want to live in my home. But can I simply accept that sincerity? Can I feel completely at ease with it?`,
      },
      {
        time: '01:05',
        zh: `所以有一天他一定会怕麻烦我，说：那我们去住个世界上最好的养老院吧。他一定会像我跟他报平安一样，跟我报平安。`,
        en: `So one day, afraid of troubling me, he will say: let us go to the best nursing home in the world. He will reassure me the way I reassure him that everything is fine.`,
      },
      {
        time: '01:45',
        zh: `真心说出的不一定是真话。`,
        en: `What is said sincerely is not necessarily true.`,
      },
      {
        time: '02:30',
        zh: `有没有一种父母，他们的幸福的源泉没有那么靠近于亲情和孩子？他们在意自己的人生历程。哪怕只有百分之一，那百分之一真心以自由为追逐的老人，提出这个要求的时候，我们应该用什么样的态度去面对？`,
        en: `Are there parents whose happiness does not draw so close to family and children? They care about their own life journey. Even if it is only one percent — when that one percent of old people, who genuinely pursue freedom, make this request, what attitude should we take?`,
      },
      {
        time: '03:30',
        zh: `我做儿女的时候，要求自己做最好的儿女；我做父母的时候，要求自己做最好的父母。所以我绝不在做儿女的时候，期待父母为我做什么。`,
        en: `When I am a child, I demand the best child of myself; when I am a parent, I demand the best parent of myself. So I will never, as a child, expect my parents to do something for me.`,
      },
    ],
    notes: [
      {
        term: { zh: '真心与真话', en: 'sincerity and truth' },
        body: '“真心”是说话时的善意，“真话”是事实本身。父母为了不拖累子女，可能真心地说出一句并非事实的话。',
        bodyEn:
          'Sincerity is the goodwill in the moment of speaking; truth is the fact itself. To avoid burdening their children, parents may sincerely say something that is not true.',
      },
      {
        term: { zh: '报平安', en: 'reassuring someone all is well' },
        body: '中国家庭常见的双向隐瞒：子女在外面受苦说“我很好”，父母在家难受说“我们没事”。马薇薇用它说明“真心”也可能是体贴的伪装。',
        bodyEn:
          'A common two-way concealment in Chinese families: children suffer outside and say “I’m fine”; parents suffer at home and say “we’re fine.” Ma uses it to show that sincerity can also be a caring disguise.',
      },
    ],
    keyPhrases: [
      {
        zh: '坦然无愧',
        en: 'at ease and without guilt',
        note: '马薇薇追问的不是“父母是否真心”，而是“子女能否心安理得地接受这份牺牲”。',
        noteEn:
          'Ma asks not whether the parents are sincere, but whether the children can accept that sacrifice with a clear conscience.',
      },
      {
        zh: '百分之一',
        en: 'one percent',
        note: '大多数父母为子女活，但仍有少数老人想为自己活。政策与伦理不能只按多数人的样子设计。',
        noteEn:
          'Most parents live for their children, but a minority want to live for themselves. Policy and ethics cannot be designed only for the majority.',
      },
      {
        zh: '最好的儿女',
        en: 'the best child',
        note: '把“孝顺”从“替父母决定”改成“先要求自己”。它把主动权放回子女的责任，而不是父母的选择。',
        noteEn:
          'It turns filial piety from “deciding for parents” into “demanding more of oneself.” It puts agency back into the child’s responsibility, not the parent’s choice.',
      },
    ],
    takeaways: [
      '面对“我是为你好”的决定，先分辨对方的真心与事实，别把体贴当成同意。',
      '一个少数群体的正当需求，不能因为“大多数人不这样”就被忽略。',
      '把伦理问题落回“我能要求自己什么”，比要求对方牺牲更有力量。',
    ],
    takeawaysEn: [
      'When someone decides “for your good,” separate sincerity from fact; do not mistake tact for consent.',
      'A minority’s legitimate need cannot be ignored because “most people are not like that.”',
      'Ground an ethical question in “what can I demand of myself,” not in demanding sacrifice from others.',
    ],
  },
];
