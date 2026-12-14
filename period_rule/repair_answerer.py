"""Instruct-Validate-Repair on the model that made the error: the small answerer gets the same prompt it answered
before (question + facts from the filing), its answer's cited fact ids are checked by the period rule, and on a
failure it gets either generic feedback or the rule's exact mismatch message. Same model, prompt, temperature (0)
and budget (loop_budget=3) in both arms. Attempt 1 reproduces the original real error.
Usage: repair_answerer.py pfizer llama3.1:8b   |   repair_answerer.py jnj mistral:7b
Output: period_rule/out/repair_runs.jsonl"""
import json
import re
import subprocess
import sys
import time
from pathlib import Path

from mellea import start_session
from mellea.backends import ModelOption
from mellea.core import ValidationResult
from mellea.stdlib.context import ChatContext
from mellea.stdlib.requirements import check as mcheck
from mellea.stdlib.sampling import MultiTurnStrategy

sys.path.insert(0, str(Path(__file__).parent))
import rule  # noqa: E402
import verify as P  # noqa: E402
import answer_local as J  # noqa: E402

HERE = Path(__file__).parent
SETUPS = {
    "pfizer": {"q": P.Q, "facts": P.FACTS, "pat": r"\bP\d{4}\b", "expert": P.EXPERT_IDS,
               "prompt": P.ANSWER_PROMPT.format(facts="\n".join(P.line(f) for f in P.SHOWN), q=P.Q),
               "gold": "Developed Rest of World"},
    "jnj": {"q": J.Q, "facts": J.FACTS, "pat": r"\bF\d{3}\b",
            "expert": {f.id for f in J.FACTS if (f.concept, f.value) in {("NetIncomeLoss", 5144e6), ("NetIncomeLoss", 4814e6),
                       ("RevenueFromContractWithCustomerExcludingAssessedTax", 25530e6),
                       ("RevenueFromContractWithCustomerExcludingAssessedTax", 24020e6)}},
            "prompt": J.PROMPT.format(facts="\n".join(f.line() for f in J.FACTS), q=J.Q), "gold": "yes"},
}


def final_answer(text):
    m = re.findall(r"FINAL ANSWER:\s*(.+)", text)
    return m[-1].strip() if m else ""


def run(setup, model, arm, budget=3):
    s = SETUPS[setup]
    log = []

    def fn(ctx):
        text = str(ctx.last_output().value)
        ids = list(dict.fromkeys(re.findall(s["pat"], text)))
        status, msg, _ = rule.check(s["q"], ids, s["facts"])
        log.append({"rule": status, "msg": msg, "cited": ids})
        if status == "PASS":
            return ValidationResult(True)
        return ValidationResult(False, reason=msg if arm == "rule" else "Your answer did not pass verification. Try again.")

    m = start_session("ollama", model, ctx=ChatContext(), timeout=None,
                      model_options={ModelOption.TEMPERATURE: 0.0, ModelOption.SEED: 0, ModelOption.CONTEXT_WINDOW: 16384})
    t = time.time()
    r = m.instruct(s["prompt"], requirements=[mcheck("cited facts must have the requested period", validation_fn=fn)],
                   strategy=MultiTurnStrategy(loop_budget=budget), return_sampling_results=True)
    gens = [str(g.value) for g in r.sample_generations]
    finals = [final_answer(g) for g in gens]
    expert_ok = [bool(x["cited"]) and set(x["cited"]) <= s["expert"] for x in log]
    rec = {"setup": setup, "model": model, "arm": arm, "budget": budget, "attempts": len(gens), "success": r.success,
           "rule_log": log, "final_answers": finals, "evidence_on_expert_page": expert_ok, "outputs": gens,
           "wall_s": round(time.time() - t, 1)}
    with (HERE / "out/repair_runs.jsonl").open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec) + "\n")
    print(f"{setup} {model} {arm:7s} rules={[x['rule'] for x in log]} expert_evidence={expert_ok} "
          f"finals={[a[:40] for a in finals]} {rec['wall_s']}s", flush=True)


def on_ac():
    out = subprocess.run(["powershell", "-NoProfile", "-Command", "(Get-CimInstance Win32_Battery).BatteryStatus"],
                         capture_output=True, text=True).stdout.strip()
    return out in ("", "2")


if __name__ == "__main__":
    setup, model = sys.argv[1], sys.argv[2]
    for arm in ("generic", "rule"):
        while not on_ac():
            print("on battery: waiting for AC power", flush=True)
            time.sleep(60)
        P.gpu_ok()
        run(setup, model, arm)
        time.sleep(30)
