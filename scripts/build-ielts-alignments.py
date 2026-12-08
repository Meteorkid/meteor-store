#!/usr/bin/env python3
"""重建雅思写作逐词对齐。

依赖（与辩论对齐脚本共用）：
  /tmp/ecdict.csv、/tmp/cedict.txt、/tmp/pylibs、/tmp/eflomal/src/eflomal
先运行 scripts/export-ielts-alignment-source.ts 导出 .cache/ielts-alignment-source.json。
"""
import importlib.util, json, os, subprocess
from pathlib import Path

ROOT = Path('/Users/meteor/github/meteor-store')
spec = importlib.util.spec_from_file_location('debate_builder', ROOT / 'scripts/build-debate-alignments.py')
b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
b.EFlomal_LINKS = {}

source = json.load(open(ROOT / '.cache/ielts-alignment-source.json'))['pairs']
items = []
for pair in source:
    for index, segment in enumerate(pair['segments']):
        for side in ('low', 'high'):
            items.append((pair['slug'], index, side, segment['translationZh'][side], segment[side]))
print('items', len(items))

pairs = []
meta = []
for slug, index, side, zh_text, en_text in items:
    zh = b.tokenize_zh(zh_text); en = b.tokenize_en(en_text)
    zs = b.sentence_spans(zh); es = b.sentence_spans(en)
    for zi, zj in b.pair_sentences(zh, en, zs, es):
        zfull = zh[zs[zi][0]:zs[zi][1]]; efull = en[es[zj][0]:es[zj][1]]
        zt = [t for t, w in zfull if w]; et = [t for t, w in efull if w]
        if zt and et:
            pairs.append((zt, et))
            meta.append((''.join(t for t, _ in zfull), ''.join(t for t, _ in efull),
                         [i for i, (_, w) in enumerate(zfull) if w],
                         [i for i, (_, w) in enumerate(efull) if w]))
print('sentence pairs', len(pairs))

zv = {}; ev = {}; zlines = []; elines = []
for zt, et in pairs:
    zids = []; eids = []
    for t in zt:
        if t not in zv: zv[t] = len(zv)
        zids.append(zv[t])
    for t in et:
        if t not in ev: ev[t] = len(ev)
        eids.append(ev[t])
    zlines.append(str(len(zids)) + ' ' + ' '.join(map(str, zids)))
    elines.append(str(len(eids)) + ' ' + ' '.join(map(str, eids)))
open('/tmp/ielts-zh.int', 'w').write(f'{len(pairs)} {len(zv)}\n' + '\n'.join(zlines) + '\n')
open('/tmp/ielts-en.int', 'w').write(f'{len(pairs)} {len(ev)}\n' + '\n'.join(elines) + '\n')
subprocess.run(['/tmp/eflomal/src/eflomal', '-s', '/tmp/ielts-zh.int', '-t', '/tmp/ielts-en.int',
                '-f', '/tmp/ielts.fwd', '-r', '/tmp/ielts.rev', '-m', '3'], check=True)

def parse(line):
    out = []
    for part in line.split():
        z, e = part.split('-'); out.append((int(z), int(e)))
    return out

fwd = open('/tmp/ielts.fwd').read().splitlines(); rev = open('/tmp/ielts.rev').read().splitlines()
assert len(fwd) == len(meta) == len(rev)
links = {}
for (ztxt, etxt, zpos, epos), fl, rl in zip(meta, fwd, rev):
    arr = []
    for z, e in sorted(set(parse(fl)) | set(parse(rl))):
        if z < len(zpos) and e < len(epos):
            arr.append([zpos[z], epos[e]])
    if arr:
        links[ztxt + '\x1f' + etxt] = arr
b.EFlomal_LINKS = links
print('eflomal links', sum(len(v) for v in links.values()))

dictionary = b.build_dictionary(); b.build_candidates(dictionary)

b.LEXICON.update({
    '岗位': ('role', 'post', 'position', 'job'),
    '感到': ('feel', 'felt', 'feels'),
    '兴趣': ('interest', 'interests', 'interested'),
    '维修': ('repair', 'repairs', 'maintenance', 'maintain'),
    '中心': ('centre', 'center', 'hub'),
    '非技术': ('non-technical', 'nontechnical'),
    '申请': ('apply', 'applies', 'application'),
    '乐意': ('glad', 'willing', 'happy'),
    '吸引': ('appeal', 'appeals', 'attract', 'attracts'),
    '舒适': ('comfortable', 'comfort'),
    '相信': ('believe', 'believes', 'belief'),
    '热情': ('warm', 'enthusiastic', 'passionate'),
    '贡献': ('contribute', 'contributes', 'contribution'),
    '顺利': ('smooth', 'smoothly', 'successful'),
    '活动': ('event', 'events', 'activity'),
    '重要': ('important', 'importance'),
    '欢迎': ('welcome', 'welcomes', 'welcoming'),
    '迎接': ('welcome', 'greet', 'greets'),
    '访客': ('visitor', 'visitors', 'guest'),
    '志愿者': ('volunteer', 'volunteers'),
    '社区': ('community', 'communities'),
    '修理': ('repair', 'fix', 'mend'),
    '帮忙': ('help', 'helps', 'assist'),
    '表达': ('express', 'expresses', 'expression'),
    '申请': ('apply', 'applies', 'application'),

    '例如': ('for example', 'for instance', 'such as', 'e.g.', 'like'),
    '年': ('year', 'years'),
    '人们': ('people', 'individuals', 'persons'),
    '新': ('new', 'newly', 'recent', 'recently'),
    '总之': ('in summary', 'overall', 'in conclusion', 'to sum up'),
    '另': ('another', 'other', 'else'),
    '此外': ('also', 'additionally', 'moreover', 'furthermore', 'besides'),
    '占': ('account for', 'accounts for', 'accounted for', 'comprise', 'comprises', 'make up', 'makes up'),
    '情况': ('situation', 'case', 'circumstance', 'circumstances'),
    '之间': ('between', 'among'),
    '对于': ('for', 'regarding', 'about', 'towards'),
    '将': ('will', 'would', 'be going to'),
    '在线': ('online',),
    '好处': ('benefit', 'benefits', 'advantage', 'advantages'),
    '员工': ('employee', 'employees', 'staff', 'worker', 'workers'),
    '同时': ('at the same time', 'while', 'simultaneously', 'also', 'meanwhile'),
    '时段': ('slot', 'period', 'time', 'session'),
    '展示': ('show', 'shows', 'illustrate', 'illustrates', 'display', 'demonstrate'),
    '课程': ('course', 'courses', 'class', 'classes', 'lesson', 'lessons'),
    '培训': ('training', 'train', 'trained'),
    '项目': ('project', 'projects', 'programme', 'program', 'scheme'),
    '成本': ('cost', 'costs', 'expense', 'expenses'),
    '内': ('within', 'in', 'inside'),
    '之前': ('before', 'previously', 'earlier'),
    '需要': ('need', 'needs', 'needed', 'require', 'requires', 'required'),
    '不是': ('not', 'rather than', 'instead of'),
    '无法': ('cannot', 'can not', 'unable', 'not able'),
    '只': ('only', 'just', 'merely'),
    '更': ('more', 'even', 'further'),
    '应': ('should', 'ought to', 'must'),
    '会': ('will', 'would', 'can', 'could'),
    '使': ('make', 'makes', 'made', 'enable', 'enables', 'cause', 'causes'),
    '让': ('let', 'lets', 'make', 'makes', 'allow', 'allows'),
    '有': ('have', 'has', 'had', 'there is', 'there are', 'with'),
    '是': ('is', 'are', 'was', 'were', 'be', 'been'),
    '不': ('not', 'no', 'never'),
    '并': ('and', 'also', 'as well as'),
    '而': ('but', 'while', 'and', 'yet'),
    '在': ('in', 'at', 'on', 'within'),
    '的': ('of', "'s"),
})


b.LEXICON.update({
    '的': ('of', "'s", 'my', 'your', 'his', 'her', 'their', 'our', 'its'),
    '在': ('in', 'at', 'on', 'within', 'during', 'when', 'while'),
    '不': ('not', 'no', 'never', 'rather than', 'instead of', 'without', 'cannot'),
    '而': ('but', 'while', 'and', 'yet', 'rather than'),
    '为': ('for', 'to', 'as', 'because'),
    '是': ('is', 'are', 'was', 'were', 'be', 'been', 'being'),
    '有': ('have', 'has', 'had', 'there is', 'there are', 'with'),
    '会': ('will', 'would', 'can', 'could', 'be'),
    '被': ('by', 'be', 'been'),
    '来': ('to', 'come', 'comes', 'came', 'coming'),
    '到': ('to', 'into', 'arrive', 'arrives', 'reached', 'until'),
    '中': ('in', 'among', 'during'),
    '下': ('under', 'below', 'down'),
    '前': ('before', 'ago', 'earlier'),
    '后': ('after', 'later', 'behind'),
    '上': ('on', 'above', 'up'),
    '个': ('a', 'an', 'one'),
    '这': ('this', 'these'),
    '那': ('that', 'those'),
    '些': ('some', 'any'),
    '以及': ('and', 'as well as'),
    '与': ('and', 'with'),
    '或': ('or', 'either'),
    '及': ('and', 'as well as'),
    '为了': ('to', 'for', 'in order to'),
    '对于': ('for', 'regarding', 'about', 'towards'),
    '使': ('make', 'makes', 'made', 'enable', 'enables', 'cause', 'causes', 'allow'),
    '很': ('very', 'quite', 'extremely'),
    '都': ('all', 'both', 'everything'),
    '也': ('also', 'too', 'either'),
    '还': ('also', 'still', 'yet'),
    '就': ('then', 'just', 'already'),
    '但': ('but', 'yet', 'however'),
    '而且': ('and', 'moreover', 'furthermore', 'besides'),
    '所以': ('so', 'therefore', 'thus', 'hence'),
    '因为': ('because', 'since', 'as'),
    '如果': ('if', 'unless', 'whether'),
    '虽然': ('although', 'though', 'while'),
    '当': ('when', 'while', 'as'),
    '随着': ('with', 'as', 'along with'),
    '通过': ('through', 'by', 'via'),
    '根据': ('according to', 'based on'),
    '关于': ('about', 'on', 'regarding'),
    '例如': ('for example', 'for instance', 'such as', 'e.g.', 'like'),
    '年': ('year', 'years'),
    '时': ('when', 'while', 'time'),
    '人': ('people', 'person', 'human', 'humans', 'individual', 'individuals'),
    '更': ('more', 'even', 'further'),
    '应': ('should', 'ought to', 'must'),
    '需要': ('need', 'needs', 'needed', 'require', 'requires', 'required'),
    '占': ('account for', 'accounts for', 'accounted for', 'comprise', 'comprises', 'make up', 'makes up'),
    '情况': ('situation', 'case', 'circumstance', 'circumstances'),
    '活动': ('event', 'events', 'activity', 'activities'),
    '课程': ('course', 'courses', 'class', 'classes', 'lesson', 'lessons'),
    '培训': ('training', 'train', 'trained'),
    '项目': ('project', 'projects', 'programme', 'program', 'scheme'),
    '成本': ('cost', 'costs', 'expense', 'expenses'),
    '员工': ('employee', 'employees', 'staff', 'worker', 'workers'),
    '好处': ('benefit', 'benefits', 'advantage', 'advantages'),
    '展示': ('show', 'shows', 'illustrate', 'illustrates', 'display', 'demonstrate'),
    '在线': ('online',),
    '总之': ('in summary', 'overall', 'in conclusion', 'to sum up'),
    '此外': ('also', 'additionally', 'moreover', 'furthermore', 'besides'),
    '同时': ('at the same time', 'while', 'simultaneously', 'also', 'meanwhile'),
    '之前': ('before', 'previously', 'earlier'),
    '不是': ('not', 'rather than', 'instead of'),
    '无法': ('cannot', 'can not', 'unable', 'not able'),
    '只': ('only', 'just', 'merely'),
    '每个': ('each', 'every'),
    '一个': ('a', 'an', 'one'),
    '这': ('this', 'these'),
    '这些': ('these', 'those'),
    '那些': ('those', 'these'),
    '其中': ('among', 'including', 'of which'),
    '之间': ('between', 'among'),
    '带来': ('bring', 'brings', 'brought', 'cause', 'causes'),
    '提供': ('provide', 'provides', 'provided', 'offer', 'offers', 'offered'),
    '包括': ('include', 'includes', 'including', 'included'),
    '增加': ('increase', 'increases', 'increased', 'rise', 'rises', 'rose', 'grow', 'grows', 'grew'),
    '减少': ('reduce', 'reduces', 'reduced', 'decrease', 'decreases', 'decreased', 'fall', 'falls', 'fell'),
    '变化': ('change', 'changes', 'changed', 'shift', 'shifts'),
    '使用': ('use', 'uses', 'used', 'using', 'employ', 'employs'),
    '选择': ('choose', 'chooses', 'chose', 'choice', 'choices', 'select', 'selects'),
    '购买': ('buy', 'buys', 'bought', 'purchase', 'purchases', 'purchased'),
    '工作': ('work', 'works', 'working', 'job', 'jobs'),
    '学习': ('learn', 'learns', 'learned', 'learning', 'study', 'studies', 'studying'),
    '帮助': ('help', 'helps', 'helped', 'assist', 'assists', 'support', 'supports'),
    '认为': ('think', 'thinks', 'thought', 'believe', 'believes', 'argue', 'argues', 'say', 'says'),
    '表示': ('show', 'shows', 'indicate', 'indicates', 'suggest', 'suggests'),
    '支持': ('support', 'supports', 'supported', 'back', 'backs'),
    '反对': ('oppose', 'opposes', 'opposed', 'against'),
    '允许': ('allow', 'allows', 'allowed', 'permit', 'permits', 'permitted'),
    '要求': ('require', 'requires', 'required', 'demand', 'demands', 'ask', 'asks'),
    '确保': ('ensure', 'ensures', 'make sure'),
    '避免': ('avoid', 'avoids', 'avoided', 'prevent', 'prevents'),
    '改善': ('improve', 'improves', 'improved', 'better'),
    '提高': ('improve', 'improves', 'improved', 'raise', 'raises', 'increase', 'increases'),
    '解决': ('solve', 'solves', 'solved', 'address', 'addresses', 'resolve', 'resolves'),
    '导致': ('cause', 'causes', 'caused', 'lead to', 'leads to', 'result in', 'results in'),
    '影响': ('affect', 'affects', 'affected', 'influence', 'influences', 'impact', 'impacts'),
})


def filter_links(out, dictionary):
    """只保留词典/人工词表能逐词验证的连线；同义候选不再直接算对应。"""
    z, e, zl, el = out['z'], out['e'], out['zl'], out['el']
    for zi, links in enumerate(zl):
        zt = z[zi]
        if not links:
            continue
        valid = []
        for ei in links:
            senses = dictionary.get(b.normalize(e[ei]), [])
            ok = False
            for sense in senses:
                if sense == zt:
                    ok = True
                    break
                for suffix in b.DERIVED_SUFFIXES:
                    if len(sense) > len(suffix) + 1 and sense.endswith(suffix) and sense[:-len(suffix)] == zt:
                        ok = True
                        break
                if ok:
                    break
            if ok:
                valid.append(ei)
                continue
            if zt in b.LEXICON:
                allowed = {b.normalize(part) for form in b.LEXICON[zt] for part in form.split()}
                if b.normalize(e[ei]) in allowed or b.EN_LEMMA.get(b.normalize(e[ei])) in allowed:
                    valid.append(ei)
        # 连续多词短语：整体在候选/词表里才保留
        if not valid and len(links) > 1:
            ordered = sorted(links)
            if ordered[-1] - ordered[0] <= 2 and all(not e[k].strip() or out['ec'][k] for k in range(ordered[0], ordered[-1] + 1)):
                phrase = ' '.join(e[k].strip().lower() for k in ordered if e[k].strip())
                candidates = {b.normalize(c) for c in b.ZH_CANDIDATES.get(zt, ())}
                if phrase in candidates or phrase in {b.normalize(x) for form in b.LEXICON.get(zt, ()) for x in form.split()}:
                    valid = ordered
        zl[zi] = sorted(set(valid))
    for ei in range(len(el)):
        el[ei] = []
    for zi, links in enumerate(zl):
        for ei in links:
            el[ei].append(zi)
    return out
by_slug = {}
for slug, index, side, zh_text, en_text in items:
    out = b.align({'zh': zh_text, 'en': en_text}, dictionary)
    out = filter_links(out, dictionary)
    entry = by_slug.setdefault(slug, {'v': 1, 'segments': []})
    while len(entry['segments']) <= index:
        entry['segments'].append({})
    entry['segments'][index][side] = out

out_dir = ROOT / 'src/data/ielts/alignments'
out_dir.mkdir(parents=True, exist_ok=True)
for slug, data in by_slug.items():
    (out_dir / f'{slug}.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))

# stats
zw = zwa = ew = ewa = 0
for slug, data in by_slug.items():
    for seg in data['segments']:
        for side in ('low', 'high'):
            p = seg.get(side)
            if not p: continue
            zw += sum(p['zc']); zwa += sum(1 for i, c in enumerate(p['zc']) if c and p['zl'][i])
            ew += sum(p['ec']); ewa += sum(1 for i, c in enumerate(p['ec']) if c and p['el'][i])
print('slugs', len(by_slug), 'zh', round(zwa/zw*100,1), 'en', round(ewa/ew*100,1))
