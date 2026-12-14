Milestone 1 results
===================

The test set holds saved FinanceBench answers in three groups: answers graded correct (false-alarm checks), known
errors, and answers that report insufficient evidence. Every answer was saved before the verifier was run; none was
written for this test. Sources: GPT-6.3 Astra (Dr. Liu's 150-question run), our GPT-5.6 and Claude Opus 5.5 runs,
small models from round 1 (XBRL fact ids), and the FinanceBench reference answer itself.

Reproduce: ``python period_rule/run_testset.py``, then
``python period_rule/repair_text.py qwen3:8b 00601,00603,00605,00606 milestone1_repair_runs.jsonl`` (and
``llama3.1:8b``), then ``python period_rule/make_tables.py``.

.. include:: results_tables.rst
