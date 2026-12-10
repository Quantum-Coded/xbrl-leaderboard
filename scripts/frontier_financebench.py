"""Answer the 150 FinanceBench open-source questions with a frontier workflow, given the evidence pages (oracle setting,
as in the FinanceBench paper), then ask the same session for a self-check.

  GPT:    Codex CLI (ChatGPT login), default model from Codex, read-only sandbox, empty working folder
  Claude: Claude Code CLI (Claude login), no tools, empty working folder

    python -I scripts/frontier_financebench.py --engine codex --limit 1
    python -I scripts/frontier_financebench.py --engine claude --model opus
Writes results/financebench_check/<engine>_<model>.jsonl (local only: FinanceBench is CC-BY-NC; not committed).
"""
import argparse
import json
import os
import re
import subprocess
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data/raw/financebench/data/financebench_open_source.jsonl"
OUT = ROOT / "results/financebench_check"
import shutil  # noqa: E402
CODEX = (os.environ.get("CODEX_EXE") or shutil.which("codex")
         or r"C:\Program Files\WindowsApps\OpenAI.Codex_26.1201.5006.0_x64__2p2nqsd0c76g0\app\resources\codex.exe")


class UsageLimit(RuntimeError):
    """The account's usage limit is reached: stop the whole run instead of failing every question."""
EMPTY = Path(tempfile.gettempdir()) / "fb_empty_dir"

TASK = """You are a financial analyst. Answer the question using only the filing pages below (from {doc}).
Show the figures you used and any calculation in at most three short lines, then give the final answer on the
last line in the form: FINAL ANSWER: <answer>

QUESTION: {q}

=== FILING PAGES ===
{pages}"""

SELF = """Review your answer above against the filing pages. Check every figure you used, the calculation, units and
the period. Reply with CORRECT or WRONG on the first line, then one line of reasons. If WRONG, end with
FINAL ANSWER: <corrected answer>"""


def prompt(row):
    pages = "\n\n".join(f"--- page {e['evidence_page_num'] + 1} ---\n{e.get('evidence_text_full_page') or e['evidence_text']}"
                        for e in row["evidence"])
    return TASK.format(doc=row["doc_name"], q=row["question"], pages=pages)


def run_codex(text, model, resume=None):
    EMPTY.mkdir(exist_ok=True)
    out = EMPTY / f"last_{os.getpid()}_{time.time_ns()}.txt"  # one file per call: a stuck process can hold an old one
    cmd = [CODEX, "exec", "--skip-git-repo-check", "-s", "read-only", "--json", "-o", str(out),
           "-c", 'model_reasoning_effort="medium"']  # pinned so every machine runs the same setting
    if model:
        cmd += ["-m", model]
    cmd += ["resume", resume, "-"] if resume else ["-"]
    p = subprocess.run(cmd, cwd=EMPTY, input=text, capture_output=True, text=True, encoding="utf-8", timeout=900)
    sid = None
    usage = None
    for line in p.stdout.splitlines():
        try:
            ev = json.loads(line)
        except json.JSONDecodeError:
            continue
        sid = sid or ev.get("thread_id") or (ev.get("msg") or {}).get("session_id")
        if ev.get("type") == "turn.completed":
            usage = ev.get("usage")
        if ev.get("type") == "error" and "usage limit" in str(ev.get("message", "")).lower():
            raise UsageLimit(ev["message"])
    answer = out.read_text(encoding="utf-8") if out.exists() else ""
    try:
        out.unlink()
    except OSError:
        pass
    if not answer:
        raise RuntimeError(f"codex returned nothing: {p.stderr[-500:]}")
    return answer, sid, usage


def run_claude(text, model, resume=None):
    EMPTY.mkdir(exist_ok=True)
    cmd = ["claude", "-p", text, "--model", model, "--allowedTools", "", "--output-format", "json"]
    if resume:
        cmd += ["--resume", resume]
    p = subprocess.run(cmd, cwd=EMPTY, capture_output=True, text=True, encoding="utf-8", timeout=900)
    res = json.loads(p.stdout)
    if re.search(r"hit your .{0,20}limit", res.get("result", ""), re.I):  # usage-limit notice, not an answer
        raise UsageLimit(res["result"][:200])
    return res["result"], res["session_id"], {"model": list(res.get("modelUsage", {}))}


def final(text):
    m = re.findall(r"FINAL ANSWER:\s*(.+)", text)
    return m[-1].strip() if m else text.strip().splitlines()[-1] if text.strip() else ""


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", choices=["codex", "claude"], required=True)
    ap.add_argument("--model", default="", help="codex: empty = Codex default; claude: opus/sonnet/haiku")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--data", default=str(DATA), help="path to financebench_open_source.jsonl")
    ap.add_argument("--ids", help="file with the financebench_ids to run, one per line")
    args = ap.parse_args(argv)
    rows = [json.loads(l) for l in Path(args.data).open(encoding="utf-8")]
    if args.ids:
        keep = set(Path(args.ids).read_text().split())
        rows = [r for r in rows if r["financebench_id"] in keep]
    if args.limit:
        rows = rows[:args.limit]
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / f"{args.engine}_{args.model or 'default'}.jsonl"
    done = {json.loads(l)["financebench_id"] for l in path.open(encoding="utf-8")} if path.exists() else set()
    run = run_codex if args.engine == "codex" else run_claude
    for row in rows:
        if row["financebench_id"] in done:
            continue
        t0 = time.time()
        try:
            ans, sid, usage = run(prompt(row), args.model or ("" if args.engine == "codex" else "opus"))
            chk, _, _ = run(SELF, args.model, resume=sid) if sid else ("", None, None)
        except UsageLimit as e:
            print("STOPPED: usage limit reached:", str(e)[:200].encode("ascii", "replace").decode(), flush=True)
            break
        except Exception as e:  # keep going; failures are logged and retried on the next run
            print(row["financebench_id"], "failed:", str(e)[:300].encode("ascii", "replace").decode(), flush=True)
            continue
        rec = {"financebench_id": row["financebench_id"], "engine": args.engine, "model": args.model or "default",
               "answer_text": ans, "final": final(ans), "self_check": chk,
               "self_verdict": (re.search(r"\b(CORRECT|WRONG)\b", chk) or [None, "unclear"])[1 if chk else 0] if chk else "none",
               "self_final": final(chk) if "FINAL ANSWER" in chk else None, "usage": usage,
               "wall_s": round(time.time() - t0, 1)}
        with path.open("a", encoding="utf-8") as f:
            f.write(json.dumps(rec) + "\n")
        print(row["financebench_id"], "|", rec["final"][:80].encode("ascii", "replace").decode(), "| self:",
              rec["self_verdict"], flush=True)


if __name__ == "__main__":
    main()
