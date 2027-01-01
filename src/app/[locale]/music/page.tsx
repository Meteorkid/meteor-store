import type { Metadata } from 'next';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MusicScoreCover from '@/components/music/MusicScoreCover';
import MusicCatalog from '@/components/music/MusicCatalog';
import PerformanceLaunchButton from '@/components/music/PerformanceLaunchButton';
import {
  allScoresBundleUrl,
  categoryLabel,
  formatScoreDuration,
  getPublishedMusicScores,
  musicScores,
} from '@/data/music-scores';
import { getMusicScoresBaseUrl } from '@/lib/music-score-assets';
import { buildOpenGraphMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const zh = locale === 'zh';
  const title = zh ? '音乐专区 · 钢琴曲谱' : 'Music · Piano Scores';
  const description = zh
    ? `予安的钢琴音乐：全部 ${musicScores.length} 首（ep01–ep65）钢琴曲谱，支持沉浸式演奏模式在线读谱、免费下载与一键打包。`
    : `YuAn Piano Music: all ${musicScores.length} piano scores (ep01–ep65) with immersive performance mode and one-click bundle download.`;
  return { title, description, ...buildOpenGraphMetadata({ title, description, path: `/${locale}/music`, locale }) };
}

export default async function MusicPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const zh = locale === 'zh';
  const assetBase = getMusicScoresBaseUrl();
  const published = getPublishedMusicScores();
  const featured = published.find((score) => score.slug === 'ep04-merry-christmas-mr-lawrence') ?? published[0];
  const featuredDuration = featured ? formatScoreDuration(featured.durationSec) : null;
  const featuredTitle = featured ? (zh ? featured.titleZh : featured.title) : '';
  const featuredSubtitle = featured
    ? zh
      ? `${featured.title} · ${featured.composer}`
      : featured.composer
    : '';

  return (
    <div className="music-page-scope relative min-h-screen overflow-x-clip bg-black text-white">
      <div
        aria-hidden="true"
        className="music-ambient-glow pointer-events-none fixed inset-x-0 top-0 -z-0 h-[560px]"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 22% 10%, rgba(251, 191, 36, 0.14), transparent 70%), radial-gradient(ellipse 50% 45% at 80% 18%, rgba(167, 139, 250, 0.10), transparent 72%)',
        }}
      />

      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 pb-20 pt-8 sm:pt-12">
          <div className="mx-auto max-w-6xl">
            {/* 顶部编辑风标题区：克制留白，不放格式清单与总页数统计 */}
            <header className="study-music-header border-b border-white/10 pb-8">
              <p className="t-eyebrow mb-3 flex items-center gap-2 text-amber-200">
                <span aria-hidden className="h-px w-6 bg-current opacity-65" />
                YuAn Piano Music · {zh ? '予安的钢琴音乐' : 'Sheet Archive'}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <h1 className="t-title-1 text-white">{zh ? '音乐专区' : 'Music & Piano Scores'}</h1>
                  <p className="t-body mt-3 text-pretty text-white/70">
                    {zh
                      ? '视频里弹的钢琴曲谱集中收录在这里。进入曲目即可开启沉浸式演奏模式读谱，支持键盘、触控翻页与拼音模糊搜索。'
                      : 'Scores from the piano videos live here. Open any piece for immersive performance mode with keyboard and touch page turns.'}
                  </p>
                </div>
                <p className="t-footnote shrink-0 text-white/55">
                  {zh ? `收录 ${published.length} 期 · EP01–EP65` : `${published.length} episodes · EP01–EP65`}
                </p>
              </div>
            </header>

            {featured && (
              <section
                aria-label={zh ? '精选曲谱' : 'Featured score'}
                className="glass-card mt-8 overflow-hidden rounded-[2rem] p-5 sm:p-7"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[230px_minmax(0,1fr)] md:items-center lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
                  <Link href={`/music/${featured.slug}`} className="group mx-auto block w-full max-w-[240px] md:max-w-none">
                    <MusicScoreCover score={featured} zh={zh} priority assetBase={assetBase} />
                  </Link>

                  <div className="min-w-0">
                    <p className="t-eyebrow flex items-center gap-2 text-amber-200">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber-200" />
                      {zh ? '精选曲目' : 'Featured piece'}
                    </p>
                    <h2 className="t-title-2 mt-2.5 break-words text-white">{featuredTitle}</h2>
                    <p className="t-footnote mt-1.5 text-white/60">{featuredSubtitle}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {[
                        categoryLabel(featured.category, zh),
                        zh ? featured.keySignature.zh : featured.keySignature.en,
                        featured.timeSignature,
                        featuredDuration,
                        zh ? featured.difficulty.zh : featured.difficulty.en,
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

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <PerformanceLaunchButton
                        slug={featured.slug}
                        title={featuredTitle}
                        subtitle={featuredSubtitle}
                        totalPages={featured.pages}
                        zh={zh}
                        assetBase={assetBase}
                        label={zh ? '进入演奏模式' : 'Performance mode'}
                      />
                      <Link
                        href={`/music/${featured.slug}`}
                        className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-5 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.08]"
                      >
                        {zh ? '查看曲目详情' : 'View score details'}
                      </Link>
                    </div>
                  </div>
                </div>
              </section>
            )}

            <MusicCatalog scores={musicScores} zh={zh} assetBase={assetBase} />

            {/* 独立打包下载区：不干扰顶部主信息区 */}
            <section
              id="download-all"
              aria-label={zh ? '全部曲谱打包下载' : 'Download all scores bundle'}
              className="glass-card mt-12 flex flex-col gap-5 rounded-[1.75rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <div className="min-w-0">
                <h2 className="t-title-3 text-white">{zh ? '全部打包下载' : 'Download full collection'}</h2>
                <p className="t-footnote mt-1.5 text-white/65">
                  {zh
                    ? `一键获取 EP01–EP65 全部 ${published.length} 期钢琴谱压缩包，方便离线打印或导入平板练琴。`
                    : `Get all ${published.length} piano scores (EP01–EP65) in one archive for offline practice or printing.`}
                </p>
              </div>
              <a
                href={allScoresBundleUrl(assetBase)}
                download
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-amber-200 px-6 text-sm font-semibold text-neutral-950 transition-colors hover:bg-amber-100"
              >
                <span aria-hidden="true">↓</span>
                {zh ? `全部打包下载 (${published.length} 首)` : `Download all (${published.length})`}
              </a>
            </section>

            <section
              aria-label={zh ? '文件格式说明' : 'Format guide'}
              className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {[
                {
                  ext: 'PDF',
                  title: zh ? '标准印刷排版' : 'Print-ready PDF',
                  desc: zh ? 'A4 黑白高清五线谱，适合打印装订或在平板上视奏。' : 'Crisp A4 black-and-white notation ready for printing or tablets.',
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
                  ? '谱面由予安的钢琴音乐整理排版，仅供个人学习与练琴使用。'
                  : 'Scores transcribed and arranged by YuAn Piano Music for personal study and practice.'}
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
