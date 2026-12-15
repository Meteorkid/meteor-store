export const KILLLINE_SCORE_THRESHOLD = 50;
export const KILLLINE_COST_THRESHOLD = 4;

interface CostScorePoint {
  point: { cost: number; score: number };
}

export function getKillLineFrontier<T extends CostScorePoint>(points: readonly T[]): T[] {
  // 同价先看最高分，否则同价低分点会被误计入前沿。
  const sorted = [...points].sort((a, b) => a.point.cost - b.point.cost || b.point.score - a.point.score);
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

export function formatKillLineCost(cost: number): string {
  return costFormatter.format(cost);
}
