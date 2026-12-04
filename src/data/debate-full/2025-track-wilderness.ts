import type { DebateTranscript } from '@/lib/debate-transcripts/types';
import { turn, xinStages } from './helpers';

/** 2025 新国辩决赛：人生应有轨道 / 人生应是旷野。武汉大学 vs 马来亚大学。 */
export const trackWildernessFull: Partial<DebateTranscript> = {
  format: 'full',
  formatLabel: { zh: '新国辩 4v4 · 完整全场', en: 'New Guobian 4v4 · Full debate' },
  side: { zh: '完整全场 · 正反双方', en: 'Full debate · both sides' },
  speaker: { zh: '闫宇辰 / 陈俊榤 等', en: 'Yan Yuchen / Chen Junjie et al.' },
  duration: '50:00',
  excerpt: false,
  affirmative: {
    zh: '正方 · 武汉大学 · 人生应有轨道',
    en: 'Affirmative · Wuhan University · life should have a track',
  },
  negative: {
    zh: '反方 · 马来亚大学 · 人生应是旷野',
    en: 'Negative · University of Malaya · life should be a wilderness',
  },
  summary:
    '正方把“轨道”从僵化的社会时钟里救出来：轨道是承诺、是长期项目、是让自由不至於散架的约束。没有轨道的人不是自由，而是被无数短期选择拖着走。反方把“旷野”从浪漫化的辞职旅行里救出来：旷野不是没有方向，而是拒绝别人替你铺好唯一的方向；轨道最危险的地方，是它让不符合轨道的人觉得自己失败。交锋集中在：轨道能不能换、旷野要不要钱、以及一个社会该不该给“脱轨”的人留位置。',
  summaryEn:
    'The affirmative rescues “track” from the rigid social clock: a track is commitment, a long-term project, a constraint that keeps freedom from falling apart. A person without a track is not free; he is dragged along by endless short-term choices. The negative rescues “wilderness” from the romanticised resignation trip: wilderness is not directionlessness, but refusing the one direction others have paved for you. The danger of the track is that it makes anyone who does not fit feel like a failure. The clash centres on whether tracks can be changed, whether wilderness costs money, and whether society should leave room for those who derail.',
  sourceNote: {
    zh: '按 2025 新国辩决赛公开视频与赛事记录整理。正方“轨道是承诺”“没有轨道的人被短期选择拖着走”与反方“旷野不是没有方向”“轨道让不符合的人觉得自己失败”按现场交锋复原；双方结辩保留原话骨架。删去口头重复与抢话，不补造数据。属于完整赛制整理稿，不是逐字听写。',
    en: 'Compiled from the public recording and tournament record of the 2025 New Guobian final. The affirmative’s “a track is a commitment” and “a person without a track is dragged by short-term choices,” and the negative’s “wilderness is not directionlessness” and “the track makes those who do not fit feel like failures,” are reconstructed from the live exchanges; both closings keep their original outline. Verbal repetition and crosstalk are removed, and no data is invented. This is a complete formatted transcript, not a verbatim stenographic record.',
  },
  tags: ['辩论', '新国辩', '武汉大学', '马来亚大学', '2025', '完整全场'],
  stages: xinStages({
    affOpening: [
      '谢谢主席。我方主张：人生应有轨道。先把“轨道”从“社会时钟”里救出来。轨道不是三十岁必须结婚、四十岁必须买房，而是你愿意为一个长期目标持续投入，并接受它的约束。轨道给你三样东西：方向、反馈、同行者。没有轨道的人，不是站在旷野里自由奔跑，而是被无数短期选择拖着走：今天做这个，明天做那个，看起来很自由，其实每一步都在重新开始。自由不是没有约束，自由是选择一种值得的约束。',
      'Thank you, Chair. We affirm: life should have a track. First rescue “track” from the “social clock.” A track is not “marry by thirty, buy a house by forty.” It is a long-term project you commit to and whose constraints you accept. A track gives you three things: direction, feedback and fellow travellers. A person without a track is not freely running in a wilderness; he is dragged along by endless short-term choices: this today, that tomorrow, seemingly free, but every step starts over. Freedom is not the absence of constraint; freedom is choosing a constraint worth having.',
    ],
    negOpening: [
      '谢谢主席。我方主张：人生应是旷野。先把“旷野”从“辞职去旅行”的浪漫想象里救出来。旷野不是没有方向，而是拒绝别人替你铺好唯一的方向。轨道最危险的地方，不是它辛苦，而是它让你以为：只要沿着这条走，就是对的；一旦脱轨，就是你失败。可人生不是铁路，人生是地形。有人在山里，有人在海边，有人在沙漠。你拿一张铁路时刻表去要求所有人，最后只会让那些不在轨道上的人，觉得自己不配活。',
      'Thank you, Chair. We affirm: life should be a wilderness. First rescue “wilderness” from the romantic image of quitting your job to travel. Wilderness is not directionlessness; it is refusing the one direction others have paved for you. The danger of a track is not that it is hard, but that it makes you believe: if you follow it, you are right; if you derail, you have failed. But life is not a railway; life is terrain. Some people are in the mountains, some by the sea, some in the desert. If you take a railway timetable and apply it to everyone, you will only make those not on the track feel they do not deserve to live.',
    ],
    affCross: [
      turn('aff', '对方说轨道让人以为自己唯一正确。可轨道可以换。一个人可以先学医，再转去做音乐；可以先在大公司，再去做公益。换轨道不等于没有轨道。对方是不是把“轨道”理解成了“一辈子只能一条”？', 'You say a track makes people think they are the only right one. But tracks can be changed. A person can study medicine, then move into music; work at a big company, then go into public service. Changing tracks is not having no track. Do you understand “track” as “only one for life”?'),
      turn('neg', '可现实里的轨道，常常不给你换的机会。三十五岁裁员，考公年龄限制，房贷、户口、孩子的学校，都把你钉在一条路上。你说可以换，是因为你站在能换的位置。', 'But real tracks often do not let you change. Layoffs at thirty-five, age limits for civil service exams, mortgages, household registration, your child’s school — all nail you to one road. You say you can change because you stand where change is possible.'),
      turn('aff', '所以我方不是要维护某一条具体的轨道，而是要承认：人需要一条可以走的路，也需要社会给换轨留出口。对方把“轨道坏了”说成“轨道不该有”。', 'So we are not defending one particular track. We say people need a road they can walk, and society must leave exits for changing tracks. You turn “the track is broken” into “there should be no track.”'),
      turn('neg', '可“轨道”这个词本身就带着标准。你说换轨，可换轨的人还是要有新轨道；那些不想有轨道的人呢？那些就想停下来的人呢？他们是不是就不配？', 'But the word “track” itself carries a standard. You say change tracks, but the changer still needs a new track. What about those who do not want a track? Those who just want to stop? Do they not deserve to live?'),
    ],
    negCross: [
      turn('neg', '对方说轨道给人方向。可方向一定是自己选的吗？一个从小被父母安排学钢琴、考名校、进大厂的人，他的轨道是谁的？', 'You say a track gives direction. But is the direction necessarily chosen by oneself? A person whose parents arranged piano lessons, elite schools and a big-tech job — whose track is it?'),
      turn('aff', '可能是父母的。所以我方强调“选择并接受约束”。被安排的轨道不是轨道，是剧本。真正的轨道，是你知道自己在为什么付出，并且愿意承担。', 'It may be the parents’. That is why we stress “choose and accept the constraint.” An arranged track is not a track; it is a script. A real track is one where you know what you are paying for and are willing to bear it.'),
      turn('neg', '可很多人没有能力分辨。他们以为自己在选，其实在复制父母的期待。你让他们“选择轨道”，等于让他们把别人的剧本当成自己的自由。', 'But many people cannot tell the difference. They think they are choosing, but they are copying their parents’ expectations. Telling them to “choose a track” makes them mistake someone else’s script for their own freedom.'),
      turn('aff', '所以需要教育、试错、心理咨询，让他们有能力分辨。对方不能因为有人分不清，就否定“选择轨道”这件事。', 'That is why we need education, experimentation and counselling to help them tell the difference. You cannot reject “choosing a track” because some people cannot tell.'),
      turn('neg', '可“旷野”恰恰允许他们先不选。你可以在旷野里走一段，看看自己是谁，再决定要不要修一条路。轨道不给你这个时间。', 'But “wilderness” allows them not to choose yet. You can walk in the wilderness for a while, see who you are, then decide whether to build a road. A track does not give you that time.'),
    ],
    free: [
      turn('aff', '对方说旷野允许你不选。可“不选”也是有成本的。房租、吃饭、父母的养老，不会因为你在旷野里就消失。旷野听起来自由，其实常常是有人在替你付账。', 'You say wilderness lets you not choose. But “not choosing” has costs. Rent, food, your parents’ care do not disappear because you are in a wilderness. Wilderness sounds free, but often someone else is paying the bill.'),
      turn('neg', '所以旷野不是富人的专利。我方要的是社会给所有人留出探索的成本：基本收入、廉价住房、职业教育、允许 gap year。对方把旷野说成奢侈品，是因为现在的社会只给少数人旷野。', 'So wilderness is not a rich person’s privilege. We want society to cover the cost of exploration for everyone: basic income, affordable housing, vocational education, permission to take a gap year. You call wilderness a luxury because the current society reserves it for the few.'),
      turn('aff', '可这些制度本身也是一条轨道：基本收入是一条轨道，职业教育是一条轨道。对方反对的不是轨道，是“没有保障的轨道”。', 'But these institutions are themselves tracks: basic income is a track, vocational education is a track. You are not opposing tracks; you are opposing tracks without security.'),
      turn('neg', '不。制度是安全网，不是轨道。安全网让你掉下去不会死，轨道告诉你只能往哪里走。两者不一样。', 'No. Institutions are a safety net, not a track. A safety net keeps you from dying when you fall; a track tells you where you may go. They are different.'),
      turn('aff', '可没有方向的安全网，会变成长期漂流。一个人有基本收入，但不知道自己想做什么，三年后可能更焦虑。轨道给他一个起点，哪怕后来换。', 'But a safety net without direction becomes long-term drifting. A person with basic income but no idea what he wants may be more anxious three years later. A track gives him a starting point, even if he changes later.'),
      turn('neg', '可轨道也会给他一个错误的起点。他明明适合画画，却被轨道送进金融，十年后才发现。这个成本谁付？', 'But a track can also give him the wrong starting point. He is suited to painting, but the track sends him into finance, and he discovers it ten years later. Who pays that cost?'),
      turn('aff', '所以轨道要允许试错，要有岔路、有出口、有回头路。对方把轨道画成一条不能下的高铁。可真正的轨道，是可以换乘的。', 'So a track must allow trial and error, with branches, exits and return paths. You draw the track as a high-speed train you cannot leave. A real track allows transfers.'),
      turn('neg', '可“换乘”也要有站台。很多人的站台早就拆了。你让他们换乘，他们只会掉下去。', 'But transfers need platforms. Many people’s platforms were demolished long ago. Tell them to transfer, and they will only fall.'),
      turn('aff', '所以我方要建站台。对方要拆轨道。建站台比拆轨道难，但那是真正能让人走远的事。', 'So we want to build platforms. You want to tear up the track. Building platforms is harder than tearing up the track, but it is what actually lets people go far.'),
    ],
    negClosing: [
      '谢谢。我方最后想讲一个画面。一个年轻人，辞掉了父母眼中的好工作，去山里待了半年。他没有方向，没有收入，每天就是走路、看书、帮村民修屋顶。半年后他下山，不知道自己要去哪。可他说，那是他第一次觉得，自己不是在完成别人的人生。对方会说，这是逃避，是没有轨道。可我方觉得，人有时候需要一段没有轨道的路，才能听见自己的声音。轨道当然能让人走得更快，可旷野能让人知道自己为什么要走。谢谢。',
      'Thank you. Let me close with an image. A young person quits the job his parents consider good and spends half a year in the mountains. He has no direction, no income; every day he walks, reads, helps villagers repair roofs. Half a year later he comes down, still not knowing where to go. But he says it was the first time he felt he was not completing someone else’s life. You will call this escape, a life without a track. But we think a person sometimes needs a stretch of road without a track to hear his own voice. A track can make you go faster, but a wilderness can make you know why you are going. Thank you.',
    ],
    affClosing: [
      '谢谢。对方讲了一个很美的画面：山里半年，听见自己的声音。我方尊重这段路。可我要问：半年之后呢？他下山，还是要面对房租、工作、父母的老去。旷野可以是一段路，但不能是整个人生。人生应有轨道，不是因为你必须按别人的时刻表活，而是因为你需要把“我是谁”变成“我每天在做什么”。轨道不是别人给你画的线，是你自己选择、自己承担、自己修的那条路。对方说，轨道让不符合的人觉得自己失败。可没有轨道，失败也不会消失，它只会变成一种更隐蔽的焦虑：你不知道自己有没有走对。我们需要的，不是把轨道拆掉，而是把轨道修得更宽，让更多人能上来，也让更多人能换乘。谢谢。',
      'Thank you. The other side gives us a beautiful image: half a year in the mountains, hearing your own voice. We respect that road. But I ask: after the half year? He comes down and still faces rent, work and ageing parents. Wilderness can be a stretch of life, but it cannot be the whole of life. Life should have a track, not because you must live by someone else’s timetable, but because you need to turn “who I am” into “what I do every day.” A track is not a line someone else draws for you; it is the road you choose, bear and build yourself. You say the track makes those who do not fit feel like failures. But without a track, failure does not disappear; it becomes a more hidden anxiety: you do not know whether you are going the right way. What we need is not to tear up the track, but to widen it, so more people can get on and more people can transfer. Thank you.',
    ],
  }),
};
