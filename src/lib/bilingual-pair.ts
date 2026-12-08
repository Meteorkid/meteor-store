/**
 * 双语对照的段落配对状态。
 *
 * 只记录“哪一段的哪一侧被点了”，另一侧由渲染层判断是否高亮。
 * 抽成纯函数，阅读器不必各自复刻一份 toggle 逻辑。
 */

export type BilingualSide = 'zh' | 'en';

export type BilingualPair = {
  key: string;
  side: BilingualSide;
};

/** 同一段同一侧再点一次取消；点另一段或另一侧则切换。 */
export function toggleBilingualPair(
  current: BilingualPair | null,
  key: string,
  side: BilingualSide,
): BilingualPair | null {
  return current?.key === key && current.side === side ? null : { key, side };
}

/** 当前段落是否是“被点侧”的对应侧。 */
export function isBilingualCounterpart(
  current: BilingualPair | null,
  key: string,
  side: BilingualSide,
): boolean {
  return current?.key === key && current.side !== side;
}
