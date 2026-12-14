The rules
=========

The verifier is plain Python: no language model makes any decision. Each rule returns **PASS**, **FAIL** with the
exact mismatch, **ABSTAIN** (the cited facts cannot be resolved), or **NO_RULE** (the rule does not apply). As in
FinVerify, a rule rejects an answer only on a *proven* violation.

G: grounding
------------

Every cited quote must occur on its cited page, the page must be one of the evidence pages supplied with the
question (or the page with the fiscal year-end sentence), and the cited value must occur in the quote. Matching
ignores PDF spacing, dashes and the symbols ™ ® ©. If a citation cannot be resolved, the verifier abstains and
judges nothing else. For XBRL-tagged filings, the numbers in a quote are linked to XBRL facts with the same value.

Y: fiscal period
----------------

* **Calendar.** The fiscal year-end and the company's own label for that year are read from the *full* filing, for
  example Ulta's "fifty-two-week period ("fiscal year") ended January 28, 2023" under "Fiscal 2022 Results". When
  the company label (fiscal 2022) differs from the year the period ends in (2023), the question's FY is mapped by
  the year-of-period-end convention (FY2023 = fiscal 2022), and the verifier checks that the company's fiscal 2023
  appears only as an outlook.
* **Period of each cited fact.** From the section heading above the quote in the full filing ("For the Fourth
  Quarter of Fiscal 2022", "For the Full Year of Fiscal 2022", "Fiscal 2023 Outlook", "Year ended June 30, 2022"),
  from dates in the quote, or, in XBRL filings, from the linked fact's start and end dates (3-month quarter vs
  6-month year-to-date). A balance "at the end of the fourth quarter" is the year-end balance. A quote that appears
  under two different headings has no proven period and is not rejected.
* **Checks.** Cited facts must be from the requested period; an outlook is not an actual; a quarter figure is not a
  full-year figure; the period an answer claims for a fact must be the period the filing gives it; a "share of the
  year in Q4" answer needs both figures of the same item and is recomputed; an answer that relies on a label
  mapping must state it.
* **Abstentions.** "Insufficient information" is accepted only if a requested period truly has no matching evidence
  on the supplied pages. An abstention that blames a period the filing *does* report under another label fails, and
  the message gives the mapping, quoted from the filing.

P: line item
------------

The item an answer reports must be the item the question asks about, not a broader combined amount that only
includes it. The lexicon is deliberately small: one item family (wages) and the combined amounts filings use for it
("payroll and benefits", "compensation and benefits", "salaries and benefits", ...). The rule fails an answer that

* states a wages-only result when the supplied page reports only a combined amount;
* relies on the combined amount without citing the passage that reports it;
* gives the opposite direction to the filing ("deleverage of store payroll and benefits" means the item rose as a
  percent of net sales);
* abstains although the page reports the item on its own.

It accepts an answer that gives the result for the combined item and says so, and an abstention whose reason is
the real line-item gap. More item families are added the same way.

Combining the rules
-------------------

``verifier.verify`` runs G, then Y and P. G abstaining ends the check; any FAIL makes the verdict FAIL, and the
feedback is every failing rule's message; otherwise the verdict is PASS if a rule applied, else NO_RULE.
