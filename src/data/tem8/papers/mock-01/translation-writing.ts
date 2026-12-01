import type { Tem8Translation, Tem8Writing } from '@/lib/tem8/types';

/** Mock Paper 01 · Translation & Writing。 */

export const translation: Tem8Translation = {
  source: '中国园林讲究“虽由人作，宛自天开”。造园者以有限的空间营造无限的意境：一池清水、几块湖石、一段曲廊，便能让人联想到山川湖海。园林不仅是居住之所，也是文人寄托情怀、修身养性的地方。今天，当我们走进这些古老的园林，仍能感受到古人对自然的敬畏与对生活的热爱。这种融自然于人居的智慧，至今仍影响着中国的城市与建筑。',
  instruction: {
    zh: '将下面这段中文译成英文。译文应忠实原意、语言通顺得体，不必逐字对应。',
    en: 'Translate the following passage from Chinese into English. Your translation should be faithful, fluent and appropriate in tone; literal word-for-word rendering is not required.',
  },
  reference: `Chinese gardens are guided by the principle that, though made by human hands, they should appear as if created by nature itself. Their designers use limited space to evoke an infinite world: a pool of clear water, a few rocks from the lake, and a winding corridor are enough to bring mountains, rivers, lakes and seas to mind. A garden is not only a dwelling but also a place where scholars gave expression to their feelings and cultivated their character. Today, as we walk through these ancient gardens, we can still sense the reverence for nature and the love of life that shaped them. This wisdom of integrating nature into human habitation continues to influence Chinese cities and architecture.`,
  notes: [
    {
      zh: '“虽由人作，宛自天开”是总纲，不能逐字硬译。用 though made by human hands, they should appear as if created by nature itself，把让步关系和比喻都保留下来。',
      en: 'The opening maxim carries the whole argument of the passage. A concessive clause plus “as if” preserves both the human making and the natural appearance.',
    },
    {
      zh: '“意境”不是 mood，而是读者被唤起的一整个想象世界，可译作 an infinite world / imaginative world；冒号后的三个意象是它的具体化。',
      en: '“意境” is not merely mood; it is an imagined world evoked in the reader. “An infinite world” followed by the three images makes it concrete.',
    },
    {
      zh: '“湖石”指园林中叠山用的石头，可作 rocks from the lake 或 Taihu rocks；不必解释成 limestone。',
      en: '“湖石” refers to the rocks used in garden rockeries: “rocks from the lake” or “Taihu rocks” is enough.',
    },
    {
      zh: '“寄托情怀、修身养性”是两个并列动作，英文用 gave expression to their feelings and cultivated their character，避免把“情怀”译成 emotion 而丢失文人色彩。',
      en: 'The two parallel actions are rendered as “gave expression to their feelings and cultivated their character”, keeping the scholarly register.',
    },
    {
      zh: '中文一逗到底，英文要按意群断句：原则一句、造园手法一句、园林功能一句、今日感受一句、影响一句。',
      en: 'Chinese allows long comma-linked sentences; English needs boundaries: principle, design method, function, present experience, legacy.',
    },
  ],
};

export const writing: Tem8Writing = {
  prompt: `Some commentators argue that the ability to sustain deep attention is becoming the defining skill of our age. Others insist that constant connectivity has permanently changed how we think, and that nostalgia for deep focus is misplaced.

Write an essay of about 300 words in which you discuss this issue and give your own view.`,
  instruction: {
    zh: '按题目要求写一篇不少于 300 词的议论文。观点要明确，论证要充分，结构要清楚，语言要得体。',
    en: 'Write an essay of no fewer than 300 words on the topic above. State your view clearly, support it with reasons and examples, and organise your ideas coherently.',
  },
  minWords: 300,
  sample: `Every generation has worried that new media would ruin the young. Socrates feared that writing would weaken memory; parents feared television; teachers now fear the smartphone. The pattern should make us sceptical of panic. Yet scepticism is not the same as complacency, and the evidence on attention deserves a closer look.

The concern is not that we are distracted — humans have always been distracted — but that distraction has become the default. A phone offers a reward every few seconds: a message, a like, a headline. The brain learns to expect interruption, and sustained thought begins to feel uncomfortable. Neil Postman warned that a culture saturated with entertainment would find serious argument boring; his warning reads differently in the age of infinite scroll.

However, the claim that deep attention is doomed is too strong. Attention is trainable. Readers who practise long-form reading recover the ability within weeks; meditation, walks without headphones, and handwritten notes all help. The problem is not that our brains have changed; it is that our environments reward fragmentation. Environments can be redesigned.

Universities, for example, can protect lecture time from notifications, and workplaces can establish hours without meetings or messages. Individuals can create small rituals: a phone in another room, a book on the desk, a fixed hour for deep work. These are not heroic acts. They are ordinary forms of self-government.

There is also a collective dimension. If attention is a skill, it is a public good, like literacy. A society that only rewards speed will produce people who can react but not reflect. A society that values reflection will build schools, libraries and workplaces where reflection is possible.

In the end, I do not believe we have lost the capacity for deep attention. We have allowed it to become optional. The task is to make it a choice we can still make — and to remember that the ability to concentrate is not nostalgia; it is freedom.`,
  outline: [
    {
      zh: '开头：承认“新媒介恐慌”有历史规律，但指出这次的不同——分心成了默认状态。',
      en: 'Introduction: acknowledge the long history of media panics, then name what is different — distraction has become the default.',
    },
    {
      zh: '第二段：解释机制（即时奖励、期待中断），引用 Postman，说明为什么“深度思考”变难。',
      en: 'Body 1: explain the mechanism — instant rewards, learned expectation of interruption — and use Postman to frame the stakes.',
    },
    {
      zh: '第三段：反驳“大脑已毁”的宿命论；注意力可训练，环境才是关键变量。',
      en: 'Body 2: reject the fatalistic claim; attention is trainable and environments are the key variable.',
    },
    {
      zh: '第四段：给出可操作层面（学校、职场、个人仪式），让论点落地。',
      en: 'Body 3: move from diagnosis to practice — schools, workplaces and personal rituals.',
    },
    {
      zh: '第五段：把注意力提升为公共品，与识字率类比，增加论证高度。',
      en: 'Body 4: raise attention to a public good, comparing it with literacy.',
    },
    {
      zh: '结尾：回到“不是失去能力，而是让它变成可选项”，以 freedom 收束。',
      en: 'Conclusion: the capacity is not lost, only made optional; end on freedom.',
    },
  ],
  bandGuide: [
    {
      score: '18–20',
      description: {
        zh: '完全回应题目，立场清楚；结构完整、衔接自然；词汇与句式丰富，偶有小错不影响表达。',
        en: 'Fully addresses the task with a clear position; well organised and cohesive; varied vocabulary and syntax; only minor slips.',
      },
    },
    {
      score: '15–17',
      description: {
        zh: '回应题目，观点明确；结构合理；语言基本准确，有一些错误但意思清楚。',
        en: 'Addresses the task with a clear view; sound organisation; generally accurate language with some errors that do not obscure meaning.',
      },
    },
    {
      score: '12–14',
      description: {
        zh: '只部分回应题目；论证较单薄或重复；句子结构单一，错误较多但大体可读。',
        en: 'Only partly addresses the task; thin or repetitive development; limited range; noticeable errors but broadly readable.',
      },
    },
    {
      score: '0–11',
      description: {
        zh: '偏离题目或篇幅明显不足；结构混乱；错误密集，影响理解。',
        en: 'Off-topic or far below the required length; disorganised; dense errors that impede understanding.',
      },
    },
  ],
};
