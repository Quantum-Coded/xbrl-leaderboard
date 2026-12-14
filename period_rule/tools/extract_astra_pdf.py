"""Split the text of Dr. Liu's graded 150-question Astra PDF into one block per question (pdf page, doc, text, grade)."""
import json, re, sys
from pypdf import PdfReader
r = PdfReader(sys.argv[1]); out = {}; cur = None
for i, p in enumerate(r.pages):
    t = p.extract_text() or ""
    m = re.search(r"financebench_id_(\d{5})\s*/\s*(\S+)", t)
    if m:
        cur = m.group(1); out[cur] = {"pdf_page": i, "doc": m.group(2), "text": t}
    elif cur:
        out[cur]["text"] += "\n" + t
for q, d in out.items():
    head = d["text"].split("原题")[0]
    d["grade"] = next((g for g in ("INCORRECT", "INSUFFICIENT", "PARTIAL", "CORRECT") if g in head), "?")
json.dump(out, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
from collections import Counter
print(len(out), Counter(d["grade"] for d in out.values()))
