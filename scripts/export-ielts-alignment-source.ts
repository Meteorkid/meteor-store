import { writeFileSync } from 'node:fs';
import { curatedIeltsPairs } from '../src/data/ielts';

const pairs = curatedIeltsPairs
  .filter(pair => pair.status === 'published')
  .map(pair => ({
    slug: pair.slug,
    task: pair.task,
    category: pair.category,
    topic: pair.topic,
    segments: pair.content.segments.map(segment => ({
      low: segment.low,
      high: segment.high,
      translationZh: segment.translationZh,
    })),
  }));

writeFileSync('.cache/ielts-alignment-source.json', JSON.stringify({ pairs }, null, 0));
console.log(`pairs ${pairs.length} segments ${pairs.reduce((n, pair) => n + pair.segments.length, 0)}`);
