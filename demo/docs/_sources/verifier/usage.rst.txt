Using the verifier
==================

An answer is a dictionary with ``status`` (``answered`` or ``insufficient_information``), ``answer``,
``explanation`` and ``citations``; each citation has ``concept``, ``period``, ``value``, ``unit``, ``quote`` and
``page`` (zero-based index of a supplied page). This is the answer format of the FinanceBench runs in Dr. Liu's
Phase 1B report.

.. code-block:: python

   import sys; sys.path.insert(0, "period_rule")
   import verifier

   r = verifier.verify(question, answer, doc="ULTABEAUTY_2023Q4_EARNINGS", supplied=[1])
   r["verdict"]    # PASS / FAIL / ABSTAIN / NO_RULE
   r["rules"]      # each rule's status and message
   r["feedback"]   # the message given to a model in the repair loop

Files (``period_rule/``)
------------------------

==================  ==========================================================================================
``verifier.py``     runs the rules and combines the verdicts
``text_rules.py``   rules G and Y for answers that cite filing text
``rule.py``         rule Y for answers that cite XBRL fact ids (start/end dates)
``line_item.py``    rule P (line item)
``run_testset.py``  the milestone test set: saved answers and the verifier's verdict on each
``repair_text.py``  Mellea repair, generic vs rule feedback
``tests/``          unit tests, including "no FAIL on any answer graded correct"
==================  ==========================================================================================
