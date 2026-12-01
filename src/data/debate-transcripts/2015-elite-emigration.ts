import type { DebateTranscript } from '@/lib/debate-transcripts/types';

/**
 * 2015 南审辩论预选赛。
 * 辩题：精英移民应该/不应该被谴责。
 * 詹青云为正方结辩：精英移民应该被谴责。
 * 视频为全场录像，发言位于 29:45–33:25。
 */
export const eliteEmigration2015: DebateTranscript = {
  slug: '2015-elite-emigration',
  year: 2015,
  title: {
    zh: '精英移民应该被谴责吗',
    en: 'Should Elite Emigration Be Condemned?',
  },
  topic: {
    zh: '精英移民应该 / 不应该被谴责？',
    en: 'Should elite emigration be condemned?',
  },
  event: {
    zh: '2015 南审辩论预选赛',
    en: '2015 Nanjing Audit University Debate Preliminary',
  },
  side: {
    zh: '正方结辩 · 精英移民应该被谴责',
    en: 'Closing for the proposition — elite emigration should be condemned',
  },
  speaker: {
    zh: '詹青云',
    en: 'Zhan Qingyun',
  },
  duration: '3:40',
  videoUrl: 'https://www.bilibili.com/video/BV1Ut411S7X7/',
  videoLabel: 'Bilibili · BV1Ut411S7X7',
  summary:
    '她不把移民说成单纯的个人选择，而是追问：一个人成为“精英”的资本，从哪里来？如果财富与机会来自一个特殊转型期，而转型的代价被留给无法离开的人，那么“我有钱，所以我有权走”就不是完整的回答。她主张的谴责不是清算坏人，而是要求受益者承认自己与这个社会仍然共进退。',
  summaryEn:
    'She does not treat emigration as a purely personal choice. She asks where the capital of an “elite” comes from. If wealth and opportunity were produced by a particular transition, and the costs of that transition are left to those who cannot leave, then “I have money, so I have the right to go” is not a complete answer. Her condemnation is not a purge of bad people; it is a demand that beneficiaries acknowledge they still share a fate with the society that made them.',
  tags: ['辩论', '詹青云', '双语', '2015', '移民', '社会公平'],
  segments: [
    {
      time: '29:45',
      zh: `我们具体来问一问：在中国的语境下，哪些精英选择移民？每年拿到美国绿卡的八万人里，大约百分之五十四是亲属移民，百分之二十一是政治庇护，百分之十是蓝领技术工人，剩下百分之十才是精英移民。而这百分之十里，八成是用投资移民的方式，一次性付清款项。什么样的人能做到这件事？身家五千万以上的权贵资产阶级。`,
      en: `Let us ask concretely: in the Chinese context, which elites choose to emigrate? Of the 80,000 people who receive US green cards each year, about 54 per cent are family-sponsored, 21 per cent are political asylum, 10 per cent are skilled blue-collar workers, and only the remaining 10 per cent are elite emigrants. Of that 10 per cent, eight in ten emigrate by investment, paying the sum in one go. Who can do that? The propertied elite with assets of fifty million yuan or more.`,
    },
    {
      time: '30:25',
      zh: `对方说，这不过是他们自由的权利：我有钱了，我就可以走，这是我的自由。可对方把一个人成为精英、得到今天的一切，完全看成了个人的东西：我成为精英，是靠我的天赋、我的奋斗。对方没有问一问，在中国特殊的国情之下，这些人怎样成为了精英？他们赶上了改革开放的春风，赶上了国家社会剧烈的转型。十年之间，六千亿国有资产以贱卖的方式给了民营企业家，社会在一夜之间完成两极分化。`,
      en: `The other side says this is simply their right to freedom: I have money, so I may leave; that is my liberty. But they treat becoming an elite, and everything one has today, as entirely personal: I became an elite through my talent and my hard work. They never ask how, under China’s particular conditions, these people became elites. They caught the spring wind of reform and opening, and a dramatic transformation of state and society. Within a decade, 600 billion yuan of state assets were transferred to private entrepreneurs through underpriced sales, and society became polarised overnight.`,
    },
    {
      time: '31:10',
      zh: `对方没有回头看一看，是什么铸就了你的成功。是这个国家把资产贱卖，是贫富迅速拉大，是用粗放的发展方式剥夺了底层劳动者的利益、破坏了环境。这个国家倾其所有，帮助你成为今天的精英。可当改革开放走到这一步，想要转变生产方式、缩小贫富差距、让利还利于社会的时候，这些精英留给社会的回答是什么？是把改革开放造成的后果，留给那些没有富起来的人，留给那些没有能力移民的人去承担。`,
      en: `They never look back at what made their success possible: the underpriced sale of state assets, the rapid widening of wealth, a rough growth model that took from workers at the bottom and damaged the environment. This country gave everything it had to help you become the elite you are today. But now that reform has reached a point where it must change the growth model, narrow the gap and return some gains to society, what answer do these elites give? They leave the consequences of reform to those who did not become rich, to those who cannot emigrate.`,
    },
    {
      time: '31:55',
      zh: `我们今天谴责，不是为了清算这些精英，说你们都是坏人。我们谴责的仅仅是这种逃避的行为。这背后表达的是普通中国人的恐慌：社会发展到今天，这些精英给普通人传递的信号是——这个国家就是这样了，环境已经这样了，四分之三的河流已经不能饮用，二十个污染最严重的城市里有十六个在中国；我们这些精英要走了，再见了，这些问题请你们自己去解决，解决不了就请你们自己承受。`,
      en: `Our condemnation today is not a settling of scores, not a claim that these elites are all bad people. We condemn an act of evasion. Behind it is the anxiety of ordinary Chinese people: as society has developed to this point, the signal these elites send is — this country is finished, the environment is finished, three quarters of the rivers are undrinkable, sixteen of the twenty most polluted cities are in China; we elites are leaving, goodbye, please solve these problems yourselves, and if you cannot, please bear them yourselves.`,
    },
    {
      time: '32:40',
      zh: `反正我是没有受害的：我的孩子可以喝外国的奶粉，我自己可以呼吸外国的新鲜空气。对方说，这些精英在国外也可以投资国内。可中国今天缺的不是这些钱，不是这点外汇，缺的是这些精英留在国内、心系故土、和这个国家共进退的决心和勇气。`,
      en: `After all, I am not the one suffering: my child can drink foreign milk powder, and I can breathe foreign fresh air. The other side says these elites can still invest in China from abroad. But what China lacks today is not that money, not that foreign exchange; it lacks the resolve and courage of these elites to stay, to keep their hearts here, and to share the country’s fortunes.`,
    },
    {
      time: '33:15',
      zh: `我们自己想一想：如果你和我，我们是要扎根中国的。我们在中国用不了某些网站、某些邮箱的时候，我们会觉得这个问题需要解决；没有投票权的时候，我们会觉得需要去争取。可如果今天百分之六十的中国精英，他们的选择都是“我马上就走”，这些问题影响不到我，我还有什么动力和决心替这个社会寻求改变？我们今天的谴责，无非是弱者最后的一点声音：就是因为拦不住你，就想请你回头看看，你的背后还有故土。`,
      en: `Think about it: you and I intend to put down roots in China. When we cannot use certain websites or certain email services here, we feel the problem needs solving; when we lack a vote, we feel rights need to be fought for. But if 60 per cent of China’s elites choose “I am leaving now”, and these problems no longer touch me, what motive or resolve do I have left to seek change for this society? Our condemnation today is the last voice of the weak: because we cannot stop you, we ask you to turn around and see that there is still a homeland behind you.`,
    },
  ],
  notes: [
    {
      term: {
        zh: '“精英”是怎么被制造出来的',
        en: 'How “elites” are produced',
      },
      body:
        '她把“个人奋斗”放回制度背景：改革开放、国有资产处置、粗放增长，都是个人成功的条件。这不是否认努力，而是否认“成功只属于我个人”的叙事。',
      bodyEn:
        'She places “individual effort” back into an institutional context: reform and opening, the disposal of state assets and rough growth were conditions of personal success. This does not deny hard work; it denies the narrative that success belongs to the individual alone.',
    },
    {
      term: {
        zh: '“谴责”不是“清算”',
        en: 'Condemnation is not a purge',
      },
      body:
        '她主动给“谴责”降级：不是把移民者当罪犯，而是对一种“只享受收益、不承担后果”的行为作道德评价。这个区分让反方难以把她的立场打成极端排外。',
      bodyEn:
        'She deliberately lowers the temperature of “condemnation”: it does not treat emigrants as criminals, but morally evaluates a pattern of taking the benefits while refusing the costs. This distinction makes it harder for the other side to paint her as xenophobic or extreme.',
    },
    {
      term: {
        zh: '“共进退”',
        en: 'Sharing the country’s fortunes',
      },
      body:
        '这是全场的价值落点：她要求的不是把钱留下，而是把“改变的动力”留下。精英的离开之所以值得谴责，不仅因为资产外流，更因为它抽走了一个社会自我修复的意愿。',
      bodyEn:
        'This is the value at the centre of the speech: she asks not for money to stay, but for the motive to change to stay. Elite departure matters not only because capital leaves, but because it drains a society’s willingness to repair itself.',
    },
  ],
  keyPhrases: [
    {
      zh: '你有钱就可以走，但你不能假装你的钱和这个社会无关。',
      en: 'You may leave because you have money, but you cannot pretend your money has nothing to do with this society.',
      note: '把“自由迁移”与“财富来源”两个问题分开处理。',
      noteEn: 'It separates the liberty to move from the question of where wealth came from.',
    },
    {
      zh: '这个国家倾其所有，帮助你成为今天的精英。',
      en: 'This country gave everything it had to make you the elite you are today.',
      note: '用“倾其所有”把个人成功改写成社会投资。',
      noteEn: '“Gave everything” recasts personal success as a social investment.',
    },
    {
      zh: '我们谴责的不是坏人，是一种只享受收益、不承担后果的逃避。',
      en: 'We condemn not bad people, but an evasion that takes the benefits and refuses the costs.',
      note: '给道德谴责划边界，避免变成人身攻击。',
      noteEn: 'It draws a boundary around moral condemnation so that it does not become personal attack.',
    },
    {
      zh: '中国缺的不是这点外汇，是留下来共进退的决心。',
      en: 'What China lacks is not this foreign exchange, but the resolve to stay and share its fortunes.',
      note: '把经济问题转成政治共同体问题。',
      noteEn: 'It turns an economic question into a question about political community.',
    },
  ],
  takeaways: [
    '讨论“个人选择”时，先追问选择所依赖的资源是谁提供的。',
    '道德谴责要限定对象：谴责行为模式，不等于把对方人格否定。',
    '用具体数字（绿卡构成、国有资产、污染城市）支撑价值判断，比空谈公平有力。',
    '雅思写作可用：讨论人才外流时，把“个人自由”和“公共投资回报”分开论证。',
  ],
  takeawaysEn: [
    'When a choice is called personal, ask who provided the resources that made it possible.',
    'Moral condemnation should be bounded: condemn a pattern of behaviour, not the whole person.',
    'Concrete numbers — green-card categories, state assets, polluted cities — support a value judgment better than abstract fairness talk.',
    'A useful IELTS move: in an essay on brain drain, separate personal liberty from the return on public investment.',
  ],
};
