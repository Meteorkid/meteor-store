import type { MusicScore } from '@/data/music-scores';
import { musicScoreAssetUrl } from '@/lib/music-score-assets';

interface MusicScoreCoverProps {
  score: MusicScore;
  zh: boolean;
  priority?: boolean;
  className?: string;
  assetBase?: string;
}

/**
 * 曲谱封面：已收录谱面文件的曲目直接用谱面第一页，暂无源文件的曲目（如 ep04）用五线谱占位封面。
 * 列表页与详情页共用，保证「第一页即封面」的视觉一致。
 */
export default function MusicScoreCover({ score, zh, priority = false, className = '', assetBase }: MusicScoreCoverProps) {
  const coverSrc = musicScoreAssetUrl(`${score.slug}-page1.png`, assetBase);

  return (
    <div
      className={`relative aspect-[210/297] w-full overflow-hidden rounded-[1.25rem] border border-white/10 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.42)] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- 曲谱封面为静态排版图，保留整页比例直接展示 */}
      <img
        src={coverSrc}
        alt={zh ? `${score.titleZh}《${score.title}》曲谱第一页` : `${score.title} score page 1`}
        width={1240}
        height={1754}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />

      <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full border border-white/15 bg-black/72 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white/90 backdrop-blur-md">
        {score.episode}
      </span>
    </div>
  );
}
