"""Recompute the per-attempt scores (ref_ok, filing_ok, facts_ok) of a repair log from its saved outputs.
No model is run; the verifier's verdicts (rule_log) are left as they were logged."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import repair_text as R
p = Path(sys.argv[1]); out = []
for l in p.open(encoding="utf-8"):
    r = json.loads(l); sc = []
    for g in r["outputs"]:
        try:
            v = R.Ans.model_validate_json(g)
        except Exception:
            sc.append({"status": "UNPARSED", "ref_ok": False, "filing_ok": False, "facts_ok": False}); continue
        S = R.SCORE[r["qid"]]
        sc.append({"status": v.status, "answer": v.answer, "ref_ok": S["ref_ok"](v), "filing_ok": S["filing_ok"](v),
                   "facts_ok": S["facts_ok"](v), "cited": [f"p{c.page}: {c.quote[:90]}" for c in v.citations]})
    r["scored"] = sc; out.append(r)
    print(r["qid"], r["model"], r["arm"], [x["rule"] for x in r["rule_log"]],
          [(s["status"][:6], s["ref_ok"], s["filing_ok"], s["facts_ok"]) for s in sc])
p.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in out), encoding="utf-8")
