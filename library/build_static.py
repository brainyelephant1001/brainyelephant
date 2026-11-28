"""Build browser-searchable Open English WordNet 2025+ shards for GitHub Pages.
Licensed dictionary source: https://en-word.net/ (CC BY 4.0).
This does not change the original SQLite dictionary.
"""
from pathlib import Path
import gzip
import json
import urllib.request
import xml.etree.ElementTree as ET

SOURCE = "https://en-word.net/static/english-wordnet-2025-plus.xml.gz"
ROOT = Path(__file__).resolve().parent
OUT = ROOT / "data"
OUT.mkdir(parents=True, exist_ok=True)
archive = ROOT / "english-wordnet-2025-plus.xml.gz"
if not archive.exists():
    urllib.request.urlretrieve(SOURCE, archive)
with gzip.open(archive, "rb") as f:
    tree = ET.parse(f)
lex = tree.getroot().find("Lexicon")
if lex is None:
    raise RuntimeError("Open English WordNet source missing Lexicon")
synsets = {s.get("id"): s for s in lex.findall("Synset")}
words = {}
for lexical_entry in lex.findall("LexicalEntry"):
    lemma = lexical_entry.find("Lemma")
    if lemma is None:
        continue
    spelling = lemma.get("writtenForm", "").strip()
    if not spelling:
        continue
    key = spelling.casefold()
    record = words.setdefault(key, {"word":key, "spellings":[], "senses":[]})
    if spelling not in record["spellings"]:
        record["spellings"].append(spelling)
    for sense in lexical_entry.findall("Sense"):
        syn = synsets.get(sense.get("synset"))
        if syn is None:
            continue
        definition = syn.findtext("Definition")
        if not definition:
            continue
        record["senses"].append({
            "part_of_speech": lemma.get("partOfSpeech", ""),
            "definition": definition,
            "examples": [x.text for x in syn.findall("Example") if x.text],
            "source": "Open English WordNet 2025+",
        })
assert len(words) > 140000, f"Expanded dictionary contains too few distinct searchable entries: {len(words)}"
buckets = {}
for key, value in words.items():
    letter = key[0] if key[0] in "abcdefghijklmnopqrstuvwxyz" else "_"
    buckets.setdefault(letter, {})[key] = value
for letter, contents in buckets.items():
    target = OUT / (letter + ".json.gz")
    payload = json.dumps(contents, ensure_ascii=False, separators=(",",":"), sort_keys=True).encode("utf-8")
    with gzip.GzipFile(filename=str(target), mode="wb", compresslevel=9, mtime=0) as f:
        f.write(payload)
    print(letter, len(contents), target.stat().st_size)
(OUT / "manifest.json").write_text(json.dumps({
    "source":"Open English WordNet 2025+",
    "source_url":SOURCE,
    "license":"CC BY 4.0",
    "entries":len(words),
    "shards":sorted(buckets),
},indent=2),encoding="utf-8")
print("Total entries:",len(words))
