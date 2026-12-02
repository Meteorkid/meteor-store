import type { DebateQuote } from '@/lib/debate-transcripts/types';
import { debateCopy, type DebateLocale } from './debate-text';

interface Props {
  locale: DebateLocale;
  quotes: DebateQuote[];
}

export default function DebateGoldenLines({ locale, quotes }: Props) {
  if (quotes.length === 0) return null;
  const copy = debateCopy(locale);

  return (
    <section aria-labelledby="debate-golden-lines" className="mt-12 border-t border-white/10 pt-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="t-eyebrow text-violet-300/80">{copy.quotesEyebrow}</p>
          <h2 id="debate-golden-lines" className="mt-1 t-title-2 text-white">{copy.quotesTitle}</h2>
        </div>
        <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 t-footnote text-white/55">
          {copy.quotesCount(quotes.length)}
        </span>
      </div>
      <p className="mt-3 max-w-3xl t-body text-white/60">{copy.quotesIntro}</p>
      <ol className="mt-6 space-y-4">
        {quotes.map((quote, index) => (
          <li key={`${quote.zh}-${index}`} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex gap-4">
              <span className="mt-1 shrink-0 font-mono text-[11px] tracking-[0.2em] text-violet-300/70">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <blockquote className="t-title-3 text-white">
                  “{locale === 'en' ? quote.en : quote.zh}”
                </blockquote>
                <p className="mt-2 t-footnote text-violet-200/90">
                  {locale === 'en' ? quote.zh : quote.en}
                </p>
                <p className="mt-3 t-body text-white/70">
                  {locale === 'en' ? quote.noteEn : quote.noteZh}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
