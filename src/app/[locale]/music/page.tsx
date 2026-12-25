import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto px-4 pb-16 pt-6 sm:pt-8">
        <div className="mx-auto max-w-5xl">
          <header className="border-b border-white/10 pb-4">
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
          </header>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {musicScores.map((score) => {
              const inner = (
                <>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="t-eyebrow text-white/45">{score.episode}</p>
                    <p className="t-footnote text-white/45">
                      {score.status === 'published'
                        ? zh ? '可下载' : 'Download'
                        : score.status === 'coming-soon'
                          ? zh ? '待发布' : 'Coming soon'
                          : zh ? '仅视频' : 'Video only'}
                    </p>
                  </div>
                  <h2 className="t-title-3 mt-1 text-white">
                    {zh ? `${score.titleZh} · ${score.title}` : score.title}
                  </h2>
                  <p className="t-footnote mt-1 text-white/60">{score.composer}</p>
                  {score.bars > 0 && (
                    <p className="t-footnote mt-2 text-white/60">
                      {score.bars} {zh ? '小节' : 'bars'} · {score.notes} {zh ? '音' : 'notes'} ·{' '}
                      {Math.floor(score.durationSec / 60)}:{String(Math.round(score.durationSec % 60)).padStart(2, '0')} ·{' '}
                      {zh ? score.keySignature.zh : score.keySignature.en} · {score.timeSignature} ·{' '}
                      {zh ? score.difficulty.zh : score.difficulty.en}
                    </p>
                  )}
                  {score.status === 'video-only' && (
                    <p className="t-footnote mt-2 text-white/60">
                      {zh ? '非公版曲目，只看视频，不公开完整谱。' : 'Not public domain — video only, no score download.'}
                    </p>
                  )}
                </>
              );
              const cls = 'glass-card block rounded-2xl border border-white/10 p-5';
              return score.status === 'published' ? (
                <Link key={score.slug} href={`/music/${score.slug}`} className={cls}>{inner}</Link>
              ) : score.videoUrl ? (
                <a key={score.slug} href={score.videoUrl} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
              ) : (
                <div key={score.slug} className={`${cls} opacity-70`}>{inner}</div>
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
