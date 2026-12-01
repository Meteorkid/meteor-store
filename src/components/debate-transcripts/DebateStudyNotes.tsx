import type { DebateKeyPhrase, DebateNote } from '@/lib/debate-transcripts/types';
import { debateCopy, type DebateLocale } from './debate-text';

/**
 * 文稿后的学习区：重点表达、译注、可以带走的写法。
 *
 * 顺序刻意是「表达 → 译注 → 写法」：先看可迁移的词，再看为什么这样译，
 * 最后才收束到结构层面的经验。
 */

interface Props {
  locale: DebateLocale;
  keyPhrases: DebateKeyPhrase[];
  notes: DebateNote[];
  takeaways: string[];
}

export default function DebateStudyNotes({ locale, keyPhrases, notes, takeaways }: Props) {
  const copy = debateCopy(locale);

  return (
    <div className="space-y-12">
      <section aria-labelledby="debate-key-phrases" className="border-t border-white/10 pt-8">
        <h2 id="debate-key-phrases" className="t-title-2 text-white">{copy.keyPhrasesTitle}</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {keyPhrases.map(item => (
            <li key={item.zh} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="t-title-4 text-white">{locale === 'en' ? item.en : item.zh}</p>
              <p className="mt-1 t-footnote text-violet-200">{locale === 'en' ? item.zh : item.en}</p>
              <p className="mt-2 t-footnote text-white/65">{locale === 'en' ? item.noteEn : item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="debate-notes" className="border-t border-white/10 pt-8">
        <h2 id="debate-notes" className="t-title-2 text-white">{copy.notesTitle}</h2>
        <dl className="mt-5 space-y-5">
          {notes.map(note => (
            <div key={note.term.zh} className="border-l border-violet-400/30 pl-4">
              <dt className="t-title-4 text-white">{locale === 'en' ? note.term.en : note.term.zh}</dt>
              <dd className="mt-1.5 t-body text-white/70">{locale === 'en' ? note.bodyEn : note.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="debate-takeaways" className="border-t border-white/10 pt-8">
        <h2 id="debate-takeaways" className="t-title-2 text-white">{copy.takeawaysTitle}</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {takeaways.map(item => (
            <li key={item} className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 t-body text-white/85">{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
