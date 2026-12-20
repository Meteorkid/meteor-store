import type { KillLineModel } from '@/data/killline-models';

export const KILLLINE_SCORE_THRESHOLD = 50;
export const KILLLINE_COST_THRESHOLD = 4;

interface CostScorePoint {
  point: { cost: number; score: number };
}

export function getKillLineFrontier<T extends CostScorePoint>(points: readonly T[]): T[] {
  // 同价先看最高分，否则同价低分点会被误计入前沿。
  const sorted = points.filter(item => item.point.cost > 0)
    .sort((a, b) => a.point.cost - b.point.cost || b.point.score - a.point.score);
  const frontier: T[] = [];
  let bestScore = -Infinity;
  for (const item of sorted) {
    if (item.point.score <= bestScore) continue;
    frontier.push(item);
    bestScore = item.point.score;
  }
  return frontier;
}

const costFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 3,
});

export function formatKillLineCost(cost: number, english = false): string {
  if (cost <= 0) return english ? 'N/A' : '未公布';
  return costFormatter.format(cost);
}

/** 只从当前画面选取少量标签。所有点仍参与绘制、筛选和键盘选取。 */
export function getKillLineLabels<T extends { model: KillLineModel }>(
  items: readonly T[],
  width: number,
  zoom: number,
  selectedId?: string | null,
  hoveredId?: string,
) {
  const base = width < 560 ? 5 : width < 1000 ? 8 : 12;
  const limit = Math.round(base * Math.min(zoom, 5));
  const priority = ({ model }: T) => {
    if (model.id === selectedId) return 3;
    if (model.id === hoveredId) return 2;
    return model.label ? 1 : 0;
  };
  // 密集点附近可能放不下标注，预留候补项，实际绘制仍受 limit 限制。
  const candidates = [...items].sort((a, b) => priority(b) - priority(a)).slice(0, limit * 3);
  return { candidates, limit: Math.min(items.length, limit) };
}

interface ChartHit {
  x: number;
  y: number;
  key: string;
  radius: number;
}

/** 所选点会被画在最上层，重合点的轮换顺序不能依赖绘制顺序。 */
export function getKillLineHit<T extends ChartHit>(
  hits: readonly T[],
  x: number,
  y: number,
  selectedKey: string | null,
  action: 'hover' | 'select',
  touch = false,
): T | null {
  let nearest: T | undefined;
  let distance = Infinity;
  for (const hit of hits) {
    const current = Math.hypot(hit.x - x, hit.y - y);
    if (current < distance && current <= Math.max(touch ? 16 : 10, hit.radius + 6)) {
      nearest = hit;
      distance = current;
    }
  }
  if (!nearest) return null;
  const group = hits.filter(hit => hit.x === nearest.x && hit.y === nearest.y);
  group.sort((a, b) => a.key.localeCompare(b.key));
  const current = group.findIndex(hit => hit.key === selectedKey);
  if (action === 'hover') return group[current] ?? group[0];
  return group[current + 1] ?? null;
}

export interface DominatedCheckPoint {
  cost: number;
  score: number;
  effortIndex: number;
}

/**
 * 帕累托支配（斩杀）判定：
 * 目标点成本不更低、综合分不更高（3D 下推理档位也不更低），且至少一项严格更差，即被锚点斩杀。
 * 未公布成本（cost <= 0）的点不参与成本支配判定。
 */
export function isKillLineDominated(
  anchor: DominatedCheckPoint,
  target: DominatedCheckPoint,
  includeEffort: boolean,
): boolean {
  if (anchor.cost <= 0 || target.cost <= 0) return false;
  if (target.cost < anchor.cost || target.score > anchor.score) return false;
  if (includeEffort) {
    if (target.effortIndex < anchor.effortIndex) return false;
    return target.cost > anchor.cost || target.score < anchor.score || target.effortIndex > anchor.effortIndex;
  }
  return target.cost > anchor.cost || target.score < anchor.score;
}

export interface KillLineDominanceSummary {
  killedKeys: Set<string>;
  killedPointCount: number;
  killedModelCount: number;
}

/** 计算当前选中点在可见点集中斩杀的所有配置点与模型数（排除自身模型）。 */
export function getKillLineDominance<
  T extends { key: string; model: { id: string }; point: { cost: number; score: number }; effortIndex: number },
>(
  anchor: { modelId: string; cost: number; score: number; effortIndex: number } | null,
  points: readonly T[],
  includeEffort: boolean,
): KillLineDominanceSummary {
  const killedKeys = new Set<string>();
  const killedModelIds = new Set<string>();
  if (!anchor || anchor.cost <= 0) {
    return { killedKeys, killedPointCount: 0, killedModelCount: 0 };
  }
  for (const item of points) {
    if (item.model.id === anchor.modelId) continue;
    if (
      isKillLineDominated(
        anchor,
        { cost: item.point.cost, score: item.point.score, effortIndex: item.effortIndex },
        includeEffort,
      )
    ) {
      killedKeys.add(item.key);
      killedModelIds.add(item.model.id);
    }
  }
  return {
    killedKeys,
    killedPointCount: killedKeys.size,
    killedModelCount: killedModelIds.size,
  };
}
