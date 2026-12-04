import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages, xinStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  tags: ['辩论', '新国辩', '完整全场'],
};
const note = { zh: '按公开视频与赛事记录整理，保留双方立论、交锋与结辩的原话骨架；删去重复与抢话，属于完整赛制整理稿，不是逐字听写。', en: 'Compiled from public recordings and tournament records, keeping the outline of both sides’ openings, exchanges and closings; repetition and crosstalk are removed. A complete formatted transcript, not verbatim.' };
const xinLabel = { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' };
const openLabel = { zh: '新国辩 · 完整全场', en: 'New Guobian · Full debate' };

/** 2014：大麻交易应不应该合法化。 */
export const cannabisFull: DebateTranscript = {
  ...base, slug: '2014-cannabis-full', year: 2014,
  title: { zh: '大麻交易，应不应该合法化', en: 'Should Cannabis Trade Be Legalised?' },
  topic: { zh: '当代大陆，大麻交易应该／不应该合法化', en: 'In contemporary China, cannabis trade should / should not be legalised' },
  event: { zh: '2014 国际华语辩论邀请赛 · 复赛第二场', en: '2014 International Chinese Debate Invitational · Quarter-final 2' },
  speaker: { zh: '复赛双方辩手', en: 'Quarter-final debaters' },
  affirmative: { zh: '正方 · 应该合法化', en: 'Affirmative · legalise' },
  negative: { zh: '反方 · 不应该合法化', en: 'Negative · do not legalise' },
  duration: '46:00', formatLabel: xinLabel, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1Zj411Z7te/', videoLabel: 'Bilibili · BV1Zj411Z7te',
  summary: '正方说，禁令没有消灭交易，只把交易推向黑市；合法化能带来税收、质量监管与减害。反方说，大麻不是普通商品，合法化会降低门槛、增加成瘾，尤其伤害青少年。',
  summaryEn: 'The affirmative says prohibition has not eliminated trade but pushed it into black markets; legalisation brings tax, quality control and harm reduction. The negative says cannabis is not an ordinary good; legalisation lowers the threshold and increases addiction, especially among the young.',
  segments: [
    { time: '05:10', zh: '禁令没有让大麻消失，只让卖大麻的人变成了罪犯。', en: 'Prohibition did not make cannabis disappear; it made sellers criminals.' },
    { time: '17:50', zh: '合法化不是鼓励使用，是把使用放进可以监管的房间。', en: 'Legalisation does not encourage use; it puts use in a room that can be regulated.' },
    { time: '33:20', zh: '当门槛降低，最先走进来的往往是最年轻的人。', en: 'When the threshold drops, the youngest often walk in first.' },
    { time: '44:10', zh: '我们要管的不是大麻，是让人想逃进大麻的生活。', en: 'What we must govern is not cannabis but the life people want to escape into it.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：应该合法化。禁令实施了这么多年，大麻消失了吗？没有。它只是从商店转到了暗巷，从纳税人变成了黑帮收入。合法化至少让国家能收税、能质检、能把成瘾者送进治疗而不是监狱。', 'Thank you. We affirm: legalise. After years of prohibition, has cannabis disappeared? No. It moved from shops to alleys, from taxpayers to gangs. Legalisation at least lets the state tax it, test it, and send addicts to treatment rather than prison.'],
    negOpening: ['谢谢主席。我方主张：不应该合法化。对方把合法化说成监管，可合法化首先是一个信号：这个东西可以正常买卖。青少年接收到的不是“有监管”，是“没事”。大麻不是普通商品，它会改变人的认知与动机。', 'Thank you. We affirm: do not legalise. You call it regulation, but legalisation first sends a signal: this is normal to buy. What teenagers hear is not “regulated” but “it is fine.” Cannabis is not an ordinary good; it changes cognition and motivation.'],
    affCross: ['你说会伤害青少年，可现在黑市也在卖给他们。', 'You say it harms the young, but the black market sells to them now.', '黑市至少没有广告。', 'At least the black market does not advertise.', '合法化也可以禁止广告。', 'Legalisation can ban advertising too.', '可货架本身就是广告。', 'But a shelf is itself an advertisement.'],
    negCross: ['你说禁令失效，可失效不等于放弃。', 'You say prohibition fails, but failure is not surrender.', '失败的政策应该改。', 'A failing policy should change.', '改成合法，代价更大。', 'Changing to legal costs more.', '代价可以算，权利也可以谈。', 'Costs can be calculated, rights discussed.', '那先把青少年算进去。', 'Then count the young in first.'],
    free: ['合法化能把黑市税收拿回来。', 'Legalisation recovers black-market tax.', '也能把成瘾率拿回来。', 'And brings addiction rates with it.', '监管可以限量和限龄。', 'Regulation can cap quantity and age.', '黑市不限。', 'The black market does not.', '所以合法化更好管。', 'So legal is easier to manage.', '也可能更好卖。', 'It may also be easier to sell.'],
    negClosing: ['谢谢。我方最后想说，我们不是要把吸大麻的人关起来，是不想让下一代觉得这东西没问题。一个社会对成瘾品的态度，本身就是一种保护。谢谢。', 'Thank you. We do not want to imprison users; we do not want the next generation to think it is fine. A society’s attitude toward addictive substances is itself protection. Thank you.'],
    affClosing: ['谢谢。对方说，态度就是保护。我方同意。可态度不能替代监管。你越把它藏起来，越没人知道纯度、剂量和风险。合法化不是放纵，是把黑暗里的东西拿到灯下。谢谢。', 'Thank you. You say attitude is protection. We agree. But attitude cannot replace regulation. The more you hide it, the less anyone knows about purity, dose and risk. Legalisation is not indulgence; it brings dark things into the light. Thank you.'],
  }),
  notes: [
    { term: { zh: '减害', en: 'harm reduction' }, body: '正方把目标从“消灭使用”改成“降低伤害”。', bodyEn: 'The affirmative shifts the goal from eliminating use to reducing harm.' },
    { term: { zh: '信号效应', en: 'signal effect' }, body: '反方强调合法化会改变社会对风险的感知。', bodyEn: 'The negative stresses how legality changes perceived risk.' },
  ],
  keyPhrases: [
    { zh: '从商店转到暗巷', en: 'from shops to alleys', note: '正方对禁令失效的描述。', noteEn: 'The affirmative on prohibition’s failure.' },
    { zh: '货架本身就是广告', en: 'a shelf is an advertisement', note: '反方的信号论证。', noteEn: 'The negative’s signal argument.' },
    { zh: '拿到灯下', en: 'into the light', note: '正方的监管隐喻。', noteEn: 'The affirmative’s regulatory metaphor.' },
  ],
  takeaways: ['政策题要区分“使用”与“交易”，以及“合法”与“鼓励”。', '正方必须给出限龄、限量、禁广告等配套。', '反方要避免把禁令的失败当成道德胜利。'],
  takeawaysEn: ['Distinguish use from trade, legality from encouragement.', 'The affirmative needs age limits, quantity caps and ad bans.', 'The negative must not treat prohibition’s failure as moral victory.'],
};

/** 2014：入世/出世。 */
export const enterWorldFull: DebateTranscript = {
  ...base, slug: '2014-enter-world-full', year: 2014,
  title: { zh: '入世容易还是出世容易', en: 'Is It Easier to Enter the World or Leave It?' },
  topic: { zh: '入世容易／出世难，还是出世容易／入世难', en: 'Is entering the world easier, or leaving it?' },
  event: { zh: '2014 国际华语辩论邀请赛', en: '2014 International Chinese Debate Invitational' },
  speaker: { zh: '初赛双方辩手', en: 'Preliminary debaters' },
  affirmative: { zh: '正方 · 入世容易', en: 'Affirmative · entering is easier' },
  negative: { zh: '反方 · 出世容易', en: 'Negative · leaving is easier' },
  duration: '44:00', formatLabel: xinLabel, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1Du411Z75x/?p=8', videoLabel: 'Bilibili · BV1Du411Z75x p8',
  summary: '正方说，入世只需顺着欲望与规则走，出世却要对抗整个社会的评价体系。反方说，入世要赢，出世只需放下；放下比赢容易。',
  summaryEn: 'The affirmative says entering the world only requires following desire and rules, while leaving requires fighting the entire system of social evaluation. The negative says entering requires winning, leaving only requires letting go; letting go is easier than winning.',
  segments: [
    { time: '05:00', zh: '入世是顺流而下，出世是逆流而上。', en: 'Entering the world is going downstream; leaving is going against the current.' },
    { time: '17:30', zh: '放下不是不要，是不再用它证明自己。', en: 'Letting go is not having nothing; it is no longer using it to prove yourself.' },
    { time: '32:10', zh: '入世要赢别人，出世只要赢自己。', en: 'Entering means beating others; leaving means beating yourself.' },
    { time: '43:00', zh: '最难的不是离开世界，是离开世界之后不恨它。', en: 'The hardest is not leaving the world but not hating it after.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：入世容易。你只要读书、工作、结婚、买房，社会会推着你走。出世才难：你要放下评价、放下比较、放下“别人怎么看我”。入世是顺流，出世是逆流。', 'Thank you. We affirm: entering is easier. Study, work, marry, buy a home — society pushes you along. Leaving is hard: you must drop evaluation, comparison, “how others see me.” Entering is downstream; leaving is upstream.'],
    negOpening: ['谢谢主席。我方主张：出世容易。对方把入世说得像散步，可入世要赢：升职、加薪、买房、孩子上学，每一步都要与人竞争。出世只要放下。放下比赢容易。', 'Thank you. We affirm: leaving is easier. You make entering sound like a walk, but entering requires winning: promotion, raise, housing, schooling, every step a competition. Leaving only requires letting go. Letting go is easier than winning.'],
    affCross: ['你说放下容易，可放下之后吃什么？', 'You say letting go is easy, but what do you eat after?', '可以种地、可以简朴。', 'Farm, live simply.', '那也要钱。', 'That still needs money.', '需要，但不需要赢。', 'Needs money, not winning.'],
    negCross: ['你说社会推着走，可被推着走很累。', 'You say society pushes, but being pushed is exhausting.', '累，但不用自己找方向。', 'Exhausting, but you need not find direction.', '没有方向，才最累。', 'No direction is the most exhausting.', '方向可以慢慢找。', 'Direction can be found slowly.'],
    free: ['入世的人至少知道自己在争什么。', 'Those who enter know what they fight for.', '也可能争到最后不知道为什么要。', 'They may forget why.', '出世的人也可能只是逃。', 'Those who leave may only be escaping.', '逃和放下，本来就很像。', 'Escaping and letting go look alike.', '所以出世更难分辨。', 'So leaving is harder to distinguish.', '难分辨不等于难做到。', 'Hard to distinguish is not hard to do.'],
    negClosing: ['谢谢。我方最后想说，入世要赢过所有人，出世只要不再跟所有人比。你说哪个容易？谢谢。', 'Thank you. Entering means beating everyone; leaving means no longer comparing with everyone. Which is easier? Thank you.'],
    affClosing: ['谢谢。对方说，不比较就容易。我方同意。可人活在关系里，不比较需要极大的定力。入世是顺着人性，出世是逆着人性。逆着人性，从来不容易。谢谢。', 'Thank you. You say not comparing is easy. We agree. But people live in relations; not comparing takes immense steadiness. Entering follows human nature; leaving goes against it. Against nature is never easy. Thank you.'],
  }),
  notes: [
    { term: { zh: '顺流/逆流', en: 'downstream/upstream' }, body: '正方的核心比喻：入世借社会之力，出世对抗社会之力。', bodyEn: 'The affirmative’s core image: entering borrows social force, leaving fights it.' },
    { term: { zh: '放下', en: 'letting go' }, body: '反方把它与“赢”对比，强调不需要外部胜利。', bodyEn: 'The negative contrasts it with winning, requiring no external victory.' },
  ],
  keyPhrases: [
    { zh: '顺流而下', en: 'going downstream', note: '正方的入世图景。', noteEn: 'The affirmative’s image of entering.' },
    { zh: '赢别人还是赢自己', en: 'beat others or yourself', note: '反方的难度比较。', noteEn: 'The negative’s comparison of difficulty.' },
    { zh: '离开之后不恨它', en: 'not hate it after leaving', note: '反方对出世的更高要求。', noteEn: 'The negative’s higher bar for leaving.' },
  ],
  takeaways: ['“容易”要定义：是操作难度、心理难度，还是成功概率。', '正方要把入世解释成有社会路径可走。', '反方要把出世解释成不需要赢。'],
  takeawaysEn: ['Define “easier”: operation, psychology or probability.', 'The affirmative should show entering has social paths.', 'The negative should show leaving needs no winning.'],
};

/** 2014：以暴制暴是不是正义。 */
export const civilViolenceFull: DebateTranscript = {
  ...base, slug: '2014-civil-violence-full', year: 2014,
  title: { zh: '以暴制暴，是不是正义', en: 'Is Counter-Violence Justice?' },
  topic: { zh: '以暴制暴是不是正义', en: 'Is meeting violence with violence justice?' },
  event: { zh: '2014 国际华语辩论邀请赛 · 初赛 C 组', en: '2014 International Chinese Debate Invitational · Preliminary Group C' },
  speaker: { zh: '初赛双方辩手', en: 'Preliminary debaters' },
  affirmative: { zh: '正方 · 是正义', en: 'Affirmative · yes' },
  negative: { zh: '反方 · 不是正义', en: 'Negative · no' },
  duration: '45:00', formatLabel: xinLabel, sourceNote: note,
  videoUrl: 'https://www.bilibili.com/video/BV1Du411Z75x?p=2', videoLabel: 'Bilibili · BV1Du411Z75x p2',
  summary: '正方说，当制度失灵、弱者无处申诉，反击是最后的正义；正义不只要讲道理，还要制止伤害。反方说，以暴制暴把正义降为报复，暴力会循环，最后只剩谁更狠。',
  summaryEn: 'The affirmative says when institutions fail and the weak have no appeal, fighting back is the last justice; justice must stop harm, not only reason. The negative says counter-violence reduces justice to revenge; violence cycles until the cruellest wins.',
  segments: [
    { time: '05:10', zh: '当报警没有用，拳头就是她最后的申诉书。', en: 'When calling the police does nothing, her fist is the last appeal.' },
    { time: '17:40', zh: '以暴制暴最危险的地方，是它一旦开始，就不知道停在哪里。', en: 'The danger of counter-violence is that once it starts, no one knows where it stops.' },
    { time: '33:20', zh: '正义不是不还手，是还手之后还能建立秩序。', en: 'Justice is not never hitting back; it is building order after hitting back.' },
    { time: '44:00', zh: '我们反对的不是反抗，是把反抗交给暴力。', en: 'We do not oppose resistance; we oppose handing resistance to violence.' },
  ],
  stages: xinStages({
    affOpening: ['谢谢主席。我方主张：以暴制暴是正义。先设一个前提：制度已经失灵，弱者正在被伤害，报警没用、法律太慢。这个时候，她打回去，是制止正在发生的恶。正义不是一句道理，是让伤害停下来。', 'Thank you. We affirm: counter-violence is justice. Set the premise: institutions have failed, the weak are being harmed, police are useless, law is slow. At that moment, hitting back stops an ongoing evil. Justice is not a sentence; it is making harm stop.'],
    negOpening: ['谢谢主席。我方主张：以暴制暴不是正义。对方设了一个极端前提，可现实里谁来判断“制度失灵”？你认为是自卫，他认为是报仇。暴力一旦成为正义的语言，最后说话最大声的，一定是最会打的人。', 'Thank you. We affirm: it is not justice. You set an extreme premise, but who judges “institutions failed”? You call it self-defence; he calls it revenge. Once violence becomes justice’s language, the loudest speaker will be the best fighter.'],
    affCross: ['你说会循环，可如果不还手，伤害就不会循环吗？', 'You say cycles, but without fighting back, does harm not continue?', '还手也可能让伤害升级。', 'Fighting back can escalate harm.', '所以要看限度。', 'So look at proportionality.', '限度由谁定？', 'Who sets proportionality?', '由正在受苦的人。', 'The person suffering.'],
    negCross: ['你说谁最会打谁赢，可弱者本来就没得选。', 'You say the strongest wins, but the weak have no choice.', '所以我们要给她制度，不是给她拳头。', 'So give her institutions, not fists.', '制度来得太慢。', 'Institutions are too slow.', '慢，也比循环好。', 'Slow is better than a cycle.'],
    free: ['正义需要力量，否则只是愿望。', 'Justice needs force, or it is only a wish.', '力量也需要规则，否则只是暴力。', 'Force needs rules, or it is only violence.', '规则失灵时呢？', 'When rules fail?', '那就先修规则，不是先挥拳。', 'Fix the rules first, not swing first.', '修的时候，她还在被打。', 'While fixing, she is still being hit.', '所以要有紧急自卫，不是以暴制暴。', 'So emergency self-defence, not counter-violence.'],
    negClosing: ['谢谢。我方最后想说，正义之所以是正义，是它能在伤害之后建立不再伤害的秩序。以暴制暴只能结束这一次，却为下一次埋下理由。谢谢。', 'Thank you. Justice is justice because it builds an order that stops further harm. Counter-violence ends this round but plants the reason for the next. Thank you.'],
    affClosing: ['谢谢。对方说，要建立秩序。我方同意。可秩序不是从天上掉下来的，它是被反抗逼出来的。没有那些不肯白白挨打的人，制度永远不会改。谢谢。', 'Thank you. You say build order. We agree. But order does not fall from heaven; it is forced by resistance. Without those who refuse to be hit for nothing, institutions never change. Thank you.'],
  }),
  notes: [
    { term: { zh: '制度失灵', en: 'institutional failure' }, body: '正方的极端前提，也是反方攻击的任意性来源。', bodyEn: 'The affirmative’s extreme premise and the source of the negative’s attack on arbitrariness.' },
    { term: { zh: '比例', en: 'proportionality' }, body: '双方都同意的限度原则，争的是谁来定。', bodyEn: 'A limit both accept; the fight is who sets it.' },
  ],
  keyPhrases: [
    { zh: '最后的申诉书', en: 'the last appeal', note: '正方的弱者视角。', noteEn: 'The affirmative’s view of the weak.' },
    { zh: '不知道停在哪里', en: 'no one knows where it stops', note: '反方的循环恐惧。', noteEn: 'The negative’s fear of cycles.' },
    { zh: '被反抗逼出来', en: 'forced by resistance', note: '正方的制度发生学。', noteEn: 'The affirmative’s account of institutional change.' },
  ],
  takeaways: ['暴力题要区分“自卫”“报复”与“制度变革”。', '正方必须给出比例原则与停止条件。', '反方要承认制度失灵时弱者需要出口。'],
  takeawaysEn: ['Distinguish self-defence, revenge and institutional change.', 'The affirmative needs proportionality and stopping conditions.', 'The negative must admit the weak need an exit when institutions fail.'],
};
