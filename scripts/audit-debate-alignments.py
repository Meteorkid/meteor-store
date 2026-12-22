#!/usr/bin/env python3
"""辩论双语文稿逐词对齐的质量审计与编辑工具。

参考开源词对齐工具（SimAlign / fast_align / eflomal / awesome-align / OmniAlign）的
常用约束，把「一对多、跨句漂移、顺序倒挂」变成可量化的检查项，并提供一个
只读的候选建议器，供人工逐条「保留或删除」时参考。

用法：
    python3 scripts/audit-debate-alignments.py summary [--json out.json] [--top 40]
    python3 scripts/audit-debate-alignments.py dump <slug> <段号>
    python3 scripts/audit-debate-alignments.py suggest <slug> <段号>
    python3 scripts/audit-debate-alignments.py apply <slug> <段号> <links.json>
"""
from __future__ import annotations

import argparse
import collections
import json
import math
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src' / 'data' / 'debate-alignments'
DICT = ROOT / 'src' / 'data' / 'dictionary' / 'ecdict-20k.json'


def load_group(slug: str) -> tuple[Path, dict]:
    for group in ('transcripts', 'classics'):
        path = DATA / group / f'{slug}.json'
        if path.exists():
            return path, json.loads(path.read_text(encoding='utf-8'))
    raise SystemExit(f'找不到文稿：{slug}')


def iter_pairs(p: dict):
    for zi, targets in enumerate(p['zl']):
        for ei in targets:
            yield zi, ei


def normalized_positions(values: list[int]) -> dict[int, float]:
    """把实词下标映射到 [0,1] 的相对位置，和标点/空格数量无关。"""
    n = len(values)
    if n <= 1:
        return {v: 0.0 for v in values}
    return {v: k / (n - 1) for k, v in enumerate(values)}


def paragraph_metrics(p: dict) -> dict:
    zh_content = [i for i, c in enumerate(p['zc']) if c]
    en_content = [i for i, c in enumerate(p['ec']) if c]
    pairs = list(iter_pairs(p))
    zpos = normalized_positions(zh_content)
    epos = normalized_positions(en_content)

    linked_zh = {z for z, _ in pairs}
    targets = collections.Counter(e for _, e in pairs)
    dup_targets = sum(1 for c in targets.values() if c > 1)
    max_fertility = max(targets.values(), default=0)

    far = 0
    inversions = 0
    ordered = sorted(pairs)
    for k, (z, e) in enumerate(ordered):
        if abs(zpos.get(z, 0.0) - epos.get(e, 0.0)) > 0.45:
            far += 1
        for z2, e2 in ordered[k + 1:]:
            if z2 > z and e2 < e:
                inversions += 1
    total = len(pairs)
    inversions_total = len(ordered) * (len(ordered) - 1) // 2

    return {
        'zc': len(zh_content),
        'ec': len(en_content),
        'links': total,
        'covered_zh': len(linked_zh),
        'coverage': (len(linked_zh) / len(zh_content)) if zh_content else 0.0,
        'dup_targets': dup_targets,
        'max_fertility': max_fertility,
        'far_links': far,
        'far_share': (far / total) if total else 0.0,
        'inversions': inversions,
        'inversion_share': (inversions / inversions_total) if inversions_total else 0.0,
    }


SEVERITY_WEIGHTS = {'dup': 3.0, 'far': 2.0, 'inversion': 1.0}


def severity(m: dict) -> float:
    """旧式自动对齐的典型症状：共用目标多、远距多、倒挂多。人工稿三项都为 0。"""
    if m['links'] == 0:
        return 0.0
    return (
        SEVERITY_WEIGHTS['dup'] * min(m['max_fertility'] - 1, 6) / 6
        + SEVERITY_WEIGHTS['far'] * m['far_share']
        + SEVERITY_WEIGHTS['inversion'] * m['inversion_share']
    )


def cmd_summary(args: argparse.Namespace) -> None:
    rows = []
    totals = collections.Counter()
    for group in ('transcripts', 'classics'):
        for path in sorted((DATA / group).glob('*.json')):
            data = json.loads(path.read_text(encoding='utf-8'))
            slug = path.stem
            for pi, p in enumerate(data['p'], 1):
                m = paragraph_metrics(p)
                m.update({'slug': slug, 'group': group, 'para': pi, 'severity': round(severity(m), 3)})
                rows.append(m)
                totals['paragraphs'] += 1
                totals['zc'] += m['zc']
                totals['links'] += m['links']
                totals['dup_targets'] += m['dup_targets']
                totals['far_links'] += m['far_links']
                if m['dup_targets'] or m['far_share'] > 0.3:
                    totals['suspect'] += 1
    files = len({r['slug'] for r in rows})
    print(f"文件 {files} / 段落 {totals['paragraphs']} / 中文实词 {totals['zc']} / 连线 {totals['links']}")
    print(
        f"可疑段落 {totals['suspect']} / 英文目标共用 {totals['dup_targets']} / "
        f"远距连线 {totals['far_links']} ({totals['far_links'] / max(totals['links'], 1) * 100:.1f}%)"
    )
    ranked = sorted(rows, key=lambda r: (-r['severity'], -r['zc']))
    print(f'\n严重度最高的 {args.top} 段：')
    print('severity  slug  P  实词  覆盖  共用目标  远距  倒挂')
    for r in ranked[: args.top]:
        print(
            f"{r['severity']:>7.2f}  {r['slug']}  P{r['para']}  {r['zc']:>4}  "
            f"{r['coverage'] * 100:>4.0f}%  {r['dup_targets']:>2}  {r['far_links']:>3}  "
            f"{r['inversions']:>3}"
        )
    if args.json:
        Path(args.json).write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
        print(f'\n已写出 {args.json}')


def cmd_dump(args: argparse.Namespace) -> None:
    path, data = load_group(args.slug)
    p = data['p'][args.para - 1]
    print(f'【{args.slug} P{args.para}】 段落键：{list(p)}')
    print('中文：')
    for i, w in enumerate(p['z']):
        if p['zc'][i]:
            linked = p['zl'][i]
            mark = f"→{linked}" if linked else '（断）'
            print(f'  {i:>3} {w} {mark}')
    print('英文实词：')
    for i, w in enumerate(p['e']):
        if p['ec'][i]:
            src = p['el'][i]
            mark = f"←{src}" if src else ''
            print(f'  {i:>3} {w} {mark}')
    m = paragraph_metrics(p)
    print('指标：', json.dumps(m, ensure_ascii=False))


def cmd_apply(args: argparse.Namespace) -> None:
    path, data = load_group(args.slug)
    p = data['p'][args.para - 1]
    raw = json.loads(Path(args.links).read_text(encoding='utf-8'))
    pairs = raw.get(str(args.para)) or raw.get('links') or raw
    if isinstance(pairs, dict):
        raise SystemExit('links.json 需为 [[中文字号, 英文号], ...]，或 {"links": [...]}')
    zl = [[] for _ in p['z']]
    el = [[] for _ in p['e']]
    seen_en = set()
    seen_pair = set()
    for zi, ei in pairs:
        if not p['zc'][zi]:
            raise SystemExit(f'中文 {zi}（{p["z"][zi]}）不是实词')
        if not p['ec'][ei]:
            raise SystemExit(f'英文 {ei}（{p["e"][ei]}）不是实词')
        if ei in seen_en:
            raise SystemExit(f'英文目标 {ei}（{p["e"][ei]}）被多个中文源占用')
        if (zi, ei) in seen_pair:
            raise SystemExit(f'重复连线 {zi}-{ei}')
        seen_pair.add((zi, ei))
        seen_en.add(ei)
        zl[zi].append(ei)
        el[ei].append(zi)
    for targets in zl:
        targets.sort()
    for sources in el:
        sources.sort()
    p['zl'] = zl
    p['el'] = el
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    m = paragraph_metrics(p)
    print(f'已写入 {args.slug} P{args.para}：{m["links"]} 条连线，覆盖 {m["covered_zh"]}/{m["zc"]} '
          f'({m["coverage"] * 100:.0f}%)，共用目标 {m["dup_targets"]}')


# ---------- 候选建议（只读） ----------

EN_RE = re.compile(r"[a-z]+(?:'[a-z]+)?")
ZH_SENSE_SPLIT = re.compile(r'[；;，,、/]')


def load_dictionary() -> tuple[dict[str, list[str]], dict[str, str]]:
    entries = json.loads(DICT.read_text(encoding='utf-8'))['entries']
    senses: dict[str, list[str]] = {}
    lemma: dict[str, str] = {}
    for row in entries:
        word = row[0].lower().strip()
        if not word:
            continue
        text = (row[3] or '') + '；' + (row[4] or '')
        parts: list[str] = []
        for chunk in ZH_SENSE_SPLIT.split(text):
            chunk = re.sub(r'[（(].*?[)）]', '', chunk).strip().replace(' ', '')
            if chunk and re.fullmatch(r'[\u4e00-\u9fff]+', chunk) and 1 <= len(chunk) <= 6:
                parts.append(chunk)
        if parts:
            senses.setdefault(word, list(dict.fromkeys(parts))[:16])
        for form in row[7] or []:
            f = str(form).lower().strip()
            if f:
                lemma[f] = word
        if row[8]:
            lemma[str(row[8]).lower().strip()] = word
    zh_index: dict[str, list[str]] = collections.defaultdict(list)
    for word, items in senses.items():
        for s in items:
            if word not in zh_index[s]:
                zh_index[s].append(word)
    return senses, lemma, zh_index


def sentence_spans(tokens: list[str], content: list[int], enders: tuple[str, ...], acronyms: set[str]) -> list[list[int]]:
    """按句末标点切句，返回每句里的实词下标。"""
    spans: list[list[int]] = []
    cur: list[int] = []
    ci = 0
    for idx, tok in enumerate(tokens):
        if ci < len(content) and content[ci] == idx:
            cur.append(idx)
            ci += 1
        stripped = tok.strip().lower()
        if stripped.endswith(enders) and stripped.rstrip('”’"\'') not in acronyms:
            if cur:
                spans.append(cur)
                cur = []
    if cur:
        spans.append(cur)
    return spans


def cmd_suggest(args: argparse.Namespace) -> None:
    path, data = load_group(args.slug)
    p = data['p'][args.para - 1]
    senses, lemma, zh_index = load_dictionary()
    zh_content = [i for i, c in enumerate(p['zc']) if c]
    en_content = [i for i, c in enumerate(p['ec']) if c]

    # 1) 词典证据：中文词 -> 英文词（含词形还原）
    zh_to_en: dict[int, set[int]] = collections.defaultdict(set)
    en_to_zh: dict[int, set[int]] = collections.defaultdict(set)
    for zi in zh_content:
        word = p['z'][zi]
        if word in zh_index:
            wanted = set(zh_index[word])
            for ei in en_content:
                ew = EN_RE.match(p['e'][ei].lower())
                if not ew:
                    continue
                base = lemma.get(ew.group(0), ew.group(0))
                if base in wanted or ew.group(0) in wanted:
                    zh_to_en[zi].add(ei)
                    en_to_zh[ei].add(zi)

    # 2) 句级信息（这里只是把实词分到各句，帮人对照）
    zsent = sentence_spans(p['z'], zh_content, ('。', '？', '！', '；', '?', '!', ';'), set())
    esent = sentence_spans(p['e'], en_content, ('.', '?', '!', ';'), {'mr.', 'mrs.', 'dr.', 'prof.', 'vs.', 'etc.'})
    print(f'句数：中 {len(zsent)} / 英 {len(esent)}')
    print('\n词典候选（每行：中文词 → 候选英文词）：')
    for zi in zh_content:
        cands = sorted(zh_to_en.get(zi, ()))
        if cands:
            print(f'  {zi:>3} {p["z"][zi]} → ' + ' / '.join(f'{ei}:{p["e"][ei]}' for ei in cands))
    print('\n当前已连：')
    for zi, ei in iter_pairs(p):
        print(f'  {zi}:{p["z"][zi]} → {ei}:{p["e"][ei]}')


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest='command', required=True)

    sp = sub.add_parser('summary', help='全库质量统计与可疑段落排名')
    sp.add_argument('--json')
    sp.add_argument('--top', type=int, default=40)
    sp.set_defaults(func=cmd_summary)

    dp = sub.add_parser('dump', help='查看某段的中英文实词与现有连线')
    dp.add_argument('slug')
    dp.add_argument('para', type=int)
    dp.set_defaults(func=cmd_dump)

    sp2 = sub.add_parser('suggest', help='打印该段的词典候选（只读）')
    sp2.add_argument('slug')
    sp2.add_argument('para', type=int)
    sp2.set_defaults(func=cmd_suggest)

    ap = sub.add_parser('apply', help='写入某段的新连线（校验实词/一对多）')
    ap.add_argument('slug')
    ap.add_argument('para', type=int)
    ap.add_argument('links')
    ap.set_defaults(func=cmd_apply)

    args = parser.parse_args()
    args.func(args)


if __name__ == '__main__':
    main()