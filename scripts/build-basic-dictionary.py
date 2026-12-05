#!/usr/bin/env python3
"""生成 20,000 词的内置基础词典。

数据来源：
- ECDICT（MIT，Copyright (c) 2025 Linwei）：中文释义、词性、词形变化、英文释义。
- ipa-dict（MIT，Copyright (c) 2016 dohliam）：英式/美式 IPA 音标。

只保留当代语料库/BNC 词频可排序、且至少有一个音标的常用词；取前 20,000。
生成物是服务端只读数据，不进入浏览器 bundle。重新生成：

    python3 scripts/build-basic-dictionary.py

源文件默认缓存在 /tmp/meteor-dictionary-source，可用 DICT_SOURCE_DIR 覆盖。
"""
import csv, json, re, os, sys, urllib.request

ROOT = os.environ.get('DICT_SOURCE_DIR', '/tmp/meteor-dictionary-source')
os.makedirs(ROOT, exist_ok=True)
SOURCES = {
    'ecdict.csv': 'https://raw.githubusercontent.com/skywind3000/ECDICT/master/ecdict.csv',
    'en_US.txt': 'https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_US.txt',
    'en_UK.txt': 'https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_UK.txt',
}
for name, url in SOURCES.items():
    path = os.path.join(ROOT, name)
    if not os.path.exists(path):
        print('download', name)
        urllib.request.urlretrieve(url, path)

def load_ipa(name):
    result = {}
    with open(os.path.join(ROOT, name), encoding='utf-8') as handle:
        for line in handle:
            if '\t' not in line:
                continue
            word, phonetic = line.rstrip('\n').split('\t', 1)
            word = word.strip().lower()
            phonetic = phonetic.strip()
            if word and phonetic and word not in result:
                result[word] = phonetic
    return result

US = load_ipa('en_US.txt')
UK = load_ipa('en_UK.txt')

WORD_RE = re.compile(r"^[a-z][a-z'’\-]{0,29}$")
HAN_RE = re.compile(r'[\u3400-\u9fff]')
TAG_RE = re.compile(r'<[^>]+>|\[[^\]]+\]')
POS_PREFIX_RE = re.compile(
    r'^(?:n|v|vt|vi|a|ad|adj|adv|prep|conj|pron|art|num|int|aux|abbr|pl|s|r)\.\s*',
    re.I,
)
POS_MAP = {
    'n': 'noun', 'v': 'verb', 'vt': 'verb', 'vi': 'verb',
    'a': 'adjective', 'ad': 'adverb', 'adj': 'adjective', 'adv': 'adverb',
    'prep': 'preposition', 'conj': 'conjunction', 'pron': 'pronoun',
    'art': 'article', 'num': 'numeral', 'int': 'interjection',
    'aux': 'auxiliary verb', 'abbr': 'abbreviation', 'pl': 'plural',
    's': 'adjective', 'r': 'adverb',
}

# 高频功能词的手工基础释义，避免 ECDICT 的冷僻首选义误导初学者。
OVERRIDES = {
    'the': ('这；那（定冠词）', '用于特指的人或事物', 'article'),
    'a': ('一个（不定冠词）', '任一', 'article'),
    'an': ('一个（不定冠词）', '用于元音音素前', 'article'),
    'to': ('到；向', '用于动词原形前', 'preposition'),
    'of': ('……的', '属于', 'preposition'),
    'and': ('和；与', '然后', 'conjunction'),
    'be': ('是；存在', '成为', 'verb'),
    'i': ('我', '第一人称主格', 'pronoun'),
    'you': ('你；你们', '您', 'pronoun'),
    'he': ('他', '第三人称男性主格', 'pronoun'),
    'she': ('她', '第三人称女性主格', 'pronoun'),
    'it': ('它', '这件事', 'pronoun'),
    'we': ('我们', '第一人称复数主格', 'pronoun'),
    'they': ('他们；她们；它们', '人们', 'pronoun'),
    'this': ('这个', '这', 'determiner'),
    'that': ('那个', '那；……的', 'determiner'),
    'have': ('有；拥有', '已经（构成完成时）', 'verb'),
    'do': ('做；干', '助动词', 'verb'),
    'not': ('不；没有', '并非', 'adverb'),
    'with': ('和……一起', '用；带有', 'preposition'),
    'for': ('为了；给', '持续', 'preposition'),
    'on': ('在……上', '关于', 'preposition'),
    'in': ('在……里', '进入', 'preposition'),
    'at': ('在（地点或时间）', '向', 'preposition'),
    'by': ('由；通过', '在……旁边', 'preposition'),
    'as': ('作为；像', '当……时', 'conjunction'),
    'or': ('或者', '否则', 'conjunction'),
    'but': ('但是', '除了', 'conjunction'),
    'if': ('如果', '是否', 'conjunction'),
    'from': ('从；来自', '由于', 'preposition'),
    'will': ('将；会', '意愿', 'modal verb'),
    'can': ('能；可以', '罐；容器', 'modal verb'),
    'may': ('可以；可能', '五月', 'modal verb'),
    'must': ('必须', '一定', 'modal verb'),
    'should': ('应该', '应当', 'modal verb'),
    'would': ('将会；愿意', '过去常常', 'modal verb'),
    'could': ('能够；可能', '（can 的过去式）', 'modal verb'),
    'about': ('关于', '大约', 'preposition'),
    'into': ('进入', '变成', 'preposition'),
    'than': ('比', '而不是', 'conjunction'),
    'then': ('然后', '那时', 'adverb'),
    'there': ('那里', '存在（there be）', 'adverb'),
    'their': ('他们的', '她们的；它们的', 'determiner'),
    'them': ('他们；她们；它们', '他们（宾格）', 'pronoun'),
    'these': ('这些', '这些（复数）', 'determiner'),
    'those': ('那些', '那些（复数）', 'determiner'),
    'what': ('什么', '……的事物', 'pronoun'),
    'which': ('哪一个；哪些', '……的那个', 'pronoun'),
    'who': ('谁', '……的人', 'pronoun'),
    'when': ('什么时候', '当……时', 'adverb'),
    'where': ('哪里', '在……的地方', 'adverb'),
    'why': ('为什么', '……的原因', 'adverb'),
    'how': ('怎样', '多么', 'adverb'),
}

OVERRIDE_DEFINITIONS = {
    'the': 'used before a noun to refer to a particular person or thing',
    'a': 'used before a singular noun to refer to one unspecified person or thing',
}

def norm_ipa(value):
    value = (value or '').strip()
    if not value:
        return ''
    # ECDICT 偶尔用句点分隔多个读音，只取第一个。
    value = value.split('.')[0].strip()
    if not value:
        return ''
    if value.startswith('/') and value.endswith('/'):
        return value
    if value.startswith('[') and value.endswith(']'):
        return value
    return '/' + value.strip('/') + '/'

def clean_pos(value):
    value = (value or '').strip().lower().rstrip('.')
    if not value:
        return ''
    return POS_MAP.get(value, value if value.isalpha() else '')

def detect_pos(translation, ecdict_pos):
    value = clean_pos(ecdict_pos)
    if value:
        return value
    for line in translation.splitlines():
        match = re.match(r'^\s*(?:<[^>]+>)?\s*([a-z]+)\.', line, re.I)
        if match and match.group(1).lower() in POS_MAP:
            return POS_MAP[match.group(1).lower()]
    return 'word'

def clean_meanings(translation):
    text = translation.replace('\\n', '\n').replace('\r', ' ')
    text = TAG_RE.sub(' ', text)
    # 优先保留含中文的片段，去掉纯英文注释和空片段。
    parts = []
    for raw in re.split(r'[\n,，;；、]+', text):
        item = POS_PREFIX_RE.sub('', raw).strip().strip('。.;；,，')
        item = re.sub(r'\s+', ' ', item)
        if not item or not HAN_RE.search(item):
            continue
        if item in parts:
            continue
        parts.append(item[:80])
    if not parts:
        fallback = re.sub(r'\s+', ' ', translation).strip()
        parts = [fallback[:80]] if fallback else []
    first = parts[0] if parts else '暂无中文释义'
    second = parts[1] if len(parts) > 1 else ''
    if second == first:
        second = ''
    return first, second

def clean_definition(definition, pos):
    definition = (definition or '').replace('\\n', '\n')
    lines = []
    for line in (definition or '').splitlines():
        line = TAG_RE.sub(' ', line).strip()
        line = re.sub(r'\s+', ' ', line)
        if not line or not re.search(r'[A-Za-z]', line):
            continue
        # ECDICT 的英文释义按固定宽度换行；以 n./v./s./r. 开头才是新义项，
        # 其余行是上一行的续写，先拼回去再截断，避免出现半句定义。
        if not lines or re.match(r'^(?:n|v|s|r|a)\.\s', line, re.I):
            lines.append(line)
        else:
            lines[-1] = f'{lines[-1]} {line}'.strip()
    if not lines:
        return ''
    # 尽量选与主词性一致的定义，避免 begin 被解释成以色列政治家。
    tag = {'noun': 'n.', 'verb': 'v.', 'adjective': 's.', 'adverb': 'r.'}.get(pos)
    if tag:
        for line in lines:
            if line.lower().startswith(tag):
                return line[2:].strip()[:240]
    if pos == 'article':
        for line in lines:
            if 'article' in line.lower():
                return line[:240]
    return lines[0][:240]

def parse_forms(exchange):
    forms = []
    lemma = ''
    for part in (exchange or '').split('/'):
        if ':' not in part:
            continue
        code, value = part.split(':', 1)
        value = value.strip().lower().replace('’', "'")
        if code == '0' and value:
            lemma = value
        elif code in {'p', 'd', 'i', '3', 's', 'r', 't'} and value:
            if value not in forms:
                forms.append(value)
    return forms[:24], lemma

def main():
    candidates = []
    seen = set()
    with open(os.path.join(ROOT, 'ecdict.csv'), encoding='utf-8', newline='') as handle:
        for row in csv.DictReader(handle):
            word = (row.get('word') or '').strip().lower().replace('’', "'")
            if not WORD_RE.match(word) or word in seen:
                continue
            translation = (row.get('translation') or '').strip()
            if not translation or not HAN_RE.search(translation):
                continue
            try:
                frq = int(row.get('frq') or 0)
            except ValueError:
                frq = 0
            try:
                bnc = int(row.get('bnc') or 0)
            except ValueError:
                bnc = 0
            if frq <= 0 and bnc <= 0:
                continue
            us = norm_ipa(US.get(word, ''))
            uk = norm_ipa(UK.get(word, ''))
            ecdict_phonetic = norm_ipa((row.get('phonetic') or '').split('.')[0])
            if not us and not uk and not ecdict_phonetic:
                continue
            seen.add(word)
            candidates.append({
                'rank': (frq if frq > 0 else 10**9, bnc if bnc > 0 else 10**9),
                'word': word,
                'translation': translation,
                'definition': row.get('definition') or '',
                'pos': row.get('pos') or '',
                'exchange': row.get('exchange') or '',
                'us': us, 'uk': uk, 'ecdict_phonetic': ecdict_phonetic,
            })

    candidates.sort(key=lambda item: (item['rank'], item['word']))
    selected = candidates[:20000]
    entries = []
    for item in selected:
        word = item['word']
        pos = detect_pos(item['translation'], item['pos'])
        meaning, meaning2 = clean_meanings(item['translation'])
        definition = clean_definition(item['definition'], pos)
        forms, lemma = parse_forms(item['exchange'])
        if word in OVERRIDES:
            meaning, meaning2, pos = OVERRIDES[word]
            definition = clean_definition(item['definition'], pos)
        if word in OVERRIDE_DEFINITIONS:
            definition = OVERRIDE_DEFINITIONS[word]
        uk = item['uk'] or item['us'] or item['ecdict_phonetic']
        us = item['us'] or item['uk'] or item['ecdict_phonetic']
        entries.append([
            word, uk, us, meaning, meaning2, pos, definition,
            forms, lemma or word,
        ])

    payload = {
        'version': 1,
        'count': len(entries),
        'license': 'ECDICT (MIT) + ipa-dict (MIT)',
        'entries': entries,
    }
    out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src/data/dictionary/ecdict-20k.json')
    with open(out, 'w', encoding='utf-8') as handle:
        json.dump(payload, handle, ensure_ascii=False, separators=(',', ':'))
    print('entries', len(entries), 'bytes', os.path.getsize(out))
    for word in ['the', 'a', 'bank', 'contentious', 'began', 'begin', 'sanction', 'read', 'justice']:
        print(word, next((x for x in entries if x[0] == word), None))

if __name__ == '__main__':
    main()
