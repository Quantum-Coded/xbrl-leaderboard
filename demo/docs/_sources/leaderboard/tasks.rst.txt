Leaderboard tasks
=================

Tagging (FinTagging, concept linking)
-------------------------------------

484 numbers from real filings (the public FinCL subset of FinTagging, de-duplicated), each with its correct US-GAAP
concept out of 17,388. Each model answers in four settings: no tools; BM25 tag search (top 100 candidates); tag
search over numeric concepts only; and tag search with the item's type (an oracle hint, labelled as such). Scored by
exact match with 95% bootstrap intervals; cost is time per item and peak memory on two laptops.

Calculation (XBRL-Agent)
------------------------

1,000 financial-formula questions, answered once from memory and once with a formula lookup and a calculator.

Checker test
------------

Can a small model with an explicit type rule catch a frontier model's tagging errors? On GPT-4o's tags, Mistral-7B
with a type rule caught 52% of the errors with 4% false alarms. The verifier (next section) extends this idea from
tags to answers.

All numbers, saved model answers and commands are in the repository; the results page reads them from
``demo/data.js``.
