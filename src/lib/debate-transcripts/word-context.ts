import { basicDictionarySenses } from '@/lib/ielts/basic-dictionary';
import type { AlignedParagraph } from './alignment';

/**
 * 从逐词对齐里提取当前英文词的站内语境义。
 *
 * 只接受“单个、短、至少含一个实词”的中文词链接；多词拼接、跨词链接、
 * 纯虚词一律返回 null。宁可让界面显示“暂无”，也不把一个错误链接包装成语境义。
 */
const STOP_WORDS = new Set(
  ('的 了 是 在 我 你 他 她 它 我们 你们 他们 她们 它们 这 那 这个 那个 这些 那些 '
    + '就 都 也 很 会 要 不 没有 有 和 与 而 但 但是 所以 因为 如果 然后 还 又 才 只 '
    + '把 被 给 对 从 到 为 以 于 之 其 等 地 得 着 过 吗 呢 吧 啊 哦 嘛 呀 一个 一种 '
    + '什么 怎么 为什么 怎样 这样 那样 自己 大家 可以 能够 应该 必须 需要 可能 已经 '
    + '正在 还是 就是 不是 只是 而是 而且 或者 以及 虽然 可是 于是 因此 其中 对于 关于 '
    + '通过 根据 按照 由于 为了 除了 包括 比如 例如 其实 当然 确实 一定 非常 比较 更 最 '
    + '太 挺 真 像 好像 一样 这种 那种 哪 谁 多少 几 个 位 次 种 些 点 方面 时候 之后 '
    + '之前 以后 以前 现在 今天 明天 昨天 这里 那里 哪儿').split(/\s+/),
);

const HAN = /\p{Script=Han}/u;
const PUNCTUATION = /^[\p{P}\p{S}\s]+$/u;
const MAX_CONTEXT_CHARS = 3;
const MAX_SPAN = 2;
const NOMINAL_SUFFIX = new Set('儿界性化感度者们家学法力量率品业史观论式型期点面方地区所部队员长手人物体系坛圈层级版本种类'.split(''));
const BAD_PREFIX = /^(从|自|到|向|把|被|让|使|对|为|以|于|在|当|随|因|所|如|虽|但|而|且|或|还|就|才|只|也|都|和|与|及|等|请|我|你|他|她|它|咱|俺|您|谁|这|那|哪)/;
const BAD_START = /^(一个|一种|什么|怎么|为什么|这样|那样|我们|你们|他们|自己|大家|这个|那个|这些|那些|是不是|是因为|要不然|从小到大|越来越|的时候|之后|之前)/;
const DUPLICATE = /(.{2})\1/;
const FUNCTION_WORDS = new Set(
  ('a an the and or but if because so that this these those is are was were be been being am '
    + 'do does did have has had will would can could shall should may might must to of in on at by '
    + 'for with from as than then there here it its he she they we you i me him her them us my your '
    + 'his their our not no yes whether one two three first second next also just only very more most '
    + 'some any all both each other another such what which who whom whose when where why how '
    + 'since although though while before after until unless whereas despite during without within upon '
    + 'onto into over under between among against about around through across along behind beyond toward '
    + 'towards via per plus minus').split(/\s+/),
);

export type AlignedWordContext = {
  /** 中文语境义，例如 moral -> 道德、force -> 暴力 */
  text: string;
  /** 实际采用的英文词下标，便于同一段多次出现时选对句子 */
  wordIndex: number;
  /** 采用的中文词下标，调试与测试用 */
  zhIndices: number[];
};

function normalize(word: string): string {
  return word.trim().replace(/[’]/g, "'").replace(/[‐‑]/g, '-').toLowerCase();
}

function hanOnly(value: string): string {
  return [...value].filter(char => HAN.test(char)).join('');
}

function commonHanRun(a: string, b: string): number {
  let longest = 0;
  for (let i = 0; i < a.length; i += 1) {
    for (let j = 0; j < b.length; j += 1) {
      let length = 0;
      while (i + length < a.length && j + length < b.length && a[i + length] === b[j + length]) {
        length += 1;
      }
      longest = Math.max(longest, length);
    }
  }
  return longest;
}

/**
 * 用基础词典做第二道义项校验。
 *
 * 对齐只能证明“这两个词被标在一起”，不能证明义项正确。这里要求中文语境义
 * 至少满足以下之一：与某个词典义项完全相同、是义项的前缀/后缀且多出的字
 * 不是纯虚词、与义项有至少两个连续汉字重合；两字词允许首字或尾字同位的
 * 单字重合（例如 force -> 暴力 对 武力）；三字词只额外接受“词典词 + 名词
 * 后缀”的形态（例如 medical -> 医学界、model -> 模特儿）。
 *
 * “Sunflower -> 葵花宝典”“lesson -> 背课”这类错链会被挡掉。
 */
export function dictionarySupportsContext(word: string, text: string): boolean {
  const context = hanOnly(text);
  if (context.length < 2 || context.length > MAX_CONTEXT_CHARS) return false;
  const senses = basicDictionarySenses(word).map(hanOnly).filter(Boolean);

  return senses.some(sense => {
    if (sense === context) return true;
    if (sense.startsWith(context)) {
      const leftover = sense.slice(context.length);
      if (![...leftover].every(char => STOP_WORDS.has(char))) return true;
    }
    if (context.startsWith(sense)) {
      const leftover = context.slice(sense.length);
      if (![...leftover].every(char => STOP_WORDS.has(char))) return true;
    }
    if (commonHanRun(context, sense) >= 2) return true;
    if (context.length === 2 && sense.length >= 2
      && (context[0] === sense[0] || context[1] === sense[1])) return true;
    if (context.length === 3 && context[0] === sense[0] && NOMINAL_SUFFIX.has(context[2])) return true;
    return false;
  });
}

function contextAt(paragraph: AlignedParagraph, wordIndex: number): AlignedWordContext | null {
  const linked = [...new Set(paragraph.el[wordIndex] ?? [])].sort((a, b) => a - b);
  if (!linked.length) return null;
  if (linked.some(index => !HAN.test(paragraph.z[index] ?? '') || PUNCTUATION.test(paragraph.z[index] ?? ''))) return null;

  // 只保留“这个中文词也只回指这一个英文词”的链接。多对一的链接无法证明
  // 当前出现位置就是该义项，宁可丢掉，也不把同段另一句的意思搬过来。
  let indices = linked.filter(index => {
    const back = paragraph.zl[index] ?? [];
    return back.length === 1 && back[0] === wordIndex;
  });
  if (!indices.length) return null;

  let start = 0;
  let end = indices.length;
  while (start < end && STOP_WORDS.has(paragraph.z[indices[start]])) start += 1;
  while (end > start && STOP_WORDS.has(paragraph.z[indices[end - 1]])) end -= 1;
  indices = indices.slice(start, end);
  if (indices.length !== 1) return null;
  if (indices[indices.length - 1] - indices[0] > MAX_SPAN) return null;

  const text = indices.map(index => paragraph.z[index]).join('');
  if (!HAN.test(text) || text.length < 2 || text.length > MAX_CONTEXT_CHARS) return null;
  if (BAD_PREFIX.test(text) || BAD_START.test(text) || DUPLICATE.test(text)) return null;
  if (!indices.some(index => !STOP_WORDS.has(paragraph.z[index]))) return null;
  return { text, wordIndex, zhIndices: indices };
}

/**
 * 找当前英文词最可靠的中文语境义。
 *
 * 优先使用调用方传来的 wordIndex（用户实际点中的那一次出现）；
 * 旧客户端没有下标时，只有该词在整段里只出现一次才给语境义，
 * 同段重复出现一律返回 null，避免把另一处的义项串过来。
 */
export function alignedContextForWord(
  paragraph: AlignedParagraph | null | undefined,
  word: string,
  wordIndex?: number,
): AlignedWordContext | null {
  if (!paragraph) return null;
  const normalized = normalize(word);
  if (FUNCTION_WORDS.has(normalized)) return null;
  if (wordIndex != null) {
    if (normalize(paragraph.e[wordIndex] ?? '') !== normalized) return null;
    return contextAt(paragraph, wordIndex);
  }

  // 没有词下标时，同段重复出现就无法判断用户点的是哪一处；宁可不给语境义。
  let occurrences = 0;
  for (const token of paragraph.e) {
    if (normalize(token) === normalized) occurrences += 1;
  }
  if (occurrences !== 1) return null;

  let best: { context: AlignedWordContext; score: number } | null = null;
  for (let index = 0; index < paragraph.e.length; index += 1) {
    if (normalize(paragraph.e[index]) !== normalized) continue;
    const context = contextAt(paragraph, index);
    if (!context) continue;
    const contentCount = context.zhIndices.filter(i => !STOP_WORDS.has(paragraph.z[i])).length;
    const span = context.zhIndices[context.zhIndices.length - 1] - context.zhIndices[0];
    const score = span * 10 + context.text.length - contentCount * 4;
    if (!best || score < best.score) best = { context, score };
  }
  return best?.context ?? null;
}

/** 这个词在整段里是第几次出现；没有下标时按第一次算。 */
export function wordOccurrence(paragraph: AlignedParagraph | null | undefined, word: string, wordIndex?: number): number {
  if (!paragraph || wordIndex == null) return 0;
  const normalized = normalize(word);
  let occurrence = 0;
  for (let index = 0; index < wordIndex && index < paragraph.e.length; index += 1) {
    if (normalize(paragraph.e[index]) === normalized) occurrence += 1;
  }
  return occurrence;
}
