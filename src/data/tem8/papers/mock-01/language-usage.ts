import type { Tem8LanguageUsage } from '@/lib/tem8/types';

/**
 * Mock Paper 01 · Language Usage（改错）。
 *
 * 10 行，每行恰好一处语病；以「替换 / 增加 / 删除一个词」的方式改正。
 * 第 48 行是增加冠词，其余为替换，和正式试卷的操作类型一致。
 */

export const languageUsage: Tem8LanguageUsage = {
  title: 'The Quiet Revolution of the Repair Café',
  instruction: {
    zh: '下面短文中有 10 处语言错误，每行最多一处。请按“增加一个词 / 删去一个词 / 改变一个词”三种方式改正。在输入框中写出改正后的词；如果是增加，直接写要增加的词；如果是删除，填 delete。',
    en: 'The following passage contains ten errors, one in each numbered line. Correct each error by adding, deleting, or changing ONE word. Type the corrected word in the box; for an addition, type the word to be added; for a deletion, type delete.',
  },
  intro: 'The repair café movement began in Amsterdam in 2009. Today, thousands of volunteers around the world help people fix broken objects instead of throwing them away.',
  lines: [
    {
      number: 48,
      text: 'Since then, movement has spread rapidly across Europe and beyond.',
      fix: 'insert',
      answers: ['the'],
      explanation: {
        zh: 'movement 在此特指前文提到的 repair café movement，需要定冠词 the。',
        en: 'The definite article is needed: “the movement” refers back to the repair café movement already mentioned.',
      },
    },
    {
      number: 49,
      text: 'Most repair cafés are run by volunteers, who offer their skills free of charge and rely in small donations to pay for tools and rent.',
      fix: 'replace',
      answers: ['on'],
      explanation: {
        zh: 'rely on 是固定搭配，表示“依靠”。',
        en: 'The fixed collocation is “rely on”, not “rely in”.',
      },
    },
    {
      number: 50,
      text: 'The events are not only about saving money; they also help to reduce the number of waste that ends up in landfill.',
      fix: 'replace',
      answers: ['amount'],
      explanation: {
        zh: 'waste 是不可数名词，用 the amount of waste；the number of 接可数名词复数。',
        en: '“Waste” is uncountable, so it takes “the amount of”; “the number of” is used with plural countable nouns.',
      },
    },
    {
      number: 51,
      text: 'A recent survey found that nearly two-thirds of the items brought to repair cafés were successfully fixed, which is a remarkable high rate considering the limited resources.',
      fix: 'replace',
      answers: ['remarkably'],
      explanation: {
        zh: '修饰形容词 high 要用副词 remarkably，不能用形容词 remarkable。',
        en: 'The adjective “high” is modified by an adverb: “a remarkably high rate”.',
      },
    },
    {
      number: 52,
      text: 'Volunteers say the most rewarding part of the work is not the repair itself but the conversation with people which have never learned to mend anything.',
      fix: 'replace',
      answers: ['who'],
      explanation: {
        zh: '先行词是 people，指人，关系代词应用 who，不能用 which。',
        en: 'The antecedent is “people”, so the relative pronoun should be “who”, not “which”.',
      },
    },
    {
      number: 53,
      text: 'The movement also challenges a culture of disposal: many objects are designed in ways that make them difficult or expensive to repair, and consumers often have no choice but replacing them.',
      fix: 'replace',
      answers: ['to replace'],
      explanation: {
        zh: 'have no choice but to do 是固定结构，but 后接带 to 的不定式。',
        en: 'The structure is “have no choice but to do”; the infinitive with “to” is required.',
      },
    },
    {
      number: 54,
      text: 'Some manufacturers have responded by making spare parts more wide available, although others remain reluctant to share repair manuals or diagnostic software.',
      fix: 'replace',
      answers: ['widely'],
      explanation: {
        zh: '修饰形容词 available 要用副词 widely，构成 more widely available。',
        en: 'The adjective “available” needs the adverb “widely”: “more widely available”.',
      },
    },
    {
      number: 55,
      text: 'Critics argue that repair cafés cannot solve the problem on their own, and that governments should introduces laws requiring products to be more durable.',
      fix: 'replace',
      answers: ['introduce'],
      explanation: {
        zh: '情态动词 should 后接动词原形，应为 introduce。',
        en: 'After the modal “should”, the base form “introduce” is required.',
      },
    },
    {
      number: 56,
      text: 'Yet the movement’s success suggests that small-scale action, when it is repeated in thousand of communities, can change how people think about the things they own.',
      fix: 'replace',
      answers: ['thousands'],
      explanation: {
        zh: '表示“数以千计的”用固定短语 thousands of，thousand 要用复数。',
        en: 'The fixed expression is “thousands of”; “thousand” must be plural.',
      },
    },
    {
      number: 57,
      text: 'For anyone who have ever thrown away a favourite jumper because of a broken zip, the repair café offers something more than a practical service: it offers a sense of possibility.',
      fix: 'replace',
      answers: ['has'],
      explanation: {
        zh: 'anyone 是单数，定语从句的谓语应与之一致，用 has。',
        en: '“Anyone” is singular, so the relative clause takes “has”.',
      },
    },
  ],
  closing: 'For many people, the repair café is less about saving a toaster than about discovering that things can be mended — and that they can mend them.',
};
