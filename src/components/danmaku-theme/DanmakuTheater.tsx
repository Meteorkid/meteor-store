'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { ROAST_AREA_LABEL, ROAST_KIND_LABEL, type RoastLine } from '@/data/roast/types';
import { getDanmakuArea } from '@/lib/danmaku-context';
import { buildLoginHref } from '@/lib/login-return';
import { useReducedMotion } from '@/lib/motion';
import { isDanmakuStagePath } from '@/lib/danmaku-path';
import { isHomepagePath } from '@/lib/homepage-path';
import { laneReadyInMs, pickFreeLane, planDanmakuLanes, scrollTravelMs } from '@/lib/danmaku-layout';
import {
  DANMAKU_AREA_RATIO,
  DANMAKU_COUNT_OPTIONS,
  DANMAKU_DENSITY_GAP_MS,
  DANMAKU_FONT_PX,
  DANMAKU_MOBILE_MAX_COUNT,
  DANMAKU_SPEED_PX,
  readDanmakuSettings,
  writeDanmakuSettings,
  type DanmakuSceneMode,
  type DanmakuSettings,
} from './settings';
import { buildSceneScript, nextDirectedScene, sceneIntervalMs, type DanmakuSceneKind } from './scene';
import styles from './DanmakuTheater.module.css';

/**
 * 弹幕场主题的全屏弹幕。
 *
 * 这不是「在别的主题上加一层特效」：只有选择 `danmaku` 主题时，
 * ExperienceAwareChrome 才会挂载本组件。学习的是 B 站弹幕的机制，不是皮肤：
 * - 滚动弹幕从右向左，轨道互不叠字；顶部/底部弹幕固定居中、短时停留；
 * - 字号、速度、不透明度、显示区域、垂直位置、同屏条数、密度都可调，默认全屏 300 条；
 * - 场景导演按页面剧本换幕：彩虹、红色风暴、单色场、3D、螺旋、斜向、全息、故障、黑金；新老弹幕一起换色；
 * - 卡片可点同感/笑死/同意，列表顶部有本周热榜；举报成功后本机立即隐藏；
 * - 时不时飘过「夯爆了」「我是酱板鸭」「爱你老己」这类梗贴纸，部分弹幕末尾还会带「（狗头）」式梗后缀；
 * - 底部控制栏只在首页首屏、随页面滚动：开关、发一条、弹幕列表、设置；发出去先入库，再把服务端 id 带回公屏；
 * - 首次进入给一次提示，之后不再打扰；帧率持续偏低时自动收敛同屏条数；
 * - 非首页舞台、或首页控制栏滚出视口后，右下角出现低存在感悬浮球，点开变成与首页一致的长条控制栏；
 * - 点任意一条暂停并打开回复卡，提交进 `/api/feedback` 同一个意见池；
 * - 飘动层对读屏和键盘隐藏，等价入口是控制栏里的「弹幕列表」。
 */

type FlightMode = 'scroll' | 'top' | 'bottom';
type FlightMotion = 'scroll' | 'spiral' | 'diagonal';

type DanmakuFx = 'plain' | 'glow' | 'gradient' | 'outline' | 'tilt' | 'depth' | 'pulse' | 'extrude' | 'flip';
type DanmakuTone = 'white' | 'yellow' | 'green' | 'cyan' | 'pink' | 'blue' | 'purple' | 'red' | 'orange' | 'lime' | 'ice' | 'magenta';
type DanmakuReportReason = 'spam' | 'abuse' | 'nsfw' | 'illegal' | 'other';
type DanmakuReaction = 'like' | 'laugh' | 'agree';

const REPORT_REASONS: readonly { value: DanmakuReportReason; label: string }[] = [
  { value: 'spam', label: 'reportReasonSpam' },
  { value: 'abuse', label: 'reportReasonAbuse' },
  { value: 'nsfw', label: 'reportReasonNsfw' },
  { value: 'illegal', label: 'reportReasonIllegal' },
  { value: 'other', label: 'reportReasonOther' },
];

interface DanmakuScene {
  kind: DanmakuSceneKind;
  /** 单色场使用的主色 */
  mono: DanmakuTone;
}

const DANMAKU_FX: readonly DanmakuFx[] = ['plain', 'plain', 'glow', 'gradient', 'outline', 'tilt', 'depth', 'pulse', 'extrude', 'flip'];
const DANMAKU_TONES: readonly DanmakuTone[] = ['white', 'yellow', 'white', 'cyan', 'green', 'pink', 'blue', 'purple', 'red', 'orange', 'lime', 'ice', 'magenta'];
const RED_TONES: readonly DanmakuTone[] = ['red', 'red', 'red', 'orange', 'pink', 'magenta', 'white'];
const MONO_TONES: readonly DanmakuTone[] = ['red', 'cyan', 'pink', 'yellow', 'white', 'green', 'purple', 'orange'];
const HOLO_TONES: readonly DanmakuTone[] = ['cyan', 'ice', 'blue', 'purple', 'pink', 'magenta', 'lime', 'white'];
const GLITCH_TONES: readonly DanmakuTone[] = ['white', 'cyan', 'red', 'green', 'ice'];
const EDITORIAL_TONES: readonly DanmakuTone[] = ['white', 'yellow', 'orange', 'ice'];
const SCENE_LABELS: Record<DanmakuSceneKind, string> = {
  rainbow: 'RAINBOW / 彩虹场',
  red: 'RED ALERT / 红色风暴',
  mono: 'MONO / 单色场',
  threeD: '3D / 立体字',
  spiral: 'SPIRAL / 螺旋',
  diagonal: 'DIAGONAL / 斜向',
  holo: 'HOLO / 全息视界',
  glitch: 'GLITCH / 信号故障',
  editorial: 'EDITORIAL / 黑金编辑',
};
const THREE_D_FX: readonly DanmakuFx[] = ['tilt', 'depth', 'extrude', 'flip'];

const MONO_COLORS: Record<DanmakuTone, string> = {
  white: '#ffffff',
  yellow: '#ffe14d',
  green: '#9dff5e',
  cyan: '#6fe8ff',
  pink: '#ff8fb3',
  blue: '#7fb6ff',
  purple: '#d3a6ff',
  red: '#ff5a5a',
  orange: '#ffb347',
  lime: '#c6ff5e',
  ice: '#a8f0ff',
  magenta: '#ff6ad5',
};

type MemeMotion = 'pop' | 'spin' | 'shake' | 'drift';

interface MemeDrop {
  key: number;
  text: string;
  emoji: string;
  top: number;
  /** 百分比；漂移模式固定从 100% 进场 */
  left: number;
  tone: DanmakuTone;
  motion: MemeMotion;
  size: number;
  rotate: number;
}

interface MemeText {
  text: string;
  emoji: string;
}

/**
 * 偶尔飘过的梗贴纸：不参与锐评数据，也不进反馈池，只负责让公屏别太严肃。
 *
 * 2026 年度流行语与热梗优先，保留上一版的笑点做底；只收不涉及争议、
 * 人身攻击和低俗表达的词，宁可少一条，也不把公屏变成吵架现场。
 */
const MEME_TEXTS: Record<'zh' | 'en', readonly MemeText[]> = {
  zh: [
    // 2026 年度流行语 / 年度热梗
    { text: '手搓万物', emoji: '✋' },
    { text: '纯手搓，无AI', emoji: '🛠️' },
    { text: '夯爆了', emoji: '💥' },
    { text: '从夯到拉', emoji: '📉' },
    { text: '不烧心', emoji: '🍜' },
    { text: '贵是贵点但不烧心', emoji: '🍜' },
    { text: '大结果', emoji: '🏆' },
    { text: '大后果', emoji: '💣' },
    { text: '老己', emoji: '🍊' },
    { text: '爱你老己，明天见', emoji: '🍊' },
    { text: '纯过日子', emoji: '🍚' },
    { text: '不吃压力', emoji: '🥢' },
    { text: '已严肃品鉴', emoji: '🍽️' },
    { text: '奥德赛时期', emoji: '🧭' },
    { text: '一人公司', emoji: '🏢' },
    { text: 'CEO保洁都是我', emoji: '🧹' },
    { text: '中式DNA动了', emoji: '🧬' },
    { text: 'China Haul', emoji: '🛍️' },
    { text: '中国购物开箱', emoji: '📦' },
    { text: '我不是狐狸', emoji: '🦊' },
    { text: '我是酱板鸭', emoji: '🦆' },
    { text: '酱板鸭来复仇', emoji: '🦆' },
    { text: '狐狸没来鸭来了', emoji: '🦆' },
    { text: '报恩变复仇', emoji: '🔪' },
    { text: '雪山救狐', emoji: '❄️' },
    { text: '你可曾在雪山救过狐狸', emoji: '❄️' },
    { text: '酱板鸭宇宙', emoji: '🦆' },
    { text: '预制菜复仇', emoji: '🍱' },
    { text: 'AI短剧上头', emoji: '📱' },
    { text: '刷到停不下来', emoji: '📱' },
    { text: '词元在燃烧', emoji: '🔥' },
    { text: 'AI味溢出屏幕', emoji: '🤖' },
    { text: '赛博许愿', emoji: '🌐' },
    { text: '电子榨菜', emoji: '🥬' },
    { text: '邪修', emoji: '🧙' },
    { text: '没苦硬吃', emoji: '🥲' },
    { text: '草台班子', emoji: '🎪' },
    { text: '已读乱回', emoji: '📵' },
    { text: '班味很重', emoji: '🧱' },
    { text: '偷感很重', emoji: '🥷' },
    { text: '松弛感拉满', emoji: '🛋️' },
    { text: '浓人已上线', emoji: '🎨' },
    { text: '配得感拉满', emoji: '👑' },
    { text: '太抽象了', emoji: '🌀' },
    { text: '开始整活', emoji: '🎬' },
    { text: '上强度了', emoji: '🏋️' },
    { text: '被硬控三秒', emoji: '🎮' },
    { text: '水灵灵地出现', emoji: '💧' },
    { text: '接好运', emoji: '🍀' },
    { text: '那咋了', emoji: '🤷' },
    { text: '包的', emoji: '🎒' },
    { text: '红温了', emoji: '🌡️' },
    { text: '淡淡的', emoji: '🍵' },
    { text: '发疯文学', emoji: '📝' },
    // 2025 年度流行语，仍常被拿来造句
    { text: '敬自己一杯', emoji: '🥂' },
    { text: '助我破鼎', emoji: '🗡️' },
    { text: '如何呢又能怎', emoji: '🤷' },
    { text: '来财', emoji: '💰' },
    { text: '情绪价值拉满', emoji: '💖' },
    { text: '基础不基础', emoji: '🧥' },
    { text: '浪浪山小妖怪', emoji: '🐗' },
    { text: '村咖', emoji: '☕' },
    // 2026 新补：AI 时代的口头禅和生活状态
    { text: '太夯了', emoji: '💥' },
    { text: '有点烧心', emoji: '🔥' },
    { text: 'i人友好型', emoji: '🫥' },
    { text: '打工人友好型', emoji: '🪪' },
    { text: '词元', emoji: '🪙' },
    { text: 'DeepSeek一下', emoji: '🔎' },
    { text: '千百次练习', emoji: '🔁' },
    { text: '微短剧上头', emoji: '📱' },
    { text: '短剧宇宙', emoji: '🎬' },
    { text: '回答我', emoji: '❓' },
    { text: '我嘞个豆', emoji: '🫘' },
    { text: '你人还怪好嘞', emoji: '🥹' },
    { text: '汗流浃背了吧', emoji: '💦' },
    { text: '一整个大无语', emoji: '🙄' },
    { text: '没福硬享', emoji: '🍰' },
    { text: '牛马已上线', emoji: '🐂' },
    { text: '打工人打工魂', emoji: '🧱' },
    { text: '早八人', emoji: '☕' },
    { text: '摸鱼中', emoji: '🐟' },
    { text: '淡人已上线', emoji: '🫧' },
    { text: '情绪稳定', emoji: '🙂' },
    { text: '精神内耗', emoji: '🌀' },
    { text: '找个搭子', emoji: '🫂' },
    { text: '电子布洛芬', emoji: '💊' },
    { text: '废话文学', emoji: '📝' },
    { text: '社恐', emoji: '😶' },
    { text: '社牛', emoji: '🗣️' },
    { text: 'i人已上线', emoji: '🎧' },
    { text: 'e人已上线', emoji: '🎉' },
    { text: '互联网嘴替', emoji: '🎤' },
    { text: '赛博判官', emoji: '⚖️' },
    // 2026 新补：AI 工位、算力和开发者手感
    { text: '已严肃学习', emoji: '🧐' },
    { text: '赛博工位', emoji: '🖥️' },
    { text: '数字牛马', emoji: '🐂' },
    { text: '算力焦虑', emoji: '⚡' },
    { text: '上下文爆了', emoji: '💥' },
    { text: '模型又幻觉了', emoji: '👁️' },
    { text: 'Token烧完了', emoji: '🪙' },
    { text: '手搓智能体', emoji: '🛠️' },
    { text: '一人成军', emoji: '🪖' },
    { text: '超级个体', emoji: '🦸' },
    { text: '活人感', emoji: '🫀' },
    { text: '人机感', emoji: '🤖' },
    { text: 'AI做局', emoji: '🕸️' },
    { text: '已读不回', emoji: '📵' },
    { text: '再改最后一版', emoji: '🔁' },
    { text: '在我电脑上能跑', emoji: '💻' },
    { text: '这是特性不是bug', emoji: '🐛' },
    { text: '先上线再说', emoji: '🚀' },
    // 常青梗，负责垫住笑点
    { text: '建议申遗', emoji: '🏛️' },
    { text: '建议写入教材', emoji: '📚' },
    { text: '教练我想学这个', emoji: '🏀' },
    { text: '这不比博人传燃', emoji: '🔥' },
    { text: '格局打开', emoji: '🪟' },
    { text: '这很难评', emoji: '🤔' },
    { text: '你礼貌吗', emoji: '❓' },
    { text: '主打一个陪伴', emoji: '🫶' },
    { text: '家人们谁懂啊', emoji: '😭' },
    { text: '真的会谢', emoji: '🙏' },
    { text: '大冤种', emoji: '🥲' },
    { text: '纯爱战神', emoji: '⚔️' },
    { text: '智商税', emoji: '🧾' },
    { text: '割韭菜', emoji: '🌱' },
    { text: '泼天的富贵', emoji: '💰' },
    { text: '命运的齿轮开始转动', emoji: '⚙️' },
    { text: '精神状态良好', emoji: '🙂' },
    { text: '人生是旷野', emoji: '🏔️' },
    { text: '勇敢的人先享受世界', emoji: '🌍' },
    { text: '小孩哥', emoji: '🧒' },
    { text: 'xswl', emoji: '😂' },
    { text: '笑发财了', emoji: '💰' },
    { text: '笑拥了', emoji: '🤗' },
    { text: '我不理解', emoji: '🤨' },
    { text: '这合理吗', emoji: '🧐' },
    { text: '这就是专业', emoji: '👔' },
    { text: '建议严查', emoji: '🕵️' },
    { text: '逆天', emoji: '🌪️' },
    { text: '离谱', emoji: '🚀' },
    { text: '绝了', emoji: '👏' },
    // 第一版保留的梗
    { text: '狗头保命', emoji: '🐶' },
    { text: '别骂了别骂了', emoji: '🙏' },
    { text: '我先笑为敬', emoji: '🤣' },
    { text: '这也能锐评？', emoji: '👀' },
    { text: '破防了', emoji: '💀' },
    { text: '已老实，求放过', emoji: '🫠' },
    { text: '你是懂设计的', emoji: '🧠' },
    { text: '这波啊，这波是…', emoji: '🍉' },
    { text: '笑死，根本笑不死', emoji: '😭' },
    { text: '泰裤辣', emoji: '🔥' },
    { text: '退退退', emoji: '🚪' },
    { text: '栓Q', emoji: '🙃' },
    { text: '尊嘟假嘟', emoji: '👀' },
    { text: '显眼包', emoji: '🎒' },
    { text: 'awsl', emoji: '🥹' },
    { text: '666', emoji: '🚀' },
    { text: '有内味了', emoji: '👃' },
    { text: '小丑竟是我自己', emoji: '🤡' },
    { text: '听我说谢谢你', emoji: '🙏' },
    { text: 'city不city', emoji: '🌆' },
  ],
  en: [
    { text: 'doge please', emoji: '🐶' },
    { text: 'I am deceased', emoji: '💀' },
    { text: 'no cap', emoji: '🧢' },
    { text: 'skill issue', emoji: '🧠' },
    { text: 'touch grass', emoji: '🌱' },
    { text: 'crying rn', emoji: '😭' },
    { text: 'sus', emoji: '👀' },
    { text: 'not me reading this', emoji: '🫠' },
    { text: 'certified bruh', emoji: '🗿' },
    { text: 'bro cooked', emoji: '🍳' },
    { text: 'this is fine', emoji: '🔥' },
    { text: 'I can’t even', emoji: '🤣' },
    { text: 'who let bro cook', emoji: '🍳' },
    { text: 'peak fiction', emoji: '📚' },
    { text: 'main character energy', emoji: '✨' },
    { text: 'delulu is the solulu', emoji: '🌀' },
    { text: 'very demure, very mindful', emoji: '🎀' },
    { text: 'aura +1000', emoji: '✨' },
    { text: 'let him cook', emoji: '🍳' },
    { text: 'chat is this real', emoji: '💬' },
    { text: 'lowkey fire', emoji: '🔥' },
    { text: 'highkey cooked', emoji: '💀' },
    { text: 'mid', emoji: '😐' },
    { text: 'goated', emoji: '🐐' },
    { text: 'W rizz', emoji: '💯' },
    { text: 'L take', emoji: '📉' },
    { text: 'ratio', emoji: '⚖️' },
    { text: 'yapping', emoji: '🗣️' },
    { text: 'aura farming', emoji: '🌾' },
    { text: 'crash out', emoji: '💥' },
    { text: 'canon event', emoji: '🧵' },
    { text: 'side quest', emoji: '🧭' },
    { text: 'NPC behavior', emoji: '🤖' },
    { text: 'brainrot', emoji: '🧠' },
    { text: 'AI slop', emoji: '🤖' },
    { text: 'vibe coding', emoji: '🎧' },
    { text: 'context window', emoji: '🪟' },
    { text: 'token budget', emoji: '🪙' },
    { text: 'hallucinating', emoji: '👁️' },
    { text: 'one-person company', emoji: '🏢' },
    { text: 'China haul', emoji: '🛍️' },
    { text: 'this is cinema', emoji: '🎬' },
    { text: 'peak', emoji: '🏔️' },
    { text: 'ate and left no crumbs', emoji: '🍽️' },
    { text: "it's giving", emoji: '✨' },
    { text: 'rent free', emoji: '🏠' },
    { text: 'understood the assignment', emoji: '✅' },
    { text: 'no thoughts head empty', emoji: '🫥' },
    { text: 'girl dinner', emoji: '🍷' },
    { text: 'doomscrolling', emoji: '📱' },
    { text: 'lock in', emoji: '🔒' },
    { text: "it's so over", emoji: '🫠' },
    { text: "we're so back", emoji: '🚀' },
    { text: 'chronically online', emoji: '🌐' },
    { text: 'girl math', emoji: '🧮' },
    { text: 'boy math', emoji: '📐' },
    { text: 'the lore', emoji: '📖' },
    { text: 'situationship', emoji: '🫥' },
    { text: 'micro-drama', emoji: '🎬' },
    { text: 'slopaganda', emoji: '📡' },
    // 2026 AI-native slang and developer truth
    { text: 'AImaxxing', emoji: '🤖' },
    { text: 'promptmaxxing', emoji: '📝' },
    { text: 'contextmaxxing', emoji: '🪟' },
    { text: 'compute poor', emoji: '🔋' },
    { text: 'GPU poor', emoji: '🎮' },
    { text: 'human in the loop', emoji: '🧑‍💻' },
    { text: 'AI wrapper', emoji: '📦' },
    { text: 'benchmaxxing', emoji: '📊' },
    { text: 'demo-driven development', emoji: '🎬' },
    { text: 'works on my machine', emoji: '💻' },
    { text: 'ship it', emoji: '🚀' },
    { text: 'one more revision', emoji: '🔁' },
    { text: 'context rot', emoji: '🧟' },
    { text: 'agentic', emoji: '🕹️' },
    { text: 'slop fatigue', emoji: '🥱' },
  ],
};

const MEME_TAGS: Record<'zh' | 'en', readonly string[]> = {
  zh: [
    '（狗头）', '（bushi）', '（不是）', '（笑死）', '（破防）', '（救命）', '（我不理解）', '（已老实）', '（谁懂啊）', '（这也行）',
    '（夯爆了）', '（不烧心）', '（大结果）', '（大后果）', '（老己）', '（纯过日子）', '（不吃压力）', '（已严肃品鉴）', '（手搓）', '（AI味）',
    '（酱板鸭）', '（我不是狐狸）', '（赛博）', '（邪修）', '（没苦硬吃）', '（草台班子）', '（班味）', '（偷感）', '（已读乱回）', '（那咋了）',
    '（包的）', '（接）', '（笑发财了）', '（这就很抽象）', '（太夯了）', '（词元）', '（DeepSeek）', '（短剧）', '（回答我）', '（我嘞个豆）',
    '（牛马）', '（早八）', '（摸鱼）', '（淡人）', '（i人）', '（情绪稳定）', '（搭子）', '（电子布洛芬）', '（废话文学）', '（社恐）',
    '（社牛）', '（互联网嘴替）', '（赛博判官）', '（没福硬享）', '（已严肃学习）', '（算力不足）', '（在我电脑上能跑）', '（先上线再说）', '（活人感）',
  ],
  en: [
    '(doge)', '(bushi)', '(no cap)', '(I am dead)', '(help)', '(who else)', '(fr)', '(sus)', '(lol)', '(skill issue)',
    '(aura)', '(goated)', '(mid)', '(cooked)', '(delulu)', '(brainrot)', '(AI slop)', '(vibe coding)', '(ratio)', '(yapping)',
    '(rent free)', '(peak)', '(ate)', '(girl dinner)', '(doomscroll)', '(one-person company)', '(China haul)', '(very demure)', '(no thoughts)',
    '(lock in)', '(so over)', '(so back)', '(chronically online)', '(girl math)', '(the lore)', '(situationship)', '(micro-drama)', '(slopaganda)',
    '(AImaxxing)', '(GPU poor)', '(ship it)', '(works on my machine)', '(human in the loop)',
  ],
};

const MEME_MOTIONS: readonly MemeMotion[] = ['pop', 'spin', 'shake', 'drift'];

interface Flight {
  key: number;
  line: RoastLine;
  mode: FlightMode;
  /** 相对视口的绝对纵坐标 */
  top: number;
  /** 动画时长（ms） */
  duration: number;
  /** 预热弹幕用负延迟直接落到屏幕中段 */
  delay: number;
  /** 普通、发光、渐变、描边、3D 倾斜、景深、脉冲、立体挤出、翻转 */
  fx: DanmakuFx;
  /** B 站弹幕的彩色分组；同一条文案每次刷新保持同色。 */
  tone: DanmakuTone;
  /** 螺旋、斜向等额外轨迹 */
  motion: FlightMotion;
  /** 螺旋上下摆幅 */
  spiralAmp: number;
  /** 斜向弹幕的纵向漂移 */
  diagDrift: number;
  /** 偶尔追加的梗后缀，例如「（狗头）」 */
  memeTag?: string;
  /** 少量大字报：固定在中部或慢慢滚过，制造满屏的字重。 */
  grand: boolean;
  mine: boolean;
}

const SEEN_KEY_PREFIX = 'meteor:danmaku:seen:v2';
const HIDDEN_KEY = 'meteor:danmaku:hidden:v1';
const REACTED_KEY = 'meteor:danmaku:reacted:v1';
const FIRST_HINT_KEY = 'meteor:danmaku:first-hint:v1';
const FIXED_ROWS = 9;
const FIXED_HOLD_MS = 2800;
const TOP_INSET = 56;
const subscribeNothing = () => () => {};
const getMountedOnClient = () => true;
const getMountedOnServer = () => false;

function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function hashId(id: string): number {
  let hash = 0;
  for (let index = 0; index < id.length; index += 1) {
    hash = (hash * 31 + id.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function pickDanmakuFx(id: string): DanmakuFx {
  return DANMAKU_FX[hashId(id) % DANMAKU_FX.length];
}

function pickDanmakuTone(id: string): DanmakuTone {
  return DANMAKU_TONES[hashId(id) % DANMAKU_TONES.length];
}

function pick3dFx(id: string): DanmakuFx {
  return THREE_D_FX[hashId(id) % THREE_D_FX.length];
}

function pickSceneTone(scene: DanmakuScene, id: string): DanmakuTone {
  if (scene.kind === 'mono') return scene.mono;
  if (scene.kind === 'red') return RED_TONES[Math.floor(Math.random() * RED_TONES.length)];
  if (scene.kind === 'rainbow') return DANMAKU_TONES[Math.floor(Math.random() * DANMAKU_TONES.length)];
  if (scene.kind === 'holo') return HOLO_TONES[hashId(id) % HOLO_TONES.length];
  if (scene.kind === 'glitch') return GLITCH_TONES[hashId(id) % GLITCH_TONES.length];
  if (scene.kind === 'editorial') return EDITORIAL_TONES[hashId(id) % EDITORIAL_TONES.length];
  return pickDanmakuTone(id);
}

function nextSceneInScript(
  current: DanmakuScene,
  script: readonly DanmakuSceneKind[],
): DanmakuScene {
  return {
    kind: nextDirectedScene(current.kind, script),
    mono: MONO_TONES[Math.floor(Math.random() * MONO_TONES.length)],
  };
}

function seenStorageKey(scope: string): string {
  return `${SEEN_KEY_PREFIX}:${scope}`;
}

function readSeen(scope: string): string[] {
  try {
    const raw = sessionStorage.getItem(seenStorageKey(scope));
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string').slice(-150) : [];
  } catch {
    return [];
  }
}

function persistSeen(scope: string, ids: string[]): void {
  try {
    sessionStorage.setItem(seenStorageKey(scope), JSON.stringify(ids.slice(-150)));
  } catch {
    // 隐私模式不可写，忽略。
  }
}


function readStringSet(key: string, limit = 60): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string').slice(-limit)
      : [];
  } catch {
    return [];
  }
}

function persistStringSet(key: string, values: Iterable<string>, limit = 60): void {
  try {
    localStorage.setItem(key, JSON.stringify([...values].slice(-limit)));
  } catch {
    // 隐私模式不可写，只在本次会话生效。
  }
}

/** 只有站方预置的 r/e 文案允许轻反应；用户自发的 feedback id 不参与排名。 */
function isReactableLine(id: string): boolean {
  return /^[re]\d{3}$/.test(id);
}

export default function DanmakuTheater() {
  const locale = useLocale() === 'en' ? 'en' : 'zh';
  const t = useTranslations('RoastDanmaku');
  const pathname = usePathname();
  const stage = isDanmakuStagePath(pathname);
  const homepage = isHomepagePath(pathname);
  const area = getDanmakuArea(pathname);
  const reducedMotion = useReducedMotion();

  const mounted = useSyncExternalStore(subscribeNothing, getMountedOnClient, getMountedOnServer);
  // 首页首屏自己有一个流内插槽；控制栏挂在里面，随页面滚动，不再 fixed 在视口。
  const homeBarSlot = mounted && homepage ? document.getElementById('danmaku-home-bar') : null;
  const [settings, setSettings] = useState<DanmakuSettings>(readDanmakuSettings);
  const [scene, setScene] = useState<DanmakuScene>({ kind: 'rainbow', mono: 'red' });
  const [qualityCap, setQualityCap] = useState<number | null>(null);
  const [hiddenIds, setHiddenIds] = useState<string[]>([]);
  const [firstHint, setFirstHint] = useState(false);
  const [reactionCounts, setReactionCounts] = useState<Record<DanmakuReaction, number>>({ like: 0, laugh: 0, agree: 0 });
  const [reacted, setReacted] = useState<string[]>([]);
  const [reactionPending, setReactionPending] = useState<string | null>(null);
  const [hotLines, setHotLines] = useState<(RoastLine & { count: number })[]>([]);
  const [viewport, setViewport] = useState(() => ({
    width: typeof window === 'undefined' ? 1440 : window.innerWidth,
    height: typeof window === 'undefined' ? 900 : window.innerHeight,
  }));
  const [deck, setDeck] = useState<RoastLine[]>([]);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [memes, setMemes] = useState<MemeDrop[]>([]);
  const [selected, setSelected] = useState<RoastLine | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [homeBarVisible, setHomeBarVisible] = useState(true);
  const [pageHidden, setPageHidden] = useState(false);
  const [listOffset, setListOffset] = useState(0);

  const [reply, setReply] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState<DanmakuReportReason>('spam');
  const [reportDetail, setReportDetail] = useState('');
  const [reportStatus, setReportStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [reportError, setReportError] = useState('');
  const [reportNeedLogin, setReportNeedLogin] = useState(false);

  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [sendState, setSendState] = useState<'idle' | 'sent' | 'error'>('idle');
  const [sendError, setSendError] = useState('');

  const scrollFreeAt = useRef<number[]>([]);
  const topFreeAt = useRef<number[]>([]);
  const bottomFreeAt = useRef<number[]>([]);
  const nextKey = useRef(1);
  const memeKey = useRef(1);
  const bag = useRef<RoastLine[]>([]);
  const hidden = useRef<Set<string>>(new Set());
  const seen = useRef<string[]>([]);
  const seenScope = useRef<string | null>(null);
  const measureCanvas = useRef<HTMLCanvasElement | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const listButton = useRef<HTMLButtonElement>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const settingsPanel = useRef<HTMLDivElement>(null);
  const quickOrb = useRef<HTMLButtonElement>(null);
  const quickBar = useRef<HTMLDivElement>(null);
  const quickInput = useRef<HTMLInputElement>(null);
  const quickSettingsButton = useRef<HTMLButtonElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const sendTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const warmupUntil = useRef(0);
  const stageInitialized = useRef(false);
  const contextKey = useRef<string | null>(null);
  const previousCount = useRef(settings.count);
  const hourlyKey = useRef<string | null>(null);
  const forcedSceneUntil = useRef(0);
  const emitRef = useRef<((line?: RoastLine, mine?: boolean, warmup?: boolean, force?: boolean) => boolean) | null>(null);
  const selectedId = useRef<string | null>(null);

  const mobile = viewport.width <= 760;
  const fontPx = DANMAKU_FONT_PX[settings.fontSize] * (mobile ? 0.72 : 1);
  const maxOnScreen = mobile
    ? Math.min(settings.count, DANMAKU_MOBILE_MAX_COUNT, qualityCap ?? Number.POSITIVE_INFINITY)
    : Math.min(settings.count, qualityCap ?? Number.POSITIVE_INFINITY);
  // 控制栏在首页首屏的流内，不占固定视口；弹幕层在所有舞台页都铺到屏幕底部。
  const bottomInset = 16;
  const plan = useMemo(() => planDanmakuLanes({
    viewportHeight: viewport.height,
    areaRatio: DANMAKU_AREA_RATIO[settings.area],
    fontSize: fontPx,
    // 只让开导航，不再留大片上下边距；轨道高度用 1.18 倍字号，
    // 一条 24px 的弹幕只占约 28px，满屏时能塞下 25 条以上。
    topInset: TOP_INSET,
    bottomInset,
    minLanes: mobile ? 6 : 8,
    maxLanes: 44,
    laneHeightRatio: 1.18,
  }), [bottomInset, fontPx, mobile, settings.area, viewport.height]);
  // 区域高度由 plan 决定，垂直位置再在可用高度里按 top/center/bottom 锚定。
  const availableHeight = Math.max(plan.areaHeight, viewport.height - TOP_INSET - bottomInset);
  const stageTop = Math.round(
    settings.align === 'top'
      ? TOP_INSET
      : settings.align === 'bottom'
        ? TOP_INSET + availableHeight - plan.areaHeight
        : TOP_INSET + (availableHeight - plan.areaHeight) / 2,
  );

  // 弹幕列表和设置可从首页控制栏或展开后的悬浮条打开；离开舞台页时立即收起。
  const listVisible = stage && listOpen;
  const settingsVisible = stage && settingsOpen;
  const paused = selected !== null || listVisible || pageHidden;
  const sceneScript = useMemo(() => buildSceneScript(area, settings.sceneMode), [area, settings.sceneMode]);
  const sceneStep = Math.max(0, sceneScript.indexOf(scene.kind));
  // 悬浮发射器：非首页舞台一直可用；首页则等首屏那条控制栏滚出视口后再出现，
  // 避免和流内输入条同时出现。弹幕关着也保留入口，发送成功会自动打开弹幕。
  const quickDockVisible = mounted && stage && !selected && !listOpen
    && (quickOpen || (!settingsOpen && (!homepage || !homeBarVisible)));

  /* 场景导演：按当前页面的剧本换幕，不再每十几秒掷一次骰子。 */
  useEffect(() => {
    if (!mounted || !stage || !settings.enabled || reducedMotion) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      if (stopped) return;
      timer = setTimeout(() => {
        if (stopped) return;
        setScene(current => nextSceneInScript(current, sceneScript));
        schedule();
      }, sceneIntervalMs(settings.sceneMode));
    };
    schedule();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [mounted, reducedMotion, sceneScript, settings.enabled, settings.sceneMode, stage]);

  /* 切页或切强度后，当前场景可能不在新剧本里；先落到第一幕，避免 HUD 与剧本对不上。 */
  useEffect(() => {
    if (Date.now() < forcedSceneUntil.current) return;
    if (sceneScript.includes(scene.kind)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 剧本变化后同步到第一幕
    setScene(current => ({ ...current, kind: sceneScript[0] }));
  }, [scene.kind, sceneScript]);

  /* 本地治理状态：举报过的弹幕、点过反应的按钮、首次提示，都只存在这台设备。 */
  useEffect(() => {
    const hiddenStored = readStringSet(HIDDEN_KEY, 120);
    hidden.current = new Set(hiddenStored);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 挂载后读 localStorage，避免 SSR 水合不一致
    setHiddenIds(hiddenStored);
    setReacted(readStringSet(REACTED_KEY, 120));
  }, []);

  useEffect(() => {
    selectedId.current = selected?.id ?? null;
  }, [selected]);

  const dismissFirstHint = useCallback(() => {
    setFirstHint(false);
    persistStringSet(FIRST_HINT_KEY, ['1'], 1);
  }, []);

  /* 首次进入舞台页给一条一次性提示；不改变「输入条只在首页常驻」的规则。 */
  useEffect(() => {
    if (!mounted || !stage || !settings.enabled) return;
    try {
      if (localStorage.getItem(FIRST_HINT_KEY)) return;
    } catch {
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 首次提示要等挂载后确认本地标记
    setFirstHint(true);
    const timer = setTimeout(dismissFirstHint, 8000);
    return () => clearTimeout(timer);
  }, [dismissFirstHint, mounted, settings.enabled, stage]);

  /* 帧率自适应：连续两秒低于 42fps 就压到 120/160 条，恢复 52fps 以上再放开。 */
  useEffect(() => {
    if (!mounted || !stage || !settings.enabled || reducedMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- 关掉弹幕/减少动态时立即解除限制
      setQualityCap(null);
      return;
    }
    let raf = 0;
    let frames = 0;
    let windowStart = performance.now();
    let lowWindows = 0;
    let highWindows = 0;
    const tick = (now: number) => {
      if (document.hidden) {
        frames = 0;
        windowStart = now;
        lowWindows = 0;
        highWindows = 0;
      } else {
        frames += 1;
        const elapsed = now - windowStart;
        if (elapsed >= 1000) {
          const fps = (frames * 1000) / elapsed;
          if (fps < 42) {
            lowWindows += 1;
            highWindows = 0;
          } else if (fps > 52) {
            highWindows += 1;
            lowWindows = 0;
          } else {
            lowWindows = 0;
            highWindows = 0;
          }
          if (lowWindows >= 2) setQualityCap(mobile ? 120 : 160);
          if (highWindows >= 4) setQualityCap(null);
          frames = 0;
          windowStart = now;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mobile, mounted, reducedMotion, settings.enabled, stage]);

  /* 切场景时连已经在飞的字一起换色：否则红色场/彩虹场要等十几秒才看得出变化。 */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 切场是外部节目切换，必须同步已在飞的弹幕颜色
    setFlights(current => current.map(flight => {
      const tone = pickSceneTone(scene, flight.line.id);
      return tone === flight.tone ? flight : { ...flight, tone };
    }));
  }, [scene]);

  /* 偶尔放一张梗贴纸：单色场和红色场保持纯色，不往里塞彩色的表情。 */
  useEffect(() => {
    if (
      !mounted || !settings.enabled || reducedMotion || paused || !stage
      || scene.kind === 'mono' || scene.kind === 'red'
    ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- 停用/单色/红色场要立即撤掉彩色贴纸
      setMemes([]);
      return;
    }
    let stopped = false;
    let first = true;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      if (stopped) return;
      timer = setTimeout(() => {
        if (stopped) return;
        if (!document.hidden) {
          const bank = MEME_TEXTS[locale];
          const meme = bank[Math.floor(Math.random() * bank.length)];
          const motion = MEME_MOTIONS[Math.floor(Math.random() * MEME_MOTIONS.length)];
          const tone = DANMAKU_TONES[Math.floor(Math.random() * DANMAKU_TONES.length)];
          const baseSize = (mobile ? 27 : 39) + Math.random() * (mobile ? 11 : 17);
          // 长句自动缩一号：中文按 7.5 个字宽封顶，英文长句也压到 82vw 以内。
          const lengthFactor = Math.min(1, 7.5 / Math.max(4, meme.text.length));
          const size = baseSize * (mobile ? Math.max(0.54, lengthFactor) : Math.max(0.64, lengthFactor));
          const top = plan.top + 24 + Math.random() * Math.max(40, plan.areaHeight - 120);
          const next: MemeDrop = {
            key: memeKey.current++,
            text: meme.text,
            emoji: meme.emoji,
            top,
            left: motion === 'drift' ? 100 : 6 + Math.random() * 62,
            tone,
            motion,
            size,
            rotate: Math.round((Math.random() * 10 - 5) * 10) / 10,
          };
          // 同时最多三张，旧的先让位；贴纸只负责搞笑，不抢正文的点击。
          setMemes(current => [...current.slice(-2), next]);
        }
        first = false;
        schedule();
      }, first ? 1400 + Math.random() * 1200 : 2800 + Math.random() * 2000);
    };
    schedule();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [
    locale, mobile, mounted, paused, plan.areaHeight, plan.top,
    reducedMotion, scene.kind, settings.enabled, stage,
  ]);

  useEffect(() => {
    const sync = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);


  useEffect(() => {
    const sync = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  /* 首页控制栏在视口内时收起悬浮球；滚出视口后再把入口交给悬浮球。 */
  useEffect(() => {
    if (!mounted) return;
    if (!homepage) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- 离开首页时同步收起首页控制栏状态
      setHomeBarVisible(false);
      return;
    }
    const slot = homeBarSlot;
    if (!slot) {
      setHomeBarVisible(true);
      return;
    }
    setHomeBarVisible(true);
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      entries => setHomeBarVisible(entries.some(entry => entry.isIntersecting)),
      { threshold: 0.01 },
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, [homeBarSlot, homepage, mounted, pathname]);

  /* 控制栏重新回到视口时，收掉悬浮输入条，避免两个入口同时出现。 */
  useEffect(() => {
    if (homeBarVisible && quickOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- 滚动回首屏时让位给流内控制栏
      setQuickOpen(false);
    }
  }, [homeBarVisible, quickOpen]);

  /* 切页/切区域时先把上一页的牌和正在飞的字收干净，再拉当前页面的文案。
     否则从产品页跳到博客页，旧的产品吐槽还会在屏幕上飘十几秒。 */
  useEffect(() => {
    if (!mounted || !stage) return;
    const key = `${locale}:${area}:${pathname}`;
    if (contextKey.current === key) return;
    contextKey.current = key;
    forcedSceneUntil.current = 0;
    setDeck([]);
    setFlights([]);
    setMemes([]);
    bag.current = [];
    warmupUntil.current = performance.now() + 900;
    setSelected(null);
    setListOpen(false);
    setSettingsOpen(false);
    setQuickOpen(false);
    setSendState('idle');
    setSendError('');
    setReportOpen(false);
    setStatus('idle');
    setError('');
    setReportStatus('idle');
    setReportError('');
    setReportNeedLogin(false);
  }, [area, locale, mounted, pathname, stage]);

  /* 离开舞台页时清掉上下文，回到同一个舞台页也要重新取当前页面的牌。 */
  useEffect(() => {
    if (!stage) contextKey.current = null;
  }, [stage]);

  /* 拉一批文案；带上已看过的 id，刷新不重复；area 让内容跟着当前页面走 */
  useEffect(() => {
    if (!mounted || !stage) return;
    let cancelled = false;
    const scope = `${locale}:${area}`;
    if (seenScope.current !== scope) {
      seen.current = readSeen(scope);
      seenScope.current = scope;
    }
    const params = new URLSearchParams({ lang: locale, area });
    if (seen.current.length > 0) params.set('exclude', seen.current.join(','));
    fetch(`/api/roast?${params.toString()}`)
      .then(response => (response.ok ? response.json() : Promise.reject(new Error('bad response'))))
      .then((data: { lines?: RoastLine[] }) => {
        if (cancelled || !Array.isArray(data.lines)) return;
        setDeck(data.lines.filter(line => !hidden.current.has(line.id)));
        bag.current = [];
        warmupUntil.current = performance.now() + 900;
      })
      .catch(() => {
        // 彩蛋层拉不到就安静地不显示，不打断主流程。
      });
    return () => {
      cancelled = true;
    };
  }, [area, locale, mounted, pathname, stage]);

  const rememberSeen = useCallback((id: string) => {
    seen.current = [...seen.current.filter(item => item !== id), id].slice(-150);
    const scope = seenScope.current;
    if (scope) persistSeen(scope, seen.current);
  }, []);

  /* 轨道数或区域变化时重建空闲表；已在飞的行让它们自然飞完，不闪断清屏 */
  useEffect(() => {
    scrollFreeAt.current = Array.from({ length: plan.laneCount }, () => 0);
    // 固定弹幕和滚动弹幕共用轨道高度；顶部/底部各留一组车道。
    topFreeAt.current = Array.from({ length: Math.min(FIXED_ROWS, plan.laneCount) }, () => 0);
    bottomFreeAt.current = Array.from({ length: Math.min(FIXED_ROWS, plan.laneCount) }, () => 0);
  }, [mobile, plan.laneCount]);

  /* 换区域/位置或首页/内页切换时旧弹幕的绝对 top 已失效，清掉并重新预热。 */
  useEffect(() => {
    if (!stageInitialized.current) {
      stageInitialized.current = true;
      return;
    }
    setFlights([]);
    warmupUntil.current = performance.now() + 900;
  }, [homepage, settings.align, settings.area]);

  /* 调低同屏条数时立刻收掉多出来的那部分，不等它们自然飞完。 */
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 条数上限变小时必须立即收缩已在飞的弹幕
    setFlights(current => (current.length > maxOnScreen ? current.slice(-maxOnScreen) : current));
  }, [maxOnScreen]);

  /* 调高条数时补一轮预热，不然用户从 100 调到 500 要盯着屏幕等十几秒才填满。 */
  useEffect(() => {
    if (settings.count > previousCount.current) {
      warmupUntil.current = performance.now() + 900;
    }
    previousCount.current = settings.count;
  }, [settings.count]);

  const measure = useCallback((text: string) => {
    if (!measureCanvas.current) measureCanvas.current = document.createElement('canvas');
    const context = measureCanvas.current.getContext('2d');
    if (!context) return text.length * fontPx * 0.95;
    const family = getComputedStyle(document.body).fontFamily || 'sans-serif';
    context.font = `700 ${fontPx}px ${family}`;
    return context.measureText(text).width;
  }, [fontPx]);

  const takeLine = useCallback((): RoastLine | null => {
    const pick = () => {
      while (bag.current.length > 0) {
        const line = bag.current.pop();
        if (line && !hidden.current.has(line.id)) return line;
      }
      return null;
    };
    const fromBag = pick();
    if (fromBag) return fromBag;
    if (deck.length === 0) return null;
    bag.current = shuffle(deck);
    return pick();
  }, [deck]);

  const emit = useCallback((explicit?: RoastLine, mine = false, warmup = false, force = false): boolean => {
    if (!settings.enabled && !force) return false;
    const line = explicit ?? takeLine();
    if (!line) return false;

    const now = performance.now();
    const speed = DANMAKU_SPEED_PX[settings.speed];
    const hash = hashId(line.id);
    const memeTag = hash % 6 === 0 ? MEME_TAGS[locale][hash % MEME_TAGS[locale].length] : '';
    const grand = hash % 11 === 0;
    let mode: FlightMode = warmup || grand
      ? (grand && !warmup ? (hash % 2 === 0 ? 'top' : 'bottom') : 'scroll')
      : Math.random() < 0.16 ? 'top' : Math.random() < 0.3 ? 'bottom' : 'scroll';
    let top = plan.top;
    let duration = 4200;
    let delay = 0;
    let lane = -1;
    let motion: FlightMotion = 'scroll';
    let spiralAmp = 0;
    let diagDrift = 0;

    const fixedLane = (freeAt: number[]) => {
      const index = pickFreeLane(freeAt, now);
      if (index < 0) return -1;
      freeAt[index] = now + (grand ? FIXED_HOLD_MS + 900 : FIXED_HOLD_MS);
      return index;
    };

    if (mode === 'top') {
      lane = fixedLane(topFreeAt.current);
      if (lane < 0) mode = 'scroll';
      else top = plan.top + lane * plan.laneHeight;
    } else if (mode === 'bottom') {
      lane = fixedLane(bottomFreeAt.current);
      if (lane < 0) mode = 'scroll';
      else top = plan.top + plan.areaHeight - (lane + 1) * plan.laneHeight;
    }

    if (mode === 'scroll') {
      const width = measure(line.text) + (memeTag ? measure(memeTag) * 0.65 : 0);
      duration = scrollTravelMs(viewport.width, width, speed);
      if (grand) duration = Math.round(duration * 1.22);
      if (scene.kind === 'spiral' && hash % 5 !== 0) {
        motion = 'spiral';
        spiralAmp = (hash % 2 === 0 ? 1 : -1) * (32 + (hash % 5) * 14);
        duration = Math.round(duration * 1.3);
      } else if (scene.kind === 'diagonal' && hash % 4 !== 0) {
        motion = 'diagonal';
        diagDrift = (hash % 2 === 0 ? 1 : -1) * (90 + (hash % 100));
        duration = Math.round(duration * 1.1);
      }
      lane = pickFreeLane(scrollFreeAt.current, now);
      // 不再因为“轨道全忙”跳过这一拍：随机选一条轨道，并把负延迟打散到整条轨道，
      // 让新弹幕直接落进已有的字缝里。B 站满屏弹幕本来就是叠出来的。
      if (lane < 0) {
        lane = Math.floor(Math.random() * scrollFreeAt.current.length);
        if (!warmup) delay = -Math.round(duration * (0.06 + Math.random() * 0.42));
      }
      if (warmup) delay = -Math.round(duration * (0.12 + Math.random() * 0.52));
      scrollFreeAt.current[lane] = now + laneReadyInMs(width, -width * 0.82, speed);
      top = plan.top + lane * plan.laneHeight;
    }

    const flight: Flight = {
      key: nextKey.current++,
      line,
      mode,
      top,
      duration,
      delay,
      fx: pickDanmakuFx(line.id),
      tone: pickSceneTone(scene, line.id),
      motion,
      spiralAmp,
      diagDrift,
      memeTag,
      grand,
      mine,
    };
    setFlights(current => {
      // 自己刚发的那条必须立刻出现：即使屏幕已经满了，也挤掉最老的一条给它让位。
      if (mine) {
        const keep = Math.max(0, maxOnScreen - 1);
        const trimmed = current.length >= maxOnScreen
          ? current.slice(current.length - keep)
          : current;
        return [...trimmed, flight];
      }
      return current.length >= maxOnScreen ? current : [...current, flight];
    });
    rememberSeen(line.id);
    return true;
  }, [locale, maxOnScreen, measure, plan, rememberSeen, scene, settings.enabled, settings.speed, takeLine, viewport.width]);

  useEffect(() => {
    emitRef.current = emit;
  }, [emit]);

  /* 整点彩蛋：每小时 00 分来一场红色弹幕雨，当前标签可见才触发，一小时只触发一次。 */
  useEffect(() => {
    if (!mounted || !stage || !settings.enabled || reducedMotion) return;
    let stopped = false;
    const burstTimers: ReturnType<typeof setTimeout>[] = [];

    const trigger = () => {
      if (stopped || document.hidden) return;
      const now = new Date();
      if (now.getMinutes() !== 0 || now.getSeconds() > 15) return;
      const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}`;
      if (hourlyKey.current === key) return;
      hourlyKey.current = key;
      forcedSceneUntil.current = Date.now() + 12_000;
      setScene({ kind: 'red', mono: 'red' });
      for (let index = 0; index < 4; index += 1) {
        burstTimers.push(setTimeout(() => {
          if (!stopped) emitRef.current?.(undefined, false, true, true);
        }, index * 220));
      }
      // 12 秒后把导演权还给当前页面的剧本；红色场不会一直赖着不走。
      burstTimers.push(setTimeout(() => {
        if (stopped) return;
        forcedSceneUntil.current = 0;
        setScene(current => (
          sceneScript.includes(current.kind) ? current : nextSceneInScript(current, sceneScript)
        ));
      }, 12_000));
    };

    trigger();
    const interval = setInterval(trigger, 10_000);
    return () => {
      stopped = true;
      clearInterval(interval);
      burstTimers.forEach(clearTimeout);
    };
  }, [mounted, reducedMotion, sceneScript, settings.enabled, stage]);

  /* 发射循环：密度决定节拍，轨道全忙就跳过这一拍 */
  useEffect(() => {
    if (!mounted || !stage || !settings.enabled || reducedMotion || paused || deck.length === 0) return;
    // 首次进入先把每条轨道都铺上一发，避免用户头两秒只看到零星几条。
    if (warmupUntil.current === 0) warmupUntil.current = performance.now() + 2600;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (stopped) return;
      const warming = performance.now() < warmupUntil.current;
      if (!document.hidden) {
        // 预热时快速铺满，首屏第一眼就是满屏字；之后回落到密度节拍。
        const burst = warming ? 8 : 1;
        for (let index = 0; index < burst; index += 1) emit(undefined, false, warming);
      }
      const base = warming ? 24 : DANMAKU_DENSITY_GAP_MS[settings.density] * (mobile ? 1.15 : 1);
      timer = setTimeout(tick, Math.round(base * (0.72 + Math.random() * 0.56)));
    };

    timer = setTimeout(tick, 60);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [deck.length, emit, mobile, mounted, paused, reducedMotion, settings.density, settings.enabled, stage]);

  const updateSettings = useCallback((patch: Partial<DanmakuSettings>) => {
    setSettings(current => {
      const next = { ...current, ...patch };
      writeDanmakuSettings(next);
      return next;
    });
  }, []);

  const toggleEnabled = () => {
    const next = !settings.enabled;
    updateSettings({ enabled: next });
    if (!next) setFlights([]);
  };

  const openLine = useCallback((line: RoastLine, trigger: HTMLElement | null = null) => {
    lastTrigger.current = trigger;
    setQuickOpen(false);
    setListOpen(false);
    setSettingsOpen(false);
    setSelected(line);
    setReply('');
    setEmail('');
    setStatus('idle');
    setError('');
    setReportOpen(false);
    setReportReason('spam');
    setReportDetail('');
    setReportStatus('idle');
    setReportError('');
    setReportNeedLogin(false);
  }, []);

  const closeLine = useCallback(() => {
    setSelected(null);
    setReply('');
    setEmail('');
    setStatus('idle');
    setError('');
    setReportOpen(false);
    setReportReason('spam');
    setReportDetail('');
    setReportStatus('idle');
    setReportError('');
    setReportNeedLogin(false);
    requestAnimationFrame(() => {
      const target = lastTrigger.current;
      (target?.isConnected ? target : listButton.current)?.focus({ preventScroll: true });
    });
  }, []);

  /* 卡片打开时读三类反应计数；失败就保持 0，不影响回复/举报主流程。 */
  useEffect(() => {
    if (!selected || !isReactableLine(selected.id)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- 切换到不可反应的弹幕时清空计数
      setReactionCounts({ like: 0, laugh: 0, agree: 0 });
      return;
    }
    let cancelled = false;
    setReactionCounts({ like: 0, laugh: 0, agree: 0 });
    fetch(`/api/danmaku/reactions?ids=${encodeURIComponent(selected.id)}`)
      .then(response => (response.ok ? response.json() : Promise.reject(new Error('bad response'))))
      .then((data: { counts?: Partial<Record<DanmakuReaction, number>> }) => {
        if (cancelled || !data.counts) return;
        setReactionCounts({
          like: Number(data.counts.like) || 0,
          laugh: Number(data.counts.laugh) || 0,
          agree: Number(data.counts.agree) || 0,
        });
      })
      .catch(() => {
        // 读不到计数就按 0 显示，反应按钮仍可尝试写入。
      });
    return () => {
      cancelled = true;
    };
  }, [selected]);

  const reactToLine = useCallback(async (reaction: DanmakuReaction) => {
    if (!selected || !isReactableLine(selected.id) || reactionPending) return;
    const targetId = selected.id;
    const key = `${targetId}:${reaction}`;
    if (reacted.includes(key)) return;

    setReactionPending(key);
    const nextReacted = [...reacted, key].slice(-120);
    setReacted(nextReacted);
    persistStringSet(REACTED_KEY, nextReacted, 120);
    setReactionCounts(current => ({ ...current, [reaction]: current[reaction] + 1 }));

    try {
      const response = await fetch('/api/danmaku/reactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: targetId, reaction }),
      });
      const data: { counts?: Partial<Record<DanmakuReaction, number>> } = await response.json().catch(() => ({}));
      if (!response.ok || !data.counts) throw new Error('reaction failed');
      if (selectedId.current !== targetId) return;
      setReactionCounts({
        like: Number(data.counts.like) || 0,
        laugh: Number(data.counts.laugh) || 0,
        agree: Number(data.counts.agree) || 0,
      });
    } catch {
      // 写入失败就撤回乐观计数和本地「已点」标记，避免用户以为点上了。
      if (selectedId.current === targetId) {
        setReactionCounts(current => ({ ...current, [reaction]: Math.max(0, current[reaction] - 1) }));
      }
      const rolledBack = nextReacted.filter(item => item !== key);
      setReacted(rolledBack);
      persistStringSet(REACTED_KEY, rolledBack, 120);
    } finally {
      setReactionPending(null);
    }
  }, [reacted, reactionPending, selected]);

  /* 列表打开时取本周热榜；热榜只返回站方预置文案。 */
  useEffect(() => {
    if (!listVisible) return;
    let cancelled = false;
    fetch(`/api/danmaku/reactions?top=1&lang=${locale}`)
      .then(response => (response.ok ? response.json() : Promise.reject(new Error('bad response'))))
      .then((data: { top?: (RoastLine & { count: number })[] }) => {
        if (cancelled) return;
        setHotLines(Array.isArray(data.top) ? data.top.filter(line => !hidden.current.has(line.id)) : []);
      })
      .catch(() => {
        // 热榜失败不影响列表本身。
      });
    return () => {
      cancelled = true;
    };
  }, [listVisible, locale]);

  const openList = useCallback(() => {
    lastTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSettingsOpen(false);
    setListOpen(true);
    setListOffset(0);
  }, []);

  const closeList = useCallback(() => {
    setListOpen(false);
    requestAnimationFrame(() => {
      const target = lastTrigger.current;
      if (target?.isConnected) target.focus({ preventScroll: true });
      else (quickOpen ? quickInput.current : listButton.current)?.focus({ preventScroll: true });
    });
  }, [quickOpen]);

  const closeSettings = useCallback(() => {
    setSettingsOpen(false);
    requestAnimationFrame(() => (quickOpen ? quickSettingsButton.current : settingsButton.current)?.focus({ preventScroll: true }));
  }, [quickOpen]);

  const toggleSettings = useCallback((fromQuick = false) => {
    setQuickOpen(fromQuick);
    setSettingsOpen(value => !value);
  }, []);

  const openQuick = useCallback(() => {
    setSendState('idle');
    setSendError('');
    setSettingsOpen(false);
    setQuickOpen(true);
  }, []);

  const closeQuick = useCallback(() => {
    setSettingsOpen(false);
    setQuickOpen(false);
    requestAnimationFrame(() => quickOrb.current?.focus({ preventScroll: true }));
  }, []);

  /* 首屏「打开弹幕列表」按钮通过事件打开可访问列表 */
  useEffect(() => {
    const handler = () => openList();
    window.addEventListener('danmaku:open-list', handler);
    return () => window.removeEventListener('danmaku:open-list', handler);
  }, [openList]);

  /* Esc 关最上层：回复卡 → 弹幕列表 → 设置 → 悬浮输入条 */
  useEffect(() => {
    if (!selected && !listOpen && !settingsOpen && !quickOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      if (selected) closeLine();
      else if (listOpen) closeList();
      else if (settingsOpen) closeSettings();
      else closeQuick();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeLine, closeList, closeQuick, closeSettings, listOpen, quickOpen, selected, settingsOpen]);

  /* 卡片/列表打开时锁滚动 */
  useEffect(() => {
    if (!selected && !listOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [listOpen, selected]);

  /* 桌面打开回复卡时聚焦输入框；手机不抢，避免一开就弹键盘 */
  useEffect(() => {
    if (!selected || mobile) return;
    const timer = setTimeout(() => textarea.current?.focus({ preventScroll: true }), 120);
    return () => clearTimeout(timer);
  }, [mobile, selected]);

  /* 设置面板点外部关闭 */
  useEffect(() => {
    if (!settingsOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (settingsPanel.current?.contains(event.target) || settingsButton.current?.contains(event.target)) return;
      setSettingsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [settingsOpen]);

  /* 悬浮输入条点外部收起；点弹幕、列表或设置时也能自然让位。 */
  useEffect(() => {
    if (!quickOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (quickBar.current?.contains(event.target) || quickOrb.current?.contains(event.target) || settingsPanel.current?.contains(event.target)) return;
      setQuickOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [quickOpen]);

  /* 展开后把焦点交给输入框；这是用户主动点球，不是自动弹层，手机也可以直接打字。 */
  useEffect(() => {
    if (!quickOpen) return;
    const timer = setTimeout(() => quickInput.current?.focus({ preventScroll: true }), 120);
    return () => clearTimeout(timer);
  }, [quickOpen]);

  useEffect(() => () => {
    if (sendTimer.current) clearTimeout(sendTimer.current);
  }, []);

  const submitReply = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selected) return;
    const trimmed = reply.trim();
    if (trimmed.length < 2) {
      setStatus('error');
      setError(t('errorShort'));
      return;
    }

    setStatus('submitting');
    setError('');
    const content = locale === 'en'
      ? `【Roast ${selected.id}】${selected.text}\n\nMy take: ${trimmed}`
      : `【锐评弹幕 ${selected.id}】${selected.text}\n\n我的补充：${trimmed}`;

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'danmaku', content, email: email.trim() || undefined }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || t('errorSubmit'));
      setStatus('success');
    } catch (submitError) {
      setStatus('error');
      setError(submitError instanceof Error ? submitError.message : t('errorSubmit'));
    }
  };

  const submitOwn = async (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (text.length < 2 || sending) {
      setSendState('error');
      setSendError(t('errorShort'));
      return;
    }

    setSending(true);
    setSendState('idle');
    setSendError('');
    try {
      const content = locale === 'en' ? `【Viewer danmaku】${text}` : `【观众弹幕】${text}`;
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'danmaku', content }),
      });
      const data: { error?: string; id?: string } = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || t('barError'));
      // 服务端已经确认写入 feedbacks；把返回的数据库 id 带进本地 deck，
      // 这条弹幕才会在公屏/列表里继续可见，而不是只闪一次。
      const line: RoastLine = {
        id: `viewer-${data.id ?? Date.now()}`,
        kind: 'content',
        area: 'global',
        text,
      };
      setDeck(current => [line, ...current.filter(item => item.id !== line.id)].slice(0, 1000));
      if (!settings.enabled) updateSettings({ enabled: true });
      emit(line, true, false, true);
      setDraft('');
      setSendState('sent');
      if (sendTimer.current) clearTimeout(sendTimer.current);
      sendTimer.current = setTimeout(() => setSendState('idle'), 2600);
    } catch (submitError) {
      setSendState('error');
      setSendError(submitError instanceof Error ? submitError.message : t('barError'));
    } finally {
      setSending(false);
    }
  };

  const submitReport = async () => {
    const target = selected;
    if (!target || reportStatus === 'submitting') return;
    setReportStatus('submitting');
    setReportError('');
    setReportNeedLogin(false);
    const pagePath = pathname.replace(/^\/(?:zh|en)(?=\/|$)/, '') || '/';

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType: 'danmaku',
          targetId: target.id,
          reason: reportReason,
          detail: reportDetail.trim() || undefined,
          pagePath,
        }),
      });
      const data: { error?: string } = await response.json().catch(() => ({}));
      if (response.status === 401) {
        setReportStatus('error');
        setReportNeedLogin(true);
        setReportError(t('reportLogin'));
        return;
      }
      if (!response.ok) throw new Error(data.error || t('reportError'));
      // 举报成功就先把这条从本机舞台撤掉；管理员复核是另一条线，不让被举报内容继续飘。
      hidden.current.add(target.id);
      const nextHidden = [...hidden.current].slice(-120);
      setHiddenIds(nextHidden);
      persistStringSet(HIDDEN_KEY, nextHidden, 120);
      setDeck(current => current.filter(line => line.id !== target.id));
      setFlights(current => current.filter(flight => flight.line.id !== target.id));
      setReportStatus('success');
    } catch (submitError) {
      setReportStatus('error');
      setReportError(submitError instanceof Error ? submitError.message : t('reportError'));
    }
  };

  const fillPrompt = (prefix: string) => {
    setReply(current => (current.trim() ? current : locale === 'zh' ? `${prefix}：` : `${prefix}: `));
    textarea.current?.focus({ preventScroll: true });
  };

  const visibleDeck = useMemo(
    () => deck.filter(line => !hiddenIds.includes(line.id)),
    [deck, hiddenIds],
  );
  const panelLines = visibleDeck.length === 0
    ? []
    : Array.from({ length: Math.min(18, visibleDeck.length) }, (_, index) => visibleDeck[(listOffset + index) % visibleDeck.length]);
  const loginReturn = pathname.replace(/^\/(?:zh|en)(?=\/|$)/, '') || '/';

  const settingsPanelNode = (
    <div ref={settingsPanel} className={styles.settings} role="dialog" aria-label={t('settingsTitle')}>
      <header className={styles.settingsHead}>
        <strong>{t('settingsTitle')}</strong>
        <button type="button" className={styles.iconButton} onClick={closeSettings} aria-label={t('close')}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
        </button>
      </header>

      <label className={styles.rangeRow}>
        <span>{t('opacity')}</span>
        <input
          type="range"
          min="20"
          max="100"
          step="5"
          value={Math.round(settings.opacity * 100)}
          onChange={event => updateSettings({ opacity: Number(event.target.value) / 100 })}
        />
        <em>{Math.round(settings.opacity * 100)}%</em>
      </label>

      <Segmented
        label={t('fontSize')}
        value={settings.fontSize}
        options={[
          ['small', t('fontSmall')],
          ['medium', t('fontMedium')],
          ['large', t('fontLarge')],
        ]}
        onChange={value => updateSettings({ fontSize: value as DanmakuSettings['fontSize'] })}
      />
      <Segmented
        label={t('speed')}
        value={settings.speed}
        options={[
          ['slow', t('speedSlow')],
          ['normal', t('speedNormal')],
          ['fast', t('speedFast')],
        ]}
        onChange={value => updateSettings({ speed: value as DanmakuSettings['speed'] })}
      />
      <Segmented
        label={t('area')}
        value={settings.area}
        options={[
          ['quarter', t('areaQuarter')],
          ['half', t('areaHalf')],
          ['threeQuarter', t('areaThreeQuarter')],
          ['full', t('areaFull')],
        ]}
        onChange={value => updateSettings({ area: value as DanmakuSettings['area'] })}
      />
      <Segmented
        label={t('align')}
        value={settings.align}
        options={[
          ['top', t('alignTop')],
          ['center', t('alignCenter')],
          ['bottom', t('alignBottom')],
        ]}
        onChange={value => updateSettings({
          align: value as DanmakuSettings['align'],
          // 全屏时改位置没有视觉反馈；自动收成半屏，让「居中/靠上/靠下」立刻生效。
          ...(settings.area === 'full' ? { area: 'half' as const } : {}),
        })}
      />
      <Segmented
        label={t('countLabel')}
        value={String(settings.count)}
        options={DANMAKU_COUNT_OPTIONS.map(count => [String(count), String(count)] as [string, string])}
        onChange={value => updateSettings({ count: Number(value) })}
      />
      {mobile && <p className={styles.settingNote}>{t('countMobileNote', { max: DANMAKU_MOBILE_MAX_COUNT })}</p>}
      {qualityCap !== null && qualityCap < settings.count && (
        <p className={styles.settingNote} role="status">{t('qualityNote', { count: maxOnScreen })}</p>
      )}
      <Segmented
        label={t('density')}
        value={settings.density}
        options={[
          ['sparse', t('densitySparse')],
          ['normal', t('densityNormal')],
          ['dense', t('densityDense')],
        ]}
        onChange={value => updateSettings({ density: value as DanmakuSettings['density'] })}
      />
      <Segmented
        label={t('sceneMode')}
        value={settings.sceneMode}
        options={[
          ['auto', t('sceneAuto')],
          ['restrained', t('sceneRestrained')],
          ['wild', t('sceneWild')],
        ]}
        onChange={value => updateSettings({ sceneMode: value as DanmakuSceneMode })}
      />
      <p className={styles.settingNote}>{t('sceneNote')}</p>

      {reducedMotion && <p className={styles.reduceNote}>{t('reduceMotion')}</p>}
    </div>
  );

  if (!mounted || !stage) return null;

  return (
    <>
      <canvas ref={measureCanvas} className={styles.measure} aria-hidden="true" />

      {settings.enabled && !reducedMotion && (
        <>
          {/* 场记层放在字层之外、页面之上：氛围只压页面，永远不压弹幕文字。 */}
          <div
            key={`scene-${scene.kind}`}
            className={styles.sceneFx}
            data-scene={scene.kind}
            style={{ top: stageTop, height: plan.areaHeight }}
            aria-hidden="true"
          />
          <div
            className={styles.layer}
            style={{
              top: stageTop,
              height: plan.areaHeight,
              opacity: settings.opacity,
              '--danmaku-font': `${fontPx}px`,
              '--danmaku-mono': scene.kind === 'mono' ? MONO_COLORS[scene.mono] : undefined,
            } as React.CSSProperties}
            data-paused={paused ? 'true' : 'false'}
            data-align={settings.align}
            data-scene={scene.kind}
            data-mono={scene.kind === 'mono' ? 'true' : 'false'}
            aria-hidden="true"
          >
            <div key={scene.kind} className={styles.sceneHud} data-scene={scene.kind} aria-hidden="true">
              <span className={styles.sceneHudIndex}>
                DIRECTOR {String(sceneStep + 1).padStart(2, '0')}/{String(sceneScript.length).padStart(2, '0')}
              </span>
              <span className={styles.sceneHudName}>{SCENE_LABELS[scene.kind]}</span>
            </div>
          {flights.map(item => {
            // 3D 场让屏幕上已有的字也一起立起来；单色场统一由场景色覆盖。
            const fx = scene.kind === 'threeD' ? pick3dFx(item.line.id) : item.fx;
            const tone = scene.kind === 'mono' ? scene.mono : item.tone;
            return (
              <button
                key={item.key}
                type="button"
                tabIndex={-1}
                className={[
                  styles.item,
                  styles[`kind_${item.line.kind}`],
                  styles[`tone_${tone}`],
                  styles[item.mode],
                  item.motion !== 'scroll' ? styles[item.motion] : '',
                  item.grand ? styles.grand : '',
                  item.mine ? styles.mine : '',
                ].filter(Boolean).join(' ')}
                style={{
                  top: `${item.top - plan.top}px`,
                  animationDuration: `${item.duration}ms`,
                  animationDelay: item.delay ? `${item.delay}ms` : undefined,
                  '--spiral-amp': `${item.spiralAmp || 24}px`,
                  '--diag-drift': `${item.diagDrift || 56}px`,
                } as React.CSSProperties}
                onClick={event => openLine(item.line, event.currentTarget)}
                onAnimationEnd={() => setFlights(current => current.filter(flight => flight.key !== item.key))}
              >
                <span className={styles[`fx_${fx}`]}>{item.line.text}</span>
                {item.memeTag && <span className={styles.memeSuffix}>{item.memeTag}</span>}
              </button>
            );
          })}
          </div>
        </>
      )}

      {settings.enabled && !reducedMotion && memes.length > 0 && (
        <div
          className={styles.memeLayer}
          style={{ top: stageTop, height: plan.areaHeight }}
          data-paused={paused ? 'true' : 'false'}
          data-scene={scene.kind}
          aria-hidden="true"
        >
          {memes.map(meme => (
            <span
              key={meme.key}
              data-meme={meme.text}
              className={[styles.meme, styles[`meme_${meme.motion}`], styles[`tone_${meme.tone}`]].join(' ')}
              style={{
                top: `${meme.top - plan.top}px`,
                left: `${meme.left}%`,
                fontSize: `${meme.size}px`,
                '--meme-rotate': `${meme.rotate}deg`,
              } as React.CSSProperties}
              onAnimationEnd={() => setMemes(current => current.filter(item => item.key !== meme.key))}
            >
              <span className={styles.memeEmoji}>{meme.emoji}</span>
              <span className={styles.memeText}>{meme.text}</span>
            </span>
          ))}
        </div>
      )}

      {reducedMotion && homepage && deck.length > 0 && (
        <div className={styles.staticWall} aria-hidden="true">
          {deck.slice(0, 5).map((line, index) => (
            <span key={line.id} className={styles.staticLine} style={{ '--line': index } as React.CSSProperties}>
              {line.text}
            </span>
          ))}
        </div>
      )}

      {homepage && homeBarSlot && createPortal(
        <div className={styles.bar} role="region" aria-label={t('barLabel')}>
        <button
          type="button"
          className={styles.toggle}
          aria-pressed={settings.enabled}
          onClick={toggleEnabled}
          title={settings.enabled ? t('toggleOff') : t('toggleOn')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M4 5.5h16v10.5H9l-5 4V5.5Z" strokeLinejoin="round" />
            <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
          </svg>
          <span>{settings.enabled ? t('on') : t('off')}</span>
        </button>

        <form className={styles.composer} onSubmit={submitOwn}>
          <input
            value={draft}
            onChange={event => {
              setDraft(event.target.value);
              if (sendState !== 'idle') { setSendState('idle'); setSendError(''); }
            }}
            maxLength={80}
            autoComplete="off"
            enterKeyHint="send"
            placeholder={mobile ? t('barPlaceholderMobile') : t('barPlaceholder')}
            aria-label={t('barPlaceholder')}
          />
          <button type="submit" className={styles.send} aria-label={t('barSend')} disabled={sending || draft.trim().length < 2}>
            {sending
              ? <span className={styles.spinner} aria-hidden="true" />
              : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m4 4 17 8-17 8 3-8-3-8Z" strokeLinejoin="round" /><path d="M7 12h7" strokeLinecap="round" /></svg>}
          </button>
        </form>

        <button
          ref={listButton}
          type="button"
          className={styles.barAction}
          onClick={openList}
          aria-label={t('list')}
          aria-haspopup="dialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
          </svg>
          <span className={styles.actionLabel}>{t('list')}</span>
        </button>

        <button
          ref={settingsButton}
          type="button"
          className={styles.barAction}
          onClick={() => toggleSettings(false)}
          aria-label={t('settings')}
          aria-expanded={settingsOpen}
          aria-haspopup="dialog"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" strokeLinecap="round" />
          </svg>
          <span className={styles.actionLabel}>{t('settings')}</span>
        </button>

        <span className={styles.count}>{t('count', { count: settings.enabled ? maxOnScreen : 0 })}</span>

        {sendState !== 'idle' && (
          <span className={sendState === 'sent' ? styles.toast : styles.toastError} role={sendState === 'sent' ? 'status' : 'alert'}>
            {sendState === 'sent' ? t('barSent') : sendError}
          </span>
        )}
        </div>,
        homeBarSlot,
      )}

      {quickDockVisible && (
        <div className={styles.quickDock} data-open={quickOpen ? 'true' : 'false'}>
          <button
            ref={quickOrb}
            type="button"
            className={styles.quickOrb}
            data-open={quickOpen ? 'true' : 'false'}
            aria-label={t('barLabel')}
            aria-expanded={quickOpen}
            aria-controls={quickOpen ? 'danmaku-quick-bar' : undefined}
            tabIndex={quickOpen ? -1 : undefined}
            title={t('barLabel')}
            onClick={openQuick}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M4 5.5h16v10.5H9l-5 4V5.5Z" strokeLinejoin="round" />
              <path d="M12 8.5v5M9.5 11h5" strokeLinecap="round" />
            </svg>
          </button>

          {quickOpen && (
            <div
              ref={quickBar}
              id="danmaku-quick-bar"
              className={styles.quickBar}
              role="region"
              aria-label={t('barLabel')}
            >
              <button
                type="button"
                className={styles.toggle}
                aria-pressed={settings.enabled}
                onClick={toggleEnabled}
                title={settings.enabled ? t('toggleOff') : t('toggleOn')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M4 5.5h16v10.5H9l-5 4V5.5Z" strokeLinejoin="round" />
                  <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
                </svg>
                <span>{settings.enabled ? t('on') : t('off')}</span>
              </button>

              <form className={styles.quickComposer} onSubmit={submitOwn}>
                <input
                  ref={quickInput}
                  value={draft}
                  onChange={event => {
                    setDraft(event.target.value);
                    if (sendState !== 'idle') { setSendState('idle'); setSendError(''); }
                  }}
                  maxLength={80}
                  autoComplete="off"
                  enterKeyHint="send"
                  placeholder={mobile ? t('barPlaceholderMobile') : t('barPlaceholder')}
                  aria-label={t('barPlaceholder')}
                />
                <button type="submit" className={styles.send} aria-label={t('barSend')} disabled={sending || draft.trim().length < 2}>
                  {sending
                    ? <span className={styles.spinner} aria-hidden="true" />
                    : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m4 4 17 8-17 8 3-8-3-8Z" strokeLinejoin="round" /><path d="M7 12h7" strokeLinecap="round" /></svg>}
                </button>
              </form>

              <button
                type="button"
                className={styles.barAction}
                onClick={openList}
                aria-label={t('list')}
                aria-haspopup="dialog"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
                </svg>
                <span className={styles.actionLabel}>{t('list')}</span>
              </button>

              <button
                ref={quickSettingsButton}
                type="button"
                className={styles.barAction}
                onClick={() => toggleSettings(true)}
                aria-label={t('settings')}
                aria-expanded={settingsOpen}
                aria-haspopup="dialog"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1" strokeLinecap="round" />
                </svg>
                <span className={styles.actionLabel}>{t('settings')}</span>
              </button>

              <span className={styles.count}>{t('count', { count: settings.enabled ? maxOnScreen : 0 })}</span>

              <button type="button" className={styles.quickClose} onClick={closeQuick} aria-label={t('close')}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              </button>

              {sendState !== 'idle' && (
                <span className={sendState === 'sent' ? styles.toast : styles.toastError} role={sendState === 'sent' ? 'status' : 'alert'}>
                  {sendState === 'sent' ? t('barSent') : sendError}
                </span>
              )}
            </div>
          )}

          {settingsVisible && (!homeBarSlot || !homeBarVisible) && settingsPanelNode}
        </div>
      )}

      {settingsVisible && homeBarSlot && homeBarVisible && createPortal(settingsPanelNode, homeBarSlot)}

      {listVisible && (
        <div className={styles.panelBackdrop} onClick={closeList}>
          <section
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="danmaku-list-title"
            onClick={event => event.stopPropagation()}
          >
            <header className={styles.panelHead}>
              <div>
                <h2 id="danmaku-list-title" className={styles.panelTitle}>{t('panelTitle')}</h2>
                <p className={styles.panelSub}>
                  {t('panelSub')} · {t('contextLabel', { area: ROAST_AREA_LABEL[area][locale] })}
                </p>
              </div>
              <button type="button" className={styles.iconButton} onClick={closeList} aria-label={t('close')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
              </button>
            </header>

            <div className={styles.panelTools}>
              <label className={styles.switch}>
                <input type="checkbox" checked={settings.enabled} onChange={toggleEnabled} />
                <span className={styles.switchTrack} aria-hidden="true"><span className={styles.switchThumb} /></span>
                <span>{t('toggle')}</span>
              </label>
              <button type="button" className={styles.refresh} onClick={() => setListOffset(offset => offset + 18)}>
                {t('refresh')}
              </button>
            </div>

            {hotLines.length > 0 && (
              <section className={styles.hotBlock} aria-label={t('hotTitle')}>
                <p className={styles.hotTitle}>{t('hotTitle')}</p>
                <div className={styles.hotList}>
                  {hotLines.map((line, index) => (
                    <button
                      key={line.id}
                      type="button"
                      className={styles.hotItem}
                      onClick={event => openLine(line, event.currentTarget)}
                    >
                      <span className={styles.hotRank}>{String(index + 1).padStart(2, '0')}</span>
                      <span className={styles.hotText}>{line.text}</span>
                      <span className={styles.hotCount}>{line.count}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            <div className={styles.panelList}>
              {panelLines.length === 0 ? (
                <p className={styles.empty}>{t('empty')}</p>
              ) : panelLines.map(line => (
                // eslint-disable-next-line react-hooks/refs -- 事件回调里记录触发元素，不在渲染期读取
                <button key={line.id} type="button" className={styles.panelItem} onClick={event => openLine(line, event.currentTarget)}>
                  <span className={styles.panelMeta}>
                    {ROAST_KIND_LABEL[line.kind][locale]} · {ROAST_AREA_LABEL[line.area][locale]}
                  </span>
                  <span className={styles.panelText}>{line.text}</span>
                </button>
              ))}
            </div>

            <footer className={styles.panelFoot}>
              <Link href="/feedback">{t('panelFoot')}</Link>
              <span>{visibleDeck.length > 0 ? t('panelCount') : ''}</span>
            </footer>
          </section>
        </div>
      )}

      {selected && (
        <div className={styles.cardBackdrop} onClick={closeLine}>
          <section
            className={styles.card}
            role="dialog"
            aria-modal="true"
            aria-labelledby="danmaku-card-title"
            onClick={event => event.stopPropagation()}
          >
            {status === 'success' ? (
              <div className={styles.success}>
                <div className={styles.successMark} aria-hidden="true">✓</div>
                <h2 id="danmaku-card-title" className={styles.successTitle}>{t('successTitle')}</h2>
                <p className={styles.successText}>{t('successText')}</p>
                <button type="button" className={styles.primary} onClick={closeLine}>{t('successCta')}</button>
              </div>
            ) : (
              <form onSubmit={submitReply}>
                <header className={styles.cardHead}>
                  <span className={styles.cardMeta}>
                    {ROAST_KIND_LABEL[selected.kind][locale]} · {ROAST_AREA_LABEL[selected.area][locale]}
                    <span className={styles.cardId}>{selected.id}</span>
                  </span>
                  <div className={styles.cardHeadActions}>
                    <button
                      type="button"
                      className={styles.reportTrigger}
                      aria-expanded={reportOpen}
                      aria-controls="danmaku-report-panel"
                      onClick={() => {
                        setReportOpen(open => !open);
                        setReportStatus('idle');
                        setReportError('');
                        setReportNeedLogin(false);
                      }}
                    >
                      {t('report')}
                    </button>
                    <button type="button" className={styles.iconButton} onClick={closeLine} aria-label={t('close')}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
                    </button>
                  </div>
                </header>

                <h2 id="danmaku-card-title" className={styles.quote}>
                  {locale === 'zh' ? `「${selected.text}」` : selected.text}
                </h2>

                {isReactableLine(selected.id) && (
                  <div className={styles.reactions} role="group" aria-label={t('reactions')}>
                    {([
                      ['like', '🙌', 'reactionLike'],
                      ['laugh', '😂', 'reactionLaugh'],
                      ['agree', '👍', 'reactionAgree'],
                    ] as const).map(([reaction, emoji, label]) => {
                      const key = `${selected.id}:${reaction}`;
                      const picked = reacted.includes(key);
                      return (
                        <button
                          key={reaction}
                          type="button"
                          className={styles.reaction}
                          aria-pressed={picked}
                          disabled={picked || reactionPending !== null}
                          onClick={() => reactToLine(reaction)}
                        >
                          <span aria-hidden="true">{emoji}</span>
                          <span>{t(label)}</span>
                          <em>{reactionCounts[reaction]}</em>
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className={styles.chips}>
                  {[t('chip1'), t('chip2'), t('chip3')].map(chip => (
                    <button key={chip} type="button" className={styles.chip} onClick={() => fillPrompt(chip)}>
                      {chip}
                    </button>
                  ))}
                </div>

                <label className={styles.field}>
                  <span>{t('fieldReply')}</span>
                  <textarea
                    ref={textarea}
                    value={reply}
                    onChange={event => setReply(event.target.value)}
                    rows={4}
                    maxLength={600}
                    placeholder={t('placeholderReply')}
                  />
                </label>

                <label className={styles.field}>
                  <span>{t('fieldEmail')}</span>
                  <input
                    type="email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    maxLength={254}
                    placeholder="you@example.com"
                  />
                </label>

                {error && <p className={styles.error} role="alert">{error}</p>}

                <div className={styles.cardActions}>
                  <span className={styles.hint}>{t('hint')}</span>
                  <button type="submit" className={styles.primary} disabled={status === 'submitting'}>
                    {status === 'submitting' ? t('submitting') : t('submit')}
                  </button>
                </div>

                {reportOpen && (
                  <section className={styles.reportPanel} id="danmaku-report-panel" aria-label={t('reportTitle')}>
                    {reportStatus === 'success' ? (
                      <p className={styles.reportSuccess} role="status">{t('reportSent')}</p>
                    ) : (
                      <>
                        <p className={styles.reportTitle}>{t('reportTitle')}</p>
                        <div className={styles.reportReasons} role="group" aria-label={t('reportReason')}>
                          {REPORT_REASONS.map(reason => (
                            <button
                              key={reason.value}
                              type="button"
                              className={styles.reportReason}
                              aria-pressed={reportReason === reason.value}
                              onClick={() => setReportReason(reason.value)}
                            >
                              {t(reason.label)}
                            </button>
                          ))}
                        </div>
                        <label className={styles.reportField}>
                          <span>{t('reportDetail')}</span>
                          <textarea
                            value={reportDetail}
                            onChange={event => setReportDetail(event.target.value)}
                            rows={3}
                            maxLength={500}
                            placeholder={t('reportPlaceholder')}
                          />
                        </label>
                        {reportError && (
                          <p className={styles.reportError} role="alert">
                            {reportError}
                            {reportNeedLogin && (
                              <> <Link href={buildLoginHref(loginReturn)} className={styles.reportLogin}>{t('reportLoginCta')}</Link></>
                            )}
                          </p>
                        )}
                        <div className={styles.reportActions}>
                          <button
                            type="button"
                            className={styles.reportCancel}
                            onClick={() => setReportOpen(false)}
                          >
                            {t('reportCancel')}
                          </button>
                          <button
                            type="button"
                            className={styles.reportSubmit}
                            onClick={submitReport}
                            disabled={reportStatus === 'submitting'}
                          >
                            {reportStatus === 'submitting' ? t('reportSubmitting') : t('reportSubmit')}
                          </button>
                        </div>
                      </>
                    )}
                  </section>
                )}
              </form>
            )}
          </section>
        </div>
      )}

      {firstHint && settings.enabled && !selected && !listOpen && !settingsOpen && !quickOpen && (
        <div className={styles.firstHint} role="status">
          <span>{t('firstHint')}</span>
          <button type="button" onClick={dismissFirstHint}>{t('firstHintClose')}</button>
        </div>
      )}
    </>
  );
}

function Segmented({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<[string, string]>;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className={styles.segmented}>
      <legend>{label}</legend>
      <div className={styles.segTrack}>
        {options.map(([id, text]) => (
          <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
