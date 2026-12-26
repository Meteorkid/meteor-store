import type { MusicCategory, MusicScore } from '@/data/music-scores';

interface MusicScoreCoverProps {
  score: MusicScore;
  zh: boolean;
  priority?: boolean;
  className?: string;
}

const categoryGlow: Record<MusicCategory, string> = {
  christmas: 'rgba(251, 191, 36, 0.16)',
  classical: 'rgba(216, 180, 120, 0.18)',
  film: 'rgba(147, 197, 253, 0.16)',
  pop: 'rgba(196, 181, 253, 0.16)',
};

/**
 * 曲谱封面：已发布公版曲目直接用谱面第一页，非公版或待发布曲目用带五线谱肌理的占位封面。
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
    : (zh ? '非公版 · 不开放下载' : 'Protected · info only');

  return (
    <div
      className={`relative aspect-[210/297] w-full overflow-hidden rounded-[1.25rem] border border-white/10 ${
        coverSrc ? 'bg-white shadow-[0_10px_30px_rgba(0,0,0,0.45)]' : 'bg-[#0d0d0f]'
      } ${className}`}
    >
      {coverSrc ? (
        // eslint-disable-next-line @next/next/no-img-element -- 曲谱封面为静态排版图，保留整页比例直接展示
        <img
          src={coverSrc}
          alt={zh ? `${score.titleZh}《${score.title}》曲谱第一页` : `${score.title} score page 1`}
          width={1240}
          height={1754}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div
          role="img"
          aria-label={zh ? `${score.titleZh} 封面占位` : `${score.title} cover placeholder`}
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-5 text-center"
          style={{
            background: `radial-gradient(circle at 50% 22%, ${categoryGlow[score.category]}, transparent 60%), linear-gradient(165deg, #17171d 0%, #0b0b0f 100%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-6 bottom-12 top-16 rounded-lg opacity-65"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0 11px, rgba(255,255,255,0.065) 11px 12px)',
            }}
          />
          <span
            aria-hidden="true"
            className="relative font-mono text-4xl font-semibold tracking-[0.06em] text-white/20 sm:text-[2.75rem]"
          >
            {score.episode.toUpperCase()}
          </span>
          <p className="relative mt-4 line-clamp-2 max-w-[14rem] text-sm font-medium text-white/75">
            {zh ? score.titleZh : score.title}
          </p>
          <p className="relative mt-1.5 line-clamp-1 max-w-[14rem] text-[11px] text-white/45">
            {score.composer}
          </p>
          <p className="relative mt-5 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/50">
            {placeholderLabel}
          </p>
        </div>
      )}

      <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/72 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white/85 backdrop-blur-md">
        {score.episode}
      </span>
      <span
        className={`absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border bg-black/72 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${
          score.status === 'published' ? 'border-amber-200/35 text-amber-200' : 'border-white/15 text-white/70'
        }`}
      >
        {score.status === 'published' && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-200" />}
        {statusLabel}
      </span>
    </div>
  );
}
