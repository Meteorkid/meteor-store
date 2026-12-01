import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { listTem8Papers } from '@/lib/tem8/catalog';
import { tem8PaperStats } from '@/lib/tem8/stats';
import { tem8Text } from '@/components/tem8/tem8-text';

export const dynamic = 'force-dynamic';

/**
 * 专八整卷栏目。
 *
 * 与雅思写作、雅思听力同级：公开可收录，不要求登录。
 * 一套卷子是一张卡片，点进去就是整卷答题页。
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const copy = tem8Text[locale === 'en' ? 'en' : 'zh'];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    robots: { index: true, follow: true },
  };
}

export default async function Tem8LibraryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const typedLocale = locale === 'en' ? 'en' : 'zh';
  const copy = tem8Text[typedLocale];
  const papers = listTem8Papers();

  return (
    <div className="mx-auto max-w-6xl">
      <header className="border-b border-white/10 pb-5">
        <p className="t-eyebrow text-violet-300">{copy.eyebrow}</p>
        <h1 className="mt-2 t-title-2 text-white">{copy.title}</h1>
        {typedLocale === 'zh' && <p lang="en" className="mt-1.5 text-lg font-medium text-white/55">{copy.englishTitle}</p>}
        <p className="mt-2 max-w-3xl t-body text-white/65">{copy.description}</p>
        <p className="mt-2 max-w-3xl t-footnote text-white/40">{copy.disclaimer}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">{copy.libraryCount(papers.length)}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">{copy.minutes(150)}</span>
          <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">{copy.questions(59)}</span>
          <span className="rounded-full border border-violet-300/25 bg-violet-400/10 px-3 py-1 text-xs text-violet-100">{copy.objectiveBadge}</span>
        </div>
      </header>

      <section className="mt-8" aria-label={copy.title}>
        {papers.map(paper => {
          const stats = tem8PaperStats(paper);
          return (
            <article key={paper.slug} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
              <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_19rem]">
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-violet-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-100">{copy.original}</span>
                    <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/55">{copy.paperMeta(paper.year, paper.code)}</span>
                  </div>

                  <h2 className="mt-3 t-title-2 text-white">{paper.title[typedLocale]}</h2>
                  {typedLocale === 'zh' && <p lang="en" className="mt-1 text-sm font-medium text-white/45">{paper.title.en}</p>}
                  <p className="mt-1 text-xs text-white/40">{paper.subtitle[typedLocale]}</p>
                  <p className="mt-3 max-w-3xl t-body text-white/65">{paper.description[typedLocale]}</p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {[
                      { label: copy.structure[0].content, value: '25' },
                      { label: copy.structure[1].content, value: '22' },
                      { label: copy.structure[2].content, value: '10' },
                      { label: copy.structure[3].content, value: '1' },
                      { label: copy.structure[4].content, value: '1' },
                    ].map(item => (
                      <li key={item.label} className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] text-white/60">
                        {item.label} · {item.value}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/40">
                    <span>{copy.minutes(paper.durationMinutes)}</span>
                    <span>{copy.questions(stats.questions)}</span>
                    <span>{copy.words(stats.totalWords)}</span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/study/tem8/${paper.slug}`}
                      className="inline-flex min-h-11 items-center rounded-xl border border-violet-300/50 bg-violet-400/20 px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-400/30"
                    >
                      {copy.start} →
                    </Link>
                    <span className="text-[11px] text-white/35">{copy.savedLocally}</span>
                  </div>
                </div>

                <aside className="border-t border-white/10 bg-black/20 p-5 lg:border-l lg:border-t-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-white/40">{copy.structureTitle}</p>
                  <dl className="mt-3 space-y-2.5">
                    {copy.structure.map(row => (
                      <div key={row.part} className="flex items-baseline justify-between gap-3">
                        <dt className="text-xs text-white/60">
                          <span className="mr-1.5 font-semibold text-violet-200/80">{row.part}</span>
                          {row.content}
                        </dt>
                        <dd className="shrink-0 text-xs tabular-nums text-white/45">{row.score} {typedLocale === 'zh' ? '分' : 'marks'} · {row.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-5 text-white/35">{copy.structureNote}</p>
                </aside>
              </div>
            </article>
          );
        })}
      </section>

      <section className="mt-10" aria-labelledby="tem8-structure">
        <h2 id="tem8-structure" className="t-title-3 text-white">{copy.structureTitle}</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <thead className="bg-white/[0.05] text-[11px] uppercase tracking-wide text-white/45">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">{copy.structureHead.part}</th>
                <th scope="col" className="px-4 py-3 font-medium">{copy.structureHead.content}</th>
                <th scope="col" className="px-4 py-3 font-medium">{copy.structureHead.format}</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">{copy.structureHead.questions}</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">{copy.structureHead.score}</th>
                <th scope="col" className="px-4 py-3 text-right font-medium">{copy.structureHead.time}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-white/70">
              {copy.structure.map(row => (
                <tr key={row.part}>
                  <td className="px-4 py-3 font-semibold text-violet-200/80">{row.part}</td>
                  <td className="px-4 py-3 text-white/85">{row.content}</td>
                  <td className="px-4 py-3 text-white/55">{row.format}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{row.questions}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{row.score}</td>
                  <td className="px-4 py-3 text-right text-white/45">{row.time}</td>
                </tr>
              ))}
              <tr className="bg-white/[0.03]">
                <td className="px-4 py-3" />
                <td className="px-4 py-3 font-semibold text-white">{copy.total}</td>
                <td className="px-4 py-3" />
                <td className="px-4 py-3 text-right font-semibold tabular-nums text-white">59</td>
                <td className="px-4 py-3 text-right font-semibold tabular-nums text-white">100</td>
                <td className="px-4 py-3 text-right text-white/45">{copy.minutes(150)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-[11px] text-white/35">{copy.structureNote}</p>
      </section>

      <section className="mt-10" aria-labelledby="tem8-how">
        <h2 id="tem8-how" className="t-title-3 text-white">{copy.howTitle}</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {copy.howPoints.map((point, index) => (
            <li key={index} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-xs font-semibold text-violet-100">{index + 1}</span>
              <span className="text-[13px] leading-6 text-white/65">{point}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[11px] leading-5 text-white/35">{copy.nextStep}</p>
      </section>
    </div>
  );
}
