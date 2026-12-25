import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MusicScoreCover from '@/components/music/MusicScoreCover';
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
  const cover = score.status === 'published' ? `/music-scores/${score.slug}-page1.png` : undefined;
  return {
    title,
    description,
    ...buildOpenGraphMetadata({
      title,
      description,
      path: `/${locale}/music/${slug}`,
      locale,
      image: cover,
      imageAlt: title,
      imageWidth: cover ? 1240 : undefined,
      imageHeight: cover ? 1754 : undefined,
    }),
  };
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
  const duration = `${Math.floor(score.durationSec / 60)}:${String(Math.round(score.durationSec % 60)).padStart(2, '0')}`;
  const metaItems = [
    { label: zh ? '小节' : 'Bars', value: String(score.bars) },
    { label: zh ? '音符' : 'Notes', value: String(score.notes) },
    { label: zh ? '时长' : 'Duration', value: duration },
    { label: zh ? '调性' : 'Key', value: zh ? score.keySignature.zh : score.keySignature.en },
    { label: zh ? '拍号' : 'Time', value: score.timeSignature },
    { label: zh ? '难度' : 'Difficulty', value: zh ? score.difficulty.zh : score.difficulty.en },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container mx-auto px-4 pb-16 pt-6 sm:pt-8">
        <div className="mx-auto max-w-6xl">
          <nav aria-label={zh ? '面包屑' : 'Breadcrumb'} className="t-footnote flex items-center gap-2 text-white/50">
            <Link href="/music" className="hover:text-white">← {zh ? '音乐专区' : 'Music'}</Link>
            <span aria-hidden="true" className="text-white/25">/</span>
            <span className="text-white/70">{score.episode.toUpperCase()}</span>
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
            <div className="min-w-0">
              <div className="glass-card rounded-[1.75rem] p-3">
                <MusicScoreCover score={score} zh={zh} priority />
              </div>
              <p className="t-footnote mt-2.5 px-1 text-white/40">
                {zh ? '封面为曲谱第 1 页，完整谱面见下方。' : 'Cover shows page 1 of the score; full pages are below.'}
              </p>
            </div>

            <section className="glass-card min-w-0 rounded-[1.75rem] p-5 sm:p-7">
              <p className="t-eyebrow mb-2 flex items-center gap-2 text-amber-200">
                <span aria-hidden="true" className="h-px w-5 bg-current opacity-60" />
                {score.episode} · YuAn Piano Music
              </p>
              <h1 className="t-title-2 break-words text-white">{zh ? score.titleZh : score.title}</h1>
              <p className="t-footnote mt-2 break-words text-white/55">
                {zh ? `${score.title} · ${score.composer}` : score.composer}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {metaItems.map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                    <dt className="text-[11px] text-white/40">{item.label}</dt>
                    <dd className="mt-0.5 break-words text-sm font-medium text-white/85">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="t-title-4 text-white">{zh ? '下载完整谱面' : 'Download the full score'}</h2>
                  <p className="t-footnote text-white/40">{zh ? '免费 · 无需登录' : 'Free · no sign-in'}</p>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {downloads.map((d, index) => (
                    <a
                      key={d.kind}
                      href={d.href}
                      download
                      className={
                        index === 0
                          ? 'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-amber-200 px-4 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-amber-100'
                          : 'glass-card inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/35'
                      }
                    >
                      <span aria-hidden="true">↓</span>
                      {zh ? '下载' : 'Download'} {d.kind}
                    </a>
                  ))}
                </div>
                {score.videoUrl && (
                  <a
                    href={score.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-white"
                  >
                    <span aria-hidden="true">▶</span>
                    {zh ? '看演奏视频' : 'Watch the performance'}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </section>
          </div>

          <section className="mt-10">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
              <h2 className="t-title-3 text-white">{zh ? '完整谱面' : 'Full score'}</h2>
              <p className="t-footnote text-white/45">
                {score.pages} {zh ? '页' : 'pages'} · {zh ? '第 1 页已作封面' : 'page 1 is the cover'}
              </p>
            </div>
            <div className="space-y-6">
              {pages.map((page) => (
                <figure key={page}>
                  <figcaption className="t-footnote mb-2 flex items-center justify-between px-1 text-white/40">
                    <span>{zh ? `第 ${page} 页` : `Page ${page}`}</span>
                    <span>{page} / {score.pages}</span>
                  </figcaption>
                  <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element -- 谱面分页图为静态文件，原尺寸展示 */}
                    <img
                      src={`/music-scores/${score.slug}-page${page}.png`}
                      alt={`${zh ? `${score.titleZh}《${score.title}》` : score.title} ${zh ? `曲谱第 ${page} 页` : `score page ${page}`}`}
                      width={1240}
                      height={1754}
                      className="block w-full"
                      loading={page === 1 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </section>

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