import type { MusicScore } from '@/data/music-scores';

interface MusicScoreCoverProps {
  score: MusicScore;
  zh: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * 曲谱封面：已发布曲目直接用谱面第一页，尚未公开的曲目用不带谱面的占位封面。
 * 列表页与详情页共用，保证「第一页即封面」的视觉一致。
 */
export default function MusicScoreCover({ score, zh, priority = false, className = '' }: MusicScoreCoverProps) {
  const coverSrc = score.status === 'published' ? `/music-scores/${score.slug}-page1.png` : null;
  const statusLabel = score.status === 'published'
    ? (zh ? '可下载' : 'Download')
    : score.status === 'coming-soon'
      ? (zh ? '待发布' : 'Coming soon')
      : (zh ? '仅视频' : 'Video only');
  const placeholderLabel = score.status === 'coming-soon'
    ? (zh ? '谱面制作中' : 'Score in progress')
    : (zh ? '只配视频，暂无谱面' : 'Video only, no score');

  return (
    <div className={`relative aspect-[210/297] w-full overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0d0d0f] ${className}`}>
      {coverSrc ? (
        // eslint-disable-next-line @next/next/no-img-element -- 曲谱封面为静态排版图，保留整页比例直接展示
        <img
          src={coverSrc}
          alt={zh ? `${score.titleZh}《${score.title}》曲谱第一页` : `${score.title} score page 1`}
          width={1240}
          height={1754}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
        />
      ) : (
        <div
          role="img"
          aria-label={zh ? `${score.titleZh} 封面占位` : `${score.title} cover placeholder`}
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_18%,rgba(251,191,36,0.13),transparent_58%),linear-gradient(160deg,#17171a,#08080a)]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-5 bottom-10 top-12 rounded-lg opacity-70"
            style={{ backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0 13px, rgba(255,255,255,0.07) 13px 14px)' }}
          />
          <span aria-hidden="true" className="relative text-[2.75rem] font-semibold tracking-tight text-white/15 sm:text-5xl">
            {score.episode.toUpperCase()}
          </span>
          <p className="relative mt-3 px-6 text-center text-[11px] uppercase tracking-[0.22em] text-white/35">
            {placeholderLabel}
          </p>
        </div>
      )}

      <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/70 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-md">
        {score.episode}
      </span>
      <span
        className={`absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border bg-black/70 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
          score.status === 'published' ? 'border-amber-200/30 text-amber-200' : 'border-white/15 text-white/65'
        }`}
      >
        {score.status === 'published' && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-200" />}
        {statusLabel}
      </span>
    </div>
  );
}