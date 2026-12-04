import type { DebateTranscript } from '@/lib/debate-transcripts/types';

/**
 * 新国辩十篇（上）。
 * 中文均据公开比赛音频整理，保留原发言顺序与主要论证；英文为逐段对照翻译。
 * 这些是“名场面节选”，不是整场逐字记录，页面会明确标注。
 */
export const xinGuobianA: DebateTranscript[] = [
  {
    slug: '2015-cold-head-warm-heart',
    year: 2015,
    title: {
      zh: '当代社会更需要冷头脑，还是热心肠',
      en: 'Does Modern Society Need a Cool Head or a Warm Heart?',
    },
    topic: {
      zh: '当代社会更需要冷头脑／热心肠',
      en: 'Modern society needs a cool head / a warm heart',
    },
    event: {
      zh: '2015 国际华语辩论邀请赛 · 决赛',
      en: '2015 International Chinese Debate Invitational · Final',
    },
    side: {
      zh: '反方结辩 · 更需要热心肠',
      en: 'Closing for the opposition — we need a warm heart more',
    },
    speaker: { zh: '张哲耀', en: 'Zhang Zheyao' },
    duration: '5:55',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV13f4y167zb/',
    videoLabel: 'Bilibili · BV13f4y167zb',
    summary:
      '张哲耀把“冷头脑”还原为工具理性，把“热心肠”还原为以普世标准为底的道德驱动力。他先比坏：没有热心肠的聪明会变成孟山都、雀巢式的压迫；再比好：真正热心的人会逼自己变聪明，史怀哲与南丁格尔都是例子。结论是，社会不缺聪明人，缺的是愿意为陌生人多吃一点亏的傻子。',
    summaryEn:
      'Zhang Zheyao reduces the “cool head” to instrumental reason and the “warm heart” to moral motivation measured by universal standards. First he compares the worst case: intelligence without warmth becomes the oppression of Monsanto or Nestlé. Then the best case: genuinely warm people force themselves to become smarter, as Schweitzer and Nightingale did. His conclusion: society does not lack clever people; it lacks fools willing to take a loss for strangers.',
    tags: ['辩论', '新国辩', '张哲耀', '2015', '价值', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `我们辩论人就是西门吹雪，只有在辩论的时候，感觉到自己是活着的，其他时候只是等待而已。可是各位，如果这个社会只有冷头脑，没有热心肠，聪明绝顶，却没有对社会的关怀，最后会变成什么？像孟山都压迫农奴，像雀巢压迫童工。`,
        en: `We debaters are Ximen Chuixue: only while debating do we feel alive; the rest of the time we are merely waiting. But if this society has only a cool head and no warm heart — brilliant, but without any care for society — what does it become? It becomes Monsanto oppressing serfs, Nestlé exploiting child labour.`,
      },
      {
        time: '01:32',
        zh: `一个真正热心肠的人，真热起来的话，他会催生自己的头脑，想方设法让自己变聪明。史怀哲二十五岁决定去非洲行医，花了七年拿到医学博士；南丁格尔为了救助克里米亚的伤兵，苦心研究统计学，做出研究报告，才争取到英国政府的支持。`,
        en: `When a truly warm-hearted person really burns, that warmth forces their mind to grow; they find every way to become smarter. Schweitzer decided at twenty-five to practise medicine in Africa and spent seven years earning a medical doctorate. Nightingale, to help the wounded in Crimea, painstakingly studied statistics and produced a report before she could win the British government’s support.`,
      },
      {
        time: '03:10',
        zh: `相反的，冷头脑、工具理性，本身既不会抑制工具理性，也会知道：功利的计算下，热心肠真是自讨苦吃。明明不干我的事，为什么还要帮他？你今天认识任何一个象牙海岸的童工吗？不可能。雀巢去压迫那些童工，才可以给我们更廉价的商品。所以以冷头脑的角度讲，与我无干、对我有利，我当然纵容它继续压迫。`,
        en: `Conversely, a cool head and instrumental reason do not restrain themselves. Under a utilitarian calculation, a warm heart really does look like asking for trouble. It is none of my business — why help? Do you know a single child labourer in Côte d’Ivoire? Of course not. Nestlé can give us cheaper goods only by oppressing them. So from a cool-head perspective: it does not concern me, it benefits me — of course I let the oppression continue.`,
      },
      {
        time: '04:38',
        zh: `我们这个社会，如果只有冷头脑，却不能垂身热心肠，重则变成压迫，轻则变成冷漠。我们希望的是大家都能够舍己为人。即使是要做抉择，我们也宁愿傻一点、蠢一点。社会上多一些傻子，社会才会有救。谢谢各位。`,
        en: `If this society has only a cool head and cannot bend itself toward warmth, at worst it becomes oppression, at least it becomes indifference. What we hope for is people willing to give of themselves for others. Even when a choice must be made, we would rather be a little foolish, a little naive. Only when society has more fools like that can society be saved. Thank you.`,
      },
    ],
    notes: [
      {
        term: { zh: '西门吹雪式辩论人', en: 'The Ximen Chuixue debater' },
        body: '西门吹雪是古龙笔下的剑客，剑法极冷、极准，却几乎没有日常的人情。张哲耀用它自嘲辩论人的状态：在场上锋利，在生活中却可能只剩下等待。这个开场把“冷头脑”从抽象概念变成了一个可感的人物。',
        bodyEn:
          'Ximen Chuixue is Gu Long’s swordsman: his blade is cold and exact, but he has almost no ordinary human warmth. Zhang uses him to mock the debater’s condition — sharp on stage, but perhaps only waiting in life. The opening turns “cool head” from an abstraction into a character we can see.',
      },
      {
        term: { zh: '孟山都与雀巢', en: 'Monsanto and Nestlé' },
        body: '两个例子都指向“高效率的恶”：企业并不缺少聪明的计划与执行，缺的是对具体受害者的道德感受。用它们对比“好人做错事”，是为了说明冷头脑的恶不是不小心，而是可以计算、可以规模化的。',
        bodyEn:
          'Both examples point to “efficient evil”: the companies hardly lack clever planning or execution; what they lack is moral feeling for the concrete victims. The contrast with “a good person making a mistake” shows that the evil of a cool head is not accidental — it can be calculated and scaled.',
      },
    ],
    keyPhrases: [
      {
        zh: '工具理性',
        en: 'instrumental reason',
        note: '只问手段是否有效，不问目的是否值得。张哲耀把“冷头脑”压到这个词上，后面的压迫与冷漠就有了同一个根源。',
        noteEn:
          'It asks only whether means are effective, not whether ends are worthy. By reducing the “cool head” to this term, Zhang gives the later oppression and indifference a single root.',
      },
      {
        zh: '舍己为人',
        en: 'giving of oneself for others',
        note: '不是抽象的利他口号，而是愿意为陌生人承担一点实际损失。末段把它落到“傻一点、蠢一点”的日常选择。',
        noteEn:
          'Not an abstract slogan of altruism, but a willingness to absorb a real loss for a stranger. The ending grounds it in the everyday choice to be “a little foolish.”',
      },
      {
        zh: '垂身',
        en: 'to bend oneself toward',
        note: '把高位者的“关怀”变成身体动作：不是俯视、不是施舍，而是把自己放低到对方的位置。',
        noteEn:
          'It turns the powerful person’s “care” into a bodily gesture: not looking down, not charity, but lowering oneself to the other’s position.',
      },
    ],
    takeaways: [
      '把价值题拆成“最坏情况”和“最好情况”两组比较，比空喊“两者都重要”更有说服力。',
      '用具体人物（史怀哲、南丁格尔）证明“热心肠会催生头脑”，把情感与能力从对立改成因果。',
      '结尾不追求漂亮的金句，而是把立场压成一句可执行的日常选择：宁愿傻一点。',
    ],
    takeawaysEn: [
      'Split a value question into “worst case” and “best case” comparisons; it is stronger than repeating that both sides matter.',
      'Use concrete figures such as Schweitzer and Nightingale to show that warmth produces intelligence, turning emotion and competence from opposites into cause and effect.',
      'The ending does not chase a decorative line; it compresses the position into an executable everyday choice: rather be a little foolish.',
    ],
  },
  {
    slug: '2019-dao-ke-dao',
    year: 2019,
    title: {
      zh: '道可道，还是道不可道',
      en: 'Can the Dao Be Spoken?',
    },
    topic: {
      zh: '道可道／道不可道',
      en: 'The Dao can be expressed / the Dao cannot be expressed',
    },
    event: {
      zh: '2019 国际华语辩论邀请赛 · 决赛',
      en: '2019 International Chinese Debate Invitational · Final',
    },
    side: {
      zh: '正方结辩 · 道可道',
      en: 'Closing for the proposition — the Dao can be expressed',
    },
    speaker: { zh: '林圣伟', en: 'Lin Shengwei' },
    duration: '4:36',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1dJ41147fs/',
    videoLabel: 'Bilibili · BV1dJ41147fs',
    summary:
      '林圣伟先打完定义战：老子说“道可道，非常道”，针对的是帝王垄断知识，不是禁止一切表达。若“道”包含言说、实践、绘画、影像与音乐，那么反方根本无法证明它全然不可道。真正的应然价值是：掌握知识的人必须把道传出去，人类思维的边界才会被拓展。',
    summaryEn:
      'Lin Shengwei first fights over definition: Laozi’s “the Dao that can be spoken is not the eternal Dao” was addressed to rulers monopolizing knowledge, not a ban on all expression. If “Dao” includes speech, practice, painting, film and music, the opposition cannot prove it is wholly inexpressible. The real ought is this: those who hold knowledge must pass it on, or the boundaries of human thought never expand.',
    tags: ['辩论', '新国辩', '林圣伟', '2019', '老子', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `这是一场新国辩的大决赛。第一，对方对“道”这件事情太苛刻了。他的意思是说，我们要完全都依赖他才叫做道。可是你自己举的开车例子，我明明不能够完全依赖他，还要我上车、还要我下车、还要车门、还要引擎发动。你根本就没有证明，到底在你的标准里面，有什么事情是可以的。`,
        en: `This is a New Guobian final. First, the other side is far too demanding about “Dao.” You say only total dependence counts as Dao. But take your own driving example: I cannot depend on the car completely; I still have to get in, get out, open the door, start the engine. You have never proved what, by your standard, could ever count.`,
      },
      {
        time: '01:20',
        zh: `如果定义没有成立，反方的论证就没有办法成立。因为他说所有的实践方式，如果他说的是体会的部分，我用第一个定义解决：即便我道了道之后，你需要体会，你需要自己感触，但终究道是可道的。就像开车，我告诉你怎么开，你仍然要自己上手，但你不能说开车是不可教的。`,
        en: `If the definition does not hold, the opposition’s argument cannot hold. You say all practice requires personal experience. My first definition already answers that: even after I express the Dao, you still need to feel it yourself — but in the end the Dao is expressible. Like driving: I can tell you how, and you still must take the wheel; that does not make driving unteachable.`,
      },
      {
        time: '02:30',
        zh: `反方说我们傲慢。可是身为知识分子、身为辩论人，真正重要的不是我们多会说，而是我们意识到自己在知识面前的不足。知识是什么？知识就是我们迎风撒出一把沙，每一个潜行的人都沾到一点。我们每个人都掌握着一些道，我们可以透过这些去跟别人交流、去传达。我试图相信这件事情是可以道的。`,
        en: `You say we are arrogant. But for an intellectual, for a debater, what matters is not how well we speak; it is that we recognize our inadequacy before knowledge. What is knowledge? It is a handful of sand thrown into the wind: every passer-by catches a little. Each of us holds some part of the Dao, and through it we can communicate, we can convey. I choose to believe this can be expressed.`,
      },
      {
        time: '03:32',
        zh: `老子为什么说不要道？他其实是跟帝王说的。可是如果每一个掌握知识的人都说“我们不要说了，不要让别人知道”，每一个掌握知识的人都不愿意分享知识，我们就没有表达学院，我们就没有思维课。所有有道的东西，都必须要有办法传达，它才有办法拓展人类思维的边界。`,
        en: `Why did Laozi say not to speak the Dao? He was speaking to rulers. But if every person who holds knowledge says, “We will not speak; we will not let others know,” if no one who holds knowledge is willing to share it, there is no school of expression, no course in thought. Everything that holds the Dao must find a way to be conveyed; only then can it expand the boundaries of human thought.`,
      },
      {
        time: '04:08',
        zh: `有一个故事我非常喜欢。一个老和尚跟一个小和尚在走路，老和尚往菩萨口中吐了一口痰。小和尚说：师父，我很尊敬你，可是你可以不要吐在菩萨上吗？老和尚说：小和尚，这世间哪里没有佛呢？如果你懂了，那就是道可道。谢谢。`,
        en: `There is a story I love. An old monk and a young monk are walking. The old monk spits into the mouth of a Buddha statue. The young monk says, “Master, I respect you, but could you not spit on the Buddha?” The old monk replies, “Young monk, where in this world is there no Buddha?” If you understood that, then the Dao can be expressed. Thank you.`,
      },
    ],
    notes: [
      {
        term: { zh: '道可道，非常道', en: 'The Dao that can be spoken' },
        body: '《道德经》开篇六个字，常被读成“最高真理不可言说”。林圣伟把解释权拉回语境：老子面对的是帝王，不是所有普通人；这句话限制的是权力对知识的垄断，不是表达本身。',
        bodyEn:
          'The opening of the Daodejing is often read as “the highest truth cannot be spoken.” Lin pulls interpretation back to context: Laozi was addressing rulers, not ordinary people; the line limits power’s monopoly on knowledge, not expression itself.',
      },
      {
        term: { zh: '迎风撒沙', en: 'scattering sand into the wind' },
        body: '一个关于知识传播的比喻：没有人能独占全部沙粒，但每个经过的人都会沾上一点。它同时承认了知识的有限与传播的可能，正好支撑“道可道”。',
        bodyEn:
          'A metaphor for the spread of knowledge: no one can own every grain, but every passer-by catches some. It acknowledges both the limits of knowledge and the possibility of transmission — exactly the ground for “the Dao can be expressed.”',
      },
    ],
    keyPhrases: [
      {
        zh: '定义战',
        en: 'the definition fight',
        note: '辩论里先争“这个词到底指什么”。定义一旦失守，后面所有数据与例子都会悬空。',
        noteEn:
          'The prior fight over what a word actually means. Once the definition falls, every later statistic and example hangs in mid-air.',
      },
      {
        zh: '应然',
        en: 'the ought',
        note: '不是描述世界是什么，而是回答世界应该怎样。林圣伟最后把比赛从“能不能说”推到“该不该说”。',
        noteEn:
          'Not a description of what the world is, but an answer to what it ought to be. Lin moves the debate from “can it be said” to “should it be said.”',
      },
      {
        zh: '知识的边界',
        en: 'the boundaries of knowledge',
        note: '知识不是静态的库存，而是在传递、质疑、修正中扩大的范围。表达是扩大它的必要条件。',
        noteEn:
          'Knowledge is not a static inventory but a range enlarged through transmission, challenge and revision. Expression is a necessary condition for that enlargement.',
      },
    ],
    takeaways: [
      '遇到经典文本，不要只背金句；先问这句话是对谁说的、在什么处境下说的。',
      '把“不可言说”拆成“需要体会”与“完全不能传达”，会发现对方常常偷换了前者和后者。',
      '结尾用一个小故事收束，比再加一组数据更容易让听众记住立场。',
    ],
    takeawaysEn: [
      'With a classic text, do not just recite the famous line; ask whom it addressed and in what situation.',
      'Split “ineffable” into “requires personal experience” and “cannot be conveyed at all”; opponents often smuggle the first in as the second.',
      'A small story at the end is more memorable than another set of statistics.',
    ],
  },
  {
    slug: '2019-misunderstood-fate',
    year: 2019,
    title: {
      zh: '被误解，是不是表达者的宿命',
      en: 'Is Being Misunderstood the Fate of Every Expresser?',
    },
    topic: {
      zh: '被误解是不是表达者的宿命？',
      en: 'Is being misunderstood the fate of everyone who expresses?',
    },
    event: {
      zh: '2019 国际华语辩论邀请赛 · 半决赛',
      en: '2019 International Chinese Debate Invitational · Semi-final',
    },
    side: {
      zh: '正方结辩 · 是宿命',
      en: 'Closing for the proposition — yes, it is fate',
    },
    speaker: { zh: '林圣伟', en: 'Lin Shengwei' },
    duration: '4:16',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1TJ411r7Lb/',
    videoLabel: 'Bilibili · BV1TJ411r7Lb',
    summary:
      '林圣伟先指出对方偷换：题目问的是“表达者”的宿命，不是“表达”的宿命。接着他把安慰方式摆上台面：告诉一个即将失败的人“你一定赢”，只会让他更怕输；真正有用的安慰是“你会输，但这场仗值得打”。表达的价值不在于零误解，而在于明知会被误解，仍愿意拓宽人与人之间的边界。',
    summaryEn:
      'Lin first exposes a substitution: the motion is about the fate of the expresser, not of expression. Then he puts two kinds of comfort on trial. Telling someone about to fail “you will definitely win” only makes failure more terrifying; the useful comfort is “you will lose, and the fight is still worth it.” The value of expression is not zero misunderstanding, but the willingness to widen the boundary between people while knowing misunderstanding is likely.',
    tags: ['辩论', '新国辩', '林圣伟', '2019', '表达', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `对方一直偷渡两个概念。第一个概念是：题目是“表达者的宿命”，不是“表达的宿命”。所以我方说的高概率，一直在证明的是：多数、甚至是所有的表达者都会遇到误解。而您方一直用“表达不一定会出现误解”来回避这一点。`,
        en: `You keep smuggling in two concepts. The first: the motion says the fate of the expresser, not the fate of expression. So when we speak of a high probability, we are proving that most — perhaps all — expressers will meet misunderstanding. You keep answering with “expression does not necessarily produce misunderstanding,” which avoids the point.`,
      },
      {
        time: '01:20',
        zh: `如果你今天要说服底下的各位，在被误解的时候努力精进技巧，你好歹告诉我：我刚刚说的表达悖论到底要怎么精进？如果你没有，那我只能告诉大家一个很简单的方法：我们每一个人都不表达自己的观点。没有观点，就没有误解。我们每个人都说“这是一瓶水”，水就不会有人被误解。`,
        en: `If you want to persuade everyone here to improve their technique when misunderstood, at least tell me how to improve past the paradox of expression I just described. If you cannot, there is only one simple method: none of us expresses a view. No view, no misunderstanding. If everyone says “this is a bottle of water,” no one is misunderstood about the water.`,
      },
      {
        time: '02:25',
        zh: `真正安慰的好的方式是什么？是学长进来跟我们说：你们一定会输。大家很惊讶，说那我们是不是要放弃？学长说：一个没有败战的可能性的战役，是没有奋战的价值的。我们知道一个人听到“你一定会遇到误解”，有可能会放弃；也有可能会像我们一样，拍拍你的肩膀说：对，你会被误解，但因为你的表达有价值。`,
        en: `What is the right way to comfort someone? The senior came in and told us: you will definitely lose. We were shocked and asked, should we give up? He said: a battle with no possibility of defeat has no value to fight. We know that hearing “you will be misunderstood” may make someone give up. It may also let us pat your shoulder and say: yes, you will be misunderstood — and your expression is still valuable.`,
      },
      {
        time: '03:28',
        zh: `这个时代不缺那种毫无目的性的表达，不缺那种完全没有误解空间的表达。这个时代缺什么？缺的是我们有办法把观点传输给各位。如果你只想重塑大家知道的东西，那你是留声机；可是如果你今天愿意踏出那一步，你会成为古典里的河。谢谢。`,
        en: `This age does not lack expression without purpose; it does not lack expression with no room for misunderstanding. What does this age lack? It lacks a way to transmit a view to others. If you only want to repeat what everyone already knows, you are a gramophone. But if you are willing to take that step, you become a river in the classics. Thank you.`,
      },
    ],
    notes: [
      {
        term: { zh: '表达者的宿命', en: 'the expresser’s fate' },
        body: '题目里的“表达者”是人，不是“表达”这个动作。林圣伟抓住这个主语，把对方所有“表达可以很精确”的例子都变成无关：精确的表达仍然由会误解的人来完成。',
        bodyEn:
          'The subject is the person who expresses, not the act of expression. Lin seizes that subject and makes every “expression can be precise” example irrelevant: precise expression is still carried out by people who misunderstand.',
      },
      {
        term: { zh: '没有败战可能的战役', en: 'a battle with no possibility of defeat' },
        body: '一句反鸡汤的安慰：先承认失败的可能，战斗才有意义。它把“被误解”从需要消除的缺陷，改写成表达者愿意承担的风险。',
        bodyEn:
          'An anti-inspirational comfort: admit the possibility of defeat, and only then does the fight mean anything. It turns “being misunderstood” from a defect to be eliminated into a risk the expresser chooses to bear.',
      },
    ],
    keyPhrases: [
      {
        zh: '偷换概念',
        en: 'concept substitution',
        note: '把“表达者”换成“表达”，把“多数”换成“必然”。识别这类滑动，是质询与结辩的基本功。',
        noteEn:
          'Swapping “expresser” for “expression,” or “most” for “necessarily.” Spotting that slide is a basic skill in cross-examination and closing.',
      },
      {
        zh: '留声机',
        en: 'gramophone',
        note: '只重复已知内容的人。与“古典里的河”对照：前者保存声音，后者让思想继续流动。',
        noteEn:
          'Someone who only repeats what is already known. Contrasted with “a river in the classics”: the first preserves sound, the second keeps thought moving.',
      },
      {
        zh: '奋战的价值',
        en: 'the value of fighting',
        note: '价值不取决于必胜，而取决于明知可能失败仍选择投入。这是整篇结辩的价值支点。',
        noteEn:
          'Value does not depend on certain victory, but on choosing to invest while knowing failure is possible. This is the value fulcrum of the closing.',
      },
    ],
    takeaways: [
      '先确认题目主语，再讨论概率；很多争论其实输在主语被换掉。',
      '安慰一个人时，承认风险往往比许诺成功更有力量。',
      '把“被误解”从缺陷改写成成本，立场的价值就出现了。',
    ],
    takeawaysEn: [
      'Confirm the grammatical subject before arguing about probability; many disputes are lost when the subject has been swapped.',
      'When comforting someone, acknowledging risk is often stronger than promising success.',
      'Reframe “being misunderstood” from a defect into a cost, and the value of the stance appears.',
    ],
  },
  {
    slug: '2019-obesity-tax',
    year: 2019,
    title: {
      zh: '发达国家应不应该征收肥胖税',
      en: 'Should Developed Countries Impose a Fat Tax?',
    },
    topic: {
      zh: '发达国家应不应该征收肥胖税？',
      en: 'Should developed countries impose a fat tax?',
    },
    event: {
      zh: '2019 国际华语辩论邀请赛 · 复赛',
      en: '2019 International Chinese Debate Invitational · Quarter-final',
    },
    side: {
      zh: '正方结辩 · 应该征收',
      en: 'Closing for the proposition — yes, impose it',
    },
    speaker: { zh: '林圣伟', en: 'Lin Shengwei' },
    duration: '4:58',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1iN41197L5/',
    videoLabel: 'Bilibili · BV1iN41197L5',
    summary:
      '林圣伟把肥胖税从“管住嘴”的道德指责，改写成“健康的重分配”。税的本质是重分配：以前分配钱，后来分配风险（健康保险）、分配教育（义务教育），现在可以多分配一种东西——健康。含糖饮料税不是替成年人做选择，而是让还没成瘾的孩子，在价格面前多一次不开始的机会。',
    summaryEn:
      'Lin reframes a fat tax from moral nagging into a redistribution of health. Taxation is redistribution: we have redistributed money, risk through health insurance, education through compulsory schooling; now we can redistribute health. A sugary-drink tax does not choose for adults; it gives children who are not yet addicted one more chance, through price, not to start.',
    tags: ['辩论', '新国辩', '林圣伟', '2019', '公共政策', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `对方在食安上面的挑战有两个。第一个是基因的部分，我方三辩解释得非常清楚：每个人都有基因，这是事实，但含糖饮料会触发更多这类基因的发生，我方能够证成中间的因果关联。所以你方退到第二层，才告诉我：那就算我染了病，我至少生存的寿命也会比较长。好，那问题就来了：长多少？`,
        en: `You have two challenges on food safety. The first is genetic: everyone has genes, that is a fact, but sugary drinks trigger more of these genetic expressions, and we can establish the causal link. So you retreat to a second layer: even if I get sick, at least I will live longer. Fine — then the question is: longer by how much?`,
      },
      {
        time: '01:40',
        zh: `税的本质其实是一个重分配的概念。以前我们觉得只有资本、钱要重分配；后来我们发现风险可以重分配，所以有了健康保险；我们发现阶级可以重分配，所以有了强制义务教育。现在我们要多引入一个重分配的概念，叫健康。`,
        en: `The essence of tax is redistribution. We once thought only capital and money had to be redistributed; then we discovered risk could be redistributed, and we created health insurance; we discovered class could be redistributed, and we created compulsory education. Now we want to introduce one more thing to redistribute: health.`,
      },
      {
        time: '02:55',
        zh: `课了含糖饮料税之后有三个可能性。第一个，他不买了，那当然更健康。第二个，他继续买，那他承担的外部成本，我有钱可以去补助在其他的健康食品上面，也更健康。第三个，小孩子要喝含糖饮料，以前十块、二十块我买给他，现在我觉得太贵了，我选择不买给他。就让对方说的那个习惯，不会发生。`,
        en: `After a sugary-drink tax there are three possibilities. First, he stops buying — healthier. Second, he keeps buying; the external cost he pays can fund other healthy food — also healthier. Third, a child wants a sugary drink; before, at ten or twenty yuan, I bought it; now it feels too expensive, so I choose not to. The habit you describe never forms.`,
      },
      {
        time: '04:02',
        zh: `什么才叫真正的文明？真正的文明就在于：这个社会的强势者，我们这些看起来有知识、有涵养、有高学历的人，知道长时间的影响是什么，可我们能够意识到，这个社会上面有一群人，未必能够知道。有一群人，他短视地觉得眼前的幸福比较快乐，而长时间对他的影响，他不在意。看到这群人，才是真正的先进。`,
        en: `What is true civilization? It is when the strong in this society — we who look knowledgeable, cultured, highly educated, who know what long-term effects are — can recognize that there are people in this society who may not know. People who, shortsightedly, feel that present pleasure is happiness, and do not care about long-term effects. To see these people is what makes a society truly advanced.`,
      },
    ],
    notes: [
      {
        term: { zh: '肥胖税', en: 'fat tax' },
        body: '不是按体重直接收税，而是对含糖饮料、高热量食品等征税，用价格改变消费习惯。辩题真正争的是：国家能否为了长期健康，介入个人的日常选择。',
        bodyEn:
          'Not a tax on body weight, but a tax on sugary drinks and high-calorie food that changes consumption through price. The real question is whether the state may intervene in everyday choices for long-term health.',
      },
      {
        term: { zh: '重分配', en: 'redistribution' },
        body: '通常指把收入从一部分人转移到另一部分人。林圣伟把它扩展到风险、教育、健康：税不只是收钱，也是在重新分配“谁承担代价”。',
        bodyEn:
          'Usually the transfer of income from one group to another. Lin expands it to risk, education and health: taxation is not only raising money, but redistributing who bears the cost.',
      },
    ],
    keyPhrases: [
      {
        zh: '外部成本',
        en: 'external cost',
        note: '个人消费让别人或社会承担的代价，例如医疗支出。肥胖税的理由之一，就是把这部分成本重新放回价格。',
        noteEn:
          'The cost of a private choice borne by others or by society, such as medical spending. One rationale for a fat tax is to put that cost back into the price.',
      },
      {
        zh: '成瘾性',
        en: 'addictiveness',
        note: '越早开始越难停止。政策的时间窗口因此落在“还没开始”的孩子身上，而不是已经成瘾的成年人。',
        noteEn:
          'The earlier it starts, the harder it is to stop. The policy window therefore falls on children who have not started, not on adults already addicted.',
      },
      {
        zh: '文明的價值',
        en: 'the value of civilization',
        note: '不是生产力更高，而是强者愿不愿意看见弱者的长期处境，并为此承担制度成本。',
        noteEn:
          'Not higher productivity, but whether the strong are willing to see the long-term situation of the weak and bear the institutional cost for it.',
      },
    ],
    takeaways: [
      '把“政府管太多”改写成“风险由谁承担”，政策题就从自由之争变成分配之争。',
      '用三个具体情景（不买、继续买、孩子不开始）替代抽象的效率讨论。',
      '价值升华要落在制度设计上，而不是只说“我们要关心穷人”。',
    ],
    takeawaysEn: [
      'Reframe “the government controls too much” as “who bears the risk,” and a policy debate shifts from liberty to distribution.',
      'Replace abstract efficiency talk with three concrete scenarios: stops buying, keeps buying, child never starts.',
      'A value close should land on institutional design, not merely “we should care about the poor.”',
    ],
  },
  {
    slug: '2020-pan-entertainment',
    year: 2020,
    title: {
      zh: '泛娱乐化，是不是当下的弊病',
      en: 'Is Pan-Entertainment a Disease of Our Time?',
    },
    topic: {
      zh: '在当下，泛娱乐化现象是不是弊病？',
      en: 'Is pan-entertainment a disease of the present?',
    },
    event: {
      zh: '2020 国际华语辩论邀请赛 · 复赛第四场',
      en: '2020 International Chinese Debate Invitational · Quarter-final 4',
    },
    side: {
      zh: '反方结辩 · 不是弊病',
      en: 'Closing for the opposition — it is not a disease',
    },
    speaker: { zh: '石楠', en: 'Shi Nan' },
    duration: '3:45',
    excerpt: true,
    videoUrl: 'https://www.bilibili.com/video/BV1UB4y1M7yN/?p=3',
    videoLabel: 'Bilibili · BV1UB4y1M7yN',
    summary:
      '石楠先拆对方的“权威定义”：那只是一篇社论，不是研究，而且原文说的是“文化泛娱乐化”。她给出一个可讨论的常识定义：把原本不属于娱乐的事放进娱乐，把原本属于娱乐的事变得更娱乐。然后她承认失焦的可能，但拒绝把个体犯罪、资本低俗都算成泛娱乐化的必然结果。',
    summaryEn:
      'Shi first dismantles the opponent’s “authoritative definition”: it is an editorial, not a study, and the original phrase is “cultural pan-entertainment.” She offers a discussable commonsense definition: bringing non-entertainment matters into entertainment, and making entertainment more entertaining. She concedes the risk of distraction, but refuses to count individual crimes or vulgar capital as necessary consequences of pan-entertainment.',
    tags: ['辩论', '新国辩', '石楠', '2020', '媒介', '节选'],
    segments: [
      {
        time: '00:00',
        zh: `精英主义最大的特点就是喜欢背书。所以您方今天用背书来论证自己的定义，我真的觉得有点讽刺。这是一篇社论文章，它不是一个研究；它指的是“文化泛娱乐化”中的表现，也不是“泛娱乐化”。前面还有“文化”两个字。社论本身就是要表达一个主要观点，它不是学术认证。我不相信北京大学的同学看不出来，这是一个官方的定义，还只是一篇社论中的断章取义。`,
        en: `The greatest habit of elitism is citing authority. So it is ironic that you use a citation to prove your definition. This is an editorial, not a study; it describes a manifestation of “cultural pan-entertainment,” not “pan-entertainment” itself. There are two words before it: “cultural.” An editorial exists to state an opinion, not to certify scholarship. I cannot believe Peking University students cannot see whether this is an official definition or a quotation torn out of an editorial.`,
      },
      {
        time: '01:15',
        zh: `我方今天的定义没有任何背书，而是诉诸常识：泛娱乐化，就是将原来没有在娱乐领域的事情，放到娱乐领域；将原来放在娱乐领域的事情，加深它的娱乐程度。比如罗翔老师的节目，法学原来进入娱乐比较少，它是一个严肃的学科，现在用“张三”这样的个人形象来解释故事。比如木雕，可能木雕本身是很多时候存在的，但现在把它雕成二次元，用更多吸引眼球的方式来得到关注。`,
        en: `Our definition cites no authority; it appeals to common sense. Pan-entertainment means moving matters that were not in entertainment into entertainment, and making matters already in entertainment more entertaining. Take Professor Luo Xiang’s programme: law rarely entered entertainment before; it was a serious discipline, and now it uses a character like “Zhang San” to tell stories. Take wood carving: it has long existed, but now it is carved into anime figures, using more eye-catching ways to attract attention.`,
      },
      {
        time: '02:28',
        zh: `对方同学告诉我们，资本的力量一介入，就会让我们的人变得越来越傻。我觉得对方可能不太了解资本。也许一时间一个非常低俗恶俗的事情可以吸引我们的眼球，但它不会长久。大家谁还记得十年前有个叫甘露露的人？可能还有一些人记得芙蓉姐姐。但是很多精品的有质量的东西，却实际留在了我们的心中。就像打辩论，我今天突然把衣服脱掉了，可能能吸引一点眼球；第二个、第三个脱的人，谁还看呢？只有精彩的陈词，才会沉淀在我们的心间。`,
        en: `You say that once capital intervenes, people become stupider. I think you may not understand capital. A vulgar spectacle may seize attention for a moment, but it does not last. Who still remembers Gan Lulu from ten years ago? Some may remember Furong Jiejie. But many refined, high-quality things have actually remained in our hearts. It is like debating: if I suddenly took off my clothes, it might draw some eyes; but the second and third person to do it — who still watches? Only a brilliant speech settles in the heart.`,
      },
      {
        time: '03:10',
        zh: `我们认为不用太担心泛娱乐化，因为人类娱乐的发展，就是在不断泛娱乐化的过程。我们把原来吟游诗人传唱的事情记录下来，形成了荷马史诗；我们把三国治理内容，变成了口口相传的话本，成为了《三国演义》。泛娱乐化本身也许在发展中会存在时好时坏的钟摆现象，但是对方同学请相信，我们人，尤其是普通民众，需要接触这样的信息，才能不断地提升、识别自己、净化、形成成长。`,
        en: `We do not think pan-entertainment is so worrying, because human entertainment has always developed through pan-entertainment. We recorded what bards once sang and made the Homeric epics; we turned the stuff of Three Kingdoms governance into oral storytellers’ scripts and made Romance of the Three Kingdoms. Pan-entertainment may swing between better and worse, but please believe that people — ordinary people especially — need contact with such material in order to improve, to recognize themselves, to refine themselves, to grow.`,
      },
    ],
    notes: [
      {
        term: { zh: '泛娱乐化', en: 'pan-entertainment' },
        body: '不是“娱乐很多”，而是娱乐的逻辑越界：严肃领域被包装成节目，娱乐本身又被不断加码。定义越宽，越容易把一切社会问题都算到它头上。',
        bodyEn:
          'Not simply “a lot of entertainment,” but the logic of entertainment crossing borders: serious fields are packaged as shows, and entertainment itself is constantly intensified. The broader the definition, the easier it is to blame every social problem on it.',
      },
      {
        term: { zh: '背书', en: 'citing authority' },
        body: '用某本书、某位学者或某份文件替自己的定义撑腰。石楠的攻击不是“引用错了”，而是“引用本身不能代替论证”。',
        bodyEn:
          'Using a book, scholar or document to prop up one’s definition. Shi’s attack is not “you cited the wrong source,” but “citation cannot replace argument.”',
      },
    ],
    keyPhrases: [
      {
        zh: '断章取义',
        en: 'quoting out of context',
        note: '只取一句有利的话，删掉限定词与上下文。石楠指出原文是“文化泛娱乐化”，少两个字，论证范围就完全不同。',
        noteEn:
          'Taking only the favourable sentence and deleting qualifiers and context. Shi points out the original says “cultural pan-entertainment”; dropping two words changes the scope entirely.',
      },
      {
        zh: '钟摆现象',
        en: 'pendulum effect',
        note: '娱乐品质会来回摆动，而不是单向堕落。这个比喻让反方不必证明“一切都很好”，只需证明“不至于成为弊病”。',
        noteEn:
          'Entertainment quality swings back and forth rather than declining in one direction. The image lets the opposition avoid claiming “everything is fine”; it only needs “not a disease.”',
      },
      {
        zh: '沉淀',
        en: 'to settle',
        note: '真正有质量的内容会留在心里，低俗噱头则很快被忘记。它替代了“资本一定让人变傻”的线性判断。',
        noteEn:
          'Quality content settles in the mind; vulgar stunts are quickly forgotten. It replaces the linear claim that capital necessarily makes people stupider.',
      },
    ],
    takeaways: [
      '对方搬出“权威定义”时，先查原文的限定词与文体，而不是直接接受。',
      '给一个可操作的定义，再承认对方的部分担忧，立场会更稳。',
      '用“十年后还记得谁”这种时间检验，比争论当下热度更有说服力。',
    ],
    takeawaysEn: [
      'When the other side cites an “authoritative definition,” check the qualifiers and the genre of the original before accepting it.',
      'Offer an operational definition, then concede part of the opponent’s worry; the stance becomes sturdier.',
      'A time test like “who still remembers this ten years later” is stronger than arguing about present popularity.',
    ],
  },
];
