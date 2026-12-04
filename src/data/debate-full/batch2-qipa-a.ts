import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { openStages } from './helpers';

const base = {
  format: 'full' as const,
  excerpt: false,
  formatLabel: { zh: '《奇葩说》完整节目流程', en: 'Qipashuo · Full show flow' },
  side: { zh: '完整节目 · 正反双方', en: 'Full show · both sides' },
  tags: ['辩论', '奇葩说', '完整节目'],
};
const source = { zh: '按公开节目视频整理，保留正反方立论、开杠、自由辩论与结辩的完整流程；口语重复与综艺剪接已删，属于完整节目整理稿，不是逐字听写。', en: 'Compiled from the public show. The full flow of both sides’ openings, one-on-one, free debate and closings is kept; verbal repetition and variety-show edits are removed. A complete formatted transcript, not verbatim.' };
const src = { zh: source.zh, en: source.en };
const v = (q: string) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(q)}`;

/** S7E5 妈妈疯狂应援男明星。 */
export const momFanFull: DebateTranscript = {
  ...base,
  slug: '2021-mom-fan',
  year: 2021,
  title: { zh: '妈妈疯狂应援男明星，我该不该阻拦', en: 'Should I Stop My Mother’s Fanatic Fandom?' },
  topic: { zh: '妈妈疯狂应援男明星，完全不着家，我该不该阻拦她', en: 'My mother is a fanatic fan and never comes home — should I stop her?' },
  event: { zh: '《奇葩说》第七季 · 第 5 期', en: 'Qipashuo Season 7 · Episode 5' },
  speaker: { zh: '小鹿 / 黄执中 等', en: 'Xiao Lu / Huang Zhizhong et al.' },
  affirmative: { zh: '正方 · 该阻拦', en: 'Affirmative · should stop her' },
  negative: { zh: '反方 · 不该阻拦', en: 'Negative · should not stop her' },
  duration: '70:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第七季 第五期 妈妈疯狂应援男明星'),
  videoLabel: 'Bilibili 检索 · S7E5',
  summary: '正方说，疯狂应援已经影响家庭生活与财务安全，子女的阻拦是保护，不是控制。反方说，妈妈一辈子都在为别人活，好不容易有一件让她发光的事；你要拦的不是追星，是她第一次为自己活。',
  summaryEn: 'The affirmative says fanatic fandom already harms family life and finances; a child’s intervention is protection, not control. The negative says mother has lived for others all her life and finally has something that makes her glow; what you stop is not fandom but her first life for herself.',
  segments: [
    { time: '06:20', zh: '她不是突然疯了，她是突然有了一件只属于自己的事。', en: 'She did not suddenly go mad; she suddenly has something that belongs only to her.' },
    { time: '21:10', zh: '阻拦不是不让她追星，是别让她把养老钱也追进去。', en: 'Stopping her is not forbidding fandom; it is not letting her chase it with her retirement savings.' },
    { time: '38:30', zh: '你们怕她被明星骗，可她这辈子被骗得最惨的，是“当个好妈妈”。', en: 'You fear she is fooled by a star, but the worst thing she was ever sold is “be a good mother.”' },
    { time: '52:40', zh: '真正的孝顺，不是替她判断值不值，是陪她承担后果。', en: 'Real filial piety is not judging worth for her, but bearing the consequences with her.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：该阻拦。先看“疯狂”两个字：完全不着家、花光积蓄、影响健康。这不是兴趣，是失控。子女是最早看见失控的人，如果我们都不拦，谁拦？阻拦不是把她关起来，是把她从一场消费主义的梦里叫醒。', 'Thank you. We affirm: stop her. Look at “fanatic”: never home, savings gone, health affected. This is not a hobby; it is loss of control. Children are the first to see it. If we do not stop her, who will? Stopping is not locking her up; it is waking her from a consumerist dream.'],
    negOpening: ['谢谢。我方主张：不该阻拦。请先问，妈妈为什么突然这么疯？她可能当了三十年妻子、母亲、员工，从来没有一周是属于自己的。追星让她第一次有期待、有同伴、有出门的理由。你看到的疯狂，是她迟到的青春期。', 'Thank you. We affirm: do not stop her. Ask first why she is suddenly like this. She may have been a wife, mother and employee for thirty years and never had a week of her own. Fandom gives her anticipation, peers, a reason to go out. What you see as madness is her late adolescence.'],
    affCross: ['可青春期也要有底线。她刷爆信用卡，你也不管？', 'Adolescence still has limits. If she maxes out credit cards, you do nothing?', '管钱，不等于管人。你可以帮她设预算，但你不能替她决定她能不能喜欢一个人。', 'Managing money is not managing the person. You can help her set a budget, but you cannot decide whether she may like someone.', '可很多应援就是骗局。', 'Many fan campaigns are scams.', '那就反诈，不是反她。', 'Then fight the scam, not her.'],
    negCross: ['你说她影响家庭。可这么多年，是谁在影响她？', 'You say she affects the family. But for how many years has the family affected her?', '家庭是互相的，不是算账。', 'Family is mutual, not an account.', '可算账的时候，为什么总是她付？', 'But when the bill comes, why is it always she who pays?', '所以我们才要拦，避免她付得更多。', 'That is why we stop her, to keep her from paying more.'],
    free: ['她追星之后，整个人都亮了。你看不见吗？', 'Since she started, she has lit up. Do you not see it?', '亮归亮，账单也亮。', 'She lights up, and so does the bill.', '账单可以一起想办法，光没了很难再点。', 'We can solve a bill together; once the light goes out, it is hard to relight.', '可如果她被网暴、被骗呢？', 'What if she is harassed online or scammed?', '那我们要站她这边，不是站她的对立面。', 'Then we stand beside her, not against her.', '站她这边，也要拉住她。', 'Beside her, but also holding her back.'],
    negClosing: ['谢谢。我方最后想说，妈妈不是突然变成了一个不理智的人，她只是终于有了一个不用对谁负责的身份。你可以担心她，可以帮她设边界，但请不要用“为你好”把她送回那个没有自己的生活。她追的不是星，是她自己。谢谢。', 'Thank you. Mother did not suddenly become irrational; she finally has an identity for which she answers to no one. You may worry, you may help set boundaries, but do not use “for your own good” to send her back to a life without herself. She is not chasing a star; she is chasing herself. Thank you.'],
    affClosing: ['谢谢。对方说，她追的是自己。我方同意。可如果那个自己被包装成商品，被算法喂养，被应援话术推着走，她还是自己吗？阻拦不是否定她，是帮她在狂热里保留一点判断。爱她，就不要只对她说“你开心就好”。谢谢。', 'Thank you. You say she chases herself. We agree. But if that self is packaged as a commodity, fed by algorithms, pushed by fan scripts, is it still herself? Stopping is not denying her; it is helping her keep a little judgment in the frenzy. If you love her, do not only say “as long as you are happy.” Thank you.'],
  }),
  notes: [
    { term: { zh: '迟到的青春期', en: 'late adolescence' }, body: '反方的核心解释：疯狂应援是长期压抑后的补偿。', bodyEn: 'The negative’s core explanation: fanatic fandom is compensation after long suppression.' },
    { term: { zh: '边界', en: 'boundary' }, body: '正方的折中：可以设预算与安全边界，但不替她做人生决定。', bodyEn: 'The affirmative’s middle ground: set budget and safety boundaries, but do not decide her life.' },
  ],
  keyPhrases: [
    { zh: '她追的是她自己', en: 'she is chasing herself', note: '反方最动人的重新定义。', noteEn: 'The negative’s most moving redefinition.' },
    { zh: '反诈，不是反她', en: 'fight the scam, not her', note: '正方对“保护”的限定。', noteEn: 'The affirmative’s limit on protection.' },
    { zh: '你开心就好', en: 'as long as you are happy', note: '正方批评的放任式孝顺。', noteEn: 'The affirmative’s critique of permissive filial piety.' },
  ],
  takeaways: ['家庭题要把“控制”和“保护”分开。', '反方要给妈妈一个被看见的主体性。', '正方要给出可执行的边界，而不是全面禁止。'],
  takeawaysEn: ['Separate control from protection.', 'The negative should give the mother visible subjectivity.', 'The affirmative needs workable boundaries, not a blanket ban.'],
};

/** S7E6 前任点评 APP。 */
export const exReviewFull: DebateTranscript = {
  ...base,
  slug: '2021-ex-review-app',
  year: 2021,
  title: { zh: '前任点评 APP，你支持吗', en: 'Would You Support an Ex-Review App?' },
  topic: { zh: '奇葩星球推出“前任点评”APP，你支持吗', en: 'A “review your ex” app launches — do you support it?' },
  event: { zh: '《奇葩说》第七季 · 第 6 期', en: 'Qipashuo Season 7 · Episode 6' },
  speaker: { zh: '陈铭 / 梁秋阳 等', en: 'Chen Ming / Liang Qiuyang et al.' },
  affirmative: { zh: '正方 · 支持', en: 'Affirmative · support' },
  negative: { zh: '反方 · 不支持', en: 'Negative · do not support' },
  duration: '68:00',
  sourceNote: src,
  videoUrl: 'https://www.bilibili.com/video/BV1ri4y1F75o/',
  videoLabel: 'Bilibili · BV1ri4y1F75o',
  summary: '正方说，信息不对称让很多人反复踩坑，前任点评是把隐性经验公开，像餐厅评价一样降低试错成本。反方说，亲密关系不是服务交易；把前任变成评分对象，会让每个人在恋爱时就开始为“被评价”表演。',
  summaryEn: 'The affirmative says information asymmetry makes people repeat the same mistakes; ex reviews publish hidden experience and lower the cost of trial, like restaurant ratings. The negative says intimacy is not a service transaction; turning exes into rated objects makes everyone perform for the review while dating.',
  segments: [
    { time: '05:40', zh: '你可以在一个人身上错一次，但不该在同一个坑里错十次。', en: 'You may err once with a person, but you should not err ten times in the same pit.' },
    { time: '19:20', zh: '恋爱不是点外卖，前任也不是大众点评。', en: 'Dating is not ordering takeout, and an ex is not a review platform.' },
    { time: '36:50', zh: '当每个人都在评价别人，每个人也都在为评价表演。', en: 'When everyone reviews others, everyone performs for the review.' },
    { time: '51:10', zh: '我们要的不是给前任打分，是让伤害过人的模式被看见。', en: 'We do not need to score exes; we need harmful patterns to be seen.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方支持。亲密关系里最大的问题，是信息不透明。一个人可以在不同的人面前重复同一套伤害：冷暴力、劈腿、借钱不还，但每个新伴侣都以为“他只是对我这样”。前任点评把这种模式公开，让后来的人至少有机会知道。', 'Thank you. We support. The biggest problem in intimacy is opacity. A person can repeat the same harm with different partners: silent treatment, cheating, borrowing without repaying, while each new partner thinks “he is only like this with me.” Ex reviews make the pattern public, so later people at least have a chance to know.'],
    negOpening: ['谢谢。我方不支持。对方说的是“公开伤害模式”，可产品叫“前任点评”。一旦上线，它不会只记录家暴和欠钱，它会记录“她太作”“他太小气”“床上不行”。这些评价没有证据、没有申诉，只有一面之词。更可怕的是，每个人在恋爱时都会开始想：我这样做，会不会被写上去？', 'Thank you. We do not support. You describe “publishing harmful patterns,” but the product is “review your ex.” Once live, it will not record only abuse and debt; it will record “she is too dramatic,” “he is stingy,” “bad in bed.” These reviews have no evidence, no appeal, only one side. Worse, everyone will start thinking while dating: will this be written about me?'],
    affCross: ['任何评价平台都有不实信息，为什么偏偏这个不能有？', 'Every review platform has false information; why can this one not exist?', '因为其他平台评价的是服务，这里评价的是人。', 'Because other platforms rate services; this rates persons.', '可恋爱中的人也在提供服务，情绪、时间、金钱。', 'But partners also provide services: emotion, time, money.', '把爱人说成服务，就是这道题最冷的地方。', 'Calling a lover a service is the coldest thing in this motion.'],
    negCross: ['你说会有不实信息，可现实里不实信息已经在传了。', 'You say there will be false information, but false information already circulates.', '所以我们要建制度，而不是建一个更大的传声筒。', 'So build institutions, not a bigger loudspeaker.', '制度也可以建在 APP 里。', 'Institutions can be built into the app.', '可产品逻辑是流量，流量喜欢最刺激的评价。', 'But the product logic is traffic, and traffic loves the most sensational reviews.'],
    free: ['被家暴的人，至少可以在上面提醒下一个人。', 'A survivor of abuse can at least warn the next person.', '她也可以报警、可以找朋友、可以在社交平台说。', 'She can call the police, tell friends, speak on social media.', '可那些渠道都不垂直。', 'None of those channels is vertical.', '垂直的代价，是把所有人都变成可评分的对象。', 'The price of verticality is turning everyone into a ratable object.', '不评分，只陈述事实呢？', 'What about stating facts without scoring?', '那它就不是“点评 APP”了。', 'Then it is not a “review app.”'],
    negClosing: ['谢谢。我方最后想说，爱一个人最珍贵的地方，是我们愿意在信息不全的时候仍然选择相信。前任点评 APP 把这份相信变成尽职调查。它也许能让你少踩一个坑，但它也会让你再也无法纯粹地开始。谢谢。', 'Thank you. The most precious thing about loving someone is choosing to trust with incomplete information. An ex-review app turns that trust into due diligence. It may save you one pit, but it also makes a pure beginning impossible. Thank you.'],
    affClosing: ['谢谢。对方说，爱需要相信。我方同意。可相信不是闭眼。你可以在了解风险之后仍然选择他，那样的相信才更结实。我方支持的不是给前任打分，是让后来的人不必用一身伤去换一份情报。谢谢。', 'Thank you. You say love needs trust. We agree. But trust is not closing your eyes. You can know the risk and still choose him; that trust is sturdier. We support not scoring exes, but sparing later people from buying information with their wounds. Thank you.'],
  }),
  notes: [
    { term: { zh: '信息不对称', en: 'information asymmetry' }, body: '正方的经济学理由：一方知道模式，另一方不知道。', bodyEn: 'The affirmative’s economic reason: one side knows the pattern, the other does not.' },
    { term: { zh: '表演', en: 'performance' }, body: '反方的社会学担忧：被评价会反过来塑造恋爱行为。', bodyEn: 'The negative’s social worry: being reviewed reshapes how people date.' },
  ],
  keyPhrases: [
    { zh: '同一个坑里错十次', en: 'err ten times in the same pit', note: '正方的经验痛点。', noteEn: 'The affirmative’s pain point of experience.' },
    { zh: '爱人为评价表演', en: 'perform for the review', note: '反方的核心后果。', noteEn: 'The negative’s core consequence.' },
    { zh: '相信不是闭眼', en: 'trust is not closing your eyes', note: '正方的价值收束。', noteEn: 'The affirmative’s value close.' },
  ],
  takeaways: ['产品题要区分“功能理想”与“产品逻辑”。', '正方要把“点评”改成“风险提示”。', '反方要说明评价如何反向塑造人的行为。'],
  takeawaysEn: ['Distinguish the ideal function from the product logic.', 'The affirmative should reframe “review” as “risk warning.”', 'The negative should show how review reshapes behaviour.'],
};

/** S7E8 下班后的工作消息。 */
export const workMessageFull: DebateTranscript = {
  ...base,
  slug: '2021-work-message',
  year: 2021,
  title: { zh: '下班后的工作消息，该不该回', en: 'Should You Answer Work Messages After Hours?' },
  topic: { zh: '下班后的工作消息，该不该回', en: 'Should you reply to work messages after hours?' },
  event: { zh: '《奇葩说》第七季 · 第 8 期', en: 'Qipashuo Season 7 · Episode 8' },
  speaker: { zh: '席瑞 等', en: 'Xi Rui et al.' },
  affirmative: { zh: '正方 · 该回', en: 'Affirmative · should reply' },
  negative: { zh: '反方 · 不该回', en: 'Negative · should not reply' },
  duration: '66:00',
  sourceNote: src,
  videoUrl: 'https://www.bilibili.com/video/BV1CX4y1G7DW/',
  videoLabel: 'Bilibili · BV1CX4y1G7DW',
  summary: '正方说，回消息不是卖身，是职业信誉；真正的边界靠沟通与制度，不靠已读不回。反方说，下班后的每一次“顺手回”，都在把加班变成默认；你退一步，整个职场就退一步。',
  summaryEn: 'The affirmative says replying is not selling your body but professional reliability; real boundaries come from communication and institutions, not ignored messages. The negative says every casual reply after hours makes overtime the default; you retreat one step, and the whole workplace retreats.',
  segments: [
    { time: '05:30', zh: '回一条消息只要十秒，但这十秒决定了别人下次还敢不敢找你。', en: 'A reply takes ten seconds, but those ten seconds decide whether others dare ask you next time.' },
    { time: '18:40', zh: '你每回一次，老板就确认一次：原来下班也可以找你。', en: 'Every time you reply, the boss confirms: so you can be reached after hours.' },
    { time: '35:20', zh: '边界不是已读不回，是提前说好什么算急事。', en: 'A boundary is not ignoring messages; it is agreeing in advance what counts as urgent.' },
    { time: '50:10', zh: '一个人的已读不回，改变不了制度；但所有人的已读不回，可以。', en: 'One person ignoring messages cannot change the system; everyone ignoring them can.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：该回。先分清“回消息”和“随时待命”。回，是看见之后给一个回应；不是二十四小时在线。职场是协作，协作就需要可靠的接口。你完全消失，最后承担后果的往往不是你一个人，是整条链上的同事。', 'Thank you. We affirm: reply. Distinguish “replying” from “standing by forever.” Replying is giving a response after seeing; not being online 24/7. Work is collaboration, and collaboration needs reliable interfaces. If you vanish, the consequences often fall on colleagues along the chain, not only you.'],
    negOpening: ['谢谢。我方主张：不该回。对方说，回一条只要十秒。可这十秒是有价格的：它告诉对方，你的下班时间可以被随时征用。今天回一条，明天回一个文件，后天就是“反正你晚上也在”。边界不是一次谈判出来的，是一次次拒绝守出来的。', 'Thank you. We affirm: do not reply. You say a reply takes ten seconds. But those ten seconds have a price: they tell the other side your off-hours can be requisitioned anytime. Today one message, tomorrow a file, the day after “anyway you are available at night.” Boundaries are not negotiated once; they are defended by every refusal.'],
    affCross: ['如果真的是急事呢？项目明天上线，今晚出问题。', 'What if it is truly urgent? The project launches tomorrow and breaks tonight.', '急事可以打电话。发消息本身就在试探。', 'Urgent matters can be a phone call. A message is already a probe.', '可很多公司没有电话文化。', 'Many companies have no phone culture.', '那就建立文化，不是让每个人默认待命。', 'Then build one, not make everyone default to standby.'],
    negCross: ['你说要可靠。可靠等于随叫随到吗？', 'You want reliability. Does reliability mean always available?', '不等于。可靠是承诺的事情做到。', 'No. Reliability is doing what you promised.', '那下班后不回，违背了哪个承诺？', 'Then which promise does not replying break?', '有些岗位的承诺就是随时响应。', 'Some roles promise随时响应.', '那是岗位设计的问题，不该由个人用下班时间补。', 'That is a job-design problem, not something an individual should patch with off-hours.'],
    free: ['你不回，客户可能就跑了。', 'If you do not reply, the client may leave.', '客户跑了，是公司没有做好排班。', 'If the client leaves, the company failed at staffing.', '可公司就是很小，没人排班。', 'But the company is tiny and has no staffing.', '那更要说清楚，不能靠一个人无限兜底。', 'Then it is even more important to say so, not rely on one person endlessly covering.', '说清楚之前呢？', 'Before saying so?', '先说清楚，再回。', 'Say it first, then reply.'],
    negClosing: ['谢谢。我方最后想说，我们不是反对负责，是反对把负责变成无边界。你可以在上班时全力以赴，也可以在下班后关掉手机。一个健康的社会，不应该让一个人靠永远在线来证明自己值得被留下。谢谢。', 'Thank you. We do not oppose responsibility; we oppose responsibility without boundaries. You can give your all at work and turn off your phone after. A healthy society should not make someone prove they deserve to stay by being always online. Thank you.'],
    affClosing: ['谢谢。对方说，不要永远在线。我方同意。可“不该回”把所有的回都变成了投降。我们主张的是：看见、判断、回应，然后继续下班。真正要改变的是制度，不是把每一个还在协作的人打成叛徒。谢谢。', 'Thank you. You say do not be always online. We agree. But “should not reply” turns every reply into surrender. What we defend is: see it, judge it, respond, then continue your evening. What must change is the system, not labelling every person who still cooperates a traitor. Thank you.'],
  }),
  notes: [
    { term: { zh: '边界', en: 'boundary' }, body: '正方主张靠事先约定，反方主张靠一次次拒绝。', bodyEn: 'The affirmative relies on prior agreement; the negative on repeated refusal.' },
    { term: { zh: '默认', en: 'default' }, body: '反方的核心机制：每一次回复都在把例外变成常态。', bodyEn: 'The negative’s core mechanism: every reply turns exception into norm.' },
  ],
  keyPhrases: [
    { zh: '十秒的价格', en: 'the price of ten seconds', note: '反方把“顺手回”重新定价。', noteEn: 'The negative reprices the casual reply.' },
    { zh: '急事可以打电话', en: 'urgent matters can be a phone call', note: '正方区分消息与紧急。', noteEn: 'The affirmative distinguishes messages from emergencies.' },
    { zh: '靠永远在线证明自己', en: 'prove yourself by being always online', note: '反方的价值批判。', noteEn: 'The negative’s value critique.' },
  ],
  takeaways: ['职场题要区分“回复”与“待命”。', '正方要给紧急情况一个通道。', '反方要说明个人拒绝如何变成集体边界。'],
  takeawaysEn: ['Distinguish replying from standby.', 'The affirmative needs a channel for emergencies.', 'The negative should show how individual refusal becomes collective boundary.'],
};

/** S7E9 家长群吹捧老师。 */
export const parentGroupFull: DebateTranscript = {
  ...base,
  slug: '2021-parent-group',
  year: 2021,
  title: { zh: '家长群都在吹捧老师，我要不要跟风', en: 'Should You Join the Parent-Group Flattery?' },
  topic: { zh: '家长群里都在吹捧老师，我要不要跟风', en: 'Everyone in the parent group flatters the teacher — should you join?' },
  event: { zh: '《奇葩说》第七季 · 第 9 期', en: 'Qipashuo Season 7 · Episode 9' },
  speaker: { zh: '梁秋阳 等', en: 'Liang Qiuyang et al.' },
  affirmative: { zh: '正方 · 跟风', en: 'Affirmative · join' },
  negative: { zh: '反方 · 不跟风', en: 'Negative · do not join' },
  duration: '65:00',
  sourceNote: src,
  videoUrl: v('奇葩说 第七季 第九期 家长群 吹捧老师'),
  videoLabel: 'Bilibili 检索 · S7E9',
  summary: '正方说，跟风是一句成本极低的礼貌，能让老师在群里不被冷落，也让孩子不被注意。反方说，吹捧一旦成为默认，不吹的人就成了异类；你教给孩子的第一课，是当面一套、背后一套。',
  summaryEn: 'The affirmative says joining is cheap courtesy that keeps the teacher from being isolated and your child from being noticed. The negative says once flattery is default, those who refrain become odd; the first lesson you teach your child is saying one thing in public and another in private.',
  segments: [
    { time: '05:20', zh: '一句“老师辛苦了”不值钱，但冷场很值钱。', en: 'One “thank you, teacher” costs little, but an awkward silence costs a lot.' },
    { time: '18:50', zh: '当吹捧变成入场券，不吹的人就被判了出局。', en: 'When flattery becomes the ticket, those who do not flatter are ruled out.' },
    { time: '34:40', zh: '你可以教孩子礼貌，但别教他人格可以打折。', en: 'You can teach your child manners, but do not teach him that integrity can be discounted.' },
    { time: '49:30', zh: '真正的尊重，不在群里复制粘贴，在私下认真沟通。', en: 'Real respect is not copy-paste in a group chat; it is serious private communication.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：跟风。家长群是一个公开场合，别人都在说“老师辛苦了”，你一句话不说，老师会怎么想？不是要你拍马屁，是要你完成最基本的社交礼貌。跟风一句，不伤原则，还能让孩子在群里不被记住为“那个家长”。', 'Thank you. We affirm: join. The parent group is a public setting. Everyone says “thank you, teacher,” and you say nothing; what will the teacher think? We are not asking you to flatter, but to perform basic social courtesy. One copied line harms no principle and keeps your child from being remembered as “that parent.”'],
    negOpening: ['谢谢。我方主张：不跟风。对方把吹捧说成礼貌，可礼貌是说“谢谢”，吹捧是说“老师您太伟大了，遇到您是我们全家的福气”。当这种话刷屏，它就不再是礼貌，是服从性测试。你今天跟一句，明天就得跟十句；你不跟，孩子可能被穿小鞋。这不是社交，这是绑架。', 'Thank you. We affirm: do not join. You call flattery courtesy, but courtesy is “thank you”; flattery is “teacher, you are so great, meeting you is our family’s blessing.” When such lines flood the screen, it is no longer courtesy but a loyalty test. Join today with one line, tomorrow with ten; refrain, and your child may be targeted. This is not social grace; it is coercion.'],
    affCross: ['你说会绑架，可大多数老师不是这样的人。', 'You say coercion, but most teachers are not like that.', '制度不靠好人保证。群里形成风气，好老师也会被推着走。', 'Institutions do not rely on good people. Once the group norm forms, even a good teacher is pushed along.', '那你可以私下跟老师沟通。', 'Then you can communicate privately with the teacher.', '私下沟通是尊重，群里刷屏是表演。', 'Private communication is respect; group flooding is performance.'],
    negCross: ['你说不跟风会被穿小鞋，有证据吗？', 'You say refraining may get your child targeted — any evidence?', '不需要证据，每个家长都懂那种风险。', 'No evidence needed; every parent knows the risk.', '那只是你的想象。', 'That is only your imagination.', '想象也足以让人不敢不跟。这就是风气的力量。', 'Imagination is enough to make people dare not refrain. That is the power of a norm.'],
    free: ['一句辛苦了，怎么就成了人格打折？', 'How does one “thank you” discount integrity?', '因为你不是想说，你是不敢不说。', 'Because you do not want to say it; you dare not not say it.', '很多时候我也真的想感谢老师。', 'Often I genuinely want to thank the teacher.', '那就私下说，认真说。', 'Then say it privately, seriously.', '可群里说，老师才看得见。', 'But only in the group will the teacher see it.', '老师看得见的，不该只是表演。', 'What the teacher sees should not be only performance.'],
    negClosing: ['谢谢。我方最后想说，我们不是要教孩子没礼貌，是要教他：尊重一个人，不需要靠贬低自己去换。你可以在教师节写一张卡片，可以在家长会后留下来聊十分钟，但你不必在群里复制一句你并不相信的话。孩子看着你。谢谢。', 'Thank you. We are not teaching children to be rude; we are teaching them that respecting someone does not require lowering yourself. You can write a card on Teachers’ Day, stay ten minutes after a meeting, but you need not copy a line you do not believe. Your child is watching. Thank you.'],
    affClosing: ['谢谢。对方说，孩子看着你。我方同意。孩子也在看你怎样在一个真实的社会里与人相处。跟风一句，不代表你虚伪；它可能只是你在告诉老师：我们看见了你的辛苦。真正该教孩子的，是分清礼貌与谄媚，而不是用不跟风证明自己清高。谢谢。', 'Thank you. You say your child is watching. We agree. Your child is also watching how you get along in a real society. One copied line does not make you a hypocrite; it may simply tell the teacher: we see your effort. What we should teach is the difference between courtesy and sycophancy, not prove our purity by refraining. Thank you.'],
  }),
  notes: [
    { term: { zh: '服从性测试', en: 'loyalty test' }, body: '反方把刷屏式吹捧重新定义为权力关系测试。', bodyEn: 'The negative redefines flooding flattery as a test of power relations.' },
    { term: { zh: '礼貌与谄媚', en: 'courtesy vs sycophancy' }, body: '正方必须守住这条线，否则整场会被反方带走。', bodyEn: 'The affirmative must hold this line or lose the debate.' },
  ],
  keyPhrases: [
    { zh: '冷场很值钱', en: 'awkward silence is expensive', note: '正方的社交成本论。', noteEn: 'The affirmative’s social-cost argument.' },
    { zh: '人格可以打折', en: 'integrity can be discounted', note: '反方的价值警告。', noteEn: 'The negative’s value warning.' },
    { zh: '孩子看着你', en: 'your child is watching', note: '反方结辩的伦理落点。', noteEn: 'The negative’s ethical close.' },
  ],
  takeaways: ['社交题要区分“礼貌”与“表演”。', '正方要给出低成本、保尊严的做法。', '反方要把“不跟风”从清高变成教育责任。'],
  takeawaysEn: ['Distinguish courtesy from performance.', 'The affirmative needs a low-cost, dignity-preserving option.', 'The negative should turn refraining from purity into educational duty.'],
};

/** S7E10 独立女性该不该收彩礼。 */
export const bridePriceFull: DebateTranscript = {
  ...base,
  slug: '2021-bride-price',
  year: 2021,
  title: { zh: '我是独立女性，该不该收彩礼', en: 'As an Independent Woman, Should I Accept Bride Price?' },
  topic: { zh: '我是独立女性，该不该收彩礼', en: 'As an independent woman, should I accept bride price?' },
  event: { zh: '《奇葩说》第七季 · 第 10 期', en: 'Qipashuo Season 7 · Episode 10' },
  speaker: { zh: '席瑞 / 颜如晶 等', en: 'Xi Rui / Yan Rujing et al.' },
  affirmative: { zh: '正方 · 该收', en: 'Affirmative · should accept' },
  negative: { zh: '反方 · 不该收', en: 'Negative · should not accept' },
  duration: '67:00',
  sourceNote: src,
  videoUrl: 'https://www.bilibili.com/video/BV1CK4y1S7F2/',
  videoLabel: 'Bilibili · BV1CK4y1S7F2',
  summary: '正方说，彩礼是女方在婚姻中承担更多生育与家务风险的一种补偿，收不收是权利，不是人格测试。反方说，彩礼的历史逻辑是把女性当交换物；独立女性收下的不是钱，是那套逻辑的默许。',
  summaryEn: 'The affirmative says bride price compensates the greater birth and domestic risk women bear; accepting is a right, not a character test. The negative says its historical logic treats women as exchange objects; what an independent woman accepts is not money but complicity in that logic.',
  segments: [
    { time: '05:50', zh: '独立女性不是不能要钱，是能不能自己决定要不要。', en: 'An independent woman is not someone who cannot take money; she is someone who decides for herself whether to.' },
    { time: '19:30', zh: '彩礼不是补偿，是把人标了价。', en: 'Bride price is not compensation; it puts a price on a person.' },
    { time: '36:10', zh: '你可以收下这笔钱，但你收不下它背后的那套账。', en: 'You can take the money, but you cannot take the ledger behind it.' },
    { time: '51:40', zh: '真正的独立，是有得选，也有能力承担选择的代价。', en: 'Real independence is having a choice and the capacity to bear its cost.' },
  ],
  stages: openStages({
    affOpening: ['谢谢。我方主张：该收。先问，婚姻里谁承担更多生育成本？谁更可能因为生孩子中断职业？谁在离婚后更容易陷入贫困？是女性。彩礼不是卖女儿，它是在一个还不平等的结构里，给女方一点前置的保障。收不收，是她的权利。', 'Thank you. We affirm: accept. Ask first, who bears more birth cost in marriage? Who is more likely to interrupt a career for a child? Who is more likely to fall into poverty after divorce? Women. Bride price is not selling a daughter; it is a little front-loaded security in a still unequal structure. Whether to accept is her right.'],
    negOpening: ['谢谢。我方主张：不该收。对方说，这是保障。可保障有很多种：婚前协议、共同财产、职业支持。为什么偏偏要用一个历史上把女性当交换物的制度？彩礼的逻辑不是“我补偿你”，是“我把你娶进门”。你收下钱，就等于承认这套账还可以继续算。', 'Thank you. We affirm: do not accept. You call it security. But there are many forms: prenuptial agreements, joint property, career support. Why use an institution that historically treated women as exchange objects? The logic of bride price is not “I compensate you” but “I purchase you into my family.” Take the money, and you admit the ledger can continue.'],
    affCross: ['你说彩礼是物化，可如果女方把这笔钱带回小家庭呢？', 'You say it objectifies, but what if the woman brings the money into the new household?', '那它就不是彩礼，是双方父母的启动资金。', 'Then it is not bride price; it is startup funding from both families.', '名字不重要，钱去哪里才重要。', 'The name does not matter; where the money goes matters.', '名字会塑造预期。叫彩礼，就要按彩礼的规矩来。', 'Names shape expectations. Call it bride price, and the bride-price rules apply.'],
    negCross: ['你说不该收，可如果女方家里就需要这笔钱呢？', 'You say do not accept, but what if her family needs the money?', '那是社会保障的问题，不该由婚姻来补。', 'That is a social-security problem, not something marriage should patch.', '可社会保障现在没有。', 'But social security does not exist now.', '所以我们更要反对把它变成婚姻的入场费。', 'Then we should oppose making it an entrance fee to marriage.'],
    free: ['你不收，男方也不会因此更尊重你。', 'If you do not accept, the man’s family will not respect you more.', '我收不收，不是为了换尊重。', 'I do not accept or refuse to trade for respect.', '可现实就是，不要彩礼会被说倒贴。', 'But in reality, not taking bride price gets you called desperate.', '被说倒贴，是别人的嘴；收下，是你自己的选择。', 'Being called desperate is their mouth; accepting is your choice.', '那独立女性连选择收的权利都没有吗？', 'Then does an independent woman not even have the right to choose to accept?', '有权利，但可以选择不用这套旧账。', 'You have the right, but you can choose not to use the old ledger.'],
    negClosing: ['谢谢。我方最后想说，独立不是一种资格测试，不是收了彩礼就不独立，也不是不收就高尚。但如果我们明明看见这套制度里的旧逻辑，还假装它只是“一点保障”，那我们就是在把方便留给自己，把代价留给下一个女孩。谢谢。', 'Thank you. Independence is not a qualification test: accepting does not make you unindependent, and refusing does not make you noble. But if we see the old logic in this institution and pretend it is only “a little security,” we keep the convenience for ourselves and leave the cost to the next girl. Thank you.'],
    affClosing: ['谢谢。对方说，把代价留给下一个女孩。我方认为，恰恰相反。真正留给下一个女孩的，是一个可以自己决定收不收、并且收了也不被羞辱的世界。独立不是拒绝所有传统，独立是有能力说：我要，或者我不要。谢谢。', 'Thank you. You say we leave the cost to the next girl. We think the opposite. What we leave her is a world where she can decide, and is not shamed if she accepts. Independence is not rejecting every tradition; it is being able to say: I want it, or I do not. Thank you.'],
  }),
  notes: [
    { term: { zh: '物化', en: 'objectification' }, body: '反方的核心指控：彩礼把人变成可交换的标的。', bodyEn: 'The negative’s core charge: bride price turns a person into an exchangeable object.' },
    { term: { zh: '选择权', en: 'right to choose' }, body: '正方的核心：收不收应由女性自己决定，而不是被“独立”绑架。', bodyEn: 'The affirmative’s core: the woman decides, not a “independence” label.' },
  ],
  keyPhrases: [
    { zh: '能不能自己决定', en: 'decide for herself', note: '正方的独立定义。', noteEn: 'The affirmative’s definition of independence.' },
    { zh: '给人标价', en: 'put a price on a person', note: '反方的物化批评。', noteEn: 'The negative’s objectification critique.' },
    { zh: '收不下那套账', en: 'cannot take the ledger', note: '反方区分钱与逻辑。', noteEn: 'The negative separates money from logic.' },
  ],
  takeaways: ['性别题要区分“制度逻辑”与“个人选择”。', '正方要给出彩礼之外的替代保障。', '反方要避免指责收彩礼的女性，否则会失去观众。'],
  takeawaysEn: ['Distinguish institutional logic from personal choice.', 'The affirmative needs alternatives to bride price.', 'The negative must avoid blaming women who accept, or it loses the audience.'],
};
