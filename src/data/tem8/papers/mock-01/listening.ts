import type { Tem8ListeningA, Tem8ListeningB } from '@/lib/tem8/types';

/**
 * Mock Paper 01 · Listening Comprehension.
 *
 * 原创讲座与会话，按正式卷面 25 题（15 填空 + 10 选择）编写。
 * 听力原文放在 script 里，作答时默认收起，交卷后展开。
 */

export const sectionA: Tem8ListeningA = {
  title: 'The Science of Awe',
  wordCount: 860,
  instruction: {
    zh: '本部分为讲座填空。录音只播放一遍；听的时候可以做笔记，听完后用两分钟整理笔记，再用十分钟完成 15 个填空。每个空只填一个词。',
    en: 'In this section you will hear a mini-lecture ONCE ONLY. While listening, take notes. After the lecture you will have two minutes to check your notes and ten minutes to complete the gap-filling task. Use ONE WORD for each blank.',
  },
  noteTitle: 'The Science of Awe',
  rows: [
    { lead: 'I. What Awe Is', cells: [] },
    { lead: 'A. Definition', cells: ['The response to something perceived as vast'] },
    { lead: 'B. Two core features', cells: [] },
    { lead: '1. Perceived vastness', cells: ['Physical, temporal, or conceptual'] },
    { lead: '2. Need for', cells: [{ blank: 1 }, ' — existing mental frameworks prove inadequate'], depth: 1 },
    { lead: 'C. Not the same as fear', cells: [] },
    { lead: '1. Usually', cells: [{ blank: 2 }, ' rather than threatening'], depth: 1 },
    { lead: '2. When the two are mixed, we speak of “the sublime”', cells: [], depth: 1 },
    { lead: 'II. Sources of Awe', cells: [] },
    { lead: 'A. Nature', cells: ['Night sky, waterfall, storm'] },
    { lead: 'B. Art and music', cells: ['Cathedrals, paintings, symphonies'] },
    { lead: 'C. Ideas', cells: ['A proof that suddenly becomes clear'] },
    { lead: 'D. People', cells: ['Exceptional acts of', { blank: 3 }, ' or selflessness'] },
    { lead: 'III. Effects of Awe', cells: [] },
    { lead: 'A. Body', cells: [] },
    { lead: '1. Reduces inflammation', cells: [], depth: 1 },
    { lead: '2. Lowers levels of the stress hormone', cells: [{ blank: 4 }], depth: 1 },
    { lead: 'B. Mind', cells: [] },
    { lead: '1. Creates the “small', cells: [{ blank: 5 }, '”'], depth: 1 },
    { lead: '2. Makes people feel they have more', cells: [{ blank: 6 }], depth: 1 },
    { lead: 'C. Relationships', cells: [] },
    { lead: '1. Increases generosity and', cells: [{ blank: 7 }, ' behaviour'], depth: 1 },
    { lead: '2. Strengthens connection to a community or cause', cells: [], depth: 1 },
    { lead: 'IV. Why It Works', cells: [] },
    { lead: 'A. Attention', cells: ['Shifts attention away from', { blank: 8 }, ' rumination'] },
    { lead: 'B. Thinking', cells: [] },
    { lead: '1. Encourages a more', cells: [{ blank: 9 }, ' style of thinking'], depth: 1 },
    { lead: '2. May reduce the certainty of our', cells: [{ blank: 10 }], depth: 1 },
    { lead: 'V. How to Practise Awe', cells: [] },
    { lead: 'A. Novelty', cells: ['Take a different route; notice details'] },
    { lead: 'B.', cells: [{ blank: 11 }, ': even a park or the sky helps; open landscapes especially powerful'] },
    { lead: 'C. Collective experience', cells: ['Concerts, ceremonies, festivals'] },
    { lead: 'D. Keep a', cells: [{ blank: 12 }, ' of awe: one moment each week'] },
    { lead: 'VI. Cautions', cells: [] },
    { lead: 'A. Awe can be', cells: [{ blank: 13 }, ' by advertising and political rallies'] },
    { lead: 'B. Awe of powerful people may reduce', cells: [{ blank: 14 }, ' thinking'] },
    { lead: 'C. Awe is not a substitute for', cells: [{ blank: 15 }, ' action'] },
    { lead: 'VII. Conclusion', cells: [] },
    { lead: 'Awe is a basic human capacity, not a luxury', cells: [] },
    { lead: 'In a culture of speed, the ability to be amazed is a valuable skill', cells: [] },
  ],
  blanks: [
    {
      number: 1,
      answers: ['accommodation'],
      explanation: {
        zh: '讲座里说 “the need for accommodation”，指对象无法被现有认知框架容纳，我们需要调整自己的思维。',
        en: 'The lecture names “the need for accommodation”: the object does not fit our existing mental frameworks, so we must adjust them.',
      },
    },
    {
      number: 2,
      answers: ['pleasurable', 'pleasant'],
      explanation: {
        zh: '原文对比敬畏与恐惧：“Awe is typically pleasurable rather than threatening.”',
        en: 'Awe is contrasted with fear: “Awe is typically pleasurable rather than threatening.”',
      },
    },
    {
      number: 3,
      answers: ['courage'],
      explanation: {
        zh: '讲座举的例子是 “exceptional acts of courage or selflessness”。',
        en: 'The lecture gives “exceptional acts of courage or selflessness” as an example.',
      },
    },
    {
      number: 4,
      answers: ['cortisol'],
      explanation: {
        zh: '原文说敬畏能降低压力激素皮质醇（cortisol）的水平。',
        en: 'Awe can lower levels of the stress hormone cortisol.',
      },
    },
    {
      number: 5,
      answers: ['self'],
      explanation: {
        zh: '心理学上的 “small self” 指自我感缩小，但并不是自我贬低。',
        en: 'The “small self” is a reduced sense of self, not a sense of worthlessness.',
      },
    },
    {
      number: 6,
      answers: ['time'],
      explanation: {
        zh: '原文说经历敬畏之后 “time seems to expand”，人们觉得自己拥有的时间更多了。',
        en: 'After an awe-inspiring experience, “time seems to expand”; people feel they have more time available.',
      },
    },
    {
      number: 7,
      answers: ['prosocial'],
      explanation: {
        zh: '原文用 “prosocial behaviour” 指有益于他人的行为。',
        en: 'The lecture uses “prosocial behaviour” for actions that benefit others.',
      },
    },
    {
      number: 8,
      answers: ['negative'],
      explanation: {
        zh: '原文说敬畏把注意力从 “negative rumination”（反复的负面思虑）上移开。',
        en: 'Awe shifts attention away from “negative rumination”, the loop of repetitive self-focused worry.',
      },
    },
    {
      number: 9,
      answers: ['receptive'],
      explanation: {
        zh: '原文说敬畏让人进入 “a more receptive style of thinking”，更愿意接受暂时无法解释的东西。',
        en: 'Awe encourages “a more receptive style of thinking”, accepting that not everything can be explained at once.',
      },
    },
    {
      number: 10,
      answers: ['convictions'],
      explanation: {
        zh: '原文说这 “may reduce the certainty of our convictions”，即削弱我们对既有信念的笃定。',
        en: 'It “may reduce the certainty of our convictions”, making us less sure that our beliefs are complete.',
      },
    },
    {
      number: 11,
      answers: ['nature'],
      explanation: {
        zh: '这一条讲的是自然：哪怕一个小公园或一片天空也有帮助，开阔的景观尤其有效。',
        en: 'This route is nature: even a park or the sky helps, and open landscapes are especially powerful.',
      },
    },
    {
      number: 12,
      answers: ['journal'],
      explanation: {
        zh: '原文建议 “keeping a journal of awe”，每周记下一次让你感到惊奇的时刻。',
        en: 'The lecture recommends “keeping a journal of awe” and writing down one moment of wonder each week.',
      },
    },
    {
      number: 13,
      answers: ['manipulated'],
      explanation: {
        zh: '原文警告 “awe can be manipulated”：广告、政治集会都会刻意制造这种感受。',
        en: 'The lecture warns that “awe can be manipulated” by advertising and political rallies.',
      },
    },
    {
      number: 14,
      answers: ['critical'],
      explanation: {
        zh: '原文说对权势人物的敬畏 “may reduce critical thinking”，甚至鼓励盲从。',
        en: 'Awe of powerful people “may reduce critical thinking” and encourage blind obedience.',
      },
    },
    {
      number: 15,
      answers: ['practical'],
      explanation: {
        zh: '结尾强调敬畏不能代替 “practical action”：对森林感到惊叹并不会自动保护它。',
        en: 'Awe is “not a substitute for practical action”: wonder at a forest does not protect it.',
      },
    },
  ],
  script: [
    {
      text: `Good morning, everyone. Today I want to talk about an emotion that psychologists have studied seriously only in the past twenty years, although writers and artists have celebrated it for centuries. The emotion is awe.`,
    },
    {
      text: `In 2003, psychologists Dacher Keltner and Jonathan Haidt proposed a definition that is still widely used. Awe, they argued, is the response we have when we encounter something that seems vast and that we cannot immediately explain. Two features are essential. The first is perceived vastness. Vastness does not have to be physical: a mountain or an ocean is vast in space, but a long historical span is vast in time, and a bold scientific theory can be vast in concept. The second feature is the need for accommodation. This means that the thing we are looking at does not fit into the mental frameworks we already have. Our ordinary categories fail, and we must adjust our thinking. This is why awe feels both exciting and slightly unsettling.`,
    },
    {
      text: `It is important to distinguish awe from fear. Awe is typically pleasurable rather than threatening. We feel small, but we do not feel endangered. When the two are mixed, we often use another word: the sublime.`,
    },
    {
      text: `Awe has many sources. Nature is the most obvious: a night sky, a waterfall, a storm. Art and music are powerful too; many people report awe in cathedrals, in front of paintings, or during a symphony. Ideas can produce it as well: mathematicians describe a sense of wonder when a proof suddenly becomes clear. And we can feel awe at other people, especially when we witness exceptional acts of courage or selflessness.`,
    },
    {
      text: `The effects of awe have been measured in laboratories, and they are surprisingly broad. First, the body. Studies suggest that awe can reduce inflammation and lower levels of the stress hormone cortisol. Participants who watched stunning nature footage reported feeling calmer, and their bodies showed signs of a healthier stress response.`,
    },
    {
      text: `Second, the mind. Awe produces what researchers call the small self. When we stand under a starry sky, our own problems seem less important. Interestingly, this does not make us feel worthless; it makes us feel part of something larger. People also report that time seems to expand after an awe-inspiring experience, as if they have more time available.`,
    },
    {
      text: `Third, our relationships. Awe increases generosity and what psychologists call prosocial behaviour — actions that benefit others. In one well-known experiment, people who had just looked at tall trees were more likely to help a stranger than people who looked at ordinary objects. Awe also strengthens our sense of connection to a community, a culture, or a cause.`,
    },
    {
      text: `Why should a single emotion have all these effects? One explanation is attention. Awe shifts attention away from negative rumination — the loop of repetitive, self-focused worry. When something vast captures our attention, we stop rehearsing our own concerns. A second explanation is that awe encourages a more receptive style of thinking. We accept that not everything can be explained immediately. This may reduce the certainty of our convictions and make us more willing to learn.`,
    },
    {
      text: `If awe is so beneficial, can we cultivate it? Research suggests that we can, at least to some degree. Novelty is one route. Take a different way home; look closely at a building you pass every day. Nature is another: even a small park or a view of the sky can help, though open landscapes seem to be especially powerful. Collective experiences matter too — concerts, ceremonies, and festivals create awe that is shared, and shared awe seems to bind people together more strongly. Finally, many researchers recommend keeping a journal of awe: write down one moment each week when you felt wonder, and describe why.`,
    },
    {
      text: `I should end with two warnings. First, awe can be manipulated. Advertising, political rallies, and spectacular ceremonies are designed to produce exactly this feeling, and that feeling can make us less critical of what we are being told. Second, awe of powerful people is not always healthy; it may reduce critical thinking and encourage blind obedience. And finally, awe is not a substitute for practical action. Feeling wonder at a forest does not protect it; someone still has to do the work.`,
    },
    {
      text: `So awe is not a luxury or a mysterious extra. It is a basic human capacity, one that shapes our bodies, our minds, and our relationships. In a culture that rewards speed and self-promotion, the ability to stop and be amazed may be one of the most valuable skills we can cultivate. Thank you.`,
    },
  ],
};

export const sectionB: Tem8ListeningB = {
  title: 'An Interview with a Dictionary Editor',
  wordCount: 780,
  instruction: {
    zh: '本部分为会话理解。录音只播放一遍，听完后从 A、B、C、D 四个选项中选出最佳答案。',
    en: 'In this section you will hear an interview. Listen ONCE ONLY and choose the best answer to each of the ten questions.',
  },
  questions: [
    {
      number: 16,
      stem: 'What is the first question Dr. Cole’s team asks about a new word?',
      options: [
        { key: 'A', text: 'Whether young people use it' },
        { key: 'B', text: 'Whether it has appeared in print' },
        { key: 'C', text: 'Whether it will last' },
        { key: 'D', text: 'Whether it can be translated' },
      ],
      answer: 'C',
      explanation: {
        zh: '她明确说：“The first question we ask about a new word is not ‘Is it new?’ but ‘Will it last?’” 关键是词能否留存，而非是否时髦。',
        en: 'She says the first question is not “Is it new?” but “Will it last?” — staying power, not fashion, decides.',
      },
    },
    {
      number: 17,
      stem: 'According to Dr. Cole, why do some words take decades to enter the dictionary?',
      options: [
        { key: 'A', text: 'Editors cannot agree on their spelling.' },
        { key: 'B', text: 'They are used mainly in speech, not in writing.' },
        { key: 'C', text: 'There are too few people who use them.' },
        { key: 'D', text: 'They are considered informal slang.' },
      ],
      answer: 'B',
      explanation: {
        zh: '她说很多词 “live mostly in speech”，缺少书面引文，编辑只能等证据积累。',
        en: 'Many words “live mostly in speech” and leave little written evidence, so editors wait for citations to accumulate.',
      },
    },
    {
      number: 18,
      stem: 'What does Dr. Cole say about the effect of social media?',
      options: [
        { key: 'A', text: 'It has made dictionaries unnecessary.' },
        { key: 'B', text: 'It has slowed down the collection of evidence.' },
        { key: 'C', text: 'It has made regional words disappear.' },
        { key: 'D', text: 'It has speeded up citations but made judgment harder.' },
      ],
      answer: 'D',
      explanation: {
        zh: '她承认社交媒体加快了引文收集，但也让甄别变难，因为材料多且易逝。',
        en: 'Social media has accelerated citations, but also made it harder to separate real language change from a temporary joke.',
      },
    },
    {
      number: 19,
      stem: 'Why does the dictionary include regional words?',
      options: [
        { key: 'A', text: 'To attract readers from those regions' },
        { key: 'B', text: 'To give an accurate and respectful picture of English' },
        { key: 'C', text: 'To replace words from standard English' },
        { key: 'D', text: 'To settle spelling disputes' },
      ],
      answer: 'B',
      explanation: {
        zh: '她说英语是 “a family of varieties”，只记录伦敦或纽约会给出错误图景；收录地方词是准确性问题，也是尊重问题。',
        en: 'English is “a family of varieties”; recording only London or New York gives a false picture. Inclusion is a matter of accuracy and respect.',
      },
    },
    {
      number: 20,
      stem: 'What does Dr. Cole say about removing words from the dictionary?',
      options: [
        { key: 'A', text: 'It happens far more often than people think.' },
        { key: 'B', text: 'It is done whenever a word becomes offensive.' },
        { key: 'C', text: 'It is rare because the historical record keeps words alive.' },
        { key: 'D', text: 'It requires approval from a government committee.' },
      ],
      answer: 'C',
      explanation: {
        zh: '她说删除 “very rarely”；词可能从节略本消失，但历史档案仍然保存它。',
        en: 'Deletion happens “very rarely”; a word may leave an abridged edition, but the historical archive keeps it alive.',
      },
    },
    {
      number: 21,
      stem: 'What is the biggest misconception about dictionary work?',
      options: [
        { key: 'A', text: 'That editors invent new words' },
        { key: 'B', text: 'That a dictionary tells people how they should speak' },
        { key: 'C', text: 'That dictionaries are written by one person' },
        { key: 'D', text: 'That all English words come from Latin' },
      ],
      answer: 'B',
      explanation: {
        zh: '她强调词典是描述性的 “a map, not a rulebook”，不是规定人们该怎么说话。',
        en: 'She stresses the descriptive view: “a dictionary is a map, not a rulebook.”',
      },
    },
    {
      number: 22,
      stem: 'How does the team deal with colourful but false word origins?',
      options: [
        { key: 'A', text: 'They publish a correction on social media.' },
        { key: 'B', text: 'They check letters, legal documents and early printed books.' },
        { key: 'C', text: 'They ask the public to vote on the best story.' },
        { key: 'D', text: 'They remove the word from the dictionary.' },
      ],
      answer: 'B',
      explanation: {
        zh: '她说要查 “letters, legal documents, early printed books”，好故事不等于证据。',
        en: 'She checks “letters, legal documents, early printed books”; a good story is not evidence.',
      },
    },
    {
      number: 23,
      stem: 'What is Dr. Cole’s view of artificial intelligence in lexicography?',
      options: [
        { key: 'A', text: 'It has replaced most human editors.' },
        { key: 'B', text: 'It can sort citations but cannot judge meaning in context.' },
        { key: 'C', text: 'It has made printed dictionaries unnecessary.' },
        { key: 'D', text: 'It has standardized English spelling worldwide.' },
      ],
      answer: 'B',
      explanation: {
        zh: '她说 AI 擅长检索和排序，但无法判断语境中的意义，也无法分辨反讽、地区用法或错误。',
        en: 'AI is useful for sorting and searching, but it cannot judge meaning in context, irony, regional usage, or simple mistakes.',
      },
    },
    {
      number: 24,
      stem: 'What does Dr. Cole enjoy most about her work?',
      options: [
        { key: 'A', text: 'Meeting famous writers at conferences' },
        { key: 'B', text: 'Writing definitions late at night' },
        { key: 'C', text: 'Seeing a word she noticed years ago enter the dictionary' },
        { key: 'D', text: 'Travelling to different English-speaking countries' },
      ],
      answer: 'C',
      explanation: {
        zh: '她以 “doomscrolling” 为例，说看到自己多年前注意到的词最终进入词典，像看孩子长大。',
        en: 'She describes seeing a word she first noticed years ago — “doomscrolling” — finally enter the dictionary, “like watching a child grow up.”',
      },
    },
    {
      number: 25,
      stem: 'What advice does Dr. Cole give to young lexicographers?',
      options: [
        { key: 'A', text: 'Memorize as many words as possible.' },
        { key: 'B', text: 'Avoid social media completely.' },
        { key: 'C', text: 'Specialize in one subject as early as possible.' },
        { key: 'D', text: 'Read widely and keep your curiosity.' },
      ],
      answer: 'D',
      explanation: {
        zh: '她的建议是 “Read widely, and keep your curiosity”，并尽量再学一门外语，不要害怕细节。',
        en: 'Her advice: “Read widely, and keep your curiosity,” learn another language if possible, and do not fear detail.',
      },
    },
  ],
  script: [
    { speaker: 'Interviewer', text: `Dr. Miriam Cole, welcome to the programme.` },
    { speaker: 'Dr. Cole', text: `Thank you. It’s a pleasure.` },
    { speaker: 'Interviewer', text: `You’ve spent more than twenty years editing historical dictionaries. For listeners who imagine a dictionary editor as someone who spends all day deciding whether a word is “real”, what does the job actually involve?` },
    { speaker: 'Dr. Cole', text: `That’s a good place to start. A dictionary is not a committee that decides which words deserve to exist. It is a record of how people actually use language. Our job is to observe, collect evidence, and describe. The first question we ask about a new word is not “Is it new?” but “Will it last?” We want to know whether a word has staying power, not whether it is fashionable this month.` },
    { speaker: 'Interviewer', text: `And how do you decide that?` },
    { speaker: 'Dr. Cole', text: `We look at citations — examples of the word used in context. We need to see it in different kinds of writing, by different authors, over a period of time. A word that appears once in a blog post is not yet a dictionary word. A word that appears in newspapers, novels, technical reports, and letters for ten years is a serious candidate.` },
    { speaker: 'Interviewer', text: `Why do some words take decades to enter?` },
    { speaker: 'Dr. Cole', text: `Because many words live mostly in speech. They are used every day in conversation but rarely written down. Without written evidence, we cannot track them properly. Some words circulate for decades in speech before they appear often enough in print. That is one reason dictionaries sometimes seem slow. They are not ignoring people; they are waiting for the evidence to accumulate.` },
    { speaker: 'Interviewer', text: `Has social media changed the timeline?` },
    { speaker: 'Dr. Cole', text: `Enormously. Social media has accelerated the citation process, because so much informal writing is now public and searchable. A new word can spread around the world in a week. But it has also made our work harder, because there is so much material and so much of it is ephemeral. We have to distinguish a genuine change in the language from a temporary joke.` },
    { speaker: 'Interviewer', text: `Your dictionary is known for including regional words. Why does that matter?` },
    { speaker: 'Dr. Cole', text: `English is not one language with one centre. It is a family of varieties, and each variety has its own history. If we only record the language of London or New York, we give a false picture. Regional words carry local knowledge — farming terms, weather words, food names. Including them is a matter of accuracy, and also of respect.` },
    { speaker: 'Interviewer', text: `Do you ever remove words?` },
    { speaker: 'Dr. Cole', text: `Very rarely. People imagine that dictionaries delete words all the time, perhaps to make room for new ones. In fact, a word that has been recorded once remains in our archive. It may disappear from the abridged edition, but the historical record keeps it alive. Deletion is not a moral judgment; it is a matter of space and audience.` },
    { speaker: 'Interviewer', text: `What is the biggest misconception about your work?` },
    { speaker: 'Dr. Cole', text: `That a dictionary tells people how they should speak. That is the prescriptive view, and it is not what we do. We describe how people do speak. Of course, teachers and examiners may have standards, and that is fine. But a dictionary is a map, not a rulebook.` },
    { speaker: 'Interviewer', text: `How do you deal with false etymologies? There are so many colourful stories about word origins.` },
    { speaker: 'Dr. Cole', text: `We check them against historical records: letters, legal documents, early printed books. A good story is not evidence. Some false etymologies are very old and very charming, and people are disappointed when we correct them. But accuracy matters more than charm.` },
    { speaker: 'Interviewer', text: `What about artificial intelligence?` },
    { speaker: 'Dr. Cole', text: `It is useful for sorting and searching. It can find patterns in millions of citations much faster than we can. But it cannot judge meaning in context, and it cannot decide whether a usage is ironic, regional, or simply a mistake. Those judgments still require a human reader. So AI helps, but it does not replace us.` },
    { speaker: 'Interviewer', text: `What do you enjoy most?` },
    { speaker: 'Dr. Cole', text: `Seeing a word that I first noticed years ago finally enter the dictionary. It feels like watching a child grow up. I remember finding “doomscrolling” in a small forum in 2018; watching it move into mainstream newspapers was oddly satisfying.` },
    { speaker: 'Interviewer', text: `And what advice would you give to a young person who wants to do your job?` },
    { speaker: 'Dr. Cole', text: `Read widely, and keep your curiosity. Learn another language if you can; it makes you notice things about English that monolinguals miss. And don’t be afraid of detail. Lexicography is a craft of small decisions.` },
    { speaker: 'Interviewer', text: `Dr. Cole, thank you very much.` },
    { speaker: 'Dr. Cole', text: `Thank you.` },
  ],
};
