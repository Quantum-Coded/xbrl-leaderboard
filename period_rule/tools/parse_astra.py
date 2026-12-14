"""Parse Astra's answers (question, status, answer, explanation, citations) from the text of Dr. Liu's graded PDF.
Citation blocks are split by validating each candidate quote against the cited page (text_rules.load_pages)."""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import text_rules as T

raw = json.load(open(sys.argv[1], encoding="utf-8"))
fb = {}
for l in open(T.rule.ROOT / "data/raw/financebench/data/financebench_open_source.jsonl", encoding="utf-8"):
    r = json.loads(l); fb[r["financebench_id"][-5:]] = r
out = {}
for qid, d in raw.items():
    t = d["text"]
    t = re.sub(r"返回目录.*?(?=科目与期间|$)", "", t, flags=re.S) if t.count("科目与期间") > 1 else t
    r = fb[qid]; doc = r["doc_name"]; pages = T.load_pages(doc)
    status = "insufficient_information" if re.search(r"^证据不足$", t, re.M) and "ABSTAIN" in t else "answered"
    a = re.search(r"CODEX ULTRA\n(.*?)\n解释\n", t, re.S)
    ans = a.group(1).strip() if a else ""
    ans = re.sub(r"^证据不足\n?", "", ans)
    if ans.startswith("模型未给出最终答案"): ans = ""
    ex = re.search(r"\n解释\n(.*?)\n(?:公式|计算|模型引用)\n", t, re.S)
    expl = re.sub(r"\s+", " ", ex.group(1)) if ex else ""
    cit_txt = t.split("页码\n", 1)[1] if "页码\n" in t else ""
    cit_txt = cit_txt.split("返回目录")[0]
    lines = [x.strip() for x in cit_txt.split("\n") if x.strip()]
    cits, start = [], 0
    for k, ln in enumerate(lines):
        if not re.fullmatch(r"\d{1,3}", ln) or int(ln) >= len(pages): continue
        p = int(ln); seg = lines[start:k]; best = None
        for s in range(len(seg)):
            q = T.norm(" ".join(seg[s:]))
            if len(q) >= 4 and T.on_page(q, pages[p]): best = s; break
        if best is None: continue
        pre = []  # re-join fields that wrapped in the PDF ("FY2023 (ended January 28," + "2023)")
        for x in seg[:best]:
            if pre and pre[-1].count("(") > pre[-1].count(")"): pre[-1] += " " + x
            else: pre.append(x)
        q = T.norm(" ".join(seg[best:]))
        units = ("USD", "percent", "shares", "number", "ratio", "times", "%", "x")
        per = next((x for x in pre if re.search(r"FY|Q[1-4]|20\d\d|fiscal|December|January|June|year", x)), "")
        ui = next((i for i, x in enumerate(pre) if x.startswith(units)), None)
        val = pre[ui - 1] if ui else (pre[-1] if pre and pre[-1] != per else "")
        concept = " ".join(x for x in pre[:pre.index(per)] if x) if per in pre else " ".join(pre[:1])
        cits.append({"concept": concept, "period": per, "value": val if val != per else "",
                     "unit": pre[ui] if ui is not None else "", "quote": q, "page": p})
        start = k + 1
    out[qid] = {"doc": doc, "supplied": sorted({e["evidence_page_num"] for e in r["evidence"]}),
                "question": r["question"], "gold": r["answer"], "status": status, "answer": ans,
                "explanation": expl, "citations": cits, "pdf_page": d["pdf_page"]}
json.dump(out, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for qid, a in sorted(out.items()):
    print(qid, a["doc"], a["supplied"], a["status"][:6], "| ans:", a["answer"][:50], "| cits:", len(a["citations"]),
          [c["page"] for c in a["citations"]])
