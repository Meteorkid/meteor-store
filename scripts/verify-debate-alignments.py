#!/usr/bin/env python3
"""逐篇校验辩论逐词对齐文件：文本重建、下标对称、覆盖率。"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / '.cache' / 'debate-alignment-source.json'
DATA = ROOT / 'src' / 'data' / 'debate-alignments'

def main():
    source = json.loads(SOURCE.read_text())
    expected = {}
    for group in ('transcripts', 'classics'):
        for article in source[group]:
            expected[(group, article['slug'])] = article
    report = []
    failures = []
    for (group, slug), article in expected.items():
        path = DATA / group / f'{slug}.json'
        if not path.exists():
            failures.append((slug, 'missing file'))
            continue
        data = json.loads(path.read_text())
        paragraphs = data.get('p', [])
        if len(paragraphs) != len(article['paragraphs']):
            failures.append((slug, f'paragraph count {len(paragraphs)} != {len(article["paragraphs"])}'))
            continue
        anchors = pairs = empty = 0
        for pi, (para, src) in enumerate(zip(paragraphs, article['paragraphs'])):
            if ''.join(para['z']) != src['zh']:
                failures.append((slug, f'p{pi} zh rebuild mismatch'))
            if ''.join(para['e']) != src['en']:
                failures.append((slug, f'p{pi} en rebuild mismatch'))
            if len(para['z']) != len(para['zl']) or len(para['e']) != len(para['el']):
                failures.append((slug, f'p{pi} token/link length mismatch'))
            zl = para['zl']; el = para['el']
            for zi, links in enumerate(zl):
                for ei in links:
                    if not (0 <= ei < len(el)):
                        failures.append((slug, f'p{pi} zl out of range'))
                    elif zi not in el[ei]:
                        failures.append((slug, f'p{pi} asymmetric {zi}->{ei}'))
                    else:
                        pairs += 1
            for ei, links in enumerate(el):
                for zi in links:
                    if not (0 <= zi < len(zl)):
                        failures.append((slug, f'p{pi} el out of range'))
                    elif ei not in zl[zi]:
                        failures.append((slug, f'p{pi} asymmetric {ei}->{zi}'))
            anchors += sum(1 for links in zl if links)
            if not any(zl):
                empty += 1
        report.append({
            'group': group, 'slug': slug,
            'paragraphs': len(paragraphs), 'anchors': anchors,
            'pairs': pairs, 'emptyParagraphs': empty,
            'title': article.get('title', ''),
        })
    out = {'articles': len(report), 'failures': failures, 'report': report}
    (ROOT / '.cache' / 'debate-audit' / 'alignment-report.json').write_text(
        json.dumps(out, ensure_ascii=False, indent=1)
    )
    print('articles', len(report), 'failures', len(failures))
    for f in failures[:30]:
        print('FAIL', f)
    no_pairs = [r for r in report if r['pairs'] == 0]
    print('no pairs', len(no_pairs), [r['slug'] for r in no_pairs][:20])
    print('pairs total', sum(r['pairs'] for r in report))
    print('anchors total', sum(r['anchors'] for r in report))

if __name__ == '__main__':
    main()
