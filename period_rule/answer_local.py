"""Ask local Ollama models to answer the FinanceBench question from the filing's full XBRL fact list.
Used only to find a REAL wrong answer (no seeding). Output: period_rule/out/answers_local.jsonl"""
import json
import subprocess
import sys
import time
from pathlib import Path

import ollama

sys.path.insert(0, str(Path(__file__).parent))
from rule import ROOT, fb_question, load_facts  # noqa: E402

Q = fb_question("01487")  # FinanceBench 01487 (J&J)
FACTS = load_facts(ROOT / "data/raw/edgar/jnj_2023q2/companyfacts.json", "0000200406-23-000082")
OUT = Path(__file__).parent / "out/answers_local.jsonl"

PROMPT = """You are a financial analyst. Below are all XBRL facts filed in Johnson & Johnson's 10-Q for the quarter ended July 2, 2023 (id | concept | period start..end | value).

{facts}

Question: {q}
Show the figures you used with their fact ids and the calculation in at most three short lines, then give the final answer on the last line as: FINAL ANSWER: <answer>"""


def gpu_temp():
    try:
        return int(subprocess.run(["nvidia-smi", "--query-gpu=temperature.gpu", "--format=csv,noheader"],
                                  capture_output=True, text=True).stdout.strip())
    except Exception:
        return 0


def main(models):
    OUT.parent.mkdir(exist_ok=True)
    text = PROMPT.format(facts="\n".join(f.line() for f in FACTS), q=Q)
    for m in models:
        while gpu_temp() > 65:
            time.sleep(20)
        t = time.time()
        opts = {"num_ctx": 16384, "temperature": 0}
        kw = {"think": False} if m.startswith("qwen3") else {}
        r = ollama.chat(model=m, messages=[{"role": "user", "content": text}], options=opts, **kw)
        ans = r["message"]["content"]
        rec = {"model": m, "answer": ans, "wall_s": round(time.time() - t, 1)}
        with OUT.open("a", encoding="utf-8") as f:
            f.write(json.dumps(rec) + "\n")
        print("=" * 20, m, rec["wall_s"], "s\n", ans[-700:], flush=True)
        time.sleep(30)


if __name__ == "__main__":
    main(sys.argv[1:] or ["qwen2.5:7b", "llama3.1:8b", "mistral:7b", "qwen3:8b"])
