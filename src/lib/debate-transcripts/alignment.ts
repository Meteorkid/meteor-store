/**
 * 辩论双语逐词对齐数据。
 *
 * 每一段只存三样东西：两边的词序列、哪些词可点、以及双向的词级链接。
 * 词序列与正文必须逐字对应；客户端按顺序在原文里定位每个词，
 * 因此不需要再存一遍正文，也不会因为空白或换行丢失排版。
 */
export type AlignedParagraph = {
  /** 中文词序列，含标点；按原顺序拼接即为中文正文 */
  z: string[];
  /** 中文可点标记，1 表示实词，0 表示标点或虚词 */
  zc: number[];
  /** 英文词序列，含标点 */
  e: string[];
  /** 英文可点标记 */
  ec: number[];
  /** 中文第 i 个词对应的英文词下标 */
  zl: number[][];
  /** 英文第 j 个词对应的中文词下标 */
  el: number[][];
};

export type DebateAlignmentFile = {
  v: 1;
  /** 与页面渲染顺序一致：单篇按 segment，全场按 stage/turn 展开 */
  p: AlignedParagraph[];
};

/** 把一段正文按词序列切开，找不到的词原样并回前一个位置，避免丢字。 */
export type TextSlice = { text: string; tokenIndex: number | null };

export function sliceByTokens(text: string, tokens: string[]): TextSlice[] {
  const slices: TextSlice[] = [];
  let cursor = 0;
  tokens.forEach((token, index) => {
    if (!token) return;
    const at = text.indexOf(token, cursor);
    if (at < 0) return;
    if (at > cursor) slices.push({ text: text.slice(cursor, at), tokenIndex: null });
    slices.push({ text: token, tokenIndex: index });
    cursor = at + token.length;
  });
  if (cursor < text.length) slices.push({ text: text.slice(cursor), tokenIndex: null });
  return slices;
}
