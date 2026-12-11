export interface DanmakuLanePlan {
  /** 可用轨道数，已经按区域比例和轨道高度算过。 */
  laneCount: number;
  laneHeight: number;
  /** 弹幕层实际高度（px）。 */
  areaHeight: number;
  /** 层顶部相对视口的位置。 */
  top: number;
  /** 层底部相对视口的位置。 */
  bottom: number;
}

interface PlanInput {
  viewportHeight: number;
  areaRatio: number;
  fontSize: number;
  topInset?: number;
  bottomInset?: number;
  minLanes?: number;
  maxLanes?: number;
  /** 行高相对字号的倍率。默认 1.55；弹幕场传更小的值来塞下更多行。 */
  laneHeightRatio?: number;
}

/**
 * B 站式分区：顶部让给导航，底部让给控制栏，可用高度再按「显示区域」截取。
 * 屏太矮时至少保留 minLanes，否则「1/4 屏」在手机上会退化成一条。
 */
export function planDanmakuLanes({
  viewportHeight,
  areaRatio,
  fontSize,
  topInset = 84,
  bottomInset = 98,
  minLanes = 4,
  maxLanes = 40,
  laneHeightRatio = 1.55,
}: PlanInput): DanmakuLanePlan {
  const usable = Math.max(0, viewportHeight - topInset - bottomInset);
  const areaHeight = Math.max(0, usable * Math.min(1, Math.max(0.2, areaRatio)));
  const laneHeight = Math.max(26, Math.round(fontSize * laneHeightRatio));
  const laneCount = Math.max(minLanes, Math.min(maxLanes, Math.floor(areaHeight / laneHeight)));
  return { laneCount, laneHeight, areaHeight, top: topInset, bottom: viewportHeight - bottomInset };
}

/** 返回一条空闲轨道；全忙就跳过这一拍，不硬塞叠字。 */
export function pickFreeLane(freeAt: readonly number[], now: number, random: () => number = Math.random): number {
  const free: number[] = [];
  for (let index = 0; index < freeAt.length; index += 1) {
    if (freeAt[index] <= now) free.push(index);
  }
  if (free.length === 0) return -1;
  return free[Math.min(free.length - 1, Math.floor(random() * free.length))];
}

/** 文字从右侧完全进入、再从左侧完全离开所需的时间。 */
export function scrollTravelMs(viewportWidth: number, textWidth: number, speedPxPerSec: number): number {
  const speed = Math.max(40, speedPxPerSec);
  return Math.round(((Math.max(0, viewportWidth) + Math.max(0, textWidth)) / speed) * 1000);
}

/** 前一条的尾巴离开右边缘、留出 gap 之后，这条轨道才可以再发一条。
 *  gap 可以为负：负值表示允许新弹幕压住前一条的尾巴，用来做 B 站式叠字。
 */
export function laneReadyInMs(textWidth: number, gapPx: number, speedPxPerSec: number): number {
  const speed = Math.max(40, speedPxPerSec);
  return Math.round((Math.max(0, textWidth + gapPx) / speed) * 1000);
}
