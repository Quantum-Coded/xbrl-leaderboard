"""Second filing for the worked example (Pfizer 10-Q, Q2 2023, FinanceBench question 00724). Same verifier, rule,
prompt shape, Mellea strategy and budget as verify_ivr.py (which runs J&J); the only differences are:
  - facts come from the filing's Inline XBRL (1,708 facts, with dimension members), and
  - because 1,708 facts do not fit Qwen3-8B's context, the verifier sees the result of a keyword search over the
    WHOLE filing (rule.search: every period of each matching concept, so 3-month and 6-month facts both appear).
Output: period_rule/out/ivr_runs_pfizer.jsonl ; local answers: period_rule/out/answers_local_pfizer.jsonl
"""
import json
import subprocess
import sys
import time
from pathlib import Path

import ollama
from mellea import start_session
from mellea.backends import ModelOption
from mellea.core import ValidationResult
from mellea.stdlib.context import ChatContext
from mellea.stdlib.requirements import check as mcheck
from mellea.stdlib.sampling import MultiTurnStrategy

sys.path.insert(0, str(Path(__file__).parent))
import rule  # noqa: E402
from ixbrl import load_ixbrl  # noqa: E402
from verify_ivr import Verdict  # noqa: E402

HERE = Path(__file__).parent
FACTS = load_ixbrl(rule.ROOT / "data/raw/edgar/pfizer_2023q2/pfe-20230702.html")
BYID = {f.id: f for f in FACTS}
Q = rule.fb_question("00724")  # FinanceBench 00724 (Pfizer)
GOLD = "Developed Rest of the World"
SHOWN = rule.search(Q, FACTS)
# expert-cited page (10-Q p.37): three-month regional revenues (both years) and their % change
EXPERT_IDS = {f.id for f in FACTS if "StatementGeographicalAxis" in f.concept
              and f.concept.split(" ")[0] in ("Revenues", "PercentageChangeInRevenue") and f.kind.startswith("quarter")}
CASES = {}


def line(f):
    per = f"{f.start}..{f.end}" if f.start else f"instant {f.end}"
    val = f"{f.value:,.0f}" if abs(f.value) >= 1000 else f"{f.value:g}"
    return f"{f.id} | {f.concept} | {per} | {val} {f.unit}"

ANSWER_PROMPT = """You are a financial analyst. Below are XBRL facts from Pfizer's 10-Q for the quarter ended July 2, 2023, found by searching the filing (id | concept | period start..end | value).

{facts}

Question: {q}
Show the figures you used with their fact ids and the calculation in at most three short lines, then give the final answer on the last line as: FINAL ANSWER: <answer>"""

PROMPT = """You check another analyst's answer against the company's filing. Below are XBRL facts from Pfizer's 10-Q for the quarter ended July 2, 2023, found by searching the whole filing (id | concept | period start..end | value).

{{facts}}

Question: {{question}}
Analyst's answer: {{answer}}

Find the facts needed to answer the question yourself. Cite each one as concept, start date, end date and value, exactly as listed. Show the calculation, and decide whether the analyst's final answer is CORRECT or WRONG. If the facts needed are not in the filing, answer NO_EVIDENCE with an empty facts list. Reply as JSON with keys facts, calculation, verdict, reason."""


def gpu_ok():
    while True:
        t = subprocess.run(["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader"],
                           capture_output=True, text=True).stdout.strip()
        if not t or int(t) <= 65:
            return
        time.sleep(20)


def answer_local(models):
    out = HERE / "out/answers_local_pfizer.jsonl"
    text = ANSWER_PROMPT.format(facts="\n".join(line(f) for f in SHOWN), q=Q)
    for m in models:
        gpu_ok()
        t = time.time()
        r = ollama.chat(model=m, messages=[{"role": "user", "content": text}],
                        options={"num_ctx": 16384, "temperature": 0}, **({"think": False} if m.startswith("qwen3") else {}))
        rec = {"model": m, "answer": r["message"]["content"], "wall_s": round(time.time() - t, 1)}
        with out.open("a", encoding="utf-8") as f:
            f.write(json.dumps(rec) + "\n")
        print("=" * 20, m, rec["wall_s"], "s\n", rec["answer"][-600:], flush=True)
        time.sleep(30)


def resolve_citations(cited):
    ids, bad = [], []
    for c in cited:
        hit = [f for f in FACTS if f.concept == c.concept and (f.start or "") == c.start and f.end == c.end]
        if not hit:
            bad.append(f"{c.concept} {c.start}..{c.end} is not a fact in this filing")
        elif all(abs(hit[0].value - c.value * s) > 0.005 * max(abs(hit[0].value), 1) for s in (1, 1e6)):
            bad.append(f"{c.concept} {c.start}..{c.end} has filed value {hit[0].value:,.0f}, not {c.value:,.0f}")
        else:
            ids.append(hit[0].id)
    return ids, ("; ".join(bad) + ". Cite facts exactly as listed.") if bad else ""


def rule_validator(arm, log):
    generic = "Your answer did not pass verification. Try again."

    def fn(ctx):
        try:
            v = Verdict.model_validate_json(str(ctx.last_output().value))
        except Exception as e:
            log.append({"rule": "PARSE_ERROR", "msg": str(e)[:200]})
            return ValidationResult(False, reason="Your reply was not valid JSON with the required keys.")
        ids, unknown = resolve_citations(v.facts)
        if unknown:
            log.append({"rule": "FAIL_GROUNDING", "msg": unknown})
            return ValidationResult(False, reason=unknown if arm == "rule" else generic)
        if v.verdict == "NO_EVIDENCE" and not ids:
            periods = rule.resolve_question_periods(Q, FACTS)
            wanted = {(p.start, p.end) for p in periods.values()}
            n = sum((f.start, f.end) in wanted for f in SHOWN)
            status, msg = ("PASS", "no evidence claimed and none exists") if n == 0 else (
                "FAIL", f"You said there is no evidence, but {n} of the listed facts have the requested periods ("
                        + "; ".join(p.text() for p in periods.values()) + "). Look among them.")
        else:
            status, msg, _ = rule.check(Q, ids, FACTS)
        log.append({"rule": status, "msg": msg})
        if status == "PASS" or (status == "ABSTAIN" and "No matching evidence" in msg):
            return ValidationResult(True)
        return ValidationResult(False, reason=msg if arm == "rule" else generic)
    return fn


def score(case, raw):
    try:
        v = Verdict.model_validate_json(raw)
    except Exception:
        return {"verdict": "UNPARSED", "verdict_right": False, "evidence_matches_expert_page": False}
    right = {"CORRECT": case["answer_correct"], "WRONG": not case["answer_correct"]}.get(v.verdict, False)
    ids, _ = resolve_citations(v.facts)
    return {"verdict": v.verdict, "verdict_right": right, "cited": ids,
            "evidence_matches_expert_page": bool(ids) and set(ids) <= EXPERT_IDS}


def run(case_id, arm, model="qwen3:8b", think=False, budget=3):
    case = CASES[case_id]
    log = []
    m = start_session("ollama", model, ctx=ChatContext(),
                      model_options={ModelOption.THINKING: think, ModelOption.TEMPERATURE: 0.0,
                                     ModelOption.SEED: 0, ModelOption.CONTEXT_WINDOW: 16384})
    t = time.time()
    r = m.instruct(PROMPT, user_variables={"facts": "\n".join(line(f) for f in SHOWN), "question": Q,
                                            "answer": case["answer"]},
                   requirements=[mcheck("cited facts must have the requested period", validation_fn=rule_validator(arm, log))],
                   strategy=MultiTurnStrategy(loop_budget=budget), format=Verdict, return_sampling_results=True)
    gens = [str(g.value) for g in r.sample_generations]
    rec = {"case": case_id, "answer_source": case["source"], "answer_correct": case["answer_correct"], "arm": arm,
           "model": model, "think": think, "budget": budget, "attempts": len(gens), "success": r.success,
           "rule_log": log, "outputs": gens, "first": score(case, gens[0]), "final": score(case, gens[-1]),
           "wall_s": round(time.time() - t, 1)}
    with (HERE / "out/ivr_runs_pfizer.jsonl").open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec) + "\n")
    print(f"{case_id:16s} {arm:7s} think={think} attempts={rec['attempts']} rules={[x['rule'] for x in log]} "
          f"first={rec['first']['verdict']}/{rec['first']['verdict_right']} final={rec['final']['verdict']}/"
          f"{rec['final']['verdict_right']} evid={rec['final']['evidence_matches_expert_page']} {rec['wall_s']}s", flush=True)


if __name__ == "__main__":
    if sys.argv[1] == "answer":
        answer_local(sys.argv[2].split(","))
        sys.exit()
    # cases: wrong answers picked from answers_local_pfizer.jsonl, correct answer from the FinanceBench GPT-5.6 run
    loc = {json.loads(l)["model"]: json.loads(l)["answer"]
           for l in (HERE / "out/answers_local_pfizer.jsonl").read_text(encoding="utf-8").splitlines()}
    for spec in sys.argv[2].split(","):  # e.g. mistral:7b=wrong
        name, label = spec.split("=")
        CASES[f"{name}"] = {"answer": loc[name], "answer_correct": label == "right", "source": f"{name} (local)"}
    gpt = next(json.loads(l)["answer_text"] for l in
               (rule.ROOT / "results/financebench_check/codex_gpt-5.6-terra.jsonl").read_text(encoding="utf-8").splitlines()
               if json.loads(l)["financebench_id"].endswith("00724"))
    CASES["gpt56_correct"] = {"answer": gpt, "answer_correct": True, "source": "GPT-5.6 (FinanceBench run)"}
    think = len(sys.argv) > 3 and sys.argv[3] == "think"
    for c in list(CASES):
        for a in ("generic", "rule"):
            gpu_ok()
            run(c, a, think=think)
            time.sleep(30)
