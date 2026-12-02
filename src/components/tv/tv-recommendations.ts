type Label = { zh: string; en: string };

export type RecommendableFilm = {
  id: string;
  year?: number | null;
  genres?: readonly Label[];
  tags?: readonly Label[];
};

type WatchHistory = Readonly<Record<string, { lastWatchedAt: number; finished: boolean }>>;
type WatchProgress = Readonly<Record<string, { current: number; duration: number }>>;

const MIN_WATCH_SECONDS = 8;
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

function filmTraits(film: RecommendableFilm): Map<string, number> {
  const result = new Map<string, number>();
  for (const [labels, weight] of [[film.genres, 1], [film.tags, 0.8]] as const) {
    for (const label of labels ?? []) {
      const key = (label.zh || label.en).normalize('NFKC').trim().toLowerCase();
      if (key) result.set(key, Math.max(result.get(key) ?? 0, weight));
    }
  }
  if (typeof film.year === 'number' && Number.isInteger(film.year)) {
    result.set(`decade:${Math.floor(film.year / 10) * 10}`, 0.25);
  }
  return result;
}

export function rankTvRecommendations<T extends RecommendableFilm>(
  films: readonly T[],
  history: WatchHistory,
  progress: WatchProgress,
  now: number,
): T[] {
  if (!Number.isFinite(now)) return [];
  const preferences = new Map<string, number>();
  const watched = new Set<string>();
  const traits = films.map(filmTraits);

  for (const [index, film] of films.entries()) {
    const entry = history[film.id];
    const position = progress[film.id];
    const started = position && Number.isFinite(position.current) && Number.isFinite(position.duration)
      && position.current >= MIN_WATCH_SECONDS && position.duration > 0;
    if (!entry?.finished && !started) continue;
    watched.add(film.id);
    if (!entry || !Number.isFinite(entry.lastWatchedAt)) continue;
    const completion = started ? Math.min(1, position.current / position.duration) : 0;
    const recentWeight = 0.5 ** (Math.max(0, now - entry.lastWatchedAt) / THIRTY_DAYS);
    const watchWeight = (entry.finished ? 2 : 0.3 + completion) * recentWeight;
    const filmWeights = traits[index];
    const totalWeight = [...filmWeights.values()].reduce((total, weight) => total + weight, 0);
    // 标签较多的影片不应在偏好中重复放大同一次观看。
    for (const [tag, weight] of filmWeights) {
      preferences.set(tag, (preferences.get(tag) ?? 0) + watchWeight * weight / totalWeight);
    }
  }

  return films.flatMap((film, index) => {
    if (watched.has(film.id)) return [];
    let score = 0;
    let totalWeight = 0;
    for (const [tag, weight] of traits[index]) {
      score += (preferences.get(tag) ?? 0) * weight;
      totalWeight += weight;
    }
    return score > 0 ? [{ film, score: score / Math.sqrt(totalWeight) }] : [];
  }).sort((a, b) => b.score - a.score).map(({ film }) => film);
}
