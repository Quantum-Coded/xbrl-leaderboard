"""Worked example: a small verifier (Qwen3-8B via Ollama) with an executable period rule, run through Mellea's
Instruct-Validate-Repair loop. Same model, same prompt, same retry budget (loop_budget=3) in both arms; only the
feedback text after a failed check differs:
  generic : "Your answer did not pass verification. Try again."
  rule    : the rule's exact mismatch message (cited period vs requested period)
Attempt 1 is identical in both arms (temperature 0) and is reported as the "no feedback" baseline.

Verifier input: the question, the original answer, and every XBRL fact filed in the 10-Q (the full filing's
facts, 375 for J&J Q2 2023). Never the expert answer. Scoring uses the expert-cited page (FinanceBench evidence).
Output: period_rule/out/ivr_runs.jsonl
"""
import json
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
import rule  # noqa: E402

OUT = Path(__file__).parent / "out/ivr_runs.jsonl"
FACTS = rule.load_facts(rule.ROOT / "data/raw/edgar/jnj_2023q2/companyfacts.json", "0000200406-23-000082")
BYID = {f.id: f for f in FACTS}
Q = rule.fb_question("01487")  # FinanceBench 01487 (J&J)
GOLD = "Yes, net earnings as a percent of sales increased from 20% in Q2 of FY2022 to 20.1% in Q2 of FY2023."
# expert-cited page (earnings release p.9): quarter figures, $ millions
EXPERT_VALUES = {5144e6, 25530e6, 4814e6, 24020e6}

CASES = {
    # real wrong answer: Qwen2.5-7B answering from the same facts (period_rule/out/answers_local.jsonl)
    "qwen25_wrong": {"answer_correct": False, "source": "qwen2.5:7b (local)"},
    # real wrong answer: Mistral-7B used 6-month YTD revenue / 4
    "mistral_wrong": {"answer_correct": False, "source": "mistral:7b (local)"},
    # correct answer: Claude Opus 5.5 on FinanceBench (results/financebench_check/claude_opus.jsonl)
    "opus_correct": {"answer_correct": True, "source": "Claude Opus 5.5 (FinanceBench run)"},
}


def load_answers():
    loc = {json.loads(l)["model"]: json.loads(l)["answer"]
           for l in (Path(__file__).parent / "out/answers_local.jsonl").read_text(encoding="utf-8").splitlines()}
    opus = next(json.loads(l)["answer_text"] for l in
                (rule.ROOT / "results/financebench_check/claude_opus.jsonl").read_text(encoding="utf-8").splitlines()
                if json.loads(l)["financebench_id"].endswith("01487"))
    CASES["qwen25_wrong"]["answer"] = loc["qwen2.5:7b"]
    CASES["mistral_wrong"]["answer"] = loc["mistral:7b"]
    CASES["opus_correct"]["answer"] = opus


class Cited(pydantic.BaseModel):
    concept: str
    start: str
    end: str
    value: float


class Verdict(pydantic.BaseModel):
    facts: list[Cited]
    calculation: str
    verdict: Literal["CORRECT", "WRONG", "NO_EVIDENCE"]
    reason: str


PROMPT = """You check another analyst's answer against the company's filing. Below are all XBRL facts filed in Johnson & Johnson's 10-Q for the quarter ended July 2, 2023 (id | concept | period start..end | value).

{{facts}}

Question: {{question}}
Analyst's answer: {{answer}}

Find the facts needed to answer the question yourself. Cite each one as concept, start date, end date and value, exactly as listed. Show the calculation, and decide whether the analyst's final answer is CORRECT or WRONG. If the facts needed are not in the filing, answer NO_EVIDENCE with an empty facts list. Reply as JSON with keys facts, calculation, verdict, reason."""


def rule_validator(arm, log):
    def fn(ctx):
        raw = str(ctx.last_output().value)
        try:
            v = Verdict.model_validate_json(raw)
        except Exception as e:  # malformed output: same message in both arms
            log.append({"rule": "PARSE_ERROR", "msg": str(e)[:200]})
            return ValidationResult(False, reason="Your reply was not valid JSON with the required keys.")
        ids, unknown = resolve_citations(v.facts)
        if unknown:
            log.append({"rule": "FAIL_GROUNDING", "msg": unknown})
            reason = unknown if arm == "rule" else "Your answer did not pass verification. Try again."
            return ValidationResult(False, reason=reason)
        if v.verdict == "NO_EVIDENCE" and not ids:
            periods = rule.resolve_question_periods(Q, FACTS)
            wanted = {(p.start, p.end) for p in periods.values()}
            n = sum((f.start, f.end) in wanted for f in FACTS)
            status, msg = ("PASS", "no evidence claimed and none exists") if n == 0 else (
                "FAIL", f"You said there is no evidence, but the filing has {n} facts with the requested periods ("
                        + "; ".join(p.text() for p in periods.values()) + "). Look among them.")
        else:
            status, msg, _ = rule.check(Q, ids, FACTS)
        log.append({"rule": status, "msg": msg})
        if status == "PASS":
            return ValidationResult(True)
        if status == "ABSTAIN" and "No matching evidence" in msg:
            return ValidationResult(True)  # rule cannot prove a mismatch; the verifier's answer stands
        reason = msg if arm == "rule" else "Your answer did not pass verification. Try again."
        return ValidationResult(False, reason=reason)
    return fn


def resolve_citations(cited):
    """Grounding (FinVerify protocol B): each cited (concept, start, end) must be a fact in this filing and the
    cited value must equal the filed value (0.5%). Returns (fact ids, problem message or '')."""
    ids, bad = [], []
    for c in cited:
        hit = [f for f in FACTS if f.concept == c.concept and (f.start or "") == c.start and f.end == c.end]
        if not hit:
            bad.append(f"{c.concept} {c.start}..{c.end} is not a fact in this filing")
        elif abs(hit[0].value - c.value) > 0.005 * max(abs(hit[0].value), 1) and \
                abs(hit[0].value - c.value * 1e6) > 0.005 * max(abs(hit[0].value), 1):
            bad.append(f"{c.concept} {c.start}..{c.end} has filed value {hit[0].value:,.0f}, not {c.value:,.0f}")
        else:
            ids.append(hit[0].id)
    return ids, ("; ".join(bad) + ". Cite facts exactly as listed.") if bad else ""


def score(case, raw):
    try:
        v = Verdict.model_validate_json(raw)
    except Exception:
        return {"verdict": "UNPARSED", "verdict_right": False, "evidence_matches_expert_page": False}
    right = {"CORRECT": case["answer_correct"], "WRONG": not case["answer_correct"]}.get(v.verdict, False)
    ids, _ = resolve_citations(v.facts)
    vals = {BYID[i].value for i in ids}
    return {"verdict": v.verdict, "verdict_right": right, "cited": ids,
            "evidence_matches_expert_page": bool(vals) and vals <= EXPERT_VALUES and len(vals) == 4}


def run(case_id, arm, model="qwen3:8b", think=False, budget=3, temperature=0.0, seed=0):
    case = CASES[case_id]
    log = []
    m = start_session("ollama", model, ctx=ChatContext(),
                      model_options={ModelOption.THINKING: think, ModelOption.TEMPERATURE: temperature,
                                     ModelOption.SEED: seed, ModelOption.CONTEXT_WINDOW: 16384})
    t = time.time()
    r = m.instruct(PROMPT, user_variables={"facts": "\n".join(f.line() for f in FACTS), "question": Q,
                                            "answer": case["answer"]},
                   requirements=[mcheck("cited facts must have the requested period", validation_fn=rule_validator(arm, log))],
                   strategy=MultiTurnStrategy(loop_budget=budget), format=Verdict, return_sampling_results=True)
    gens = [str(g.value) for g in r.sample_generations]
    rec = {"case": case_id, "answer_source": case["source"], "answer_correct": case["answer_correct"], "arm": arm,
           "model": model, "think": think, "budget": budget, "temperature": temperature, "seed": seed,
           "attempts": len(gens), "success": r.success, "rule_log": log, "outputs": gens,
           "first": score(case, gens[0]), "final": score(case, gens[-1]), "wall_s": round(time.time() - t, 1)}
    with OUT.open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec) + "\n")
    print(f"{case_id:14s} {arm:7s} attempts={rec['attempts']} rules={[x['rule'] for x in log]} "
          f"first={rec['first']['verdict']}/{rec['first']['verdict_right']} final={rec['final']['verdict']}/"
          f"{rec['final']['verdict_right']} evid={rec['final']['evidence_matches_expert_page']} {rec['wall_s']}s", flush=True)
    return rec


if __name__ == "__main__":
    load_answers()
    OUT.parent.mkdir(exist_ok=True)
    cases = sys.argv[1].split(",") if len(sys.argv) > 1 else list(CASES)
    arms = sys.argv[2].split(",") if len(sys.argv) > 2 else ["generic", "rule"]
    think = len(sys.argv) > 3 and sys.argv[3] == "think"
    for c in cases:
        for a in arms:
            while rule_gpu_hot := (lambda: __import__("subprocess").run(
                    ["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader"],
                    capture_output=True, text=True).stdout.strip())():
                if int(rule_gpu_hot) <= 65:
                    break
                time.sleep(20)
            run(c, a, think=think)
            time.sleep(30)
