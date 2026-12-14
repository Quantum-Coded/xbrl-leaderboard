# Documentation

Sphinx sources for the XBRL Leaderboard docs (layout follows the FinLoRA docs).

```bash
pip install -r docs/requirements.txt
cd docs/source && sphinx-build -b html . ../build
```

The other Markdown files in `docs/` are working notes, not part of the built documentation.
