"""Rule P (line item): the line item an answer reports must be the item the question asks about, not a broader combined
amount that only includes it (e.g. wages vs "store payroll and benefits").

Plain Python, no LLM. Works on answers that cite filing text (quote + page). check() returns (status, message, info):
  NO_RULE  the question does not ask for an item in the lexicon, or the supplied pages report neither the item
           nor a combined amount that includes it;
  PASS     the answer uses the item itself; or the pages report only a combined amount and the answer says so
           (names the combined item or states that the item is not reported separately); or the answer abstains
           because the item is not reported separately (a real line-item gap, info["gap"] = True);
  FAIL     the answer states a result for the item alone from a combined amount; or it relies on the combined amount
           without citing the passage that reports it; or it gives the opposite direction to the filing ("deleverage
           of store payroll and benefits" means the item rose as a percent of net sales); or it abstains although
           the pages report the item itself.
As in FinVerify, the rule rejects only a proven mismatch. The lexicon is deliberately small: one item family (wages)
with the combined amounts filings use for it. More families are added the same way.
"""
import re

from text_rules import HEAD  # section headings ("For the Fourth Quarter of Fiscal 2022", "For the Full Year of ...")

LEXICON = {
    "wages": {
        "question": r"\bwages?\b|\bsalar(?:y|ies)\b",
        # the item reported on its own (a figure or a percent follows)
        "alone": r"\b(?:wages?|salaries)(?: expense)?\s+(?:were|was|of|as a percent|increased|decreased|totaled)\b",
        # combined amounts that include the item and something else
        # a claim about the item alone ("wages expense ... increased")
        "claim": r"\b(?:wages?|salaries)(?: expense)?(?: as a (?:percent|percentage) of (?:net )?sales)?"
                 r"(?: in FY ?\d{4})? (?:increased|decreased|rose|fell|went (?:up|down)|grew|declined)",
        "combined": ["payroll and benefits", "compensation and benefits", "salaries and benefits",
                     "wages and benefits", "salaries, wages and benefits", "personnel costs", "employee costs"],
    },
}
CAVEAT = (r"not (?:reported |disclosed |broken out |given )?separately|not separately|combined|together|"
          r"includ(?:e|es|ing) benefits|not wages alone|rather than wages|no (?:separate|exact|specific) wage|"
          r"does not (?:report|give|disclose) wages")


def _norm(s):
    return re.sub(r"\s+", " ", str(s or "").replace("‑", "-")).strip()


def _sentence(text, i):
    s = text.rfind(". ", 0, i) + 2 if text.rfind(". ", 0, i) >= 0 else 0
    e = text.find(". ", i)
    return text[s:(e + 1 if e >= 0 else len(text))].strip()


def _clause(sent, c):
    """The words around phrase c in sentence sent, and c with its qualifier ("store payroll and benefits")."""
    k = sent.lower().find(c)
    a, b = max(0, k - 70), min(len(sent), k + len(c) + 40)
    a = sent.find(" ", a) + 1 if a else 0
    b = sent.rfind(" ", 0, b) if b < len(sent) else b
    q = re.search(rf"(\w+) {re.escape(c)}", sent[max(0, k - 20):k + len(c)], re.I)
    name = f"{q.group(1)} {c}" if q and q.group(1).lower() not in ("of", "and", "the", "in", "for") else c
    return ("..." if a else "") + sent[a:b].strip() + ("..." if b < len(sent) else ""), name


def check(question, ans, pages, supplied):
    family = next((k for k, v in LEXICON.items() if re.search(v["question"], question, re.I)), None)
    if family is None:
        return "NO_RULE", "The question does not ask for a line item in the rule's lexicon.", {}
    lx = LEXICON[family]
    info = {"item": family}
    # what the supplied pages report: the item alone, and/or a combined amount
    alone = [(i, m) for i in supplied for m in re.finditer(lx["alone"], pages[i], re.I)]
    comb = [(i, c, _sentence(pages[i], m.start())) for i in supplied for c in lx["combined"]
            for m in re.finditer(re.escape(c), pages[i], re.I)]
    if not re.search(r"\bQ[1-4]\b|quarter", question, re.I):  # annual question: prefer the full-year passage
        def under_full_year(i, sent):
            heads = list(HEAD.finditer(pages[i][:pages[i].find(sent)]))
            return bool(heads) and heads[-1].group(1) == "Full Year"
        comb.sort(key=lambda x: not under_full_year(x[0], x[2]))
    info.update({"reported_alone": bool(alone), "combined": [(i, c) for i, c, _ in comb]})
    if not alone and not comb:
        return "NO_RULE", f"The supplied pages report neither {family} nor a combined amount that includes {family}.", info

    cits = ans.get("citations") or []
    quotes = " ".join(_norm(c.get("quote")).lower() for c in cits)
    text = _norm(f"{ans.get('answer', '')} {ans.get('explanation', '')}")
    status = ans.get("status", "answered")
    names_combined = any(c in text.lower() for c in lx["combined"])
    caveat = bool(re.search(CAVEAT, text, re.I))
    claims_item = bool(re.search(lx["claim"], text, re.I))
    cites_combined = any(c in quotes for _, c, _ in comb)

    if alone:  # the item has its own figure: it must be used
        if status == "insufficient_information":
            i, m = alone[0]
            return "FAIL", (f"Page {i} reports {family} on its own (\"{_sentence(pages[i], m.start())[:120]}\"); "
                            "the answer should use that figure."), info
        if cites_combined and not re.search(lx["alone"], quotes, re.I):
            return "FAIL", (f"The answer cites a combined amount although page {alone[0][0]} reports {family} on its "
                            "own; use the item itself."), info
        return "PASS", f"The answer uses {family} as reported.", info

    # only a combined amount is reported
    i, c, sent = comb[0]
    clause, name = _clause(sent, c)
    gap = (f"The question asks about {family} alone, but page {i} reports \"{name}\" as one item (\"{clause}\"); "
           f"{family} are not reported separately.")
    info["gap"] = True
    if status == "insufficient_information":
        return "PASS", "Real line-item gap: " + gap, info
    if not caveat and (claims_item or not names_combined):
        return "FAIL", (gap + f" Do not state a {family}-only result: give the result for \"{name}\" and say that it "
                        f"includes more than {family}, or report insufficient_information for {family} alone."), info
    # direction: "deleverage of X" = X rose as a percent of net sales; "leverage of X" = X fell
    d = re.search(rf"\b(de)?leverage (?:of|in) (?:[a-z]+ ){{0,2}}{re.escape(c)}", sent, re.I)
    if d:
        want = "increase" if d.group(1) else "decrease"
        said = re.findall(r"increas|decreas|\brose\b|\bfell\b|declin|\bgrew\b|\bhigher\b|\blower\b", ans.get("answer", ""), re.I)
        said = {("increase" if w.lower() in ("increas", "rose", "grew", "higher") else "decrease") for w in said}
        info["direction"] = want
        if said and want not in said:
            return "FAIL", (f"The filing says \"{d.group(0)}\", which means {name} {want}d as a percent of net sales; "
                            f"the answer says the opposite."), info
    if not cites_combined:
        return "FAIL", (f"The answer relies on \"{name}\" but does not cite it. Cite page {i}: \"{clause}\"."), info
    return "PASS", f"The answer states the result for \"{name}\" and says it is not {family} alone.", info
