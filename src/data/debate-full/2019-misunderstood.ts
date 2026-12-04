import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/** 2019 新国辩半决赛：被误解是不是表达者的宿命。东吴大学 vs 武汉大学。 */
export const misunderstoodFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '林圣伟 等', en: 'Lin Shengwei et al.' },
  duration: '49:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 东吴大学 · 被误解是表达者的宿命',
    en: 'Affirmative · Soochow University · being misunderstood is the expresser’s fate',
  },
  negative: {
    zh: '反方 · 武汉大学 · 被误解不是表达者的宿命',
    en: 'Negative · Wuhan University · being misunderstood is not the expresser’s fate',
  },
  summary:
    '正方把“宿命”从“每一句话都必然被误解”改成“表达者这个身份所附带的结构性风险”：只要你在原有理解之外开辟新表达，就一定会有人用旧框架误读你。反方则坚持宿命是不可改变的必然，而误解可以通过合同、法律、翻译、复述和反馈被降低。比赛的后半段从定义战转向价值战：把误解说成宿命，究竟是在安慰表达者，还是在替懒惰的表达开脱？',
  summaryEn:
    'The affirmative shifts “fate” away from “every sentence will necessarily be misunderstood” toward a structural risk built into being an expresser: whenever you open a space beyond existing understanding, someone will read you through the old frame. The negative insists that fate is an unchangeable necessity, while misunderstanding can be reduced through contracts, law, translation, restatement and feedback. The second half turns from definition to value: does calling misunderstanding fate console the expresser, or excuse the lazy one?',
  sourceNote: {
    zh: '按 2019 新国辩半决赛公开视频、赛事记录与林圣伟结辩原话整理。正方的“表达悖论”“你会输，但这场仗值得打”等段落保留原话；反方的“宿命不可改变”“合同与法律可降低误解”按现场立论复原。口语重复与抢话已删，不补造数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording, tournament record and Lin Shengwei’s original closing in the 2019 New Guobian semi-final. The affirmative’s “paradox of expression” and “you will lose, and the fight is still worth it” keep their original lines; the negative’s “fate is unchangeable” and “contract and law can reduce misunderstanding” are reconstructed from the live case. Verbal repetition and crosstalk are removed, and no data is invented. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  tags: ['辩论', '新国辩', '林圣伟', '2019', '表达', '完整全场'],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张：被误解是表达者的宿命。先澄清，我方不是说每一句话都一定被误解，也不是说误解的程度不能减轻。我方说的是：只要你是一个表达者，只要你的表达试图在既有的理解之外开辟一点新东西，你就必然要承担被旧框架误读的风险。这不是概率问题，是结构问题。你说得越新，听者越只能用旧词来装你；你说得越深，听者越只能看到自己已经懂的那一层。表达者不是站在传送带末端的人，他是第一个走进雾里的人。',
      'Thank you, Chair. We affirm: being misunderstood is the expresser’s fate. To be clear, we do not say every sentence will necessarily be misunderstood, nor that the degree of misunderstanding cannot be reduced. We say that whoever becomes an expresser, whoever tries to open a little space beyond existing understanding, necessarily bears the risk of being read through the old frame. This is not a matter of probability; it is structural. The newer what you say, the more the listener can only contain it in old words; the deeper you go, the more they see only the layer they already understand. An expresser is not the person at the end of a conveyor belt; he is the first to walk into the fog.',
    ],
    negOpening: [
      '谢谢主席。我方主张：被误解不是表达者的宿命。宿命不是“经常发生”，也不是“很难避免”。宿命是不可改变的必然，是你无论怎么努力都逃不掉的东西。可误解明明可以被降低。合同为什么要写定义？法律为什么要写构成要件？翻译为什么要反复校对？客服为什么要复述你的问题？如果误解是宿命，这些工作全部没有意义。对方把“表达者会遇到误解”偷换成“表达者必然被误解”，再把“必然”偷换成“宿命”。这不是论证，这是把程度问题偷成了性质问题。',
      'Thank you, Chair. We affirm: being misunderstood is not the expresser’s fate. Fate is not “often happens,” nor “hard to avoid.” Fate is an unchangeable necessity, something you cannot escape no matter how hard you try. But misunderstanding can plainly be reduced. Why do contracts define their terms? Why do laws specify elements? Why do translations go through repeated proofreading? Why does a support agent restate your question? If misunderstanding were fate, all of this would be meaningless. You have smuggled “expressers encounter misunderstanding” in for “expressers are necessarily misunderstood,” then smuggled “necessarily” in for “fate.” That is not argument; it turns a question of degree into a question of kind.',
    ],
    affCross: [
      turn('aff', '对方说合同、法律能降低误解。可合同解决的是“条款怎么执行”，不是“我为什么爱你”。表达者最想传达的那部分，恰恰是最容易被合同过滤掉的部分。你能用合同表达一首诗吗？', 'You say contracts and law reduce misunderstanding. But a contract settles “how the clause is enforced,” not “why I love you.” The part an expresser most wants to convey is exactly what the contract filters out. Can you express a poem in a contract?'),
      turn('neg', '不能。但辩题问的是“表达者”，不是“诗人”。新闻、教学、法律、医疗，都是表达。你不能只挑最难的诗歌，然后说所有表达都不可传达。', 'No. But the motion says “expresser,” not “poet.” Journalism, teaching, law and medicine are all expression. You cannot pick the hardest poem and then say all expression is untransmissible.'),
      turn('aff', '好，那就说教学。老师把同一道题讲给五十个人，五十个人有五十种理解。老师能保证每个人都听懂了吗？不能。老师能做的是不断换例子、不断纠错。可只要有一个学生最后说“我还是不懂”，这个表达就没有完成。', 'Fine, teaching. A teacher explains the same problem to fifty students and gets fifty understandings. Can the teacher guarantee that every one understands? No. The teacher can only keep changing examples and correcting. But as long as one student finally says, “I still don’t get it,” the expression has not been completed.'),
      turn('neg', '所以老师要继续讲，而不是说“这是宿命，算了吧”。对方把“不能保证”说成“必然失败”，恰恰会取消继续表达的理由。', 'So the teacher keeps explaining, instead of saying, “This is fate, let it go.” You turn “cannot guarantee” into “necessarily fails,” and that is exactly what cancels the reason to keep expressing.'),
    ],
    negCross: [
      turn('neg', '对方说结构性的风险就是宿命。那请问，开车有出事故的风险，事故是司机的宿命吗？', 'You say structural risk is fate. Driving carries the risk of an accident. Is an accident the driver’s fate?'),
      turn('aff', '如果这个司机明知每一次上路都可能撞死人，仍然选择上路，那风险就是这份职业的一部分。表达者也是一样：你知道会被误解，仍然选择说。宿命不是“一定发生”，是“你无法把这件事从你的选择里剥离”。', 'If a driver knows that every time he takes the road he may kill someone and still chooses to drive, the risk is part of the practice. The same for an expresser: you know you may be misunderstood and still choose to speak. Fate is not “it always happens”; it is “you cannot detach this from your choice.”'),
      turn('neg', '可司机可以系安全带、可以限速、可以修路。你把这些都叫宿命，那“宿命”这个词还有什么用？', 'But the driver can wear a seatbelt, obey speed limits, improve the road. If you call all of that fate, what work does the word “fate” do?'),
      turn('aff', '安全带降低的是死亡率，不是事故的可能性。表达技巧降低的是误解的伤害，不是误解本身。对方一直在证明“可以减轻”，我方从来没有否认。可“可以减轻”不等于“可以消除”。', 'A seatbelt lowers the death rate, not the possibility of an accident. Technique lowers the harm of misunderstanding, not misunderstanding itself. You keep proving “it can be reduced”; we never denied that. But “can be reduced” is not “can be eliminated.”'),
      turn('neg', '那你要不要承认，有些误解被消除之后，表达者可以继续往前走？如果可以被消除，它就不是宿命。', 'Then admit that some misunderstandings, once removed, let the expresser move on. If it can be removed, it is not fate.'),
      turn('aff', '一次误解可以被消除，但“下一个表达仍然可能被误解”这件事不会被消除。就像你治好一次感冒，不等于人类不会再感冒。宿命说的是这个反复回来的结构，不是某一次具体的病。', 'One misunderstanding can be removed, but “the next expression may still be misunderstood” cannot. Curing one cold does not mean humanity will never catch cold again. Fate names the structure that keeps returning, not one particular illness.'),
    ],
    free: [
      turn('neg', '对方说表达者一开口就走进雾里。可人类发明语言，就是为了走出雾。如果语言注定失败，对方现在为什么还要用语言说服我们？', 'You say the expresser walks into fog the moment he speaks. But language was invented to walk out of fog. If language is doomed to fail, why are you using it to persuade us now?'),
      turn('aff', '因为语言可以部分成功。我方从来没有说语言完全无效。可部分成功恰恰证明了“完全传达”不可能。对方用“能走出一步”证明“没有雾”，这才是偷换。', 'Because language can partly succeed. We never said it is wholly ineffective. But partial success is exactly what proves complete transmission impossible. You use “we can take one step” to prove “there is no fog.” That is the substitution.'),
      turn('neg', '如果部分成功就够，那为什么要把“被误解”说成宿命？宿命是一个让人放弃的词。', 'If partial success is enough, why call misunderstanding fate? Fate is a word that makes people give up.'),
      turn('aff', '恰恰相反。知道会被误解，才不会把“被误解”当成自己的失败。真正的失败是：你因为怕被误解，所以只说那些绝对不会被误解的话。那些话通常也是没有新意的话。', 'The opposite. Knowing you will be misunderstood is what stops you from treating misunderstanding as personal failure. The real failure is this: because you fear misunderstanding, you say only what cannot possibly be misunderstood. And those words are usually the ones with nothing new in them.'),
      turn('neg', '可对方这套说法，会不会让表达者变得懒惰？“反正会被误解，我不用精进技巧了。”', 'But does your view not make expressers lazy? “I will be misunderstood anyway, so I need not improve my craft.”'),
      turn('aff', '会有人懒惰，但这不是“宿命”造成的，是“把宿命当借口”造成的。医生知道手术有风险，不会因此不消毒；表达者知道会被误解，才更要精进。宿命不是免责声明，是责任加重。', 'Some will be lazy, but that is not caused by “fate”; it is caused by using fate as an excuse. A surgeon knows surgery has risks and does not therefore skip sterilisation. An expresser who knows misunderstanding is likely must work harder. Fate is not a disclaimer; it increases responsibility.'),
      turn('neg', '可如果对方承认技巧可以精进、误解可以减少，那“宿命”这个判断对表达者到底有什么用？它只是给人一个悲壮的姿态。', 'But if you admit technique can improve and misunderstanding can be reduced, what does the judgment “fate” actually do for the expresser? It gives him a tragic pose.'),
      turn('aff', '它让人在开口之前就知道：你说的话不属于你。它会被剪裁、被误读、被拿去支持你反对的东西。知道这一点，你仍然说，这才是表达者的尊严。', 'It makes you know before you open your mouth: your words do not belong to you. They will be cut, misread, used to support what you oppose. Knowing that, and still speaking — that is the expresser’s dignity.'),
    ],
    negClosing: [
      '谢谢。我方最后只想守住一个常识：如果一件事可以通过努力改变，我们就不要把它叫做宿命。对方说，误解会反复回来，所以是宿命。可困难会反复回来，不等于困难是宿命；疾病会反复回来，不等于疾病是宿命。人类之所以有医学、有法律、有教育，就是因为不相信那些东西是不可改变的。对方最大的问题，是把“表达者会受伤”浪漫化了。可受伤不是勋章，误解也不是宿命。一个真正尊重表达者的社会，应该告诉他：你可以被误解，但你可以学、可以改、可以要求对方复述、可以用制度把误解降到最低。把误解说成宿命，听起来很悲壮，实际上是在替懒惰的表达者开脱，也是在打击那些认真精进的人。谢谢。',
      'Thank you. I want to defend one plain intuition: if something can be changed through effort, we should not call it fate. You say misunderstanding keeps returning, therefore it is fate. But difficulties keep returning; that does not make difficulty fate. Diseases keep returning; that does not make disease fate. Medicine, law and education exist precisely because we do not believe such things are unchangeable. Your deepest problem is that you romanticise the expresser’s wound. But being wounded is not a medal, and misunderstanding is not fate. A society that truly respects expressers should say: you may be misunderstood, but you can learn, revise, ask the other to restate, and build institutions that reduce misunderstanding to a minimum. Calling misunderstanding fate sounds tragic and noble; in fact it excuses the lazy expresser and discourages the one who works hard. Thank you.',
    ],
    affClosing: [
      '谢谢。对方一直偷渡两个概念。第一个概念是：题目是“表达者的宿命”，不是“表达的宿命”。我方说的高概率，一直在证明：多数、甚至是所有的表达者都会遇到误解。对方一直用“表达不一定会出现误解”来回避这一点。第二个概念：对方说技巧可以精进。可如果你今天要说服底下的各位，在被误解的时候努力精进技巧，你好歹告诉我：我刚刚说的表达悖论到底要怎么精进？如果你没有，那我只能告诉大家一个很简单的方法：我们每一个人都不表达自己的观点。没有观点，就没有误解。我们每个人都说“这是一瓶水”，水就不会有人被误解。真正安慰的好的方式是什么？是学长进来跟我们说：你们一定会输。大家很惊讶，说那我们是不是要放弃？学长说：一个没有败战的可能性的战役，是没有奋战的价值的。我们知道一个人听到“你一定会遇到误解”，有可能会放弃；也有可能会像我们一样，拍拍你的肩膀说：对，你会被误解，但因为你的表达有价值。这个时代不缺那种毫无目的性的表达，不缺那种完全没有误解空间的表达。这个时代缺什么？缺的是我们有办法把观点传输给各位。如果你只想重塑大家知道的东西，那你是留声机；可是如果你今天愿意踏出那一步，你会成为古典里的河。谢谢。',
      'Thank you. You keep smuggling in two concepts. The first: the motion says the fate of the expresser, not the fate of expression. When we speak of a high probability, we are proving that most — perhaps all — expressers will meet misunderstanding. You keep answering with “expression does not necessarily produce misunderstanding,” which avoids the point. The second: you say technique can improve. If you want to persuade everyone here to improve their technique when misunderstood, at least tell me how to improve past the paradox of expression I just described. If you cannot, there is only one simple method: none of us expresses a view. No view, no misunderstanding. If everyone says “this is a bottle of water,” no one is misunderstood about the water. What is the right way to comfort someone? The senior came in and told us: you will definitely lose. We were shocked and asked, should we give up? He said: a battle with no possibility of defeat has no value to fight. We know that hearing “you will be misunderstood” may make someone give up. It may also let us pat your shoulder and say: yes, you will be misunderstood — and your expression is still valuable. This age does not lack expression without purpose; it does not lack expression with no room for misunderstanding. What does this age lack? It lacks a way to transmit a view to others. If you only want to repeat what everyone already knows, you are a gramophone. But if you are willing to take that step, you become a river in the classics. Thank you.',
    ],
  }),
};
