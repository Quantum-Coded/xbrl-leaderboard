"""Deterministic period verifier for answers that cite filing TEXT (quote + page), e.g. the Astra answers.

Rules (all plain Python, no LLM):
  R0 resolve   each cited quote must occur on its cited page, that page must be one of the supplied evidence pages,
               and the cited value must occur in the quote. If not: ABSTAIN ("cited facts cannot be resolved").
  R1 calendar  read the fiscal calendar from the FULL filing (e.g. "fifty-two-week period ("fiscal year") ended
               January 28, 2023" + "Fiscal 2022 Results"). If the company label (fiscal 2022) differs from the year
               the period ends in (2023), map the question's FY under the year-of-period-end convention and check
               whether the company-label reading has actual figures (or only an outlook).
  R2 period    each citation's period comes from the section heading above it in the full filing ("For the Fourth
               Quarter of Fiscal 2022", "For the Full Year of Fiscal 2022", "Fiscal 2023 Outlook", "Year ended June
               30, 2022"), from dates in the quote, or, where the filing is XBRL-tagged, by linking the quote's
               numbers to XBRL facts. Cited periods must be the intended periods; outlook is not an actual.
  R3 roles     a "what percent of the FY total occurred in Q4" question needs both the Q4 and the full-year figure of
               the same item; the stated percentage is recomputed from them.
  R5 abstain   an insufficient_information answer is accepted only if some requested period truly has no matching
               evidence in the supplied pages; an abstention that blames a period the filing does contain under
               another label fails, with the mapping in the message. (A mapped abstention whose gap is a real
               line-item gap is accepted by verifier.py together with rule P, line_item.py.)
check() returns (status, message, info) with status PASS / FAIL / ABSTAIN / NO_RULE.
"""
import json
import re
import sys
from datetime import date, datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import rule  # noqa: E402

CACHE = rule.ROOT / "data/cache/pages"
MONTH = r"(?:January|February|March|April|May|June|July|August|September|October|November|December)"
DATE = rf"{MONTH}\s+\d{{1,2}}\s*,\s*\d{{4}}"


def norm(s):
    s = s.replace("‑", "-").replace("’", "'").replace("“", '"').replace("”", '"')
    return re.sub(r"\s+", " ", s).strip()


def squash(s):
    """Lower-case, all whitespace removed: tolerant to PDF text-extraction spacing ("( 1,749 )" vs "(1,749)")."""
    return re.sub(r"[\s\u2010-\u2015\u2122\u00ae\u00a9-]+", "", norm(s)).lower()  # also dashes and ™ ® ©


def on_page(q, page):
    return squash(q) in squash(page)


def pdate(s):
    return datetime.strptime(re.sub(r"\s*,\s*", ", ", re.sub(r"\s+", " ", s)), "%B %d, %Y").date()


def load_pages(doc):
    return [norm(p) for p in json.loads((CACHE / f"{doc}.json").read_text(encoding="utf-8"))]


# ---------------------------------------------------------------- R1 calendar (full filing)
def fiscal_calendar(pages):
    """Fiscal year end, company label of that year, and the sentence that states them (searched in the FULL filing)."""
    for i, p in enumerate(pages):
        if i == 0 and re.search(r"for the quarterly period ended", p, re.I):
            return None  # quarterly report: fiscal-quarter mapping is not implemented
        m = (re.search(rf"fifty-(?:two|three)-week period \(\"fiscal year\"\) ended ({DATE})", p)
             or re.search(rf"for the fiscal year ended ({DATE})", p, re.I)
             or re.search(rf"for the quarter and year ended ({DATE})", p, re.I))
        if m:
            end = pdate(m.group(1))
            lab = re.search(r"Fiscal (\d{4}) Results", p)
            label = int(lab.group(1)) if lab and lab.groups() else end.year
            s = p.rfind(".", 0, m.start()) + 1
            quote = p[s:m.end()].strip()
            return {"end": end, "label": label, "page": i, "quote": quote,
                    "q4_quote": "thirteen-week period (\"fourth quarter\")" if "thirteen-week" in p else ""}
    return None


def has_actuals(pages, label):
    """True if the filing reports actual results (not only an outlook) for company fiscal `label`."""
    txt = " ".join(pages)
    return bool(re.search(rf"For the (?:Fourth Quarter|Full Year) of Fiscal {label}\b|fiscal year ended {MONTH} \d{{1,2}}, {label}", txt))


def intended(question, cal, pages):
    """Map each FY in the question to the period the filing covers. Returns list of dicts and a mapping note."""
    out, notes = [], []
    for fy in sorted({int(y) for y in re.findall(r"FY\s?(\d{4})", question)}, reverse=True):
        if cal["label"] != cal["end"].year:  # label and period-end year differ (Ulta)
            shift = cal["end"].year - cal["label"]
            company = fy - shift  # year-of-period-end convention
            end = date(cal["end"].year - (cal["label"] - company), cal["end"].month, cal["end"].day)
            if not has_actuals(pages, fy) and has_actuals(pages, company):
                notes.append(f"The filing's fiscal {company} is the fifty-two-week period ended {end:%B} {end.day}, {end.year}"
                             + f" (page {cal['page']}: \"{cal['quote']}\"). Under the "
                             f"year-of-period-end convention this is FY{fy}; the company's own fiscal {fy} appears "
                             f"only as an outlook.")
            out.append({"fy": fy, "company_label": company, "end": end})
        else:
            out.append({"fy": fy, "company_label": fy, "end": date(fy, cal["end"].month, cal["end"].day)})
    return out, " ".join(notes)


# ---------------------------------------------------------------- R2 period of a citation
HEAD = re.compile(rf"For the (Fourth Quarter|Full Year) of Fiscal (\d{{4}})|Fiscal (\d{{4}}) Outlook|FY(\d\d) Outlook"
                  rf"|Year ended ({DATE})")


_IDX = {}


def _index(pages):
    """Squashed full filing, squashed start of each page, and every heading with its squashed start/end (cached)."""
    key = (len(pages), hash(pages[0]), hash(pages[-1]))
    if key not in _IDX:
        full = " ␞ ".join(pages)
        cum, n = [], 0  # cum[i] = squashed length of full[:i]
        sqs = []
        for ch in full:
            cum.append(n)
            t = squash(ch) if not ch.isalnum() else ch.lower()
            sqs.append(t); n += len(t)
        cum.append(n)
        starts, o = [], 0
        for p in pages:
            starts.append(cum[o]); o += len(p) + 3
        heads = [(h, cum[h.start()], cum[h.end()]) for h in HEAD.finditer(full)]
        _IDX[key] = ("".join(sqs), starts, heads)
    return _IDX[key]


def cited_period(cit, pages, cal):
    """(kind, company_label_year) with kind in quarter / annual / outlook, or None."""
    q = norm(cit["quote"])
    m = re.search(r"(?:at|as of) the end of the fourth quarter of fiscal (\d{4})", q, re.I)
    if m:  # a balance at the end of Q4 is the year-end balance (an instant, not a quarterly flow)
        return ("annual", int(m.group(1)))
    m = re.search(r"fourth quarter of fiscal (\d{4})", q, re.I)
    if m:
        return ("quarter", int(m.group(1)))
    if re.search(r"\boutlook\b", q, re.I):
        return ("outlook", None)
    # nearest section heading above the quote in the FULL filing (headings can sit on an earlier page)
    sq, page_start, heads_all = _index(pages)
    p0 = page_start[cit["page"]]
    p1 = page_start[cit["page"] + 1] if cit["page"] + 1 < len(page_start) else len(sq)
    sqq, found, k = squash(q), set(), p0
    while (spos := sq.find(sqq, k)) >= 0 and spos < p1:  # every occurrence of the quote on its page
        send = spos + len(sqq)  # the quote may itself be a heading
        heads = [h for h, hs, he in heads_all if he <= send
                 and (not h.group(5) or hs >= p0)]  # "Year ended" only on the same page
        found.add(_head_period(heads[-1]) if heads else None)
        k = spos + 1
    if len(found) > 1:  # the same words sit under two different periods: the period is not proven
        return ("ambiguous", None)
    if found and next(iter(found)) is not None:
        return next(iter(found))
    m = re.search(r"\bfiscal (?:year )?(\d{4})\b", q, re.I)
    if m:
        return ("annual", int(m.group(1)))
    return None


def _head_period(h):
    if h.group(1):
        return ("quarter" if h.group(1) == "Fourth Quarter" else "annual", int(h.group(2)))
    if h.group(3) or h.group(4):
        return ("outlook", None)
    return ("annual", pdate(h.group(5)).year)


def dates_in(q):
    return [pdate(d) for d in re.findall(DATE, q)]


def fy_of(d, cal):
    """Company fiscal label of a calendar date (fiscal year ends on cal['end'] month/day)."""
    end_this = date(d.year, cal["end"].month, cal["end"].day)
    end_year = d.year if d <= end_this else d.year + 1
    return end_year - (cal["end"].year - cal["label"])


# ---------------------------------------------------------------- R2 for XBRL-tagged filings (J&J, Pfizer)
def link_xbrl(quote, facts):
    """Numbers in the quote (USD millions) linked to XBRL facts with the same value. Returns list of (num, [facts])."""
    out = []
    for tok in re.findall(r"\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d{3,}(?:\.\d+)?", quote):
        v = float(tok.replace(",", "")) * 1e6
        hits = [f for f in facts if f.unit.lower().startswith("usd") and abs(f.value - v) <= 0.0005 * v]
        out.append((tok, hits))
    return out


LINK = r"(?:=|is|are|i\.e\.|equals|corresponds to|refers to|means|maps to|as|treated as|labelled|under)"


def _mapped(text, cal, want):
    """True if the answer states the fiscal-year mapping: the period-end date, "52/53 weeks ended", or the company's
    label (fiscal 2022) together with the question's FY label."""
    ends = [e for w in want for e in (f"{w['end']:%B} {w['end'].day}, {w['end'].year}", f"ended {w['end']:%B} {w['end'].year}")]
    return bool(any(e in text for e in ends) or re.search(r"5[23] weeks ended|fifty-(?:two|three)", text, re.I)
                or any(re.search(rf"fiscal {w['company_label']}\W{{0,30}}{LINK}\W{{0,30}}FY ?{w['fy']}|"
                                 rf"FY ?{w['fy']}\W{{0,30}}{LINK}\W{{0,30}}(?:the company's |ulta's |its )?fiscal "
                                 rf"{w['company_label']}", text, re.I) for w in want))


def period_mapped(question, ans, doc):
    """Does the answer state the fiscal-year mapping the filing needs (used by verifier.py)?"""
    pages = load_pages(doc)
    cal = fiscal_calendar(pages)
    if cal is None:
        return False
    want, _ = intended(question, cal, pages)
    return _mapped(f"{ans.get('answer', '')} {ans.get('explanation', '')}", cal, want)


# ---------------------------------------------------------------- the check
def check(q, ans, doc, supplied, facts=None):
    pages = load_pages(doc)
    cal = fiscal_calendar(pages)
    info = {"calendar": {k: str(v) for k, v in (cal or {}).items()}}
    cits = ans.get("citations") or []
    # R0 resolve
    bad = []
    for c in cits:
        cal_ok = cal and c.get("page") == cal["page"] and (re.search(r"ended|fiscal year", c.get("quote", ""))
                                                          or squash(c.get("quote", "")) in squash(cal["quote"]))
        if c.get("page") not in supplied and not cal_ok:  # the year-end sentence the verifier found may be cited
            bad.append(f"page {c.get('page')} is not a supplied evidence page")
        elif not on_page(c.get("quote", ""), pages[c["page"]]):
            bad.append(f"the quote \"{c.get('quote', '')[:60]}\" is not on page {c['page']}")
        elif c.get("value") and re.sub(r"[^\d.]", "", str(c["value"])) and \
                re.sub(r"[^\d.]", "", str(c["value"])).rstrip("0").rstrip(".") not in \
                re.sub(r"[^\d.]", "", norm(c["quote"])):
            bad.append(f"the value {c['value']} does not appear in its quote")
    if bad:
        return "ABSTAIN", "The cited facts cannot be resolved: " + "; ".join(bad) + ".", info

    # XBRL-tagged filings: link quote numbers to XBRL facts and reuse the XBRL period rule
    if facts is not None:
        linked = []
        for c in cits:
            for tok, hits in link_xbrl(c["quote"], facts):
                if len(hits) >= 1:
                    linked.append(hits[0].id if len(hits) == 1 else
                                  next((h.id for h in hits if h.kind.startswith("quarter")), hits[0].id))
        info["linked_xbrl"] = linked
        if not linked:
            return "ABSTAIN", "No cited number could be tied to an XBRL fact in this filing.", info
        st, msg, _ = rule.check(q, linked, facts)
        return st, msg, info

    if not re.search(r"FY\s?\d{4}|\bQ[1-4]\b", q):
        return "NO_RULE", "The question names no fiscal period, so the period rules do not apply.", info
    if cal is None:
        return "NO_RULE", "No fiscal year-end sentence found in the filing; the period rules cannot run.", info
    want, note = intended(q, cal, pages)
    info["intended"] = [{"fy": w["fy"], "company_label": w["company_label"], "end": str(w["end"])} for w in want]
    labels = {w["company_label"] for w in want}
    periods = [(c, cited_period(c, pages, cal)) for c in cits]
    info["cited_periods"] = [p for _, p in periods]
    text = " ".join([str(ans.get("answer", "")), str(ans.get("explanation", ""))])
    status = ans.get("status", "answered")
    msgs = []

    if status == "insufficient_information":
        # which requested years truly lack matching evidence in the supplied pages?
        missing = []
        for w in want:
            sec = [c for c, p in periods if p and p[0] in ("annual", "quarter") and p[1] == w["company_label"]]
            sup_txt = " ".join(pages[i] for i in supplied)
            concept_kw = (re.search(r"acquisitions?", q, re.I) and "acqui") or None
            if concept_kw:  # does the supplied section for that year mention the concept?
                yr_secs = re.split(rf"(?=Year ended {MONTH} \d{{1,2}}, \d{{4}})", sup_txt)
                ok = any(s.startswith("Year ended") and pdate(re.match(rf"Year ended ({DATE})", s).group(1)).year
                         == w["company_label"] and concept_kw in s[:s.find("Dispos") if "Dispos" in s else len(s)].lower()
                         for s in yr_secs)
                if not ok:
                    missing.append(w["fy"])
            elif not sec and not has_actuals([pages[i] for i in supplied] + pages[:1], w["company_label"]):
                missing.append(w["fy"])
        readable = any(HEAD.search(pages[i]) for i in supplied) or any(p for _, p in periods)
        if not readable:
            return "NO_RULE", ("The supplied pages have no period headings the verifier can read, so it cannot tell "
                               "whether the requested period is covered."), info
        info["years_without_evidence"] = missing
        if missing and len(missing) < len(want):
            return "PASS", (f"Partial answer accepted: no matching evidence for FY{', FY'.join(map(str, missing))} "
                            f"in the supplied pages, so abstaining on those years is correct."), info
        if missing:
            return "PASS", "No matching evidence for the requested period in the supplied pages; abstention accepted.", info
        msg = ("You reported insufficient_information, but the period you call missing is in the filing under a "
               "different label. " + note + " Give a conditional answer with status answered ('If FY... means the "
               "year ended ..., then ...'), state this mapping, and say what the supplied page does and does not report.")
        if re.search(r"Q4", q) and re.search(r"total|percent", q, re.I):
            msg += (" Cite both the fourth-quarter figure (thirteen weeks ended "
                    f"{want[0]['end']:%B} {want[0]['end'].day}, {want[0]['end'].year}) and the full-year figure "
                    "(fifty-two weeks, same end date) of the same item, and compute the share.")
        return "FAIL", msg, info

    # answered: R2 periods, R3 roles, R4 scope
    for c, p in periods:
        if p is None:
            continue
        kind, lab = p
        if kind == "ambiguous":
            continue
        if kind == "outlook":
            lab0 = min(labels)
            msgs.append(f"\"{c['quote'][:60]}\" is from the outlook (guidance), not an actual result. Actual results "
                        f"for the requested period are reported under the company's label \"fiscal {lab0}\" "
                        f"(e.g. \"During fiscal {lab0}, ...\"), not in the fiscal {lab0 + 1} outlook.")
        elif kind == "quarter" and not re.search(r"\bQ[1-4]\b|quarter", q, re.I):
            msgs.append(f"\"{c['quote'][:60]}\" is a fourth-quarter figure; the question asks for the full fiscal year.")
        elif lab not in labels and not (re.search(r"compar|increase|decrease|drop|change|reduc", q, re.I)
                                        and lab is not None and min(labels) - 1 <= lab):
            msgs.append(f"\"{c['quote'][:60]}\" is fiscal {lab}, not the requested period.")
    for c in cits:
        for d in dates_in(c["quote"]):
            if cal and re.search(r"acqui", c.get("concept", "") + c["quote"], re.I) and fy_of(d, cal) not in labels:
                msgs.append(f"\"{c['quote'][:50]}\" is dated {d:%B} {d.day}, {d.year} (fiscal {fy_of(d, cal)}), "
                            "outside the requested years.")
    if not any(p and p[0] != "ambiguous" for _, p in periods) and not any(dates_in(c["quote"]) for c in cits):
        return "NO_RULE", ("The period of the cited facts cannot be read from the quotes (e.g. table rows with "
                           "several year columns), so the period rules cannot check them."), info
    shift = (cal["end"].year - cal["label"]) if cal else 0
    for c, p in periods:  # the period the answer CLAIMS for a fact must be the period the filing gives it
        claimed = re.findall(r"FY ?(\d{4})", c.get("period", ""))
        ds = dates_in(c["quote"])
        derived = fy_of(ds[0], cal) if ds and cal else (p[1] if p and p[1] else None)
        if claimed and derived and int(claimed[0]) not in (derived, derived + shift):
            msgs.append(f"\"{c['quote'][:50]}\" is labelled FY{claimed[0]}, but the filing places it in fiscal {derived}.")
    if re.search(r"Q4", q) and re.search(r"total|percent", q, re.I):
        kinds = {(p[0]) for _, p in periods if p}
        if not {"quarter", "annual"} <= kinds:
            msgs.append("The share needs both the fourth-quarter and the full-year figure of the same item.")
        else:
            qv = [float(re.sub(r"[^\d.]", "", c["value"])) for c, p in periods if p and p[0] == "quarter"]
            av = [float(re.sub(r"[^\d.]", "", c["value"])) for c, p in periods if p and p[0] == "annual"]
            got = re.findall(r"-?\d+(?:\.\d+)?", str(ans.get("answer", "")))
            share = 100 * qv[0] / av[0]
            info["recomputed_share"] = round(share, 2)
            if not got or abs(float(got[0]) - share) > 0.5:
                msgs.append(f"The cited figures give {qv[0]} / {av[0]} = {share:.2f}%, which is not the stated answer.")
    if note and not (_mapped(text, cal, want) or any(f"fiscal {l}" in text.lower() for l in labels)):
        msgs.append("State the fiscal-year mapping you used. " + note)
    if msgs:
        return "FAIL", " ".join(msgs), info
    return "PASS", "Cited facts have the intended period" + (" (mapping stated)" if note else "") + ".", info


if __name__ == "__main__":
    A = json.loads((Path(__file__).parent / "astra_saved.json").read_text(encoding="utf-8"))
    from ixbrl import load_ixbrl
    XB = {"01487": rule.load_facts(rule.ROOT / "data/raw/edgar/jnj_2023q2/companyfacts.json", "0000200406-23-000082"),
          "00724": load_ixbrl(rule.ROOT / "data/raw/edgar/pfizer_2023q2/pfe-20230702.html")}
    for qid, a in A.items():
        if qid.startswith("_"):
            continue
        st, msg, info = check(a["question"], a, a["doc"], a["supplied"], XB.get(qid))
        print(f"== {qid} Astra ({a['status']}) -> {st}\n   {msg}\n   {info}\n")
