"""Tests for the verifier (rules G, Y, P). Run: python -m pytest period_rule/tests -q
They need the FinanceBench page cache (data/cache/pages) and the saved answers, which are not in the public repo
(FinanceBench is CC BY-NC); without them the tests are skipped."""
import json
import sys
from pathlib import Path

import pytest

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE))
import text_rules as T  # noqa: E402
import verifier as V  # noqa: E402

if not (T.CACHE / "ULTABEAUTY_2023Q4_EARNINGS.json").exists() or not (HERE / "astra_saved.json").exists():
    pytest.skip("FinanceBench page cache or saved answers not present", allow_module_level=True)

A = json.loads((HERE / "astra_saved.json").read_text(encoding="utf-8"))
U = "ULTABEAUTY_2023Q4_EARNINGS"
Q5, C5 = A["00605"]["question"], A["00605"]["citations"]
A6, A1, AM = A["00606"], A["00601"], A["01079"]
A3 = json.loads((HERE / "astra150.json").read_text(encoding="utf-8"))["00603"] if (HERE / "astra150.json").exists() else A1
PAYROLL = {"concept": "SG&A", "period": "fiscal 2022", "value": "", "unit": "", "page": 1,
           "quote": "partially offset by deleverage of corporate overhead due to strategic investments and deleverage "
                    "of store payroll and benefits due to wage investments"}
MAP = "Ulta's fiscal 2022 is the fifty-two weeks ended January 28, 2023, i.e. FY2023."
Q4_SENT = "primarily due to leverage of marketing expenses and incentive compensation due to higher sales"


def ans(status="answered", answer="", explanation="", citations=()):
    return {"status": status, "answer": answer, "explanation": explanation, "citations": list(citations)}


CASES = [  # name, question, answer, doc, supplied pages, expected verdict
    # Y period, Ulta 00605 (Q4 share of buybacks)
    ("00605 correct conditional", Q5, ans(answer="36.46", explanation="Using the year ended January 28, 2023 (Ulta "
                                                                      "fiscal 2022) as FY2023", citations=C5[:2]), U, [2], "PASS"),
    ("00605 no mapping stated", Q5, ans(answer="36.46", explanation="328.1/900", citations=C5[:2]), U, [2], "FAIL"),
    ("00605 uses outlook", Q5, ans(answer="36.46", explanation="fiscal 2022 outlook", citations=[C5[0], C5[2]]), U, [2], "FAIL"),
    ("00605 wrong arithmetic", Q5, ans(answer="40", explanation=MAP, citations=C5[:2]), U, [2], "FAIL"),
    ("00605 only quarter", Q5, ans(answer="36.46", explanation=MAP, citations=C5[:1]), U, [2], "FAIL"),
    ("00605 invented quote", Q5, ans(answer="36.46", explanation="x",
                                     citations=[dict(C5[0], quote="repurchased $350 million")]), U, [2], "ABSTAIN"),
    # Y period, Ulta 00601 (SG&A drivers)
    ("00601 Q4 sentence", A1["question"], ans(answer="marketing", explanation=MAP, citations=[
        {"concept": "x", "period": "FY2023", "value": "", "quote": Q4_SENT, "page": 1}]), U, [1], "FAIL"),
    ("00601 full-year sentence", A1["question"], ans(answer="lower marketing expenses and leverage of incentive "
                                                            "compensation", explanation=MAP,
                                                     citations=[A1["citations"][1]]), U, [1], "PASS"),
    # Y period, Amcor (label of a fact must match the filing's period)
    ("01079 mislabelled year", AM["question"], ans(answer="FY2022: X", citations=[dict(AM["citations"][0], period="FY2022")]),
     "AMCOR_2023_10K", [63], "FAIL"),
    # Y period, Ulta 00603: a balance at the end of Q4 is the year-end balance
    ("00603 year-end balance", A3["question"], ans(answer="The opening of 47 new stores, new brand launches and "
                                                          "inventory cost increases.", explanation=MAP,
                                                   citations=A3["citations"][:2]), U, [2], "PASS"),
    # P line item, Ulta 00606 (wages vs store payroll and benefits)
    ("00606 wages-only claim", A6["question"], ans(answer="Increased", explanation="Wages expense increased. " + MAP,
                                                   citations=[PAYROLL]), U, [1], "FAIL"),
    ("00606 reference-style answer", A6["question"], ans(answer="Wages expense as a percent of net sales increased in "
                                                                "FY2023.", explanation=MAP, citations=[PAYROLL]), U, [1], "FAIL"),
    ("00606 qualified answer", A6["question"], ans(answer="Store payroll and benefits deleveraged (increased as a percent "
                                                          "of net sales); wages are not reported separately.",
                                                   explanation=MAP, citations=[PAYROLL]), U, [1], "PASS"),
    ("00606 qualified, wrong direction", A6["question"], ans(answer="Store payroll and benefits decreased as a percent "
                                                                     "of net sales; wages are not reported separately.",
                                                              explanation=MAP, citations=[PAYROLL]), U, [1], "FAIL"),
    ("00606 qualified, combined item not cited", A6["question"], ans(
        answer="Store payroll and benefits increased as a percent of net sales; wages are not reported separately.",
        explanation=MAP, citations=[A6["citations"][0]]), U, [1], "FAIL"),
    ("00606 abstain, right reason", A6["question"], ans("insufficient_information", explanation="FY2023 = fiscal 2022, "
                                                        "year ended January 28, 2023. Store payroll and benefits are "
                                                        "combined; wages are not reported separately.",
                                                        citations=[PAYROLL]), U, [1], "PASS"),
    ("00606 abstain, period not mapped", A6["question"], ans("insufficient_information", explanation="The page reports "
                                                             "fiscal 2022 only; FY2023 is not available.",
                                                             citations=[PAYROLL]), U, [1], "FAIL"),
]


@pytest.mark.parametrize("name,q,a,doc,sup,want", CASES, ids=[c[0] for c in CASES])
def test_case(name, q, a, doc, sup, want):
    assert V.verify(q, a, doc, sup)["verdict"] == want


def test_line_item_silent_on_other_questions():
    r = V.verify(A1["question"], ans(answer="marketing", explanation=MAP, citations=[A1["citations"][1]]), U, [1])
    assert r["rules"]["P line item"][0] == "NO_RULE"


def test_saved_astra_answers():
    want = {"00605": "FAIL", "00601": "FAIL", "00606": "FAIL", "01079": "PASS"}
    for qid, v in want.items():
        a = A[qid]
        assert V.verify(a["question"], a, a["doc"], a["supplied"])["verdict"] == v, qid


@pytest.mark.skipif(not (HERE / "astra150.json").exists(), reason="astra150.json not present")
def test_no_false_alarm_on_correct_answers():
    """No answer graded correct in Dr. Liu's 150-question review may FAIL (slow: about a minute)."""
    A150 = json.loads((HERE / "astra150.json").read_text(encoding="utf-8"))
    bad = [q for q, a in A150.items() if a["grade"] == "CORRECT"
           and V.verify(a["question"], a, a["doc"], a["supplied"])["verdict"] == "FAIL"]
    assert bad == []
