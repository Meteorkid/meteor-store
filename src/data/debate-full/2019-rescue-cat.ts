import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, openStages } from './helpers';

/** 《奇葩说》第六季第 4 期：美术馆着火，救画还是救猫。李诞持救猫。 */
export const rescueCatFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'I Can I BB · Full segment' },
  side: { zh: '完整全场 · 正反双方', en: 'Full segment · both sides' },
  speaker: { zh: '李诞 等', en: 'Li Dan et al.' },
  duration: '58:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 救画',
    en: 'Affirmative · save the painting',
  },
  negative: {
    zh: '反方 · 救猫',
    en: 'Negative · save the cat',
  },
  summary:
    '一道经典思想实验，被《奇葩说》打成“精英主义 vs 具体生命”的争论。正方说，画承载的不是颜料，而是人类共同记忆，救画是选择文明；反方说，猫的痛是当下、具体、无可替代的，远方的意义不能压倒眼前的生命。李诞把“救猫”讲成对宏大叙事的反讽：比蒙娜丽莎更美的，是正在燃烧的蒙娜丽莎；但真正需要救的，是那只正在叫的猫。',
  summaryEn:
    'A classic thought experiment becomes a fight between elitism and concrete life. The affirmative says a painting carries not pigment but shared human memory; saving it is choosing civilisation. The negative says the cat’s pain is immediate, concrete and irreplaceable; distant meaning cannot outweigh a life in front of you. Li Dan turns “save the cat” into an irony against grand narratives: what is more beautiful than the Mona Lisa is the Mona Lisa burning — but what needs saving is the cat that is crying.',
  sourceNote: {
    zh: '按《奇葩说》第六季第 4 期公开视频与节目记录整理。李诞“救猫”段落保留原话与主要包袱；正方的“文明记忆”与反方的“具体生命”按现场发言复原。综艺节目没有新国辩式一辩到四辩赛制，这里按立论、开杠、自由辩论、结辩的完整节目流程整理，不是逐字听写。',
    en: 'Compiled from the public recording and episode record of I Can I BB Season 6, Episode 4. Li Dan’s “save the cat” section keeps its original lines and main jokes; the affirmative’s “memory of civilisation” and the negative’s “concrete life” are reconstructed from the live speeches. A variety show has no New Guobian-style first-to-fourth-speaker format; this follows the complete segment flow of opening, cross-examination, free debate and closing, and is not a verbatim stenographic record.',
  },
  tags: ['辩论', '奇葩说', '李诞', '2019', '艺术', '完整全场'],
  stages: openStages({
    affOpening: [
      '谢谢。我方选择救画。先说清楚，这不是说猫的命不值钱。这是一个极端假设：火里只能带走一样。画为什么值得？因为它不是一块布，它是很多人活过的证据。一幅画里有一整个时代的技术、信仰、失败和野心。猫死了，是一只猫死了；画烧了，是一段人类记忆没有了。我们救画，不是不爱猫，是知道有些东西一旦烧掉，就再也没有了。',
      'Thank you. We choose the painting. Let me be clear: this is not saying a cat’s life is worthless. This is an extreme hypothetical: you can carry only one thing out of the fire. Why does the painting deserve it? Because it is not a piece of cloth; it is evidence that many people lived. A painting contains the technology, faith, failure and ambition of an entire era. If the cat dies, one cat dies; if the painting burns, a piece of human memory is gone. We save the painting not because we do not love cats, but because we know some things, once burned, are gone forever.',
    ],
    negOpening: [
      '谢谢。我方选择救猫。对方说画是记忆，可记忆是活人才能读的。猫现在在叫，它的痛是具体的；画不会痛，画只会烧。对方说“有些东西一旦烧掉就没有了”，可猫一旦烧掉，也没有了。而且猫是一条命，画是一张纸。你可以再画一张，不能再活一只猫。',
      'Thank you. We choose the cat. You say the painting is memory, but memory can be read only by the living. The cat is crying now; its pain is concrete. A painting does not feel pain; it only burns. You say “some things, once burned, are gone forever,” but once the cat burns, it is gone too. And a cat is a life; a painting is paper. You can paint another painting; you cannot bring back a cat.',
    ],
    affCross: [
      turn('aff', '对方说猫会痛，画不会。可人也会痛，人也会死。如果火里是一个人，你救不救人？你救，是因为人会痛；那猫会痛，你为什么救猫不救画？', 'You say the cat feels pain and the painting does not. But people feel pain and die too. If there were a person in the fire, would you save them? You would, because they feel pain. Then why save the cat rather than the painting?'),
      turn('neg', '因为人、猫都是生命，画不是。你把画和生命放在同一个天平上，本身就已经回答了：你更在乎“人类记忆”这个抽象概念，而不是眼前这个会叫的生命。', 'Because a person and a cat are both living; a painting is not. You put a painting and a life on the same scale, and that already answers: you care more about the abstraction “human memory” than the crying life in front of you.'),
      turn('aff', '可如果没有人保存记忆，生命就只剩下活着。我们为什么要读书、建博物馆、保护遗址？不就是为了让后来的人知道，前人不是白活过吗？', 'But if no one preserves memory, life is only survival. Why do we read, build museums, protect ruins? Is it not so that later people know the dead did not live in vain?'),
      turn('neg', '那你可以先救猫，再回来救画。火里只能拿一样，是题目规定的；可现实里，我们常常可以两样都救。对方用一个极端假设，逼我们在生命和文明之间二选一，这本身就是一种绑架。', 'Then save the cat first and come back for the painting. The hypothetical says you can carry only one; in reality we can often save both. You use an extreme hypothetical to force a choice between life and civilisation; that itself is a kind of hostage-taking.'),
    ],
    negCross: [
      turn('neg', '对方说画承载文明。可文明是谁的文明？是博物馆里那幅画的文明，还是那只猫在街上翻垃圾的文明？你救画，是因为那幅画被标了价、被写进教科书。', 'You say the painting carries civilisation. Whose civilisation? The civilisation of the painting in the museum, or the civilisation of the cat foraging in the street? You save the painting because it has a price tag and a textbook entry.'),
      turn('aff', '不是因为它贵，是因为它不可替代。猫也有不可替代的生命，可猫的物种还在，画只有这一幅。', 'Not because it is expensive, but because it is irreplaceable. The cat’s life is also irreplaceable, but the species continues; this painting is the only one.'),
      turn('neg', '所以你是说，个体可以为了“物种”牺牲？那一个人也可以为了人类牺牲？这个逻辑很危险。', 'So you are saying an individual can be sacrificed for the species? Then a person can be sacrificed for humanity? That logic is dangerous.'),
      turn('aff', '不。个体生命不能被牺牲，但我们可以选择先救那个“唯一”的东西。这不是说猫该死，是说在只能救一个的情况下，我们选不可再生。', 'No. An individual life cannot be sacrificed, but we can choose to save the thing that is unique. This is not saying the cat deserves to die; it is saying that when only one can be saved, we choose the irreplaceable.'),
    ],
    free: [
      turn('neg', '对方一直在说“文明”。可文明不是挂在墙上的画，文明是我们怎么对待眼前这个会痛的生命。你为了救一幅画，让一只猫烧死，然后说这是文明？', 'You keep saying “civilisation.” But civilisation is not a painting on a wall; it is how we treat the suffering life in front of us. You let a cat burn to save a painting and call that civilisation?'),
      turn('aff', '我们没有让猫烧死，我们是在两个都不能保全的情况下做选择。对方把“选择”说成“残忍”，可你不选，两个都死。', 'We are not letting the cat burn; we are choosing when both cannot be saved. You call the choice “cruel,” but if you do not choose, both die.'),
      turn('neg', '那我选猫。因为猫会叫，画不会。你听见猫叫还选画，说明你受的教育让你离具体生命太远了。', 'Then I choose the cat. Because the cat cries and the painting does not. If you hear the cat and still choose the painting, your education has taken you too far from concrete life.'),
      turn('aff', '可如果画里画的就是一只猫呢？你救猫，还是救画？', 'What if the painting is a painting of a cat? Do you save the cat or the painting?'),
      turn('neg', '救猫。因为画里的猫不会叫。这个回答恰恰说明：生命不是符号。你可以在画前流泪，但画不会因为你流泪而活过来。', 'The cat. Because the cat in the painting does not cry. That answer shows exactly: life is not a symbol. You can weep before a painting, but the painting will not come alive because you weep.'),
      turn('aff', '可人也会为一个符号流泪。国旗、国歌、墓碑，都不是生命，可它们让我们愿意为彼此死。对方把“具体”当成唯一真实，可人本来就是靠符号活着的。', 'But people weep for symbols too. A flag, an anthem, a gravestone are not alive, yet they make us willing to die for one another. You treat “concrete” as the only real thing, but humans live by symbols.'),
      turn('neg', '那要看符号是不是压过了人。画可以再展，猫不能复活。你救画，是把符号放在了生命上面。', 'It depends whether the symbol crushes the person. A painting can be exhibited again; a cat cannot be brought back. You save the painting, and put the symbol above life.'),
      turn('aff', '可画也不能复活。烧掉的名画，再画一张也不是原来那张。对方一直说“再画一张”，可艺术不是复制。', 'But the painting cannot come back either. A burned masterpiece, repainted, is not the same painting. You keep saying “paint another,” but art is not copying.'),
    ],
    negClosing: [
      '谢谢。我方最后讲一个很简单的画面：火很大，烟很浓，一只猫在叫。你手里有一幅画。你当然可以告诉自己，这幅画是人类文明的瑰宝。可那只猫不懂人类文明，它只知道疼。我方选猫，不是因为我方不懂艺术，是因为我方觉得，艺术如果不能在那一刻让我们对一只猫心软，那它也不配叫文明。谢谢。',
      'Thank you. Let me close with a simple image: the fire is big, the smoke is thick, a cat is crying. You have a painting in your hands. You can of course tell yourself that this painting is a treasure of human civilisation. But the cat does not understand human civilisation; it only knows pain. We choose the cat, not because we do not understand art, but because we think if art cannot make us soften toward a cat in that moment, it does not deserve to be called civilisation. Thank you.',
    ],
    affClosing: [
      '谢谢。对方说，艺术如果不能让人对一只猫心软，就不配叫文明。我方同意艺术要让人心软。可正因为艺术让人心软，我们才更知道它有多重。那只猫会死，那幅画也会死，而且画死了，后面所有世代都看不到它。我们不是在选“符号”还是“生命”，我们是在选“让一个生命活下来”还是“让一个文明记得自己曾经活过”。这个选择很难，但总得有人做。谢谢。',
      'Thank you. You say if art cannot make us soften toward a cat, it does not deserve to be called civilisation. We agree that art should soften us. But precisely because art softens us, we know how heavy it is. The cat will die; the painting will also die, and if the painting dies, every later generation loses it. We are not choosing “symbol” over “life”; we are choosing “let one life survive” over “let a civilisation remember that it once lived.” The choice is hard, but someone has to make it. Thank you.',
    ],
  }),
};
