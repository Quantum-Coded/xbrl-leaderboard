Verifier track (draft)
======================

*A draft for discussion with Dr. Liu; scope, data and scoring are to be agreed.*

Task
   Given a financial question, the filing pages, and a saved answer with citations, return PASS, FAIL (with the
   violated rule and the mismatch) or ABSTAIN. Optionally, repair a failed answer.

Constraints
   Open-weight models of 8B parameters or less, or plain code; the full filing may be used.

Scoring (proposed)
   Errors caught for the right reason; false alarms on correct answers; correct abstentions; repairs whose answer is
   supported by the filing *and* cites the right passage. Agreement with the reference answer is reported separately.

Data
   Saved answers from frontier and small models on FinanceBench-style questions, labelled correct, known error or
   insufficient evidence, with the rule each error violates. Licences of the source data decide what can be released.
