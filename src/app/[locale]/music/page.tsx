import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MusicScoreCover from '@/components/music/MusicScoreCover';
import MusicCatalog from '@/components/music/MusicCatalog';
import {
  categoryLabel,
  formatScoreDuration,
  getPublishedMusicScores,
  musicScores,
} from '@/data/music-scores';
import { buildOpenGraphMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const zh = locale === 'zh';
  const title = zh ? '音乐专区 · 钢琴曲谱' : 'Music · Piano Scores';
  const description = zh
    ? '予安的钢琴音乐：公版古典与圣诞钢琴曲完整谱面，PDF / MusicXML / MIDI 免费下载。'
    : 'YuAn Piano Music: complete scores of public-domain classical and Christmas piano pieces, free PDF / MusicXML / MIDI downloads.';
  return { title, description, ...buildOpenGraphMetadata({ title, description, path: `/${locale}/music`, locale }) };
}

export default async function MusicPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const zh = locale === 'zh';
  const published = getPublishedMusicScores();
  const videoOnlyCount = musicScores.filter((score) => score.status === 'video-only').length;
  const featured = published.find((score) => score.slug === 'ep43-bach-prelude-bwv846') ?? published[0];
  const featuredDuration = featured ? formatScoreDuration(featured.durationSec) : null;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      {/* 柔和暖金背景光晕，让液态玻璃卡片有真实可折射的层次 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-0 h-[560px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 22% 10%, rgba(251, 191, 36, 0.14), transparent 70%), radial-gradient(ellipse 50% 45% at 80% 18%, rgba(167, 139, 250, 0.10), transparent 72%)',
        }}
      />

      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 pb-20 pt-8 sm:pt-12">
          <div className="mx-auto max-w-6xl">
            <header className="border-b border-white/10 pb-8">
              <p className="t-eyebrow mb-3 flex items-center gap-2 text-amber-200">
                <span aria-hidden className="h-px w-6 bg-current opacity-65" />
                YuAn Piano Music · {zh ? '予安的钢琴音乐' : 'Sheet Archive'}
              </p>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <h1 className="t-title-1 text-white">{zh ? '音乐专区' : 'Music & Piano Scores'}</h1>
                  <p className="t-body mt-3 text-pretty text-white/70">
                    {zh
                      ? '视频里弹的钢琴曲谱集中收录在这里。公版曲目开放完整黑白标准排版谱面，免费下载 PDF、MusicXML 与 MIDI；非公版曲目仅展示编排参数与视频入口。'
                      : 'Scores from the piano videos live here. Public-domain pieces include complete black-and-white notation with free PDF, MusicXML and MIDI downloads; protected works list metadata and video links only.'}
                  </p>
                </div>

                <dl className="grid shrink-0 grid-cols-3 gap-3 sm:gap-4">
                  <div className="glass rounded-2xl px-4 py-3 text-center">
                    <dt className="text-[11px] text-white/60">{zh ? '公版可下载' : 'Downloadable'}</dt>
                    <dd className="mt-1 text-2xl font-bold text-amber-200">{published.length}</dd>
                  </div>
                  <div className="glass rounded-2xl px-4 py-3 text-center">
                    <dt className="text-[11px] text-white/60">{zh ? '仅视频曲目' : 'Video only'}</dt>
                    <dd className="mt-1 text-2xl font-bold text-white">{videoOnlyCount}</dd>
                  </div>
                  <div className="glass rounded-2xl px-4 py-3 text-center">
                    <dt className="text-[11px] text-white/60">{zh ? '下载格式' : 'Formats'}</dt>
                    <dd className="mt-1 text-2xl font-bold text-white">3</dd>
                  </div>
                </dl>
              </div>
            </header>

            {featured && (
              <section
                aria-label={zh ? '精选曲谱' : 'Featured score'}
                className="glass-card mt-8 overflow-hidden rounded-[2rem] p-4 sm:p-6"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[240px_minmax(0,1fr)] md:items-center lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
                  <Link href={`/music/${featured.slug}`} className="group block">
                    <MusicScoreCover score={featured} zh={zh} priority />
                  </Link>

                  <div className="min-w-0">
                    <p className="t-eyebrow flex items-center gap-2 text-amber-200">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-200" />
                      {zh ? '本周推荐 · 完整公版曲谱' : 'Featured · Public-domain score'}
                    </p>
                    <h2 className="t-title-2 mt-2 break-words text-white">
                      {zh ? featured.titleZh : featured.title}
                    </h2>
                    <p className="t-footnote mt-1.5 text-white/60">
                      {zh ? `${featured.title} · ${featured.composer}` : featured.composer}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {[
                        categoryLabel(featured.category, zh),
                        `${featured.bars} ${zh ? '小节' : 'bars'}`,
                        `${featured.notes} ${zh ? '音符' : 'notes'}`,
                        zh ? featured.keySignature.zh : featured.keySignature.en,
                        featured.timeSignature,
                        featuredDuration,
                        featured.pages ? `${featured.pages} ${zh ? '页' : 'pp'}` : null,
                      ]
                        .filter(Boolean)
                        .map((chip) => (
                          <span
                            key={chip as string}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75"
                          >
                            {chip}
                          </span>
                        ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/music/${featured.slug}`}
                        className="inline-flex min-h-11 items-center justify-center rounded-full bg-amber-200 px-6 text-sm font-semibold text-neutral-950 transition-colors hover:bg-amber-100"
                      >
                        {zh ? '预览全部谱面' : 'Preview full score'}
                      </Link>
                      <a
                        href={`/music-scores/${featured.slug}-score.pdf`}
                        download
                        className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.08]"
                      >
                        <span aria-hidden="true">↓</span>
                        {zh ? '直接下载 PDF' : 'Download PDF'}
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            )}

            <MusicCatalog scores={musicScores} zh={zh} />

            <section
              aria-label={zh ? '文件格式说明' : 'Format guide'}
              className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {[
                {
                  ext: 'PDF',
                  title: zh ? '标准印刷排版' : 'Print-ready PDF',
                  desc: zh ? 'A4 黑白高清五线谱，适合打印装订或在 iPad 上直接视奏。' : 'Crisp A4 black-and-white notation ready for printing or tablets.',
                },
                {
                  ext: 'MusicXML',
                  title: zh ? '可编辑乐谱源文件' : 'Editable MusicXML',
                  desc: zh ? '可导入 MuseScore、Dorico、Sibelius 自行改调或调整指法。' : 'Open in MuseScore, Dorico or Sibelius to transpose or edit fingerings.',
                },
                {
                  ext: 'MIDI',
                  title: zh ? '跟练与 DAW 工程' : 'MIDI sequence',
                  desc: zh ? '配合 Synthesia、GarageBand 或钢琴卷帘慢速分段练习。' : 'Load into Synthesia or any DAW for slow, section-by-section practice.',
                },
              ].map((item) => (
                <div key={item.ext} className="glass-card rounded-2xl p-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
                    {item.ext}
                  </p>
                  <h2 className="t-title-4 mt-2 text-white">{item.title}</h2>
                  <p className="t-footnote mt-1.5 text-white/65">{item.desc}</p>
                </div>
              ))}
            </section>

            <footer className="t-footnote mt-10 space-y-1.5 border-t border-white/10 pt-6 text-white/60">
              <p>
                {zh
                  ? '版权说明：本站仅公开公版曲目的完整谱面、PDF、MusicXML 与 MIDI 下载；非公版曲目仅展示编排参数与视频入口。'
                  : 'Copyright: complete score downloads are provided only for public-domain works. Protected pieces list metadata and video links only.'}
              </p>
              <p>Piano samples: Salamander Grand Piano V3 by Alexander Holm, licensed under CC BY 3.0.</p>
            </footer>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
