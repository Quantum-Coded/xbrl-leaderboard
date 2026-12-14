XBRL Leaderboard
================

What can small, open-weight AI models (8B parameters or less, run on a laptop) do on financial-reporting tasks, and
can they *check* the answers of frontier models against the filing?

This documentation covers two parts:

* **The leaderboard:** small models on XBRL concept tagging (FinTagging) and formula calculation (XBRL-Agent),
  with accuracy, cost and failure analysis. Results page: https://quantum-coded.github.io/xbrl-leaderboard/
* **The verifier:** small, deterministic checks that implement explicit financial rules (fiscal period, line item,
  grounding) and judge saved FinanceBench answers, plus a Mellea Instruct-Validate-Repair test of whether the rule
  messages help a small model repair an answer.

The work is supervised by Dr. Xiao-Yang Liu, `FinAI Lab, Columbia University <https://openfin.engineering.columbia.edu/>`_. It is by Dev Gaglani and Stavan Desai.

.. toctree::
   :maxdepth: 2
   :caption: Introduction

   intro/overview
   intro/setup

.. toctree::
   :maxdepth: 2
   :caption: Leaderboard

   leaderboard/tasks

.. toctree::
   :maxdepth: 2
   :caption: Verifier

   verifier/rules
   verifier/usage
   verifier/repair
   verifier/results

.. toctree::
   :maxdepth: 1
   :caption: Contest

   contest/verifier_track

.. toctree::
   :maxdepth: 1
   :caption: References

   references
