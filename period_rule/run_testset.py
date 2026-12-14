"""Milestone 1 test set: saved FinanceBench answers (correct answers, known errors, insufficient evidence) and the
verifier's verdict on each. Every answer was saved before this check; none was written for it.

Sources
  astra   GPT-6.3 Astra answers from Dr. Liu's graded 150-question report (astra150.json, parsed from the PDF);
  round1  small-model answers from round 1 (12 Dec) that cite XBRL fact ids (out/answers_local*.jsonl);
  gpt56 / opus   our saved GPT-5.6 and Claude Opus 5.5 FinanceBench answers (results/financebench_check);
  reference      the FinanceBench reference answer itself (to keep reference agreement and filing support apart).
Usage: run_testset.py           Output: out/testset_verdicts.json and a printed table
"""
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import rule  # noqa: E402
import text_rules as T  # noqa: E402
import verifier as V  # noqa: E402
from ixbrl import load_ixbrl  # noqa: E402

HERE = Path(__file__).parent
ROOT = rule.ROOT
A150 = json.loads((HERE / "astra150.json").read_text(encoding="utf-8"))
FB = {json.loads(l)["financebench_id"][-5:]: json.loads(l) for l in
      (ROOT / "data/raw/financebench/data/financebench_open_source.jsonl").open(encoding="utf-8")}
XBRL = {"jnj": (rule.load_facts(ROOT / "data/raw/edgar/jnj_2023q2/companyfacts.json", "0000200406-23-000082"),
                rule.fb_question("01487")),
        "pfizer": (load_ixbrl(ROOT / "data/raw/edgar/pfizer_2023q2/pfe-20230702.html"), FB["00724"]["question"])}
XB_FOR = {"01487": "jnj", "00724": "pfizer"}


def frontier(run, qid):
    for l in (ROOT / f"results/financebench_check/{run}.jsonl").open(encoding="utf-8"):
        r = json.loads(l)
        if r["financebench_id"].endswith(qid):
            return r


def round1(model, setup):
    f = HERE / ("out/answers_local.jsonl" if setup == "jnj" else "out/answers_local_pfizer.jsonl")
    r = next(json.loads(l) for l in f.open(encoding="utf-8") if json.loads(l)["model"] == model)
    pat = r"\bF\d{3}\b" if setup == "jnj" else r"\bP\d{4}\b"
    return r, sorted(set(re.findall(pat, r["answer"])), key=r["answer"].find)


# (id, qid, source, kind, how the answer was graded before this check)
ITEMS = [
    ("A01", "01487", "astra", "correct", "Dr. Liu: correct"),
    ("A02", "00724", "astra", "correct", "Dr. Liu: correct"),
    ("A03", "01077", "astra", "correct", "Dr. Liu: correct"),
    ("A04", "01319", "astra", "correct", "Dr. Liu: correct"),
    ("A05", "04458", "astra", "correct", "Dr. Liu: correct"),
    ("A06", "01487", "round1:llama3.1:8b", "correct", "round 1: right quarter facts"),
    ("E01", "01487", "round1:qwen2.5:7b", "known error", "round 1: 6-month (YTD) facts for Q2"),
    ("E02", "01487", "round1:mistral:7b", "known error", "round 1: 6-month (YTD) facts for Q2"),
    ("E03", "00724", "round1:llama3.1:8b", "known error", "round 1: 6-month facts for Q2"),
    ("E04", "00601", "astra", "known error", "Dr. Liu: abstained on a fiscal-year label"),
    ("E05", "00603", "astra", "known error", "Dr. Liu: abstained on a fiscal-year label"),
    ("E06", "00605", "astra", "known error", "Dr. Liu: abstained on a fiscal-year label"),
    ("E07", "00603", "gpt56", "known error", "our grading: fiscal-year label trap"),
    ("E08", "00606", "gpt56", "known error", "our grading: fiscal-year label trap"),
    ("E09", "00606", "reference", "known error", "Dr. Liu: wages-only claim not supported"),
    ("I01", "01079", "astra", "insufficient evidence", "Dr. Liu: FY2022/FY2021 not on the page"),
    ("I02", "00606", "astra", "insufficient evidence", "Dr. Liu: abstained; also a line-item gap"),
    ("I03", "00606", "opus", "insufficient evidence", "our grading: correct, with the payroll caveat"),
]


def answer_for(qid, source):
    """The saved answer in the verifier's format (status, answer, explanation, citations)."""
    if source == "astra":
        return A150[qid]
    if source == "gpt56":
        r = frontier("codex_gpt-5.6-terra", qid)
        return {"status": "insufficient_information", "answer": r["final"], "explanation": r["answer_text"],
                "citations": []}  # these answers say the page does not cover FY2023; they quote nothing
    if source == "opus":
        r = frontier("claude_opus", qid)
        quotes = re.findall(r'"([^"]{20,})"', r["answer_text"])  # the passage Opus quotes in its text
        return {"status": "answered", "answer": r["final"], "explanation": r["answer_text"],
                "citations": [{"concept": "SG&A driver", "period": "fiscal 2022", "value": "", "unit": "",
                               "quote": q.rstrip("."), "page": FB[qid]["evidence"][0]["evidence_page_num"]}
                              for q in quotes]}
    if source == "reference":
        return {"status": "answered", "answer": FB[qid]["answer"], "explanation": "", "citations": []}
    raise ValueError(source)


def run():
    rows = []
    for iid, qid, source, kind, prior in ITEMS:
        fb = FB[qid]
        doc, supplied = fb["doc_name"], sorted({e["evidence_page_num"] for e in fb["evidence"]})
        if source.startswith("round1:"):
            setup = XB_FOR[qid]
            facts, q = XBRL[setup]
            r, ids = round1(source.split(":", 1)[1], setup)
            st, msg, _ = rule.check(q, ids, facts)
            cited = ", ".join(ids) or "(no fact ids)"
            res = {"verdict": st, "reason": msg, "rules": {"Y period (XBRL)": (st, msg)}, "feedback": msg}
            final = re.findall(r"FINAL ANSWER:\s*(.+)", r["answer"])
            ans_txt = final[-1] if final else r["answer"][-80:]
        else:
            a = answer_for(qid, source)
            facts = XBRL[XB_FOR[qid]][0] if (source == "astra" and qid in XB_FOR) else None
            res = V.verify(fb["question"], a, doc, supplied, facts)
            cited = " | ".join(f"p{c['page']}: {T.norm(c['quote'])[:80]}" for c in a["citations"]) or "(no quote)"
            ans_txt = a["answer"] or "(insufficient information)"
        rows.append({"id": iid, "qid": qid, "doc": doc, "source": source, "kind": kind, "prior_grade": prior,
                     "question": fb["question"], "answer": ans_txt, "cited": cited, "verdict": res["verdict"],
                     "rules": {k: list(v) for k, v in res["rules"].items()}, "reason": res["reason"],
                     "feedback": res["feedback"]})
        print(f"{iid} {qid} {source:20s} {kind:22s} -> {res['verdict']:8s} | {res['reason'][:110]}", flush=True)
    (HERE / "out/testset_verdicts.json").write_text(json.dumps(rows, indent=1, ensure_ascii=False), encoding="utf-8")
    return rows


if __name__ == "__main__":
    run()
