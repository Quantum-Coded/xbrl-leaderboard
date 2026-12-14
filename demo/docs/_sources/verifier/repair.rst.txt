Repair with Mellea
==================

`Mellea <https://docs.mellea.ai>`_ Instruct-Validate-Repair. A small local model gets:

* the same instructions the frontier model got (kept in a local file, not in the repository),
* the same supplied filing pages,
* the saved answer that failed, and
* feedback, then writes a corrected answer as JSON.

The verifier validates every attempt. ``MultiTurnStrategy`` with ``loop_budget=3`` passes the validation reason
back to the model. Temperature 0, seed 0, context 16,384 tokens.

The two arms differ **only** in the feedback text:

* **generic:** "The previous answer did not pass verification. Try again."
* **rule:** the verifier's message (the fiscal-year mapping quoted from the filing, the required figures, the line
  item actually reported).

Each final answer is scored three ways: it agrees with the reference answer; it is supported by the filing; it cites
the right passage. A repair counts as fully correct only when the answer is supported by the filing *and* the right
passage is cited.
