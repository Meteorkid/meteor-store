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
ZH_INDEX: dict[str, list[str]] = defaultdict(list)
CEDICT_TXT = os.environ.get('CEDICT_TXT', '/tmp/cedict.txt')
CEDICT: dict[str, list[str]] = defaultdict(list)
EN_LEMMA: dict[str, str] = {}
EN_SYNONYMS: dict[str, list[str]] = defaultdict(list)
EN_SENSES: dict[str, set[str]] = defaultdict(set)
WORD_FREQ: dict[str, int] = {}
WORD_COMMON: set[str] = set()
ZH_CANDIDATES: dict[str, list[str]] = {}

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
                    try:
                        freq = int(row.get('frq') or 0) or int(row.get('bnc') or 0)
                    except ValueError:
                        freq = 0
                    WORD_FREQ[raw_word] = freq
                    if freq and freq <= 20000:
                        WORD_COMMON.add(raw_word)
                    elif (row.get('collins') or '').strip() or (row.get('oxford') or '').strip() or (row.get('tag') or '').strip():
                        WORD_COMMON.add(raw_word)
                    # 反向索引：中文义项 -> 英文词。仅靠英文查中文会漏掉
                    # “可贵/一瞬间/共同/吵架/低头/删掉”这类中文词。
                    for sense in senses:
                        variants = [sense]
                        for suffix in ('主义', '的', '地', '得', '者', '性', '化', '论', '式', '学'):
                            if len(sense) > len(suffix) + 1 and sense.endswith(suffix):
                                variants.append(sense[:-len(suffix)])
                        if raw_word not in WORD_COMMON:
                            continue
                        for candidate in variants:
                            if raw_word not in ZH_INDEX[candidate]:
                                ZH_INDEX[candidate].append(raw_word)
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

    EN_LEMMA.clear()
    EN_LEMMA.update(forms)
    load_cedict()
    for form, lemma in forms.items():
        if lemma not in by_word:
            continue
        if form not in by_word:
            by_word[form] = by_word[lemma]
        else:
            # 保留词形自己的义项，同时补上原形的义项。比如 remembering
            # 本身只写“回忆/记住”，但 remember 还有“铭记”；不合并就会漏连。
            merged = list(dict.fromkeys(by_word[form] + by_word[lemma]))
            by_word[form] = merged[:16]
    return by_word


def load_cedict() -> None:
    """读取 CC-CEDICT，补充中文 -> 英文的常用释义。

    ECDICT 只有英文查中文；CC-CEDICT 有中文查英文，能补“可贵/一瞬间/
    共同/吵架/低头/放下/删掉/事情/东西/问题/方式”这类高频词。
    """
    global CEDICT
    path = Path(CEDICT_TXT)
    if not path.exists():
        return
    CEDICT = defaultdict(list)
    pattern = re.compile(r'^(\S+)\s+(\S+)\s+\[(.*?)\]\s+/(.*)/')
    for line in path.read_text(encoding='utf-8', errors='ignore').splitlines():
        if not line or line.startswith('#'):
            continue
        match = pattern.match(line)
        if not match:
            continue
        _, simplified, _, definitions = match.groups()
        for definition in definitions.split('/'):
            cleaned = re.sub(r'CL:.*$', '', definition).strip()
            if cleaned:
                CEDICT[simplified].append(cleaned)
    print(f'CEDICT：{path}，{len(CEDICT)} 个简体词条')


def english_phrases(definition: str) -> list[str]:
    """把 CEDICT 的英文释义拆成可匹配的词/短语。"""
    text = definition.lower().replace(';', '/').replace(',', '/')
    phrases: list[str] = []
    for part in text.split('/'):
        part = re.sub(r'\(.*?\)', '', part)
        part = re.sub(r'\b(to|a|an|the|of|in|with|etc|cl)\b', ' ', part)
        part = re.sub(r"[^a-z' -]", ' ', part)
        part = re.sub(r'\s+', ' ', part).strip()
        if not part:
            continue
        words = part.split()
        if 1 <= len(words) <= 4:
            phrases.append(' '.join(words))
    return phrases


def build_candidates(dictionary: dict[str, list[str]]) -> None:
    """中文词 -> 候选英文词（CEDICT 直译 + ECDICT 反查 + 英文同义词）。"""
    global ZH_CANDIDATES
    sense_to_words: dict[str, set[str]] = defaultdict(set)
    for word, senses in dictionary.items():
        for sense in senses:
            sense_to_words[sense].add(word)
    synonyms: dict[str, list[str]] = {}
    for word, senses in dictionary.items():
        related: set[str] = set()
        for sense in senses:
            related.update(sense_to_words.get(sense, ()))
        related.discard(word)
        related = {item for item in related if item in WORD_COMMON}
        synonyms[word] = sorted(related, key=lambda item: (WORD_FREQ.get(item, 999999), len(item), item))[:8]
    EN_SYNONYMS.clear()
    EN_SYNONYMS.update(synonyms)
    EN_SENSES.clear()
    for zh_word, en_words in dictionary.items():
        for en_word in en_words:
            for part in en_word.split():
                EN_SENSES[part].add(zh_word)

    candidates: dict[str, list[str]] = {}
    # 先放 ECDICT 反查到的精确义项，再补 CEDICT。反查命中的词
    # 不应该再被 CEDICT 的宽泛释义稀释（“岗位”曾因此连到 make/making）。
    for token, words in ZH_INDEX.items():
        candidates.setdefault(token, []).extend(words)
    for token, senses in CEDICT.items():
        if token in candidates:
            continue
        values: list[str] = []
        for definition in senses:
            values.extend(english_phrases(definition))
        candidates.setdefault(token, []).extend(values)

    cleaned: dict[str, list[str]] = {}
    for token, values in candidates.items():
        expanded: list[str] = []
        for value in values:
            value = value.strip().lower()
            if not value:
                continue
            if value not in expanded:
                expanded.append(value)
            for synonym in synonyms.get(value, ()):
                if synonym not in expanded:
                    expanded.append(synonym)
        cleaned[token] = expanded[:40]
    ZH_CANDIDATES = cleaned
    print(f'中文候选词：{len(ZH_CANDIDATES)} 个词条')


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



ZH_SYNONYMS: dict[str, tuple[str, ...]] = {
    '可贵': ('宝贵', '珍贵', '贵重'),
    '一瞬间': ('瞬间', '片刻', '刹那'),
    '共同': ('共享', '共同', '联合'),
    '构成': ('组成', '构造', '形成'),
    '吵架': ('争吵', '打架'),
    '低头': ('道歉', '鞠躬', '屈服'),
    '放下': ('放下', '放弃', '松开'),
    '删掉': ('删除', '删去', '擦掉'),
    '哪边': ('哪里', '哪一边', '方面'),
    '爱过': ('爱', '热爱'),
    '主张': ('断言', '宣称', '认为'),
    '主席': ('主席', '会长'),
    '喜欢': ('喜欢', '喜爱', '爱好'),
    '走': ('走', '走路', '步行'),
    '一起': ('一起', '共同', '一同'),
    '把': ('把', '将'),
}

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
    # 中文口语/辩论高频词：ECDICT 只有英文查中文，反向查不到这些常用译法。
    '可贵': ('precious', 'valuable', 'commendable'),
    '一瞬间': ('momentary', 'moment', 'instant'),
    '共同': ('shared', 'common', 'joint', 'together'),
    '构成': ('made', 'constitute', 'consist', 'compose', 'form'),
    '吵架': ('fight', 'quarrel', 'argue'),
    '低头': ('apologise', 'apologises', 'apologized', 'apologized', 'bow', 'bows', 'yield'),
    '放下': ('letting go', 'let go', 'put down', 'drop'),
    '删掉': ('deleting', 'delete', 'erase', 'remove'),
    '哪边': ('which side', 'where', 'side'),
    '主张': ('affirm', 'assert', 'argue', 'claim'),
    '主席': ('chair', 'chairman', 'chairperson'),
    '爱过': ('loved', 'love'),
    '喜欢': ('like', 'likes', 'love', 'enjoy'),
    '走': ('walk', 'walks', 'go'),
    '一起': ('together', 'shared'),
    '把': ('take', 'put', 'make'),
    '后': ('after', 'later', 'then'),
    '先': ('first', 'before', 'earlier'),
    '就是': ('is', 'just', 'exactly'),
    '这些': ('these', 'them', 'those'),
    '爱': ('love', 'loved', 'likes'),
    '的': ('of', "'s"),
    '这个': ('this', 'that', 'the'),
    '时候': ('time', 'when', 'moment'),
    '人': ('people', 'person', 'human', 'man', 'woman'),
    '一个': ('a', 'an', 'one'),
    '说': ('say', 'says', 'said', 'talk', 'talked', 'tell', 'told', 'speak', 'spoke', 'mention'),
    '上': ('on', 'in', 'above', 'up'),
    '要': ('want', 'need', 'will', 'should', 'must', 'take'),
    '会': ('will', 'would', 'can', 'could', 'be able'),
    '觉得': ('think', 'feel', 'believe'),
    '而': ('and', 'but', 'yet'),
    '去': ('go', 'went', 'gone', 'leave'),
    '跟': ('with', 'and', 'follow'),
    '可': ('but', 'can', 'could', 'yet'),
    '可是': ('but', 'yet', 'however'),
    '当': ('when', 'as', 'while'),
    '才': ('only', 'just', 'then'),
    '叫': ('call', 'called', 'name'),
    '就是': ('is', 'are', 'was', 'were', 'just', 'exactly'),
    '它': ('it', 'its'),
    '好像': ('seem', 'seems', 'like', 'as if'),
    '越来越': ('more and more', 'increasingly', 'more'),
    '比如说': ('for example', 'for instance', 'say'),
    '至少': ('at least', 'least'),
    '看一看': ('take a look', 'look', 'see'),
    '想想看': ('think about', 'think', 'imagine'),
    '毫无疑问': ('no doubt', 'without doubt', 'undoubtedly'),
    '再次': ('again', 'once again'),
    '天天': ('every day', 'daily', 'day'),
    '去年': ('last year', 'last'),
    '长大': ('grow up', 'grew up', 'grown up'),
    '放弃': ('give up', 'gave up', 'giving up', 'abandon'),
    '底线': ('bottom line', 'bottom', 'baseline'),
    '故人': ('old friend', 'friend'),
    '好坏': ('good and bad', 'good', 'bad'),
    '亲子': ('parent-child', 'parent', 'child'),
    '忠勇': ('loyal and brave', 'loyal', 'brave'),
    '真爱': ('true love', 'true', 'love'),
    '印度洋': ('Indian Ocean', 'ocean'),
    '中产阶级': ('middle class', 'class'),
    '恶性循环': ('vicious cycle', 'vicious circle', 'cycle'),
    '总理': ('prime minister', 'premier', 'minister'),
    '圆明园': ('Old Summer Palace', 'Summer Palace', 'yuanmingyuan'),
    '引力波': ('gravitational waves', 'gravity waves', 'waves'),
}

LEXICON.update({
    '美': ('beauty', 'beautiful', 'aesthetic'),
    '人': ('people', 'person', 'human', 'humans', 'man', 'men'),
    '人类': ('human', 'humans', 'humanity', 'mankind', 'people'),
    '艺术': ('art', 'arts', 'artistic'),
    '生命': ('life', 'lives'),
    '觉得': ('think', 'thinks', 'thought', 'feel', 'feels', 'felt', 'find', 'finds', 'found'),
    '认为': ('think', 'thinks', 'thought', 'believe', 'believes', 'hold', 'holds', 'argue', 'argues', 'say', 'says'),
    '时候': ('time', 'times', 'when'),
    '事情': ('thing', 'things', 'matter', 'matters'),
    '问题': ('question', 'questions', 'problem', 'problems', 'issue', 'issues'),
    '东西': ('thing', 'things', 'stuff'),
    '办法': ('way', 'ways', 'method', 'methods', 'solution'),
    '话': ('word', 'words', 'saying', 'statement'),
    '讲': ('say', 'says', 'said', 'talk', 'talks', 'speak', 'speaks', 'tell', 'tells'),
    '叫': ('call', 'calls', 'called', 'name', 'named'),
    '叫做': ('call', 'called', 'known as', 'name'),
    '做': ('do', 'does', 'did', 'make', 'makes', 'made'),
    '用': ('use', 'uses', 'used', 'using', 'with'),
    '想': ('want', 'wants', 'wanted', 'think', 'thinks', 'thought', 'imagine'),
    '要': ('want', 'wants', 'wanted', 'need', 'needs', 'will', 'should', 'must'),
    '需要': ('need', 'needs', 'needed', 'necessary'),
    '应该': ('should', 'ought', 'must'),
    '可能': ('may', 'might', 'can', 'could', 'possible', 'possibly', 'perhaps', 'maybe'),
    '其实': ('actually', 'really', 'in fact'),
    '当然': ('of course', 'certainly', 'sure'),
    '也许': ('maybe', 'perhaps', 'might'),
    '确实': ('indeed', 'really', 'true'),
    '甚至': ('even',),
    '尤其': ('especially', 'particularly'),
    '比如': ('for example', 'for instance', 'such as', 'like'),
    '包括': ('include', 'includes', 'including', 'included'),
    '成为': ('become', 'becomes', 'became', 'be'),
    '通过': ('through', 'by', 'via'),
    '关于': ('about', 'on', 'regarding'),
    '为了': ('for', 'in order to', 'to'),
    '任何': ('any', 'anything', 'whatever'),
    '一切': ('everything', 'all'),
    '这种': ('this', 'this kind of', 'such'),
    '这些': ('these', 'those'),
    '现在': ('now', 'today', 'currently'),
    '今天': ('today', 'now'),
    '未来': ('future',),
    '地方': ('place', 'places', 'where'),
    '方式': ('way', 'ways', 'means', 'method'),
    '方法': ('method', 'methods', 'way', 'approach'),
    '部分': ('part', 'parts', 'portion'),
    '很多': ('many', 'much', 'a lot of', 'lots of'),
    '一些': ('some', 'a few'),
    '一点': ('a little', 'bit', 'a bit'),
    '非常': ('very', 'extremely', 'highly'),
    '真正': ('true', 'real', 'genuine'),
    '简单': ('simple', 'simply', 'easy'),
    '复杂': ('complex', 'complicated'),
    '困难': ('difficult', 'difficulty', 'hard'),
    '容易': ('easy', 'easily', 'simple'),
    '不同': ('different', 'difference', 'differ'),
    '相同': ('same', 'similar'),
    '一样': ('same', 'alike', 'equal'),
    '重要': ('important', 'importance', 'matter'),
    '开始': ('begin', 'begins', 'began', 'start', 'starts', 'started', 'beginning'),
    '结束': ('end', 'ends', 'ended', 'ending', 'finish'),
    '继续': ('continue', 'continues', 'continued', 'keep', 'go on'),
    '改变': ('change', 'changes', 'changed'),
    '发展': ('develop', 'develops', 'developed', 'development', 'grow'),
    '影响': ('influence', 'influences', 'affect', 'affects', 'impact'),
    '关系': ('relationship', 'relationships', 'relation', 'relations'),
    '选择': ('choice', 'choices', 'choose', 'chooses', 'chose', 'chosen'),
    '世界': ('world', 'worlds'),
    '社会': ('society', 'social'),
    '意义': ('meaning', 'significance', 'meaningful'),
    '自我': ('self', 'ego'),
    '爱': ('love', 'loves', 'loved', 'loving'),
    '自由': ('freedom', 'free', 'liberty'),
    '知识': ('knowledge',),
    '技术': ('technology', 'tech', 'technique'),
    '科学': ('science', 'scientific'),
    '教育': ('education', 'educational'),
    '文化': ('culture', 'cultural'),
    '历史': ('history', 'historical'),
    '语言': ('language', 'linguistic'),
    '思想': ('thought', 'thinking', 'idea', 'ideas'),
    '真理': ('truth', 'true'),
    '道德': ('morality', 'moral', 'ethics', 'ethical'),
    '幸福': ('happiness', 'happy'),
    '痛苦': ('pain', 'painful', 'suffering'),
    '死亡': ('death', 'dead', 'die', 'dying'),
    '灵魂': ('soul', 'spirit'),
    '存在': ('existence', 'exist', 'exists', 'existing'),
    '客观': ('objective', 'objectively'),
    '主观': ('subjective', 'subjectively'),
    '价值': ('value', 'values', 'valuable'),
    '成功': ('success', 'successful', 'succeed'),
    '失败': ('failure', 'fail', 'failed'),
    '朋友': ('friend', 'friends'),
    '家人': ('family', 'families'),
    '父母': ('parents', 'parent'),
    '孩子': ('child', 'children', 'kid', 'kids'),
    '学校': ('school', 'schools'),
    '工作': ('work', 'job', 'jobs', 'working'),
    '钱': ('money', 'cash'),
    '靠近': ('closeness', 'close', 'near', 'approach'),
    '保持距离': ('distance', 'keep distance', 'maintain distance'),
    '重新': ('new', 'again', 'renew', 'renegotiate'),
    '谈': ('talk', 'negotiate', 'discuss', 'terms'),
    '条件': ('terms', 'condition', 'conditions'),
    '九寨沟': ('Jiuzhaigou',),
    '蒙娜丽莎': ('Mona Lisa',),
    '卢浮宫': ('Louvre',),
    '帕特农': ('Parthenon',),
    '贝多芬': ('Beethoven', "Beethoven's"),
    '欢乐颂': ('Ode to Joy',),
    '西施': ('Xi Shi',),
    '东京': ('Tokyo',),
    '开罗': ('Cairo',),
    '里约': ('Rio',),
    '向日葵': ('sunflowers', 'sunflower'),
    '神庙': ('temple', 'temples'),
    '雕塑': ('sculpture', 'sculptures'),
    '湖水': ('waters', 'lake', 'water'),
    '鸡皮疙瘩': ('goosebumps',),
    '黄金分割': ('golden ratio',),
    '感染力': ('infectiousness', 'appeal'),
    '形象性': ('form', 'image', 'figurativeness'),
    '功利性': ('utility', 'utilitarian'),
    '丰乳': ('full breasts', 'breasts'),
    '肥臀': ('broad hips', 'hips'),
    '原始人': ('primitive humans', 'primitive people', 'primitive'),
    '现代人': ('modern humans', 'modern people', 'modern'),
    '基因': ('genes', 'gene'),
    '进化': ('evolution', 'evolve'),
    '生存': ('survival', 'survive'),
    '审美': ('aesthetic', 'aesthetics'),
    '偏好': ('preference', 'preferences'),
    '公共': ('public', 'publicly'),
    '承认': ('acknowledge', 'acknowledged', 'recognize', 'recognized'),
    '感知': ('perceive', 'perceived', 'perception'),
    '发明': ('invent', 'invented', 'invention'),
    '引力': ('gravity',),
    '结构': ('structure', 'structures'),
    '测量': ('measure', 'measured', 'measurable'),
    '巧合': ('coincidence',),
    '幻觉': ('hallucination',),
    '集体': ('collective', 'collectively'),
    '跨文化': ('cross-cultural',),
    '跨时代': ('cross-era',),
    '共同': ('shared', 'common', 'joint'),
    '纯属': ('purely', 'pure'),
    '空穴来风': ('from nowhere', 'groundless', 'no basis'),
    '依附于': ('attaches to', 'attach to', 'depends on'),
    '感染性': ('infectiousness',),
    '客观存在': ('objective existence', 'exists objectively', 'exist objectively', 'objectively exists'),
    '美有': ('beauty has', 'beauty is', 'beautiful', 'beauty'),
    '美是': ('beauty is', 'beauty exists', 'beauty'),
    '美能': ('beauty can', 'true beauty can', 'beauty'),
})

LEXICON.update({
    '一个': ('a', 'an', 'one'),
    '一种': ('a', 'a kind of', 'a sort of', 'one kind of', 'one'),
    '一种东西': ('a kind of thing', 'something'),
    '就是': ('is', 'are', 'was', 'were', 'just', 'that is', 'namely'),
    '是不是': ('is', 'are', 'is it', "isn't it", 'whether'),
    '这是': ('this is', 'that is', 'here is', 'this was'),
    '那是': ('that is', 'that was'),
    '今天': ('today', 'now'),
    '时候': ('time', 'times', 'when', 'moment'),
    '去': ('go', 'goes', 'went', 'gone', 'going', 'leave', 'left'),
    '会': ('will', 'would', 'can', 'could', 'be able to', 'able'),
    '要': ('want', 'wants', 'wanted', 'need', 'needs', 'will', 'should', 'must'),
    '说': ('say', 'says', 'said', 'tell', 'tells', 'told', 'speak', 'speaks', 'spoke', 'talk', 'talks'),
    '好': ('good', 'well', 'fine', 'okay', 'ok', 'better', 'best'),
    '上': ('on', 'upon', 'above', 'up', 'in'),
    '来': ('come', 'comes', 'came', 'coming', 'arrive'),
    '道': ('way', 'say', 'says', 'said', 'reason'),
    '中': ('in', 'among', 'middle', 'within'),
    '像': ('like', 'as', 'seem', 'seems', 'look like'),
    '打': ('hit', 'hits', 'beat', 'play', 'plays', 'fight', 'make'),
    '方': ('side', 'party', 'direction'),
    '辩友': ('opponent', 'opponents', 'debater', 'debaters'),
    '两个': ('two', 'both', 'two of'),
    '一下': ('a bit', 'once', 'briefly', 'a little'),
    '这件': ('this', 'this matter', 'this thing'),
    '有没有': ('is there', 'are there', 'do you have', 'whether', 'have'),
    '出来': ('out', 'come out', 'comes out', 'came out', 'emerge'),
    '还有': ('and also', 'also', 'there is', 'there are', 'besides'),
    '一点': ('a bit', 'a little', 'bit', 'somewhat'),
    '真正': ('true', 'real', 'genuine', 'truly'),
    '承认': ('acknowledge', 'acknowledged', 'admit', 'admitted', 'recognize', 'recognized'),
    '我要': ('I want', 'I will', "I'd like", 'I need'),
    '非常': ('very', 'extremely', 'highly'),
    '话': ('word', 'words', 'saying', 'statement', 'remarks'),
    '人': ('people', 'person', 'persons', 'human', 'humans', 'man', 'men', 'woman', 'women'),
})

LEXICON.update({
    '我会': ('I will', 'I would', 'I', 'would', 'will'),
    '选': ('choose', 'chooses', 'chose', 'chosen', 'pick', 'picks', 'select'),
    '谈恋爱': ('dating', 'date', 'romance', 'relationship'),
    '经验': ('experience', 'experiences'),
    '多': ('more', 'many', 'much', 'a lot'),
})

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
            parts = [normalize(part) for part in form.split()]
            occurrences: list[tuple[int, ...]] = []
            if len(parts) == 1:
                occurrences = [
                    (index,) for index, word in en_words
                    if word == parts[0] or EN_LEMMA.get(word) == parts[0]
                ]
            else:
                for start in range(len(en_words) - len(parts) + 1):
                    window = en_words[start:start + len(parts)]
                    if all(
                        word == part or EN_LEMMA.get(word) == part
                        for (_, word), part in zip(window, parts)
                    ):
                        occurrences.append(tuple(index for index, _ in window))
            occurrences_by_form.append(sorted(occurrences))
        used: set[int] = set()
        for zi in zis:
            expected = zi / max(len(zh) - 1, 1) * max(len(en) - 1, 1)
            chosen: tuple[int, ...] | None = None
            for occurrences in occurrences_by_form:
                available = [occ for occ in occurrences if occ[0] not in used]
                if not available:
                    # 中文重复出现（“的”“这些”“爱”）往往比英文同一形式多；
                    # 找不到未用过的英文词时，回退到最近一次，避免整段后半段全空。
                    available = occurrences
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
    '所', '以', '于', '跟', '地', '得', '吧', '呢', '吗', '啊', '呀', '嘛', '哦', '嗯',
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

PRONOUN_ZH = {
    '我', '你', '您', '他', '她', '它', '我们', '咱们', '你们', '他们', '她们', '它们',
    '大家', '自己', '对方', '我方', '你方',
}


def prune_shared_english(zh, en, zl, el, dictionary: dict[str, list[str]]) -> None:
    """一个英文词只保留一个实词来源，避免“怕”同时高亮 fears 和 perhaps。"""
    for ei, sources in enumerate(el):
        content_sources = [
            zi for zi in sources
            if zh[zi][1] and zh[zi][0] not in FUNCTION_ZH and zh[zi][0] not in PRONOUN_ZH
        ]
        if len(content_sources) <= 1:
            continue
        def score(zi: int) -> float:
            token = zh[zi][0]
            base = link_score(token, en[ei][0], dictionary)
            position = 1.0 - abs(zi / max(len(zh) - 1, 1) - ei / max(len(en) - 1, 1))
            return base + 0.15 * position
        keep = max(content_sources, key=score)
        for zi in content_sources:
            if zi != keep and ei in zl[zi]:
                zl[zi].remove(ei)


def dense_prune(zh, en, zl, el, dictionary: dict[str, list[str]]) -> None:
    """保留代词/虚词的词典对应，清掉多义造成的明显噪声。"""
    for zi, links in enumerate(zl):
        token = zh[zi][0]
        if token in LEXICON:
            # 多词对应（如“对方”→“other side”）要按组成词逐个保留。
            allowed = {normalize(part) for form in LEXICON[token] for part in form.split()}
            links = [
                j for j in links
                if normalize(en[j][0]) in allowed or EN_LEMMA.get(normalize(en[j][0])) in allowed
            ]
        scored: list[tuple[float, int]] = []
        seen: set[str] = set()
        for j in links:
            key = normalize(en[j][0])
            if key in seen:
                continue
            seen.add(key)
            score = link_score(token, en[j][0], dictionary)
            if token in LEXICON and (
                key in {normalize(part) for form in LEXICON[token] for part in form.split()}
                or EN_LEMMA.get(key) in {normalize(part) for form in LEXICON[token] for part in form.split()}
            ):
                score = max(score, 1.0)
            position = 1.0 - abs(zi / max(len(zh) - 1, 1) - j / max(len(en) - 1, 1))
            scored.append((score + 0.15 * position, j))
        scored.sort(key=lambda item: (-item[0], item[1]))
        has_phrase = any(' ' in form for form in LEXICON.get(token, ()))
        limit = 3 if has_phrase else (1 if token in PRONOUN_ZH else 3)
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


def pair_repeated_positions(zh, en, zl, el) -> None:
    """同一个中文词/英文词重复出现时，按位置就近一一配对。

    不能简单按出现顺序 zip：中文两个“让”、英文只有一个 making 时，
    第一个“让”会被错连到后半句的 making。这里按归一化位置距离贪心配对，
    多出来的出现就留空，宁可不连也不串行。
    """
    groups: dict[tuple[str, str], tuple[set[int], set[int]]] = {}
    for ei, zh_links in enumerate(el):
        en_key = normalize(en[ei][0])
        for zi in zh_links:
            key = (en_key, zh[zi][0])
            zhs, ens = groups.setdefault(key, (set(), set()))
            zhs.add(zi); ens.add(ei)
    for (_, _), (zhs, ens) in groups.items():
        if len(zhs) <= 1 and len(ens) <= 1:
            continue
        candidates = sorted(
            ((abs(zi / max(len(zh) - 1, 1) - ei / max(len(en) - 1, 1)), zi, ei)
             for zi in zhs for ei in ens),
            key=lambda item: (item[0], item[1], item[2]),
        )
        chosen: list[tuple[int, int]] = []
        used_z: set[int] = set(); used_e: set[int] = set()
        for _, zi, ei in candidates:
            if zi in used_z or ei in used_e:
                continue
            used_z.add(zi); used_e.add(ei); chosen.append((zi, ei))
        for zi in zhs:
            zl[zi] = [j for j in zl[zi] if j not in ens]
        for ei in ens:
            el[ei] = [i for i in el[ei] if i not in zhs]
        for zi, ei in chosen:
            zl[zi].append(ei); el[ei].append(zi)
    for zi in range(len(zl)):
        zl[zi] = sorted(set(zl[zi]))
    for ei in range(len(el)):
        el[ei] = sorted(set(el[ei]))


def align_sentence(paragraph: dict, dictionary: dict[str, list[str]]) -> dict:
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

    # 中文 -> 英文的反向匹配。只补当前还没有任何对应的中文词，
    # 避免覆盖前面高置信的英文义项匹配。候选来自 CC-CEDICT 直译、
    # ECDICT 反查和英文同义词；短语按连续英文词匹配。
    en_by_word: dict[str, list[int]] = defaultdict(list)
    en_by_lemma: dict[str, list[int]] = defaultdict(list)
    for index, (token, is_word) in enumerate(en):
        if is_word:
            key = normalize(token)
            en_by_word[key].append(index)
            lemma = EN_LEMMA.get(key)
            if lemma:
                en_by_lemma[lemma].append(index)
    en_words = [(index, normalize(token)) for index, (token, is_word) in enumerate(en) if is_word]

    def match_candidate(candidate: str) -> list[int]:
        parts = candidate.split()
        if not parts:
            return []
        if len(parts) == 1:
            return sorted(set(en_by_word.get(parts[0], []) + en_by_lemma.get(parts[0], [])))
        found: list[int] = []
        for start in range(len(en_words) - len(parts) + 1):
            window = en_words[start:start + len(parts)]
            ok = True
            for (_, word), part in zip(window, parts):
                if word == part or EN_LEMMA.get(word) == part:
                    continue
                ok = False
                break
            if ok:
                found.extend(index for index, _ in window)
        return found

    for zi, (token, is_word) in enumerate(zh):
        if not is_word or zl[zi]:
            continue
        # LEXICON 是人工确认过的映射：命不中就不要再用反向词典兜底，
        # 否则“越来越”会被连到 and、“好像”会被连到 if。纯语法词同理。
        if token in LEXICON or token in FUNCTION_ZH:
            continue
        candidates = list(ZH_CANDIDATES.get(token, ()))
        for synonym in ZH_SYNONYMS.get(token, ()):
            for value in ZH_CANDIDATES.get(synonym, ()) or (synonym,):
                if value not in candidates:
                    candidates.append(value)
        for candidate in candidates:
            for ei in match_candidate(candidate):
                if len(zl[zi]) >= 8:
                    break
                if ei not in zl[zi]:
                    zl[zi].append(ei)
                    el[ei].append(zi)

    add_phrase_links(zh, en, zl, el)
    add_lexicon_links(zh, en, zl, el)
    dense_prune(zh, en, zl, el, dictionary)
    for ei in range(len(el)):
        el[ei] = []
    for zi, links in enumerate(zl):
        for ei in links:
            el[ei].append(zi)
    for ei in range(len(el)):
        el[ei] = sorted(set(el[ei]))

    pair_repeated_positions(zh, en, zl, el)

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


ABBREVIATIONS = {'mr.', 'mrs.', 'ms.', 'dr.', 'prof.', 'st.', 'vs.', 'etc.', 'e.g.', 'i.e.', 'u.s.', 'u.k.'}


def is_sentence_end(token: str) -> bool:
    """判断句末标点，别把 4.5、U.S.、Mr. 当成句号切开。"""
    stripped = token.strip()
    if not stripped:
        return False
    if any(mark in stripped for mark in '。！？'):
        return True
    if '!' in stripped or '?' in stripped:
        return True
    if '.' not in stripped:
        return False
    if re.search(r'\d\.\d', stripped):
        return False
    if stripped.lower() in ABBREVIATIONS:
        return False
    return stripped.endswith('.')


def sentence_spans(tokens: list[tuple[str, bool]]) -> list[tuple[int, int]]:
    spans: list[tuple[int, int]] = []
    start = 0
    for index, (token, _) in enumerate(tokens):
        if is_sentence_end(token):
            spans.append((start, index + 1))
            start = index + 1
    if start < len(tokens):
        spans.append((start, len(tokens)))
    return spans or [(0, len(tokens))]


def group_sentences(zs: list[tuple[int, int]], es: list[tuple[int, int]]) -> list[tuple[int, int, int, int]]:
    """把中英文句子按顺序配对。

    允许 1→2、1→3、2→1、3→1，避免整段全局对齐造成跨句串行；
    句数相等时直接一一对应。
    """
    if len(zs) == len(es):
        return [(i, i, 1, 1) for i in range(len(zs))]
    nz, ne = len(zs), len(es)
    inf = float('inf')
    dp = [[inf] * (ne + 1) for _ in range(nz + 1)]
    back: dict[tuple[int, int], tuple[int, int]] = {}
    dp[0][0] = 0.0
    for i in range(nz + 1):
        for j in range(ne + 1):
            if dp[i][j] == inf:
                continue
            for di, dj in ((1, 1), (1, 2), (1, 3), (2, 1), (3, 1)):
                ni, nj = i + di, j + dj
                if ni > nz or nj > ne:
                    continue
                zl = sum(b - a for a, b in zs[i:ni])
                el = sum(b - a for a, b in es[j:nj])
                cost = abs(zl - el) / max(zl, el, 1) + (0.08 if di + dj > 2 else 0)
                if dp[i][j] + cost < dp[ni][nj] - 1e-12:
                    dp[ni][nj] = dp[i][j] + cost
                    back[(ni, nj)] = (i, j)
    if dp[nz][ne] == inf:
        # 兜底：按顺序一一对应，至少不会把不相邻的句子连起来。
        return [(i, i, 1, 1) for i in range(min(nz, ne))]
    groups: list[tuple[int, int, int, int]] = []
    i, j = nz, ne
    while (i, j) != (0, 0):
        pi, pj = back[(i, j)]
        groups.append((pi, pj, i - pi, j - pj))
        i, j = pi, pj
    return list(reversed(groups))


def sentence_similarity(zh_tokens: list[tuple[str, bool]], en_tokens: list[tuple[str, bool]]) -> float:
    en_words = {normalize(token) for token, is_word in en_tokens if is_word}
    en_lemmas = {EN_LEMMA.get(word, word) for word in en_words}
    zh_words = [token for token, is_word in zh_tokens if is_word]
    if not zh_words or not en_words:
        return 0.0
    hits = 0
    for token in zh_words:
        candidates = ZH_CANDIDATES.get(token, ())
        matched = False
        for candidate in candidates:
            parts = candidate.split()
            if len(parts) == 1:
                if parts[0] in en_words or parts[0] in en_lemmas:
                    matched = True
                    break
            elif all(part in en_words or part in en_lemmas for part in parts):
                matched = True
                break
        if not matched and token in en_words:
            matched = True
        hits += matched
    return hits / max(len(zh_words), len(en_words), 1)


def pair_sentences(
    zh: list[tuple[str, bool]],
    en: list[tuple[str, bool]],
    zs: list[tuple[int, int]],
    es: list[tuple[int, int]],
) -> list[tuple[int, int]]:
    """严格一一配对句子，宁可少连，也不跨句串行。"""
    nz, ne = len(zs), len(es)
    inf = float('-inf')
    dp = [[inf] * (ne + 1) for _ in range(nz + 1)]
    back: dict[tuple[int, int], tuple[int, int, str]] = {}
    dp[0][0] = 0.0
    for i in range(nz + 1):
        for j in range(ne + 1):
            if dp[i][j] == inf:
                continue
            if i < nz and dp[i][j] - 0.02 > dp[i + 1][j]:
                dp[i + 1][j] = dp[i][j] - 0.02
                back[(i + 1, j)] = (i, j, 'z')
            if j < ne and dp[i][j] - 0.02 > dp[i][j + 1]:
                dp[i][j + 1] = dp[i][j] - 0.02
                back[(i, j + 1)] = (i, j, 'e')
            if i < nz and j < ne:
                score = sentence_similarity(zh[zs[i][0]:zs[i][1]], en[es[j][0]:es[j][1]])
                if dp[i][j] + score - 0.03 > dp[i + 1][j + 1]:
                    dp[i + 1][j + 1] = dp[i][j] + score - 0.03
                    back[(i + 1, j + 1)] = (i, j, 'p')
    pairs: list[tuple[int, int]] = []
    i, j = nz, ne
    while (i, j) != (0, 0):
        pi, pj, action = back[(i, j)]
        if action == 'p':
            pairs.append((pi, pj))
        i, j = pi, pj
    return list(reversed(pairs))


def eflomal_compatible(zh_token: str, en_token: str, dictionary: dict[str, list[str]]) -> bool:
    """eflomal 只补词典/人工词表确认过语义的词，避免“岗位→making”这类统计噪声。"""
    en_token = normalize(en_token)
    senses = dictionary.get(en_token, ())
    for sense in senses:
        if sense == zh_token:
            return True
        for suffix in DERIVED_SUFFIXES:
            if len(sense) > len(suffix) + 1 and sense.endswith(suffix) and sense[:-len(suffix)] == zh_token:
                return True
    if zh_token in LEXICON:
        allowed = {normalize(part) for form in LEXICON[zh_token] for part in form.split()}
        if en_token in allowed or EN_LEMMA.get(en_token) in allowed:
            return True
    return False


EFlomal_PATH = ROOT / '.cache' / 'eflomal-links.json'
EFlomal_LINKS = json.loads(EFlomal_PATH.read_text()) if EFlomal_PATH.exists() else {}


def align(paragraph: dict, dictionary: dict[str, list[str]]) -> dict:
    """先按句配对，再在句组内部逐词对齐，避免跨句错连。"""
    zh_text, en_text = paragraph['zh'], paragraph['en']
    zh = tokenize_zh(zh_text)
    en = tokenize_en(en_text)
    zs = sentence_spans(zh)
    es = sentence_spans(en)
    zl: list[list[int]] = [[] for _ in zh]
    el: list[list[int]] = [[] for _ in en]

    for zi, zj in pair_sentences(zh, en, zs, es):
        z0, z1 = zs[zi][0], zs[zi][1]
        e0, e1 = es[zj][0], es[zj][1]
        sub = align_sentence(
            {'zh': ''.join(token for token, _ in zh[z0:z1]),
             'en': ''.join(token for token, _ in en[e0:e1])},
            dictionary,
        )
        # eflomal 只用来补词典完全没连上的实词/代词；目标也必须是实词，
        # 且必须是本句内的词，绝不跨句。
        key = ''.join(token for token, _ in zh[z0:z1]) + '\x1f' + ''.join(token for token, _ in en[e0:e1])
        for si, ei in EFlomal_LINKS.get(key, ()):
            if si >= len(sub['zl']) or ei >= len(sub['el']):
                continue
            if not sub['zc'][si] or not sub['ec'][ei] or sub['zl'][si] or sub['el'][ei]:
                continue
            zt = sub['z'][si]
            et = normalize(sub['e'][ei])
            if zt in FUNCTION_ZH and zt not in PRONOUN_ZH:
                continue
            if et in FUNCTION_EN and zt not in PRONOUN_ZH:
                continue
            if not eflomal_compatible(zt, et, dictionary):
                continue
            sub['zl'][si].append(ei)
            sub['el'][ei].append(si)
        assert len(sub['z']) == z1 - z0, (len(sub['z']), z1 - z0, paragraph)
        assert len(sub['e']) == e1 - e0, (len(sub['e']), e1 - e0, paragraph)
        for offset, links in enumerate(sub['zl']):
            zl[z0 + offset] = [e0 + link for link in links]
        for offset, links in enumerate(sub['el']):
            el[e0 + offset] = [z0 + link for link in links]

    zc = [1 if is_word else 0 for _, is_word in zh]
    ec = [1 if is_word else 0 for _, is_word in en]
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
    build_candidates(dictionary)
    OUT.mkdir(parents=True, exist_ok=True)
    write_group('transcripts', source['transcripts'], dictionary)
    write_group('classics', source['classics'], dictionary)


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
