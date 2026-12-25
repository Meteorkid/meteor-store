import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MusicScoreCover from '@/components/music/MusicScoreCover';
import { musicScores } from '@/data/music-scores';
import { buildOpenGraphMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const zh = locale === 'zh';
  const title = zh ? '音乐专区 · 钢琴曲谱' : 'Music · Piano Scores';
  const description = zh
    ? '予安的钢琴音乐：公版圣诞钢琴曲完整谱面，PDF / MusicXML / MIDI 免费下载。'
    : 'YuAn Piano Music: complete scores of public-domain Christmas piano pieces, free PDF / MusicXML / MIDI downloads.';
  return { title, description, ...buildOpenGraphMetadata({ title, description, path: `/${locale}/music`, locale }) };
}

export default async function MusicPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const zh = locale === 'zh';
  const publishedCount = musicScores.filter((score) => score.status === 'published').length;
  const comingSoonCount = musicScores.filter((score) => score.status === 'coming-soon').length;
  const videoOnlyCount = musicScores.filter((score) => score.status === 'video-only').length;

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto px-4 pb-16 pt-6 sm:pt-8">
        <div className="mx-auto max-w-6xl">
          <header className="flex flex-col gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div className="min-w-0">
              <p className="t-eyebrow mb-1.5 flex items-center gap-2 text-amber-200">
                <span aria-hidden className="h-px w-5 bg-current opacity-60" />
                YuAn Piano Music
              </p>
              <h1 className="t-title-2 text-white">{zh ? '音乐专区 · 钢琴曲谱' : 'Music · Piano Scores'}</h1>
              <p className="t-footnote mt-2 max-w-2xl text-pretty text-white/60">
                {zh
                  ? '视频里弹的谱子都在这里。公版曲目公开完整谱面，黑白国际标准排版，可下载 PDF、MusicXML 和 MIDI 练习。'
                  : 'The scores from the videos live here. Public-domain pieces come with complete scores in standard black-and-white notation — download the PDF, MusicXML or MIDI to practise.'}
              </p>
            </div>
            <p className="t-footnote shrink-0 text-white/40">
              {zh
                ? `${publishedCount} 首可下载 · ${comingSoonCount} 首待发布 · ${videoOnlyCount} 首仅视频`
                : `${publishedCount} downloadable · ${comingSoonCount} coming soon · ${videoOnlyCount} video only`}
            </p>
          </header>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {musicScores.map((score, index) => {
              const title = zh ? score.titleZh : score.title;
              const subtitle = zh ? `${score.title} · ${score.composer}` : score.composer;
              const keyLabel = zh ? score.keySignature.zh : score.keySignature.en;
              const metaChips = [
                score.bars > 0 ? `${score.bars} ${zh ? '小节' : 'bars'}` : null,
                keyLabel !== '—' ? keyLabel : null,
                score.timeSignature !== '—' ? score.timeSignature : null,
                zh ? score.difficulty.zh : score.difficulty.en,
                score.pages ? `${score.pages} ${zh ? '页' : 'pp'}` : null,
              ].filter(Boolean) as string[];
              const actionLabel = score.status === 'published'
                ? (zh ? '查看曲谱' : 'View score')
                : score.status === 'coming-soon'
                  ? (zh ? '即将上架' : 'Coming soon')
                  : (zh ? '看视频' : 'Watch video');

              const inner = (
                <>
                  <MusicScoreCover score={score} zh={zh} priority={index < 3} />
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                    <h2 className="t-title-3 break-words text-white">{title}</h2>
                    <p className="t-footnote mt-1 break-words text-white/50">{subtitle}</p>

                    {metaChips.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {metaChips.map((chip) => (
                          <span key={chip} className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-white/55">
                            {chip}
                          </span>
                        ))}
                      </div>
                    )}

                    {score.status === 'video-only' && (
                      <p className="t-footnote mt-3 text-white/55">
                        {zh ? '非公版曲目，只看视频，不公开完整谱。' : 'Not public domain — video only, no score download.'}
                      </p>
                    )}
                    {score.status === 'coming-soon' && (
                      <p className="t-footnote mt-3 text-white/55">
                        {zh ? '谱面还在整理，发布后开放完整下载。' : 'The score is being prepared and will be downloadable when released.'}
                      </p>
                    )}

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <span
                        className={`text-sm font-medium ${
                          score.status === 'coming-soon'
                            ? 'text-white/40'
                            : 'text-amber-200 transition-colors group-hover:text-amber-100'
                        }`}
                      >
                        {actionLabel}
                      </span>
                      {score.status === 'published' && (
                        <span className="text-[11px] text-white/35">PDF · MusicXML · MIDI</span>
                      )}
                      {score.status === 'video-only' && (
                        <span aria-hidden="true" className="text-amber-200/80 transition-transform group-hover:translate-x-0.5">↗</span>
                      )}
                      {score.status === 'coming-soon' && (
                        <span aria-hidden="true" className="text-white/20">·</span>
                      )}
                    </div>
                  </div>
                </>
              );

              const cls = 'glass-card group relative flex h-full flex-col rounded-[1.75rem] p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgb(var(--site-glass-shadow)/0.22)]';
              return score.status === 'published' ? (
                <Link key={score.slug} href={`/music/${score.slug}`} className={cls}>{inner}</Link>
              ) : score.videoUrl ? (
                <a key={score.slug} href={score.videoUrl} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
              ) : (
                <div key={score.slug} className={`${cls} cursor-default`}>{inner}</div>
              );
            })}
          </div>

          <footer className="t-footnote mt-8 space-y-1 text-white/45">
            <p>
              {zh
                ? '谱面为自制编排，旋律属公版；分享时请保留谱面上的说明。'
                : 'Scores are original arrangements of public-domain melodies; please keep the notice on the score when sharing.'}
            </p>
            <p>Piano samples: Salamander Grand Piano V3 by Alexander Holm, licensed under CC BY 3.0.</p>
          </footer>
        </div>
      </main>
      <Footer />
    </div>
  );
}