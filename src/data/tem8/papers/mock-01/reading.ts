import type { Tem8ReadingB, Tem8ReadingPassage } from '@/lib/tem8/types';

/**
 * Mock Paper 01 · Reading Comprehension.
 *
 * Section A：三篇原创文章，14 道单选（26–39）。
 * Section B：一篇原创文章，8 道简答（40–47），每题 2 分，作答不超过 10 个词。
 */

export const passageOne: Tem8ReadingPassage = {
  id: 'slow-reading',
  title: 'The Case for Slow Reading',
  genre: { zh: '议论文 · 约 560 词', en: 'Argument · c. 560 words' },
  paragraphs: [
    `In the past two decades, reading has been quietly redefined. We read more words than ever — messages, headlines, captions, notifications — but we read them faster and in smaller pieces. A typical screen session is measured in seconds, not hours. The result is a paradox: we are surrounded by text, yet sustained attention to a single text has become unusual.`,
    `A growing body of research suggests that speed has a cost. Comprehension studies distinguish between reading for gist and reading for understanding. The first can be done quickly; the second cannot. When we skim, we recognise words and extract topics, but we often miss the structure of an argument, the qualification that changes its meaning, or the tone that tells us whether the writer is serious.`,
    `Maryanne Wolf, a cognitive neuroscientist, argues that reading is not a natural human ability. The brain has no dedicated reading circuit; it borrows circuits evolved for vision, language, and memory. Those circuits must be trained. Deep reading — the kind that involves inference, analogy, critical analysis, and empathy — is a cultural invention, and like any skill it weakens without practice. Wolf worries less about paper than about the habit of mind that print encouraged: the patience to follow an idea to its end.`,
    `The defence of slow reading is not a defence of elitism or nostalgia. Nobody needs to read a weather forecast slowly. Skimming is appropriate for much of what we encounter, and digital tools have made access to texts easier than at any point in history. The problem is not speed itself but automaticity: when speed becomes the only mode available, when we cannot choose to slow down even when a text deserves it.`,
    `What does slow reading actually require? Time, silence, and a willingness to be bored. The boredom matters. A difficult paragraph often feels dull for the first minute, and the temptation is to leave it. But understanding frequently arrives after that minute, not before. Readers who never tolerate boredom never discover what lies on the other side of it.`,
    `There is also a social dimension. Slow reading is easier when it is shared: a book club, a seminar, a friend who wants to discuss a chapter. Conversation forces us to articulate what we think a text means, and articulation exposes confusion. In this sense, reading slowly is not a private virtue but a collective practice.`,
    `The point is not to abandon the phone or to return to an imagined golden age. It is to keep the ability to choose. A reader who can skim a report in five minutes and also spend an hour on a poem has a wider range of attention than one who can only do the first. In an economy that rewards speed, the capacity to slow down may be the more valuable skill.`,
  ],
  questions: [
    {
      number: 26,
      stem: 'What paradox does the author identify in the first paragraph?',
      options: [
        { key: 'A', text: 'People read more words than before but understand fewer of them.' },
        { key: 'B', text: 'People are surrounded by text yet rarely give sustained attention to one text.' },
        { key: 'C', text: 'Printed books are disappearing faster than anyone expected.' },
        { key: 'D', text: 'Reading speed has doubled without any gain in comprehension.' },
      ],
      answer: 'B',
      explanation: {
        zh: '首段末句就是答案：“surrounded by text, yet sustained attention to a single text has become unusual”。A 项把“理解少”说得过头，文中只说速度有代价。',
        en: 'The last sentence of paragraph 1 states the paradox: “surrounded by text, yet sustained attention to a single text has become unusual.” A overstates the point about comprehension.',
      },
    },
    {
      number: 27,
      stem: 'According to Maryanne Wolf, why is deep reading fragile?',
      options: [
        { key: 'A', text: 'It depends on printed books, which are becoming rarer.' },
        { key: 'B', text: 'It is not an innate ability and has to be trained.' },
        { key: 'C', text: 'It can only be applied to literary texts.' },
        { key: 'D', text: 'It requires knowledge of several foreign languages.' },
      ],
      answer: 'B',
      explanation: {
        zh: '第三段说大脑没有专门的阅读回路，阅读借用其他脑区，“must be trained”；深度阅读是文化发明，不练就会退化。',
        en: 'The passage says the brain has no dedicated reading circuit and that reading “must be trained”; deep reading is a cultural invention that weakens without practice.',
      },
    },
    {
      number: 28,
      stem: 'What does Wolf worry about most?',
      options: [
        { key: 'A', text: 'The decline in sales of printed books' },
        { key: 'B', text: 'The habit of mind that print encouraged' },
        { key: 'C', text: 'The rising cost of digital devices' },
        { key: 'D', text: 'The difficulty of literary language' },
      ],
      answer: 'B',
      explanation: {
        zh: '原文明确说 “Wolf worries less about paper than about the habit of mind that print encouraged”，她担心的是专注跟随一个观点到底的心智习惯。',
        en: 'The text says “Wolf worries less about paper than about the habit of mind that print encouraged”: the patience to follow an idea to its end.',
      },
    },
    {
      number: 29,
      stem: 'What is the author’s view of skimming?',
      options: [
        { key: 'A', text: 'It should be avoided in all circumstances.' },
        { key: 'B', text: 'It suits some texts but is dangerous as the only mode.' },
        { key: 'C', text: 'It is essentially the same as deep reading.' },
        { key: 'D', text: 'It is a skill that cannot be taught.' },
      ],
      answer: 'B',
      explanation: {
        zh: '第四段说“看天气预报不需要慢读”，浏览适合很多材料；问题不在速度本身，而在“自动性”——只剩这一种模式。',
        en: 'Paragraph 4 says skimming is appropriate for much of what we encounter; the problem is “automaticity”, when speed becomes the only mode available.',
      },
    },
    {
      number: 30,
      stem: 'Why does the author discuss boredom?',
      options: [
        { key: 'A', text: 'To argue that slow reading is always boring' },
        { key: 'B', text: 'To show that boredom is a sign of a badly written text' },
        { key: 'C', text: 'To explain that understanding often comes after an initial dull period' },
        { key: 'D', text: 'To suggest that readers should avoid difficult texts' },
      ],
      answer: 'C',
      explanation: {
        zh: '第五段：“A difficult paragraph often feels dull for the first minute... understanding frequently arrives after that minute.” 作者说的是熬过最初的无聊才可能理解。',
        en: 'Paragraph 5: a difficult paragraph “often feels dull for the first minute”, but “understanding frequently arrives after that minute.”',
      },
    },
  ],
};

export const passageTwo: Tem8ReadingPassage = {
  id: 'urban-trees',
  title: 'What Cities Owe Their Trees',
  genre: { zh: '说明文 · 约 540 词', en: 'Expository · c. 540 words' },
  paragraphs: [
    `A mature street tree is one of the cheapest pieces of public infrastructure a city can own. It cools the air, absorbs stormwater, filters dust, and provides shade that can lower surface temperatures by several degrees. It also improves mental health: studies in hospitals and housing estates find that views of greenery speed recovery and reduce stress. Yet the distribution of these benefits is strikingly uneven.`,
    `In most cities, canopy cover follows income. Wealthier neighbourhoods have older trees, wider pavements, and residents with the time and money to water young trees. Poorer districts often have fewer trees, more asphalt, and hotter summers. A study of dozens of American cities found that the difference in canopy cover between rich and poor neighbourhoods could be as large as twenty percentage points. The people most exposed to heat are often the people with the least shade.`,
    `Planting programmes have become popular, but planting is the easy part. A young tree needs water for the first two or three years, protection from vehicles, and pruning. Without maintenance, many saplings die within a decade. Cities that announce ambitious planting targets without funding maintenance are, in effect, buying a photograph rather than an infrastructure.`,
    `There is also a design problem. Trees are often planted in small concrete pits that cannot hold enough soil or water. Their roots lift pavements, and the damage becomes an argument for removing them. Species choice matters too: a city that plants a single species creates a uniform landscape that is vulnerable to disease. Diversity is not an aesthetic preference; it is risk management.`,
    `The result can be green gentrification. When a neighbourhood gains parks and trees, property values rise, and long-standing residents may be priced out. The improvement becomes a mechanism of exclusion. Planners who ignore this are not merely naive; they are redistributing a public good to those who already have the most.`,
    `What would a better policy look like? First, treat trees as infrastructure with a maintenance budget, not as decoration with a planting target. Second, prioritise neighbourhoods with the least canopy, not the loudest residents. Third, involve the people who live there: community stewardship, training, and paid care work keep trees alive and keep benefits local. Finally, measure survival, not just planting. A city should publish how many trees are still alive five years later.`,
    `None of this is glamorous. A tree does not announce itself like a new bridge. But the quiet work of shade, water, and patience is one of the ways a city shows whether it cares about the people who will still be there in thirty years.`,
  ],
  questions: [
    {
      number: 31,
      stem: 'What does the author say about the benefits of urban trees?',
      options: [
        { key: 'A', text: 'They are limited to cooling and shade.' },
        { key: 'B', text: 'They are numerous but unevenly distributed.' },
        { key: 'C', text: 'They are too expensive for poorer cities to provide.' },
        { key: 'D', text: 'They are mainly psychological rather than physical.' },
      ],
      answer: 'B',
      explanation: {
        zh: '首段列举降温、蓄水、滤尘、心理健康等多重好处，最后一句转折：“Yet the distribution of these benefits is strikingly uneven.”',
        en: 'Paragraph 1 lists many benefits, then turns: “Yet the distribution of these benefits is strikingly uneven.”',
      },
    },
    {
      number: 32,
      stem: 'What did the study of American cities find?',
      options: [
        { key: 'A', text: 'Wealthier neighbourhoods have older residents.' },
        { key: 'B', text: 'The canopy gap between rich and poor areas can reach twenty percentage points.' },
        { key: 'C', text: 'Poorer neighbourhoods have more trees than expected.' },
        { key: 'D', text: 'Planting programmes have failed in every city studied.' },
      ],
      answer: 'B',
      explanation: {
        zh: '第二段给出具体数据：“the difference in canopy cover... could be as large as twenty percentage points”。',
        en: 'Paragraph 2 gives the figure: the difference in canopy cover “could be as large as twenty percentage points.”',
      },
    },
    {
      number: 33,
      stem: 'Why do many newly planted trees die?',
      options: [
        { key: 'A', text: 'They are planted in the wrong season.' },
        { key: 'B', text: 'They receive too much water from residents.' },
        { key: 'C', text: 'They are not maintained during their first years.' },
        { key: 'D', text: 'They are attacked by a new insect species.' },
      ],
      answer: 'C',
      explanation: {
        zh: '第三段说幼树前两三年需要浇水、防车、修剪，“Without maintenance, many saplings die within a decade.”',
        en: 'Paragraph 3: young trees need water, protection and pruning; “without maintenance, many saplings die within a decade.”',
      },
    },
    {
      number: 34,
      stem: 'What does “green gentrification” refer to in the passage?',
      options: [
        { key: 'A', text: 'Wealthy residents moving to green suburbs' },
        { key: 'B', text: 'Tree planting raising property values and pushing out existing residents' },
        { key: 'C', text: 'Cities selling public parks to property developers' },
        { key: 'D', text: 'The spread of invasive plant species in poor districts' },
      ],
      answer: 'B',
      explanation: {
        zh: '第五段定义：社区获得公园和树木后房价上涨，老住户可能被挤出，改善反而成了排斥机制。',
        en: 'Paragraph 5: when a neighbourhood gains parks and trees, property values rise and long-standing residents may be priced out.',
      },
    },
    {
      number: 35,
      stem: 'Which policy does the author recommend?',
      options: [
        { key: 'A', text: 'Planting as many trees as possible in the shortest time' },
        { key: 'B', text: 'Choosing a single fast-growing species for uniformity' },
        { key: 'C', text: 'Funding maintenance and publishing survival rates' },
        { key: 'D', text: 'Replacing pavements with grass everywhere' },
      ],
      answer: 'C',
      explanation: {
        zh: '末段政策建议包括维护预算、优先少树社区、社区参与，以及“measure survival, not just planting”，并公布五年存活率。',
        en: 'The policy paragraph calls for maintenance budgets, prioritising low-canopy areas, community involvement, and measuring “survival, not just planting.”',
      },
    },
  ],
};

export const passageThree: Tem8ReadingPassage = {
  id: 'reputation-trap',
  title: 'The Reputation Trap in Science',
  genre: { zh: '议论文 · 约 500 词', en: 'Argument · c. 500 words' },
  paragraphs: [
    `Science is often described as a self-correcting system. A claim is published, other researchers test it, and false claims are eventually discarded. The description is noble, but it assumes that the incentives of science reward correction. Often they do not.`,
    `Academic careers are built on publications. Hiring committees count papers, funders count outputs, and journals compete for attention. The result is a system that rewards novelty and speed. A study that confirms an existing finding is hard to publish; a study that overturns it is exciting. A careful replication, which may take months, is often dismissed as unoriginal. Meanwhile, a surprising result can be published quickly and cited widely, even if it later fails to replicate.`,
    `This is the context of the replication crisis. When researchers attempted to reproduce dozens of well-cited findings in psychology and medicine, success rates were lower than anyone expected. The problem was not necessarily fraud. It was a system that rewarded positive results and punished negative ones, that allowed flexible analysis, and that rarely required data to be shared.`,
    `Reformers have proposed several fixes. Pre-registration asks researchers to state their hypotheses and analysis plans before collecting data, so that they cannot quietly change the question after seeing the results. Registered reports go further: a journal reviews the design before the study begins and promises to publish the result whatever it is. This removes the incentive to chase an exciting finding.`,
    `Data sharing and open code make errors easier to detect. But they also impose costs on researchers who are already stretched. And they do not address the deeper problem: prestige. A registered report in a modest journal may be better science than a flashy paper in a famous one, but the job market does not always know the difference.`,
    `Some universities have begun to change the criteria for promotion, valuing reproducibility, mentoring, and public engagement alongside publications. These experiments are promising, but they are fragile. They depend on senior scientists who are willing to spend their own prestige on a different definition of success.`,
    `The lesson is not that individual scientists are dishonest. Most are not. The lesson is that good intentions are not enough when the reward system points in the other direction. If we want science to correct itself, we have to build institutions that make correction a career advantage rather than a career risk.`,
  ],
  questions: [
    {
      number: 36,
      stem: 'What does the academic reward system encourage, according to the passage?',
      options: [
        { key: 'A', text: 'Collaboration between universities' },
        { key: 'B', text: 'Novelty and speed rather than reliability' },
        { key: 'C', text: 'The teaching of statistics to young researchers' },
        { key: 'D', text: 'Public engagement and mentoring' },
      ],
      answer: 'B',
      explanation: {
        zh: '第二段：“a system that rewards novelty and speed”，证实既有发现的文章难发，重复研究被视为“unoriginal”。',
        en: 'Paragraph 2: “a system that rewards novelty and speed”; confirmatory work is hard to publish and replication is “dismissed as unoriginal.”',
      },
    },
    {
      number: 37,
      stem: 'Why are replication studies difficult to publish?',
      options: [
        { key: 'A', text: 'They require more funding than original studies.' },
        { key: 'B', text: 'They are often considered unoriginal.' },
        { key: 'C', text: 'They are usually based on fraudulent data.' },
        { key: 'D', text: 'They take less time than the original studies.' },
      ],
      answer: 'B',
      explanation: {
        zh: '原文说 “A careful replication... is often dismissed as unoriginal”，原因不是经费或造假，而是被认为没有新意。',
        en: 'The passage says “a careful replication... is often dismissed as unoriginal.” The obstacle is perceived novelty, not funding or fraud.',
      },
    },
    {
      number: 38,
      stem: 'What is a registered report?',
      options: [
        { key: 'A', text: 'A report registered with a government agency' },
        { key: 'B', text: 'A study whose design is reviewed before data collection and accepted for publication whatever the result' },
        { key: 'C', text: 'A paper published only after another team replicates it' },
        { key: 'D', text: 'A report written jointly by a committee of journals' },
      ],
      answer: 'B',
      explanation: {
        zh: '第四段定义：期刊在研究开始前审设计，并承诺无论结果如何都发表，从而消除追逐“惊人发现”的动机。',
        en: 'Paragraph 4: a journal reviews the design before the study begins and “promises to publish the result whatever it is.”',
      },
    },
    {
      number: 39,
      stem: 'What is the author’s main argument?',
      options: [
        { key: 'A', text: 'Scientists who commit fraud should be punished more severely.' },
        { key: 'B', text: 'Most individual scientists are dishonest.' },
        { key: 'C', text: 'Institutions must make correction a career advantage.' },
        { key: 'D', text: 'Replication matters less than novelty in a competitive field.' },
      ],
      answer: 'C',
      explanation: {
        zh: '末段点题：问题不在个人品德，而在奖励制度；“make correction a career advantage rather than a career risk”。',
        en: 'The final paragraph: the problem is not individual dishonesty but incentives. We must “make correction a career advantage rather than a career risk.”',
      },
    },
  ],
};

export const sectionB: Tem8ReadingB = {
  title: 'Why Handwriting Still Matters',
  instruction: {
    zh: '阅读下面的文章，然后用不超过 10 个词回答 40–47 题。答案必须依据原文，可以改写措辞，但不得整句照抄超过十个词。',
    en: 'Read the passage and answer questions 40–47 in NO MORE THAN TEN WORDS. Base each answer on the passage; you may paraphrase, but do not copy more than ten consecutive words.',
  },
  paragraphs: [
    `Every few years, a new study announces the death of handwriting. Keyboards are faster, more legible, and more portable. Why should anyone spend time forming letters by hand? The question seems settled, but the research is more interesting than the headline.`,
    `In 2014, psychologists Pam Mueller and Daniel Oppenheimer asked students to take notes on a lecture, either by hand or on a laptop. The laptop group recorded more words. The longhand group, however, performed better on questions that required understanding rather than recall. The researchers argued that handwriting forces note-takers to select and summarise: you cannot write every word, so you must decide what matters. Laptop users, by contrast, tend to transcribe verbatim and think less.`,
    `The finding became famous, and like many famous findings it was oversimplified. Follow-up studies have produced mixed results. Sometimes handwriting helps; sometimes it does not. The advantage depends on the task, the material, and what students do with their notes. Handwriting is not a magic spell. It is a constraint, and constraints can be useful or merely inconvenient.`,
    `There is stronger evidence in early education. Learning to write letters by hand seems to support learning to read. Forming a letter activates motor and visual areas of the brain at the same time, linking the shape of a letter to the movement that produces it. Children who practise handwriting may find it easier to recognise letters later. The effect is modest, but it is consistent.`,
    `What about memory? Writing by hand is slower, and slowness can be an advantage. When we write a sentence by hand, we spend more time with it. The extra time may help us elaborate, connect the sentence to what we already know, and remember it. But this only works if we are actually thinking while we write. Copying a passage mindlessly is no better than typing it mindlessly.`,
    `The debate often turns into a false choice. Banning laptops is not a serious solution for a university lecture, and romanticising the fountain pen will not improve anyone’s essay. Different tools suit different tasks. A student reviewing for an exam might benefit from handwritten summaries; a journalist writing a first draft may need a keyboard. The question is not which tool is superior but which tool fits the work.`,
    `Something is lost when handwriting disappears, and it is not merely nostalgia. A handwritten letter carries the trace of a particular person: the pressure of the pen, the uneven spacing, the crossed-out word. A signature is a legal mark and a personal one. Handwriting is slow, and slowness leaves room for deliberation. In a world of instant messages, that room is worth protecting.`,
    `The sensible conclusion is neither to abandon the keyboard nor to fetishise the pen. It is to keep handwriting as one of the tools we can use, and to teach children to use it well. A person who can write by hand and type on a screen has more choices than one who can do only one. In the end, the hand is not competing with the machine; it is competing with forgetfulness.`,
  ],
  questions: [
    {
      number: 40,
      question: 'What did Mueller and Oppenheimer find about the laptop note-takers?',
      maxWords: 10,
      answers: [
        'They recorded more words but understood less',
        'They wrote more words but performed worse on understanding',
        'They transcribed more and processed less deeply',
      ],
      explanation: {
        zh: '第二段：笔记本组记下的词更多，但在需要理解而非回忆的题目上表现更差。',
        en: 'Paragraph 2: the laptop group recorded more words but performed worse on questions requiring understanding rather than recall.',
      },
    },
    {
      number: 41,
      question: 'Why did the longhand group understand more, according to the researchers?',
      maxWords: 10,
      answers: [
        'Handwriting forced them to select and summarise',
        'They had to decide what mattered',
        'Writing by hand made them select key ideas',
      ],
      explanation: {
        zh: '研究者认为手写迫使记笔记的人筛选和概括，因为不可能逐字记下所有内容。',
        en: 'The researchers argued that handwriting “forces note-takers to select and summarise” because they cannot write every word.',
      },
    },
    {
      number: 42,
      question: 'What do follow-up studies suggest about the advantage of handwriting?',
      maxWords: 10,
      answers: [
        'It depends on the task and material',
        'It depends on the task, material and note use',
        'The results are mixed and depend on context',
      ],
      explanation: {
        zh: '第三段：后续研究结果不一，手写是否占优取决于任务、材料以及学生如何使用笔记。',
        en: 'Paragraph 3: follow-up results are mixed; the advantage “depends on the task, the material, and what students do with their notes.”',
      },
    },
    {
      number: 43,
      question: 'How does forming letters by hand support learning to read?',
      maxWords: 10,
      answers: [
        'It links letter shapes to movements',
        'It links visual and motor representations of letters',
        'It connects a letter’s shape with writing movement',
      ],
      explanation: {
        zh: '第四段：写字同时激活运动与视觉脑区，把字母形状和产生它的动作联系起来。',
        en: 'Paragraph 4: forming a letter activates motor and visual areas, “linking the shape of a letter to the movement that produces it.”',
      },
    },
    {
      number: 44,
      question: 'When does the slowness of handwriting help memory?',
      maxWords: 10,
      answers: [
        'When we think while we write',
        'Only if we are actually thinking while writing',
        'When we elaborate on what we write',
      ],
      explanation: {
        zh: '第五段：慢写只有在“边写边思考”时才有帮助；无意识地抄写和打字一样没有效果。',
        en: 'Paragraph 5: “this only works if we are actually thinking while we write.” Mindless copying is no better than mindless typing.',
      },
    },
    {
      number: 45,
      question: 'What mistaken solution does the author reject?',
      maxWords: 10,
      answers: [
        'Banning laptops or romanticising handwriting',
        'Banning laptops and romanticising the fountain pen',
        'Treating handwriting and typing as rivals',
      ],
      explanation: {
        zh: '第六段说这是“false choice”：禁止笔记本电脑不现实，把钢笔浪漫化也不会提高写作。',
        en: 'Paragraph 6 calls it a “false choice”: banning laptops is not serious, and romanticising the fountain pen will not improve anyone’s essay.',
      },
    },
    {
      number: 46,
      question: 'What does the author recommend?',
      maxWords: 10,
      answers: [
        'Use each tool for the task it suits',
        'Keep handwriting as one useful tool',
        'Choose the tool that fits the work',
      ],
      explanation: {
        zh: '末段建议保留手写这一工具，并教孩子用好它；关键不是哪种工具更优越，而是哪种适合当前任务。',
        en: 'The conclusion: keep handwriting as one of the tools we can use and teach children to use it well.',
      },
    },
    {
      number: 47,
      question: 'What does a handwritten letter preserve?',
      maxWords: 10,
      answers: [
        'The trace of a particular person',
        'The marks of an individual hand',
        'A person’s individual trace and deliberation',
      ],
      explanation: {
        zh: '第七段：手写信保留“某个特定的人的痕迹”——笔压、不均匀的字距、划掉的词。',
        en: 'Paragraph 7: a handwritten letter “carries the trace of a particular person”: pen pressure, uneven spacing, crossed-out words.',
      },
    },
  ],
};
