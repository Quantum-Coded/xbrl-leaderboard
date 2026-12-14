Overview
========

Motivation
----------

US public companies file their accounts with the SEC in XBRL: every number is tagged with one of about 17,000
US-GAAP concepts and a reporting period. Banks and regulators prefer models they can run in-house, which means small
open-weight models. Two questions follow:

1. **Can small models do XBRL work?** The leaderboard measures concept tagging and formula calculation, with cost.
2. **Can small models check frontier models?** Frontier models answer most FinanceBench questions correctly, but
   their remaining errors are *interpretation* errors (which period, which line item, which definition) that their
   own self-checks do not see. The verifier tests whether explicit financial rules, written as small executable
   checks, catch those errors for the right reason, stay silent on correct answers, and help a small model repair
   an answer.

Two measures, kept apart
------------------------

Every answer is scored twice:

* **Agreement with the reference answer** (what FinanceBench expects), and
* **Support in the filing** (the answer is what the cited filing text actually says, and the right passage is cited).

The two can differ. FinanceBench question 00606 expects "wages expense ... increased", but the filing reports only
"store payroll and benefits" as one item, so a wages-only answer agrees with the reference without being supported
by the filing.
