import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { findMusicScore, musicScores, scoreDownloads } from '@/data/music-scores';
import { buildOpenGraphMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return musicScores.filter((s) => s.status === 'published').map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const score = findMusicScore(slug);
  if (!score) return {};
  const zh = locale === 'zh';
  const title = zh ? `${score.titleZh} ${score.title} 钢琴谱` : `${score.title} — Piano Score`;
  const description = zh
    ? `${score.title} 完整钢琴谱：${score.bars} 小节，${zh ? score.keySignature.zh : score.keySignature.en}，PDF / MusicXML / MIDI 免费下载。`
    : `Complete piano score for ${score.title}: ${score.bars} bars, free PDF / MusicXML / MIDI download.`;
  return { title, description, ...buildOpenGraphMetadata({ title, description, path: `/${locale}/music/${slug}`, locale }) };
}

export default async function MusicScorePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const score = findMusicScore(slug);
  if (!score || score.status !== 'published') notFound();
  const zh = locale === 'zh';
  const downloads = scoreDownloads(score);
  const pages = Array.from({ length: score.pages ?? 1 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto px-4 pb-16 pt-6 sm:pt-8">
        <div className="mx-auto max-w-4xl">
          <Link href="/music" className="t-footnote text-white/60 hover:text-white">
            ← {zh ? '音乐专区' : 'Music'}
          </Link>
          <header className="mt-3 border-b border-white/10 pb-4">
            <p className="t-eyebrow mb-1.5 text-amber-200">{score.episode} · YuAn Piano Music</p>
            <h1 className="t-title-2 text-white">{zh ? `${score.titleZh} · ${score.title}` : score.title}</h1>
            <p className="t-footnote mt-2 text-white/60">
              {score.composer} · {score.bars} {zh ? '小节' : 'bars'} · {score.notes} {zh ? '音' : 'notes'} ·{' '}
              {zh ? score.keySignature.zh : score.keySignature.en} · {score.timeSignature} ·{' '}
              {zh ? score.difficulty.zh : score.difficulty.en}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {downloads.map((d) => (
                <a
                  key={d.kind}
                  href={d.href}
                  download
                  className="glass-card rounded-full border border-white/15 px-4 py-2 text-sm text-white"
                >
                  {zh ? '下载' : 'Download'} {d.kind}
                </a>
              ))}
              {score.videoUrl && (
                <a
                  href={score.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80"
                >
                  {zh ? '看视频' : 'Watch video'}
                </a>
              )}
            </div>
          </header>

          <div className="mt-6 space-y-6">
            {pages.map((page) => (
              // eslint-disable-next-line @next/next/no-img-element -- 谱面分页图为静态文件，原尺寸展示
              <img
                key={page}
                src={`/music-scores/${score.slug}-page${page}.png`}
                alt={`${score.title} score page ${page}`}
                className="w-full rounded-lg bg-white"
                loading={page === 1 ? 'eager' : 'lazy'}
              />
            ))}
          </div>

          <footer className="t-footnote mt-8 space-y-1 text-white/45">
            <p>
              {zh
                ? '旋律属公版，谱面为自制编排，可自由用于练习；分享时请保留谱面说明。'
                : 'Public-domain melody, original arrangement. Free to use for practice; please keep the notice on the score when sharing.'}
            </p>
            <p>Piano samples: Salamander Grand Piano V3 by Alexander Holm, licensed under CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/).</p>
          </footer>
        </div>
      </main>
      <Footer />
    </div>
  );
}
