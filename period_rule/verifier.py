"""The verifier: runs every rule on one saved answer and combines the verdicts.

Rules (plain Python, no LLM):
  G  grounding   every cited quote is on its cited page, the page was supplied, the value is in the quote
                 (text_rules R0; for XBRL-tagged filings the quoted numbers are linked to XBRL facts);
  Y  period      fiscal period of the cited facts vs the period the question asks for (text_rules / rule.py);
  P  line item   the item reported vs the item asked for (line_item.py).
Combination, as in FinVerify (reject only a proven violation):
  ABSTAIN  if the cited facts cannot be resolved (G), nothing else is judged;
  FAIL     if any rule fails; the feedback is every failing rule's message;
  PASS     if at least one rule applied and passed;
  NO_RULE  if no rule applies to the question.
verify() returns {"verdict", "reason", "rules": {name: (status, message)}, "feedback"}.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import line_item as L  # noqa: E402
import text_rules as T  # noqa: E402


def verify(question, ans, doc, supplied, facts=None):
    pages = T.load_pages(doc)
    y_st, y_msg, y_info = T.check(question, ans, doc, supplied, facts)
    if y_st == "ABSTAIN":
        return {"verdict": "ABSTAIN", "reason": y_msg, "rules": {"G grounding": ("ABSTAIN", y_msg)}, "feedback": y_msg}
    p_st, p_msg, p_info = L.check(question, ans, pages, supplied)
    # an abstention blamed on the period passes Y only if the period is mapped AND the gap is a real line-item gap
    if y_st == "FAIL" and ans.get("status") == "insufficient_information" and p_st == "PASS" and p_info.get("gap") \
            and T.period_mapped(question, ans, doc):
        y_st, y_msg = "PASS", "The fiscal-year mapping is stated; the gap is a line-item gap (rule P)."
    rules = {"G grounding": ("PASS", "Every cited quote is on its supplied page."),
             "Y period": (y_st, y_msg), "P line item": (p_st, p_msg)}
    fails = [m for s, m in (rules["Y period"], rules["P line item"]) if s == "FAIL"]
    if fails:
        fb = " ".join(fails)
        if p_st == "PASS" and p_info.get("gap") and y_st == "FAIL":
            fb += " Also: " + p_msg.replace("Real line-item gap: ", "")
        return {"verdict": "FAIL", "reason": " ".join(fails), "rules": rules, "feedback": fb}
    if "PASS" in (y_st, p_st):
        return {"verdict": "PASS", "reason": " ".join(m for s, m in (rules["Y period"], rules["P line item"])
                                                      if s == "PASS"), "rules": rules, "feedback": ""}
    return {"verdict": "NO_RULE", "reason": y_msg, "rules": rules, "feedback": ""}
