import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { tvRankings, type TvRankingData } from '@/data/tv-rankings';

/** 生产环境的自动更新文件；部署只替换 .next，data/ 会跨版本保留。 */
function rankingFilePath() {
  return process.env.TV_RANKINGS_FILE?.trim() || path.join(process.cwd(), 'data/tv-rankings.json');
}

function isRankingData(value: unknown): value is TvRankingData {
  if (!value || typeof value !== 'object') return false;
  const data = value as Partial<TvRankingData>;
  return typeof data.generatedAt === 'string'
    && Boolean(data.sources && typeof data.sources === 'object')
    && Array.isArray(data.week)
    && Array.isArray(data.month)
    && Array.isArray(data.classics)
    && Array.isArray(data.all)
    && data.all.length > 0;
}

/**
 * 优先读取定时任务写入的运行时快照；文件不存在、损坏或尚未生成时，
 * 回退到构建时打包的 tvRankings，保证电视页面不会因为刷新任务失败而空白。
 */
export async function loadTvRankings(): Promise<TvRankingData> {
  const file = rankingFilePath();
  try {
    const parsed: unknown = JSON.parse(await readFile(file, 'utf8'));
    if (!isRankingData(parsed)) throw new Error('invalid ranking data shape');
    return parsed;
  } catch (error) {
    const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : '';
    if (code !== 'ENOENT') console.warn(`[tv-rankings] 读取 ${file} 失败，使用构建快照`, error);
    return tvRankings;
  }
}
