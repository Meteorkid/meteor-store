import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MusicScoreCover from '@/components/music/MusicScoreCover';
import PerformanceLaunchButton from '@/components/music/PerformanceLaunchButton';
import ScorePageViewer from '@/components/music/ScorePageViewer';
import {
  allScoresBundleUrl,
  categoryLabel,
  findMusicScore,
  formatScoreDuration,
  getPublishedMusicScores,
  scoreDownloads,
} from '@/data/music-scores';
import { getMusicScoresBaseUrl, musicScoreAssetUrl } from '@/lib/music-score-assets';
import { buildOpenGraphMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return getPublishedMusicScores().map((s) => ({ slug: s.slug }));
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
    ? `${score.title} 完整钢琴谱：${score.bars} 小节，${score.keySignature.zh}，支持沉浸式演奏模式读谱与免费下载。`
    : `Complete piano score for ${score.title}: ${score.bars} bars, with immersive performance mode and free download.`;
  const cover = musicScoreAssetUrl(`${score.slug}-page1.png`, getMusicScoresBaseUrl());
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
      imageWidth: 1240,
      imageHeight: 1754,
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
  if (!score) notFound();
  const zh = locale === 'zh';
  const assetBase = getMusicScoresBaseUrl();
  const downloads = scoreDownloads(score, assetBase);
  const published = getPublishedMusicScores();
  const currentIndex = published.findIndex((item) => item.slug === score.slug);
  const prevScore = currentIndex > 0 ? published[currentIndex - 1] : null;
  const nextScore = currentIndex >= 0 && currentIndex < published.length - 1 ? published[currentIndex + 1] : null;
  const related = published
    .filter((item) => item.slug !== score.slug)
    .sort((a, b) => Number(b.category === score.category) - Number(a.category === score.category))
    .slice(0, 3);
  const duration = formatScoreDuration(score.durationSec);
  const displayTitle = zh ? score.titleZh : score.title;
  const displaySubtitle = zh
    ? score.title === score.titleZh
      ? score.composer
      : `${score.title} · ${score.composer}`
    : score.composer;

  // 顶部信息区聚焦音乐本身，不展示总页数、可下载格式列表或缺失占位
  const metaItems = [
    { label: zh ? '风格' : 'Style', value: categoryLabel(score.category, zh) },
    ...(score.keySignature.zh !== '—'
      ? [{ label: zh ? '调性' : 'Key', value: zh ? score.keySignature.zh : score.keySignature.en }]
      : []),
    ...(score.timeSignature !== '—' ? [{ label: zh ? '拍号' : 'Time', value: score.timeSignature }] : []),
    ...(duration ? [{ label: zh ? '时长' : 'Duration', value: duration }] : []),
    ...(score.bars > 0 ? [{ label: zh ? '小节' : 'Bars', value: String(score.bars) }] : []),
    { label: zh ? '难度' : 'Difficulty', value: zh ? score.difficulty.zh : score.difficulty.en },
  ];

  return (
    <div className="music-page-scope relative min-h-screen overflow-x-clip bg-black text-white">
      <div
        aria-hidden="true"
        className="music-ambient-glow pointer-events-none fixed inset-x-0 top-0 -z-0 h-[520px]"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 20% 10%, rgba(251, 191, 36, 0.13), transparent 72%)',
        }}
      />

      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 pb-20 pt-6 sm:pt-10">
          <div className="mx-auto max-w-6xl">
            <nav aria-label={zh ? '面包屑' : 'Breadcrumb'} className="t-footnote flex flex-wrap items-center gap-2 text-white/60">
              <Link href="/music" className="transition-colors hover:text-white">
                ← {zh ? '音乐专区' : 'Music'}
              </Link>
              <span aria-hidden="true" className="text-white/25">/</span>
              <span>{categoryLabel(score.category, zh)}</span>
              <span aria-hidden="true" className="text-white/25">/</span>
              <span className="font-mono text-white/80">{score.episode.toUpperCase()}</span>
            </nav>

            {/* 顶部曲目信息区：聚焦封面、曲目与演奏模式 */}
            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center">
              <div className="min-w-0">
                <div className="glass-card mx-auto max-w-sm rounded-[1.75rem] p-3 lg:max-w-none">
                  <MusicScoreCover score={score} zh={zh} priority assetBase={assetBase} />
                </div>
              </div>

              <section className="glass-card min-w-0 rounded-[1.75rem] p-6 sm:p-8 lg:p-10">
                <p className="t-eyebrow mb-3 flex items-center gap-2 text-amber-200">
                  <span aria-hidden="true" className="h-px w-6 bg-current opacity-65" />
                  {score.episode.toUpperCase()} · {categoryLabel(score.category, zh)}
                </p>
                <h1 className="t-title-1 break-words text-white">{displayTitle}</h1>
                <p className="t-body mt-2 break-words text-white/65">{displaySubtitle}</p>

                <dl className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {metaItems.map((item) => (
                    <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3">
                      <dt className="text-[11px] text-white/55">{item.label}</dt>
                      <dd className="mt-0.5 break-words text-sm font-medium text-white/90">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <PerformanceLaunchButton
                    slug={score.slug}
                    title={displayTitle}
                    subtitle={displaySubtitle}
                    totalPages={score.pages}
                    zh={zh}
                    assetBase={assetBase}
                    label={zh ? '进入演奏模式' : 'Performance mode'}
                  />
                  <a
                    href="#score-download"
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/18 bg-white/[0.04] px-5 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.08]"
                  >
                    <span aria-hidden="true">↓</span>
                    {zh ? '获取曲谱文件' : 'Get score files'}
                  </a>
                  {score.videoUrl && (
                    <a
                      href={score.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 px-3 text-sm text-white/75 transition-colors hover:text-amber-100"
                    >
                      <span aria-hidden="true">▶</span>
                      {zh ? '看演奏视频' : 'Watch video'}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </section>
            </div>

            {/* 完整谱面预览（点击任意页即可进入演奏模式） */}
            <ScorePageViewer
              slug={score.slug}
              title={displayTitle}
              subtitle={displaySubtitle}
              totalPages={score.pages}
              zh={zh}
              assetBase={assetBase}
            />

            {/* 独立下载区：远离顶部主信息区，按需获取源文件 */}
            <section
              id="score-download"
              aria-label={zh ? '下载曲谱' : 'Download score'}
              className="glass-card mt-12 scroll-mt-24 rounded-[1.75rem] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h2 className="t-title-3 text-white">{zh ? '下载曲谱' : 'Download score'}</h2>
                  <p className="t-footnote mt-1 text-white/60">
                    {zh ? '免费下载 · 无需登录' : 'Free download · no sign-in'}
                  </p>
                </div>
                <a
                  href={allScoresBundleUrl(assetBase)}
                  download
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/18 bg-white/[0.04] px-4 text-xs font-medium text-white/85 transition-colors hover:border-amber-200/45 hover:text-amber-100"
                >
                  <span aria-hidden="true">↓</span>
                  {zh ? `全部打包下载 (${published.length} 首)` : `Download all (${published.length})`}
                </a>
              </div>
              <div className={`mt-5 grid grid-cols-1 gap-3 ${downloads.length === 1 ? 'sm:max-w-xs' : 'sm:grid-cols-3'}`}>
                {downloads.map((d, index) => (
                  <a
                    key={d.kind}
                    href={d.href}
                    download
                    className={
                      index === 0
                        ? 'flex flex-col items-center justify-center rounded-2xl bg-amber-200 px-4 py-3.5 text-center text-neutral-950 transition-colors hover:bg-amber-100'
                        : 'glass flex flex-col items-center justify-center rounded-2xl border border-white/15 px-4 py-3.5 text-center text-white transition-colors hover:border-white/35'
                    }
                  >
                    <span className="text-sm font-semibold">
                      ↓ {zh ? '下载' : 'Download'} {d.kind}
                    </span>
                    <span className={`mt-0.5 text-[11px] ${index === 0 ? 'text-neutral-900/75' : 'text-white/60'}`}>
                      {zh ? d.hint.zh : d.hint.en}
                    </span>
                  </a>
                ))}
              </div>
            </section>

            {(prevScore || nextScore) && (
              <nav
                aria-label={zh ? '上下首曲谱' : 'Previous and next scores'}
                className="mt-10 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2"
              >
                {prevScore ? (
                  <Link
                    href={`/music/${prevScore.slug}`}
                    className="glass-card flex items-center justify-between gap-3 rounded-2xl px-5 py-4 transition-colors hover:border-amber-200/35"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-white/55">← {zh ? '上一首' : 'Previous'}</p>
                      <p className="mt-0.5 truncate text-sm font-medium text-white">
                        {zh ? prevScore.titleZh : prevScore.title}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-white/45">{prevScore.episode.toUpperCase()}</span>
                  </Link>
                ) : (
                  <div />
                )}
                {nextScore && (
                  <Link
                    href={`/music/${nextScore.slug}`}
                    className="glass-card flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-right transition-colors hover:border-amber-200/35"
                  >
                    <span className="font-mono text-xs text-white/45">{nextScore.episode.toUpperCase()}</span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-white/55">{zh ? '下一首' : 'Next'} →</p>
                      <p className="mt-0.5 truncate text-sm font-medium text-white">
                        {zh ? nextScore.titleZh : nextScore.title}
                      </p>
                    </div>
                  </Link>
                )}
              </nav>
            )}

            {related.length > 0 && (
              <section className="mt-12" aria-label={zh ? '更多曲谱' : 'More scores'}>
                <div className="mb-4 flex items-baseline justify-between gap-2">
                  <h2 className="t-title-3 text-white">{zh ? '继续浏览曲谱' : 'More scores to explore'}</h2>
                  <Link href="/music" className="t-footnote text-amber-200 hover:text-amber-100">
                    {zh ? '查看全部 →' : 'View all →'}
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/music/${item.slug}`}
                      className="glass-card group flex items-center gap-4 rounded-2xl p-3 transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <div className="w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element -- 静态曲谱缩略图 */}
                        <img
                          src={musicScoreAssetUrl(`${item.slug}-page1.png`, assetBase)}
                          alt={zh ? item.titleZh : item.title}
                          width={1240}
                          height={1754}
                          loading="lazy"
                          className="aspect-[210/297] w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase text-amber-200/85">{item.episode}</p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-white">
                          {zh ? item.titleZh : item.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-white/60">{item.composer}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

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
