# Built-in basic dictionary

`ecdict-20k.json` is the no-key fallback used by word lookup. It is server-only:
do not import it from a client component.

## Sources and licenses

- **ECDICT** — Chinese meanings, part of speech, word forms, English definitions.
  Copyright (c) 2025 Linwei, MIT License. See `LICENSE-ECDICT.txt`.
- **ipa-dict** — UK and US IPA. Copyright (c) 2016 dohliam, MIT License.
  See `LICENSE-IPA-DICT.txt`.

Both licenses require the copyright and permission notices to remain with
substantial portions of the data. Keep both license files in this directory.

## Selection

- Normalize to lowercase; keep single Latin words, apostrophes and hyphens.
- Require a Chinese translation and a positive contemporary-corpus (`frq`) or
  BNC rank.
- Require at least one IPA from ipa-dict or ECDICT; fill a missing UK/US side
  with the available side so every entry has both display fields.
- Sort by `frq`, then BNC, and take the first 20,000.
- Merge word forms from ECDICT `exchange` into a runtime alias index, so forms
  such as `began` resolve to the entry for `begin`.

The generated JSON is intentionally compact: one array per entry rather than
objects. Fields:

```
[word, phoneticUk, phoneticUs, meaningZh, meaningZh2,
 partOfSpeech, definitionEn, forms[], lemma]
```

Empty `meaningZh2` / `definitionEn` are omitted by the reader. The result is a
generic dictionary sense, not a contextual meaning; the UI labels it
“基础词典 / Basic dictionary”.

## Rebuild

```bash
python3 scripts/build-basic-dictionary.py
```

Source files are cached in `/tmp/meteor-dictionary-source` by default. The
script downloads ECDICT and ipa-dict if they are missing; it does not need a
database or network at runtime.
