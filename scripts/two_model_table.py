"""Two-model end-to-end comparison table (Prof. Liu, 3 Dec 2026): two models, the same FinCL items,
accuracy + latency + peak GPU memory, all from the same profiled run.

    python -I scripts/two_model_table.py [--a qwen2.5-3b] [--b qwen2.5-7b] [--machine rtx-4050-laptop-gpu]

Reads results/profile/<machine>/<model>__<track>__n484.json (written by scripts/run_two_model.sh) and
  1. rescores every saved answer with the project scorer and asserts it equals the profiler's own score;
  2. adds a 95% bootstrap interval per row and a paired bootstrap for model B minus model A;
  3. counts how often the gold concept is among the Search candidates (coverage, model-independent);
  4. compares every answer with the earlier full run in results/generations/ (same model files,
     earlier Ollama version) and reports how many are identical.
Writes results/two_model/<machine>.json, a Markdown table next to it, proposal/two_model_table.tex and
proposal/two_model_numbers.tex (one LaTeX macro per number the writeup quotes).
"""
import argparse
import json
import statistics
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from fineval import data, scorers  # noqa: E402
from fineval.stats import bootstrap_ci, paired_bootstrap  # noqa: E402

TRACKS = {"closed": "No tools", "tools_noorac": "Search"}
LABELS = {"qwen2.5-3b": "Qwen2.5-3B", "qwen2.5-7b": "Qwen2.5-7B", "llama3.1-8b": "Llama-3.1-8B"}


def gold_map():
    return {i["uid"]: i["gold"] for i in data.items("concept_tagging")
            if i["primary"] and i["subset"] == "fincl_subset"}


def summarise(prof: dict, gold: dict) -> dict:
    """One table row from one profile file: rescored accuracy with CI, latency, memory."""
    rows = prof["per_item"]
    correct = []
    for r in rows:
        c = scorers.concept_exact(r["answer"], gold[r["uid"]])["exact"]
        assert c == r["exact"], f"rescore differs from profiler on {r['uid']}"
        correct.append(c)
    lat = [r["wall_s"] for r in rows]
    s = prof["summary"]
    lo, hi = bootstrap_ci(correct)
    return {"n": len(rows), "correct": int(sum(correct)), "accuracy": sum(correct) / len(rows),
            "ci95": [lo, hi], "per_item_correct": correct,
            "latency_median_s": statistics.median(lat), "latency_mean_s": statistics.mean(lat),
            "model_mib": s["memory_peak_mib"]["ollama_size_mib"],
            "gpu_peak_mib": s["gpu_peak_minus_baseline_mib"],       # above idle, as on the page
            "gpu_peak_total_mib": s["memory_peak_mib"]["gpu_used_mib"],
            "gpu_peak_temp_c": s["memory_peak_mib"]["gpu_temp_c"],
            "prompt_tokens_median": s["prompt_tokens_median"],
            "ollama_version": prof["ollama_version"], "started": prof["started"],
            "on_ac_power": prof["on_ac_power"]}


def coverage(model: str, uids: list, gold: dict) -> int:
    """Items whose gold concept is among the saved Search candidates (same BM25, any model)."""
    p = ROOT / "results" / "generations" / f"{model}__concept_tagging__tools_noorac__s0.jsonl"
    cands = {}
    for line in p.read_text(encoding="utf-8").splitlines():
        g = json.loads(line)
        cands[g["uid"]] = g["tool_log"]["candidates"]
    return sum(any(c in cands[u] for c in gold[u]["concepts"]) for u in uids)


def compare_earlier(model: str, track: str, prof: dict, gold: dict) -> dict:
    p = ROOT / "results" / "generations" / f"{model}__concept_tagging__{track}__s0.jsonl"
    old = {}
    for line in p.read_text(encoding="utf-8").splitlines():
        g = json.loads(line)
        old[g["uid"]] = g["output"]
    rows = prof["per_item"]
    same = sum(scorers.parse_concept(old[r["uid"]]) == scorers.parse_concept(r["answer"]) for r in rows)
    old_correct = sum(scorers.concept_exact(old[r["uid"]], gold[r["uid"]])["exact"] for r in rows)
    return {"identical_answers": same, "earlier_correct": int(old_correct)}


def build(a: str, b: str, machine: str) -> dict:
    gold = gold_map()
    prof_dir = ROOT / "results" / "profile" / machine
    out = {"machine": machine, "models": [a, b], "rows": [], "paired": {}}
    for track, label in TRACKS.items():
        per = {}
        for m in (a, b):
            prof = json.loads((prof_dir / f"{m}__{track}__n484.json").read_text(encoding="utf-8"))
            row = summarise(prof, gold)
            row.update(model=m, track=track, setting=label, **compare_earlier(m, track, prof, gold))
            if track == "tools_noorac":
                row["coverage"] = coverage(m, [r["uid"] for r in prof["per_item"]], gold)
            per[m] = row
            out["rows"].append(row)
        assert [r["uid"] for r in json.loads((prof_dir / f"{a}__{track}__n484.json").read_text())["per_item"]] == \
               [r["uid"] for r in json.loads((prof_dir / f"{b}__{track}__n484.json").read_text())["per_item"]]
        pb = paired_bootstrap(per[a]["per_item_correct"], per[b]["per_item_correct"])
        out["paired"][track] = {"diff": pb["diff"], "ci95": list(pb["ci"]), "p_not_better": pb["p_not_better"]}
    return out


def markdown(res: dict) -> str:
    lines = ["| Model | Setting | Correct of 484 | Accuracy (95% CI) | Median s / question | Model in GPU memory (MiB) | GPU peak above idle (MiB) |",
             "|---|---|---|---|---|---|---|"]
    for r in res["rows"]:
        lines.append(f"| {LABELS.get(r['model'], r['model'])} | {r['setting']} | {r['correct']} | "
                     f"{100 * r['accuracy']:.1f}% ({100 * r['ci95'][0]:.1f}–{100 * r['ci95'][1]:.1f}) | "
                     f"{r['latency_median_s']:.2f} | {r['model_mib']:,} | {r['gpu_peak_mib']:,} |")
    return "\n".join(lines) + "\n"


def latex(res: dict) -> str:
    body = []
    for r in res["rows"]:
        body.append(f"{LABELS.get(r['model'], r['model'])} & {r['setting']} & {r['correct']} & "
                    f"{100 * r['accuracy']:.1f}\\% ({100 * r['ci95'][0]:.1f}--{100 * r['ci95'][1]:.1f}) & "
                    f"{r['latency_median_s']:.2f} & {r['model_mib']:,} & {r['gpu_peak_mib']:,} \\\\")
    return ("% Generated by scripts/two_model_table.py; do not edit by hand.\n"
            "\\begin{tabular}{llrlrrr}\n\\toprule\n"
            "Model & Setting & Correct & Accuracy (95\\% CI) & Median s & Model MiB & GPU peak above idle MiB \\\\\n"
            "\\midrule\n" + "\n".join(body) + "\n\\bottomrule\n\\end{tabular}\n")


def macros(res: dict) -> str:
    """LaTeX macros for every number the writeup quotes, e.g. \\SevenSearchCorrect."""
    tag = {"qwen2.5-3b": "Three", "qwen2.5-7b": "Seven", "closed": "Closed", "tools_noorac": "Search"}
    out = ["% Generated by scripts/two_model_table.py; do not edit by hand."]

    def m(name, val):
        out.append(f"\\newcommand{{\\{name}}}{{{val}}}")
    for r in res["rows"]:
        k = tag.get(r["model"], "X") + tag[r["track"]]
        m(k + "Correct", r["correct"])
        m(k + "Acc", f"{100 * r['accuracy']:.1f}\\%")
        m(k + "Lo", f"{100 * r['ci95'][0]:.1f}")
        m(k + "Hi", f"{100 * r['ci95'][1]:.1f}")
        m(k + "Lat", f"{r['latency_median_s']:.2f}")
        m(k + "ModelMiB", f"{r['model_mib']:,}")
        m(k + "PeakMiB", f"{r['gpu_peak_mib']:,}")
        m(k + "Tokens", f"{r['prompt_tokens_median']:,.0f}")
        m(k + "Same", r["identical_answers"])
        m(k + "Earlier", r["earlier_correct"])
        m(k + "Temp", r["gpu_peak_temp_c"])
        if "coverage" in r:
            m(k + "Cov", r["coverage"])
            m(k + "CovPct", f"{100 * r['coverage'] / r['n']:.1f}\\%")
            m(k + "Sel", f"{100 * r['correct'] / r['coverage']:.1f}\\%")
    for t, p in res["paired"].items():
        k = tag[t]
        m("Diff" + k, f"{100 * p['diff']:+.1f}")
        m("Diff" + k + "Lo", f"{100 * p['ci95'][0]:+.1f}")
        m("Diff" + k + "Hi", f"{100 * p['ci95'][1]:+.1f}")
    m("OllamaVersion", res["rows"][0]["ollama_version"])
    m("NItems", res["rows"][0]["n"])
    return "\n".join(out) + "\n"


TEX = {"\\": r"\textbackslash{}", "{": r"\{", "}": r"\}", "$": r"\$", "&": r"\&", "#": r"\#", "_": r"\_",
       "%": r"\%", "~": r"\textasciitilde{}", "^": r"\textasciicircum{}", "—": "--", "–": "--"}


def tex(s: str) -> str:
    return "".join(TEX.get(ch, ch) for ch in s)


def examples_tex() -> str:
    """The page's worked examples (scripts/build_demo.py picks them), as LaTeX for the writeup."""
    sys.path.insert(0, str(ROOT / "scripts"))
    import build_demo
    test = {i["uid"]: i for i in build_demo.load_jsonl(ROOT / "data/v1/test/concept_tagging.jsonl")}
    fincl = [i for i in test.values() if i["subset"] == "fincl_subset" and i["primary"]]
    tm = build_demo.two_model(test, fincl, [])
    out = ["% Generated by scripts/two_model_table.py from build_demo.two_model(); do not edit by hand."]
    for k, x in enumerate(tm["examples"], 1):
        cands = ", ".join('"' + tex(c) + '"' for c in x["candidates_shown"])
        ans = "\n".join(r"\item " + a["model"] + r": \texttt{" + tex(a["pred"] or "(none)") + r"} --- \textbf{"
                        + ("correct" if a["verdict"] == "pass" else "wrong") + "}"
                        + ("" if a["in_candidates"] else " (not one of the candidates)") for a in x["answers"])
        n = x["candidates_total"]
        rank = f"yes, at position {x['gold_rank']} of {n}" if x["gold_rank"] else f"no (not among the {n})"
        out += [r"\textbf{Example " + str(k) + ".}",
                r"\begin{shaded}\footnotesize\ttfamily\raggedright",
                "Input Query: " + tex(x["query"]) + r"\\",
                "Candidate Tags: [" + cands + r", \textit{\dots{} " + str(n) + " in all}]",
                r"\end{shaded}",
                r"\vspace{-6pt}",
                r"{\small Correct concept: \texttt{" + tex(x["gold"]) + "}. In the candidates: " + rank + ". Answers:",
                r"\begin{itemize}", ans, r"\end{itemize}",
                r"\emph{Why:} " + tex(x["why"]) + "\\par}",
                ""]
    return "\n".join(out) + "\n"


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--a", default="qwen2.5-3b")
    ap.add_argument("--b", default="qwen2.5-7b")
    ap.add_argument("--machine", default="rtx-4050-laptop-gpu")
    args = ap.parse_args(argv)
    res = build(args.a, args.b, args.machine)
    dest = ROOT / "results" / "two_model" / f"{args.machine}.json"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(res, indent=1), encoding="utf-8")
    (dest.with_suffix(".md")).write_text(markdown(res), encoding="utf-8")
    (ROOT / "proposal" / "two_model_table.tex").write_text(latex(res), encoding="utf-8")
    (ROOT / "proposal" / "two_model_numbers.tex").write_text(macros(res), encoding="utf-8")
    (ROOT / "proposal" / "two_model_examples.tex").write_text(examples_tex(), encoding="utf-8")
    print(markdown(res))
    for t, p in res["paired"].items():
        print(f"{TRACKS[t]}: {args.b} minus {args.a} = {100 * p['diff']:+.1f} points "
              f"(95% CI {100 * p['ci95'][0]:+.1f} to {100 * p['ci95'][1]:+.1f})")
    for r in res["rows"]:
        print(f"{r['model']} {r['setting']}: {r['identical_answers']}/{r['n']} answers name the same concept as the earlier run "
              f"(earlier {r['earlier_correct']} correct, now {r['correct']}); Ollama {r['ollama_version']}"
              + (f"; coverage {r['coverage']}/{r['n']}" if "coverage" in r else ""))
    print("wrote", dest.relative_to(ROOT))


if __name__ == "__main__":
    main()
