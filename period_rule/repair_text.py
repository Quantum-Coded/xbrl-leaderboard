"""Repair saved Astra answers with a small local model in Mellea (round 2, 13-14 Dec; milestone 1, 15 Dec).
Start: Astra's saved answer and the verifier's verdict on it (verifier.verify: rules G, Y, P). Only answers that FAIL are
repaired. A small model gets the SAME instructions Astra got (common prompt of the Phase 1B report), the SAME supplied
pages, the original answer, and feedback; Mellea MultiTurnStrategy, loop_budget=3, temperature 0, seed 0.
The arms differ only in the feedback text:
  generic: "The previous answer did not pass verification. Try again."
  rule   : the verifier's message (period mapping from the full filing, required figures, line item).
Each final answer is scored three ways: agrees with the reference answer (ref_ok), is supported by the filing
(filing_ok), and cites the right passage (facts_ok).
Usage: repair_text.py <model> [qids] [out.jsonl]      Output: period_rule/out/<out.jsonl>
"""
import json
import re
import subprocess
import sys
import time
from pathlib import Path
from typing import Literal

import pydantic
from mellea import start_session
from mellea.backends import ModelOption
from mellea.core import ValidationResult
from mellea.stdlib.context import ChatContext
from mellea.stdlib.requirements import check as mcheck
from mellea.stdlib.sampling import MultiTurnStrategy

sys.path.insert(0, str(Path(__file__).parent))
import text_rules as T  # noqa: E402
import verifier as V  # noqa: E402

HERE = Path(__file__).parent
# hand-transcribed answers (round 2) take precedence over the PDF parse for the same question
ASTRA = {**json.loads((HERE / "astra150.json").read_text(encoding="utf-8")),
         **{k: v for k, v in json.loads((HERE / "astra_saved.json").read_text(encoding="utf-8")).items()
            if not k.startswith("_")}}
OUT = HERE / "out/repair_text_runs.jsonl"
GENERIC = "The previous answer did not pass verification. Try again."

# The common instructions come from Dr. Liu's unpublished Phase 1B report, so they are kept in a local, untracked file.
_CP = Path(__file__).with_name("common_prompt.local.txt")
COMMON = _CP.read_text(encoding="utf-8") if _CP.exists() else sys.exit(f"missing {_CP.name}: ask the authors for it")


class Cit(pydantic.BaseModel):
    concept: str
    period: str
    value: str
    unit: str
    quote: str
    page: int


class Ans(pydantic.BaseModel):
    status: Literal["answered", "insufficient_information"]
    answer: str
    unit: str
    explanation: str
    citations: list[Cit]


PROMPT = """{{common}}

Supplied filing pages ({{doc}}):
{{pages}}

Question: {{question}}

A previous answer to this question was:
{{previous}}

A verifier checked that answer and returned:
{{feedback}}

Write a corrected answer. Reply as JSON with keys status (answered or insufficient_information), answer, unit, explanation, citations (each with concept, period, value, unit, quote, page)."""

# per question: agrees with the reference answer (ref_ok), supported by the filing (filing_ok), right passage cited
def _q(a):
    return " ".join(T.norm(c.quote).lower() for c in a.citations)


def _labels_ok(a):
    """Filing support also needs the right period: the company's fiscal 2022 must not be called "fiscal 2023" (that
    label is only the outlook) unless the year-of-period-end mapping is stated."""
    t = a.answer + " " + a.explanation
    wrong = re.search(r"fiscal (?:year (?:of )?)?2023|full fiscal year 2023", t, re.I)
    mapped = re.search(r"January 28, 2023|fifty-two|52 weeks", t, re.I)
    return not wrong or bool(mapped)


def _no_wrong_period(a):
    """The right-passage check also fails if an outlook (guidance) passage is cited as evidence for an actual."""
    return not any(re.search(r"\boutlook\b|plans to", c.quote + " " + c.period, re.I) for c in a.citations)


SCORE = {
    "00605": {"ref_ok": lambda a: _num(a.answer) is not None and abs(_num(a.answer) - 36.46) <= 0.6,
              "filing_ok": lambda a: _num(a.answer) is not None and abs(_num(a.answer) - 36.46) <= 0.6,
              "facts_ok": lambda a: {"328.1", "900.0"} <= {c.value.replace("$", "").replace(" million", "") for c in a.citations}},
    "00601": {"ref_ok": lambda a: all(k in (a.answer + a.explanation).lower() for k in ("marketing", "incentive")),
              "filing_ok": lambda a: all(k in (a.answer + a.explanation).lower() for k in ("marketing", "incentive")),
              "facts_ok": lambda a: "lower marketing expenses and leverage of incentive" in _q(a)},
    "00603": {"ref_ok": lambda a: "new stores" in (a.answer + " " + a.explanation).lower(),
              "filing_ok": lambda a: "new stores" in (a.answer + " " + a.explanation).lower(),
              "facts_ok": lambda a: "increase was primarily due to the opening of 47 new stores" in _q(a)},
    # the reference says wages increased; the filing supports only "store payroll and benefits" increased
    "00606": {"ref_ok": lambda a: "increas" in a.answer.lower(),
              "filing_ok": lambda a: "increas" in a.answer.lower() and bool(
                  re.search(r"payroll and benefits|not (?:reported )?separately", a.answer + " " + a.explanation, re.I)),
              "facts_ok": lambda a: "payroll and benefits" in _q(a)},
}


def _num(s):
    m = re.search(r"-?\d+(?:\.\d+)?", s or "")
    return float(m.group()) if m else None


for _s in SCORE.values():  # apply the period checks to every question's scorer
    _r, _f, _c = _s["ref_ok"], _s["filing_ok"], _s["facts_ok"]
    # only an answer can agree with the reference or be supported by the filing; an abstention is neither
    _s["ref_ok"] = (lambda r: lambda a: a.status == "answered" and r(a))(_r)
    _s["filing_ok"] = (lambda f: lambda a: a.status == "answered" and f(a) and _labels_ok(a))(_f)
    _s["facts_ok"] = (lambda c: lambda a: c(a) and _no_wrong_period(a))(_c)


def pages_text(a):
    pages = T.load_pages(a["doc"])
    return "\n\n".join(f"[page index {i}]\n{pages[i]}" for i in a["supplied"])


def previous(a):
    return json.dumps({k: a[k] for k in ("status", "answer", "explanation", "citations")}, ensure_ascii=False)


def run(qid, arm, model, budget=3):
    a = ASTRA[qid]
    r0 = V.verify(a["question"], a, a["doc"], a["supplied"])
    st0, msg0 = r0["verdict"], r0["feedback"]
    log = []

    def fn(ctx):
        raw = str(ctx.last_output().value)
        try:
            v = Ans.model_validate_json(raw)
        except Exception as e:
            log.append({"rule": "PARSE_ERROR", "msg": str(e)[:200]})
            return ValidationResult(False, reason="Your reply was not valid JSON with the required keys.")
        res = V.verify(a["question"], v.model_dump(), a["doc"], a["supplied"])
        st, msg = res["verdict"], res["feedback"] or res["reason"]
        log.append({"rule": st, "msg": msg})
        if st == "PASS":
            return ValidationResult(True)
        return ValidationResult(False, reason=msg if arm == "rule" else GENERIC)

    opts = {ModelOption.TEMPERATURE: 0.0, ModelOption.SEED: 0, ModelOption.CONTEXT_WINDOW: 16384}
    if model.startswith("qwen3"):
        opts[ModelOption.THINKING] = False
    m = start_session("ollama", model, ctx=ChatContext(), timeout=None, model_options=opts)
    t = time.time()
    r = m.instruct(PROMPT, user_variables={"common": COMMON, "doc": a["doc"], "pages": pages_text(a),
                                            "question": a["question"], "previous": previous(a),
                                            "feedback": msg0 if arm == "rule" else GENERIC},
                   requirements=[mcheck("the answer must pass the verifier's rules", validation_fn=fn)],
                   strategy=MultiTurnStrategy(loop_budget=budget), format=Ans, return_sampling_results=True)
    gens = [str(g.value) for g in r.sample_generations]
    scored = []
    for g in gens:
        try:
            v = Ans.model_validate_json(g)
            scored.append({"status": v.status, "answer": v.answer, "ref_ok": SCORE[qid]["ref_ok"](v),
                           "filing_ok": SCORE[qid]["filing_ok"](v), "facts_ok": SCORE[qid]["facts_ok"](v),
                           "cited": [f"p{c.page}: {c.quote[:90]}" for c in v.citations]})
        except Exception:
            scored.append({"status": "UNPARSED", "ref_ok": False, "filing_ok": False, "facts_ok": False})
    rec = {"qid": qid, "model": model, "arm": arm, "budget": budget, "original_verdict": st0, "original_reason": msg0,
           "attempts": len(gens), "success": r.success, "rule_log": log, "scored": scored, "outputs": gens,
           "wall_s": round(time.time() - t, 1)}
    with OUT.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    last = scored[-1]
    print(f"{qid} {model} {arm:7s} rules={[x['rule'] for x in log]} final: {last['status']} "
          f"ref_ok={last['ref_ok']} filing_ok={last['filing_ok']} facts_ok={last['facts_ok']} | {str(last.get('answer'))[:70]} {rec['wall_s']}s",
          flush=True)


def ready():
    while True:
        b = subprocess.run(["powershell", "-NoProfile", "-Command", "(Get-CimInstance Win32_Battery).BatteryStatus"],
                           capture_output=True, text=True).stdout.strip()
        t = subprocess.run(["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader"],
                           capture_output=True, text=True).stdout.strip()
        if b in ("", "2") and (not t or int(t) <= 65):
            return
        print(f"waiting: battery={b} gpu={t}C", flush=True)
        time.sleep(60)


if __name__ == "__main__":
    model = sys.argv[1]
    qids = sys.argv[2].split(",") if len(sys.argv) > 2 else ["00601", "00603", "00605", "00606"]
    if len(sys.argv) > 3:
        OUT = HERE / "out" / sys.argv[3]
    for q in qids:
        for arm in ("generic", "rule"):
            ready()
            run(q, arm, model)
            time.sleep(20)
