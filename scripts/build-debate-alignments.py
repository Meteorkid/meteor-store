#!/usr/bin/env python3
"""生成辩论双语逐词对齐数据。

用法：
    pnpm exec tsx scripts/export-debate-alignment-source.ts
    python3 scripts/build-debate-alignments.py

英文词典默认读取完整 ECDICT（MIT）：
    curl -L https://raw.githubusercontent.com/skywind3000/ECDICT/master/ecdict.csv -o /tmp/ecdict.csv
也可用 ECDICT_CSV=/path/to/ecdict.csv 指定；缺失时退回仓库内置 20k 词典。

中文分词用 jieba。生成结果是逐词下标，不复制正文——正文仍以页面数据为准，
这里只负责告诉阅读器“哪几个词可以互相对应”。
"""
import csv
import json
import os
import re
import shutil
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

import jieba

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / '.cache' / 'debate-alignment-source.json'
OUT = ROOT / 'src' / 'data' / 'debate-alignments'
ECDICT_CSV = os.environ.get('ECDICT_CSV', '/tmp/ecdict.csv')
BUILTIN_DICT = ROOT / 'src' / 'data' / 'dictionary' / 'ecdict-20k.json'
PHRASES: dict[tuple[str, ...], list[list[str]]] = {}

EN_RE = re.compile(r"[A-Za-z]+(?:['’‐‑-][A-Za-z]+)*")
ZH_RE = re.compile(r'[\u4e00-\u9fff]')
EN_STOP = set(
    'the a an of to and or but in on at for with is are was were be been being '
    'it this that these those i you he she we they me him her us them my your '
    'his its our their as by from not no do does did so if then than there here'
    .split()
)
ZH_STOP = set(
    '的 了 是 在 我 你 他 她 它 我们 你们 他们 这 那 就 也 都 很 和 与 及 或 而 但 '
    '被 把 给 对 从 到 有 会 能 要 不 一个 一种 这个 那个 自己 什么 怎么 为什么 '
    '因为 所以 如果 虽然 已经 还是 就是 只是 不是'
    .split()
)


def normalize(word: str) -> str:
    return (word.strip().replace('’', "'").replace('‐', '-').replace('‑', '-').lower())


def parse_senses(text: str) -> list[str]:
    if not text:
        return []
    senses: list[str] = []
    for line in text.replace('\\n', '\n').split('\n'):
        line = re.sub(r'^\[.*?]\s*', '', line.strip())
        line = re.sub(r'^[a-z]+\.\s*', '', line, flags=re.I)
        for part in re.split(r'[；;，,、/]', line):
            part = re.sub(r'[（(].*?[)）]', '', part).strip()
            if 1 <= len(part) <= 8 and re.fullmatch(r'[\u4e00-\u9fff]+', part) and part not in senses:
                senses.append(part)
    return senses[:12]


def build_dictionary() -> dict[str, list[str]]:
    by_word: dict[str, list[str]] = {}
    forms: dict[str, str] = {}

    if Path(ECDICT_CSV).exists():
        csv.field_size_limit(10_000_000)
        with open(ECDICT_CSV, encoding='utf-8') as handle:
            for row in csv.DictReader(handle):
                raw_word = normalize(row.get('word') or '')
                if not raw_word:
                    continue
                senses = parse_senses(row.get('translation') or '')
                if not senses:
                    continue
                if re.fullmatch(r"[a-z]+(?:['-][a-z]+)*", raw_word):
                    by_word.setdefault(raw_word, senses)
                    for item in (row.get('exchange') or '').split('/'):
                        if ':' not in item:
                            continue
                        form = normalize(item.split(':', 1)[1])
                        if re.fullmatch(r"[a-z]+(?:['-][a-z]+)*", form):
                            forms.setdefault(form, raw_word)
                elif re.fullmatch(r"[a-z]+(?:[ '-][a-z]+){1,2}", raw_word):
                    # 多词条目（way out / criminal law）单独建短语表：
                    # 中文词可以对应连续的两个或三个英文词，而不是硬拆成单词。
                    words = tuple(raw_word.replace('-', ' ').split())
                    if words and words[0] in ('a', 'an', 'the'):
                        words = words[1:]
                    if len(words) >= 2:
                        PHRASES.setdefault(words, []).append(senses[:8])
        print(f'词典：ECDICT {ECDICT_CSV}，{len(by_word)} 个词 / {len(PHRASES)} 个短语')
    else:
        rows = json.loads(BUILTIN_DICT.read_text())['entries']
        for row in rows:
            word = normalize(row[0])
            if not word:
                continue
            senses = parse_senses(row[3]) + parse_senses(row[4])
            if senses:
                by_word.setdefault(word, senses[:12])
            for form in row[7]:
                normalized = normalize(form)
                if normalized:
                    forms.setdefault(normalized, word)
            lemma = normalize(row[8] or '')
            if lemma:
                forms.setdefault(lemma, word)
        print(f'词典：内置 20k，{len(by_word)} 个词（建议设置 ECDICT_CSV 使用完整词典）')

    for form, lemma in forms.items():
        if form not in by_word and lemma in by_word:
            by_word[form] = by_word[lemma]
    return by_word


def tokenize_zh(text: str) -> list[tuple[str, bool]]:
    tokens: list[tuple[str, bool]] = []
    cursor = 0
    for word, start, end in jieba.tokenize(text):
        if start > cursor:
            tokens.append((text[cursor:start], False))
        is_word = bool(ZH_RE.search(word))
        tokens.append((word, is_word))
        cursor = end
    if cursor < len(text):
        tokens.append((text[cursor:], False))
    return tokens


def tokenize_en(text: str) -> list[tuple[str, bool]]:
    tokens: list[tuple[str, bool]] = []
    cursor = 0
    for match in EN_RE.finditer(text):
        start, end = match.start(), match.end()
        if start > cursor:
            tokens.append((text[cursor:start], False))
        word = match.group(0)
        touches_number = (start > 0 and text[start - 1].isdigit()) or (end < len(text) and text[end].isdigit())
        tokens.append((word, not touches_number and len(word) <= 64))
        cursor = end
    if cursor < len(text):
        tokens.append((text[cursor:], False))
    return tokens



LEXICON: dict[str, tuple[str, ...]] = {
    '我': ('i', 'me', 'my', 'mine', 'myself'),
    '你': ('you', 'your', 'yours', 'yourself'),
    '您': ('you', 'your'),
    '他': ('he', 'him', 'his', 'himself'),
    '她': ('she', 'her', 'hers', 'herself'),
    '它': ('it', 'its', 'itself'),
    '我们': ('we', 'us', 'our', 'ours', 'ourselves'),
    '咱们': ('we', 'us', 'our'),
    '你们': ('you', 'your', 'yourselves'),
    '他们': ('they', 'them', 'their', 'theirs', 'themselves'),
    '她们': ('they', 'them', 'their'),
    '它们': ('they', 'them', 'their'),
    '大家': ('everyone', 'everybody', 'all', 'you', 'we'),
    '自己': ('self', 'myself', 'yourself', 'himself', 'herself', 'itself', 'ourselves', 'themselves', 'own'),
    '对方': ('other side', 'opponent', 'opposition', 'they', 'you'),
    '我方': ('we', 'us', 'our', 'our side', 'affirmative'),
    '你方': ('you', 'your', 'your side'),
    '正方': ('affirmative', 'government', 'pro', 'side'),
    '反方': ('negative', 'opposition', 'con', 'side'),
    '主席': ('chair', 'chairperson', 'mr. chair', 'madam chair'),
    '评委': ('judge', 'judges', 'panel'),
    '观众': ('audience',),
    '辩手': ('debater', 'speaker'),
    '一辩': ('first speaker', 'first debater'),
    '二辩': ('second speaker', 'second debater'),
    '三辩': ('third speaker', 'third debater'),
    '四辩': ('fourth speaker', 'fourth debater'),
    '好': ('hello', 'good', 'well', 'fine', 'okay', 'ok'),
    '说': ('say', 'says', 'said', 'tell', 'told', 'speak', 'argue'),
    '可以': ('can', 'could', 'may', 'might'),
    '会': ('will', 'would', 'can', 'shall'),
    '能': ('can', 'could', 'able'),
    '要': ('want', 'need', 'will', 'should', 'must'),
    '是': ('is', 'are', 'was', 'were', 'be', 'been', 'being', 'am'),
    '有': ('have', 'has', 'had', 'there'),
    '不': ('not', 'no', "don't", "doesn't", "didn't", "isn't", "aren't", "won't", "can't"),
    '没有': ('no', 'not', 'without'),
    '和': ('and', 'with'),
    '与': ('and', 'with'),
    '但': ('but', 'however'),
    '但是': ('but', 'however'),
    '因为': ('because', 'since'),
    '所以': ('so', 'therefore', 'thus'),
    '如果': ('if', 'unless'),
    '这': ('this', 'these', 'it'),
    '那': ('that', 'those', 'then'),
    '什么': ('what', 'whatever'),
    '怎么': ('how', 'why'),
    '为什么': ('why', 'how'),
    '把': ('take', 'put', 'make', 'let'),
    '被': ('by', 'be', 'was', 'were'),
    '给': ('give', 'gave', 'given', 'to', 'for'),
    '让': ('let', 'make', 'allow'),
    '对': ('to', 'for', 'towards', 'right', 'correct'),
    '从': ('from', 'since'),
    '到': ('to', 'until', 'arrive'),
    '在': ('in', 'on', 'at', 'during', 'is', 'are'),
    '也': ('also', 'too', 'either'),
    '都': ('all', 'both', 'already'),
    '就': ('then', 'just', 'only'),
    '很': ('very', 'quite', 'much'),
    '更': ('more', 'even'),
    '最': ('most', 'least'),
    '当作': ('treat', 'regard', 'see', 'as'),
    '作为': ('as', 'be'),
    '代表': ('represent', 'mean', 'stand for'),
    '成为': ('become', 'becomes', 'became'),
    '一条': ('a', 'one'),
    '不是': ('not', "isn't", "aren't", "doesn't", "don't"),
    '是因为': ('because', 'since', 'is because'),
    '这种': ('this', 'such', 'these'),
    '许许多多': ('many', 'numerous', 'lots'),
    '嘲讽': ('mocking', 'mockery', 'ridicule', 'sarcasm', 'mock'),
    '态度': ('attitude',),
    '严重': ('serious', 'severe'),
    '社会': ('society', 'social'),
}

def add_lexicon_links(zh, en, zl, el) -> None:
    zh_pos: dict[str, list[int]] = defaultdict(list)
    for index, (token, is_word) in enumerate(zh):
        if is_word:
            zh_pos[token].append(index)
    en_words = [(index, normalize(token)) for index, (token, is_word) in enumerate(en) if is_word]
    for zh_token, forms in LEXICON.items():
        zis = zh_pos.get(zh_token, [])
        if not zis:
            continue
        occurrences_by_form: list[list[tuple[int, ...]]] = []
        for form in forms:
            parts = form.split()
            occurrences: list[tuple[int, ...]] = []
            if len(parts) == 1:
                occurrences = [(index,) for index, word in en_words if word == parts[0]]
            else:
                for start in range(len(en_words) - len(parts) + 1):
                    window = en_words[start:start + len(parts)]
                    if [word for _, word in window] == parts:
                        occurrences.append(tuple(index for index, _ in window))
            occurrences_by_form.append(sorted(occurrences))
        used: set[int] = set()
        for zi in zis:
            expected = zi / max(len(zh) - 1, 1) * max(len(en) - 1, 1)
            chosen: tuple[int, ...] | None = None
            for occurrences in occurrences_by_form:
                available = [occ for occ in occurrences if occ[0] not in used]
                if not available:
                    continue
                chosen = min(available, key=lambda occ: abs(occ[0] - expected))
                break
            if chosen is None:
                continue
            used.add(chosen[0])
            for ei in chosen:
                if ei not in zl[zi]:
                    zl[zi].append(ei)
                if zi not in el[ei]:
                    el[ei].append(zi)

def pair_repeated_occurrences(zh, en, zl, el) -> None:
    """同一段里重复出现的同一个词，按出现顺序一一配对。

    词典匹配会把“知识分子”的两个中文出现同时连到两个英文 intellectuals，
    导致点第一个词时两处都亮。这里把同一中文词与同一英文词的候选按位置
    排序后 zip，只保留第 1 对第 1、第 2 对第 2，宁可少连也不交叉误连。
    """
    groups: dict[tuple[str, str], tuple[set[int], set[int]]] = {}
    for en_index, zh_links in enumerate(el):
        en_key = normalize(en[en_index][0])
        for zh_index in zh_links:
            key = (en_key, zh[zh_index][0])
            ens, zhs = groups.setdefault(key, (set(), set()))
            ens.add(en_index)
            zhs.add(zh_index)

    zl[:] = [[] for _ in zl]
    el[:] = [[] for _ in el]
    for (_, _), (ens, zhs) in groups.items():
        for en_index, zh_index in zip(sorted(ens), sorted(zhs)):
            zl[zh_index].append(en_index)
            el[en_index].append(zh_index)


def add_phrase_links(zh, en, zl, el) -> None:
    """把中文词连到连续的多词英文短语（如 出路 → way out）。

    只处理单字词阶段完全没连上的中文词，且短语里的每个英文词必须也没有
    其它对应，避免“way”同时被连到“方式”和“出路”。多词链接会一起高亮，
    比只亮短语里的一个词更准确。
    """
    words = [(index, normalize(token)) for index, (token, is_word) in enumerate(en) if is_word]
    phrases: list[tuple[list[tuple[int, str]], list[list[str]]]] = []
    for start in range(len(words)):
        for size in (3, 2):
            seq = words[start:start + size]
            if len(seq) < size:
                continue
            key = tuple(word for _, word in seq)
            if key in PHRASES:
                phrases.append((seq, PHRASES[key]))
    if not phrases:
        return

    for zh_index, (token, is_word) in enumerate(zh):
        if not is_word or len(token) < 2 or zl[zh_index]:
            continue
        for seq, sense_groups in phrases:
            if any(el[en_index] for en_index, _ in seq):
                continue
            hit = False
            for senses in sense_groups:
                for sense in senses:
                    if sense == token or (sense.startswith(token) and sense[len(token):] in ('的', '地', '得', '者', '性', '化', '主义', '论', '式', '学')):
                        hit = True
                        break
                if hit:
                    break
            if not hit:
                continue
            for en_index, _ in seq:
                zl[zh_index].append(en_index)
                el[en_index].append(zh_index)
            break


DERIVED_SUFFIXES = ('主义', '的', '地', '得', '者', '性', '化', '论', '式', '学')


def link_score(zh_token: str, en_token: str, dictionary: dict[str, list[str]]) -> float:
    """给一条词级候选打分：精确义项优先，派生词次之，义项越靠后越弱。"""
    best = 0.0
    for rank, sense in enumerate(dictionary.get(normalize(en_token), [])):
        quality = 0.0
        if sense == zh_token:
            quality = 1.0
        else:
            for suffix in DERIVED_SUFFIXES:
                if len(sense) > len(suffix) + 1 and sense.endswith(suffix) and sense[:-len(suffix)] == zh_token:
                    quality = 0.9
                    break
        if quality:
            best = max(best, quality / (1 + 0.12 * rank))
    return best


def sense_rank(chinese: str, english: str, dictionary: dict[str, list[str]]) -> int:
    for index, sense in enumerate(dictionary.get(normalize(english), [])):
        if sense == chinese:
            return index
        for suffix in DERIVED_SUFFIXES:
            if len(sense) > len(suffix) + 1 and sense.endswith(suffix) and sense[:-len(suffix)] == chinese:
                return index
    return 99


def strict_prune(
    zh: list[tuple[str, bool]],
    en: list[tuple[str, bool]],
    zl: list[list[int]],
    el: list[list[int]],
    dictionary: dict[str, list[str]],
) -> None:
    """只保留高置信 1:1 连线：词典前三个义项、双向唯一，短语整体保留。"""
    phrase_links: set[tuple[int, int]] = set()
    for zi, links in enumerate(zl):
        ordered = sorted(links)
        for left, right in zip(ordered, ordered[1:]):
            if right - left <= 2 and all(
                not en[k][0].strip() or en[k][1] for k in range(left + 1, right)
            ):
                phrase_links.update(((zi, left), (zi, right)))

    candidates: dict[int, list[tuple[float, int]]] = {}
    for zi, links in enumerate(zl):
        kept: list[tuple[float, int]] = []
        for ei in links:
            rank = sense_rank(zh[zi][0], en[ei][0], dictionary)
            if rank > 2 and (zi, ei) not in phrase_links:
                continue
            kept.append((link_score(zh[zi][0], en[ei][0], dictionary), ei))
        if kept:
            candidates[zi] = sorted(kept, key=lambda item: (-item[0], item[1]))

    strict_pairs: set[tuple[int, int]] = set()
    for zi, kept in candidates.items():
        ordered = sorted(ei for _, ei in kept)
        phrase = len(ordered) > 1 and ordered[-1] - ordered[0] <= 2 and all(
            not en[k][0].strip() or en[k][1] for k in range(ordered[0], ordered[-1] + 1)
        )
        chosen = [ei for _, ei in kept] if phrase else [kept[0][1]]
        for ei in chosen:
            strict_pairs.add((zi, ei))

    by_en: dict[int, list[tuple[float, int]]] = defaultdict(list)
    for zi, ei in strict_pairs:
        by_en[ei].append((link_score(zh[zi][0], en[ei][0], dictionary), zi))
    for ei, sources in by_en.items():
        if len(sources) <= 1:
            continue
        best_score, best_zh = max(sources, key=lambda item: (item[0], -item[1]))
        for _, zi in sources:
            if zi != best_zh:
                strict_pairs.discard((zi, ei))

    for zi in range(len(zl)):
        zl[zi] = [ei for ei in zl[zi] if (zi, ei) in strict_pairs]
    for ei in range(len(el)):
        el[ei] = [zi for zi in el[ei] if (zi, ei) in strict_pairs]


def prune_weak_links(zh, en, zl, el, dictionary: dict[str, list[str]]) -> None:
    """清掉同一个词被连到过多候选造成的噪声。

    词典多义会导致“成功”同时连到 win/won/answer/made/succeed。中文侧最多保留
    3 个、英文侧最多保留 2 个高分候选；连续的多词短语视为一个整体优先保留，
    避免把 way out 拆成只剩一个词。
    """
    keep_pairs: set[tuple[int, int]] = set()
    for zh_index, links in enumerate(zl):
        if not links:
            continue
        scored = [(link_score(zh[zh_index][0], en[j][0], dictionary), j) for j in links]
        # 连续英文词（中间只隔空白）视为一个短语整体，低分也保留。
        protected: set[int] = set()
        ordered = sorted(links)
        for left, right in zip(ordered, ordered[1:]):
            between = en[left + 1:right]
            if right - left <= 2 and all(not token.strip() or is_word for token, is_word in between):
                protected.update((left, right))
        chosen = {j for score, j in scored if score >= 0.4 or j in protected}
        ranked = sorted(((score, j) for score, j in scored if j in chosen), key=lambda item: (-item[0], item[1]))
        if len(ranked) > 3:
            chosen = {j for _, j in ranked[:3]} | protected
        for en_index in chosen:
            keep_pairs.add((zh_index, en_index))

    by_en: dict[int, list[int]] = defaultdict(list)
    for zh_index, en_index in keep_pairs:
        by_en[en_index].append(zh_index)
    for en_index, zhs in by_en.items():
        scored = sorted(((link_score(zh[i][0], en[en_index][0], dictionary), i) for i in zhs), reverse=True)
        if not scored:
            continue
        best = scored[0][0]
        # 同一个英文词出现一次只能有一个主要义项：分差过大的候选直接丢弃，
        # 分差接近的保留为同义译法。
        chosen = {i for score, i in scored if score >= best - 0.3}
        if len(chosen) > 2:
            chosen = {i for _, i in scored[:2]}
        for zh_index in zhs:
            if zh_index not in chosen:
                keep_pairs.discard((zh_index, en_index))

    for zh_index in range(len(zl)):
        zl[zh_index] = sorted(j for i, j in keep_pairs if i == zh_index)
    for en_index in range(len(el)):
        el[en_index] = sorted(i for i, j in keep_pairs if j == en_index)


FUNCTION_ZH = {
    '我', '你', '您', '他', '她', '它', '我们', '咱们', '你们', '他们', '她们', '它们',
    '大家', '自己', '对方', '这', '那', '什么', '怎么', '为什么', '是', '有', '不',
    '没有', '和', '与', '但', '但是', '因为', '所以', '如果', '把', '被', '给', '让',
    '对', '从', '到', '在', '也', '都', '就', '很', '更', '最', '的', '了', '着',
    '过', '才', '又', '还', '而', '并', '或', '及', '其', '之', '此', '该', '等',
}
FUNCTION_EN = {
    'the', 'a', 'an', 'of', 'to', 'and', 'or', 'but', 'is', 'are', 'was', 'were',
    'be', 'been', 'being', 'am', 'have', 'has', 'had', 'do', 'does', 'did', 'will',
    'would', 'can', 'could', 'may', 'might', 'shall', 'should', 'not', 'no', 'as',
    'that', 'this', 'these', 'those', 'it', 'its', 'he', 'she', 'they', 'we', 'you',
    'i', 'me', 'my', 'your', 'his', 'her', 'their', 'our', 'them', 'us', 'him',
    'in', 'on', 'at', 'by', 'for', 'with', 'from', 'into', 'about', 'than', 'so',
    'if', 'because', 'while', 'when', 'where', 'which', 'who', 'whom', 'whose',
}

def dense_prune(zh, en, zl, el, dictionary: dict[str, list[str]]) -> None:
    """保留代词/虚词的词典对应，清掉多义造成的明显噪声。"""
    for zi, links in enumerate(zl):
        token = zh[zi][0]
        if token in LEXICON:
            # 多词对应（如“对方”→“other side”）要按组成词逐个保留。
            allowed = {part for form in LEXICON[token] for part in form.split()}
            links = [j for j in links if normalize(en[j][0]) in allowed]
        scored: list[tuple[float, int]] = []
        seen: set[str] = set()
        for j in links:
            key = normalize(en[j][0])
            if key in seen:
                continue
            seen.add(key)
            score = link_score(token, en[j][0], dictionary)
            if token in LEXICON and key in {part for form in LEXICON[token] for part in form.split()}:
                score = max(score, 1.0)
            position = 1.0 - abs(zi / max(len(zh) - 1, 1) - j / max(len(en) - 1, 1))
            scored.append((score + 0.15 * position, j))
        scored.sort(key=lambda item: (-item[0], item[1]))
        has_phrase = any(' ' in form for form in LEXICON.get(token, ()))
        limit = 3 if has_phrase else (1 if token in FUNCTION_ZH else 3)
        chosen = [j for _, j in scored[:limit]]
        if len(chosen) >= 2 and max(chosen) - min(chosen) <= 2:
            chosen = sorted(chosen)
        zl[zi] = sorted(set(chosen))

    for ei in range(len(el)):
        el[ei] = []
    for zi, links in enumerate(zl):
        for ei in links:
            el[ei].append(zi)
    for ei in range(len(el)):
        el[ei] = sorted(set(el[ei]))


def align(paragraph: dict, dictionary: dict[str, list[str]]) -> dict:
    zh_text, en_text = paragraph['zh'], paragraph['en']
    zh = tokenize_zh(zh_text)
    en = tokenize_en(en_text)
    zl: list[list[int]] = [[] for _ in zh]
    el: list[list[int]] = [[] for _ in en]

    zh_index: dict[str, list[int]] = defaultdict(list)
    for index, (token, is_word) in enumerate(zh):
        if is_word:
            zh_index[token].append(index)

    for en_index, (token, is_word) in enumerate(en):
        if not is_word:
            continue
        senses = dictionary.get(normalize(token))
        if not senses:
            continue
        for sense in senses:
            # 词典常把形容词/副词写成“严重的”“社会地”，去掉“的/地/得”
            # 后再匹配一次，能补回 serious/social 这类高置信对应。
            candidates = [sense]
            # 词典常把派生词写成“合法的 / 奋斗者 / 虚无主义 / 地方性的”。
            # 只剥这些构词后缀，不剥前缀，避免“什么时候”误连“时候”。
            for suffix in ('主义', '的', '地', '得', '者', '性', '化', '论', '式', '学'):
                if len(sense) > len(suffix) + 1 and sense.endswith(suffix):
                    candidates.append(sense[:-len(suffix)])
            for candidate in candidates:
                for zh_index_value in zh_index.get(candidate, []):
                    if len(el[en_index]) >= 8 or len(zl[zh_index_value]) >= 8:
                        continue
                    if en_index not in zl[zh_index_value]:
                        zl[zh_index_value].append(en_index)
                    if zh_index_value not in el[en_index]:
                        el[en_index].append(zh_index_value)

    pair_repeated_occurrences(zh, en, zl, el)
    add_phrase_links(zh, en, zl, el)
    add_lexicon_links(zh, en, zl, el)
    dense_prune(zh, en, zl, el, dictionary)

    # 可点标记：中英文的实词都可点；没有建立对应的词只保留原文，不假装有对应。
    zc = [1 if is_word else 0 for _, (_, is_word) in enumerate(zh)]
    ec = [1 if is_word else 0 for _, (_, is_word) in enumerate(en)]

    assert ''.join(token for token, _ in zh) == zh_text
    assert ''.join(token for token, _ in en) == en_text
    assert len(zh) == len(zc) == len(zl)
    assert len(en) == len(ec) == len(el)
    assert all(0 <= i < len(en) for links in zl for i in links)
    assert all(0 <= i < len(zh) for links in el for i in links)

    return {'z': [t for t, _ in zh], 'zc': zc, 'e': [t for t, _ in en], 'ec': ec, 'zl': zl, 'el': el}


def write_group(name: str, entries: list[dict], dictionary: dict[str, list[str]]) -> tuple[int, int, int]:
    target = OUT / name
    if target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True, exist_ok=True)

    total_paragraphs = 0
    total_words = 0
    total_linked = 0
    for entry in entries:
        paragraphs = []
        for paragraph in entry['paragraphs']:
            aligned = align(paragraph, dictionary)
            paragraphs.append(aligned)
            total_paragraphs += 1
            total_words += sum(aligned['ec'])
            total_linked += sum(1 for links in aligned['zl'] if links)
        path = target / f"{entry['slug']}.json"
        path.write_text(json.dumps({'v': 1, 'p': paragraphs}, ensure_ascii=False, separators=(',', ':')))
    print(f'{name}: {len(entries)} 篇 / {total_paragraphs} 段 / 英文实词 {total_words} / 有对应 {total_linked} '
          f'({total_linked / max(total_words, 1) * 100:.1f}%)')
    return len(entries), total_paragraphs, total_linked


def main() -> None:
    if not SOURCE.exists():
        subprocess.run(['pnpm', 'exec', 'tsx', 'scripts/export-debate-alignment-source.ts'], cwd=ROOT, check=True)
    source = json.loads(SOURCE.read_text())
    dictionary = build_dictionary()
    OUT.mkdir(parents=True, exist_ok=True)
    write_group('transcripts', source['transcripts'], dictionary)
    write_group('classics', source['classics'], dictionary)


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
