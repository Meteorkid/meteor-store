import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { debateTranscripts } from '../src/data/debate-transcripts/index';
import { classicDebates } from '../src/data/debate-classics/index';

type Paragraph = { zh: string; en: string };

function transcriptParagraphs(entry: (typeof debateTranscripts)[number]): Paragraph[] {
  if (entry.stages?.length) {
    return entry.stages.flatMap(stage =>
      stage.turns.map(turn => ({ zh: turn.zh, en: turn.en })),
    );
  }
  return entry.segments.map(segment => ({ zh: segment.zh, en: segment.en }));
}

function classicParagraphs(entry: (typeof classicDebates)[number]): Paragraph[] {
  return entry.stages.flatMap(stage =>
    stage.turns.map(turn => ({ zh: turn.zh, en: turn.en })),
  );
}

const target = path.join(process.cwd(), '.cache', 'debate-alignment-source.json');
mkdirSync(path.dirname(target), { recursive: true });
writeFileSync(target, JSON.stringify({
  transcripts: debateTranscripts.map(entry => ({ slug: entry.slug, paragraphs: transcriptParagraphs(entry) })),
  classics: classicDebates.map(entry => ({ slug: entry.slug, paragraphs: classicParagraphs(entry) })),
}));
console.log(`已导出 ${debateTranscripts.length} 篇辩论、${classicDebates.length} 场经典到 ${target}`);
