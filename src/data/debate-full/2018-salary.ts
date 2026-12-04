import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第五季：高薪不喜欢 vs 低薪很喜欢。詹青云持“低薪很喜欢”。 */
export const salaryFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '詹青云 等', en: 'Zhan Qingyun et al.' },
  duration: '54:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 选高薪不喜欢',
    en: 'Affirmative · choose the high-paying job you dislike',
  },
  negative: {
    zh: '反方 · 选低薪很喜欢',
    en: 'Negative · choose the low-paying job you love',
  },
  summary:
    '正方说，高薪不是虚荣，是选择权：它能让你租得起离公司近的房子、给父母看病、在不喜欢的时候有底气离开；喜欢不能当饭吃。詹青云则说，高薪买走的是你的时间，而时间就是命；一份你讨厌的工作，会在八年里把你变成另一个人。低薪喜欢不是浪漫，是算过命价之后的选择。',
  summaryEn:
    'The affirmative says a high salary is not vanity but optionality: it lets you rent near work, pay for your parents’ treatment, and leave when you stop liking it; passion cannot pay the bills. Zhan Qingyun says a high salary buys your time, and time is life; a job you hate will turn you into another person over eight years. Choosing low pay for love is not romance; it is a choice made after pricing your life.',
  sourceNote: {
    zh: '按《奇葩说》第五季公开视频与节目记录整理。詹青云“钱是人的胆”“高薪买走的是时间”等段落保留原话骨架；正方“选择权”“喜欢不能当饭吃”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 5. Zhan Qingyun’s “money is courage” and “a high salary buys your time” keep their original outline; the affirmative’s “optionality” and “passion cannot pay the bills” are reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '詹青云', '2018', '职业', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方主张：选高薪不喜欢。先说，高薪不是让你买奢侈品，是让你有选择权。你可以租离公司近的房子，不用每天通勤三小时；你可以给父母挂专家号，不用等排期；你可以在老板无理的时候说“我不干了”，因为你卡里有存款。喜欢很重要，可喜欢不能当饭吃。一个人连饭都吃不上，他的喜欢也会变成怨恨。',
      'Thank you. We affirm: choose the high-paying job you dislike. A high salary is not for luxury; it is optionality. You can rent near work instead of commuting three hours; you can get your parents a specialist instead of waiting; you can tell a unreasonable boss “I quit” because you have savings. Passion matters, but passion cannot pay the bills. When a person cannot eat, his passion turns into resentment.',
    ],
    negOpening: [
      '谢谢。我方主张：选低薪很喜欢。对方说，高薪给你选择权。可你有没有算过，高薪买走的是什么？是你的时间。你一天工作十二小时，通勤三小时，剩下的时间只够睡觉。你赚到了钱，可你没有时间花。更可怕的是，一份你讨厌的工作，会在八年里把你变成另一个人：你变得暴躁、麻木、对生活没有期待。到那时，你有钱，但你已经不是那个会喜欢什么的人了。',
      'Thank you. We affirm: choose the low-paying job you love. You say a high salary gives optionality. But have you calculated what it buys? Your time. You work twelve hours, commute three, and have only enough time left to sleep. You earn money, but you have no time to spend it. Worse, a job you hate will turn you into another person over eight years: irritable, numb, without expectation. By then you have money, but you are no longer someone who can love anything.',
    ],
    affCross: [
      turn('aff', '对方说，高薪买走时间。可低薪也买走时间，而且买得更狠。你低薪，可能要打两份工，住得更远，通勤更长。', 'You say a high salary buys your time. But low pay also buys your time, and more cruelly. With low pay you may work two jobs, live farther, commute longer.'),
      turn('neg', '可低薪喜欢的工作，至少让你在工作的那八小时里，不觉得自己在坐牢。你高薪，八小时是牢，剩下十六小时在恢复。', 'But a low-paying job you love at least means the eight hours at work do not feel like prison. With high pay, eight hours are prison and the remaining sixteen are recovery.'),
      turn('aff', '可如果低薪喜欢的工作，让你付不起房租、看不起病，那八小时的快乐，也会被剩下十六小时的焦虑吃掉。', 'But if the low-paying job you love leaves you unable to pay rent or see a doctor, the eight hours of joy are eaten by the sixteen hours of anxiety.'),
      turn('neg', '所以要看低到什么程度。我方说的低薪，是能活，不是赤贫。你把它极端化成“吃不上饭”，然后说喜欢没用。', 'So it depends how low. We mean low but survivable, not destitution. You make it extreme — “cannot eat” — and then say passion is useless.'),
    ],
    negCross: [
      turn('neg', '对方说，高薪让你有底气离开。可很多人高薪之后，反而更不敢离开。因为他们习惯了那个消费水平，房贷、车贷、孩子的学费，都绑在这份工作上。', 'You say a high salary gives you the confidence to leave. But many people, after earning high, dare less to leave. They are used to that consumption level; mortgage, car loan, school fees are all tied to the job.'),
      turn('aff', '那是他们没管好钱。高薪本身没有错，错的是把高薪全花掉。你完全可以高薪、低消费、存下底气。', 'That is their financial mismanagement. The high salary is not wrong; spending it all is. You can earn high, spend low, and save your confidence.'),
      turn('neg', '可现实是，高薪工作往往伴随高消费的社交圈、通勤、住房。你很难在一份十二小时的工作里，保持低消费。', 'But in reality high-paying jobs come with high-consumption networks, commuting and housing. It is hard to keep low consumption in a twelve-hour job.'),
      turn('aff', '难，但不是不可能。你不能因为难，就说高薪一定让人更不自由。', 'Hard, but not impossible. You cannot say a high salary necessarily makes people less free because it is hard.'),
      turn('neg', '那低薪喜欢，也可能让人更自由。你为什么只看到高薪的自由，看不到低薪的自由？', 'Then a low-paying job you love may also make you freer. Why do you see only the freedom of high pay, not the freedom of low pay?'),
    ],
    free: [
      turn('aff', '对方说，喜欢的工作让你不坐牢。可你喜欢的事，一旦变成工作，也可能变成牢。你喜欢画画，可客户让你画一百张同样的图，你还喜欢吗？', 'You say a job you love is not prison. But once what you love becomes work, it can become prison. You love painting; a client asks for a hundred identical pictures; do you still love it?'),
      turn('neg', '会变。可至少你曾经喜欢过，你知道自己为什么起床。高薪不喜欢，你从第一天起就知道，你只是为了钱。', 'It may change. But at least you once loved it; you know why you get up. With a high-paying job you dislike, you know from day one that you are only there for money.'),
      turn('aff', '为了钱不可耻。你用高薪养活家人，供孩子读书，给父母看病，这也是意义。你为什么把“意义”只留给喜欢？', 'Working for money is not shameful. You support a family, pay for school, treat your parents; that is also meaning. Why do you reserve “meaning” for passion?'),
      turn('neg', '我没有说不可耻。我说的是，如果两份工作都能活，你应该选那个让你更像人的。钱是手段，不是目的。', 'I did not say it is shameful. I say if both jobs let you live, choose the one that makes you more human. Money is a means, not an end.'),
      turn('aff', '可“更像人”需要钱。你带父母旅游、给孩子更好的教育、在生病时有选择，这些都需要钱。', 'But “more human” needs money. Travelling with parents, better education for children, choices when ill — these need money.'),
      turn('neg', '需要钱，不等于需要高薪到牺牲一切。你可以在低薪喜欢的工作里，过一种简单但完整的生活。', 'It needs money, not a high salary that sacrifices everything. In a low-paying job you love, you can live a simple but whole life.'),
      turn('aff', '可如果低薪喜欢的工作，让你在父母生病时拿不出钱，你还能说完整吗？', 'But if the low-paying job leaves you with nothing when your parents are ill, can you still call it whole?'),
      turn('neg', '所以我方不反对钱，我方反对把高薪当成唯一的安全感。真正的安全感，是你知道自己为什么活。', 'So we do not oppose money; we oppose treating a high salary as the only security. Real security is knowing why you live.'),
    ],
    negClosing: [
      '谢谢。我方最后想说，钱很重要，重要到我们不敢说它不重要。可钱是人的胆，不是人的命。你选高薪不喜欢，短期看是赚了；长期看，你把一天里最好的八小时，卖给了你讨厌的事。八年之后，你可能会发现，你有了钱，但你已经不知道自己喜欢什么了。我方选低薪很喜欢，不是因为我们浪漫，是因为我们算过：一份让你讨厌的工作，会慢慢杀死你对生活的感觉。而感觉，是钱买不回来的。谢谢。',
      'Thank you. Money matters, so much that we dare not say it does not. But money is courage, not life. Choose the high-paying job you dislike, and in the short run you gain; in the long run, you sell the best eight hours of every day to something you hate. Eight years later, you may have money but no longer know what you love. We choose low pay for love not because we are romantic, but because we have calculated: a job you hate slowly kills your feeling for life. And feeling cannot be bought back with money. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，高薪会杀死你对生活的感觉。可我方想说，贫穷也会。你没钱的时候，你的感觉不是被工作杀死的，是被房租、医药费、孩子的学费一点点磨掉的。我方选高薪不喜欢，不是因为我爱钱，是因为我想让我爱的人，在需要的时候有选择。喜欢是一种奢侈，可我希望有一天，我有能力让我的孩子，不必在喜欢和高薪之间选。谢谢。',
      'Thank you. You say a high salary kills your feeling for life. But poverty does too. When you have no money, your feeling is not killed by work; it is worn away by rent, medical bills, school fees. We choose the high-paying job we dislike not because we love money, but because we want the people we love to have choices when they need them. Passion is a luxury, and I hope one day I can give my child the ability not to choose between passion and a high salary. Thank you.',
    ],
  }),
};
