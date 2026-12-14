Setup
=====

Requirements
------------

* Python 3.11 or later; Windows, macOS or Linux.
* For the repair runs: `Ollama <https://ollama.com>`_ with ``qwen3:8b`` and ``llama3.1:8b`` (a 6 GB GPU is enough),
  and ``pip install mellea==0.9.0``.
* The verifier itself needs no GPU and no model: it is plain Python.

Data
----

FinanceBench (Islam et al., 2023) is released under CC BY-NC 4.0, so its questions, page texts and derived answers
are **not** in this repository. To rerun the verifier:

1. Download FinanceBench from https://github.com/patronus-ai/financebench into ``data/raw/financebench/``.
2. Build the page cache: ``data/cache/pages/<DOC>.json`` holds the text of each filing as a list of pages
   (zero-based, the same page indices FinanceBench uses for its evidence).

Tests
-----

.. code-block:: bash

   python -m pytest period_rule/tests -q

The tests are skipped when the FinanceBench page cache is not present.
