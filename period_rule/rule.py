"""Executable period rule: the reporting period of every cited XBRL fact must match the period the question asks for.

Facts come from SEC's XBRL company-facts API (data.sec.gov), filtered to one filing (accession number).
XBRL periods are either instants or durations (start..end, both dates inclusive). A year-to-date fact and a
quarterly fact can share the same end date, so the rule compares the START as well as the END
(see https://www.xbrl.org/dates-in-xbrl/).

Outcomes, following FinVerify's Accept / Reject / Abstain gate (arXiv 2611.20423):
  PASS     every cited fact exists in the filing and has the requested period
  FAIL     a cited fact exists but its period differs from the requested one (a proven mismatch)
  ABSTAIN  the question's period cannot be resolved, a cited fact is not in the filing,
           or the filing has no fact for the cited concept with the requested period
"""
import json
import re
from dataclasses import dataclass
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FINANCEBENCH = ROOT / "data/raw/financebench/data/financebench_open_source.jsonl"


def fb_question(qid):
    """Question text of FinanceBench item <qid> (last 5 digits of financebench_id), read from the local copy:
    FinanceBench is CC BY-NC, so its text is not stored in this repository."""
    import json
    with FINANCEBENCH.open(encoding="utf-8") as f:
        for line in f:
            row = json.loads(line)
            if row["financebench_id"].endswith(qid):
                return row["question"]
    raise KeyError(qid)


@dataclass
class Fact:
    id: str
    concept: str
    label: str
    start: str | None
    end: str
    value: float
    unit: str

    @property
    def days(self):
        if not self.start:
            return 0
        return (date.fromisoformat(self.end) - date.fromisoformat(self.start)).days + 1

    @property
    def kind(self):
        return period_kind(self.start, self.end)

    def line(self):
        per = f"{self.start}..{self.end}" if self.start else f"instant {self.end}"
        return f"{self.id} | {self.concept} | {per} | {self.value:,.0f} {self.unit}"


def period_kind(start, end):
    if not start:
        return "instant"
    d = (date.fromisoformat(end) - date.fromisoformat(start)).days + 1
    if 80 <= d <= 100:
        return "quarter (3 months)"
    if 170 <= d <= 190:
        return "year-to-date (6 months)"
    if 260 <= d <= 280:
        return "year-to-date (9 months)"
    if 350 <= d <= 380:
        return "full year"
    return f"{d}-day duration"


def load_facts(companyfacts_path, accession):
    d = json.loads(Path(companyfacts_path).read_text(encoding="utf-8"))
    out, seen = [], set()
    for tax, concepts in d["facts"].items():
        for name, v in concepts.items():
            for unit, fs in v["units"].items():
                for f in fs:
                    if f["accn"] != accession:
                        continue
                    key = (name, f.get("start"), f["end"], f["val"])
                    if key in seen:
                        continue
                    seen.add(key)
                    out.append(Fact("", name, v.get("label") or name, f.get("start"), f["end"], float(f["val"]), unit))
    out.sort(key=lambda x: (x.concept, x.start or "", x.end))
    for i, f in enumerate(out, 1):
        f.id = f"F{i:03d}"
    return out


@dataclass
class Period:
    fy: int
    quarter: int
    start: str
    end: str

    def text(self):
        return f"Q{self.quarter} FY{self.fy} = {self.start}..{self.end} (quarter, 3 months)"


def resolve_question_periods(question, facts):
    """Map 'Q2 of FY2023' style references to exact quarter durations present in the filing's own contexts.
    Returns {(fy, q): Period} or {} when nothing can be resolved (then the rule abstains)."""
    refs = {(int(fy), int(q)) for q, fy in re.findall(r"Q([1-4])\s*(?:of\s*)?(?:FY|fiscal\s*)?'?\s*(\d{4})", question, re.I)}
    if len(refs) == 1 and re.search(r"year[- ]over[- ]year|\byoy\b|same (quarter|period) (of |in )?(the )?(prior|previous|last) year",
                                    question, re.I):
        fy, q = next(iter(refs))
        refs.add((fy - 1, q))  # a year-over-year question also needs the same quarter one year earlier
    quarters = sorted({(f.start, f.end) for f in facts if f.kind.startswith("quarter")}, key=lambda p: p[1])
    if not refs or not quarters:
        return {}
    cur_fy = max(fy for fy, _ in refs)
    cur_end = date.fromisoformat(quarters[-1][1])  # the filing's own current quarter
    out = {}
    for fy, q in refs:
        target = cur_end - timedelta(days=round(365.25 * (cur_fy - fy)))
        best = min(quarters, key=lambda p: abs((date.fromisoformat(p[1]) - target).days))
        if abs((date.fromisoformat(best[1]) - target).days) <= 10:
            out[(fy, q)] = Period(fy, q, best[0], best[1])
    return out


def check(question, cited_ids, facts):
    """Apply the rule to the fact ids a verifier cited. Returns (status, message, details)."""
    byid = {f.id: f for f in facts}
    periods = resolve_question_periods(question, facts)
    if not periods:
        return "ABSTAIN", "The question's reporting period could not be resolved against this filing.", {}
    wanted = {(p.start, p.end) for p in periods.values()}
    want_txt = "; ".join(p.text() for p in sorted(periods.values(), key=lambda p: p.fy))
    if not cited_ids:
        return "ABSTAIN", f"No XBRL fact was cited. The question needs facts for: {want_txt}.", {}
    problems, missing = [], []
    for cid in cited_ids:
        f = byid.get(cid)
        if f is None:
            missing.append(cid)
            continue
        if (f.start, f.end) in wanted:
            continue
        # is there a fact for the same concept with a requested period?
        alts = [g for g in facts if g.concept == f.concept and (g.start, g.end) in wanted]
        problems.append((f, bool(alts)))
    if missing:
        return "ABSTAIN", f"Cited ids not found in this filing: {', '.join(missing)}.", {}
    if not problems:
        # completeness: a comparison needs each cited concept for EVERY requested period
        gaps = []
        for concept in sorted({byid[c].concept for c in cited_ids}):
            have = {(byid[c].start, byid[c].end) for c in cited_ids if byid[c].concept == concept}
            for p in sorted(periods.values(), key=lambda p: p.fy):
                if (p.start, p.end) not in have:
                    gaps.append(f"You cited {concept} but not for Q{p.quarter} FY{p.fy} ({p.start}..{p.end}).")
        if gaps:
            return "FAIL", " ".join(gaps) + f" The question compares: {want_txt}. Cite each figure for every period.", {}
        return "PASS", f"All cited facts have the requested period ({want_txt}).", {}
    lines = []
    for f, has_alt in problems:
        lines.append(f"You cited {f.id} ({f.concept}), period {f.start}..{f.end}, which is a {f.kind}.")
        if not has_alt:
            lines.append(f"The filing has no {f.concept} fact for the requested period.")
    if not any(a for _, a in problems):
        return "ABSTAIN", " ".join(lines) + f" No matching evidence for: {want_txt}.", {}
    lines.append(f"The question asks for {want_txt}. Cite facts with exactly that start and end date.")
    return "FAIL", " ".join(lines), {"problems": [f.id for f, _ in problems]}


def search(query, facts, max_facts=160):
    """Keyword search over the WHOLE filing's facts (used when the filing is too large for the small model's
    context). Scores each concept by overlap of word stems with the query and returns every period of the best
    concepts, so quarter and year-to-date facts both stay in the evidence."""
    stop = {"for", "the", "and", "which", "what", "had", "has", "was", "did", "does", "with", "from", "that",
            "this", "year", "over", "basis", "percent", "percentage", "member", "axis", "biggest", "drop",
            "increase", "decrease", "compared", "quarter", "fiscal"}

    def stems(s):
        words = re.findall(r"[A-Z]?[a-z]+|[A-Z]+(?![a-z])", s)
        return {w.lower()[:5] for w in words if len(w) > 2 and w.lower() not in stop}
    qs = stems(query)
    by_concept = {}
    for f in facts:
        by_concept.setdefault(f.concept, []).append(f)
    score = {c: len(qs & stems(c)) for c in by_concept}
    top = max(score.values(), default=0)
    out = []
    for c in sorted(by_concept, key=lambda c: (-score[c], c)):
        if score[c] == 0 or score[c] < top - 1 or len(out) + len(by_concept[c]) > max_facts:
            break
        out += by_concept[c]
    return out


def grounding(calculation, cited_ids, facts):
    """FinVerify-style grounding: every figure in the calculation (>= 1,000 after scaling, i.e. not a ratio or
    percentage) must equal the value of a cited fact, up to 0.5% and the usual scales. Returns (ok, message)."""
    byid = {f.id: f for f in facts}
    vals = [abs(byid[c].value) for c in cited_ids if c in byid]
    bad = []
    for m in re.finditer(r"(-?\$?\(?[\d,]+(?:\.\d+)?)\)?\s*(billion|million|bn|m|b)?\b", calculation, re.I):
        num = m.group(1).replace("$", "").replace("(", "").replace(",", "")
        try:
            x = abs(float(num))
        except ValueError:
            continue
        unit = (m.group(2) or "").lower()
        x *= {"billion": 1e9, "bn": 1e9, "b": 1e9, "million": 1e6, "m": 1e6}.get(unit, 1)
        if x < 1000 and not unit:
            continue  # ratios, percentages, years are not checked
        if re.fullmatch(r"(19|20)\d\d", num):
            continue
        if not any(abs(x * s - v) <= 0.005 * v for v in vals for s in (1, 1e3, 1e6) if v):
            bad.append(m.group(0).strip())
    if bad:
        return False, ("These figures in your calculation are not the value of any fact you cited: "
                       + ", ".join(dict.fromkeys(bad)) + ". Use the values of the cited facts.")
    return True, "all figures grounded"


if __name__ == "__main__":
    fs = load_facts(ROOT / "data/raw/edgar/jnj_2023q2/companyfacts.json", "0000200406-23-000082")
    q = "Did JnJ's net earnings as a percent of sales increase in Q2 of FY2023 compared to Q2 of FY2022?"
    print(len(fs), "facts;", resolve_question_periods(q, fs))
    for f in fs:
        if f.concept in ("NetIncomeLoss", "RevenueFromContractWithCustomerExcludingAssessedTax"):
            print(f.line(), "|", f.kind)
